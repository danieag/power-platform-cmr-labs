#Requires -Version 5.1
[CmdletBinding()]
param(
    [string]$RepoRoot = (Split-Path -Parent $PSScriptRoot)
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

function Get-SectionContent {
    param(
        [string]$Markdown,
        [string]$Heading
    )
    $pattern = "(?ms)^##\s+" + [regex]::Escape($Heading) + "\s*\r?\n(.*?)(?=^##\s+|\z)"
    $m = [regex]::Match($Markdown, $pattern)
    if ($m.Success) {
        return $m.Groups[1].Value.Trim()
    }
    return ""
}

function Get-FirstCodeBlock {
    param([string]$Text)
    $m = [regex]::Match($Text, '(?ms)```[a-zA-Z0-9_-]*\r?\n(.*?)\r?\n```')
    if ($m.Success) {
        return $m.Groups[1].Value.Trim()
    }
    return ""
}

$labsDir = Join-Path $RepoRoot 'labs'
$sectionDirs = Get-ChildItem -LiteralPath $labsDir -Directory | Sort-Object Name

$sections = New-Object System.Collections.Generic.List[object]

foreach ($secDir in $sectionDirs) {
    $readmePath = Join-Path $secDir.FullName 'README.md'
    $readmeText = if (Test-Path -LiteralPath $readmePath) { (Get-Content -LiteralPath $readmePath -Raw -Encoding UTF8) -replace "`r`n", "`n" } else { "" }

    $secTitleMatch = [regex]::Match($readmeText, '(?m)^#\s+(.+)$')
    $secTitle = if ($secTitleMatch.Success) { $secTitleMatch.Groups[1].Value.Trim() } else { $secDir.Name }

    $secSummary = ""
    if ($readmeText) {
        $lines = ($readmeText -split '\r?\n')
        $buf = New-Object System.Collections.Generic.List[string]
        $started = $false
        foreach ($l in $lines) {
            if (-not $started) {
                if ($l -match '^#\s+') { $started = $true }
                continue
            }
            if ($l -match '^##\s+') { break }
            if ([string]::IsNullOrWhiteSpace($l)) {
                if ($buf.Count -gt 0) { break }
                continue
            }
            $buf.Add($l.Trim())
        }
        $secSummary = ($buf -join ' ')
    }

    $chapterFiles = Get-ChildItem -LiteralPath $secDir.FullName -Filter '*.md' -File |
        Where-Object { $_.Name -ne 'README.md' } |
        Sort-Object Name

    $chapters = New-Object System.Collections.Generic.List[object]

    foreach ($cf in $chapterFiles) {
        $raw = (Get-Content -LiteralPath $cf.FullName -Raw -Encoding UTF8) -replace "`r`n", "`n"
        $titleMatch = [regex]::Match($raw, '(?m)^#\s+(.+)$')
        $fullTitle = if ($titleMatch.Success) { $titleMatch.Groups[1].Value.Trim() } else { $cf.BaseName }

        $idMatch = [regex]::Match($fullTitle, 'Lab\s+(\d+\.\d+)')
        $labId = if ($idMatch.Success) { $idMatch.Groups[1].Value } else { $cf.BaseName }

        $shortTitle = ($fullTitle -replace '^Lab\s+\d+\.\d+\s+[\u2014\u2013-]+\s*', '').Trim()

        $metaBlock = ""
        $metaLines = ($raw -split '\r?\n') | Where-Object { $_ -match '^>\s+\*\*' } | Select-Object -First 2
        $metaBlock = ($metaLines -join ' | ')

        $timeMatch = [regex]::Match($metaBlock, '\*\*Time:\*\*\s*([^|\r\n]+)')
        $trackMatch = [regex]::Match($metaBlock, '\*\*Track:\*\*\s*([^|\r\n]+)')
        $modeMatch = [regex]::Match($metaBlock, '\*\*Mode:\*\*\s*([^|\r\n]+)')
        $skillsMatch = [regex]::Match($metaBlock, '\*\*Plugins & Skills:\*\*\s*([^\r\n]+)')

        $copySection = Get-SectionContent -Markdown $raw -Heading 'Copy Prompt'
        $promptsList = New-Object System.Collections.Generic.List[object]
        $subMatches = [regex]::Matches($copySection, '(?ms)^###\s+([^\r\n]+)\r?\n(.*?)(?=^###\s+|\z)')
        if ($subMatches.Count -gt 0) {
            foreach ($sm in $subMatches) {
                $subTitle = $sm.Groups[1].Value.Trim()
                $subBody  = $sm.Groups[2].Value
                $subCode  = Get-FirstCodeBlock -Text $subBody
                if ($subCode) {
                    $promptsList.Add([ordered]@{
                        title = $subTitle
                        text  = $subCode
                    })
                }
            }
        }
        $promptText = if ($promptsList.Count -gt 0) { $promptsList[0].text } else { Get-FirstCodeBlock -Text $copySection }
        if ($promptsList.Count -eq 0 -and $promptText) {
            $promptsList.Add([ordered]@{
                title = "Personalized Copy Prompt"
                text  = $promptText
            })
        }

        $altPromptTitle = ""
        $altPromptNote = ""
        $altPromptText = ""
        $altHeadingMatch = [regex]::Match($raw, '(?ms)^##\s+(Alternative Copy Prompt[^\r\n]*)\r?\n(.*?)(?=^##\s+|\z)')
        if ($altHeadingMatch.Success) {
            $altPromptTitle = $altHeadingMatch.Groups[1].Value.Trim()
            $altSectionBody = $altHeadingMatch.Groups[2].Value.Trim()
            $altPromptText = Get-FirstCodeBlock -Text $altSectionBody
            $altPromptNote = ([regex]::Replace($altSectionBody, '(?ms)```.*?```', '')).Trim()
        }

        $goal = Get-SectionContent -Markdown $raw -Heading 'Goal'
        $howItWorks = Get-SectionContent -Markdown $raw -Heading 'How It Works (Step-by-Step & Skills Breakdown)'
        $prereq = Get-SectionContent -Markdown $raw -Heading 'Prerequisites'
        $studioPrep = Get-SectionContent -Markdown $raw -Heading 'One-Time Studio Prep (Before Running the Prompt)'
        $expect = Get-SectionContent -Markdown $raw -Heading 'What to Expect & Approvals'
        $verify = Get-SectionContent -Markdown $raw -Heading 'Verify It Worked'
        $troubleshoot = Get-SectionContent -Markdown $raw -Heading 'Troubleshooting'

        $verifyItems = New-Object System.Collections.Generic.List[string]
        foreach ($line in ($verify -split '\r?\n')) {
            if ($line -match '^\s*-\s*\[[ xX]\]\s*(.+)$') {
                $verifyItems.Add($Matches[1].Trim())
            }
        }

        $relPath = ("labs/{0}/{1}" -f $secDir.Name, $cf.Name)

        $chapters.Add([ordered]@{
            id             = $labId
            title          = $shortTitle
            fullTitle      = $fullTitle
            file           = $relPath
            time           = if ($timeMatch.Success) { $timeMatch.Groups[1].Value.Trim() } else { "" }
            track          = if ($trackMatch.Success) { $trackMatch.Groups[1].Value.Trim() } else { "Core" }
            mode           = if ($modeMatch.Success) { $modeMatch.Groups[1].Value.Trim() } else { "" }
            skills         = if ($skillsMatch.Success) { $skillsMatch.Groups[1].Value.Trim() } else { "" }
            goal           = $goal
            howItWorks     = $howItWorks
            prereq         = $prereq
            studioPrep     = $studioPrep
            prompt         = $promptText
            prompts        = $promptsList
            altPromptTitle = $altPromptTitle
            altPromptNote  = $altPromptNote
            altPrompt      = $altPromptText
            expect         = $expect
            verifyItems    = $verifyItems
            troubleshoot   = $troubleshoot
        })
    }

    $trackLabel = if ($chapters.Count -gt 0) { $chapters[0].track } else { "Core" }
    $sections.Add([ordered]@{
        slug     = $secDir.Name
        title    = $secTitle
        summary  = $secSummary
        track    = $trackLabel
        chapters = $chapters
    })
}

$manifest = [ordered]@{
    schemaVersion = 1
    scenario      = "Contoso Equipment & Service Hub"
    repoSlug      = "danieag/power-platform-cmr-labs"
    setupRepoUrl  = "https://github.com/danieag/power-platform-cmr-setup"
    sections      = $sections
}

$json = ($manifest | ConvertTo-Json -Depth 10) -replace "`r`n", "`n"
$jsContent = "// Auto-generated by scripts/Build-DocsManifest.ps1 from labs/**/*.md`n// Do not edit manually; run .\scripts\Build-DocsManifest.ps1 after editing lab chapters.`nwindow.LABS_MANIFEST = $json;`n"

$outPath = Join-Path $RepoRoot 'docs\labs-data.js'
[System.IO.File]::WriteAllText($outPath, $jsContent, (New-Object System.Text.UTF8Encoding($false)))

$totalChapters = ($sections | ForEach-Object { $_.chapters.Count } | Measure-Object -Sum).Sum
Write-Host ("Generated {0} ({1} sections, {2} chapters)" -f $outPath, $sections.Count, $totalChapters)
