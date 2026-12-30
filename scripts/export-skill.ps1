param([string]$Output=(Join-Path $PSScriptRoot '../dist/t4c-motionkit.zip'))
$ErrorActionPreference='Stop'
$root=(Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$stage=Join-Path ([System.IO.Path]::GetTempPath()) ('motionkit-export-'+[guid]::NewGuid().ToString('N'))
$skill=Join-Path $stage 't4c-motionkit'
New-Item -ItemType Directory -Path $skill | Out-Null
foreach($name in @('LICENSE','SKILL.md','PORTABLE-PROMPT.md','references','guides','examples')){
  Copy-Item -LiteralPath (Join-Path $root $name) -Destination $skill -Recurse
}
$assets=Join-Path $skill 'assets'
New-Item -ItemType Directory -Path $assets | Out-Null
foreach($name in @('logo.svg','logo-light.svg')){
  Copy-Item -LiteralPath (Join-Path (Join-Path $root 'assets') $name) -Destination $assets
}
$target=[System.IO.Path]::GetFullPath($Output)
New-Item -ItemType Directory -Path (Split-Path -Parent $target) -Force | Out-Null
Compress-Archive -LiteralPath $skill -DestinationPath $target -Force
Write-Output "Exported $target"
Write-Output "Package root contains SKILL.md and all referenced local resources."
# Retain the isolated staging folder for inspection, never remove user files.
Write-Output "Staging copy: $skill"
