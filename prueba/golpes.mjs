// Los golpes: cuando se para el tiempo, quien da y quien recibe, y que en un combate salen solos. Uso: node prueba/golpes.mjs
import assert from 'node:assert/strict'
import { mundo, ruidos } from '../nucleo/mundo.js'
import { golpes, luces } from '../mundo/golpes.js'
const Q = [{ quien: 'Ana', hace: 'boxea' }, { quien: 'Leo', hace: 'boxea' }], M = (pasa, dur = 4, quien = Q) => mundo({ lugar: 'ring', quien, pasa }, 0, {}, { dur, dibujo: 'atleta' })
{ const m = M(); assert.equal(m.pasa.length, 2); const G = golpes(m); assert.deepEqual(G.L.map(s => [s.de, s.v]), [[0, 1], [1, 0]]); assert.equal(M([], 1.5).pasa.length, 1); assert.equal(M([], 4, [Q[0]]).pasa.length, 0); assert.equal(m.quien[1].en[0] - m.quien[0].en[0], 1.12) }
{ const G = golpes(M([{ que: 'x-ray', cuando: 1, zona: 'al hígado', a: 'Ana' }])), [s] = G.L; assert.deepEqual([s.que, s.zona, s.v, s.de], ['radiografia', 'cuerpo', 0, 1]); assert.equal(G.tm(.5), .5); assert.equal(G.tm(1.05), 1); let a = 0; for (let t = 0; t < 4; t += .01) { const x = G.tm(t); assert.ok(x >= a - 1e-9, 'el tiempo no va hacia atras'); a = x } assert.ok(G.tm(2.3) < 1.3); assert.ok(luces(G, 1.5).rayos > .9); assert.equal(luces(G, 3).rayos, 0); assert.equal(luces(G, 1.01).impacto, 2) }
{ const G = golpes(M([1, 1.25, 1.5, 1.75].map(cuando => ({ que: 'golpe', cuando })))); assert.deepEqual(G.L.map(s => s.fuerte), [true, false, false, false], 'en racha, un solo fogonazo'); assert.ok(G.L.slice(0, 3).every(s => s.l === 0)) }
{ const G = golpes(M([{ que: 'cristal', cuando: 1 }], 3, [Q[1]])); assert.deepEqual([G.L[0].de, G.L[0].v], [0, -1]); const r = ruidos(M([{ que: 'ko', cuando: 1 }])); assert.ok(r.some(x => x[0] === 'real-puno-grave' && x[1] === 1) && r.some(x => x[0] === 'golpe' && x[1] === 2.25)); golpes(mundo({ lugar: 'estadio', cosas: ['balon'], pasa: ['golpe'] }, 0, {}, { dur: 2 })) }
console.log('golpes: bien')
