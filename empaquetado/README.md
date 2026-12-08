# Instalar TabLector con un comando (winget, Chocolatey y Scoop)

Esta carpeta tiene lo necesario para publicar TabLector en los tres gestores de apps de Windows. Cuando estén aprobados, cualquiera podrá instalarla así:

```powershell
winget install SebastianArevalo.TabLector
choco install tablector
scoop bucket add tablector https://github.com/SebastianArevalo87/TabLector
scoop install tablector
```

| Gestor | Dónde vive el paquete | Qué hace falta | Revisión |
|---|---|---|---|
| **Scoop** | `bucket/tablector.json` en este repo | Nada: funciona en cuanto se sube a `main` | Ninguna |
| **winget** | PR a [microsoft/winget-pkgs](https://github.com/microsoft/winget-pkgs) | Cuenta de GitHub y firmar el acuerdo de contribución (CLA) la primera vez | Automática + una persona; suele tardar de horas a pocos días |
| **Chocolatey** | [community.chocolatey.org](https://community.chocolatey.org/) | Cuenta en Chocolatey y su *API key* | Automática + una persona; la primera versión puede tardar días o semanas |

Los tres usan el mismo `TabLector-Setup-x.y.z.exe` del Release (winget y Chocolatey lo ejecutan en silencio; Scoop lo descomprime sin instalar).

## Primera publicación (una sola vez)

### Scoop
Solo hay que subir `bucket/tablector.json` a `main`. Más adelante, si TabLector se vuelve conocida, se puede proponer al bucket *Extras* de Scoop.

### winget
Desde PowerShell en la PC:

```powershell
# 1. (opcional) Probarlo antes
winget validate --manifest empaquetado\winget\manifests\s\SebastianArevalo\TabLector\1.2.0
winget settings --enable LocalManifestFiles          # como administrador, una vez
winget install --manifest empaquetado\winget\manifests\s\SebastianArevalo\TabLector\1.2.0

# 2. Enviarlo (crea tu copia de winget-pkgs y abre el PR por ti)
winget install Microsoft.WingetCreate
wingetcreate submit --token <TU_TOKEN> empaquetado\winget\manifests\s\SebastianArevalo\TabLector\1.2.0
```

`<TU_TOKEN>`: en GitHub → Settings → Developer settings → Personal access tokens → **Tokens (classic)** → con el permiso `public_repo`. En el PR aparecerá un bot pidiendo aceptar el CLA de Microsoft: se responde con el comentario que indica.

### Chocolatey
1. Crear la cuenta en https://community.chocolatey.org/account/Register y copiar la **API key** desde la página de la cuenta.
2. En PowerShell **como administrador**, dentro de `empaquetado\chocolatey`:

```powershell
choco pack                                        # crea tablector.1.2.0.nupkg
choco install tablector -s . -y                   # (opcional) probarlo
choco uninstall tablector -y                      # (opcional)
choco push tablector.1.2.0.nupkg --source https://push.chocolatey.org/ --api-key <TU_API_KEY>
```

Chocolatey revisa que esta carpeta esté pública en GitHub (`packageSourceUrl`), así que hay que subirla a `main` antes del `choco push`.

## Versiones siguientes (automático)

`.github/workflows/release.yml`, después de publicar el Release:

- **Scoop y Chocolatey**: `empaquetado/actualizar-version.js` pone la versión y la huella SHA256 nuevas, guarda el cambio en `main` (con eso Scoop ya la ve) y, si existe el secreto `CHOCO_API_KEY`, la sube a Chocolatey.
- **winget**: si existe el secreto `WINGET_TOKEN`, abre solo el PR de la versión nueva en winget-pkgs. Funciona cuando la primera versión ya fue aceptada.

Para activarlos, en el repo → Settings → Secrets and variables → Actions → **New repository secret**:

| Nombre | Valor |
|---|---|
| `CHOCO_API_KEY` | La API key de Chocolatey |
| `WINGET_TOKEN` | Un token *classic* con `public_repo` (el mismo tipo que el de arriba) |

Sin esos secretos, esos pasos simplemente se saltan; el Release sale igual.

## Actualizaciones dentro de la app

- Instalada con **winget** o **Chocolatey**: es el instalador normal, así que la app sigue avisando y actualizándose sola.
- Instalada con **Scoop**: la app solo avisa que hay versión nueva; se actualiza con `scoop update tablector` (así no queda una segunda copia instalada por fuera de Scoop).
