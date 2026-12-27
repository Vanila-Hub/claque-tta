// Efectos de pixeles: que se dibujen todos, sin pantalla. Con un nombre, guarda su hoja. Uso: node prueba/pixel.mjs [efecto]
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { grafico, hoja, lista } from '../nucleo/pixel.js'
const P = { ancho: 1080, alto: 1920 }; if (process.argv[2]) { const s = await hoja(process.argv[2]); fs.mkdirSync('prueba/sal', { recursive: true }); fs.writeFileSync('prueba/sal/pixel.png', s.png); console.log(s.n, s.col, s.fil, s.w, s.h, s.png.length); process.exit() }
assert.ok((await lista('fuego')).efectos.length > 5); assert.ok((await lista('moneda')).efectos.some(e => e.efecto === 'pickups/coin-spin')); assert.match((await lista('qwxj')).nota, /No hay/); const T = Object.entries((await lista()).efectos).flatMap(([c, L]) => L.map(x => `${c}/${x}`)); assert.equal(T.length, 232); await assert.rejects(grafico('no/hay', P), /No existe/)
let max = 0, suma = 0, peor, t = Date.now(); const mal = []; for (const e of T) try { const s = await hoja(e); assert.ok(s.col * s.w <= 4096 && s.fil * s.h <= 8192, 'grande'); suma += s.png.length; if (s.png.length > max) { max = s.png.length; peor = e } } catch (x) { mal.push(`${e}: ${x.message}`) }
assert.deepEqual(mal, []); console.log(`${T.length} efectos bien en ${((Date.now() - t) / 1000).toFixed(1)} s; media ${Math.round(suma / T.length / 1024)} KB, el mayor ${peor} ${Math.round(max / 1024)} KB`)
const g = await grafico('fire/torch', P, { color: '#33aaff', x: .2, y: .8, tam: .3 }); assert.match(g.css, /left:20%;top:80%;width:30%/); assert.ok(!/url\((?!data:)/.test(g.css)); console.log('pixel: bien')
