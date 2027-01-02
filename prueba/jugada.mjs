// "Jugada": el ejemplo de la guia esta al nivel, dura lo previsto y suena. Uso: node prueba/jugada.mjs
import assert from 'node:assert/strict'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'
import { examen, repasa } from '../nucleo/jugada/ficha.js'
import { sonido } from '../nucleo/jugada/sonido.js'
const sk = fs.readFileSync(new URL('../skills/clipper/jugada/SKILL.md', import.meta.url), 'utf8'), datos = JSON.parse(/^jugada (\{.+\})$/m.exec(sk)[1]), E = repasa(datos)
assert.deepEqual(examen(E), []); assert.ok(E.dur > 15 && E.dur < 25, 'dura ' + E.dur); assert.equal(E.gol, 4.4); assert.deepEqual(repasa(E), E, 'cambia al repasar dos veces')
assert.throws(() => repasa({}), /jugadores/); assert.match(examen(repasa({ jugadores: datos.jugadores.slice(0, 2), balon: datos.balon })).join(), /titulo/)
const f = path.join(os.tmpdir(), `jugada-${process.pid}.wav`); sonido(f, E); const b = fs.readFileSync(f); fs.rmSync(f); assert.ok(Math.abs((b.length - 44) / 2 / 44100 - E.dur) < .01)
const vol = t => { let s = 0; for (let i = Math.round(t * 44100), n = i + 8820; i < n; i++) s += Math.abs(b.readInt16LE(44 + i * 2)); return s / 8820 }
assert.ok(vol(E.gol + .4) > vol(.7) * 2, 'la grada no estalla con el gol')
console.log('BIEN  jugada')
