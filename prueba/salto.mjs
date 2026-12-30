// La actualizacion entera en un Windows limpio (GitHub): se instala la version publicada, encuentra la nueva, se pulsa el boton y se comprueba que queda puesta, abierta y con los datos.
// Instala de verdad: solo para GitHub. Uso: node prueba/salto.mjs Clipper-Instalar-vieja.exe Clipper-Instalar-nueva.exe
import assert from 'node:assert/strict'
import { execFileSync, spawn } from 'node:child_process'
import crypto from 'node:crypto'
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { extractFile, uncacheAll } from '@electron/asar'
if (!process.env.CI) { console.log('Esta prueba instala Clipper: solo se pasa en GitHub'); process.exit(1) }
const [vieja, nueva] = process.argv.slice(2).map(f => path.resolve(f)), REPO = 'Vanila-Hub/claque-tta', v = /Instalar-(\d+\.\d+\.\d+)\.exe$/.exec(nueva)[1], D = path.resolve('prueba/sal/salto'), PU = 9688, dorme = s => new Promise(r => setTimeout(r, s * 1000))
const SITIO = path.join(process.env.LOCALAPPDATA, 'Programs/Clipper'), EXE = path.join(SITIO, 'Clipper.exe'), DATOS = path.join(process.env.APPDATA, 'Clipper'), puesta = () => { uncacheAll(); try { return JSON.parse(extractFile(path.join(SITIO, 'resources/app.asar'), 'package.json')).version } catch { return null } }
const vivos = () => execFileSync('tasklist', ['/FI', 'IMAGENAME eq Clipper.exe', '/NH'], { encoding: 'utf8' }).includes('Clipper.exe'), mata = () => { try { execFileSync('taskkill', ['/F', '/T', '/IM', 'Clipper.exe'], { stdio: 'ignore' }) } catch {} }
const hasta = async (f, que, s = 120) => { for (let i = 0; i < s * 2; i++) { if (await f()) return; await dorme(.5) } throw Error('no llega: ' + que) }
fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true }); const cuerpo = fs.readFileSync(nueva), sello = crypto.createHash('sha256').update(cuerpo).digest('hex'), N = path.basename(nueva); let base
const web = http.createServer((q, r) => { if (q.url.endsWith('/releases/latest')) return r.end(JSON.stringify({ tag_name: 'v' + v, assets: [{ name: N, size: cuerpo.length, digest: 'sha256:' + sello, browser_download_url: `${base}/${REPO}/releases/download/v${v}/${N}` }] })); r.setHeader('content-length', cuerpo.length); r.end(cuerpo) }); await new Promise(r => web.listen(0, '127.0.0.1', r)); base = 'http://127.0.0.1:' + web.address().port
try {
  spawn(vieja, ['/S'], { stdio: 'ignore' }); await hasta(() => puesta(), 'instalar la de antes'); await dorme(5); mata(); const antes = puesta(); assert.notEqual(antes, v); console.log('puesta la', antes)
  fs.mkdirSync(DATOS, { recursive: true }); const mios = JSON.stringify({ temas: [{ id: 't1', nombre: 'Plantas', prioridad: 3, color: 'voz' }], ajustes: { horas: ['19:30'] }, videos: {} }); fs.writeFileSync(path.join(DATOS, 'publicar.json'), mios)
  const app = spawn(EXE, [`--remote-debugging-port=${PU}`], { env: { ...process.env, CLIPPER_PRUEBA: D, CLIPPER_ACT: base }, stdio: ['ignore', 'pipe', 'pipe'] }); let log = '', fuera = false; for (const s of [app.stdout, app.stderr]) s.on('data', x => { log += x }); app.on('exit', () => { fuera = true }); await hasta(() => log.includes('LISTA'), 'abrir: ' + log.slice(-500), 60)
  const pg = (await (await fetch(`http://127.0.0.1:${PU}/json`)).json()).find(p => p.url.includes('index.html')), ws = new WebSocket(pg.webSocketDebuggerUrl); await new Promise(r => { ws.onopen = r }); let n = 0; const esp = new Map(); ws.onmessage = m => { const j = JSON.parse(m.data); esp.get(j.id)?.(j.result) }; const js = e => new Promise(r => { esp.set(++n, x => r(x.result.value)); ws.send(JSON.stringify({ id: n, method: 'Runtime.evaluate', params: { expression: e, returnByValue: true } })) })
  await hasta(() => js(`!document.getElementById('nueva').hidden`), 'el boton de actualizar', 90); js(`document.getElementById('nueva').click()`); await hasta(() => fuera, 'cerrarse para instalar', 40); const [f, a] = JSON.parse(fs.readFileSync(path.join(D, 'lanzado.json'), 'utf8')); console.log('baja la nueva y se cierra')
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex'), sello); spawn(f, a, { detached: true, stdio: 'ignore' }).unref(); await hasta(() => puesta() === v, 'quedar puesta la ' + v, 180); await hasta(vivos, 'abrirse sola', 60); console.log('puesta la', v, 'y abierta')
  await dorme(6); assert.ok(vivos(), 'se cierra al abrir'); assert.equal(JSON.parse(fs.readFileSync(path.join(DATOS, 'publicar.json'), 'utf8')).temas[0].nombre, 'Plantas', 'pierde los temas'); console.log('conserva los temas'); console.log('salto: bien')
} catch (e) {
  // quien tiene ocupada la carpeta y que ventana se ha quedado abierta
  try { console.log('::warning title=salto::' + execFileSync('powershell.exe', ['-NoProfile', '-Command', `Get-CimInstance Win32_Process | ? { "$($_.ExecutablePath) $($_.CommandLine)" -match 'Clipper' } | % { "$($_.ProcessId) <$($_.ParentProcessId) $($_.Name) $($_.CommandLine)" }; Get-Process | ? MainWindowTitle | % { "ventana: $($_.Id) $($_.ProcessName) $($_.MainWindowTitle)" }; Get-ChildItem '${SITIO}' -ErrorAction SilentlyContinue | % Name`], { encoding: 'utf8' }).slice(0, 3500).replace(/%/g, '%25').replace(/\r?\n/g, '%0A')) } catch {}
  console.log(`::error::salto: ${String(e.message).replace(/\r?\n/g, ' | ').slice(0, 900)} · puesta: ${puesta()} · abierta: ${vivos()} · lanzado: ${fs.existsSync(path.join(D, 'lanzado.json'))}`); process.exitCode = 1 } finally { mata(); web.close(); web.closeAllConnections(); setTimeout(() => process.exit(), 500) }
