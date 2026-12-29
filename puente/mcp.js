// Puente MCP: traduce las herramientas de Claude a llamadas a la app Clipper de este ordenador.
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { GUIA, LISTA } from '../nucleo/herramientas.js'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { spawn } from 'node:child_process'
const DIR = process.env.CLIPPER_DATOS || path.join(process.platform === 'win32' ? process.env.APPDATA ?? path.join(os.homedir(), 'AppData', 'Roaming') : process.platform === 'darwin' ? path.join(os.homedir(), 'Library', 'Application Support') : path.join(os.homedir(), '.config'), 'Clipper')
const leer = f => { try { return JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')) } catch { return null } }
const pedir = (c, n, a) => new Promise((ok, mal) => { const b = JSON.stringify(a ?? {}), q = http.request({ host: '127.0.0.1', port: c.puerto, path: '/' + n, method: 'POST', headers: { Authorization: 'Bearer ' + c.clave, 'X-Cliente': encodeURIComponent(s.server.getClientVersion()?.title ?? s.server.getClientVersion()?.name ?? '').slice(0, 80), 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(b) } }, r => { const o = []; r.on('data', d => o.push(d)); r.on('end', () => { try { const j = JSON.parse(Buffer.concat(o)); j.error ? mal(Error(j.error)) : ok(j.ok) } catch (e) { mal(e) } }) }); q.on('error', mal); q.end(b) })
const caida = e => ['ECONNREFUSED', 'ECONNRESET'].includes(e.code)
const vivo = pid => { try { process.kill(pid, 0); return true } catch { return false } }
async function llamar(n, a) {
  let c = leer('puente.json'); if (c) try { return await pedir(c, n, a) } catch (e) { if (e.code !== 'ECONNREFUSED') throw caida(e) ? Error('La app se cerro a mitad. Mira "estado" antes de repetir') : e }
  const q = leer('arranque.json'); if (!q || !fs.existsSync(q.exe)) throw Error('Clipper no se ha abierto nunca en este ordenador. Pide al usuario que la abra una vez')
  const env = { ...process.env }; delete env.ELECTRON_RUN_AS_NODE; const p = spawn(q.exe, q.args, { detached: true, stdio: 'ignore', env }); p.on('error', () => {}); p.unref()
  // Si Clipper ya estaba abierta, el relanzado la despierta y refresca su enlace al momento; si no,
  // arranca de cero. Y aunque el relanzado no pueda (permisos de Windows), la app viva reescribe su
  // enlace sola cada 30 s: se espera con calma a que aparezca con clave nueva.
  for (let i = 0; i < 180; i++) { await new Promise(r => setTimeout(r, 500)); const d = leer('puente.json'); if (d && d.clave !== c?.clave) try { return await pedir(d, n, a) } catch (e) { if (!caida(e)) throw e } }
  throw Error(vivo(leer('puente.json')?.pid ?? q.pid) ? 'Clipper está abierta pero no responde al puente. Ciérrala del todo y vuelve a abrirla' : 'Clipper no se abre. Pide al usuario que la abra')
}
const s = new McpServer({ name: 'clipper', version: '0.2.0' }, { instructions: GUIA })
const salida = r => { const u = x => [{ type: 'image', data: x.imagen, mimeType: 'image/jpeg' }, { type: 'text', text: x.texto }]; return { content: r?.varias ? r.varias.flatMap(u) : r?.imagen ? u(r) : [{ type: 'text', text: JSON.stringify(r) }] } }
for (const h of LISTA) s.registerTool(h.nombre, { title: h.titulo, description: h.descripcion, inputSchema: h.campos, annotations: { title: h.titulo, readOnlyHint: h.lee, destructiveHint: false, openWorldHint: false } }, async a => { try { return salida(await llamar(h.nombre, a)) } catch (e) { return { isError: true, content: [{ type: 'text', text: e.message }] } } })
await s.connect(new StdioServerTransport())
