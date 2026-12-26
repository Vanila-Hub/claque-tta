// Cortar desde el texto, sin abrir la app: sincronia, subtitulos, musica y transiciones. Uso: node prueba/texto-motor.mjs
import assert from 'node:assert/strict'
import { Editor } from '../nucleo/proyecto.js'
import { cortes, frases, palabras, pausas, usado } from '../nucleo/texto.js'
import { duracion, fin } from '../nucleo/tiempo.js'
const voz = { cam: [['Hola', .5, .9], ['a', .9, 1.1], ['todos.', 1.1, 1.6], ['Esto', 2, 2.3], ['sobra', 2.3, 2.7], ['mucho.', 2.7, 3.2], ['Y', 3.6, 3.7], ['esto', 3.7, 4], ['se', 4, 4.2], ['queda.', 4.2, 4.8], ['Adiós.', 7, 7.6]] }
const hacer = () => { const e = new Editor(); e.p.medios = { cam: { tipo: 'video', dur: 10, audio: true, ruta: 'x' }, tema: { tipo: 'audio', dur: 60, audio: true, ruta: 'y' }, foto: { tipo: 'imagen', ruta: 'z' } }; e.aplicar([{ op: 'poner', pista: 'V1', id: 'v', medio: 'cam', inicio: 1, dur: 9 }, { op: 'poner', pista: 'V2', id: 'f', medio: 'foto', inicio: 6, dur: 1 }, { op: 'poner', pista: 'A1', id: 'm', medio: 'tema', desde: 5, inicio: 0, dur: 10, bajar: { db: -14 } }, { op: 'poner', pista: 'G1', id: 's', tipo: 'subtitulos', inicio: 1, dur: 9, lineas: [[.5, 1.9, 'Hola a todos.', [.5, .9, 1.1]], [2, 3.5, 'Esto sobra mucho.', [2, 2.3, 2.7]], [3.6, 5, 'Y esto se queda.', [3.6, 3.7, 4, 4.2]], [7, 8, 'Adiós.', [7]]] }]); return e }
let e = hacer(), P = palabras(e.p, voz); assert.deepEqual(usado(e.p), { cam: [0, 9] }); assert.equal(P.length, 11); assert.equal(P[0].a, 1.5); assert.deepEqual(frases(P), [[0, 2], [3, 5], [6, 9], [10, 10]]); assert.deepEqual(pausas(P), [[9, 2.2]])
const quita = (e, q, c) => { const R = cortes(e.p, palabras(e.p, voz), q, c); e.aplicar([{ op: 'recortar', tramos: R }]); return R }
// una frase de en medio: fuera de la voz y de los subtitulos, y lo demas sigue a tiempo
const d0 = duracion(e.p), R = quita(e, [[3, 5]]); P = palabras(e.p, voz); assert.equal(P.map(x => x.w).join(' '), 'Hola a todos. Y esto se queda. Adiós.'); const corte = R[0][1] - R[0][0]; assert.ok(corte > 1.5 && corte < 2.1, String(corte)); assert.ok(Math.abs(d0 - duracion(e.p) - corte) < .05)
const S = e.p.clips.find(c => c.id === 's'); assert.deepEqual(S.lineas.map(l => l[2]), ['Hola a todos.', 'Y esto se queda.', 'Adiós.']); for (const [w, i] of [['Y', 1], ['Adiós.', 2]]) assert.ok(Math.abs(S.inicio + S.lineas[i][0] - P.find(x => x.w === w).a) < .05, 'subtitulo a destiempo: ' + w)
const V = e.p.clips.filter(c => c.pista === 'V1').sort((a, b) => a.inicio - b.inicio); assert.equal(V.length, 2); assert.ok(Math.abs(V[1].inicio - fin(V[0])) < 1e-6); assert.ok(P[3].a - P[2].b >= .15 && P[3].a - P[2].b <= .3, 'pausa rara: ' + (P[3].a - P[2].b))
const M = e.p.clips.filter(c => c.medio === 'tema'); assert.equal(M.length, 1); assert.equal(M[0].desde, 5); assert.ok(Math.abs(fin(M[0]) - duracion(e.p)) < .05); assert.ok(Math.abs(e.p.clips.find(c => c.id === 'f').inicio - (6 - corte)) < .05)
e.deshacer(); assert.equal(duracion(e.p), d0); assert.equal(palabras(e.p, voz).length, 11)
// principio, final, una palabra suelta, una pausa y todo a la vez
quita(e, [[0, 2]]); P = palabras(e.p, voz); assert.equal(P[0].w, 'Esto'); e.deshacer(); quita(e, [[10, 10]]); assert.equal(palabras(e.p, voz).at(-1).w, 'queda.'); e.deshacer(); quita(e, [[4, 4]]); assert.equal(palabras(e.p, voz).slice(3, 5).map(x => x.w).join(' '), 'Esto mucho.'); assert.equal(e.p.clips.find(c => c.id === 's').lineas[1][2], 'Esto mucho.'); e.deshacer()
quita(e, [], [9]); P = palabras(e.p, voz); assert.equal(P.length, 11); assert.ok(P[10].a - P[9].b < .3); e.deshacer(); quita(e, [[0, 10]]); assert.equal(palabras(e.p, voz).length, 0); e.deshacer()
quita(e, [[0, 0], [4, 5], [8, 8]], [9]); assert.equal(palabras(e.p, voz).map(x => x.w).join(' '), 'a todos. Esto Y esto queda. Adiós.'); e.deshacer()
// velocidad, y el mismo archivo con imagen y sonido por separado
e.aplicar([{ op: 'cambiar', id: 'v', velocidad: 2, dur: 4.5 }]); assert.equal(palabras(e.p, voz)[3].a, 2); quita(e, [[3, 5]]); assert.equal(palabras(e.p, voz).map(x => x.w).join(' '), 'Hola a todos. Y esto se queda. Adiós.')
e = new Editor(); e.p.medios = hacer().p.medios; e.aplicar([{ op: 'poner', pista: 'V1', id: 'v', medio: 'cam', inicio: 0, dur: 9, volumen: -90 }, { op: 'poner', pista: 'A1', id: 'a', medio: 'cam', inicio: 0, dur: 9, voz: true }]); quita(e, [[3, 5]]); const X = k => e.p.clips.filter(c => c.pista === k).map(c => [c.inicio, c.dur, c.desde ?? 0]); assert.deepEqual(X('V1'), X('A1')); assert.equal(X('V1').length, 2)
// una transicion que se queda sin material se quita en vez de fallar
e = hacer(); e.aplicar([{ op: 'quitar', ids: ['f', 's'] }, { op: 'cambiar', id: 'v', dur: 7.5 }, { op: 'poner', pista: 'V1', id: 'w', medio: 'cam', inicio: 8.5, dur: 9, desde: 1, entra: { tipo: 'fundido', dur: 1 } }].map(o => o.id === 'w' ? { ...o, dur: 5 } : o)); quita(e, [[0, 5]]); assert.ok(e.p.clips.length >= 2)
assert.throws(() => e.aplicar([{ op: 'recortar', tramos: [[3, 2]] }]), /tramos/); 
// las palabras se pegan al sonido de verdad; con ruido de fondo no se tocan
{ const { ajustar } = await import('../nucleo/voz.js'), S = 16000, hace = fondo => { const x = new Float32Array(S * 5); for (let i = 0; i < x.length; i++) { const t = i / S, v = (t > .1 && t < 1.5) || (t > 2.6 && t < 4.5); x[i] = Math.sin(i * .2) * (v ? .3 : fondo) } return x }, W = [['Uno', .1, .8], ['dos.', .8, 1.85], ['Tres', 2.3, 2.9], ['cuatro.', 2.9, 4.8]]
  const r = ajustar(W, hace(0)); assert.ok(Math.abs(r[1][2] - 1.5) < .03 && Math.abs(r[2][1] - 2.6) < .03 && Math.abs(r[3][2] - 4.5) < .03, JSON.stringify(r)); assert.equal(r[0][1], .1); assert.equal(r[2][2], 2.9); assert.deepEqual(ajustar(W, hace(.1)), W) }
console.log('texto, motor: bien')
