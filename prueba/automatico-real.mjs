// El modo Automatico de punta a punta con una IA de verdad: tema, estilo, un dia, y Hacer. GASTA de tu cuenta de IA. No publica nada.
// Uso: node prueba/automatico-real.mjs [ia] [tema] [estilo] [segundos] -> prueba/sal/automatico-real/
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import electron from 'electron'
const [ia = 'claude-code', tema = 'Boxeo', estilo = 'atleta', dur = '45'] = process.argv.slice(2), D = path.resolve('prueba/sal/automatico-real'), PU = 9371, dorme = s => new Promise(r => setTimeout(r, s * 1000)), t0 = Date.now(), di = (...x) => console.log(Math.round((Date.now() - t0) / 1000) + 's', ...x)
fs.rmSync(D, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 }); fs.mkdirSync(D + '/modelos', { recursive: true }); const m = path.join(process.env.APPDATA, 'Clipper', 'modelos'); for (const n of fs.readdirSync(m).filter(n => /^(sherpa|chatterbox|zonos3)/.test(n))) fs.symlinkSync(path.join(m, n), path.join(D, 'modelos', n), 'junction')
const env = { ...process.env, CLIPPER_PRUEBA: D, PATH: path.resolve('../Clipper/resources/ff') + path.delimiter + process.env.PATH }; for (const k of Object.keys(env)) if (/^CLAUDE/.test(k)) delete env[k]
const app = spawn(electron, ['.', `--remote-debugging-port=${PU}`], { env, stdio: ['ignore', 'pipe', 'pipe'] }); let log = ''; for (const s of [app.stdout, app.stderr]) s.on('data', d => { log += d }); while (!log.includes('LISTA')) await dorme(.2)
const pg = (await (await fetch(`http://127.0.0.1:${PU}/json`)).json()).find(p => p.url.includes('index.html')), ws = new WebSocket(pg.webSocketDebuggerUrl); await new Promise(r => { ws.onopen = r }); let n = 0; const esp = new Map(); ws.onmessage = e => { const j = JSON.parse(e.data); esp.get(j.id)?.(j.result) }
const cdp = (method, params = {}) => new Promise(r => { esp.set(++n, r); ws.send(JSON.stringify({ id: n, method, params })) }), js = async e => { const q = await cdp('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); if (q.exceptionDetails) throw Error(q.exceptionDetails.exception?.description); return q.result?.value }, foto = async f => fs.writeFileSync(`${D}/${f}.png`, Buffer.from((await cdp('Page.captureScreenshot')).data, 'base64'))
try {
  while (!await js('!!window.prueba')) await dorme(.1); await cdp('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false }); await js(`clipper.charla('conectar',{ia:'${ia}'})`); await cdp('Page.reload'); await dorme(2); di('conectada', ia)
  await js(`document.getElementById('ptn').value=${JSON.stringify(tema)};document.getElementById('fpt').requestSubmit()`); await dorme(1)
  // un solo dia: manana
  const hoy = new Date(), man = (hoy.getDay() + 1) % 7 || 7; for (let d = 1; d <= 7; d++) if (d !== man) { await js(`document.querySelectorAll('#pdias button')[${d - 1}].click()`); await dorme(.4) }
  await js(`document.querySelector('#pest [data-id=${estilo}]').click()`); await dorme(.4); await js(`clipper.publicar('ajustes',{dur:${+dur}})`); await js(`prueba.pub.entrar('${new Date(+hoy + 864e5).toLocaleDateString('sv')}')`); await dorme(1); await foto('1-listo'); di(await js(`document.getElementById('pubgo').innerText`))
  await js(`document.getElementById('pubgo').click()`); await dorme(2); let antes = ''
  for (let i = 0; i < 1500; i++) { const [q, h, v] = await js(`[document.getElementById('pubya').hidden,document.getElementById('pubya').innerText,document.querySelectorAll('.cart.e-revisar').length]`); if (h !== antes) { antes = h; di(h.replace(/\n/g, ' · ').slice(0, 140)); if (i > 40 && !fs.existsSync(D + '/2-haciendo.png')) await foto('2-haciendo') } if (q) { di('fin', v, await js(`document.getElementById('pubm').innerText`)); break } await dorme(1) }
  await js(`document.querySelector('.cart.e-revisar')?.click()`); for (let i = 0; i < 900 && !(fs.existsSync(D + '/Clipper') && await js(`document.getElementById('dvv').videoWidth>0`)); i++) await dorme(1); await dorme(1); await foto('3-ficha'); di(JSON.stringify(await js(`clipper.publicar('ver').then(v=>v.dias.filter(x=>x.archivo||x.titulo))`)).slice(0, 900))
} catch (e) { console.log('FALLO', e.message) } finally { fs.writeFileSync(D + '/registro.txt', log); app.kill(); setTimeout(() => process.exit(), 800) }
