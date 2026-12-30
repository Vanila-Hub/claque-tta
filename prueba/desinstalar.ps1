# Desinstala como una persona, pulsando los botones: primero "No" (los datos siguen) y luego "Si" (se borran, y los videos siguen).
# Borra los datos de Clipper DE VERDAD: solo corre en los ordenadores de usar y tirar de GitHub. Uso: pwsh prueba/desinstalar.ps1 <instalador>
param([string]$Instalador)
if (-not $env:GITHUB_ACTIONS) { Write-Host 'Solo en GitHub: borra los datos de Clipper'; exit 2 }
Add-Type -AssemblyName UIAutomationClient, UIAutomationTypes
Add-Type -Namespace W -Name U -MemberDefinition '[DllImport("user32.dll")] public static extern bool PostMessage(System.IntPtr h, uint m, System.IntPtr w, System.IntPtr l);'
$datos = "$env:APPDATA\Clipper"; $sitio = "$env:LOCALAPPDATA\Programs\Clipper"; $videos = Join-Path ([Environment]::GetFolderPath('MyVideos')) 'Clipper'
function Fallo($m) { Write-Host "::error title=Desinstalar::$m"; exit 1 }
# espera una ventana cuyo texto case y pulsa el boton con ese numero (1 aceptar, 6 si, 7 no)
function Pulsa($texto, $boton) {
  $A = [System.Windows.Automation.AutomationElement]; $T = [System.Windows.Automation.TreeScope]; $visto = ''
  for ($i = 0; $i -lt 120; $i++) {
    foreach ($v in $A::RootElement.FindAll($T::Children, (New-Object System.Windows.Automation.PropertyCondition($A::ClassNameProperty, '#32770')))) {
      $todo = $v.FindAll($T::Descendants, [System.Windows.Automation.Condition]::TrueCondition); $dice = ($todo | ForEach-Object { $_.Current.Name }) -join ' | '; $visto = $dice
      if ($dice -match $texto) { $b = $todo | Where-Object { $_.Current.AutomationId -eq "$boton" } | Select-Object -First 1; if ($b) { [W.U]::PostMessage([IntPtr]$v.Current.NativeWindowHandle, 0x111, [IntPtr]$boton, [IntPtr]$b.Current.NativeWindowHandle) | Out-Null; Start-Sleep 1; return $dice <# lo mismo que manda el boton: el clic no vale si la ventana no esta delante #> } }
    }
    Start-Sleep -Milliseconds 500
  }
  Fallo "no sale la ventana '$texto'. Lo ultimo visto: $visto"
}
function Quita($boton) {
  Start-Process "$sitio\Uninstall Clipper.exe"; Pulsa 'Clipper' 1 | Out-Null; $dice = Pulsa 'borrar tambi.n tus datos' $boton
  for ($i = 0; $i -lt 120 -and (Test-Path "$sitio\Clipper.exe"); $i++) { Start-Sleep -Milliseconds 500 }
  if (Test-Path "$sitio\Clipper.exe") { Fallo 'no se desinstala' }; Start-Sleep 2; $dice
}
function Pon { Start-Process $Instalador -ArgumentList '/S' -Wait; for ($i = 0; $i -lt 60 -and -not (Test-Path "$sitio\Uninstall Clipper.exe"); $i++) { Start-Sleep 2 }; Start-Sleep 3; Get-Process Clipper -ErrorAction SilentlyContinue | Stop-Process -Force; Start-Sleep 1 }
Pon; New-Item -ItemType Directory -Force $datos, $videos | Out-Null; 'x' | Out-File "$datos\sesiones.json"; 'x' | Out-File "$datos\publicar.json"; 'x' | Out-File "$videos\mio.mp4"
$dice = Quita 7; if (-not (Test-Path "$datos\sesiones.json")) { Fallo 'con No ha borrado los datos' }
Write-Host "::notice title=Desinstalar::1. Con No, los datos siguen. Pregunta: $dice"
Pon; if (-not (Test-Path "$datos\sesiones.json")) { Fallo 'reinstalar borra los datos' }
Quita 6 | Out-Null; $queda = @(Get-ChildItem $datos -Force -Recurse | ForEach-Object Name); if (($queda -join ',') -ne 'de-cero') { Fallo "con Si quedan: $($queda -join ', ')" }
if (-not (Test-Path "$videos\mio.mp4")) { Fallo 'ha borrado los videos' }
Write-Host '::notice title=Desinstalar::2. Con Si, los datos se borran y los videos siguen'
