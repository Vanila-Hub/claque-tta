// Hablar desde el chat de Clipper con las consolas de IA de este ordenador, con la sesion que ya tienen iniciada.
// Clipper arranca el programa oficial tal cual: no ve, no guarda ni pide contrasenas. Solo se ven las conversaciones de su carpeta.
//   Claude Code: claude -p, una linea JSON por suceso. Los permisos llegan por puente/permiso.mjs.
//   OpenCode: opencode acp (Agent Client Protocol), un proceso que se queda abierto.
//   Codex: codex exec --json, con la cuenta de ChatGPT.
//   Antigravity: agy --print. No dice de que carpeta es cada conversacion, asi que la lista la lleva Clipper.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawn, spawnSync } from 'node:child_process'
import { conNode, programaDe } from './conectar.js'
const W = process.platform === 'win32'
export const CONSOLAS = { 'claude-code': { nombre: 'Claude Code' }, opencode: { nombre: 'OpenCode' }, antigravity: { nombre: 'Antigravity' }, 'gemini-cli': { nombre: 'Gemini CLI' }, codex: { nombre: 'Codex' } }
const AGY = process.env.CLIPPER_PRUEBA && process.env.CLIPPER_AGY // en las pruebas, un programa de Node que hace de Antigravity
/** Los .cmd de Windows necesitan cmd.exe. Nunca se le pasa asi texto de la persona: va por la entrada. */
export const hay = id => { if (AGY && id === 'antigravity') return 'node.exe'; const f = programaDe(id === 'gemini-cli' ? 'gemini' : id); return f && (id !== 'antigravity' || !W || /\.exe$/i.test(f)) ? f : null }
const vivos = new Set()
function arranca(f, args, o) {
  if (AGY && f === 'node.exe') args = [AGY, ...args]
  const env = { ...process.env, ...o.env }; delete env.ELECTRON_RUN_AS_NODE; if (env.CLAUDECODE) for (const k of Object.keys(env)) if (/^CLAUDE(CODE$|_CODE_|_PID|_AGENT)/.test(k)) delete env[k] // si Clipper se abrio desde Claude Code
  const q = x => `"${String(x).replace(/"/g, '')}"`, b = { cwd: o.cwd, env, windowsHide: true, detached: !W, stdio: ['pipe', 'pipe', 'pipe'] }, p = W && !/\.exe$/i.test(f) ? spawn(process.env.ComSpec ?? 'cmd.exe', ['/d', '/s', '/c', `"${[f, ...args].map(q).join(' ')}"`], { ...b, windowsVerbatimArguments: true }) : spawn(f, args, b)
  p.fallo = ''; p.stderr.on('data', d => { p.fallo = (p.fallo + d).slice(-2000) }); p.stdin.on('error', () => {}); vivos.add(p); p.on('error', e => { p.fallo = e.message; vivos.delete(p) }); p.on('close', () => vivos.delete(p)); return p
}
/** Para el programa y lo que haya abierto el. */
const mata = (p, ya) => { if (!vivos.has(p) || !p.pid) return; if (W) (ya ? spawnSync : spawn)('taskkill', ['/PID', String(p.pid), '/T', '/F'], { windowsHide: true, stdio: 'ignore' }); else try { process.kill(-p.pid, 'SIGTERM') } catch {} }
export const cerrarTodas = () => { for (const p of vivos) mata(p, true) }
const lineas = (p, alLlegar) => { let b = ''; p.stdout.setEncoding('utf8'); p.stdout.on('data', d => { b += d; let i; while ((i = b.indexOf('\n')) >= 0) { const l = b.slice(0, i).trim(); b = b.slice(i + 1); if (l[0] === '{') { let j; try { j = JSON.parse(l) } catch { continue } alLlegar(j) } } }) }
const fin = p => new Promise(r => { p.on('close', r); p.on('error', () => r(-1)) })
/** Lo que Clipper anade a un mensaje (clip elegido, duracion…) va marcado para no ensenarlo al recuperar la conversacion. */
const junta = (x, extra) => extra ? `${x}\n\n<clipper>\n${extra}\n</clipper>` : x
const limpio = x => String(x).replace(/\s*<clipper>[\s\S]*?<\/clipper>\s*/g, '').trim(), corto = x => limpio(x).replace(/\s+/g, ' ').slice(0, 70)
const mismo = (a, b) => { const n = x => { try { x = fs.realpathSync.native(x) } catch {} x = path.resolve(x); return W ? x.toLowerCase() : x }; return !!a && n(a) === n(b) }
const suya = n => /^(mcp__)?clipper[_/]+/.test(n), pelado = n => n.replace(/^(mcp__)?clipper[_/]+/, '')
// [herramienta, lo que se ve mientras lo hace, como se pide permiso]
const HACE = [[/^web_?search$/i, 'Buscando en internet', 'buscar en internet'], [/web_?fetch|^fetch$/i, 'Leyendo una página', 'leer una página'], [/^(read|glob|grep|list)$/i, 'Mirando archivos', 'mirar un archivo tuyo'], [/^(write|edit|patch|apply_patch|delete|move)$/i, 'Cambiando archivos', 'cambiar un archivo tuyo'], [/bash|shell|execute|powershell/i, 'Usando la terminal', 'usar la terminal']]
const cual = (n, clase) => HACE.find(([re]) => re.test(n)) ?? HACE.find(([re]) => re.test(clase ?? '')), queHace = (n, clase) => cual(n, clase)?.[1] ?? 'Trabajando'
export const quiere = (n, clase) => cual(n, clase)?.[2] ?? 'usar otra herramienta'
export const detalle = i => String(i?.command ?? i?.file_path ?? i?.filePath ?? i?.path ?? i?.url ?? i?.query ?? i?.pattern ?? (i && Object.keys(i).length ? JSON.stringify(i) : '')).slice(0, 600)
const sinSesion = n => Error(`${n} no tiene la sesión iniciada. Ábrela una vez, entra con tu cuenta y vuelve a probar`)

