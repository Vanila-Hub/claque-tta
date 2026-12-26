// Conecta de verdad las aplicaciones de IA de este ordenador y pide a cada consola una edicion. CAMBIA su configuracion: usar solo a proposito.
// Los datos de Clipper van aparte (prueba/sal/conectadas). Uso: node prueba/conectadas.mjs opencode claude-code claude-app
import { execFile, spawn } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import electron from 'electron'
const D = path.resolve('prueba/sal/conectadas'), PU = 9351, dorme = s => new Promise(r => setTimeout(r, s * 1000)), env = { ...process.env, CLIPPER_PRUEBA: D, CLIPPER_DATOS: D, PATH: path.resolve('../Clipper/resources/ff') + path.delimiter + process.env.PATH }; for (const k of Object.keys(env)) if (/^CLAUDE/.test(k)) delete env[k]
fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true }); const app = spawn(electron, ['.', `--remote-debugging-port=${PU}`], { env, stdio: ['ignore', 'pipe', 'pipe'] }); let log = ''; app.stdout.on('data', d => { log += d }); setTimeout(() => { console.log('FALLO: mas de 9 minutos'); app.kill(); process.exit(1) }, 540000).unref(); while (!log.includes('LISTA')) await dorme(.25)
const pg = (await (await fetch(`http://127.0.0.1:${PU}/json`)).json()).find(p => p.url.includes('index.html')), ws = new WebSocket(pg.webSocketDebuggerUrl); await new Promise(r => { ws.onopen = r }); let n = 0; const esp = new Map(); ws.onmessage = m => { const j = JSON.parse(m.data); esp.get(j.id)?.(j.result) }
const js = e => new Promise((r, x) => { esp.set(++n, q => q.exceptionDetails ? x(Error(q.exceptionDetails.exception?.description)) : r(q.result.value)); ws.send(JSON.stringify({ id: n, method: 'Runtime.evaluate', params: { expression: e, awaitPromise: true, returnByValue: true } })) })
const CLI = { opencode: p => ['opencode', ['run', '--standalone', '--auto', '--agent', 'build', ...(process.env.MODELO ? ['-m', process.env.MODELO] : []), p]], 'claude-code': p => ['claude', ['-p', p, '--model', 'haiku', '--allowedTools', 'mcp__clipper']] }, lejos = fs.mkdtempSync(path.join(os.tmpdir(), 'clipper-cli-'))
for (const id of process.argv.slice(2)) try {
  const r = await js(`clipper.conexion('conectar','${id}')`); console.log(id, 'conectada', JSON.stringify(r), await js(`clipper.conexion('apps').then(L=>L.find(a=>a.id==='${id}')?.conectada)`)); if (!CLI[id]) continue
  const marca = 'Prueba ' + id; await js(`clipper.inicio('crear',{nombre:'${marca}',formato:'9:16'})`); const t = Date.now(), [o, a] = CLI[id](`Usa las herramientas MCP de clipper. Primero llama a estado: si el proyecto no se llama '${marca}', para. Si coincide, pon un titulo que diga HOLA en la pista G1 desde el segundo 0 durante 3 segundos y termina.`)
  const x = await new Promise(r => { const p = execFile(process.env.ComSpec, ['/d', '/s', '/c', `"${[o, ...a].map(x => `"${x}"`).join(' ')}"`], { env, cwd: lejos, windowsVerbatimArguments: true, timeout: 230000, maxBuffer: 1e7 }, (e, s, m) => r({ e, s, m })); p.stdin.end() })
  const v = await js(`clipper.vista().then(v=>({nombre:v.p.nombre,clips:v.p.clips.map(c=>[c.pista,c.texto,c.inicio,c.dur]),cliente:v.cliente}))`); console.log(Math.round((Date.now() - t) / 1000) + ' s', JSON.stringify(v)); const ok = v.clips.some(c => /hola/i.test(c[1])); console.log(ok ? id + ': bien' : `FALLO ${id}\n` + (x.s + x.m).slice(-1500))
} catch (e) { console.log('FALLO', id, e.message) } app.kill(); setTimeout(() => process.exit(), 400)
