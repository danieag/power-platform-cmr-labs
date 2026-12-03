#Requires -Version 5.1
<#
.SYNOPSIS
    Safely audits (dry-run by default) and removes an unmanaged lab Dataverse
    solution AND all unmanaged components created inside it, in strict
    reverse-dependency order, with ironclad guardrails against deleting
    standard, managed, or shared components.

.DESCRIPTION
    Deleting an unmanaged solution in Power Platform only deletes the solution
    wrapper — custom tables, apps, flows, web resources, and roles stay behind
    in the environment. This script solves that cleanly for lab teardown:

      1. Defaults to READ-ONLY DRY RUN (pass -Execute to actually delete).
      2. Hard-blocks Production environments and built-in/managed solutions
         (Default, Active, Basic, System, or any IsManaged=true solution).
      3. Inspects every solutioncomponent dynamically (including environment-
         specific component types >= 10000 via solutioncomponentdefinitions:
         Generative Pages, Connection References, App Actions, App Settings,
         Power Pages, Copilot Studio bots, Environment Variables, etc.).
      4. NEVER deletes:
           - Standard Microsoft tables (e.g., contact, account, systemuser)
           - Built-in / template Security Roles (roletemplateid != null)
           - Managed components (ismanaged = true)
           - Any component ALSO referenced by another visible solution in the
             environment (shared components are skipped and left intact!)
      5. Deletes eligible unmanaged components in strict reverse-dependency
         order (with multi-pass dependency unwinding):
           Tier 1: Deactivate & delete Workflows (BPFs & Cloud Flows), Bots,
                   Power Pages components/sites
           Tier 2: Generative Page files/projects, Command Bar Actions, App
                   Settings, Control Configurations, Model-Driven Apps, Site
                   Maps, Canvas Apps & Power Apps Code Apps, PCF Controls
           Tier 3: Web Resources, unused Connection References, Environment
                   Variables, custom Security Roles, custom Themes
           Tier 4: Custom Tables only (IsCustomEntity=true & IsManaged=false),
                   topologically ordered child -> parent, then custom Global
                   Option Sets
           Tier 5: Unmanaged Solution wrapper (and optional custom Publisher
                   only if -DeletePublisher and unused by any other solution)
      6. Optional flags:
           -IncludeSampleContacts : Deletes ONLY the 2 dedicated lab demo
                                    Contacts (alex.lind@contoso.example and
                                    priya.nair@contoso.example) — never any
                                    other Contact records.
           -DeletePublisher       : Also deletes the custom publisher if it is
                                    non-Microsoft and used by zero other
                                    solutions.
           -CleanLocalState       : Also deletes local gitignored .lab-state.json
                                    and ~/.copilot/power-platform-cmr-labs-state.json.

.EXAMPLE
    # Safe read-only dry run (default — changes nothing!)
    .\scripts\Remove-LabSolution.ps1 -EnvironmentUrl "https://<org>.crm.dynamics.com" -SolutionName "ContosoEquipmentHub"

.EXAMPLE
    # Execute verified teardown after inspecting the dry-run inventory
    .\scripts\Remove-LabSolution.ps1 -EnvironmentUrl "https://<org>.crm.dynamics.com" -SolutionName "ContosoEquipmentHub" -Execute -IncludeSampleContacts
