// Pinta icono.png, ui/icono.png e icono.ico a partir de icono.svg. Uso: npx electron herramientas/icono.mjs
import { app, BrowserWindow } from 'electron'
import fs from 'node:fs'
const svg = fs.readFileSync('herramientas/icono.svg', 'utf8'), pequeno = svg.replace(/<path id="chispa"[^>]*>/, '').replace('translate(-52 -26) scale(1.1)', 'translate(-37 -72) scale(1.28)')
app.whenReady().then(async () => {
  const w = new BrowserWindow({ show: false }); await w.loadURL('about:blank')
  const pinta = async (s, n) => Buffer.from((await w.webContents.executeJavaScript(`new Promise((ok, mal) => { const i = new Image(); i.onload = () => { const c = document.createElement('canvas'); c.width = c.height = ${n}; c.getContext('2d').drawImage(i, 0, 0, ${n}, ${n}); ok(c.toDataURL('image/png')) }; i.onerror = () => mal('svg'); i.src = 'data:image/svg+xml;base64,${Buffer.from(s).toString('base64')}' })`)).split(',')[1], 'base64')
  const g = await pinta(svg, 512); fs.writeFileSync('icono.png', g); fs.writeFileSync('ui/icono.png', await pinta(pequeno, 64))
  const M = [16, 24, 32, 48, 64, 128, 256], P = []; for (const n of M) P.push(await pinta(n < 48 ? pequeno : svg, n)) // en pequeno, sin chispa: no se distinguiria
  const c = Buffer.alloc(6 + 16 * M.length); c.writeUInt16LE(1, 2); c.writeUInt16LE(M.length, 4); let o = c.length; M.forEach((n, i) => { const k = 6 + 16 * i; c[k] = c[k + 1] = n % 256; c.writeUInt16LE(1, k + 4); c.writeUInt16LE(32, k + 6); c.writeUInt32LE(P[i].length, k + 8); c.writeUInt32LE(o, k + 12); o += P[i].length })
  fs.writeFileSync('icono.ico', Buffer.concat([c, ...P])); app.quit()
}).catch(e => { console.log(e); app.exit(1) })
