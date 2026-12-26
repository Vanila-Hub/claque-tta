// Cuentas de mover y recortar clips, contra el editor de verdad. Uso: node prueba/gestos.mjs
import assert from 'node:assert/strict'
import { Editor, nuevo } from '../nucleo/proyecto.js'
import { dePista } from '../nucleo/tiempo.js'
import { moverOps, recortar } from '../ui/gestos.js'
const M = { a: { tipo: 'video', dur: 10, ancho: 100, alto: 100, audio: true, ruta: 'a' }, f: { tipo: 'imagen', dur: 0, ancho: 100, alto: 100, ruta: 'f' } }
const hacer = () => { const p = nuevo(); p.medios = M; const e = new Editor(p); e.aplicar([{ op: 'secuencia', pista: 'V1', clips: [{ medio: 'a', desde: 1, dur: 3 }, { medio: 'a', desde: 0, dur: 3 }, { medio: 'f', dur: 2 }] }]); return e }, c = (e, id) => e.p.clips.find(x => x.id === id), ver = e => dePista(e.p, 'V1').map(x => `${x.id}@${+x.inicio.toFixed(2)}`).join(' ')
let e = hacer(); e.aplicar(moverOps(e.p, c(e, 'v1'), 4)); assert.equal(ver(e), 'v2@0 v1@3 v3@6')
e = hacer(); e.aplicar(moverOps(e.p, c(e, 'v3'), 0)); assert.equal(ver(e), 'v3@0 v1@2 v2@5')
e = hacer(); assert.deepEqual(moverOps(e.p, c(e, 'v1'), .4), []); e.aplicar(moverOps(e.p, c(e, 'v3'), 12)); assert.equal(ver(e), 'v1@0 v2@3 v3@12')
e = hacer(); e.aplicar(moverOps(e.p, c(e, 'v2'), 1, 'V2')); assert.equal(c(e, 'v2').pista, 'V2'); e.aplicar(moverOps(e.p, c(e, 'v2'), 1, 'V1')); assert.equal(ver(e), 'v1@0 v2@3 v3@6')
e = hacer(); let r = recortar(e.p, c(e, 'v1'), 'izq', 1); assert.deepEqual([r.inicio, r.dur, r.desde], [1, 2, 2]); e.aplicar([{ op: 'cambiar', id: 'v1', ...r }]); r = recortar(e.p, c(e, 'v1'), 'izq', -5); assert.equal(r.inicio, 0); assert.equal(r.desde, 1); e.aplicar([{ op: 'cambiar', id: 'v1', ...r }])
assert.equal(recortar(e.p, c(e, 'v1'), 'der', 9).dur, 3) // no pisa al siguiente
e.aplicar([{ op: 'quitar', ids: ['v2', 'v3'] }]); r = recortar(e.p, c(e, 'v1'), 'der', 99); assert.ok(Math.abs(r.dur - 9) < .04); e.aplicar([{ op: 'cambiar', id: 'v1', ...r }]); assert.ok(recortar(e.p, c(e, 'v1'), 'der', -3).dur > 0)
let s = 7; const az = n => (s = s * 16807 % 2147483647) % n; for (let i = 0; i < 4000; i++) { e = hacer(); const id = 'v' + (1 + az(3)); e.aplicar([{ op: 'cambiar', id: 'v3', inicio: 6 + az(4) }]); const o = az(2) ? moverOps(e.p, c(e, id), az(150) / 10, az(3) ? 'V1' : 'V2') : [{ op: 'cambiar', id, ...recortar(e.p, c(e, id), az(2) ? 'izq' : 'der', az(200) / 10 - 3) }]; if (o.length) e.aplicar(o) }
console.log('gestos: bien')