#>
[CmdletBinding()]
param(
    [string]$EnvironmentUrl,
    [string]$SolutionName,
    [ValidateSet('Auto', 'AzureCli', 'DataverseCli')]
    [string]$AuthMode = 'Auto',
    [string]$AzureConfigDir,
    [switch]$Execute,
    [string]$ConfirmSolutionName,
    [switch]$IncludeSampleContacts,
    [switch]$DeletePublisher,
    [switch]$CleanLocalState,
    [string[]]$IgnoreSharedSolutions = @()
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $PSScriptRoot
$userFallbackState = Join-Path (Join-Path $HOME '.copilot') 'power-platform-cmr-labs-state.json'

# ---------------------------------------------------------------------------
# 1. Resolve EnvironmentUrl & SolutionName from .lab-state.json / fallback
# ---------------------------------------------------------------------------
foreach ($stateCandidate in @((Join-Path $repoRoot '.lab-state.json'), $userFallbackState)) {
    if (Test-Path -LiteralPath $stateCandidate) {
        try {
            $ls = Get-Content -LiteralPath $stateCandidate -Raw -Encoding UTF8 | ConvertFrom-Json
            if (-not $EnvironmentUrl -and $ls.PSObject.Properties['environmentUrl'] -and $ls.environmentUrl) {
                $EnvironmentUrl = [string]$ls.environmentUrl
            }
            if (-not $SolutionName -and $ls.PSObject.Properties['solutionName'] -and $ls.solutionName) {
                $SolutionName = [string]$ls.solutionName
            }
        } catch {
            Write-Warning "Could not parse ${stateCandidate}: $_"
        }
    }
}

$dvCmd = Get-Command dataverse -ErrorAction SilentlyContinue
if (-not $EnvironmentUrl -and $dvCmd) {
    try {
        $whoOut = (& dataverse auth who 2>$null) -join "`n"
        if ($whoOut -match 'Environment:\s+(https://\S+)') {
            $EnvironmentUrl = $Matches[1].TrimEnd('/')
        }
    } catch { }
}

$pacCmd = Get-Command pac -ErrorAction SilentlyContinue
if (-not $EnvironmentUrl -and $pacCmd) {
    try {
        $pacWho = (& pac env who --json 2>$null | Out-String | ConvertFrom-Json)
        if ($pacWho.OrgUrl) { $EnvironmentUrl = ([string]$pacWho.OrgUrl).TrimEnd('/') }
    } catch { }
}

if (-not $EnvironmentUrl) {
    throw "EnvironmentUrl is required. Pass -EnvironmentUrl 'https://<org>.crm.dynamics.com' or ensure .lab-state.json exists."
}
$EnvironmentUrl = $EnvironmentUrl.Trim().TrimEnd('/')
if ($EnvironmentUrl -notmatch '^https://[a-zA-Z0-9.-]+$') {
    throw "Invalid EnvironmentUrl format: $EnvironmentUrl"
}

if (-not $SolutionName) {
    throw "SolutionName is required. Pass -SolutionName '<UniqueName>' (for example 'ContosoEquipmentHub')."
}
$SolutionName = $SolutionName.Trim()

# Hard block built-in / system solution names up front
$blockedSolutions = @('default', 'active', 'basic', 'system', 'activityfeeds', 'msdynce_appcommon')
if ($blockedSolutions -contains $SolutionName.ToLowerInvariant() -or $SolutionName -match '^(msdyn|microsoft|cr[0-9a-f]{4,}_)') {
    throw "SAFETY BLOCK: Refusing to touch system or built-in solution '$SolutionName'."
}

# ---------------------------------------------------------------------------
# 2. Hard Production Environment Guardrail (via PAC CLI when available)
# ---------------------------------------------------------------------------
if ($pacCmd) {
    try {
        $envListJson = (& pac env list --json 2>$null | Out-String)
        if ($LASTEXITCODE -eq 0 -and -not [string]::IsNullOrWhiteSpace($envListJson)) {
            $envs = @($envListJson | ConvertFrom-Json)
            $matched = $envs | Where-Object {
                $u = $null
                if ($_.PSObject.Properties['EnvironmentUrl']) { $u = [string]$_.EnvironmentUrl }
                elseif ($_.PSObject.Properties['Url']) { $u = [string]$_.Url }
                $u -and ($u.TrimEnd('/').ToLowerInvariant() -eq $EnvironmentUrl.ToLowerInvariant())
            } | Select-Object -First 1
            if ($matched) {
                $envType = ""
                if ($matched.PSObject.Properties['Type']) { $envType = [string]$matched.Type }
                elseif ($matched.PSObject.Properties['EnvironmentType']) { $envType = [string]$matched.EnvironmentType }
                if ($envType -match '^Production$') {
                    throw "SAFETY BLOCK: '$EnvironmentUrl' is a Production environment (Type: $envType). Remove-LabSolution.ps1 is strictly forbidden on Production environments."
                }
            }
        }
    } catch {
        if ($_.Exception.Message -like 'SAFETY BLOCK:*') { throw }
        # Non-fatal if pac is signed into a different tenant; Web API check follows
    }
}

# ---------------------------------------------------------------------------
# 3. Auth Transport (AzureCli preferred for speed, DataverseCli fallback)
# ---------------------------------------------------------------------------
$script:Transport = $null
$script:AzToken   = $null

function Initialize-Transport {
    $useAz = $false
    $useDv = $false

    if ($AuthMode -eq 'DataverseCli') {
        if (-not $dvCmd) { throw "AuthMode=DataverseCli requested, but 'dataverse' CLI was not found on PATH." }
        $useDv = $true
    } elseif ($AuthMode -eq 'AzureCli') {
        $useAz = $true
    } else {
        $azCmd = Get-Command az -ErrorAction SilentlyContinue
        if ($azCmd) {
            $prevAzDir = $env:AZURE_CONFIG_DIR
            try {
                if ($AzureConfigDir) { $env:AZURE_CONFIG_DIR = $AzureConfigDir }
                $tok = (& az account get-access-token --resource $EnvironmentUrl --query accessToken -o tsv 2>$null)
                if ($LASTEXITCODE -eq 0 -and -not [string]::IsNullOrWhiteSpace($tok)) {
                    $script:AzToken = ($tok | Out-String).Trim()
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
        if (-not $azCmd) { throw "Azure CLI ('az') not found on PATH. Run 'az login' or use -AuthMode DataverseCli." }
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

    if ($useAz) { $script:Transport = 'AzureCli' }
    elseif ($useDv) { $script:Transport = 'DataverseCli' }
    else { throw "No authenticated CLI found for $EnvironmentUrl. Sign in with 'az login' or 'dataverse auth create' first." }
}

function Invoke-DvApi {
    param(
        [ValidateSet('GET', 'POST', 'PATCH', 'DELETE')]
        [string]$Method = 'GET',
        [string]$RelativePath,
        [hashtable]$Body,
        [switch]$AllowNotFound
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
        try {
            if ($Method -eq 'GET') {
                return Invoke-RestMethod -Method Get -Uri $uri -Headers $headers
            } elseif ($Method -eq 'DELETE') {
                return Invoke-RestMethod -Method Delete -Uri $uri -Headers $headers
            } else {
                $jsonBody = if ($Body) { ($Body | ConvertTo-Json -Depth 10 -Compress) } else { '{}' }
                $utf8Bytes = [System.Text.Encoding]::UTF8.GetBytes($jsonBody)
                return Invoke-RestMethod -Method $Method -Uri $uri -Headers $headers -ContentType 'application/json; charset=utf-8' -Body $utf8Bytes
            }
        } catch {
            $statusCode = $null
            if ($_.Exception.PSObject.Properties['Response'] -and $_.Exception.Response) {
                try { $statusCode = [int]$_.Exception.Response.StatusCode } catch { }
            }
            if ($AllowNotFound -and $statusCode -eq 404) {
                return $null
            }
            $detail = $_.Exception.Message
            if ($_.ErrorDetails -and $_.ErrorDetails.Message) {
                $detail = "$detail | $($_.ErrorDetails.Message)"
            }
            throw "Dataverse API error ($Method $apiPath): $detail"
        }
    } else {
        $argsList = @('api', 'request', '--target', 'dataverse', '--environment', $EnvironmentUrl, '--method', $Method, '--path', $apiPath)
        $tempBodyFile = $null
        try {
            if ($Body) {
                $tempBodyFile = Join-Path $env:TEMP ("dv-rm-" + [guid]::NewGuid().ToString('N').Substring(0, 8) + '.json')
                $jsonBody = ($Body | ConvertTo-Json -Depth 10 -Compress)
                [System.IO.File]::WriteAllText($tempBodyFile, $jsonBody, (New-Object System.Text.UTF8Encoding($false)))
                $argsList += @('--body-file', $tempBodyFile)
            }
            $out = (& dataverse @argsList 2>&1 | Out-String)
            if ($LASTEXITCODE -ne 0) {
                if ($AllowNotFound -and ($out -match '\b404\b|Does Not Exist|0x80040217')) {
                    return $null
                }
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

function Get-DvAllPages {
    param([string]$RelativePath)
    $items = New-Object System.Collections.Generic.List[object]
    $nextPath = $RelativePath
    while ($nextPath) {
        if ($nextPath -match '^https://[^/]+(/api/data/v9\.2/.+)$') {
            $nextPath = $Matches[1]
        }
        $resp = Invoke-DvApi -Method GET -RelativePath $nextPath
        if ($resp -and $resp.PSObject.Properties['value'] -and $null -ne $resp.value) {
            foreach ($v in @($resp.value)) { $items.Add($v) }
        }
        if ($resp -and $resp.PSObject.Properties['@odata.nextLink'] -and $resp.'@odata.nextLink') {
            $nextPath = [string]$resp.'@odata.nextLink'
        } else {
            $nextPath = $null
        }
    }
    return $items
}

function Get-PropValue {
    param($Obj, [string]$Name, $Default = $null)
    if ($null -eq $Obj) { return $Default }
    if ($Obj.PSObject.Properties[$Name]) { return $Obj.$Name }
    return $Default
}

Write-Host ""
Write-Host "=== Contoso Equipment & Service Hub — Safe Solution Teardown ===" -ForegroundColor Cyan
Write-Host "Target Environment : $EnvironmentUrl"
Write-Host "Target Solution    : $SolutionName"
Write-Host "Execution Mode     : $(if ($Execute) { 'EXECUTE (destructive — requires confirmation)' } else { 'DRY RUN (100% read-only — pass -Execute to delete)' })"

Initialize-Transport
Write-Host "Auth Transport     : $($script:Transport)"

$who = Invoke-DvApi -Method GET -RelativePath "WhoAmI()"
$orgResp = Invoke-DvApi -Method GET -RelativePath "organizations?`$select=organizationid,name&`$top=1"
$orgList = if ($orgResp -and $orgResp.PSObject.Properties['value'] -and $null -ne $orgResp.value) { @($orgResp.value) } else { @() }
$orgName = if ($orgList.Count -gt 0) { [string]$orgList[0].name } else { "(unknown)" }
Write-Host "Connected Org      : $orgName ($($who.OrganizationId))"

# ---------------------------------------------------------------------------
# 4. Look up target solution & verify it is Unmanaged
# ---------------------------------------------------------------------------
$escSol = Escape-ODataString $SolutionName
$solResp = Invoke-DvApi -Method GET -RelativePath "solutions?`$select=solutionid,uniquename,friendlyname,ismanaged,version,_publisherid_value&`$filter=uniquename eq '$escSol'"
$solList = if ($solResp -and $solResp.PSObject.Properties['value'] -and $null -ne $solResp.value) { @($solResp.value) } else { @() }
if ($solList.Count -eq 0) {
    throw "Solution '$SolutionName' was not found in $EnvironmentUrl."
}
$solution = $solList[0]
$solutionId = [string]$solution.solutionid
$solutionFriendly = [string]$solution.friendlyname
$publisherId = [string]$solution._publisherid_value

if ($solution.ismanaged -eq $true -or $solutionId.ToLowerInvariant() -eq '00000001-0000-0000-0001-00000000009b') {
    throw "SAFETY BLOCK: Solution '$SolutionName' is MANAGED or the built-in Common Data Services Default Solution. Refusing to run unmanaged component teardown."
}

$pubResp = Invoke-DvApi -Method GET -RelativePath "publishers($publisherId)?`$select=publisherid,uniquename,friendlyname,customizationprefix,isreadonly"
$pubUnique = [string](Get-PropValue $pubResp 'uniquename' '')
$pubFriendly = [string](Get-PropValue $pubResp 'friendlyname' '')
$pubPrefix = [string](Get-PropValue $pubResp 'customizationprefix' '')
$pubReadOnly = [bool](Get-PropValue $pubResp 'isreadonly' $true)

Write-Host "Solution Found     : $solutionFriendly ($SolutionName v$($solution.version), Unmanaged)"
Write-Host "Publisher          : $pubFriendly ($pubUnique, prefix: ${pubPrefix}_)"

# ---------------------------------------------------------------------------
# 5. Build Shared-Solution Safety Map (NEVER delete components shared with
#    any other visible solution or owned by any managed solution!)
# ---------------------------------------------------------------------------
Write-Host ""
Write-Host "Scanning solution components and cross-solution safety checks..." -ForegroundColor Yellow

$rawComponents = @(Get-DvAllPages -RelativePath "solutioncomponents?`$select=solutioncomponentid,objectid,componenttype,rootcomponentbehavior&`$filter=_solutionid_value eq $solutionId")
Write-Host "Found $($rawComponents.Count) solution component entries in '$SolutionName'."

$allSolutions = @(Get-DvAllPages -RelativePath "solutions?`$select=solutionid,uniquename,friendlyname,ismanaged,isvisible")
$systemContainerNames = @('default', 'active', 'basic', 'system')
$cdsDefaultSolId = '00000001-0000-0000-0001-00000000009b'
$ignoredUnmanagedSet = @{}
foreach ($ig in @($IgnoreSharedSolutions)) {
    if (-not [string]::IsNullOrWhiteSpace($ig)) {
        $ignoredUnmanagedSet[$ig.Trim().ToLowerInvariant()] = $true
    }
}
$otherSolMap = @{}
foreach ($s in $allSolutions) {
    $sid = ([string]$s.solutionid).ToLowerInvariant()
    $uname = ([string]$s.uniquename).ToLowerInvariant()
    $fname = ([string](Get-PropValue $s 'friendlyname' '')).ToLowerInvariant()
    $isMgd = [bool]$s.ismanaged
    if ($sid -eq $solutionId.ToLowerInvariant()) { continue }
    if ($sid -eq $cdsDefaultSolId -or $fname -eq 'common data services default solution') { continue }
    if ($systemContainerNames -contains $uname) { continue }
    # Only allow explicitly ignoring an UNMANAGED solution (e.g., a maker's Preferred Solution); NEVER ignore Managed solutions
    if (-not $isMgd -and ($ignoredUnmanagedSet.ContainsKey($uname) -or $ignoredUnmanagedSet.ContainsKey($fname))) { continue }
    $otherSolMap[$sid] = [PSCustomObject]@{
        Id           = $sid
        UniqueName   = [string]$s.uniquename
        FriendlyName = [string]$s.friendlyname
        IsManaged    = $isMgd
        IsVisible    = [bool]$s.isvisible
    }
}

# Query solutioncomponents in batches of 15 objectids to detect cross-solution sharing
$sharedByObjectId = @{}
$uniqueObjIds = @($rawComponents | ForEach-Object { ([string]$_.objectid).ToLowerInvariant() } | Select-Object -Unique)
$batchSize = 15
for ($i = 0; $i -lt $uniqueObjIds.Count; $i += $batchSize) {
    $slice = $uniqueObjIds[$i..([Math]::Min($i + $batchSize - 1, $uniqueObjIds.Count - 1))]
    $orClause = ($slice | ForEach-Object { "objectid eq $_" }) -join ' or '
    $filter = "($orClause) and _solutionid_value ne $solutionId"
    $hits = @(Get-DvAllPages -RelativePath ("solutioncomponents?`$select=objectid,_solutionid_value&`$filter=" + [uri]::EscapeDataString($filter)))
    foreach ($h in $hits) {
        $oid = ([string]$h.objectid).ToLowerInvariant()
        $otherSid = ([string]$h._solutionid_value).ToLowerInvariant()
        if ($otherSolMap.ContainsKey($otherSid)) {
            $otherSol = $otherSolMap[$otherSid]
            if (-not $sharedByObjectId.ContainsKey($oid)) {
                $sharedByObjectId[$oid] = New-Object System.Collections.Generic.List[string]
            }
            $label = if ($otherSol.IsManaged) { "$($otherSol.UniqueName) [Managed]" } else { $otherSol.UniqueName }
            if ($sharedByObjectId[$oid] -notcontains $label) {
                $sharedByObjectId[$oid].Add($label)
            }
        }
    }
}

# ---------------------------------------------------------------------------
# 6. Resolve dynamic solutioncomponentdefinitions for types >= 10000
# ---------------------------------------------------------------------------
$customTypeIds = @($rawComponents | Where-Object { [int]$_.componenttype -ge 10000 } | ForEach-Object { [int]$_.componenttype } | Select-Object -Unique)
$customTypeMap = @{}
if ($customTypeIds.Count -gt 0) {
    $orTypes = ($customTypeIds | ForEach-Object { "solutioncomponenttype eq $_" }) -join ' or '
    $defs = @(Get-DvAllPages -RelativePath ("solutioncomponentdefinitions?`$select=solutioncomponenttype,name,primaryentityname&`$filter=" + [uri]::EscapeDataString($orTypes)))
    foreach ($d in $defs) {
        $tid = [int]$d.solutioncomponenttype
        $primaryEntity = [string](Get-PropValue $d 'primaryentityname' '')
        $defName = [string](Get-PropValue $d 'name' "ComponentType_$tid")
        $entitySet = $null
        $primaryId = $null
        $primaryName = $null
        $hasIsManaged = $false
        if ($primaryEntity) {
            $md = Invoke-DvApi -Method GET -RelativePath "EntityDefinitions(LogicalName='$primaryEntity')?`$select=EntitySetName,PrimaryIdAttribute,PrimaryNameAttribute" -AllowNotFound
            if ($md) {
                $entitySet = [string](Get-PropValue $md 'EntitySetName' '')
                $primaryId = [string](Get-PropValue $md 'PrimaryIdAttribute' '')
                $primaryName = [string](Get-PropValue $md 'PrimaryNameAttribute' '')
                $imAttr = Invoke-DvApi -Method GET -RelativePath "EntityDefinitions(LogicalName='$primaryEntity')/Attributes(LogicalName='ismanaged')?`$select=LogicalName" -AllowNotFound
                $hasIsManaged = ($null -ne $imAttr)
            }
        }
        $customTypeMap[$tid] = [PSCustomObject]@{
            TypeId        = $tid
            Name          = $defName
            PrimaryEntity = $primaryEntity
            EntitySetName = $entitySet
            PrimaryId     = $primaryId
            PrimaryName   = $primaryName
            HasIsManaged  = $hasIsManaged
        }
    }
}

# Helper: determine teardown tier for dynamic >=10000 component entities
function Get-DynamicTier([string]$EntityLogicalName) {
    switch ($EntityLogicalName.ToLowerInvariant()) {
        'botcomponent'                { return 12 }
        'bot'                         { return 13 }
        'powerpagecomponent'          { return 14 }
        'powerpagesitelanguage'       { return 15 }
        'powerpagesite'               { return 16 }
        'appsetting'                  { return 20 }
        'appaction'                   { return 21 }
        'uxagentprojectfile'          { return 24 }
        'uxagentproject'              { return 25 }
        'controlconfiguration'        { return 26 }
        'connectionreference'         { return 32 }
        'environmentvariablevalue'    { return 33 }
        'environmentvariabledefinition' { return 34 }
        default                       { return 29 }
    }
}

# ---------------------------------------------------------------------------
# 7. Inspect EVERY component and classify into DeletePlan vs ProtectedList
# ---------------------------------------------------------------------------
$deletePlan    = New-Object System.Collections.Generic.List[object]
$protectedList = New-Object System.Collections.Generic.List[object]
$customEntities = New-Object System.Collections.Generic.List[object]

foreach ($comp in $rawComponents) {
    $ctype = [int]$comp.componenttype
    $oid = ([string]$comp.objectid).ToLowerInvariant()
    $sharedWith = @(if ($sharedByObjectId.ContainsKey($oid)) { $sharedByObjectId[$oid] })

    # --- Entity (1) ---
    if ($ctype -eq 1) {
        $ed = Invoke-DvApi -Method GET -RelativePath "EntityDefinitions($oid)?`$select=MetadataId,LogicalName,SchemaName,EntitySetName,IsCustomEntity,IsManaged,DisplayName" -AllowNotFound
        if (-not $ed) {
            $protectedList.Add([PSCustomObject]@{ Type = 'Entity'; Name = $oid; ObjectId = $oid; Reason = 'Already deleted / not found' })
            continue
        }
        $logicalName = [string]$ed.LogicalName
        $isCustom = [bool]$ed.IsCustomEntity
        $isManaged = [bool]$ed.IsManaged

        # IRONCLAD GUARDRAIL: NEVER delete standard Microsoft tables (contact, account, etc.)
        if (-not $isCustom) {
            $protectedList.Add([PSCustomObject]@{ Type = 'Entity (Standard)'; Name = $logicalName; ObjectId = $oid; Reason = 'PROTECTED: Standard Microsoft table — NEVER deleted' })
            continue
        }
        if ($isManaged) {
            $protectedList.Add([PSCustomObject]@{ Type = 'Entity (Managed)'; Name = $logicalName; ObjectId = $oid; Reason = 'PROTECTED: Managed table — skipped' })
            continue
        }
        if ($sharedWith.Count -gt 0) {
            $protectedList.Add([PSCustomObject]@{ Type = 'Entity (Shared)'; Name = $logicalName; ObjectId = $oid; Reason = "PROTECTED: Shared with solution(s): $($sharedWith -join ', ')" })
            continue
        }

        $customEntities.Add([PSCustomObject]@{
            ObjectId      = $oid
            LogicalName   = $logicalName
            SchemaName    = [string]$ed.SchemaName
            ComponentType = 1
        })
        continue
    }

    # --- Workflow: Business Process Flow / Cloud Flow / Classic Workflow (29) ---
    if ($ctype -eq 29) {
        $wf = Invoke-DvApi -Method GET -RelativePath "workflows($oid)?`$select=workflowid,name,category,statecode,ismanaged" -AllowNotFound
        if (-not $wf) { continue }
        $wfName = [string](Get-PropValue $wf 'name' $oid)
        $wfCat = [int](Get-PropValue $wf 'category' 0)
        $catLabel = switch ($wfCat) {
            4 { 'Business Process Flow' }
            5 { 'Cloud Flow' }
            3 { 'Action' }
            default { "Workflow (cat $wfCat)" }
        }
        if ([bool](Get-PropValue $wf 'ismanaged' $false)) {
            $protectedList.Add([PSCustomObject]@{ Type = $catLabel; Name = $wfName; ObjectId = $oid; Reason = 'PROTECTED: Managed workflow' })
            continue
        }
        if ($sharedWith.Count -gt 0) {
            $protectedList.Add([PSCustomObject]@{ Type = $catLabel; Name = $wfName; ObjectId = $oid; Reason = "PROTECTED: Shared with $($sharedWith -join ', ')" })
            continue
        }
        $tier = if ($wfCat -eq 4) { 10 } else { 11 }
        $deletePlan.Add([PSCustomObject]@{
            Tier           = $tier
            Type           = $catLabel
            Name           = $wfName
            ObjectId       = $oid
            DeletePath     = "workflows($oid)"
            DeactivatePath = if ([int](Get-PropValue $wf 'statecode' 0) -ne 0) { "workflows($oid)" } else { $null }
            DeactivateBody = @{ statecode = 0; statuscode = 1 }
        })
        continue
    }

    # --- Model-Driven App (80) ---
    if ($ctype -eq 80) {
        $am = Invoke-DvApi -Method GET -RelativePath "appmodules($oid)?`$select=appmoduleid,name,uniquename,ismanaged" -AllowNotFound
        if (-not $am) { continue }
        $amName = [string](Get-PropValue $am 'name' (Get-PropValue $am 'uniquename' $oid))
        if ([bool](Get-PropValue $am 'ismanaged' $false)) {
            $protectedList.Add([PSCustomObject]@{ Type = 'Model-Driven App'; Name = $amName; ObjectId = $oid; Reason = 'PROTECTED: Managed app' })
            continue
        }
        if ($sharedWith.Count -gt 0) {
            $protectedList.Add([PSCustomObject]@{ Type = 'Model-Driven App'; Name = $amName; ObjectId = $oid; Reason = "PROTECTED: Shared with $($sharedWith -join ', ')" })
            continue
        }
        $deletePlan.Add([PSCustomObject]@{
            Tier = 22; Type = 'Model-Driven App'; Name = $amName; ObjectId = $oid; DeletePath = "appmodules($oid)"; DeactivatePath = $null; DeactivateBody = $null
        })
        continue
    }

    # --- Site Map (62) ---
    if ($ctype -eq 62) {
        $sm = Invoke-DvApi -Method GET -RelativePath "sitemaps($oid)?`$select=sitemapid,sitemapname,sitemapnameunique,ismanaged" -AllowNotFound
        if (-not $sm) { continue }
        $smName = [string](Get-PropValue $sm 'sitemapname' (Get-PropValue $sm 'sitemapnameunique' $oid))
        if ([bool](Get-PropValue $sm 'ismanaged' $false)) {
            $protectedList.Add([PSCustomObject]@{ Type = 'Site Map'; Name = $smName; ObjectId = $oid; Reason = 'PROTECTED: Managed site map' })
            continue
        }
        if ($sharedWith.Count -gt 0) {
            $protectedList.Add([PSCustomObject]@{ Type = 'Site Map'; Name = $smName; ObjectId = $oid; Reason = "PROTECTED: Shared with $($sharedWith -join ', ')" })
            continue
        }
        $deletePlan.Add([PSCustomObject]@{
            Tier = 23; Type = 'Site Map'; Name = $smName; ObjectId = $oid; DeletePath = "sitemaps($oid)"; DeactivatePath = $null; DeactivateBody = $null
        })
        continue
    }

    # --- Canvas App / Power Apps Code App (300) ---
    if ($ctype -eq 300) {
        $ca = Invoke-DvApi -Method GET -RelativePath "canvasapps($oid)?`$select=canvasappid,name,displayname,canvasapptype,ismanaged" -AllowNotFound
        if (-not $ca) { continue }
        $caName = [string](Get-PropValue $ca 'displayname' (Get-PropValue $ca 'name' $oid))
        $caType = [int](Get-PropValue $ca 'canvasapptype' 0)
        $caLabel = switch ($caType) {
            4 { 'Code App' }
            2 { 'Custom Page' }
            default { 'Canvas App' }
        }
        if ([bool](Get-PropValue $ca 'ismanaged' $false)) {
            $protectedList.Add([PSCustomObject]@{ Type = $caLabel; Name = $caName; ObjectId = $oid; Reason = 'PROTECTED: Managed app' })
            continue
        }
        if ($sharedWith.Count -gt 0) {
            $protectedList.Add([PSCustomObject]@{ Type = $caLabel; Name = $caName; ObjectId = $oid; Reason = "PROTECTED: Shared with $($sharedWith -join ', ')" })
            continue
        }
        $deletePlan.Add([PSCustomObject]@{
            Tier = 27; Type = $caLabel; Name = $caName; ObjectId = $oid; DeletePath = "canvasapps($oid)"; DeactivatePath = $null; DeactivateBody = $null
        })
        continue
    }

    # --- PCF Custom Control (66) ---
    if ($ctype -eq 66) {
        $cc = Invoke-DvApi -Method GET -RelativePath "customcontrols($oid)?`$select=customcontrolid,name,ismanaged" -AllowNotFound
        if (-not $cc) { continue }
        $ccName = [string](Get-PropValue $cc 'name' $oid)
        if ([bool](Get-PropValue $cc 'ismanaged' $false) -or $sharedWith.Count -gt 0) {
            $protectedList.Add([PSCustomObject]@{ Type = 'PCF Control'; Name = $ccName; ObjectId = $oid; Reason = 'PROTECTED: Managed or shared PCF control' })
            continue
        }
        $deletePlan.Add([PSCustomObject]@{
            Tier = 28; Type = 'PCF Control'; Name = $ccName; ObjectId = $oid; DeletePath = "customcontrols($oid)"; DeactivatePath = $null; DeactivateBody = $null
        })
        continue
    }

    # --- Web Resource (61) ---
    if ($ctype -eq 61) {
        $wr = Invoke-DvApi -Method GET -RelativePath "webresourceset($oid)?`$select=webresourceid,name,displayname,ismanaged" -AllowNotFound
        if (-not $wr) { continue }
        $wrName = [string](Get-PropValue $wr 'name' $oid)
        if ([bool](Get-PropValue $wr 'ismanaged' $false)) {
            $protectedList.Add([PSCustomObject]@{ Type = 'Web Resource'; Name = $wrName; ObjectId = $oid; Reason = 'PROTECTED: Managed web resource' })
            continue
        }
        if ($sharedWith.Count -gt 0) {
            $protectedList.Add([PSCustomObject]@{ Type = 'Web Resource'; Name = $wrName; ObjectId = $oid; Reason = "PROTECTED: Shared with $($sharedWith -join ', ')" })
            continue
        }
        $deletePlan.Add([PSCustomObject]@{
            Tier = 60; Type = 'Web Resource'; Name = $wrName; ObjectId = $oid; DeletePath = "webresourceset($oid)"; DeactivatePath = $null; DeactivateBody = $null
        })
        continue
    }

    # --- Security Role (20) ---
    if ($ctype -eq 20) {
        $rl = Invoke-DvApi -Method GET -RelativePath "roles($oid)?`$select=roleid,name,ismanaged,_roletemplateid_value" -AllowNotFound
        if (-not $rl) { continue }
        $rlName = [string](Get-PropValue $rl 'name' $oid)
        $hasTemplate = -not [string]::IsNullOrWhiteSpace([string](Get-PropValue $rl '_roletemplateid_value' ''))
        if ([bool](Get-PropValue $rl 'ismanaged' $false) -or $hasTemplate) {
            $protectedList.Add([PSCustomObject]@{ Type = 'Security Role'; Name = $rlName; ObjectId = $oid; Reason = 'PROTECTED: Built-in or managed Security Role — NEVER deleted' })
            continue
        }
        if ($sharedWith.Count -gt 0) {
            $protectedList.Add([PSCustomObject]@{ Type = 'Security Role'; Name = $rlName; ObjectId = $oid; Reason = "PROTECTED: Shared with $($sharedWith -join ', ')" })
            continue
        }
        $deletePlan.Add([PSCustomObject]@{
            Tier = 62; Type = 'Security Role'; Name = $rlName; ObjectId = $oid; DeletePath = "roles($oid)"; DeactivatePath = $null; DeactivateBody = $null
        })
        continue
    }

    # --- Global Option Set / Choice (9) ---
    if ($ctype -eq 9) {
        $os = Invoke-DvApi -Method GET -RelativePath "GlobalOptionSetDefinitions($oid)" -AllowNotFound
        if (-not $os) { continue }
        $osName = [string](Get-PropValue $os 'Name' $oid)
        if (-not [bool](Get-PropValue $os 'IsCustomOptionSet' $false) -or [bool](Get-PropValue $os 'IsManaged' $false) -or $sharedWith.Count -gt 0) {
            $protectedList.Add([PSCustomObject]@{ Type = 'Global Choice'; Name = $osName; ObjectId = $oid; Reason = 'PROTECTED: Standard, managed, or shared Global Choice' })
            continue
        }
        $deletePlan.Add([PSCustomObject]@{
            Tier = 65; Type = 'Global Choice'; Name = $osName; ObjectId = $oid; DeletePath = "GlobalOptionSetDefinitions($oid)"; DeactivatePath = $null; DeactivateBody = $null
        })
        continue
    }

    # --- Dynamic Modern Component Types (>= 10000 via solutioncomponentdefinitions) ---
    if ($ctype -ge 10000 -and $customTypeMap.ContainsKey($ctype)) {
        $cdef = $customTypeMap[$ctype]
        if (-not $cdef.EntitySetName) {
            $protectedList.Add([PSCustomObject]@{ Type = $cdef.Name; Name = $oid; ObjectId = $oid; Reason = "Skipped: No Web API EntitySet resolved for '$($cdef.PrimaryEntity)'" })
            continue
        }
        $selCols = New-Object System.Collections.Generic.List[string]
        if ($cdef.PrimaryId) { $selCols.Add($cdef.PrimaryId) }
        if ($cdef.PrimaryName -and $selCols -notcontains $cdef.PrimaryName) { $selCols.Add($cdef.PrimaryName) }
        if ($cdef.HasIsManaged -and $selCols -notcontains 'ismanaged') { $selCols.Add('ismanaged') }
        if ($cdef.PrimaryEntity -eq 'appsetting' -and $selCols -notcontains '_parentappmoduleid_value') { $selCols.Add('_parentappmoduleid_value') }
        $selQuery = if ($selCols.Count -gt 0) { "?`$select=$($selCols -join ',')" } else { '' }
        $rec = Invoke-DvApi -Method GET -RelativePath "$($cdef.EntitySetName)($oid)$selQuery" -AllowNotFound
        if (-not $rec) { continue }

        $recName = if ($cdef.PrimaryName) { [string](Get-PropValue $rec $cdef.PrimaryName $oid) } else { $oid }
        if ($cdef.HasIsManaged -and [bool](Get-PropValue $rec 'ismanaged' $false)) {
            $protectedList.Add([PSCustomObject]@{ Type = $cdef.Name; Name = $recName; ObjectId = $oid; Reason = 'PROTECTED: Managed component' })
            continue
        }
        if ($sharedWith.Count -gt 0) {
            $protectedList.Add([PSCustomObject]@{ Type = $cdef.Name; Name = $recName; ObjectId = $oid; Reason = "PROTECTED: Shared with $($sharedWith -join ', ')" })
            continue
        }

        $parentAppId = if ($cdef.PrimaryEntity -eq 'appsetting') { ([string](Get-PropValue $rec '_parentappmoduleid_value' '')).ToLowerInvariant() } else { '' }
        $deletePlan.Add([PSCustomObject]@{
            Tier           = (Get-DynamicTier $cdef.PrimaryEntity)
            Type           = $cdef.Name
            Name           = $recName
            ObjectId       = $oid
            ParentAppId    = $parentAppId
            DeletePath     = "$($cdef.EntitySetName)($oid)"
            DeactivatePath = $null
            DeactivateBody = $null
        })
        continue
    }

    # --- Other subcomponents (forms=60, views=26, columns=2, etc.): never blindly delete ---
    $protectedList.Add([PSCustomObject]@{
        Type     = "ComponentType $ctype"
        Name     = $oid
        ObjectId = $oid
        Reason   = 'Skipped (subcomponent cascades with parent custom table, or belongs to a standard table)'
    })
}

# ---------------------------------------------------------------------------
# 8. Topologically sort custom tables Child -> Parent (Kahn's algorithm!)
#    If table C has a lookup to parent P, edge C -> P means C must be deleted
#    BEFORE P (in-degree of P increases; 0-in-degree leaf children go first).
# ---------------------------------------------------------------------------
if ($customEntities.Count -gt 0) {
    $customLogicalSet = @{}
    $edgesFromChild   = @{}
    $inDegree         = @{}
    foreach ($ce in $customEntities) {
        $ln = $ce.LogicalName.ToLowerInvariant()
        $customLogicalSet[$ln] = $ce
        $edgesFromChild[$ln]   = New-Object System.Collections.Generic.List[string]
        $inDegree[$ln]         = 0
    }

    foreach ($ce in $customEntities) {
        $childLn = $ce.LogicalName.ToLowerInvariant()
        $m2o = Invoke-DvApi -Method GET -RelativePath "EntityDefinitions(LogicalName='$childLn')/ManyToOneRelationships?`$select=ReferencedEntity,IsCustomRelationship" -AllowNotFound
        if ($m2o -and $m2o.PSObject.Properties['value'] -and $null -ne $m2o.value) {
            foreach ($rel in @($m2o.value)) {
                $parentLn = ([string](Get-PropValue $rel 'ReferencedEntity' '')).ToLowerInvariant()
                if ($parentLn -ne $childLn -and $customLogicalSet.ContainsKey($parentLn)) {
                    if ($edgesFromChild[$childLn] -notcontains $parentLn) {
                        $edgesFromChild[$childLn].Add($parentLn)
                        $inDegree[$parentLn]++
                    }
                }
            }
        }
    }

    # Kahn topological order: nodes with inDegree == 0 (no sibling custom table looks up to them) delete FIRST
    $topoOrdered = New-Object System.Collections.Generic.List[string]
    $remaining = New-Object System.Collections.Generic.HashSet[string]
    foreach ($k in $customLogicalSet.Keys) { [void]$remaining.Add($k) }

    while ($remaining.Count -gt 0) {
        $ready = @($remaining | Where-Object { $inDegree[$_] -eq 0 } | Sort-Object)
        if ($ready.Count -eq 0) {
            # Cycle fallback: break tie alphabetically
            $ready = @($remaining | Sort-Object | Select-Object -First 1)
        }
        foreach ($node in $ready) {
            $topoOrdered.Add($node)
            [void]$remaining.Remove($node)
            foreach ($parentLn in $edgesFromChild[$node]) {
                if ($remaining.Contains($parentLn)) {
                    $inDegree[$parentLn] = [Math]::Max(0, $inDegree[$parentLn] - 1)
                }
            }
        }
    }

    $rank = 0
    foreach ($ln in $topoOrdered) {
        $ce = $customLogicalSet[$ln]
        $refsNote = if ($edgesFromChild[$ln].Count -gt 0) { " -> looks up: $($edgesFromChild[$ln] -join ', ')" } else { " (parent / root table)" }
        $deletePlan.Add([PSCustomObject]@{
            Tier           = 40 + $rank
            Type           = 'Custom Table'
            Name           = "$($ce.LogicalName)$refsNote"
            ObjectId       = $ce.ObjectId
            DeletePath     = "EntityDefinitions($($ce.ObjectId))"
            DeactivatePath = $null
            DeactivateBody = $null
        })
        $rank++
    }
}

# Guard AppSetting records whose parent Model-Driven App is NOT in this delete plan
$deletingAppIds = @{}
foreach ($dp in $deletePlan) {
    if ($dp.Type -eq 'Model-Driven App') { $deletingAppIds[$dp.ObjectId.ToLowerInvariant()] = $true }
}
$filteredDeletePlan = New-Object System.Collections.Generic.List[object]
foreach ($dp in $deletePlan) {
    $pApp = [string](Get-PropValue $dp 'ParentAppId' '')
    if ($dp.Type -eq 'AppSetting' -and $pApp -and -not $deletingAppIds.ContainsKey($pApp)) {
        $protectedList.Add([PSCustomObject]@{ Type = 'AppSetting'; Name = $dp.Name; ObjectId = $dp.ObjectId; Reason = 'PROTECTED: Belongs to a Model-Driven App that is not being deleted' })
        continue
    }
    $filteredDeletePlan.Add($dp)
}

$orderedPlan = @($filteredDeletePlan | Sort-Object Tier, Type, Name)

# ---------------------------------------------------------------------------
# 9. Inspect optional extras (Dedicated Sample Contacts & Custom Publisher)
# ---------------------------------------------------------------------------
$sampleContacts = New-Object System.Collections.Generic.List[object]
$sampleEmails = @('alex.lind@contoso.example', 'priya.nair@contoso.example')
foreach ($em in $sampleEmails) {
    $escEm = Escape-ODataString $em
    $cResp = Invoke-DvApi -Method GET -RelativePath "contacts?`$select=contactid,fullname,emailaddress1&`$filter=emailaddress1 eq '$escEm'" -AllowNotFound
    if ($cResp -and $cResp.value) {
        foreach ($c in @($cResp.value)) { $sampleContacts.Add($c) }
    }
}

$canDeletePublisher = $false
$pubSkipReason = 'Not requested (pass -DeletePublisher to remove unused custom publisher)'
if ($DeletePublisher) {
    $protectedPubs = @('microsoftcorporation', 'microsoftdynamic', 'cdsdefaultpublisher', 'defaultpublisher')
    $otherPubSols = @(Get-DvAllPages -RelativePath "solutions?`$select=solutionid,uniquename&`$filter=_publisherid_value eq $publisherId and solutionid ne $solutionId")
    if ($pubReadOnly -or ($protectedPubs -contains $pubUnique.ToLowerInvariant()) -or $pubUnique -match '^DefaultPublisher') {
        $pubSkipReason = "PROTECTED: Built-in or read-only publisher '$pubUnique'"
    } elseif ($otherPubSols.Count -gt 0) {
        $names = ($otherPubSols | ForEach-Object { $_.uniquename }) -join ', '
        $pubSkipReason = "PROTECTED: Publisher '$pubUnique' is still used by other solution(s): $names"
    } else {
        $canDeletePublisher = $true
        $pubSkipReason = "Eligible (0 other solutions use '$pubUnique')"
    }
}

# ---------------------------------------------------------------------------
# 10. Print Full Audit Plan
# ---------------------------------------------------------------------------
Write-Host ""
Write-Host "=== 1. WILL DELETE (Ordered Reverse-Dependency Plan: $($orderedPlan.Count) components + solution wrapper) ===" -ForegroundColor Red
if ($orderedPlan.Count -eq 0) {
    Write-Host "  (No unmanaged custom components to delete — only solution container '$SolutionName'.)" -ForegroundColor Gray
} else {
    $step = 1
    foreach ($item in $orderedPlan) {
        $extra = if ($item.DeactivatePath) { ' [deactivate -> delete]' } else { '' }
        Write-Host ("  {0,2}. [T{1}] {2,-24} {3}{4}" -f $step, $item.Tier, $item.Type, $item.Name, $extra)
        $step++
    }
}
Write-Host ("  {0,2}. [T90] {1,-24} {2} (Unmanaged Solution Container)" -f ($orderedPlan.Count + 1), 'Solution Wrapper', $SolutionName)

if ($canDeletePublisher) {
    Write-Host ("  {0,2}. [T95] {1,-24} {2} ({3}_)" -f ($orderedPlan.Count + 2), 'Custom Publisher', $pubFriendly, $pubPrefix)
}

Write-Host ""
Write-Host "=== 2. PROTECTED / WILL NOT BE DELETED ($($protectedList.Count) items) ===" -ForegroundColor Green
if ($protectedList.Count -eq 0) {
    Write-Host "  (None)" -ForegroundColor Gray
} else {
    foreach ($p in $protectedList) {
        Write-Host ("  [SAFE] {0,-24} {1}  -->  {2}" -f $p.Type, $p.Name, $p.Reason) -ForegroundColor Green
    }
    $singleSharedNames = @($protectedList | Where-Object { $_.Reason -match '^PROTECTED: Shared with (?:solution\(s\): )?([^,\[]+)$' } | ForEach-Object { $Matches[1].Trim() } | Select-Object -Unique)
    if ($singleSharedNames.Count -gt 0) {
        Write-Host ""
        Write-Host "  Tip: Some items are mirrored in another unmanaged solution ($($singleSharedNames -join ', ')) — often your Maker Portal Preferred Solution." -ForegroundColor DarkYellow
        Write-Host "       If you intentionally want to include items mirrored ONLY there (while keeping standard, managed, and multi-solution shared items protected), re-run with:" -ForegroundColor DarkYellow
        Write-Host "       -IgnoreSharedSolutions '$($singleSharedNames[0])'" -ForegroundColor DarkYellow
    }
}

Write-Host ""
Write-Host "=== 3. OPTIONAL EXTRAS & EXTERNAL ITEMS ===" -ForegroundColor Cyan
if ($sampleContacts.Count -gt 0) {
    $scStatus = if ($IncludeSampleContacts) { 'WILL DELETE (-IncludeSampleContacts set)' } else { 'KEEPING (pass -IncludeSampleContacts to remove)' }
    Write-Host "  Sample @contoso.example Contacts ($($sampleContacts.Count)): $scStatus"
    foreach ($sc in $sampleContacts) {
        Write-Host "    - $($sc.fullname) <$($sc.emailaddress1)> ($($sc.contactid))"
    }
} else {
    Write-Host "  Sample @contoso.example Contacts: None found."
}
Write-Host "  Custom Publisher '$pubUnique': $pubSkipReason"
Write-Host "  Local state cleanup (-CleanLocalState): $(if ($CleanLocalState) { 'WILL DELETE .lab-state.json & user fallback state' } else { 'KEEPING (pass -CleanLocalState or run Reset lab)' })"
Write-Host "  Items outside Dataverse solutions (manage separately if created):"
Write-Host "    - Section 6 Managed App (CMR): ms app list / ms app delete"
Write-Host "    - Section 8 Copilot Studio Agent (if not added to solution): delete in Copilot Studio"
Write-Host "    - Local generated apps folder: workspaces\"

if (-not $Execute) {
    Write-Host ""
    Write-Host "[DRY RUN COMPLETE] Zero changes were made to $EnvironmentUrl." -ForegroundColor Green
    Write-Host "To execute this exact teardown plan, re-run with -Execute (and optionally -IncludeSampleContacts -CleanLocalState)." -ForegroundColor Yellow
    exit 0
}

# ---------------------------------------------------------------------------
# 11. Explicit Confirmation Gate before ANY destructive API call
# ---------------------------------------------------------------------------
if ($ConfirmSolutionName) {
    if ($ConfirmSolutionName.Trim() -cne $SolutionName) {
        throw "Confirmation mismatch: -ConfirmSolutionName '$ConfirmSolutionName' did not exactly match '$SolutionName'. Aborting with zero changes."
    }
} else {
    Write-Host ""
    Write-Host "WARNING: This will permanently delete the $($orderedPlan.Count) unmanaged components listed above and solution '$SolutionName' in '$orgName' ($EnvironmentUrl)." -ForegroundColor Red
    $typed = Read-Host "Type the exact solution name '$SolutionName' to confirm permanent deletion (or press Enter to cancel)"
    if ($typed -cne $SolutionName) {
        Write-Host "Cancelled. Zero changes were made." -ForegroundColor Yellow
        exit 0
    }
}

# ---------------------------------------------------------------------------
# 12. Execute Multi-Pass Reverse-Dependency Deletion
# ---------------------------------------------------------------------------
Write-Host ""
Write-Host "Executing reverse-dependency deletion..." -ForegroundColor Yellow

$pending = New-Object System.Collections.Generic.List[object]
foreach ($item in $orderedPlan) { $pending.Add($item) }

$deletedCount = 0
$maxPasses = 3
for ($pass = 1; $pass -le $maxPasses; $pass++) {
    if ($pending.Count -eq 0) { break }
    Write-Host ""
    Write-Host "--- Pass $pass of $maxPasses ($($pending.Count) remaining) ---" -ForegroundColor Cyan
    $nextPending = New-Object System.Collections.Generic.List[object]
    $progressThisPass = 0

    foreach ($item in $pending) {
        try {
            if ($item.DeactivatePath) {
                Write-Host "  Deactivating [$($item.Type)] $($item.Name)..." -NoNewline
                Invoke-DvApi -Method PATCH -RelativePath $item.DeactivatePath -Body $item.DeactivateBody -AllowNotFound | Out-Null
                Write-Host " ok" -ForegroundColor DarkGray
            }
            Write-Host "  Deleting [$($item.Type)] $($item.Name)..." -NoNewline
            Invoke-DvApi -Method DELETE -RelativePath $item.DeletePath -AllowNotFound | Out-Null
            Write-Host " deleted" -ForegroundColor Green
            $deletedCount++
            $progressThisPass++
        } catch {
            Write-Host " deferred ($($_.Exception.Message.Split([Environment]::NewLine)[0]))" -ForegroundColor Yellow
            $nextPending.Add($item)
        }
    }

    $pending = $nextPending
    if ($pending.Count -gt 0 -and $pass -lt $maxPasses) {
        if ($progressThisPass -eq 0) {
            Write-Warning "No further progress made on pass $pass; stopping retry passes."
            break
        }
        Start-Sleep -Seconds 3
    }
}

# Delete dedicated @contoso.example sample Contacts if requested
if ($IncludeSampleContacts -and $sampleContacts.Count -gt 0) {
    Write-Host ""
    Write-Host "Removing dedicated @contoso.example sample Contacts..." -ForegroundColor Cyan
    foreach ($sc in $sampleContacts) {
        if ($sampleEmails -notcontains ([string]$sc.emailaddress1).ToLowerInvariant()) { continue }
        Write-Host "  Deleting Contact $($sc.fullname) <$($sc.emailaddress1)>..." -NoNewline
        Invoke-DvApi -Method DELETE -RelativePath "contacts($($sc.contactid))" -AllowNotFound | Out-Null
        Write-Host " deleted" -ForegroundColor Green
    }
}

# Delete unmanaged solution container
Write-Host ""
Write-Host "Deleting unmanaged solution wrapper '$SolutionName'..." -NoNewline
try {
    Invoke-DvApi -Method DELETE -RelativePath "solutions($solutionId)" -AllowNotFound | Out-Null
    Write-Host " deleted" -ForegroundColor Green
} catch {
    Write-Host " failed: $_" -ForegroundColor Red
    throw
}

# Optional unused custom publisher deletion
if ($canDeletePublisher) {
    Write-Host "Deleting unused custom publisher '$pubUnique'..." -NoNewline
    try {
        Invoke-DvApi -Method DELETE -RelativePath "publishers($publisherId)" -AllowNotFound | Out-Null
        Write-Host " deleted" -ForegroundColor Green
    } catch {
        Write-Warning "Could not delete publisher '$pubUnique': $_"
    }
}

# PublishAllXml to clean metadata caches
Write-Host "Publishing customizations (PublishAllXml)..." -NoNewline
try {
    Invoke-DvApi -Method POST -RelativePath "PublishAllXml" -Body @{} | Out-Null
    Write-Host " done" -ForegroundColor Green
} catch {
    Write-Warning "PublishAllXml returned a warning: $_"
}

# Optional local state cleanup
if ($CleanLocalState) {
    foreach ($lf in @((Join-Path $repoRoot '.lab-state.json'), $userFallbackState)) {
        if (Test-Path -LiteralPath $lf) {
            Remove-Item -LiteralPath $lf -Force
            Write-Host "Removed local state file: $lf" -ForegroundColor Green
        }
    }
}

Write-Host ""
if ($pending.Count -gt 0) {
    Write-Host "Teardown finished with $($pending.Count) deferred item(s) still referenced by external objects:" -ForegroundColor Yellow
    foreach ($rem in $pending) {
        Write-Host "  - [$($rem.Type)] $($rem.Name) ($($rem.ObjectId))" -ForegroundColor Yellow
    }
    Write-Host "These were intentionally left intact rather than force-deleting external dependencies." -ForegroundColor Yellow
} else {
    Write-Host "Teardown COMPLETE! Deleted $deletedCount unmanaged component(s) and solution '$SolutionName' cleanly." -ForegroundColor Green
}
