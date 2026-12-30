// Comprueba un Clipper ya instalado como si el ordenador fuera virgen: sin Node, FFmpeg ni nada en el PATH, y con datos nuevos.
// Uso: node prueba/instalado.mjs [ruta de Clipper.exe]
import assert from 'node:assert/strict'
import { execFileSync, spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'
const EXE = path.resolve(process.argv[2] ?? path.join(process.env.LOCALAPPDATA, 'Programs/Clipper/Clipper.exe')), R = path.join(path.dirname(EXE), 'resources'), D = path.resolve('prueba/sal/virgen'), S = process.env.SystemRoot ?? 'C:\\Windows', dorme = s => new Promise(r => setTimeout(r, s * 1000))
fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true }); const limpio = { SystemRoot: S, windir: S, PATH: path.join(S, 'System32'), ComSpec: path.join(S, 'System32/cmd.exe'), TEMP: process.env.TEMP, TMP: process.env.TEMP, USERPROFILE: process.env.USERPROFILE, APPDATA: process.env.APPDATA, LOCALAPPDATA: process.env.LOCALAPPDATA, CLIPPER_PRUEBA: D }
const FF = path.join(R, 'ff/ffmpeg.exe'), hacer = (n, f) => execFileSync(FF, ['-v', 'error', '-y', '-f', 'lavfi', '-i', f, '-f', 'lavfi', '-i', 'sine=d=6', '-shortest', '-pix_fmt', 'yuv420p', path.join(D, n)], { env: limpio }); hacer('uno.mp4', 'testsrc2=s=640x360:r=30:d=6'); hacer('dos.mp4', 'mandelbrot=s=640x360:r=30,trim=end=6')
execFileSync(FF, ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'color=red:s=320x180:r=30:d=1', '-f', 'lavfi', '-i', 'color=blue:s=320x180:r=30:d=0.6', '-f', 'lavfi', '-i', 'color=white:s=320x180:r=30:d=1.4', '-filter_complex', 'concat=n=3', path.join(D, 'ref.mp4')], { env: limpio })
// la voz carga sin librerias de Windows aparte
console.log('voz:', execFileSync(EXE, ['-e', `const s=require(${JSON.stringify(path.join(R, 'app.asar.unpacked/node_modules/sherpa-onnx-node'))});console.log(typeof s.OfflineRecognizer)`], { env: { ...limpio, ELECTRON_RUN_AS_NODE: '1' }, encoding: 'utf8' }).trim())
const app = spawn(EXE, [], { env: limpio, stdio: ['ignore', 'pipe', 'pipe'] }); let log = ''; for (const s of [app.stdout, app.stderr]) s.on('data', d => { log += d })
try {
  for (let i = 0; i < 80 && !log.includes('LISTA'); i++) await dorme(.25); assert.ok(log.includes('LISTA'), 'no abre: ' + log.slice(-800))
  const c = new Client({ name: 'virgen', version: '1' }); await c.connect(new StdioClientTransport({ command: EXE, args: [path.join(R, 'app.asar.unpacked/puente/clipper.mjs')], env: { ...limpio, ELECTRON_RUN_AS_NODE: '1', CLIPPER_DATOS: D } }))
  const h = async (name, a = {}) => { const r = await c.callTool({ name, arguments: a }, undefined, { timeout: 300000 }); assert.ok(!r.isError, name + ': ' + r.content[0].text); return r.content }, j = async (n, a) => JSON.parse((await h(n, a)).find(x => x.type === 'text').text)
  console.log('herramientas:', (await c.listTools()).tools.length); await j('proyecto', { accion: 'nuevo', formato: '9:16' }); await j('importar', { rutas: ['uno.mp4', 'dos.mp4', 'ref.mp4'].map(f => path.join(D, f)).concat('efecto:pop') })
  const sk = (await h('skills'))[0].text; for (const n of ['motion-design', 'motion-doctrine', 'gsap-core', 'threejs-lighting', 'earshot', 'real-sound', 'real-sfx', 'sonido-que-se-siente', 'por-dentro']) assert.ok(sk.includes(`- ${n}: `), 'falta la skill ' + n); assert.match((await h('skills', { nombre: 'motion-design' }))[0].text, /Motion Design Skill/); console.log('skills: bien')
  await h('referencia', { medio: 'ref' }); const r = await j('ritmo', { referencia: 'ref' }); assert.equal(r.planos, 3); assert.equal(r.duracion, 3); console.log('ritmo: 3 planos en 3 s')
  await j('editar', { operaciones: [{ op: 'cambiar', id: 'v3', velocidad: [[0, 2], [1.4, .5]] }, { op: 'poner', pista: 'V2', ajuste: true, inicio: 0, dur: 3, color: { look: 'tealorange' } }, { op: 'poner', pista: 'G1', texto: 'Hola', inicio: 0, dur: 3 }] })
  { const g = JSON.parse((await h('skills', { nombre: 'por-dentro' }))[0].text), E = JSON.parse(/^esquema (\{[\s\S]+?\]\})$/m.exec(g)[1]); assert.ok((await h('esquema', { ...E, probar: true })).some(x => x.type === 'image'), 'esquema no dibuja'); console.log('esquema: dibuja') }
  { const g = JSON.parse((await h('skills', { nombre: 'por-dentro-3d' }))[0].text), E = JSON.parse(/^por_dentro (\{"ambiente"[\s\S]+?\n\]\})$/m.exec(g)[1]); assert.ok((await h('por_dentro', { ...E, probar: [3] })).some(x => x.type === 'image'), 'por_dentro no dibuja'); console.log('por_dentro: dibuja') }
  { const g = JSON.parse((await h('skills', { nombre: 'reto-de-ritmo' }))[0].text), J = [...g.matchAll(/^reto (\{.+\})$/gm)].map(m => JSON.parse(m[1])); assert.equal(J.length, 2); for (const e of J) assert.ok((await h('reto', { ...e, probar: true })).some(x => x.type === 'image'), 'el reto de ' + e.cuerpo + ' no se dibuja'); console.log('retos de ritmo: bien') }
  assert.ok((await h('ver', { tiempos: [.5, 1.3, 2.5] })).some(x => x.type === 'image')); const v = await j('exportar', { destino: 'borrador', formatos: ['9:16', '16:9', '1:1'], salida: path.join(D, 'sale') }); assert.equal(v.versiones.length, 3); let L; for (let i = 0; i < 160; i++) { L = await j('exportaciones'); if (L.every(x => ['lista', 'error'].includes(x.estado))) break; await dorme(.25) }
  assert.deepEqual(L.map(x => x.estado), ['lista', 'lista', 'lista'], JSON.stringify(L)); console.log('exportado:', L.map(x => `${x.ancho}x${x.alto} ${x.dur}s`).join(', ')); await c.close(); console.log('instalado: bien')
} catch (e) { console.log('FALLO', e.message); process.exitCode = 1 } finally { app.kill(); setTimeout(() => process.exit(), 500) }
