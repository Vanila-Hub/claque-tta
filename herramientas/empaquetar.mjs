// Crea dist/Clipper-win32-x64 con FFmpeg y el puente dentro. Uso: node herramientas/empaquetar.mjs [win32|linux|darwin]
import { packager } from '@electron/packager'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import zlib from 'node:zlib'
const so = process.argv[2] ?? 'win32', arq = process.argv[3] ?? 'x64', ext = so === 'win32' ? '.exe' : '', v = JSON.parse(fs.readFileSync('package.json')).version
await import('./puente.mjs'); await import('./componentes.mjs'); fs.mkdirSync(`ff/${so}`, { recursive: true })
for (const n of ['ffmpeg', 'ffprobe']) { const f = `ff/${so}/${n}${ext}`; if (!fs.existsSync(f)) { const r = await fetch(`https://github.com/eugeneware/ffmpeg-static/releases/download/b6.1.1/${n}-${so}-${arq}.gz`); if (!r.ok) throw Error(n + ' ' + r.status); fs.writeFileSync(f, zlib.gunzipSync(Buffer.from(await r.arrayBuffer())), { mode: 0o755 }) } }
const nat = `sherpa-onnx-${so === 'win32' ? 'win' : so}-${arq}`; if (!fs.existsSync(`node_modules/${nat}`)) { const w = JSON.parse(fs.readFileSync('node_modules/sherpa-onnx-node/package.json')).version; fs.mkdirSync(`node_modules/${nat}`, { recursive: true }); execFileSync('npm', ['pack', `${nat}@${w}`, '--pack-destination', 'dist'], { stdio: 'inherit', shell: process.platform === 'win32' }); execFileSync('tar', ['-xzf', `dist/${nat}-${w}.tgz`, '-C', `node_modules/${nat}`, '--strip-components=1']) }
const dentro = /^\/(main\.js|preload\.cjs|package\.json|icono\.png|LEEME\.txt|(nucleo|ui|fuentes|efectos|habilidad)(\/|$)|puente$|puente\/(clipper|permiso)\.mjs$|node_modules$)/, ok = p => !p || dentro.test(p) || p === '/node_modules/sherpa-onnx-node' || p.startsWith('/node_modules/sherpa-onnx-node/') || p === '/node_modules/' + nat || p.startsWith(`/node_modules/${nat}/`)
const haz = out => packager({ dir: '.', out, overwrite: true, platform: so, arch: arq, name: 'Clipper', executableName: 'Clipper', appVersion: v, icon: 'icono', prune: false, ignore: p => !ok(p), asar: { unpack: '{**/node_modules/**,**/efectos/**,**/nucleo/voz-obrero.cjs,**/puente/*.mjs}' }, win32metadata: { CompanyName: 'Vanila-Hub', FileDescription: 'Clipper', ProductName: 'Clipper' } })
// VS Code abierto en esta carpeta se queda con app.asar cogido: entonces se prepara en una temporal
const [d] = await haz('dist').catch(e => { if (!['EBUSY', 'EPERM'].includes(e.code)) throw e; console.log('dist esta en uso: se prepara en una carpeta temporal'); return haz(fs.mkdtempSync(path.join(os.tmpdir(), 'clipper-paquete-'))) })
export const carpeta = path.resolve(d)
const R = so === 'darwin' ? path.join(d, 'Clipper.app/Contents/Resources') : path.join(d, 'resources'); fs.mkdirSync(path.join(R, 'ff'), { recursive: true }); for (const n of ['ffmpeg', 'ffprobe']) fs.copyFileSync(`ff/${so}/${n}${ext}`, path.join(R, 'ff', n + ext)); fs.cpSync('skills', path.join(so === 'darwin' ? R : d, 'skills'), { recursive: true }); fs.copyFileSync('dist/clipper.mcpb', path.join(R, 'clipper.mcpb')); console.log('Listo:', d)
