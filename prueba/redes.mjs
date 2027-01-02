// TikTok e Instagram contra servidores de mentira, y la cola que los manda a su hora. Uso: node prueba/redes.mjs
import assert from 'node:assert/strict'
import crypto from 'node:crypto'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { Agenda } from '../nucleo/publicar.js'
import { Instagram, TikTok } from '../nucleo/redes.js'
const T = fs.mkdtempSync(path.join(os.tmpdir(), 'clipper-redes-')), N = 70 * 1024 * 1024 + 7, V = path.join(T, 'v.mp4'), datos = crypto.randomBytes(N); fs.writeFileSync(V, datos)
let B, retos, llega, modo = '', pases = 0, publicado = null, creado
const srv = http.createServer((q, r) => { const u = new URL(q.url, B), b = []; q.on('data', x => b.push(x)); q.on('end', () => {
  const c = Buffer.concat(b), f = () => new URLSearchParams(c.toString()), json = (n, o) => { r.writeHead(n, { 'content-type': 'application/json' }); r.end(JSON.stringify(o)) }
  // TikTok
  if (u.pathname === '/api/oauth/token/') { const x = f(); if (x.get('grant_type') === 'authorization_code') assert.equal(crypto.createHash('sha256').update(x.get('code_verifier')).digest('hex'), retos.code_challenge, 'el reto de TikTok va en hexadecimal'); else assert.equal(x.get('refresh_token'), 'LARGO' + pases, 'no usa el ultimo pase'); pases++; return json(200, { access_token: 'corto' + pases, refresh_token: 'LARGO' + pases, expires_in: 7200, scope: 'video.upload' }) }
  if (u.pathname === '/api/oauth/revoke/') return json(200, {})
  if (u.pathname === '/api/post/publish/inbox/video/init/') { if (modo === 'cinco') return json(403, { error: { code: 'spam_risk_too_many_pending_share' } }); const s = JSON.parse(c).source_info; assert.deepEqual([s.video_size, s.chunk_size, s.total_chunk_count], [N, 10485760, 7]); llega = []; return json(200, { data: { publish_id: 'p1', upload_url: B + '/sube' }, error: { code: 'ok' } }) }
  if (u.pathname === '/sube') { llega.push(c); r.writeHead(206); return r.end() }
  if (u.pathname === '/api/post/publish/status/fetch/') return json(200, { data: { status: 'SEND_TO_USER_INBOX' }, error: { code: 'ok' } })
  // Meta
  if (u.pathname === '/api/oauth/access_token') { assert.equal(u.searchParams.get('grant_type'), 'fb_exchange_token'); return json(200, { access_token: 'LARGO' }) }
  if (u.pathname === '/api/me/accounts') return json(200, { data: [{ name: 'Sin insta', access_token: 'no' }, ...(modo === 'sin' ? [] : [{ name: 'Pagina', access_token: 'PAGINA', instagram_business_account: { id: '999', username: 'micanal' } }])] })
  if (u.pathname === '/api/999/media') { creado = Object.fromEntries(f()); assert.equal(q.headers.authorization, 'Bearer PAGINA'); return json(200, { id: 'c1', uri: B + '/rupload/c1' }) }
  if (u.pathname === '/rupload/c1') { assert.equal(q.headers.authorization, 'OAuth PAGINA'); assert.equal(q.headers.file_size, String(N)); llega = [c]; return json(200, { success: true }) }
  if (u.pathname === '/api/c1') return json(200, modo === 'rechaza' ? { status_code: 'ERROR', status: 'formato' } : { status_code: 'FINISHED' })
  if (u.pathname === '/api/999/media_publish') { publicado = f().get('creation_id'); return json(200, { id: 'm1' }) }
  json(404, {})
}) }); await new Promise(r => srv.listen(0, '127.0.0.1', r)); B = `http://127.0.0.1:${srv.address().port}`
const caja = { dir: T, pausa: 1, cifrar: x => Buffer.from(x).toString('base64'), descifrar: x => Buffer.from(x, 'base64').toString() }
const creaTk = () => new TikTok({ ...caja, casa: { entrar: B + '/entrar', api: B + '/api' }, abrir: async u => { retos = Object.fromEntries(new URL(u).searchParams); assert.equal((await fetch(retos.redirect_uri + '?state=malo&code=robado')).status, 404); await fetch(retos.redirect_uri + `?state=${retos.state}&code=C`) } })
let tk = creaTk(); await assert.rejects(tk.conectar(), /Faltan las claves/); assert.throws(() => tk.ponApp({ id: 'x' }), /dos claves/); tk.ponApp({ id: 'awabcdefgh', clave: 'secretosecreto' }); assert.equal((await tk.conectar()).conectada, true); assert.equal(retos.scope, 'video.upload')
assert.ok(!fs.readFileSync(path.join(T, 'tiktok.json'), 'utf8').match(/LARGO|secreto/), 'guarda sin cifrar'); tk = creaTk(); assert.equal(tk.estado().conectada, true)
const P = []; await tk.subir({ archivo: V, alProgreso: x => P.push(x) }); assert.ok(Buffer.concat(llega).equals(datos), 'llega mal a TikTok'); assert.equal(P.at(-1), 1); assert.equal(pases, 2, 'renueva el pase')
modo = 'cinco'; await assert.rejects(tk.subir({ archivo: V }), /5 borradores/); modo = ''; await tk.salir(); assert.equal(tk.estado().conectada, false)
let ig = new Instagram({ ...caja, casa: { api: B + '/api', subida: B + '/rupload' } }); const claves = { id: '123456789012', clave: 'a'.repeat(32), token: 'E'.repeat(60) }
await assert.rejects(ig.conectar({ ...claves, token: 'corto' }), /tres datos/); modo = 'sin'; await assert.rejects(ig.conectar(claves), /profesional/); modo = ''; assert.equal((await ig.conectar(claves)).canal, '@micanal'); assert.ok(!fs.readFileSync(path.join(T, 'instagram.json'), 'utf8').includes('PAGINA'))
await ig.subir({ archivo: V, texto: 'Hola #uno' }); assert.ok(Buffer.concat(llega).equals(datos), 'llega mal a Instagram'); assert.deepEqual([creado.media_type, creado.upload_type, creado.caption, creado.is_ai_generated, publicado], ['REELS', 'resumable', 'Hola #uno', 'true', 'c1'])
publicado = null; modo = 'rechaza'; await assert.rejects(ig.subir({ archivo: V }), /no ha aceptado/); assert.equal(publicado, null); modo = ''; await ig.salir(); await assert.rejects(ig.subir({ archivo: V }), /Conecta/)
srv.close(); srv.closeAllConnections(); console.log('redes: bien')
// la cola: a su hora, una sola vez, y nunca con mucho retraso
let t = new Date(2027, 1, 1, 9).getTime(); const crea = () => new Agenda({ dir: T, ahora: () => t }); let A = crea(); A.ponTema({ nombre: 'Plantas' }); const d = '2027-02-01'
A.empieza(d, 'x'); A.cambia(d, { estado: 'programado', titulo: 'Uno', cola: ['tiktok', 'instagram'] }); assert.deepEqual(A.porEnviar(), []); t = A.cuando(d).getTime() + 1000; assert.deepEqual(A.porEnviar(), [[d, 'tiktok'], [d, 'instagram']]); assert.deepEqual(A.porEnviar(), [], 'lo manda dos veces'); assert.throws(() => A.quita(d), /subiendo/)
A = crea(); assert.match(A.videos[d].redes.tiktok, /a medias/); assert.deepEqual(A.porEnviar(), [])
A.cambia(d, { estado: 'programado', cola: ['instagram'] }); t += 13 * 36e5; assert.deepEqual(A.porEnviar(), []); assert.match(A.videos[d].redes.instagram, /Clipper cerrado/); assert.equal(A.videos[d].estado, 'listo')
A.cambia(d, { estado: 'programado', cola: ['instagram'] }); A.aMano(d, false); assert.deepEqual([A.videos[d].estado, A.videos[d].cola], ['revisar', []]); fs.rmSync(T, { recursive: true, force: true }); console.log('cola: bien')
