// La voz de las copias: una pista por frase, sin silencios y ajustada a su hueco. Uso: npx electron herramientas/copia/voz.mjs <carpeta de modelos> PELEA CAPSULA PC
import { app, protocol } from 'electron'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import * as G from './guiones.js'
import { leeViva, sirve } from '../../nucleo/viva.js'
const A = process.argv.slice(process.argv.findIndex(a => a.endsWith('voz.mjs')) + 1), M = path.resolve(A[0]), FF = path.resolve('../Clipper/resources/ff/ffmpeg.exe'), FP = FF.replace('ffmpeg.exe', 'ffprobe.exe'), D0 = path.resolve('prueba/sal/copia-voz')
fs.mkdirSync(D0, { recursive: true }); app.setPath('userData', D0 + '/perfil'); app.on('window-all-closed', () => {})
protocol.registerSchemesAsPrivileged([{ scheme: 'clipper', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }])
app.whenReady().then(async () => {
  protocol.handle('clipper', async r => { const u = decodeURIComponent(new URL(r.url).pathname), x = u.startsWith('/viva/') ? sirve(M, u.slice(6)) : { archivo: path.resolve('.' + u) }; if (!x) return new Response('', { status: 404 }); if (typeof x === 'string') return new Response(x); const b = fs.readFileSync(x.archivo); return new Response(b, { headers: { 'Content-Type': /\.js$/.test(u) ? 'text/javascript' : /html$/.test(u) ? 'text/html' : 'application/octet-stream', 'Content-Length': String(b.length) } }) })
  const dur = f => +execFileSync(FP, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f])
  for (const n of A.slice(1)) {
    const D = `${D0}/${n}`; fs.mkdirSync(D, { recursive: true }); const F = G[n].map(([, , f], i) => ({ texto: f.replace(/[*_!~]/g, ''), archivo: `${D}/c${i}.wav` })), falta = F.filter(f => !fs.existsSync(f.archivo) || fs.readFileSync(f.archivo + '.txt', 'utf8') !== f.texto)
    if (falta.length) { await leeViva(falta, { dir: M, voz: 'rodrigo', alHacer: k => console.log(n, k, '/', falta.length) }); for (const f of falta) fs.writeFileSync(f.archivo + '.txt', f.texto) }
    const largos = F.map((f, i) => { const l = f.archivo.replace('.wav', 'l.wav'), s = f.archivo.replace('.wav', 'f.wav'), q = 'silenceremove=start_periods=1:start_threshold=-42dB'; execFileSync(FF, ['-y', '-v', 'error', '-i', f.archivo, '-af', `${q},areverse,${q},areverse`, l]); const d = dur(l), hueco = G[n][i][1] - G[n][i][0], v = Math.min(1.6, Math.max(1, d / hueco)); if (v > 1.35) console.log('AVISO rapida', n, i, v.toFixed(2)); execFileSync(FF, ['-y', '-v', 'error', '-i', l, '-af', `atempo=${v.toFixed(3)}`, s]); return +dur(s).toFixed(3) })
    fs.writeFileSync(`herramientas/copia/${n.toLowerCase()}-voz.json`, JSON.stringify(largos)); console.log(n, largos.join(' '))
  } app.exit()
}).catch(e => { console.log('FALLO', e.message); app.exit(1) })
