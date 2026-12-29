// Puerta local para el puente MCP: solo 127.0.0.1, con clave nueva en cada arranque.
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
export function servir(dir, llamar, arranque, alUso, vigilia = 30000) {
  const clave = crypto.randomBytes(32).toString('hex'), f = path.join(dir, 'puente.json'), S = { ultimo: 0 }
  const srv = http.createServer((q, r) => {
    const fin = (c, o) => { r.writeHead(c, { 'Content-Type': 'application/json' }); r.end(JSON.stringify(o)) }, a = Buffer.from(q.headers.authorization ?? ''), b = Buffer.from('Bearer ' + clave)
    if (q.headers.origin || !/^127\.0\.0\.1:\d+$/.test(q.headers.host ?? '') || a.length !== b.length || !crypto.timingSafeEqual(a, b)) return fin(403, { error: 'No autorizado' }); if (q.method !== 'POST') return fin(405, { error: 'POST' })
    const o = []; let n = 0; q.on('data', d => { n += d.length; if (n > 2e7) q.destroy(); else o.push(d) }); q.on('end', async () => { S.ultimo = Date.now(); let quien = ''; try { quien = decodeURIComponent(q.headers['x-cliente'] ?? '').replace(/[^\p{L}\d ._()-]/gu, '').slice(0, 40) } catch {} S.cliente = quien; alUso(quien); try { fin(200, { ok: await llamar(q.url.slice(1), JSON.parse(Buffer.concat(o).toString() || '{}')) ?? null }) } catch (e) { fin(400, { error: e.message }) } })
  }); srv.requestTimeout = 0; srv.timeout = 0
  // renovar(): reescribe el enlace con los datos vivos. Se usa cuando llega una segunda instancia:
  // sin esto, si el archivo apunta a un proceso muerto, el puente nunca encuentra la app que sí vive.
  const escribe = () => fs.writeFileSync(f, JSON.stringify({ puerto: srv.address().port, clave, pid: process.pid, ...arranque }), { mode: 0o600 })
  // La vigilia reescribe el enlace cada cierto tiempo: aunque el archivo quede obsoleto de una forma
  // que no se esperaba, la app viva lo revive sola y el puente la encuentra.
  return new Promise((ok, mal) => { srv.on('error', mal); srv.listen(0, '127.0.0.1', () => { escribe(); fs.writeFileSync(path.join(dir, 'arranque.json'), JSON.stringify(arranque)); S.renovar = () => { try { escribe() } catch {} }; S.vigila = setInterval(S.renovar, vigilia); S.cerrar = () => { clearInterval(S.vigila); srv.close(); srv.closeAllConnections(); fs.rmSync(f, { force: true }) }; ok(S) }) })
}
