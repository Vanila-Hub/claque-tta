// Lamina de escenas sueltas en vertical, para mirarlas sin abrir la app. Uso: npx electron prueba/hoja.mjs datos.json salida.jpg  (datos: {"dibujo":"barrio","reparto":{},"escenas":[{...,"t":1}]})
import { app, BrowserWindow, net, protocol } from 'electron'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { mundo } from '../nucleo/mundo.js'
const R = path.resolve(import.meta.dirname, '..'), [de, a] = process.argv.slice(2).filter(x => !x.startsWith('-') && !x.includes('hoja.mjs')), D = JSON.parse(fs.readFileSync(de, 'utf8')), W = 360, H = 640, C = Math.min(5, D.escenas.length)
app.setPath('userData', R + '/prueba/sal/hoja'); app.commandLine.appendSwitch('enable-unsafe-swiftshader'); protocol.registerSchemesAsPrivileged([{ scheme: 'estilos', privileges: { standard: true, secure: true, supportFetchAPI: true } }]); process.on('unhandledRejection', e => { console.error(e); app.exit(1) }); setTimeout(() => { console.log('FALLO: tarda'); app.exit(1) }, 110000)
app.whenReady().then(async () => {
  protocol.handle('estilos', r => { const u = new URL(r.url).pathname; return u === '/' ? new Response('<body>', { headers: { 'content-type': 'text/html' } }) : net.fetch(pathToFileURL(R + u)) }); const b = new BrowserWindow({ show: false, webPreferences: { backgroundThrottling: false } }); await b.loadURL('estilos://x/')
  const E = D.escenas.map((e, i) => [mundo(e, i, D.reparto ?? {}, { dibujo: e.dibujo ?? D.dibujo, dur: 4 }), e.t ?? 1.2])
  const u = await b.webContents.executeJavaScript(`(async () => { const { motor } = await import('/ui/mundo.js'), E = ${JSON.stringify(E)}, c = document.createElement('canvas'), g = document.createElement('canvas'); c.width = ${W * 2}; c.height = ${H * 2}; g.width = ${W * C}; g.height = ${H} * Math.ceil(E.length / ${C}); const x = g.getContext('2d'), m = motor(); for (let i = 0; i < E.length; i++) { m.pinta(E[i][0], 4, E[i][1], c); x.drawImage(c, i % ${C} * ${W}, (i / ${C} | 0) * ${H}, ${W}, ${H}) } return g.toDataURL('image/jpeg', .9) })()`)
  fs.writeFileSync(a, Buffer.from(u.split(',')[1], 'base64')); console.log('hecho'); app.exit(0)
})
