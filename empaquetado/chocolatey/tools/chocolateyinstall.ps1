$ErrorActionPreference = 'Stop'

$packageArgs = @{
  packageName    = $env:ChocolateyPackageName
  fileType       = 'exe'
  url64bit       = 'https://github.com/SebastianArevalo87/TabLector/releases/download/v1.4.0/TabLector-Setup-1.4.0.exe'
  checksum64     = '1f38aa7fbb1cb6186e413b8f0c30a6af63fa7faa0062417c0e285db72879692d'
  checksumType64 = 'sha256'
  softwareName   = 'TabLector*'
  # Instalador NSIS de electron-builder: /S = silencioso, /allusers = para todos los usuarios
  silentArgs     = '/S /allusers'
  validExitCodes = @(0)
}

Install-ChocolateyPackage @packageArgs
