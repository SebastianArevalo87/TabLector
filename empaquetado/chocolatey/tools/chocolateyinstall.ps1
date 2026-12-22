$ErrorActionPreference = 'Stop'

$packageArgs = @{
  packageName    = $env:ChocolateyPackageName
  fileType       = 'exe'
  url64bit       = 'https://github.com/SebastianArevalo87/TabLector/releases/download/v1.7.0/TabLector-Setup-1.7.0.exe'
  checksum64     = 'b0e9a51d3526fe7fc6ced8941ef8acf0d6b5c479e67bc8b9d09014c738e31c38'
  checksumType64 = 'sha256'
  softwareName   = 'TabLector*'
  # Instalador NSIS de electron-builder: /S = silencioso, /allusers = para todos los usuarios
  silentArgs     = '/S /allusers'
  validExitCodes = @(0)
}

Install-ChocolateyPackage @packageArgs
