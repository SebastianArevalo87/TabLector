$ErrorActionPreference = 'Stop'

$packageArgs = @{
  packageName    = $env:ChocolateyPackageName
  fileType       = 'exe'
  url64bit       = 'https://github.com/SebastianArevalo87/TabLector/releases/download/v1.2.0/TabLector-Setup-1.2.0.exe'
  checksum64     = '69d02922d5807eeeb4b422c8e469b1f0cb0f750bcd4042df5230d53f56431ace'
  checksumType64 = 'sha256'
  softwareName   = 'TabLector*'
  # Instalador NSIS de electron-builder: /S = silencioso, /allusers = para todos los usuarios
  silentArgs     = '/S /allusers'
  validExitCodes = @(0)
}

Install-ChocolateyPackage @packageArgs
