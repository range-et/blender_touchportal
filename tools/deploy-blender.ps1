param([switch]$Apply)
$ErrorActionPreference='Stop'
$repoRoot=Split-Path $PSScriptRoot -Parent
$profileRoot=Join-Path $env:APPDATA 'TouchPortal'
$files=@(@{Source='pages\Blender\Viewpad.tml';Target='pages\Blender\Viewpad.tml'})
$icons=(Get-Content -LiteralPath (Join-Path $repoRoot 'assets\icons\manifest.json') -Raw | ConvertFrom-Json) | ForEach-Object { $_.file } | Select-Object -Unique
foreach($name in $icons){$files += @{Source="assets\icons\$name";Target="icons\$name"}}
if(-not $Apply){$files | ForEach-Object {[pscustomobject]$_};return}
if(Get-Process TouchPortal -ErrorAction SilentlyContinue){throw 'Fully exit Touch Portal before deploying.'}
$stamp=Get-Date -Format yyyyMMdd-HHmmss
$archive=Join-Path $repoRoot "local_archives\deployments\$stamp"
$records=@()
foreach($item in $files){
 $source=Join-Path $repoRoot $item.Source;$target=Join-Path $profileRoot $item.Target
 $backup=Join-Path $archive $item.Target;$before=$null
 if(Test-Path -LiteralPath $target){New-Item -ItemType Directory -Force -Path (Split-Path $backup -Parent) | Out-Null;Copy-Item -LiteralPath $target -Destination $backup;$before=(Get-FileHash -LiteralPath $target).Hash}
 New-Item -ItemType Directory -Force -Path (Split-Path $target -Parent) | Out-Null
 Copy-Item -LiteralPath $source -Destination $target
 $after=(Get-FileHash -LiteralPath $target).Hash
 if($after -ne (Get-FileHash -LiteralPath $source).Hash){throw "Hash mismatch: $target"}
 $records += [pscustomobject]@{Source=$source;Target=$target;Backup=$backup;BeforeSHA256=$before;AfterSHA256=$after}
}
$records | ConvertTo-Json -Depth 5 | Set-Content -Encoding utf8 (Join-Path $repoRoot "docs\deployment-$stamp.json")
"Installed Blender page and $($icons.Count) icon files."
