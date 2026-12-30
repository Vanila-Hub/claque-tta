// (--entero: graba la voz y hace el video, un par de minutos)
// Sin un guion que cuente algo no se graba la voz: el camino entero por el puente, en la app de prueba. Uso: node prueba/guion-paso.mjs
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import electron from 'electron'
import { EJEMPLO } from '../nucleo/historia.js'
const D = path.resolve('prueba/sal/guion-paso'), dorme = s => new Promise(r => setTimeout(r, s * 1000)); fs.rmSync(D, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 }); fs.mkdirSync(D, { recursive: true })
const app = spawn(electron, ['.'], { env: { ...process.env, CLIPPER_PRUEBA: D, PATH: path.resolve('../Clipper/resources/ff') + path.delimiter + process.env.PATH }, stdio: ['ignore', 'pipe', 'pipe'] }); let log = '', mal = 0; for (const s of [app.stdout, app.stderr]) s.on('data', d => { log += d }); setTimeout(() => { console.log('FALLO: atascada', log.slice(-600)); app.kill(); process.exit(1) }, process.argv.includes('--entero') ? 400000 : 170000).unref(); while (!log.includes('LISTA')) await dorme(.2)
const C = JSON.parse(fs.readFileSync(D + '/puente.json')), T = async (h, a = {}) => { const j = await (await fetch(`http://127.0.0.1:${C.puerto}/${h}`, { method: 'POST', headers: { Authorization: 'Bearer ' + C.clave, 'Content-Type': 'application/json' }, body: JSON.stringify(a) })).json(); if (j.error) throw Error(j.error); return j.ok }
const ej = [...EJEMPLO.matchAll(/^\d\. (.*?)(?:  -> (.*))?$/gm)].map(m => ({ voz: m[1], abre: m[2] ?? '', plano: 'x' })), idea = JSON.parse(/idea: (\{.*\})/.exec(EJEMPLO)[1]), malas = ['Entrenar cuando nadie ve...', '...nadie cree en ti.', 'Un golpe que deberías haber recibido.', 'El impacto detiene todo.', 'El verdadero poder es levantar a otros.'], plano = v => ({ lugar: 'campo', quien: [{ quien: 'Leo', hace: 'camina' }], voz: v })
try {
  await T('proyecto', { accion: 'nuevo', nombre: 'Puente' }); assert.match(JSON.stringify(await T('guion')), /MOLDES[\s\S]+RITMO|RITMO[\s\S]+MOLDES/)
  await assert.rejects(T('crear_video', { escenas: malas.map(plano) }), /EL GUION NO ESTA LISTO[\s\S]+puntos suspensivos/); await assert.rejects(T('voz', { frases: malas }), /EL GUION NO ESTA LISTO/)
  // a trozos tampoco cuela, y la misma peticion en un proyecto vacio se hace de verdad
  const va = async (h, a) => { for (;;) try { return await T(h, a) } catch (e) { if (!/seguir/.test(e.message)) throw e; a = { seguir: true } } }, trozo = { escenas: ej.slice(0, 2).map(e => plano(e.voz)), musica: false, sonido: false }
  await va('crear_video', trozo); assert.match(JSON.stringify(await T('crear_video', trozo)), /ya se hizo/); await assert.rejects(T('crear_video', { escenas: ej.slice(2, 5).map(e => plano(e.voz)) }), /a trozos y sin guion/)
  { const g = (await T('estado')).pistas.flatMap(p => p.clips).find(c => /^g/.test(c.id)); await assert.rejects(T('editar', { operaciones: [{ op: 'cambiar', id: g.id, mundo: null }] }), /en negro/) }
  await T('proyecto', { accion: 'nuevo', nombre: 'Puente' }); const otra = await va('crear_video', trozo); assert.ok(!/ya se hizo/.test(JSON.stringify(otra))); assert.ok((await T('estado')).duracion > 3); await T('proyecto', { accion: 'nuevo', nombre: 'Puente 2' })
  const m = await T('guion', { escenas: malas.map(voz => ({ voz })) }); assert.match(m.nivel, /NO LLEGA/); assert.ok(m.arregla.length > 3 && m.como)
  const G = { idea, ganchos: ['a', 'b', 'c', 'd', ej[0].voz], escenas: ej }, b = await T('guion', G); assert.match(b.nivel, /falta el repaso/, JSON.stringify(b.arregla)); await assert.rejects(T('crear_video', { escenas: ej.map(e => plano(e.voz)) }), /Falta el repaso/); assert.match((await T('guion', G)).nivel, /^AL NIVEL/); assert.match(b.hilo, /1\. Setenta.+-> /)
  let a = { escenas: ej.slice(0).map(e => plano(e.voz)) }, r = 0; const entero = process.argv.includes('--entero'), t0 = Date.now(); for (;;) try { r = await T('crear_video', a); break } catch (e) { if (!/grabando|seguir/.test(e.message)) throw e; if (!entero) break; a = { seguir: true } }
  if (r) { console.log(`video de ${r.duracion} s en ${Math.round((Date.now() - t0) / 1000)} s`, JSON.stringify(r.falta ?? '')); assert.ok(!/no llega al nivel/.test(JSON.stringify(r))); const p = await T('estado'); assert.ok(p.duracion > 25); fs.writeFileSync(D + '/ver.jpg', Buffer.from((await T('ver', { tiempos: [1, 2.8, 4.6, 6.4, 8.2, 10, 11.8, 13.6] })).imagen, 'base64')) }
  console.log('guion-paso: bien')
} catch (e) { mal = 1; console.log('MAL', e.stack) } app.kill(); setTimeout(() => process.exit(mal), 500)
