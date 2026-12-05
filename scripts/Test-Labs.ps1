#Requires -Version 5.1
[CmdletBinding()]
param(
    [string]$RepoRoot = (Split-Path -Parent $PSScriptRoot)
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$failures = New-Object System.Collections.Generic.List[string]
function Add-Failure([string]$Message) {
    $failures.Add($Message)
    Write-Host "[FAIL] $Message" -ForegroundColor Red
}
function Add-Pass([string]$Message) {
    Write-Host "[PASS] $Message" -ForegroundColor Green
}

# 1. Verify lab-navigator mirrors are byte-identical
$primarySkill = Join-Path $RepoRoot 'skills\lab-navigator\SKILL.md'
$mirrors = @(
    (Join-Path $RepoRoot '.github\skills\lab-navigator\SKILL.md'),
    (Join-Path $RepoRoot '.claude\skills\lab-navigator\SKILL.md')
)
if (-not (Test-Path -LiteralPath $primarySkill)) {
    Add-Failure "Missing primary skill: $primarySkill"
} else {
    $primaryBytes = [System.IO.File]::ReadAllText($primarySkill, [System.Text.Encoding]::UTF8) -replace "`r`n", "`n"
    foreach ($m in $mirrors) {
        if (-not (Test-Path -LiteralPath $m)) {
            Add-Failure "Missing mirrored skill: $m"
        } else {
            $mirrorBytes = [System.IO.File]::ReadAllText($m, [System.Text.Encoding]::UTF8) -replace "`r`n", "`n"
            if ($primaryBytes -ne $mirrorBytes) {
                Add-Failure "Skill mirror drift detected: $m does not match skills/lab-navigator/SKILL.md"
            }
        }
    }
    if ($failures.Count -eq 0) { Add-Pass "lab-navigator SKILL.md mirrors match identically" }
}

# 2. Verify all Markdown relative links across the repo
$mdFiles = Get-ChildItem -LiteralPath $RepoRoot -Recurse -Filter '*.md' -File |
    Where-Object { $_.FullName -notmatch '[\\/](\.git|workspaces|node_modules)[\\/]' }

$linkCount = 0
foreach ($f in $mdFiles) {
    $text = Get-Content -LiteralPath $f.FullName -Raw -Encoding UTF8
    # Strip fenced code blocks so sample snippets aren't checked as links
    $stripped = [regex]::Replace($text, '(?ms)```.*?```', '')
    foreach ($m in [regex]::Matches($stripped, '\[[^\]]+\]\(([^)]+)\)')) {
        $target = $m.Groups[1].Value.Trim()
        if ($target -match '^(https?://|mailto:|#)') { continue }
        $pathOnly = ($target -split '#')[0]
        if ([string]::IsNullOrWhiteSpace($pathOnly)) { continue }
        $resolved = Join-Path $f.DirectoryName $pathOnly
        $linkCount++
        if (-not (Test-Path -LiteralPath $resolved)) {
            $rel = $f.FullName.Substring($RepoRoot.Length).TrimStart('\','/')
            Add-Failure "Broken relative link in ${rel}: $target"
        }
    }
}
Add-Pass "Checked $linkCount relative Markdown links across $($mdFiles.Count) files"

# 3. Verify WELCOME.md and every lab chapter has required sections & a non-empty Copy Prompt block
$welcomeFile = Join-Path $RepoRoot 'labs\WELCOME.md'
if (-not (Test-Path -LiteralPath $welcomeFile)) {
    Add-Failure "Missing introductory chapter: labs/WELCOME.md"
} else {
    Add-Pass "Introductory chapter labs/WELCOME.md verified"
}

$chapterFiles = Get-ChildItem -LiteralPath (Join-Path $RepoRoot 'labs') -Recurse -Filter '*.md' -File |
    Where-Object { $_.Name -ne 'README.md' -and $_.Name -ne 'WELCOME.md' -and $_.Name -ne 'KNOWLEDGE.md' } |
    Sort-Object FullName

foreach ($cf in $chapterFiles) {
    $rel = $cf.FullName.Substring($RepoRoot.Length).TrimStart('\','/')
    $text = Get-Content -LiteralPath $cf.FullName -Raw -Encoding UTF8
    foreach ($req in @('## Goal', '## How It Works (Step-by-Step & Skills Breakdown)', '## Copy Prompt', '## What to Expect & Approvals', '## Verify It Worked')) {
        if ($text -notmatch ("(?m)^" + [regex]::Escape($req))) {
            Add-Failure "Missing '$req' heading in $rel"
        }
    }
    $copyMatch = [regex]::Match($text, '(?ms)^##\s+Copy Prompt\s*\r?\n(.*?)(?=^##\s+|\z)')
    if ($copyMatch.Success) {
        $codeMatch = [regex]::Match($copyMatch.Groups[1].Value, '(?ms)```[a-zA-Z0-9_-]*\r?\n(.*?)\r?\n```')
        if (-not $codeMatch.Success -or [string]::IsNullOrWhiteSpace($codeMatch.Groups[1].Value)) {
            Add-Failure "Empty or missing fenced Copy Prompt block in $rel"
        }
    }
}
Add-Pass "Validated structure & Copy Prompt blocks across $($chapterFiles.Count) lab chapters"

# 4. Verify every chapter in labs/ is registered in skills/lab-navigator/SKILL.md
$navText = Get-Content -LiteralPath $primarySkill -Raw -Encoding UTF8
foreach ($cf in $chapterFiles) {
    $relPosix = ($cf.FullName.Substring($RepoRoot.Length).TrimStart('\','/') -replace '\\', '/')
    if ($navText -notlike "*$relPosix*") {
        Add-Failure "Chapter missing from lab-navigator Chapter Order Map: $relPosix"
    }
}
Add-Pass "All $($chapterFiles.Count) chapters are indexed in lab-navigator"

# 5. Verify sample-data JSON & CSVs parse cleanly
$schemaPath = Join-Path $RepoRoot 'assets\sample-data\standalone-seed-schema.json'
try {
    $schemaObj = Get-Content -LiteralPath $schemaPath -Raw -Encoding UTF8 | ConvertFrom-Json
    if ($schemaObj.tables.Count -ne 4) {
        Add-Failure "Expected 4 tables in standalone-seed-schema.json, found $($schemaObj.tables.Count)"
    } else {
        Add-Pass "standalone-seed-schema.json valid (4 tables)"
    }
} catch {
    Add-Failure "Invalid JSON in standalone-seed-schema.json: $_"
}

foreach ($csvName in @('asset-categories.csv', 'site-locations.csv', 'equipment-assets.csv', 'service-requests.csv')) {
    $csvPath = Join-Path $RepoRoot "assets\sample-data\$csvName"
    $rows = @(Import-Csv -LiteralPath $csvPath)
    if ($rows.Count -lt 1) {
        Add-Failure "Empty CSV: $csvName"
    }
}
Add-Pass "All 4 standalone sample CSV files parsed cleanly"

# 5b. Verify multi-sheet Excel sample workbook and Seed-SampleData.ps1 syntax
$xlsxPath = Join-Path $RepoRoot 'assets\sample-data\ContosoEquipmentHub-SampleData.xlsx'
if (-not (Test-Path -LiteralPath $xlsxPath)) {
    Add-Failure "Missing sample workbook: assets/sample-data/ContosoEquipmentHub-SampleData.xlsx"
} else {
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    $xZip = [System.IO.Compression.ZipFile]::OpenRead($xlsxPath)
    try {
        $wbEntry = $xZip.GetEntry('xl/workbook.xml')
        if (-not $wbEntry) {
            Add-Failure "Invalid .xlsx workbook (missing xl/workbook.xml)"
        } else {
            $sr = New-Object System.IO.StreamReader($wbEntry.Open(), [System.Text.Encoding]::UTF8)
            $wbXml = $sr.ReadToEnd(); $sr.Dispose()
            foreach ($sheet in @('Instructions', '1 - Asset Category', '2 - Site Location', '3 - Equipment Asset', '4 - Service Request')) {
                if ($wbXml -notlike "*$sheet*") {
                    Add-Failure "Sample workbook missing sheet: $sheet"
                }
            }
            Add-Pass "ContosoEquipmentHub-SampleData.xlsx verified (5 worksheets)"
        }
    } finally {
        $xZip.Dispose()
    }
}

foreach ($psRel in @('scripts\Seed-SampleData.ps1', 'scripts\Remove-LabSolution.ps1')) {
    $psFull = Join-Path $RepoRoot $psRel
    if (-not (Test-Path -LiteralPath $psFull)) {
        Add-Failure "Missing $psRel"
    } else {
        $parseErrors = $null
        [void][System.Management.Automation.Language.Parser]::ParseFile($psFull, [ref]$null, [ref]$parseErrors)
        if ($parseErrors -and $parseErrors.Count -gt 0) {
            Add-Failure "PowerShell syntax error(s) in ${psRel}: $($parseErrors[0].Message)"
        } else {
            Add-Pass "$($psRel -replace '\\','/') syntax verified"
        }
    }
}

# 6. Verify docs/labs-data.js exists and is fresh
$docsDataPath = Join-Path $RepoRoot 'docs\labs-data.js'
if (-not (Test-Path -LiteralPath $docsDataPath)) {
    Add-Failure "Missing docs/labs-data.js — run .\scripts\Build-DocsManifest.ps1"
} else {
    $docsText = Get-Content -LiteralPath $docsDataPath -Raw -Encoding UTF8
    if ($docsText -notmatch 'window\.LABS_MANIFEST\s*=') {
        Add-Failure "docs/labs-data.js does not define window.LABS_MANIFEST"
    } else {
        Add-Pass "docs/labs-data.js manifest verified"
    }
}

# 7. Verify bundled unmanaged starter solution zip
$starterZipPath = Join-Path $RepoRoot 'assets\starter-solution\ContosoEquipmentHub_Starter_Unmanaged.zip'
if (-not (Test-Path -LiteralPath $starterZipPath)) {
    Add-Failure "Missing starter solution zip: assets/starter-solution/ContosoEquipmentHub_Starter_Unmanaged.zip"
} else {
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    $zipArchive = [System.IO.Compression.ZipFile]::OpenRead($starterZipPath)
    try {
        $solEntry = $zipArchive.GetEntry('solution.xml')
        $custEntry = $zipArchive.GetEntry('customizations.xml')
        if (-not $solEntry -or -not $custEntry) {
            Add-Failure "Starter solution zip missing solution.xml or customizations.xml"
        } else {
            $sr1 = New-Object System.IO.StreamReader($solEntry.Open(), [System.Text.Encoding]::UTF8)
            $solXmlText = $sr1.ReadToEnd(); $sr1.Dispose()
            $sr2 = New-Object System.IO.StreamReader($custEntry.Open(), [System.Text.Encoding]::UTF8)
            $custXmlText = $sr2.ReadToEnd(); $sr2.Dispose()

            if ($solXmlText -notmatch '<Managed>0</Managed>') {
                Add-Failure "Starter solution zip must be Unmanaged (<Managed>0</Managed>)"
            }
            if ($solXmlText -match '<MissingDependency\b') {
                Add-Failure "Starter solution zip contains unexpected <MissingDependency> entries"
            }
            foreach ($expectedTable in @('dny_assetcategory', 'dny_sitelocation', 'dny_equipmentasset', 'dny_servicerequest')) {
                if ($solXmlText -notmatch ("schemaName=`"" + [regex]::Escape($expectedTable) + "`"")) {
                    Add-Failure "Starter solution zip missing expected table: $expectedTable"
                }
            }
            foreach ($expectedKey in @('dny_categorycodekey', 'dny_sitecodekey', 'dny_assettagkey', 'dny_requestcodekey')) {
                if ($custXmlText -notmatch ("<LogicalName>" + [regex]::Escape($expectedKey) + "</LogicalName>")) {
                    Add-Failure "Starter solution zip missing expected alternate key: $expectedKey"
                }
            }
            foreach ($pat in @('onmicrosoft\.com', 'crm[0-9]*\.dynamics\.com', 'C:\\Users\\')) {
                if (($solXmlText + $custXmlText) -match $pat) {
                    Add-Failure "Hygiene violation ($pat) inside starter solution zip XML"
                }
            }
            Add-Pass "Starter solution zip verified (Unmanaged, 4 tables, 4 keys, zero MissingDependencies, hygiene clean)"
        }
    } finally {
        $zipArchive.Dispose()
    }
}

# 8. Hygiene scan: ensure zero private org URLs, tenant GUIDs, or personal paths leaked in text files
$binaryExts = @('.zip', '.xlsx', '.png', '.webp', '.jpg', '.jpeg', '.gif', '.ico', '.pdf')
$allTracked = Get-ChildItem -LiteralPath $RepoRoot -Recurse -File |
    Where-Object {
        $_.FullName -notmatch '[\\/](\.git|workspaces|node_modules)[\\/]' -and
        $_.FullName -notmatch '[\\/]docs[\\/]media-bank([\\/]|$)' -and
        $_.Name -ne 'media-bank.md' -and
        ($binaryExts -notcontains $_.Extension.ToLowerInvariant())
    }
$forbiddenPatterns = @(
    @{ Name = 'Personal Windows user path'; Pattern = 'C:\\Users\\[A-Za-z0-9._-]+\\' },
    @{ Name = 'Private tenant domain'; Pattern = 'onmicrosoft\.com' },
    @{ Name = 'Private Dataverse org URL'; Pattern = 'https://[a-z0-9-]+\.crm[0-9]*\.dynamics\.com' }
)
foreach ($f in $allTracked) {
    if ($f.Name -eq 'Test-Labs.ps1') { continue }
    $content = Get-Content -LiteralPath $f.FullName -Raw -Encoding UTF8
    foreach ($fp in $forbiddenPatterns) {
        if ($content -match $fp.Pattern) {
            $rel = $f.FullName.Substring($RepoRoot.Length).TrimStart('\','/')
            Add-Failure "Hygiene violation ($($fp.Name)) in $rel"
        }
    }
}
Add-Pass "Hygiene scan passed (no private URLs, tenants, or personal user paths)"

if ($failures.Count -gt 0) {
    Write-Host "`nValidation FAILED with $($failures.Count) issue(s)." -ForegroundColor Red
    exit 1
}

Write-Host "`nAll lab repository checks PASSED!" -ForegroundColor Green
exit 0