// ---- Claude Code ----
class ClaudeCode {
  constructor(o) { this.o = o; this.sesion = null }
  modelos() { return { modelos: { '': 'El de siempre', sonnet: 'Sonnet', opus: 'Opus', haiku: 'Haiku' }, modelo: '' } }
  get #dir() { return path.join(process.env.CLAUDE_CONFIG_DIR ?? path.join(process.env.USERPROFILE ?? os.homedir(), '.claude'), 'projects', this.o.cwd.replace(/[^a-zA-Z0-9]/g, '-')) }
  /** Un trozo del archivo, por lineas enteras: las conversaciones largas ocupan muchos MB. */
  #trozo(f, max, final) { const h = fs.openSync(f, 'r'); try { const n = fs.fstatSync(h).size, k = Math.min(n, max), b = Buffer.alloc(k); fs.readSync(h, b, 0, k, final ? n - k : 0); const L = b.toString('utf8').split('\n'); if (final && k < n) L.shift(); return L.flatMap(l => { try { const j = JSON.parse(l); return j && !j.isSidechain && !j.isMeta && !j.isCompactSummary ? [j] : [] } catch { return [] } }) } finally { fs.closeSync(h) } }
  #dice(j) { const c = j.message?.content, t = limpio(typeof c === 'string' ? c : (c ?? []).filter(b => b.type === 'text').map(b => b.text).join('\n')); return j.type === 'user' && t && !/^(<|Caveat:|\[Request interrupted)/.test(t) ? t : '' }
  async lista() {
    let L; try { L = fs.readdirSync(this.#dir) } catch { return [] }
    return L.filter(f => /^[0-9a-f-]{36}\.jsonl$/.test(f)).flatMap(f => { try { const r = path.join(this.#dir, f), a = this.#trozo(r, 262144); if (!mismo(a.find(j => j.cwd)?.cwd, this.o.cwd)) return []; const t = this.#trozo(r, 65536, true).findLast(j => j.aiTitle)?.aiTitle ?? a.map(j => this.#dice(j)).find(Boolean); return t ? [{ id: f.slice(0, -6), titulo: corto(t), fecha: fs.statSync(r).mtimeMs }] : [] } catch { return [] } })
  }
  async carga(id) {
    const f = path.join(this.#dir, id + '.jsonl'), R = []; for (const j of this.#trozo(f, 4e6, true)) { const yo = this.#dice(j); if (yo) R.push({ yo: true, x: yo, h: Date.parse(j.timestamp) }); else if (j.type === 'assistant') for (const b of j.message?.content ?? []) if (b.type === 'text' && b.text.trim()) R.push({ x: b.text, h: Date.parse(j.timestamp) }) }
    this.sesion = id; return R
  }
  async enviar(x, extra, { modelo, signal, emitir }) {
    const { cwd, dir, puente, guia, exe } = this.o, d = path.join(dir, 'consolas'); fs.mkdirSync(d, { recursive: true }); const env = { ELECTRON_RUN_AS_NODE: '1', CLIPPER_DATOS: dir }
    fs.writeFileSync(path.join(d, 'mcp.json'), JSON.stringify({ mcpServers: { clipper: { command: exe, args: [puente], env }, permiso: { command: exe, args: [path.join(path.dirname(puente), 'permiso.mjs')], env } } })); fs.writeFileSync(path.join(d, 'guia.md'), guia())
    // sin terminal ni escritura de archivos: para montar videos no hacen falta. Leer fuera de su carpeta o salir a internet pregunta antes
    const p = arranca(hay('claude-code') ?? '', ['-p', '--output-format', 'stream-json', '--verbose', '--include-partial-messages', '--permission-mode', 'default', '--tools', 'Read,Glob,Grep,WebSearch,WebFetch', '--allowedTools', 'mcp__clipper', '--permission-prompt-tool', 'mcp__permiso__preguntar', '--strict-mcp-config', '--mcp-config', path.join(d, 'mcp.json'), '--setting-sources', 'user', '--append-system-prompt-file', path.join(d, 'guia.md'), ...(modelo ? ['--model', modelo] : []), ...(this.sesion ? ['--resume', this.sesion] : [])], { cwd, env: { MCP_TOOL_TIMEOUT: '3600000' } }), para = () => mata(p)
    signal.addEventListener('abort', para); let r = null; const abiertas = new Set()
    lineas(p, j => {
      if (j.parent_tool_use_id) return; if (j.type === 'system' && j.subtype === 'init') this.sesion = j.session_id
      else if (j.type === 'stream_event') { const e = j.event; if (e.delta?.type === 'text_delta') emitir({ tipo: 'texto', texto: e.delta.text }); else if (e.type === 'content_block_start' && e.content_block.type === 'tool_use') { const b = e.content_block; abiertas.add(b.id); emitir({ tipo: 'hace', id: b.id, nombre: suya(b.name) ? pelado(b.name) : null, titulo: queHace(b.name) }) } }
      else if (j.type === 'user') { for (const b of Array.isArray(j.message?.content) ? j.message.content : []) if (abiertas.delete(b.tool_use_id)) emitir({ tipo: 'hecho', id: b.tool_use_id, error: b.is_error ? 'no' : null }) }
      else if (j.type === 'result') r = j
    })
    p.stdin.end(junta(x, extra)); await fin(p); signal.removeEventListener('abort', para); if (signal.aborted) return
    if (!r || r.is_error) { const m = String(r?.result ?? r?.errors?.[0] ?? p.fallo).trim(); if (/log ?in|authenticat|OAuth|401/i.test(m)) throw sinSesion('Claude Code'); if (/no conversation found/i.test(m)) this.sesion = null; throw Error('Claude Code: ' + (m.slice(0, 400) || 'se ha cerrado sin responder')) }
  }
  nueva() { this.sesion = null }
  cerrar() {}
}

// ---- OpenCode ----
// lo mismo que Claude Code: sin terminal ni cambiar archivos, y sin curiosear carpetas, que a los modelos pequeños los despista
const PUEDE = { '*': 'ask', 'clipper_*': 'allow', execute: 'deny' /* asi ve las herramientas de Clipper directamente, no a traves de codigo */, subagent: 'deny', read: 'deny' /* si la persona dice que no, OpenCode corta la respuesta entera: mejor que no lo intente */, bash: 'deny', edit: 'deny', glob: 'deny', grep: 'deny', list: 'deny', task: 'deny', skill: 'deny', todowrite: 'deny', lsp: 'deny', question: 'deny' }
class OpenCode {
  constructor(o) { this.o = o; this.sesion = null; this.vacia = null; this.p = null }
  async #abre() {
    if (this.p && vivos.has(this.p)) return this.listo; const { cwd, dir, guia } = this.o, d = path.join(dir, 'consolas'), g = path.join(d, 'guia.md'); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(g, guia())
    const conf = JSON.stringify({ instructions: [g], permission: PUEDE }), p = this.p = arranca(hay('opencode') ?? '', ['acp'], { cwd, env: { OPENCODE_CONFIG_CONTENT: conf, CLIPPER_DATOS: dir } }), W8 = this.espera = new Map(); this.n = 0; this.abiertas = new Set(); this.sesion = this.vacia = null
    p.on('close', () => { if (this.p === p) this.p = null; for (const [, x] of W8.values()) x(Error('OpenCode: ' + (p.fallo.trim().slice(-400) || 'se ha cerrado'))) })
    lineas(p, j => { if (!j.method) { const x = W8.get(j.id); W8.delete(j.id); if (x) j.error ? x[1](Error(j.error.data?.details ?? j.error.data?.message ?? j.error.message ?? 'error')) : x[0](j.result) } else if (j.method === 'session/update') this.#suceso(j.params); else if (j.id !== undefined) this.#pregunta(j) })
    return this.listo = this.#pide('initialize', { protocolVersion: 1, clientCapabilities: {}, clientInfo: { name: 'clipper', version: '1' } }, 40000)
  }
  #manda(o) { this.p?.stdin.write(JSON.stringify({ jsonrpc: '2.0', ...o }) + '\n') }
  #pide(method, params, tope) { return new Promise((ok, mal) => { const id = ++this.n, t = tope && setTimeout(() => { this.espera.delete(id); mal(Error('OpenCode no responde')) }, tope), c = f => x => { clearTimeout(t); f(x) }; this.espera.set(id, [c(ok), c(mal)]); this.#manda({ id, method, params }) }) }
  async #pregunta(j) {
    if (j.method !== 'session/request_permission') return this.#manda({ id: j.id, error: { code: -32601, message: 'No' } }); const { toolCall: h, options: L } = j.params, si = !!this.emitir && j.params.sessionId === this.sesion && await this.o.permiso({ titulo: quiere(h.name ?? h.title ?? '', h.kind), detalle: detalle(h.rawInput) || h.title }), o = L.find(x => x.kind === (si ? 'allow_once' : 'reject_once'))
    this.#manda({ id: j.id, result: { outcome: o ? { outcome: 'selected', optionId: o.optionId } : { outcome: 'cancelled' } } })
  }
  #suceso({ sessionId, update: u }) {
    if (this.leyendo) { const R = this.leyendo; if (sessionId !== R.id) return; const yo = u.sessionUpdate === 'user_message_chunk'; if ((yo || u.sessionUpdate === 'agent_message_chunk') && u.content?.text) { const a = R.at(-1); if (a && a.m === u.messageId) a.x += u.content.text; else R.push({ yo, x: u.content.text, m: u.messageId }) } return }
    if (!this.emitir || sessionId !== this.sesion) return
    if (u.sessionUpdate === 'agent_message_chunk' && u.content?.text) this.emitir({ tipo: 'texto', texto: u.content.text })
    else if (u.sessionUpdate === 'tool_call') { const n = u.name ?? u.title ?? ''; this.abiertas.add(u.toolCallId); this.emitir({ tipo: 'hace', id: u.toolCallId, nombre: suya(n) ? pelado(n) : null, titulo: queHace(n, u.kind) }) }
    else if (u.sessionUpdate === 'tool_call_update' && ['completed', 'failed'].includes(u.status) && this.abiertas.delete(u.toolCallId)) this.emitir({ tipo: 'hecho', id: u.toolCallId, error: u.status === 'failed' ? 'no' : null })
  }
  get #mcp() { return [{ name: 'clipper', command: this.o.exe, args: [this.o.puente], env: [{ name: 'ELECTRON_RUN_AS_NODE', value: '1' }, { name: 'CLIPPER_DATOS', value: this.o.dir }] }] }
  /** Los modelos solo los dice al empezar una conversacion: esa se guarda para el primer mensaje. */
  async #empieza() { await this.#abre(); if (!this.vacia) { const s = await this.#pide('session/new', { cwd: this.o.cwd, mcpServers: this.#mcp }, 60000).catch(e => { throw /auth|login/i.test(e.message) ? sinSesion('OpenCode') : e }); this.vacia = s.sessionId; this.conf = s.configOptions } return this.vacia }
  async modelos() { await this.#empieza(); const o = this.conf?.find(o => o.id === 'model'), L = (o?.options ?? []).flatMap(x => x.options ?? [x]); if (!L.length) throw Error('OpenCode no tiene ningún modelo listo. Ábrela y conecta uno'); return { modelos: Object.fromEntries(L.map(x => [x.value, x.name])), modelo: o.currentValue } }
  async lista() { await this.#abre(); const r = await this.#pide('session/list', { cwd: this.o.cwd }, 20000); return r.sessions.filter(s => mismo(s.cwd, this.o.cwd) && s.sessionId !== this.vacia && !/^New session - \d{4}-/.test(s.title ?? '')).map(s => ({ id: s.sessionId, titulo: corto(s.title ?? '') || 'Sin título', fecha: Date.parse(s.updatedAt) })) }
  async carga(id) { await this.#abre(); const R = this.leyendo = Object.assign([], { id }); try { await this.#pide('session/load', { sessionId: id, cwd: this.o.cwd, mcpServers: this.#mcp }, 60000) } finally { this.leyendo = null } this.sesion = id; this.puesto = null; return R.map(({ yo, x }) => ({ yo, x: yo ? limpio(x) : x })).filter(d => d.x.trim()) }
  async enviar(x, extra, { modelo, signal, emitir }) {
    await this.#abre(); if (!this.sesion) { this.sesion = await this.#empieza(); this.vacia = null; this.puesto = null } const id = this.sesion; if (signal.aborted) return
    if (modelo && this.puesto !== modelo) { await this.#pide('session/set_config_option', { sessionId: id, configId: 'model', value: modelo }, 20000); this.puesto = modelo } if (signal.aborted) return
    // si no hace caso a "parar", se cierra el proceso
    let t; const p = this.p, para = () => { this.#manda({ method: 'session/cancel', params: { sessionId: id } }); t = setTimeout(() => mata(p), 6000) }; signal.addEventListener('abort', para); this.emitir = emitir
    try { const r = await this.#pide('session/prompt', { sessionId: id, prompt: [{ type: 'text', text: junta(x, extra) }] }); if (r.stopReason === 'refusal') throw Error('La IA no puede ayudar con eso.'); if (/^max_/.test(r.stopReason)) throw Error('La respuesta se ha cortado por larga. Escribe "sigue".') } catch (e) { if (!signal.aborted) throw /auth|api key|401/i.test(e.message) ? sinSesion('OpenCode') : e } finally { clearTimeout(t); signal.removeEventListener('abort', para); this.emitir = null; this.abiertas.clear() }
  }
  nueva() { this.sesion = null }
  cerrar() { const p = this.p, v = this.vacia; if (!p) return; this.p = null; if (v) { this.p = p; this.#pide('session/delete', { sessionId: v }, 1500).catch(() => {}).finally(() => { if (this.p === p) this.p = null; mata(p) }) } else mata(p) }
}

// ---- Antigravity ----
class Antigravity {
  constructor(o) { this.o = o; this.sesion = null; this.f = path.join(o.dir, 'consolas', 'antigravity.json') }
  #lee() { try { return JSON.parse(fs.readFileSync(this.f, 'utf8')) } catch { return [] } }
  #apunta(id, nuevos) { const L = this.#lee(), ya = L.find(s => s.id === id), s = ya ?? { id, cwd: this.o.cwd, titulo: corto(nuevos[0].x), dicho: [] }; s.fecha = Date.now(); s.dicho = [...s.dicho, ...nuevos].slice(-200); fs.mkdirSync(path.dirname(this.f), { recursive: true }); fs.writeFileSync(this.f, JSON.stringify([s, ...L.filter(x => x !== ya)].slice(0, 100)), { mode: 0o600 }) }
  async modelos() { const p = arranca(hay('antigravity') ?? '', ['models'], { cwd: this.o.cwd }); let s = ''; p.stdout.on('data', d => { s += d }); p.stdin.end(); const t = setTimeout(() => mata(p), 30000), c = await fin(p); clearTimeout(t); const L = s.split('\n').map(l => l.trim().split('\t')).filter(l => l.length > 1); if (c || !L.length) throw sinSesion('Antigravity'); return { modelos: { '': 'El de siempre', ...Object.fromEntries(L.map(([k, n]) => [k.trim(), n.trim()])) }, modelo: '' } }
  async lista() { return this.#lee().filter(s => mismo(s.cwd, this.o.cwd)).map(({ id, titulo, fecha }) => ({ id, titulo, fecha })) }
  async carga(id) { const s = this.#lee().find(s => s.id === id); if (!s) throw Error('Esa conversación ya no está'); this.sesion = id; return s.dicho }
  async enviar(x, extra, { modelo, signal, emitir }) {
    const antes = this.sesion ? '' : this.o.guia() + '\n\n', p = arranca(hay('antigravity') ?? '', ['--print', antes + junta(x, extra), '--output-format', 'stream-json', ...(this.sesion ? ['--conversation', this.sesion] : []), ...(modelo ? ['--model', modelo] : [])], { cwd: this.o.cwd, env: { CLIPPER_DATOS: this.o.dir } }), para = () => mata(p); signal.addEventListener('abort', para)
    let r = null, dice = '', paso = null; const abiertas = new Set(); p.stdin.end()
    lineas(p, j => {
      if (j.event === 'init') this.sesion = j.conversation_id ?? this.sesion; else if (j.event === 'result') r = j.result ?? {}
      else if (j.event === 'step_update') { const s = j.step_update ?? {}; if (s.step_type === 'agent_response' && s.text_delta) { if (dice && paso !== s.step_index) dice += '\n\n'; paso = s.step_index; dice += s.text_delta; emitir({ tipo: 'texto', texto: s.text_delta }) } else if (s.step_type === 'tool') { const n = s.tool_name ?? ''; if (!abiertas.has(s.step_index)) { abiertas.add(s.step_index); emitir({ tipo: 'hace', id: String(s.step_index), nombre: suya(n) ? pelado(n) : null, titulo: queHace(n) }) } if (s.state && s.state !== 'ACTIVE') emitir({ tipo: 'hecho', id: String(s.step_index), error: s.state === 'DONE' ? null : 'no' }) } }
    })
    const c = await fin(p); signal.removeEventListener('abort', para); if (this.sesion) this.#apunta(this.sesion, [{ yo: true, x }, ...(dice ? [{ x: dice }] : [])]); if (signal.aborted) return
    if (c || r?.status !== 'SUCCESS') { if (/sign|log ?in|auth/i.test(p.fallo)) throw sinSesion('Antigravity'); throw Error('Antigravity: ' + (p.fallo.trim().slice(-400) || r?.status || 'se ha cerrado sin responder')) }
  }
  nueva() { this.sesion = null }
  cerrar() {}
}
// ---- Gemini CLI ----
class Gemini {
  constructor(o) { this.o = o; this.sesion = null; this.f = path.join(o.dir, 'consolas', 'gemini.json') }
  lee() { try { return JSON.parse(fs.readFileSync(this.f, 'utf8')) } catch { return [] } }
  apunta(id, nuevos) { const L = this.lee(), ya = L.find(s => s.id === id), s = ya ?? { id, cwd: this.o.cwd, titulo: corto(nuevos[0].x), dicho: [] }; s.fecha = Date.now(); s.dicho = [...s.dicho, ...nuevos].slice(-200); fs.mkdirSync(path.dirname(this.f), { recursive: true }); fs.writeFileSync(this.f, JSON.stringify([s, ...L.filter(x => x !== ya)].slice(0, 100)), { mode: 0o600 }) }
  async modelos() { return { modelos: { '': 'El de siempre', pro: 'Pro', flash: 'Flash', 'flash-lite': 'Flash Lite' }, modelo: '' } }
  async lista() { return this.lee().filter(s => mismo(s.cwd, this.o.cwd)).map(({ id, titulo, fecha }) => ({ id, titulo, fecha })) }
  async carga(id) { const s = this.lee().find(s => s.id === id); if (!s) throw Error('Esa conversación ya no está'); this.sesion = id; return s.dicho }
/** Gemini trabaja en una carpeta propia de Clipper con sus ajustes: las herramientas de Clipper sin preguntar, y ni terminal ni cambiar archivos.
   * Por GEMINI_CLI_SYSTEM_SETTINGS_PATH no: desde la 0.7x los ignora si la carpeta no es del administrador, y se queda sin herramientas y sin limites. */
  #carpeta() { const [command, ...args] = conNode(this.o.puente), d = path.join(this.o.dir, 'consolas', 'gemini'), f = path.join(d, '.gemini', 'settings.json'); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify({ mcpServers: { clipper: { command, args, env: { CLIPPER_DATOS: this.o.dir }, trust: true } }, tools: { exclude: ['run_shell_command', 'write_file', 'replace'] } }), { mode: 0o600 }); return d }
  async enviar(x, extra, { modelo, signal, emitir }) {
    // el texto va por la entrada: el programa es un .cmd y no se le puede pasar como argumento
    const antes = this.sesion ? '' : this.o.guia() + '\n\n', p = arranca(hay('gemini-cli') ?? '', ['--output-format', 'stream-json', '--include-directories', this.o.cwd, ...(this.sesion ? ['--resume', this.sesion] : []), ...(modelo ? ['--model', modelo] : [])], { cwd: this.#carpeta(), env: { GEMINI_CLI_TRUST_WORKSPACE: 'true' } }), para = () => mata(p); signal.addEventListener('abort', para)
    let r = null, dice = ''; p.stdin.end(antes + junta(x, extra))
    lineas(p, j => {
      if (j.type === 'init') this.sesion = j.session_id ?? this.sesion; else if (j.type === 'result') r = j
      else if (j.type === 'message' && j.role === 'assistant' && j.content) { dice += j.content; emitir({ tipo: 'texto', texto: j.content }) }
      else if (j.type === 'tool_use') { const n = String(j.tool_name ?? '').replace(/^(mcp_)?clipper_+/, 'mcp__clipper__'); emitir({ tipo: 'hace', id: j.tool_id, nombre: suya(n) ? pelado(n) : null, titulo: queHace(n) }) } else if (j.type === 'tool_result') emitir({ tipo: 'hecho', id: j.tool_id, error: j.status === 'error' ? 'no' : null })
    })
    const c = await fin(p); signal.removeEventListener('abort', para); if (this.sesion) this.apunta(this.sesion, [{ yo: true, x }, ...(dice ? [{ x: dice }] : [])]); if (signal.aborted) return
    if (c || r?.status !== 'success') { const m = r?.error?.message || p.fallo.trim(); if (/sign|log ?in|auth/i.test(m)) throw sinSesion('Gemini CLI'); throw Error('Gemini CLI: ' + (m.slice(-400) || 'se ha cerrado sin responder')) }
  }
  nueva() { this.sesion = null }
  cerrar() {}
}
// ---- Codex ----
// Las conversaciones las apunta Clipper, como las de Gemini.
class Codex extends Gemini {
  constructor(o) { super(o); this.f = path.join(o.dir, 'consolas', 'codex.json') }
  async #dice(args) { const p = arranca(hay('codex') ?? '', args, { cwd: this.o.cwd }); let s = ''; p.stdout.on('data', d => { s += d }); p.stdin.end(); const t = setTimeout(() => mata(p), 30000), c = await fin(p); clearTimeout(t); return { c, s } }
  async modelos() {
    if ((await this.#dice(['login', 'status'])).c) throw sinSesion('Codex')
    let L = []; try { const j = JSON.parse((await this.#dice(['debug', 'models'])).s); L = (j.models ?? j).filter(m => m.visibility === 'list').map(m => [m.slug, m.display_name ?? m.slug]) } catch {} // las versiones viejas no saben decirlos
    return { modelos: { '': 'El de siempre', ...Object.fromEntries(L) }, modelo: '' }
  }
  async enviar(x, extra, { modelo, web, signal, emitir }) {
    // sin sus ajustes (--ignore-user-config): solo las herramientas de Clipper, sin preguntar, sin terminal y sin cambiar archivos. La cuenta sigue siendo la suya
    // las rutas van entre comillas triples de TOML: valen con espacios y apostrofos, y cmd.exe no las toca
    const c = (k, v) => ['-c', k + '=' + v], q = v => `'''${v}'''`, m = 'mcp_servers.clipper.'
    const args = ['exec', ...(this.sesion ? ['resume'] : []), '--json', '--skip-git-repo-check', '--ignore-user-config', ...c('sandbox_mode', 'read-only'), ...c('web_search', web ? 'live' : 'disabled'), ...['shell_tool', 'multi_agent', 'apps', 'plugins'].flatMap(f => c('features.' + f, 'false')),
      ...c(m + 'command', q(this.o.exe)), ...c(m + 'args', `[${q(this.o.puente)}]`), ...c(m + 'env.ELECTRON_RUN_AS_NODE', q(1)), ...c(m + 'env.CLIPPER_DATOS', q(this.o.dir)), ...c(m + 'default_tools_approval_mode', 'approve'), ...c(m + 'tool_timeout_sec', '3600'),
      ...(modelo ? ['-m', modelo] : []), ...(this.sesion ? [this.sesion] : []), '-']
    const antes = this.sesion ? '' : this.o.guia() + '\n\n', p = arranca(hay('codex') ?? '', args, { cwd: this.o.cwd }), para = () => mata(p); signal.addEventListener('abort', para)
    let bien = false, mal = '', dice = ''; p.stdin.end(antes + junta(x, extra))
    lineas(p, j => {
      const e = j.item
      if (j.type === 'thread.started') this.sesion = j.thread_id
      else if (j.type === 'turn.completed') bien = true
      else if (j.type === 'turn.failed' || j.type === 'error') mal = j.error?.message ?? j.message ?? mal
      else if (e?.type === 'agent_message' && j.type === 'item.completed') { const x = (dice ? '\n\n' : '') + e.text; dice += x; emitir({ tipo: 'texto', texto: x }) }
      else if (e?.type === 'mcp_tool_call' || e?.type === 'web_search') { const n = e.type === 'web_search' ? 'web_search' : e.tool; if (j.type === 'item.started') emitir({ tipo: 'hace', id: e.id, nombre: e.server === 'clipper' ? n : null, titulo: queHace(n) }); else if (j.type === 'item.completed') emitir({ tipo: 'hecho', id: e.id, error: e.status === 'failed' ? 'no' : null }) }
    })
    await fin(p); signal.removeEventListener('abort', para); if (this.sesion) this.apunta(this.sesion, [{ yo: true, x }, ...(dice ? [{ x: dice }] : [])]); if (signal.aborted) return
    if (!bien) { let m = mal || p.fallo.trim(); try { m = JSON.parse(m).error.message } catch {} if (/not logged in|log ?in again|authenticat|401/i.test(m)) throw sinSesion('Codex'); if (/no rollout found|session not found/i.test(m)) this.sesion = null; if (/model is not supported/i.test(m)) m += ' Elige otro modelo o actualiza Codex.'; throw Error('Codex: ' + (m.slice(-400) || 'se ha cerrado sin responder')) }
  }
}
/** o: cwd (carpeta de Clipper), dir (sus datos), exe, puente, guia() y permiso({ titulo, detalle }) -> si o no */
export const consola = (id, o) => new { 'claude-code': ClaudeCode, opencode: OpenCode, antigravity: Antigravity, 'gemini-cli': Gemini, codex: Codex }[id](o)
