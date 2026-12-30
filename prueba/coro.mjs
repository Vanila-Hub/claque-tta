// El coro ("huss, huss, huss") y las voces por personaje, sin abrir la app. Uso: node prueba/coro.mjs
import assert from 'node:assert/strict'
import { compas, coroDe, duraCoro, golpes, letraCoro, PASO, pideCoro } from '../nucleo/coro.js'
import { MANDOS, narradorDe, PAPELES, papelDe, TODAS, VIVAS, VOCES } from '../nucleo/voces.js'
import { esCuento } from '../nucleo/historia.js'
import { mundo } from '../nucleo/mundo.js'
assert.equal(coroDe(null), null); assert.deepEqual(coroDe('huss'), { dice: 'huss', veces: 4 }); assert.equal(coroDe({ dice: '¡Zas, zas!', veces: 99 }).dice, 'Zas'); assert.equal(coroDe({ veces: 99 }).veces, 8); assert.equal(pideCoro({ dice: 'huzz' }), '¡Jus! ¡Jus! ¡Jus! ¡Jus!'); assert.equal(pideCoro({ dice: 'huss' }, false), 'Huss! Huss! Huss! Huss!'); assert.equal(letraCoro({ dice: 'huss', veces: 3 }), 'HUSS HUSS HUSS')
// cuatro golpes de mentira separados por silencio: se cortan bien y salen a tiempo
{ const S = 44100, x = new Float32Array(S * 3); for (let n = 0; n < 4; n++) for (let i = 0; i < S * .35; i++) x[Math.round(n * .7 * S) + i] = .5 * Math.sin(i * .05) * Math.min(1, (S * .35 - i) / 2000); assert.equal(golpes(x).length, 4)
  const y = compas(x, 6), fuerza = t => { let s = 0; for (let i = 0; i < 1500; i++) s += y[Math.round(t * S) + i] ** 2; return s }; assert.ok(Math.abs(y.length / S - duraCoro({ veces: 6 })) < .01); for (let n = 0; n < 6; n++) assert.ok(fuerza(n * PASO) > 20, 'golpe ' + n); assert.ok(y.every(v => Math.abs(v) <= .87)); assert.ok(compas(new Float32Array(9000), 3).every(Number.isFinite)) }
for (const [b] of Object.values(PAPELES)) assert.ok(b in VIVAS && b in VOCES); for (const m of Object.values(MANDOS)) assert.deepEqual(Object.keys(m), Object.keys(VIVAS))
assert.equal(papelDe('Abuela'), 'abuela'); assert.equal(papelDe('Gigante'), 'gigante'); assert.equal(papelDe('Ana'), 'ximena'); assert.equal(papelDe('Leo'), 'rodrigo'); assert.equal(papelDe('Leo', { ser: 'nino' }), 'nino'); assert.equal(papelDe('Leo', { voz: 'duende' }), 'duende'); assert.ok(TODAS.includes('nina'))
assert.equal(narradorDe('x', { cuento: true, prota: 'Leo' }), 'nino'); assert.equal(narradorDe('x', { cuento: true, prota: 'Ana' }), 'nina'); assert.equal(narradorDe('x', { cuento: true, prota: 'Alcalde', reparto: { Alcalde: { traje: '#222222' } } }), 'rodrigo'); { const n = [...Array(40)].map((_, i) => narradorDe('Video ' + i)); assert.ok(n.includes('ximena') && n.includes('rodrigo')) }
assert.ok(esCuento(['En este pueblo, nadie puede hacer ruido.'])); assert.ok(!esCuento(['Tu nevera no enfría nada.'])); assert.ok(!esCuento([]))
{ const m = mundo({ lugar: 'pueblo', quien: ['Gigante'], compas: { desde: 1, paso: .34, veces: 4 } }, 0, { Gigante: { talla: 99 } }, { dibujo: 'barrio' }); assert.equal(m.quien[0].talla, 12); assert.equal(m.compas.veces, 4) }
console.log('coro: bien')
