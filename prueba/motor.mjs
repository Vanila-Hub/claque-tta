// Velocidad variable, curvas, mezclas y capa de ajuste, midiendo pixeles exportados. Uso: node prueba/motor.mjs
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { bin, ff, leer } from '../nucleo/medios.js'
import { avance, correr, inverso, rampa, valor } from '../nucleo/tiempo.js'
import { Editor, nuevo } from '../nucleo/proyecto.js'
import { exportar, ver } from '../nucleo/render.js'
import { recortar } from '../ui/gestos.js'
if (process.platform === 'win32') for (const k of ['ffmpeg', 'ffprobe']) bin[k] = path.resolve('ff/win32', k + '.exe')
const casi = (a, b, d, m) => assert.ok(Math.abs(a - b) <= d, `${m ?? ''}: ${a} no es ${b} (margen ${d})`), D = path.resolve('prueba/sal/motor'); fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true })
// cuentas: contra la suma a mano
for (const v of [1.5, [[0, .5], [2, 3]], [[1, 2], [2, .2], [3, 5]], rampa('heroe', 4, 4)]) for (const l of [.3, 1.7, 3.9]) { let s = 0; const n = 20000; for (let i = 0; i < n; i++) s += valor(v, (i + .5) * l / n, 1) * l / n; casi(avance(v, l), s, 1e-3, 'avance'); casi(inverso(v, avance(v, l)), l, 1e-5, 'inverso'); casi(avance(correr(v, -.7), l), avance(v, l + .7) - avance(v, .7), 1e-6, 'correr') }
for (const k of ['acelera', 'frena', 'heroe', 'golpe']) casi(avance(rampa(k, 3, 4.5), 3), 4.5, .01, k)
// un video cuyo brillo dice en que segundo esta
await ff(['-f', 'lavfi', '-i', "color=black:s=160x90:r=30:d=6,format=gray,geq=lum='16+T*36'", '-f', 'lavfi', '-i', 'sine=d=6', '-pix_fmt', 'yuv420p', '-crf', '4', 'reloj.mp4'], { cwd: D }); for (const [n, c] of [['gris', '0x404040'], ['claro', '0x808080']]) await ff(['-f', 'lavfi', '-i', `color=${c}:s=160x90`, '-frames:v', '1', n + '.png'], { cwd: D })
const M = {}; for (const f of ['reloj.mp4', 'gris.png', 'claro.png']) M[f.split('.')[0]] = await leer(path.join(D, f))
const ed = ops => { const p = nuevo('x', '160x90', 30); p.medios = M; const e = new Editor(p); e.aplicar(ops); return e }, luz = async (p, t) => { const j = await ver(p, [t], null, { ancho: 160 }), { out } = await ff(['-f', 'mjpeg', '-i', '-', '-vf', 'crop=40:40,scale=1:1:flags=area,format=rgb24', '-f', 'rawvideo', '-'], { entrada: async s => { s.end(j) } }); return [...out.subarray(0, 3)] }
const ref = async t => (await luz(ed([{ op: 'poner', pista: 'V1', medio: 'reloj', desde: 0, dur: 5.9, inicio: 0 }]).p, t))[0], R = await Promise.all([0, 1, 2, 3, 4, 5, 5.85].map(ref)), aLuz = s => { const i = Math.min(5, Math.floor(s)); return R[i] + (R[i + 1] - R[i]) * (s - i) / (i === 5 ? .85 : 1) }
const V = [[0, .5], [2, 3], [3, .5]], e = ed([{ op: 'poner', pista: 'V1', medio: 'reloj', desde: .2, dur: 3, inicio: 0, velocidad: V }]); for (const t of [.5, 1.5, 2.5, 2.9]) casi((await luz(e.p, t))[0], aLuz(.2 + avance(V, t)), 4, 'fotograma en ' + t)
await exportar(e.p, path.join(D, 'rampa.mp4'), 'original', null); const { out } = await ff(['-i', path.join(D, 'rampa.mp4'), '-vf', 'crop=40:40,scale=1:1:flags=area,format=gray', '-f', 'rawvideo', '-']); assert.equal(out.length, 90); for (const i of [6, 30, 55, 80]) casi(out[i], aLuz(.2 + avance(V, i / 30)), 5, 'exportado ' + i)
e.aplicar([{ op: 'cortar', id: 'v1', en: 1.5 }]); casi((await luz(e.p, 2.5))[0], aLuz(.2 + avance(V, 2.5)), 4, 'tras cortar'); const c = e.p.clips.find(c => c.id !== 'v1'); const r = recortar(e.p, { ...c }, 'izq', 2); casi(r.desde + avance(r.velocidad, .5), .2 + avance(V, 2.5), .02, 'recortar')
assert.throws(() => ed([{ op: 'poner', pista: 'V1', medio: 'reloj', desde: 0, dur: 4, velocidad: [[0, 1], [2, 4]] }]), /llegar al segundo/)
// mezclas: 128 y 64
for (const [f, x] of [['pantalla', 160], ['multiplicar', 32], ['sumar', 192], ['normal', 64]]) casi((await luz(ed([{ op: 'poner', pista: 'V1', medio: 'claro', dur: 2 }, { op: 'poner', pista: 'V2', medio: 'gris', inicio: .5, dur: 1, fusion: f }]).p, 1))[0], x, 4, f)
casi((await luz(ed([{ op: 'poner', pista: 'V1', medio: 'claro', dur: 2 }, { op: 'poner', pista: 'V2', medio: 'gris', inicio: .5, dur: 1, fusion: 'multiplicar', opacidad: .5 }]).p, 1))[0], 80, 5, 'a medias')
// ajuste: solo mientras dura, y a medias con opacidad
const aj = o => ed([{ op: 'poner', pista: 'V1', medio: 'claro', dur: 3 }, { op: 'poner', pista: 'V2', ajuste: true, inicio: 1, dur: 1, color: { ev: -2 }, ...o }]).p, A = (await luz(aj(), 1.5))[0], B = (await luz(aj({ opacidad: .5 }), 1.5))[0]; assert.ok(A < 100, 'ajuste ' + A); casi(B, (A + 128) / 2, 5, 'ajuste a medias'); for (const t of [.5, 2.5]) casi((await luz(aj(), t))[0], 128, 3, 'fuera del ajuste')
await exportar(aj({ entra: { tipo: 'fundido', dur: .5 } }), path.join(D, 'ajuste.mp4'), 'original', null); const g = (await ff(['-i', path.join(D, 'ajuste.mp4'), '-vf', 'crop=40:40,scale=1:1:flags=area,format=gray', '-f', 'rawvideo', '-'])).out; casi(g[20], 128, 4); casi(g[37], (A + 128) / 2, 9, 'entrada'); casi(g[52], A, 4); casi(g[75], 128, 4)
// curvas: la exportacion y la vista previa usan la misma cuenta
for (const cu of ['lineal', 'entrar', 'salir', 'rebote', 'fija', 'suave']) { const K = [[0, 0], [2, .5, cu]], p = ed([{ op: 'poner', pista: 'V1', medio: 'claro', dur: 2, encaje: { x: K } }]).p, j = await ver(p, [.8], null, { ancho: 160 }), { out: f } = await ff(['-f', 'mjpeg', '-i', '-', '-vf', 'crop=160:1:0:45,format=gray', '-f', 'rawvideo', '-'], { entrada: async s => { s.end(j) } }), x = f.findIndex(v => v > 64), q = valor(K, .8, 0) * 160; casi(x, Math.max(0, q), 2, cu) }
console.log('motor: bien')
