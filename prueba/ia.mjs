// El chat con las tres formas de hablar y la conexion con otras aplicaciones, contra servidores y carpetas de mentira. Uso: node prueba/ia.mjs
import assert from 'node:assert/strict'
import http from 'node:http'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
const T = fs.mkdtempSync(path.join(os.tmpdir(), 'clipper-ia-')), defs = JSON.parse(fs.readFileSync('nucleo/herramientas.json', 'utf8')), visto = []
let rechazaFotos = false, turno = 0
const srv = http.createServer((q, r) => { const b = []; q.on('data', d => b.push(d)); q.on('end', () => {
  const j = b.length ? JSON.parse(Buffer.concat(b)) : null, sse = L => { r.writeHead(200, { 'content-type': 'text/event-stream' }); const s = L.map(x => `data: ${JSON.stringify(x)}\n\n`).join('') + 'data: [DONE]\n\n'; for (let i = 0; i < s.length; i += 37) r.write(s.slice(i, i + 37)); r.end() }
  if (q.headers.authorization !== 'Bearer buena') { r.writeHead(401); return r.end('{"error":{"message":"no"}}') }
  if (q.url.endsWith('/models')) return r.end(JSON.stringify({ data: [{ id: 'models/uno', created: 2 }, { id: 'text-embedding-9', created: 3 }, { id: 'dos', created: 1 }] }))
  visto.push(j)
  if (q.url.endsWith('/chat/completions')) {
    if (rechazaFotos && JSON.stringify(j).includes('image_url')) { r.writeHead(400); return r.end('{"error":{"message":"this model does not support image input"}}') }
    if (turno++ % 3 === 0) return sse([{ choices: [{ delta: { content: 'Voy ' } }] }, { choices: [{ delta: { content: 'ya. ñ' } }] }, { choices: [{ delta: { tool_calls: [{ index: 0, id: 'c1', type: 'function', extra_content: { google: { thought_signature: 'FIRMA' } }, function: { name: 'editar', arguments: '{"operaciones":' } }] } }] }, { choices: [{ delta: { tool_calls: [{ index: 0, function: { arguments: '[{"op":"poner"}]}' } }] } }] }, { choices: [{ delta: { tool_calls: [{ index: 1, id: 'c2', type: 'function', function: { name: 'ver', arguments: '' } }] }, finish_reason: 'tool_calls' }] }])
    return sse([{ choices: [{ delta: { content: 'Listo' }, finish_reason: 'stop' }] }])
  }
  if (turno++ % 3 === 0) { const out = [{ type: 'reasoning', id: 'r1', encrypted_content: 'XX', summary: [] }, { type: 'message', role: 'assistant', content: [{ type: 'output_text', text: 'Miro' }] }, { type: 'function_call', call_id: 'k1', name: 'ver', arguments: '{"tiempos":[1]}' }]; return sse([{ type: 'response.output_text.delta', delta: 'Miro' }, { type: 'response.completed', response: { status: 'completed', output: out } }]) }
  sse([{ type: 'response.output_text.delta', delta: 'Hecho' }, { type: 'response.completed', response: { status: 'completed', output: [{ type: 'message', role: 'assistant', content: [{ type: 'output_text', text: 'Hecho' }] }] } }])
}) }); await new Promise(r => srv.listen(0, '127.0.0.1', r)); const URL_ = `http://127.0.0.1:${srv.address().port}/v1`
const { IAS, limpiaUrl } = await import('../nucleo/ias.js'), { Charla } = await import('../nucleo/charla.js'); IAS.openai.url = URL_
let em = []; const llamadas = [], crea = () => new Charla({ dir: T, cifrar: x => Buffer.from(x).toString('base64'), descifrar: x => Buffer.from(x, 'base64').toString(), llamar: async (n, a) => { llamadas.push([n, a]); if (n === 'editar') throw Error('fallo a posta'); return { imagen: 'AAAA', texto: 'foto' } }, emitir: x => em.push(x), defs }), dicho = () => em.filter(x => x.tipo === 'texto').map(x => x.texto).join('')
fs.writeFileSync(path.join(T, 'claude.json'), JSON.stringify({ modelo: 'claude-opus-5-6', clave: Buffer.from('vieja').toString('base64') })); let c = crea(); assert.equal(c.estado().lista, true); assert.equal(c.estado().modelo, 'claude-opus-5-6') // hereda lo de la 0.2
await assert.rejects(c.conectar({ ia: 'otra', clave: 'mala', url: URL_ }), /no es válida/); await assert.rejects(c.conectar({ ia: 'otra', url: 'http://malo.com/v1' }), /https/); await assert.rejects(c.conectar({ ia: 'openai' }), /clave/); assert.equal(limpiaUrl(URL_ + '/chat/completions/'), URL_)
let e = await c.conectar({ ia: 'otra', clave: 'buena', url: URL_ + '/' }); assert.deepEqual(Object.keys(e.modelos), ['uno', 'dos']); await c.enviar('hola'); assert.equal(dicho(), 'Voy ya. ñListo'); assert.deepEqual(llamadas.map(x => x[0]), ['editar', 'ver']); assert.deepEqual(llamadas[0][1], { operaciones: [{ op: 'poner' }] })
let m = visto.at(-1).messages; assert.equal(m[2].tool_calls[0].extra_content.google.thought_signature, 'FIRMA'); assert.match(m[3].content, /^ERROR: fallo/); assert.equal(m[4].tool_call_id, 'c2'); assert.equal(m[5].content.at(-1).type, 'image_url'); assert.equal(em.filter(x => x.tipo === 'error').length, 0)
rechazaFotos = true; turno = 0; em = []; await c.enviar('otra vez'); assert.equal(em.filter(x => x.tipo === 'error').length, 0); assert.ok(!JSON.stringify(visto.at(-1)).includes('image_url')) // modelo sin vista
turno = 0; em = []; await c.conectar({ ia: 'openai', clave: 'buena' }); await c.enviar('mira'); assert.equal(dicho(), 'MiroHecho'); const i = visto.at(-1).input; assert.deepEqual(i.map(x => x.type ?? x.role), ['user', 'reasoning', 'message', 'function_call', 'function_call_output']); assert.equal(i[4].output[0].type, 'input_image'); assert.equal(visto.at(-1).store, false)
const g = fs.readFileSync(path.join(T, 'ia.json'), 'utf8'); assert.ok(!g.includes('"buena"')); c = crea(); assert.equal(c.estado().ia, 'openai'); assert.equal(c.usar('otra').ia, 'otra'); assert.equal(c.olvidar('otra').lista, true); srv.close(); srv.closeAllConnections()
// ---- otras aplicaciones, en una carpeta de usuario inventada con espacios ----
const H = path.join(T, 'Casa de Prueba'), B = path.join(H, 'bin'), AP = path.join(H, 'Roaming'); for (const d of [B, path.join(AP, 'Code', 'User'), path.join(AP, 'Claude'), path.join(H, '.cursor')]) fs.mkdirSync(d, { recursive: true }); Object.assign(process.env, { USERPROFILE: H, APPDATA: AP, LOCALAPPDATA: path.join(H, 'Local') }); delete process.env.COPILOT_HOME
const W = process.platform === 'win32', ps = process.env.PATH; for (const k of Object.keys(process.env)) if (/^path$/i.test(k)) delete process.env[k]; process.env.PATH = B
fs.writeFileSync(path.join(B, 'args.cjs'), `require('fs').appendFileSync(${JSON.stringify(path.join(H, 'args.txt'))}, JSON.stringify(process.argv.slice(2)) + '\\n')`); if (W) for (const n of ['claude', 'codex', 'gemini', 'opencode', 'copilot']) fs.writeFileSync(path.join(B, n + '.cmd'), `@"${process.execPath}" "%~dp0args.cjs" ${n} %*\r\n`)
fs.writeFileSync(path.join(AP, 'Code', 'User', 'mcp.json'), '{"servers":{"mio":{"command":"x"}}}'); fs.writeFileSync(path.join(H, '.cursor', 'mcp.json'), '{ // con comentario\n}')
const cx = await import('../nucleo/conectar.js'), en = { exe: 'C:\\Mis Apps\\Clipper.exe', puente: 'C:\\Mis Apps\\resources\\clipper.mjs' }; assert.ok(cx.apps().every(a => !a.conectada)); if (W) {
  for (const a of ['claude-code', 'codex', 'gemini', 'opencode']) await cx.conectar(a, en); const L = fs.readFileSync(path.join(H, 'args.txt'), 'utf8').trim().split('\n').map(JSON.parse); assert.equal(L.length, 5)
  assert.deepEqual(L[1], ['claude', 'mcp', 'add', '-s', 'user', 'clipper', '-e', 'ELECTRON_RUN_AS_NODE=1', '--', en.exe, en.puente]); for (const l of L.slice(1)) assert.deepEqual(l.slice(-2), [en.exe, en.puente])
  await cx.conectar('copilot', en) }
await cx.conectar('vscode', en); const v = JSON.parse(fs.readFileSync(path.join(AP, 'Code', 'User', 'mcp.json'))); assert.equal(v.servers.mio.command, 'x'); assert.equal(v.servers.clipper.args[0], en.puente); await cx.conectar('claude-app', en); await assert.rejects(cx.conectar('cursor', en), /no la he tocado/); assert.match(fs.readFileSync(path.join(H, '.cursor', 'mcp.json'), 'utf8'), /comentario/)
assert.deepEqual(cx.apps().filter(a => a.conectada).map(a => a.id).sort(), W ? ['claude-app', 'copilot', 'vscode'] : ['claude-app', 'vscode']); process.env.PATH = ps; fs.rmSync(T, { recursive: true, force: true }); console.log('ia y conexion: bien')
