// Crea dist/Clipper-Instalar-<version>.exe: un solo archivo para un Windows recien puesto. Uso: npm run instalador
// Lleva dentro todo lo que hace falta (Electron, FFmpeg, voz, puente, guia y efectos). Se instala por usuario, sin permisos de administrador.
import { build, Platform } from 'electron-builder'
import fs from 'node:fs'
import path from 'node:path'
const { carpeta } = await import('./empaquetar.mjs')
const d = carpeta, R = path.join(d, 'resources'), faltan = ['../skills/lista.json', '../skills/movimiento/motion-design/SKILL.md', '../skills/clipper/videos-vivos/SKILL.md', '../skills/genjutsu', '../skills/earshot/real-sound/SKILL.md', '../skills/real-sfx/real-sfx/SKILL.md', '../skills/clipper/sonido-que-se-siente/SKILL.md', '../skills/clipper/por-dentro/SKILL.md', '../skills/clipper/por-dentro-3d/SKILL.md', 'app.asar.unpacked/nucleo/esquema/obrero.mjs', 'app.asar.unpacked/nucleo/esquema/base.js', '../skills/design-dna', 'ff/ffmpeg.exe', 'ff/ffprobe.exe', 'app.asar', 'app.asar.unpacked/puente/clipper.mjs', 'app.asar.unpacked/node_modules/sherpa-onnx-win-x64/sherpa-onnx.node', 'app.asar.unpacked/node_modules/sherpa-onnx-win-x64/onnxruntime.dll', 'app.asar.unpacked/efectos', 'app.asar.unpacked/nucleo/estudio-obrero.cjs', 'app.asar.unpacked/nucleo/timbres/lucia.es.bin', 'app.asar.unpacked/node_modules/onnxruntime-common/package.json', ...['onnxruntime_binding.node', 'onnxruntime.dll', 'msvcp140.dll', 'vcruntime140_1.dll'].map(f => 'app.asar.unpacked/node_modules/onnxruntime-node/bin/napi-v6/win32/x64/' + f)].filter(f => !fs.existsSync(path.join(R, f)))
{ const { listPackage } = await import('@electron/asar'), H = new Set(listPackage(path.join(R, 'app.asar')).map(x => x.replaceAll('\\', '/'))); for (const f of ['/ui/mundo.js', '/ui/taller.js', '/ui/taller.html', '/nucleo/taller/crear.js', '/ui/estilos.js', '/ui/estilos/anime.jpg', '/ui/estilos/anime.webp', '/nucleo/mundo.js', '/nucleo/actualizar.js', '/nucleo/viva.js', '/nucleo/zonos/engine.js', '/nucleo/zonos/worker.js', '/nucleo/zonos/codec-worker.js', '/nucleo/zonos/LICENSE', '/nucleo/ideas.js']) if (!H.has(f)) faltan.push(f) }
if (faltan.length) throw Error('Faltan en el paquete: ' + faltan.join(', '))
const [f] = await build({ targets: Platform.WINDOWS.createTarget('nsis'), prepackaged: d, publish: 'never', config: {
  appId: 'es.vanilahub.clipper', productName: 'Clipper', electronVersion: JSON.parse(fs.readFileSync('node_modules/electron/package.json')).version, npmRebuild: false, directories: { output: 'dist/instalador' }, artifactName: 'Clipper-Instalar-${version}.${ext}',
  win: { icon: 'icono.ico', signAndEditExecutable: false },
  nsis: { oneClick: true, perMachine: false, createDesktopShortcut: 'always', createStartMenuShortcut: true, runAfterFinish: true, deleteAppDataOnUninstall: false, include: path.resolve('herramientas/desinstalar.nsh'), // pregunta si se borran tambien los datos
    installerLanguages: ['es_ES'], language: '3082', differentialPackage: false, uninstallDisplayName: 'Clipper' }
} })
const s = path.resolve('dist', path.basename(f)); fs.copyFileSync(f, s); console.log('Instalador:', s, Math.round(fs.statSync(s).size / 1e6) + ' MB')
