// La voz viva (ZONOS3-Mini) de verdad: la baja si falta y lee frases dificiles. Uso: npx electron prueba/viva.mjs <carpeta de modelos> [carpeta de salida]
import { app, protocol } from 'electron'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { bajaViva, hayViva, leeViva, sirve, valeViva } from '../nucleo/viva.js'
const M = path.resolve(process.argv[2]), D = path.resolve(process.argv[3] ?? 'prueba/sal/viva'); fs.mkdirSync(D, { recursive: true }); fs.mkdirSync(M, { recursive: true }); app.setPath('userData', D + '/perfil')
protocol.registerSchemesAsPrivileged([{ scheme: 'clipper', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }])
app.on('window-all-closed', () => {}); app.whenReady().then(async () => {
  protocol.handle('clipper', async r => { const u = decodeURIComponent(new URL(r.url).pathname), x = u.startsWith('/viva/') ? sirve(M, u.slice(6)) : { archivo: path.resolve('.' + u) }; if (!x) return new Response('', { status: 404 }); if (typeof x === 'string') return new Response(x); const b = fs.readFileSync(x.archivo); return new Response(b, { headers: { 'Content-Type': /\.js$/.test(u) ? 'text/javascript' : /html$/.test(u) ? 'text/html' : 'application/octet-stream', 'Content-Length': String(b.length) } }) })
  console.log('vale', await valeViva()); if (!hayViva(M)) await bajaViva(M, x => console.log(x))
  const F = ['El 14 de julio de 1925, a las 9:30, pagó 3.500 euros.', 'Subió un 45 % en 2026 y costaba 12,5 €.', 'La NASA y el FBI lo buscaban por WhatsApp.', '¿De verdad? Sí.'].map((texto, i) => ({ texto, archivo: path.join(D, `viva-${i}.wav`) }))
  for (const voz of ['rodrigo']) { const t = Date.now(); await leeViva(F, { dir: M, voz, alHacer: n => console.log(voz, n, ((Date.now() - t) / 1000).toFixed(1) + ' s') }) } console.log('viva: bien'); app.exit(0)
}).catch(e => { console.log('FALLO', e.message); app.exit(1) })
