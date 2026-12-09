$ErrorActionPreference = 'Stop'

$packageArgs = @{
  packageName    = $env:ChocolateyPackageName
  fileType       = 'exe'
  url64bit       = 'https://github.com/SebastianArevalo87/TabLector/releases/download/v1.3.0/TabLector-Setup-1.3.0.exe'
  checksum64     = '1ef7479def55a4175cc3ab9a230030c66fb1d86be044fe50b46c97e8188c8dc2'
  checksumType64 = 'sha256'
  softwareName   = 'TabLector*'
  # Instalador NSIS de electron-builder: /S = silencioso, /allusers = para todos los usuarios
  silentArgs     = '/S /allusers'
  validExitCodes = @(0)
}

Install-ChocolateyPackage @packageArgs
