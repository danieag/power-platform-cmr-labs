#Requires -Version 5.1
<#
.SYNOPSIS
    Idempotently seeds the 30 linked Contoso Equipment & Service Hub demo records
    into Dataverse across all 4 custom tables using Alternate Key upserts.

.DESCRIPTION
    Option 2 (Fast-Track CLI Seed) for loading assets/sample-data/*.csv into
    your lab Dataverse environment. Automatically resolves:
      - EntitySet names and primary ID columns from live metadata
      - Alternate Key activation status (must be Active before upsert)
      - Exact Choice integer values from PicklistAttributeMetadata (works with ANY prefix)
      - Exact case-sensitive Lookup Navigation Property Names for @odata.bind

    Supports both Dataverse CLI (@microsoft/dataverse) and Azure CLI (az).
    Use -CheckOnly for a read-only dry run before writing anything.

.EXAMPLE
    .\scripts\Seed-SampleData.ps1 -EnvironmentUrl "https://<org>.crm.dynamics.com" -Prefix "dny" -CheckOnly

.EXAMPLE
    .\scripts\Seed-SampleData.ps1 -EnvironmentUrl "https://<org>.crm.dynamics.com" -Prefix "dny"
#>
[CmdletBinding()]
param(
    [string]$EnvironmentUrl,
    [string]$Prefix,
    [ValidateSet('Auto', 'DataverseCli', 'AzureCli')]
    [string]$AuthMode = 'Auto',
    [string]$AzureConfigDir,
    [string]$SampleDataDir = (Join-Path (Split-Path -Parent $PSScriptRoot) 'assets\sample-data'),
    [switch]$CheckOnly,
    [switch]$Accept
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $PSScriptRoot

# 1. Resolve EnvironmentUrl & Prefix from .lab-state.json if omitted
$labStatePath = Join-Path $repoRoot '.lab-state.json'
if (Test-Path -LiteralPath $labStatePath) {
    try {
        $labState = Get-Content -LiteralPath $labStatePath -Raw -Encoding UTF8 | ConvertFrom-Json
        if (-not $EnvironmentUrl -and $labState.PSObject.Properties['environmentUrl'] -and $labState.environmentUrl) {
            $EnvironmentUrl = [string]$labState.environmentUrl
        }
        if (-not $Prefix -and $labState.PSObject.Properties['publisherPrefix'] -and $labState.publisherPrefix) {
            $Prefix = [string]$labState.publisherPrefix
        }
    } catch {
        Write-Warning "Could not parse .lab-state.json: $_"
    }
}

# Fallback: try active dataverse auth who if EnvironmentUrl still missing
$dvCliWhoEnv = $null
$dvCmd = Get-Command dataverse -ErrorAction SilentlyContinue
if ($dvCmd) {
    try {
        $whoOut = (& dataverse auth who 2>$null) -join "`n"
        if ($whoOut -match 'Environment:\s+(https://\S+)') {
            $dvCliWhoEnv = $Matches[1].TrimEnd('/')
            if (-not $EnvironmentUrl) { $EnvironmentUrl = $dvCliWhoEnv }
        }
    } catch { }
}

# Fallback: try active pac env who --json if EnvironmentUrl still missing
if (-not $EnvironmentUrl) {
    $pacCmd = Get-Command pac -ErrorAction SilentlyContinue
    if ($pacCmd) {
        try {
            $pacWho = (& pac env who --json 2>$null | Out-String | ConvertFrom-Json)
            if ($pacWho.OrgUrl) { $EnvironmentUrl = ([string]$pacWho.OrgUrl).TrimEnd('/') }
        } catch { }
    }
}

if (-not $EnvironmentUrl) {
    throw "EnvironmentUrl is required. Pass -EnvironmentUrl 'https://<org>.crm.dynamics.com' or run Lab 0.1 first."
}
$EnvironmentUrl = $EnvironmentUrl.Trim().TrimEnd('/')
if ($EnvironmentUrl -notmatch '^https://[a-zA-Z0-9.-]+$') {
    throw "Invalid EnvironmentUrl format: $EnvironmentUrl"
}

if (-not $Prefix) {
    $Prefix = 'dny'
    Write-Host "No -Prefix provided (and none in .lab-state.json); defaulting to '$Prefix' (starter solution prefix)." -ForegroundColor Yellow
}
$Prefix = $Prefix.Trim().TrimEnd('_').ToLowerInvariant()
if ($Prefix -notmatch '^[a-z][a-z0-9]{1,7}$') {
    throw "Invalid publisher prefix '$Prefix'. Expected 2-8 lowercase letters/digits starting with a letter."
}

# 2. Validate local CSV files exist
$csvFiles = [ordered]@{
    Category = Join-Path $SampleDataDir 'asset-categories.csv'
    Site     = Join-Path $SampleDataDir 'site-locations.csv'
    Asset    = Join-Path $SampleDataDir 'equipment-assets.csv'
    Request  = Join-Path $SampleDataDir 'service-requests.csv'
}
foreach ($k in $csvFiles.Keys) {
    if (-not (Test-Path -LiteralPath $csvFiles[$k])) {
        throw "Missing sample CSV ($k): $($csvFiles[$k])"
    }
}

$categories = @(Import-Csv -LiteralPath $csvFiles.Category)
$sites      = @(Import-Csv -LiteralPath $csvFiles.Site)
$assets     = @(Import-Csv -LiteralPath $csvFiles.Asset)
$requests   = @(Import-Csv -LiteralPath $csvFiles.Request)

# 3. Resolve Auth Transport (DataverseCli vs AzureCli)
$script:Transport = $null
$script:AzToken   = $null

function Initialize-Transport {
    $useDv = $false
    $useAz = $false

    if ($AuthMode -eq 'DataverseCli') {
        if (-not $dvCmd) { throw "AuthMode=DataverseCli requested, but 'dataverse' CLI was not found on PATH." }
        $useDv = $true
    } elseif ($AuthMode -eq 'AzureCli') {
        $useAz = $true
    } else {
        # Auto: prefer Azure CLI token (much faster for 30+ HTTP calls); fall back to Dataverse CLI
        $azCmd = Get-Command az -ErrorAction SilentlyContinue
        if ($azCmd) {
            $prevAzDir = $env:AZURE_CONFIG_DIR
            try {
                if ($AzureConfigDir) { $env:AZURE_CONFIG_DIR = $AzureConfigDir }
                $tok = (& az account get-access-token --resource $EnvironmentUrl --query accessToken -o tsv 2>$null)
                if ($LASTEXITCODE -eq 0 -and -not [string]::IsNullOrWhiteSpace($tok)) {
                    $script:AzToken = $tok.Trim()
                    $useAz = $true
                }
            } finally {
                $env:AZURE_CONFIG_DIR = $prevAzDir
            }
        }
        if (-not $useAz -and $dvCmd) {
            $useDv = $true
        }
    }

    if ($useAz -and -not $script:AzToken) {
        $azCmd = Get-Command az -ErrorAction SilentlyContinue
        if (-not $azCmd) { throw "Azure CLI ('az') not found on PATH. Sign in with 'az login' or use -AuthMode DataverseCli." }
        $prevAzDir = $env:AZURE_CONFIG_DIR
        try {
            if ($AzureConfigDir) { $env:AZURE_CONFIG_DIR = $AzureConfigDir }
            $tok = (& az account get-access-token --resource $EnvironmentUrl --query accessToken -o tsv 2>&1)
            if ($LASTEXITCODE -ne 0 -or [string]::IsNullOrWhiteSpace($tok)) {
                throw "Failed to acquire Azure CLI token for $EnvironmentUrl. Run 'az login' (or pass -AzureConfigDir / -AuthMode DataverseCli)."
            }
            $script:AzToken = ($tok | Out-String).Trim()
        } finally {
            $env:AZURE_CONFIG_DIR = $prevAzDir
        }
    }

    if ($useAz) {
        $script:Transport = 'AzureCli'
    } elseif ($useDv) {
        $script:Transport = 'DataverseCli'
    } else {
        throw "No authenticated CLI found for $EnvironmentUrl. Sign in with 'az login' or 'dataverse auth create' first."
    }
}

function Invoke-DvApi {
    param(
        [ValidateSet('GET', 'PATCH', 'POST')]
        [string]$Method = 'GET',
        [string]$RelativePath,
        [hashtable]$Body
    )

    $apiPath = if ($RelativePath.StartsWith('/api/data/v9.2/')) { $RelativePath } else { "/api/data/v9.2/" + $RelativePath.TrimStart('/') }

    if ($script:Transport -eq 'AzureCli') {
        $headers = @{
            Authorization      = "Bearer $($script:AzToken)"
            Accept             = 'application/json'
            'OData-MaxVersion' = '4.0'
            'OData-Version'    = '4.0'
        }
        $uri = "$EnvironmentUrl$apiPath"
        if ($Method -eq 'GET') {
            return Invoke-RestMethod -Method Get -Uri $uri -Headers $headers
        } else {
            $jsonBody = ($Body | ConvertTo-Json -Depth 10 -Compress)
            $utf8Bytes = [System.Text.Encoding]::UTF8.GetBytes($jsonBody)
            return Invoke-RestMethod -Method $Method -Uri $uri -Headers $headers -ContentType 'application/json; charset=utf-8' -Body $utf8Bytes
        }
    } else {
        $argsList = @('api', 'request', '--target', 'dataverse', '--environment', $EnvironmentUrl, '--method', $Method, '--path', $apiPath)
        $tempBodyFile = $null
        try {
            if ($Body) {
                $tempBodyFile = Join-Path $env:TEMP ("dv-seed-" + [guid]::NewGuid().ToString('N').Substring(0,8) + '.json')
                $jsonBody = ($Body | ConvertTo-Json -Depth 10 -Compress)
                [System.IO.File]::WriteAllText($tempBodyFile, $jsonBody, (New-Object System.Text.UTF8Encoding($false)))
                $argsList += @('--body-file', $tempBodyFile)
            }
            $out = (& dataverse @argsList 2>&1 | Out-String)
            if ($LASTEXITCODE -ne 0) {
                throw "dataverse api request failed ($Method $apiPath): $out"
            }
            if ([string]::IsNullOrWhiteSpace($out)) { return $null }
            return ($out | ConvertFrom-Json)
        } finally {
            if ($tempBodyFile -and (Test-Path -LiteralPath $tempBodyFile)) {
                Remove-Item -LiteralPath $tempBodyFile -Force -ErrorAction SilentlyContinue
            }
        }
    }
}

function Escape-ODataString([string]$Val) {
    return ($Val -replace "'", "''")
}

Write-Host "=== Contoso Equipment & Service Hub — Sample Data Seeder ===" -ForegroundColor Cyan
Write-Host "Target Environment : $EnvironmentUrl"
Write-Host "Publisher Prefix   : ${Prefix}_"
Write-Host "Mode               : $(if ($CheckOnly) { 'CheckOnly (read-only dry run)' } else { 'Upsert (idempotent)' })"

Initialize-Transport
Write-Host "Auth Transport     : $($script:Transport)"

# 4. Verify WhoAmI
$who = Invoke-DvApi -Method GET -RelativePath "WhoAmI()"
Write-Host "Connected UserId   : $($who.UserId) | OrgId: $($who.OrganizationId)"

# 5. Discover metadata for all 4 tables (EntitySetName, PrimaryIdAttribute, Alternate Keys, Lookups, Picklists)
$tableDefs = [ordered]@{
    Category = "${Prefix}_assetcategory"
    Site     = "${Prefix}_sitelocation"
    Asset    = "${Prefix}_equipmentasset"
    Request  = "${Prefix}_servicerequest"
}

$meta = @{}
foreach ($role in $tableDefs.Keys) {
    $logical = $tableDefs[$role]
    $ed = Invoke-DvApi -Method GET -RelativePath "EntityDefinitions(LogicalName='$logical')?`$select=LogicalName,EntitySetName,PrimaryIdAttribute,PrimaryNameAttribute&`$expand=Keys(`$select=LogicalName,EntityKeyIndexStatus,KeyAttributes),ManyToOneRelationships(`$select=SchemaName,ReferencingAttribute,ReferencingEntityNavigationPropertyName,ReferencedEntity)"
    $activeKeys = @($ed.Keys | Where-Object { $_.EntityKeyIndexStatus -eq 'Active' })
    if ($activeKeys.Count -lt 1) {
        throw "Table '$logical' has no Active Alternate Key yet. Wait for Alternate Keys to finish activating before seeding."
    }

    $picklists = Invoke-DvApi -Method GET -RelativePath "EntityDefinitions(LogicalName='$logical')/Attributes/Microsoft.Dynamics.CRM.PicklistAttributeMetadata?`$select=LogicalName&`$expand=OptionSet(`$select=Options)"
    $choiceMap = @{}
    foreach ($attr in $picklists.value) {
        $optLookup = @{}
        foreach ($opt in $attr.OptionSet.Options) {
            $lbl = $opt.Label.UserLocalizedLabel.Label
            if ($lbl) { $optLookup[$lbl.Trim().ToLowerInvariant()] = [int]$opt.Value }
        }
        $choiceMap[$attr.LogicalName] = $optLookup
    }

    $lookupNav = @{}
    foreach ($rel in $ed.ManyToOneRelationships) {
        if ($rel.ReferencingAttribute -like "${Prefix}_*") {
            $lookupNav[$rel.ReferencingAttribute] = $rel.ReferencingEntityNavigationPropertyName
        }
    }

    $meta[$role] = [pscustomobject]@{
        LogicalName        = $ed.LogicalName
        EntitySetName      = $ed.EntitySetName
        PrimaryIdAttribute = $ed.PrimaryIdAttribute
        PrimaryNameAttr    = $ed.PrimaryNameAttribute
        KeyAttribute       = [string]$activeKeys[0].KeyAttributes[0]
        ChoiceMap          = $choiceMap
        LookupNav          = $lookupNav
    }
    Write-Host ("  [OK] {0} -> EntitySet={1}, ActiveKey={2}" -f $ed.LogicalName, $ed.EntitySetName, $activeKeys[0].KeyAttributes[0]) -ForegroundColor Green
}

function Resolve-ChoiceValue {
    param([string]$Role, [string]$AttrName, [string]$Label)
    $map = $meta[$Role].ChoiceMap[$AttrName]
    if (-not $map) { throw "Choice column '$AttrName' not found on $($meta[$Role].LogicalName)" }
    $k = $Label.Trim().ToLowerInvariant()
    if (-not $map.ContainsKey($k)) {
        throw "Choice label '$Label' not found on $($meta[$Role].LogicalName).$AttrName (available: $($map.Keys -join ', '))"
    }
    return $map[$k]
}

# Validate all Choice labels and FK references across the 4 CSVs before any write
$catCodes  = @{}
foreach ($r in $categories) { $catCodes[$r.category_code.Trim()] = $true }
$siteCodes = @{}
foreach ($r in $sites) {
    $siteCodes[$r.site_code.Trim()] = $true
    [void](Resolve-ChoiceValue -Role 'Site' -AttrName "${Prefix}_region" -Label $r.region)
}
$assetTags = @{}
foreach ($r in $assets) {
    $assetTags[$r.asset_tag.Trim()] = $true
    if (-not $catCodes.ContainsKey($r.category_code.Trim())) { throw "Asset $($r.asset_tag) references unknown category_code '$($r.category_code)'" }
    if (-not $siteCodes.ContainsKey($r.site_code.Trim())) { throw "Asset $($r.asset_tag) references unknown site_code '$($r.site_code)'" }
    [void](Resolve-ChoiceValue -Role 'Asset' -AttrName "${Prefix}_status" -Label $r.status)
}
foreach ($r in $requests) {
    if (-not $assetTags.ContainsKey($r.asset_tag.Trim())) { throw "Request $($r.request_code) references unknown asset_tag '$($r.asset_tag)'" }
    if (-not $siteCodes.ContainsKey($r.site_code.Trim())) { throw "Request $($r.request_code) references unknown site_code '$($r.site_code)'" }
    [void](Resolve-ChoiceValue -Role 'Request' -AttrName "${Prefix}_priority" -Label $r.priority)
    [void](Resolve-ChoiceValue -Role 'Request' -AttrName "${Prefix}_requeststatus" -Label $r.request_status)
}

# Verify required navigation properties exist
$navAssetCategory = $meta.Asset.LookupNav["${Prefix}_categoryid"]
$navAssetSite     = $meta.Asset.LookupNav["${Prefix}_sitelocationid"]
$navReqAsset      = $meta.Request.LookupNav["${Prefix}_equipmentassetid"]
$navReqSite       = $meta.Request.LookupNav["${Prefix}_sitelocationid"]
foreach ($pair in @(
    @('Equipment Asset -> Category', $navAssetCategory),
    @('Equipment Asset -> Site Location', $navAssetSite),
    @('Service Request -> Equipment Asset', $navReqAsset),
    @('Service Request -> Site Location', $navReqSite)
)) {
    if (-not $pair[1]) { throw "Missing lookup NavigationPropertyName for $($pair[0]). Ensure Lab 1.2 lookups exist." }
}

Write-Host "`nResolved Lookup Navigation Properties:"
Write-Host "  Equipment Asset -> Category         : $navAssetCategory"
Write-Host "  Equipment Asset -> Site Location    : $navAssetSite"
Write-Host "  Service Request -> Equipment Asset  : $navReqAsset"
Write-Host "  Service Request -> Site Location    : $navReqSite"

Write-Host "`nPlanned Idempotent Upserts (30 total rows):"
Write-Host ("  1. {0} : {1} rows" -f $meta.Category.LogicalName, $categories.Count)
Write-Host ("  2. {0} : {1} rows" -f $meta.Site.LogicalName, $sites.Count)
Write-Host ("  3. {0} : {1} rows" -f $meta.Asset.LogicalName, $assets.Count)
Write-Host ("  4. {0} : {1} rows" -f $meta.Request.LogicalName, $requests.Count)

if ($CheckOnly) {
    Write-Host "`n[PASS] CheckOnly preflight succeeded — all 4 tables, Alternate Keys, Choice options, and Lookup navigation properties are ready. No records were written." -ForegroundColor Green
    exit 0
}

# 6. Explicit approval gate before writing
if (-not $Accept) {
    Write-Host "`nAbout to upsert 30 sample records into $EnvironmentUrl (prefix: ${Prefix}_)." -ForegroundColor Yellow
    $answer = Read-Host "Type SEED to continue (or press Enter to cancel)"
    if ($answer -cne 'SEED') {
        Write-Host "Cancelled. No records were written." -ForegroundColor Yellow
        exit 2
    }
}

# 7. Tier 0 — Asset Categories
Write-Host "`nUpserting Asset Categories..." -ForegroundColor Cyan
foreach ($r in $categories) {
    $code = $r.category_code.Trim()
    $body = @{
        "${Prefix}_name"                  = $r.name.Trim()
        "${Prefix}_description"           = $r.description.Trim()
        "${Prefix}_defaultinspectiondays" = [int]$r.default_inspection_days
    }
    $path = "$($meta.Category.EntitySetName)($($meta.Category.KeyAttribute)='$(Escape-ODataString $code)')"
    [void](Invoke-DvApi -Method PATCH -RelativePath $path -Body $body)
}

# 8. Tier 0 — Site Locations
Write-Host "Upserting Site Locations..." -ForegroundColor Cyan
foreach ($r in $sites) {
    $code = $r.site_code.Trim()
    $body = @{
        "${Prefix}_name"             = $r.name.Trim()
        "${Prefix}_city"             = $r.city.Trim()
        "${Prefix}_region"           = (Resolve-ChoiceValue -Role 'Site' -AttrName "${Prefix}_region" -Label $r.region)
        "${Prefix}_sitemanageremail" = $r.site_manager_email.Trim()
    }
    $path = "$($meta.Site.EntitySetName)($($meta.Site.KeyAttribute)='$(Escape-ODataString $code)')"
    [void](Invoke-DvApi -Method PATCH -RelativePath $path -Body $body)
}

# Query back Tier 0 GUIDs for rock-solid @odata.bind
$catIdMap = @{}
$catRows = Invoke-DvApi -Method GET -RelativePath "$($meta.Category.EntitySetName)?`$select=$($meta.Category.PrimaryIdAttribute),$($meta.Category.KeyAttribute)"
foreach ($row in $catRows.value) { $catIdMap[[string]$row.($meta.Category.KeyAttribute)] = [string]$row.($meta.Category.PrimaryIdAttribute) }

$siteIdMap = @{}
$siteRows = Invoke-DvApi -Method GET -RelativePath "$($meta.Site.EntitySetName)?`$select=$($meta.Site.PrimaryIdAttribute),$($meta.Site.KeyAttribute)"
foreach ($row in $siteRows.value) { $siteIdMap[[string]$row.($meta.Site.KeyAttribute)] = [string]$row.($meta.Site.PrimaryIdAttribute) }

# 9. Tier 1 — Equipment Assets
Write-Host "Upserting Equipment Assets..." -ForegroundColor Cyan
foreach ($r in $assets) {
    $tag = $r.asset_tag.Trim()
    $catId  = $catIdMap[$r.category_code.Trim()]
    $siteId = $siteIdMap[$r.site_code.Trim()]
    $body = @{
        "${Prefix}_name"                = $r.name.Trim()
        "${Prefix}_status"              = (Resolve-ChoiceValue -Role 'Asset' -AttrName "${Prefix}_status" -Label $r.status)
        "${Prefix}_conditionscore"      = [int]$r.condition_score
        "${Prefix}_purchasecost"        = [decimal]$r.purchase_cost
        "${Prefix}_warrantyexpiry"      = $r.warranty_expiry.Trim()
        "${navAssetCategory}@odata.bind" = "/$($meta.Category.EntitySetName)($catId)"
        "${navAssetSite}@odata.bind"     = "/$($meta.Site.EntitySetName)($siteId)"
    }
    $path = "$($meta.Asset.EntitySetName)($($meta.Asset.KeyAttribute)='$(Escape-ODataString $tag)')"
    [void](Invoke-DvApi -Method PATCH -RelativePath $path -Body $body)
}

# Query back Tier 1 GUIDs
$assetIdMap = @{}
$assetRows = Invoke-DvApi -Method GET -RelativePath "$($meta.Asset.EntitySetName)?`$select=$($meta.Asset.PrimaryIdAttribute),$($meta.Asset.KeyAttribute)"
foreach ($row in $assetRows.value) { $assetIdMap[[string]$row.($meta.Asset.KeyAttribute)] = [string]$row.($meta.Asset.PrimaryIdAttribute) }

# 10. Tier 2 — Service Requests
Write-Host "Upserting Service Requests..." -ForegroundColor Cyan
foreach ($r in $requests) {
    $code = $r.request_code.Trim()
    $assetId = $assetIdMap[$r.asset_tag.Trim()]
    $siteId  = $siteIdMap[$r.site_code.Trim()]
    $statusLabel = $r.request_status.Trim()
    $triageDone  = ($statusLabel -in @('In Repair', 'Resolved'))
    $repairDone  = ($statusLabel -eq 'Resolved')

    $body = @{
        "$($meta.Request.PrimaryNameAttr)" = $r.title.Trim()
        "${Prefix}_priority"               = (Resolve-ChoiceValue -Role 'Request' -AttrName "${Prefix}_priority" -Label $r.priority)
        "${Prefix}_requeststatus"          = (Resolve-ChoiceValue -Role 'Request' -AttrName "${Prefix}_requeststatus" -Label $statusLabel)
        "${Prefix}_estimatedcost"          = [decimal]$r.estimated_cost
        "${Prefix}_issuesummary"           = $r.issue_summary.Trim()
        "${Prefix}_triagecomplete"         = $triageDone
        "${Prefix}_repairverified"         = $repairDone
        "${navReqAsset}@odata.bind"        = "/$($meta.Asset.EntitySetName)($assetId)"
        "${navReqSite}@odata.bind"         = "/$($meta.Site.EntitySetName)($siteId)"
    }
    $path = "$($meta.Request.EntitySetName)($($meta.Request.KeyAttribute)='$(Escape-ODataString $code)')"
    [void](Invoke-DvApi -Method PATCH -RelativePath $path -Body $body)
}

# 11. Verify final counts directly from Dataverse
Write-Host "`nVerifying live record counts in Dataverse:" -ForegroundColor Cyan
foreach ($role in @('Category', 'Site', 'Asset', 'Request')) {
    $m = $meta[$role]
    $res = Invoke-DvApi -Method GET -RelativePath "$($m.EntitySetName)?`$select=$($m.PrimaryIdAttribute)"
    Write-Host ("  [OK] {0}: {1} rows" -f $m.LogicalName, @($res.value).Count) -ForegroundColor Green
}

Write-Host "`nSample data seeding complete! Safe to re-run anytime (idempotent via Alternate Keys)." -ForegroundColor Green
exit 0
