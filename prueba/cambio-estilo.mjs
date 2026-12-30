// Cambiar el estilo cuando el video ya esta en la linea de tiempo: cada clase de trozo, por la herramienta y a ojos (se comparan las imagenes). Uso: node prueba/cambio-estilo.mjs
import assert from 'node:assert/strict'
import { spawn, execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import electron from 'electron'
import { DIBUJOS } from '../nucleo/mundo.js'
const D = path.resolve('prueba/sal/cambio-estilo'), PU = 9681, dorme = s => new Promise(r => setTimeout(r, s * 1000)), env = { ...process.env, CLIPPER_PRUEBA: D, PATH: path.resolve('../Clipper/resources/ff') + path.delimiter + process.env.PATH }; fs.rmSync(D, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 }); fs.mkdirSync(D, { recursive: true })
execFileSync(path.resolve('../Clipper/resources/ff/ffmpeg.exe'), ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'testsrc2=s=360x640:r=30:d=3', '-pix_fmt', 'yuv420p', D + '/mio.mp4'], { env })
const app = spawn(electron, ['.', `--remote-debugging-port=${PU}`], { env, stdio: ['ignore', 'pipe', 'pipe'] }); let log = '', mal = 0; for (const s of [app.stdout, app.stderr]) s.on('data', d => { log += d }); setTimeout(() => { console.log('FALLO: atascada', log.slice(-600)); app.kill(); process.exit(1) }, 240000).unref(); while (!log.includes('LISTA')) await dorme(.2)
const C = JSON.parse(fs.readFileSync(D + '/puente.json')), T = async (h, a = {}) => { const j = await (await fetch(`http://127.0.0.1:${C.puerto}/${h}`, { method: 'POST', headers: { Authorization: 'Bearer ' + C.clave, 'Content-Type': 'application/json' }, body: JSON.stringify(a) })).json(); if (j.error) throw Error(j.error); return j.ok }, clips = async () => (await T('estado')).pistas.flatMap(k => k.clips.map(c => ({ ...c, pista: k.id }))), mira = async t => (await T('ver', { tiempos: [t], ancho: 200 })).imagen, pon = dibujo => T('editar', { operaciones: [{ op: 'formato', dibujo }] })
try {
  await T('proyecto', { accion: 'nuevo', nombre: 'Estilos', formato: '9:16' })
  const v = await T('crear_video', { sin_voz: true, musica: false, dibujo: 'bloques', escenas: [{ lugar: 'ciudad', quien: ['Leo'], dur: 2 }, { lugar: 'mar', quien: ['Leo'], dur: 2 }] }), [a, b] = v.escenas.map(e => e.id); const t = await T('crear_video', { sin_voz: true, musica: false, vivo: false, estilo: 'normal', escenas: [{ tipo: 'portada', titulo: 'Una tarjeta', dur: 2 }] }), tar = t.escenas[0].id
  await T('importar', { rutas: [D + '/mio.mp4'] }); await T('editar', { operaciones: [{ op: 'poner', pista: 'V1', medio: 'mio', inicio: 6, dur: 2 }] }); const antes = await clips(), i0 = await mira(1), t0 = await mira(5), m0 = await mira(7)
  // todo el video: cambia lo 3D, no toca lo demas y dice que no ha podido
  const r = await pon('anime'), i1 = await mira(1); assert.notEqual(i1, i0, 'la imagen no cambia'); assert.equal(await mira(5), t0); assert.equal(await mira(7), m0); assert.equal(r.estilo.cambian, 2); assert.deepEqual(r.estilo.sin_cambiar.map(x => x.clips), [[tar]]); assert.match(r.estilo.sin_cambiar[0].como, /"cambiar":"/); assert.deepEqual((await clips()).map(c => [c.id, c.inicio, c.dur, c.pista]), antes.map(c => [c.id, c.inicio, c.dur, c.pista]), 'se mueve el montaje'); console.log('todo el video: bien')
  // una sola escena, y corregirla despues no le quita su estilo
  await T('editar', { operaciones: [{ op: 'cambiar', id: b, mundo: { dibujo: 'comic' } }] }); assert.deepEqual([(await clips()).find(c => c.id === a).mundo.dibujo, (await clips()).find(c => c.id === b).mundo.dibujo], ['anime', 'comic']); await T('crear_video', { cambiar: b, sin_voz: true, musica: false, escenas: [{ lugar: 'playa', quien: ['Leo'], dur: 2 }] }); assert.equal((await clips()).find(c => c.id === b).mundo.dibujo, 'comic', 'al corregirla pierde su estilo'); console.log('una escena: bien')
  // lo que se le dice a la IA para la tarjeta funciona tal cual
  await T('crear_video', { cambiar: tar, vivo: true, sin_voz: true, musica: false, escenas: [{ tipo: 'portada', titulo: 'Una tarjeta', dur: 2 }] }); const n = (await clips()).find(c => c.id === tar); assert.equal(n?.mundo?.dibujo, 'anime'); assert.equal(n.inicio, 4); assert.notEqual(await mira(5), t0); assert.ok(!(await pon('plastilina')).estilo.sin_cambiar); console.log('la tarjeta se rehace en su sitio: bien')
  // por dentro: no se finge
  const q = await pon('esquema'); assert.equal(q.estilo.cambian, 0); assert.match(q.estilo.sin_cambiar[0].como, /esquema/); await pon('realista'); assert.ok((await clips()).filter(c => c.mundo).every(c => c.mundo.dibujo === 'realista'))
  // todos los estilos se ponen sobre lo ya montado, y cada uno se ve distinto
  const vistos = new Map(); for (const d of DIBUJOS.filter(d => d !== 'esquema' && !d.startsWith('reto-'))) { const t9 = Date.now(); await pon(d); const im = await mira(1); assert.ok(im.length > 3000, d + ' sale vacio'); if (vistos.has(im)) { mal = 1; console.log('MAL', d, 'se ve igual que', vistos.get(im)) } vistos.set(im, d); console.log(d, ((Date.now() - t9) / 1000).toFixed(1) + ' s') } console.log(vistos.size, 'estilos sobre un video montado')
  await T('deshacer'); await T('rehacer'); console.log(mal ? 'FALLO' : 'cambio de estilo: bien')
} catch (e) { mal = 1; console.log('FALLO', e.stack.slice(0, 1500), log.split('\n').filter(l => /rror/.test(l)).slice(0, 4).join('\n')) } finally { app.kill(); setTimeout(() => process.exit(mal), 400) }
