// Conecta Clipper con las aplicaciones y consolas de IA de este ordenador, apuntando el puente MCP en su configuracion.
// Solo se toca la configuracion de una aplicacion cuando el usuario pulsa "Conectar", y antes se guarda una copia.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawn } from 'node:child_process'
const W = process.platform === 'win32', casa = () => process.env.USERPROFILE ?? os.homedir(), datos = () => process.env.APPDATA ?? path.join(casa(), 'AppData', 'Roaming')
const local = () => process.env.LOCALAPPDATA ?? path.join(casa(), 'AppData', 'Local')
const enPath = n => { for (const d of (process.env.PATH ?? process.env.Path ?? '').split(path.delimiter).filter(Boolean)) for (const e of W ? ['.exe', '.cmd', '.bat'] : ['']) { const f = path.join(d.replace(/^"|"$/g, ''), n + e); try { if (fs.statSync(f).isFile()) return f } catch {} } return null }
/** Donde deja npm lo que instala. Recien puesto Node, Clipper aun no lo tiene en su PATH. */
const deNpm = n => { const f = path.join(casa(), 'AppData', 'Roaming', 'npm', n + '.cmd'); return W && fs.existsSync(f) ? f : null }
const lee = f => { try { return fs.readFileSync(f, 'utf8') } catch { return '' } }, existe = f => fs.existsSync(f)
/** Claude ha guardado sus datos en tres sitios segun la version. Al mudarse deja una marca ".user-data-left" en la carpeta vieja, que ya no lee. */
function carpetaClaude() {
  const hijas = (d, re) => { try { return fs.readdirSync(d).filter(x => re.test(x)).map(x => path.join(d, x)) } catch { return [] } }, dejada = d => hijas(d, /^\.user-data-left/).length > 0
  const nuevas = hijas(path.join(local(), 'Claude-Data'), /^claude_/i), viejas = [...hijas(path.join(local(), 'Packages'), /^Claude_/).map(d => path.join(d, 'LocalCache', 'Roaming', 'Claude')), path.join(datos(), 'Claude'), path.join(casa(), 'Library', 'Application Support', 'Claude')].filter(existe)
  return [...nuevas, ...viejas.filter(d => !dejada(d)), ...viejas][0] ?? null
}
/** La extension de ChatGPT para VS Code (y parientes) trae su propio Codex, que usa la misma configuracion. La mas nueva. */
function codexDeExtension() {
  const L = []; for (const e of ['.vscode', '.vscode-insiders', '.cursor', '.windsurf']) { const d = path.join(casa(), e, 'extensions'); try { for (const x of fs.readdirSync(d)) if (/^openai\.chatgpt-/.test(x)) for (const b of fs.readdirSync(path.join(d, x, 'bin'))) { const f = path.join(d, x, 'bin', b, W ? 'codex.exe' : 'codex'); if (existe(f)) L.push([fs.statSync(f).mtimeMs, f]) } } catch {} }
  return L.sort((a, b) => b[0] - a[0])[0]?.[1] ?? null
}
/** Antigravity y Kiro tienen consola y ventana; las dos leen el mismo archivo. */
const ventana = n => { const f = path.join(local(), 'Programs', n, n[0].toUpperCase() + n.slice(1) + '.exe'); return existe(f) ? f : null }
const LISTA = [
  { id: 'claude-app', nombre: 'Claude (aplicación)', clase: 'app', hay: carpetaClaude, archivo: () => path.join(carpetaClaude(), 'claude_desktop_config.json'), llave: 'mcpServers', luego: 'Cierra Claude del todo (también junto al reloj) y ábrelo otra vez.' },
  { id: 'claude-code', nombre: 'Claude Code', clase: 'cli', orden: 'claude', mira: () => path.join(casa(), '.claude.json'), antes: ['mcp', 'remove', '-s', 'user', 'clipper'], alta: (v, c) => ['mcp', 'add', '-s', 'user', 'clipper', ...v.flatMap(x => ['-e', x]), '--', ...c] },
  { id: 'codex', nombre: 'ChatGPT y Codex', clase: 'cli', orden: 'codex', otra: codexDeExtension, mira: () => path.join(casa(), '.codex', 'config.toml'), alta: (v, c) => ['mcp', 'add', 'clipper', ...v.flatMap(x => ['--env', x]), '--', ...c], luego: 'La aplicación de ChatGPT y su extensión de VS Code usan la misma lista: reinícialas.' },
  { id: 'gemini', nombre: 'Gemini CLI', clase: 'cli', orden: 'gemini', mira: () => path.join(casa(), '.gemini', 'settings.json'), antes: ['mcp', 'remove', '-s', 'user', 'clipper'], conNode: true, alta: (v, c) => ['mcp', 'add', '-s', 'user', ...v.flatMap(x => ['-e', x]), 'clipper', ...c] },
  { id: 'opencode', nombre: 'OpenCode', clase: 'cli', orden: 'opencode', mira: () => ['opencode.jsonc', 'opencode.json'].map(f => path.join(casa(), '.config', 'opencode', f)).find(existe) ?? '', alta: (v, c) => ['mcp', 'add', 'clipper', '--global', ...v.flatMap(x => ['--env', x]), '--', ...c], despues: ['reload'], luego: 'Si usas un agente tuyo con permisos cerrados, permite en él las herramientas clipper_*.' },
  { id: 'copilot', nombre: 'GitHub Copilot CLI', clase: 'cli', orden: 'copilot', archivo: () => path.join(process.env.COPILOT_HOME ?? path.join(casa(), '.copilot'), 'mcp-config.json'), llave: 'mcpServers', extra: { type: 'stdio', tools: ['*'] } },
  { id: 'vscode', nombre: 'VS Code', clase: 'app', hay: () => existe(path.join(datos(), 'Code', 'User')), archivo: () => path.join(datos(), 'Code', 'User', 'mcp.json'), llave: 'servers', extra: { type: 'stdio' }, luego: 'En el chat de VS Code, elige el modo agente.' },
  { id: 'cursor', nombre: 'Cursor', clase: 'app', hay: () => existe(path.join(casa(), '.cursor')), archivo: () => path.join(casa(), '.cursor', 'mcp.json'), llave: 'mcpServers', luego: 'Reinicia Cursor.' },
  { id: 'lmstudio', nombre: 'LM Studio', clase: 'app', hay: () => existe(path.join(casa(), '.lmstudio')), archivo: () => path.join(casa(), '.lmstudio', 'mcp.json'), llave: 'mcpServers', luego: 'Activa "clipper" en la lista de herramientas del chat.' },
  { id: 'warp', nombre: 'Warp', clase: 'app', hay: () => existe(path.join(casa(), '.warp')) || existe(path.join(local(), 'Programs', 'Warp')), archivo: () => path.join(casa(), '.warp', '.mcp.json'), llave: 'mcpServers', luego: 'Reinicia Warp y activa "clipper" en Settings > Agents > MCP servers.' },
  { id: 'antigravity', nombre: 'Google Antigravity', clase: 'cli', orden: 'agy', app: 'antigravity', luego: 'Si lo tienes abierto, reinícialo.', archivo: () => path.join(casa(), '.gemini', 'config', 'mcp_config.json'), llave: 'mcpServers' },
  { id: 'qwen', nombre: 'Qwen Code', clase: 'cli', orden: 'qwen', archivo: () => path.join(casa(), '.qwen', 'settings.json'), llave: 'mcpServers' },
  { id: 'kimi', nombre: 'Kimi CLI', clase: 'cli', orden: 'kimi', archivo: () => path.join(casa(), '.kimi', 'mcp.json'), llave: 'mcpServers' },
  { id: 'droid', nombre: 'Factory Droid', clase: 'cli', orden: 'droid', archivo: () => path.join(casa(), '.factory', 'mcp.json'), llave: 'mcpServers', extra: { type: 'stdio' } },
  { id: 'kiro', nombre: 'Kiro', clase: 'cli', orden: 'kiro-cli', app: 'kiro', luego: 'Si lo tienes abierto, reinícialo.', archivo: () => path.join(casa(), '.kiro', 'settings', 'mcp.json'), llave: 'mcpServers' },
  { id: 'devin', nombre: 'Devin y Windsurf', clase: 'cli', orden: 'devin', archivo: () => path.join(W ? datos() : path.join(casa(), '.config'), 'devin', 'mcp_config.json'), llave: 'mcpServers' },
  { id: 'cline', nombre: 'Cline', clase: 'cli', orden: 'cline', archivo: () => path.join(process.env.CLINE_MCP_SETTINGS_PATH ?? path.join(casa(), '.cline', 'data', 'settings', 'cline_mcp_settings.json')), llave: 'mcpServers' }
]
/** Donde lee cada una las guias (skills). Casi todas miran en ~/.agents/skills. */
const guias = a => a.id === 'claude-code' ? ['.claude'] : a.id === 'cline' ? ['.cline'] : a.id === 'vscode' ? ['.copilot'] : ['claude-app', 'lmstudio', 'warp', 'cursor'].includes(a.id) ? [] : ['.agents']
const de = id => LISTA.find(a => a.id === id) ?? (() => { throw Error('Aplicación desconocida') })()
// winget y npm dejan sus programas en carpetas que un Clipper ya abierto aun no tiene en el PATH
const deWinget = n => { const f = path.join(local(), 'Microsoft', 'WinGet', 'Links', n + '.exe'); return W && fs.existsSync(f) ? f : null }
const programa = a => enPath(a.orden) ?? a.otra?.() ?? deWinget(a.orden) ?? deNpm(a.orden)
/** Gemini CLI no deja arrancar el puente con ELECTRON_RUN_AS_NODE (la bloquea por seguridad). El ya funciona con Node, asi que el puente va con ese mismo Node. */
export const conNode = puente => [enPath('node') ?? (() => { throw Error('Gemini CLI necesita Node.js y no lo encuentro. Instálalo desde nodejs.org, reinicia Clipper y vuelve a probar') })(), puente]
/** El programa de consola de esa IA, si esta en este ordenador. */
export const programaDe = id => programa(de(id))
const clase = a => a.app && !programa(a) ? 'app' : a.clase
const instalada = a => a.orden ? !!programa(a) || !!(a.app && ventana(a.app)) : !!a.hay()
export const apps = () => LISTA.filter(instalada).map(a => ({ id: a.id, nombre: a.nombre, clase: clase(a), conectada: /["[.]clipper["\]]/.test(lee(a.archivo ? a.archivo() : a.mira())) }))
/** Lo que hay que escribir a mano en una aplicacion que no este en la lista. */
export const manual = ({ exe, puente }) => JSON.stringify({ mcpServers: { clipper: { command: exe, args: [puente], env: { ELECTRON_RUN_AS_NODE: '1' } } } }, null, 2)
/** Los .cmd de Windows necesitan cmd.exe; las comillas se ponen aqui a mano. */
function ejecuta(f, args) {
  return new Promise((ok, mal) => {
    const q = x => `"${String(x).replace(/"/g, '')}"`, p = W ? spawn(process.env.ComSpec ?? 'cmd.exe', ['/d', '/s', '/c', `"${[f, ...args].map(q).join(' ')}"`], { windowsHide: true, windowsVerbatimArguments: true, cwd: casa() }) : spawn(f, args, { cwd: casa() })
    let s = ''; const t = setTimeout(() => p.kill(), 60000); p.stdin.end(); p.stdout.on('data', d => { s += d }); p.stderr.on('data', d => { s += d }); p.on('error', e => { clearTimeout(t); mal(e) }); p.on('close', c => { clearTimeout(t); c === 0 ? ok(s) : mal(Error(s.replace(/\x1b\[[\d;]*m/g, '').trim().split('\n').slice(-3).join(' ').slice(0, 300) || 'No ha respondido')) })
  })
}
export async function conectar(id, { exe, puente, guia }) {
  const a = de(id); if (!instalada(a)) throw Error(`${a.nombre} no está en este ordenador`)
  if (a.alta) {
    const f = programa(a); if (a.antes) await ejecuta(f, a.antes).catch(() => {}); await ejecuta(f, a.conNode ? a.alta([], conNode(puente)) : a.alta(['ELECTRON_RUN_AS_NODE=1'], [exe, puente])).catch(e => { if (!/already exists/i.test(e.message)) throw Error(`${a.nombre}: ${e.message}`) })
    if (a.despues) await ejecuta(f, a.despues).catch(() => {}) // OpenCode tiene un servicio de fondo que no relee su configuracion solo
  } else {
    const f = a.archivo(), t = lee(f); let j = {}; if (t.trim()) try { j = JSON.parse(t) } catch { throw Error(`No entiendo la configuración de ${a.nombre} y no la he tocado. Usa "Otra aplicación"`) }
    if (t) fs.writeFileSync(f + '.antes-de-clipper', t); j[a.llave] = { ...j[a.llave], clipper: { ...a.extra, command: exe, args: [puente], env: { ELECTRON_RUN_AS_NODE: '1' } } }
    fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f + '.tmp', JSON.stringify(j, null, 2)); fs.renameSync(f + '.tmp', f)
  }
  if (guia) for (const d of guias(a)) try { const f = path.join(casa(), d, 'skills', 'clipper', 'SKILL.md'); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, fs.readFileSync(guia, 'utf8')) } catch {} // sin ella tambien funciona
  return { nombre: a.nombre, clase: clase(a), luego: a.luego ?? null }
}
/** Las consolas con las que se puede hablar dentro de Clipper, esten o no. ia: como se llama en el chat. winget lo trae Windows; las de npm necesitan Node. */
const INSTALABLES = [
  { id: 'claude-code', ia: 'claude-code', winget: 'Anthropic.ClaudeCode' },
  { id: 'codex', ia: 'codex', winget: 'OpenAI.Codex' },
  { id: 'opencode', ia: 'opencode', npm: 'opencode-ai' },
  { id: 'antigravity', ia: 'antigravity', winget: 'Google.AntigravityCLI' },
  { id: 'gemini', ia: 'gemini-cli', npm: '@google/gemini-cli' }
]
export const consolas = () => INSTALABLES.map(({ id, ia }) => ({ id, ia, nombre: de(id).nombre, instalada: !!programaDe(id) }))
/** Lo que se ejecuta para instalar una. Solo valen las de la lista: aqui no entra texto de nadie. */
export function guion(id) {
  const q = INSTALABLES.find(x => x.id === id); if (!q) throw Error('Aplicación desconocida'); const a = de(id)
  const winget = p => `winget install --id ${p} -e --accept-source-agreements --accept-package-agreements`
  const orden = q.winget ? winget(q.winget) : `(where npm >nul 2>nul || ${winget('OpenJS.NodeJS.LTS')}) && set "PATH=%PATH%;%ProgramFiles%\\nodejs;%APPDATA%\\npm" && npm install -g ${q.npm}`
  return ['@echo off', 'chcp 65001 >nul', `title Instalar ${a.nombre}`, `echo Instalando ${a.nombre}. Puede tardar unos minutos.`, 'echo.', orden.replace(/^winget/, 'call winget').replace('&& npm install', '&& call npm install'),
    'if errorlevel 1 (echo. & echo No se ha podido instalar. Copia lo de arriba y pregunta, o instálala desde su web.) else (echo. & echo Listo. Vuelve a Clipper, pulsa Abrir para entrar con tu cuenta y luego Conectar.)', 'echo.', 'pause', ''].join('\r\n')
}
/** Instala a la vista, en su propia ventana: la persona ve que se ejecuta y puede cerrarla. */
export function instalar(id, carpeta) {
  const texto = guion(id); if (!W) throw Error('Instalar desde Clipper solo funciona en Windows'); fs.mkdirSync(carpeta, { recursive: true }); const f = path.join(carpeta, `instalar-${id}.cmd`); fs.writeFileSync(f, texto)
  const env = { ...process.env }; delete env.ELECTRON_RUN_AS_NODE
  spawn(process.env.ComSpec ?? 'cmd.exe', ['/d', '/s', '/c', `"start "Instalar" "${f}""`], { windowsVerbatimArguments: true, windowsHide: true, detached: true, stdio: 'ignore', env }).unref(); return true
}
/** Abre la consola de esa IA en una ventana nueva. */
export function abrir(id, carpeta) {
  const a = de(id), f = a.orden && programa(a); if (!f) throw Error('Ábrela tú desde el menú Inicio'); fs.mkdirSync(carpeta, { recursive: true })
  if (!W) throw Error(`Abre una terminal y escribe: ${a.orden}`); const env = { ...process.env }; delete env.ELECTRON_RUN_AS_NODE
  spawn(process.env.ComSpec ?? 'cmd.exe', ['/d', '/s', '/c', `"start "Clipper" /d "${carpeta}" cmd /k "${f}""`], { windowsVerbatimArguments: true, windowsHide: true, detached: true, stdio: 'ignore', env }).unref(); return true
}
