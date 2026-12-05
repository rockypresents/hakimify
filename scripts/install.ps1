<#
.SYNOPSIS
    Installer for Hakimify (Make ur Gemini Hakimi) — multi-harness rule/skill sync + Antigravity zero-token UI plugin.
.EXAMPLE
    powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\install.ps1
    powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\install.ps1 -Preset sweet -CatFlavor high -DryRun
    powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\install.ps1 -Targets all
    powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\install.ps1 -Uninstall
#>
[CmdletBinding()]
param(
    [ValidateSet("off", "minimal", "balanced", "sweet", "tsundere")]
    [string]$Preset = "balanced",
    [ValidateSet("none", "contextual", "high")]
    [string]$CatFlavor = "contextual",
    [string]$Targets = "auto",
    [switch]$NoPlugin,
    [switch]$Uninstall,
    [switch]$DryRun
)

$ErrorActionPreference = "Stop"

$RepoRoot = Split-Path -Parent $PSScriptRoot
$CtlScript = Join-Path $PSScriptRoot "hakimi-ctl.mjs"
$SourceRule = if ($Preset -eq "balanced" -or $Preset -eq "off") {
    Join-Path $RepoRoot "rules\hakimi-persona.md"
} else {
    Join-Path $RepoRoot "presets\$Preset.md"
}
$SourceSkill = Join-Path $RepoRoot "skills\hakimi-persona\SKILL.md"
$SourcePluginDir = Join-Path $RepoRoot "plugin"

$GeminiConfigDir = Join-Path $env:USERPROFILE ".gemini\config"
$TargetRule = Join-Path $GeminiConfigDir "rules\hakimi-persona.md"
$TargetSkillDir = Join-Path $GeminiConfigDir "skills\hakimi-persona"
$TargetSkill = Join-Path $TargetSkillDir "SKILL.md"
$TargetPluginDir = Join-Path $GeminiConfigDir "plugins\hakimify"

$NodeCmd = Get-Command node -ErrorAction SilentlyContinue
$StdNode = if ($env:ProgramFiles) { Join-Path $env:ProgramFiles "nodejs\node.exe" } else { $null }
$NodeBin = if ($env:NODE_BIN -and (Test-Path $env:NODE_BIN)) {
    $env:NODE_BIN
} elseif ($NodeCmd) {
    $NodeCmd.Source
} elseif ($StdNode -and (Test-Path $StdNode)) {
    $StdNode
} else {
    $null
}

if ($Uninstall) {
    if ($DryRun) {
        Write-Host "[DryRun] Would remove Hakimi Persona rule/skill from detected harnesses and delete $TargetPluginDir"
        exit 0
    }
    if ($NodeBin -and (Test-Path $CtlScript)) {
        & $NodeBin $CtlScript uninstall --targets $Targets
        if ($LASTEXITCODE -ne 0) { throw "hakimi-ctl uninstall failed" }
    } else {
        foreach ($item in @($TargetRule, $TargetSkillDir)) {
            if (Test-Path $item) { Remove-Item -Path $item -Recurse -Force }
        }
    }
    if (Test-Path $TargetPluginDir) {
        Remove-Item -Path $TargetPluginDir -Recurse -Force
        Write-Host "[Removed] $TargetPluginDir"
    }
    Write-Host "Uninstall complete."
    exit 0
}

if ($DryRun) {
    Write-Host "[DryRun] Preset: $Preset | CatFlavor: $CatFlavor | Targets: $Targets | Install UI Plugin: $(-not $NoPlugin)"
    Write-Host "[DryRun] Would sync rule ($SourceRule) and skill ($SourceSkill) via hakimi-ctl.mjs"
    if (-not $NoPlugin) {
        Write-Host "[DryRun] Would copy UI plugin $SourcePluginDir -> $TargetPluginDir"
    }
    exit 0
}

# Ensure Skill is installed globally before syncing across harnesses
New-Item -ItemType Directory -Path $TargetSkillDir -Force | Out-Null
Copy-Item -Path $SourceSkill -Destination $TargetSkill -Force

if ($NodeBin -and (Test-Path $CtlScript)) {
    & $NodeBin $CtlScript set --intensity $Preset --cat $CatFlavor --targets $Targets
    if ($LASTEXITCODE -ne 0) { throw "hakimi-ctl sync failed" }
} else {
    Write-Warning "Node.js not found; installing Antigravity rule & skill only (skipping multi-harness sync & UI plugin)."
    if ($Preset -ne "off") {
        New-Item -ItemType Directory -Path (Split-Path -Parent $TargetRule) -Force | Out-Null
        Copy-Item -Path $SourceRule -Destination $TargetRule -Force
    }
}

if (-not $NoPlugin) {
    New-Item -ItemType Directory -Path $TargetPluginDir -Force | Out-Null
    Copy-Item -Path (Join-Path $SourcePluginDir "*") -Destination $TargetPluginDir -Recurse -Force
    Write-Host "[OK] Installed UI Plugin: $TargetPluginDir (overwrite-in-place safe while Antigravity runs)"
}

Write-Host "[OK] Installed Hakimify (preset: $Preset)"
Write-Host "     Open Antigravity -> Customizations -> Installed -> enable 'Hakimify' to use the panel & titlebar pill."
