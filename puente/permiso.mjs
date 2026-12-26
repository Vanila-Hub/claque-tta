// Servidor MCP minimo con una sola herramienta: Claude Code la llama cuando necesita permiso y la pregunta sale en el chat de Clipper.
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
const manda = o => process.stdout.write(JSON.stringify({ jsonrpc: '2.0', ...o }) + '\n'), no = m => ({ behavior: 'deny', message: m })
const pedir = a => new Promise(ok => {
  let c; try { c = JSON.parse(fs.readFileSync(path.join(process.env.CLIPPER_DATOS, 'puente.json'), 'utf8')) } catch { return ok(false) }
  const b = JSON.stringify(a), q = http.request({ host: '127.0.0.1', port: c.puerto, path: '/_permiso', method: 'POST', headers: { Authorization: 'Bearer ' + c.clave, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(b) } }, r => { let s = ''; r.on('data', d => { s += d }); r.on('end', () => { try { ok(JSON.parse(s).ok === true) } catch { ok(false) } }) }); q.on('error', () => ok(false)); q.end(b)
})
async function atiende(j) {
  if (j.id === undefined) return
  if (j.method === 'initialize') return manda({ id: j.id, result: { protocolVersion: j.params?.protocolVersion ?? '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'permiso', version: '1' } } })
  if (j.method === 'tools/list') return manda({ id: j.id, result: { tools: [{ name: 'preguntar', description: 'Pregunta a la persona si permite una accion', inputSchema: { type: 'object', properties: { tool_name: { type: 'string' }, input: { type: 'object' }, tool_use_id: { type: 'string' } }, required: ['tool_name', 'input'] } }] } })
  if (j.method === 'tools/call') {
    const a = j.params?.arguments ?? {}, t = j.params?._meta?.progressToken; let n = 0; const late = t !== undefined && setInterval(() => manda({ method: 'notifications/progress', params: { progressToken: t, progress: ++n } }), 20000) // sin senales de vida, Claude Code se cansa de esperar
    const si = await pedir({ nombre: a.tool_name, entrada: a.input }); clearInterval(late); return manda({ id: j.id, result: { content: [{ type: 'text', text: JSON.stringify(si ? { behavior: 'allow', updatedInput: a.input ?? {} } : no('La persona no lo ha permitido. No lo repitas: sigue sin ello o pregunta.')) }] } })
  }
  manda(j.method === 'ping' ? { id: j.id, result: {} } : { id: j.id, error: { code: -32601, message: 'No existe' } })
}
let b = ''; process.stdin.setEncoding('utf8'); process.stdin.on('data', d => { b += d; let i; while ((i = b.indexOf('\n')) >= 0) { const l = b.slice(0, i); b = b.slice(i + 1); if (l.trim()) try { atiende(JSON.parse(l)) } catch {} } }); process.stdin.on('end', () => process.exit())
