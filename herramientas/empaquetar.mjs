// Crea dist/Clipper-win32-x64 con FFmpeg y el puente dentro. Uso: node herramientas/empaquetar.mjs [win32|linux|darwin]
import { packager } from '@electron/packager'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import zlib from 'node:zlib'
const so = process.argv[2] ?? 'win32', arq = process.argv[3] ?? 'x64', ext = so === 'win32' ? '.exe' : '', v = JSON.parse(fs.readFileSync('package.json')).version
// el acceso de Clipper a Google no va en el repositorio: lo pone GitHub al crear el instalador
if (process.env.CLIPPER_GOOGLE_ID) fs.writeFileSync('nucleo/google.json', JSON.stringify({ id: process.env.CLIPPER_GOOGLE_ID, clave: process.env.CLIPPER_GOOGLE_CLAVE ?? '' }))
await import('./puente.mjs'); await import('./componentes.mjs'); await import('./mundo.mjs'); fs.mkdirSync(`ff/${so}`, { recursive: true })
for (const n of ['ffmpeg', 'ffprobe']) { const f = `ff/${so}/${n}${ext}`; if (!fs.existsSync(f)) { const r = await fetch(`https://github.com/eugeneware/ffmpeg-static/releases/download/b6.1.1/${n}-${so}-${arq}.gz`); if (!r.ok) throw Error(n + ' ' + r.status); fs.writeFileSync(f, zlib.gunzipSync(Buffer.from(await r.arrayBuffer())), { mode: 0o755 }) } }
const nat = `sherpa-onnx-${so === 'win32' ? 'win' : so}-${arq}`; if (!fs.existsSync(`node_modules/${nat}`)) { const w = JSON.parse(fs.readFileSync('node_modules/sherpa-onnx-node/package.json')).version; fs.mkdirSync(`node_modules/${nat}`, { recursive: true }); execFileSync('npm', ['pack', `${nat}@${w}`, '--pack-destination', 'dist'], { stdio: 'inherit', shell: process.platform === 'win32' }); execFileSync('tar', ['-xzf', `dist/${nat}-${w}.tgz`, '-C', `node_modules/${nat}`, '--strip-components=1']) }
const dentro = /^\/(main\.js|preload\.cjs|package\.json|icono\.png|LEEME\.txt|(nucleo|ui|fuentes|efectos|habilidad)(\/|$)|puente$|puente\/(clipper|permiso)\.mjs$|node_modules$)/, ok = p => !p || dentro.test(p) || p === '/node_modules/sherpa-onnx-node' || p.startsWith('/node_modules/sherpa-onnx-node/') || p === '/node_modules/' + nat || p.startsWith(`/node_modules/${nat}/`) || motor(p)
// el motor de la voz de estudio: solo el de este sistema
const ort = `/node_modules/onnxruntime-node/bin/napi-v6/${so}/${arq}`, motor = p => /^\/node_modules\/onnxruntime-common(\/|$)/.test(p) || /^\/node_modules\/onnxruntime-node(\/(package\.json|LICENSE|dist(\/.*)?))?$/.test(p) || ort.startsWith(p) || p.startsWith(ort + '/') && !/(DirectML|dxcompiler)\.dll$/.test(p)
const haz = out => packager({ dir: '.', out, overwrite: true, platform: so, arch: arq, name: 'Clipper', executableName: 'Clipper', appVersion: v, icon: 'icono', prune: false, ignore: p => !ok(p), asar: { unpack: '{**/node_modules/**,**/efectos/**,**/nucleo/*-obrero.cjs,**/nucleo/esquema/**,**/nucleo/timbres/**,**/puente/*.mjs}' }, win32metadata: { CompanyName: 'Vanila-Hub', FileDescription: 'Clipper', ProductName: 'Clipper' } })
// VS Code abierto en esta carpeta se queda con app.asar cogido: entonces se prepara en una temporal
const [d] = await haz('dist').catch(e => { if (!['EBUSY', 'EPERM'].includes(e.code)) throw e; console.log('dist esta en uso: se prepara en una carpeta temporal'); return haz(fs.mkdtempSync(path.join(os.tmpdir(), 'clipper-paquete-'))) })
export const carpeta = path.resolve(d)
const R = so === 'darwin' ? path.join(d, 'Clipper.app/Contents/Resources') : path.join(d, 'resources'); fs.mkdirSync(path.join(R, 'ff'), { recursive: true }); for (const n of ['ffmpeg', 'ffprobe']) fs.copyFileSync(`ff/${so}/${n}${ext}`, path.join(R, 'ff', n + ext)); fs.cpSync('skills', path.join(so === 'darwin' ? R : d, 'skills'), { recursive: true }); fs.copyFileSync('dist/clipper.mcpb', path.join(R, 'clipper.mcpb')); 
// el motor pide las librerias de Visual C++, que un Windows recien puesto no trae: van a su lado
if (so === 'win32') { const V = path.join(process.env.ProgramFiles ?? 'C:/Program Files', 'Microsoft Visual Studio'), redist = fs.existsSync(V) ? fs.globSync('*/*/VC/Redist/MSVC/*/x64/Microsoft.VC14*.CRT', { cwd: V }).sort().map(x => path.join(V, x)).at(-1) : null, de = redist ?? path.join(process.env.SystemRoot ?? 'C:/Windows', 'System32'), a = path.join(R, 'app.asar.unpacked', ort)
  for (const n of ['msvcp140', 'msvcp140_1', 'msvcp140_atomic_wait', 'vcruntime140', 'vcruntime140_1']) fs.copyFileSync(path.join(de, n + '.dll'), path.join(a, n + '.dll')) }
console.log('Listo:', d)
