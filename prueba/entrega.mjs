// Una IA no exporta sin haber montado ni sin que se lo pidan. Uso: node prueba/entrega.mjs
import assert from 'node:assert/strict'
import { freno, quiereExportar, sinMontar } from '../nucleo/entrega.js'
for (const x of ['exportalo', 'expórtalo para tiktok', 'ya puedes exportatr', 'quiero descargar el video', 'Export it please', 'dame el mp4']) assert.ok(quiereExportar(x), x)
for (const x of ['hazme un video de la luna', 'para eso haz mejor el guion y deja de exportatr', 'móntalo, no lo exportes', "don't export yet", 'hazlo sin exportar', 'ahora agregalo al timeline', 'sí', 'usa blender']) assert.ok(!quiereExportar(x), x)
assert.ok(quiereExportar('sí, dale', '¿Lo exporto para TikTok?')); assert.ok(!quiereExportar('sí, dale', '¿Monto el guion?')); assert.ok(!quiereExportar('no', '¿Lo exporto?'))
const pistas = [{ id: 'V1', tipo: 'video' }, { id: 'G1', tipo: 'grafico' }], p = (clips, medios = {}) => ({ fps: 30, pistas, medios, clips }), v = { a1: { tipo: 'video', dur: 4 } }, texto = { id: 'g', pista: 'G1', tipo: 'html', inicio: 0, dur: 3, html: '<div>Hola</div>', css: '' }, escena = { ...texto, css: '@keyframes e{}' }, clip = { id: 'c', pista: 'V1', medio: 'a1', inicio: 0, dur: 3 }
assert.match(sinMontar(p([])), /VACIA[\s\S]*crear_video/); assert.match(sinMontar(p([], v)), /sin colocar: a1[\s\S]*"medio":"a1"/); assert.match(sinMontar(p([texto])), /textos quietos/); assert.equal(sinMontar(p([escena])), null); assert.equal(sinMontar(p([clip], v)), null)
assert.match(freno(p([]), { pide: 'expórtalo', ya: true }), /VACIA/); assert.match(freno(p([escena]), { pide: 'hazme un video' }), /no lo ha pedido/); assert.equal(freno(p([escena]), { pide: 'hazme un video y expórtalo' }), null)
assert.match(freno(p([texto]), { pide: 'expórtalo' }), /quietos/); assert.equal(freno(p([texto]), { pide: 'expórtalo', ya: true }), null) // si insisten, es suyo
assert.equal(freno(p([clip], v), {}), null); assert.match(freno(p([]), {}), /VACIA/) // otra aplicacion
console.log('entrega: bien')
