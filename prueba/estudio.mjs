// La voz de estudio de un Clipper ya empaquetado: baja el modelo si falta (963 MB) y lee una frase con el propio Clipper.exe.
// Uso: node prueba/estudio.mjs <Clipper.exe> [carpeta de modelos]
import assert from 'node:assert/strict'
import { fork } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { bajaBuena } from '../nucleo/voz.js'
const EXE = path.resolve(process.argv[2]), N = path.join(path.dirname(EXE), 'resources/app.asar.unpacked/nucleo'), D = path.resolve('prueba/sal/estudio'), M = path.resolve(process.argv[3] ?? D + '/modelos'); fs.mkdirSync(D, { recursive: true }); fs.mkdirSync(M, { recursive: true })
await bajaBuena(M, x => console.log(x)); const wav = path.join(D, 'frase.wav'), orden = path.join(D, 'orden.json'), t = Date.now(); fs.rmSync(wav, { force: true }); fs.writeFileSync(orden, JSON.stringify({ frases: [{ texto: 'Una bola de acero se hunde. Un barco de acero, no.', archivo: wav }], lengua: 'es', timbre: path.join(N, 'timbres/lucia.es.bin') }))
const r = await new Promise(ok => { let r; const p = fork(path.join(N, 'estudio-obrero.cjs'), [path.join(M, 'chatterbox-v3-19b94afe'), orden], { execPath: EXE, env: { ...process.env, ELECTRON_RUN_AS_NODE: '1' } }); p.on('message', m => { r = m }); p.on('close', c => ok(r ?? { error: 'se ha cerrado: ' + c })) })
assert.ok(r.listo, r.error); const s = (fs.statSync(wav).size - 44) / 48000; assert.ok(s > 2 && s < 8, `dura ${s} s`); console.log(`estudio: bien, ${s.toFixed(1)} s de voz en ${((Date.now() - t) / 1000).toFixed(0)} s`); process.exit(0)
