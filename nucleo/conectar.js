// Conecta Clipper con las aplicaciones y consolas de IA de este ordenador, apuntando el puente MCP en su configuracion.
// Solo se toca la configuracion de una aplicacion cuando el usuario pulsa "Conectar", y antes se guarda una copia.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawn } from 'node:child_process'
const W = process.platform === 'win32', casa = () => process.env.USERPROFILE ?? os.homedir(), datos = () => process.env.APPDATA ?? path.join(casa(), 'AppData', 'Roaming')
const enPath = n => { for (const d of (process.env.PATH ?? process.env.Path ?? '').split(path.delimiter).filter(Boolean)) for (const e of W ? ['.exe', '.cmd', '.bat'] : ['']) { const f = path.join(d.replace(/^"|"$/g, ''), n + e); try { if (fs.statSync(f).isFile()) return f } catch {} } return null }
const lee = f => { try { return fs.readFileSync(f, 'utf8') } catch { return '' } }, existe = f => fs.existsSync(f)
/** Claude de la tienda de Windows guarda sus datos en una carpeta propia. */
function carpetaClaude() {
  const P = path.join(process.env.LOCALAPPDATA ?? path.join(casa(), 'AppData', 'Local'), 'Packages'); let L = []; try { L = fs.readdirSync(P).filter(d => /^Claude_/.test(d)).map(d => path.join(P, d, 'LocalCache', 'Roaming', 'Claude')) } catch {}
  return [...L, path.join(datos(), 'Claude'), path.join(casa(), 'Library', 'Application Support', 'Claude')].find(existe) ?? null
}
const LISTA = [
  { id: 'claude-app', nombre: 'Claude (aplicación)', clase: 'app', hay: carpetaClaude, archivo: () => path.join(carpetaClaude(), 'claude_desktop_config.json'), llave: 'mcpServers', luego: 'Cierra Claude del todo (también junto al reloj) y ábrelo otra vez.' },
  { id: 'claude-code', nombre: 'Claude Code', clase: 'cli', orden: 'claude', mira: () => path.join(casa(), '.claude.json'), antes: ['mcp', 'remove', '-s', 'user', 'clipper'], alta: (v, c) => ['mcp', 'add', '-s', 'user', 'clipper', ...v.flatMap(x => ['-e', x]), '--', ...c] },
  { id: 'codex', nombre: 'ChatGPT y Codex', clase: 'cli', orden: 'codex', mira: () => path.join(casa(), '.codex', 'config.toml'), alta: (v, c) => ['mcp', 'add', 'clipper', ...v.flatMap(x => ['--env', x]), '--', ...c], luego: 'La aplicación de ChatGPT usa la misma lista: reiníciala.' },
  { id: 'gemini', nombre: 'Gemini CLI', clase: 'cli', orden: 'gemini', mira: () => path.join(casa(), '.gemini', 'settings.json'), alta: (v, c) => ['mcp', 'add', '-s', 'user', ...v.flatMap(x => ['-e', x]), 'clipper', ...c] },
  { id: 'opencode', nombre: 'OpenCode', clase: 'cli', orden: 'opencode', mira: () => ['opencode.jsonc', 'opencode.json'].map(f => path.join(casa(), '.config', 'opencode', f)).find(existe) ?? '', alta: (v, c) => ['mcp', 'add', 'clipper', '--global', ...v.flatMap(x => ['--env', x]), '--', ...c] },
  { id: 'copilot', nombre: 'GitHub Copilot CLI', clase: 'cli', orden: 'copilot', archivo: () => path.join(process.env.COPILOT_HOME ?? path.join(casa(), '.copilot'), 'mcp-config.json'), llave: 'mcpServers', extra: { type: 'stdio', tools: ['*'] } },
  { id: 'vscode', nombre: 'VS Code', clase: 'app', hay: () => existe(path.join(datos(), 'Code', 'User')), archivo: () => path.join(datos(), 'Code', 'User', 'mcp.json'), llave: 'servers', extra: { type: 'stdio' }, luego: 'En el chat de VS Code, elige el modo agente.' },
  { id: 'cursor', nombre: 'Cursor', clase: 'app', hay: () => existe(path.join(casa(), '.cursor')), archivo: () => path.join(casa(), '.cursor', 'mcp.json'), llave: 'mcpServers', luego: 'Reinicia Cursor.' },
  { id: 'lmstudio', nombre: 'LM Studio', clase: 'app', hay: () => existe(path.join(casa(), '.lmstudio')), archivo: () => path.join(casa(), '.lmstudio', 'mcp.json'), llave: 'mcpServers', luego: 'Activa "clipper" en la lista de herramientas del chat.' }
]
const de = id => LISTA.find(a => a.id === id) ?? (() => { throw Error('Aplicación desconocida') })()
const instalada = a => a.orden ? !!enPath(a.orden) : !!a.hay()
export const apps = () => LISTA.filter(instalada).map(a => ({ id: a.id, nombre: a.nombre, clase: a.clase, conectada: /["[.]clipper["\]]/.test(lee(a.archivo ? a.archivo() : a.mira())) }))
/** Lo que hay que escribir a mano en una aplicacion que no este en la lista. */
export const manual = ({ exe, puente }) => JSON.stringify({ mcpServers: { clipper: { command: exe, args: [puente], env: { ELECTRON_RUN_AS_NODE: '1' } } } }, null, 2)
/** Los .cmd de Windows necesitan cmd.exe; las comillas se ponen aqui a mano. */
function ejecuta(f, args) {
  return new Promise((ok, mal) => {
    const q = x => `"${String(x).replace(/"/g, '')}"`, p = W ? spawn(process.env.ComSpec ?? 'cmd.exe', ['/d', '/s', '/c', `"${[f, ...args].map(q).join(' ')}"`], { windowsHide: true, windowsVerbatimArguments: true, cwd: casa() }) : spawn(f, args, { cwd: casa() })
    let s = ''; const t = setTimeout(() => p.kill(), 60000); p.stdin.end(); p.stdout.on('data', d => { s += d }); p.stderr.on('data', d => { s += d }); p.on('error', e => { clearTimeout(t); mal(e) }); p.on('close', c => { clearTimeout(t); c === 0 ? ok(s) : mal(Error(s.replace(/\x1b\[[\d;]*m/g, '').trim().split('\n').slice(-3).join(' ').slice(0, 300) || 'No ha respondido')) })
  })
}
export async function conectar(id, { exe, puente }) {
  const a = de(id); if (!instalada(a)) throw Error(`${a.nombre} no está en este ordenador`)
  if (a.alta) {
    const f = enPath(a.orden); if (a.antes) await ejecuta(f, a.antes).catch(() => {}); await ejecuta(f, a.alta(['ELECTRON_RUN_AS_NODE=1'], [exe, puente])).catch(e => { if (!/already exists/i.test(e.message)) throw Error(`${a.nombre}: ${e.message}`) })
  } else {
    const f = a.archivo(), t = lee(f); let j = {}; if (t.trim()) try { j = JSON.parse(t) } catch { throw Error(`No entiendo la configuración de ${a.nombre} y no la he tocado. Usa "Otra aplicación"`) }
    if (t) fs.writeFileSync(f + '.antes-de-clipper', t); j[a.llave] = { ...j[a.llave], clipper: { ...a.extra, command: exe, args: [puente], env: { ELECTRON_RUN_AS_NODE: '1' } } }
    fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f + '.tmp', JSON.stringify(j, null, 2)); fs.renameSync(f + '.tmp', f)
  }
  return { nombre: a.nombre, clase: a.clase, luego: a.luego ?? null }
}
/** Abre la consola de esa IA en una ventana nueva. */
export function abrir(id, carpeta) {
  const a = de(id), f = a.orden && enPath(a.orden); if (!f) throw Error('Ábrela tú desde el menú Inicio'); fs.mkdirSync(carpeta, { recursive: true })
  if (!W) throw Error(`Abre una terminal y escribe: ${a.orden}`); const env = { ...process.env }; delete env.ELECTRON_RUN_AS_NODE
  spawn(process.env.ComSpec ?? 'cmd.exe', ['/d', '/s', '/c', `"start "Clipper" /d "${carpeta}" cmd /k "${f}""`], { windowsVerbatimArguments: true, windowsHide: true, detached: true, stdio: 'ignore', env }).unref(); return true
}
