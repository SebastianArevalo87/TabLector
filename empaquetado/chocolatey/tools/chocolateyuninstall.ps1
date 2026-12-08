$ErrorActionPreference = 'Stop'

[array]$keys = Get-UninstallRegistryKey -SoftwareName 'TabLector*'

if ($keys.Count -eq 1) {
  $keys | ForEach-Object {
    # UninstallString trae la ruta entre comillas y, a veces, /allusers o /currentuser
    $file = ($_.UninstallString -split '"')[1]
    if (-not $file) { $file = $_.UninstallString }
    Uninstall-ChocolateyPackage -PackageName $env:ChocolateyPackageName `
      -FileType 'exe' -SilentArgs '/S /allusers' -File $file -ValidExitCodes @(0)
  }
} elseif ($keys.Count -eq 0) {
  Write-Warning "TabLector ya no aparece instalado; puede que se haya desinstalado de otra forma."
} else {
  Write-Warning "Se encontró más de una instalación de TabLector; no se desinstala nada para no tocar la equivocada:"
  $keys | ForEach-Object { Write-Warning "- $($_.DisplayName)" }
}
