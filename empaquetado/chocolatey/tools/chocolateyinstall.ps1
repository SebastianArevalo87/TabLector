$ErrorActionPreference = 'Stop'

$packageArgs = @{
  packageName    = $env:ChocolateyPackageName
  fileType       = 'exe'
  url64bit       = 'https://github.com/SebastianArevalo87/TabLector/releases/download/v1.9.2/TabLector-Setup-1.9.2.exe'
  checksum64     = 'a590e915d4403f15eff40321081518da705217ba55be77553b9f13d7c5471439'
  checksumType64 = 'sha256'
  softwareName   = 'TabLector*'
  # Instalador NSIS de electron-builder: /S = silencioso, /allusers = para todos los usuarios
  silentArgs     = '/S /allusers'
  validExitCodes = @(0)
}

Install-ChocolateyPackage @packageArgs
