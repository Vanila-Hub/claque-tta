// Recorre un video y lista los choques entre piezas. Uso: npx electron herramientas/copia/choques.mjs <dibujo.js> [desde] [hasta] [paso]
import { app, BrowserWindow } from 'electron'
import { build } from 'esbuild'
const [dib, de = 0, a = 83, paso = .25] = process.argv.slice(2)
app.whenReady().then(async () => {
  try {
    const R = await build({ entryPoints: [dib], bundle: true, format: 'iife', globalName: 'V', write: false, logLevel: 'error' }), b = new BrowserWindow({ show: false, webPreferences: { backgroundThrottling: false } }); await b.loadURL('data:text/html,<body>'); await b.webContents.executeJavaScript(`(() => { try { ${R.outputFiles[0].text}; window.V = V; return 0 } catch (e) { return e.stack } })()`).then(e => { if (e) throw Error(e.slice(0, 500)) }); await b.webContents.executeJavaScript('window.V.listo ?? 0').catch(() => 0)
    const T = new Map()
    for (let t = +de; t < +a; t += +paso) for (const c of await b.webContents.executeJavaScript(`(() => { try { return V.choquesEn(${t}) } catch (e) { return [{ a: 'error', b: e.stack.slice(0, 300), hondo: 99 }] } })()`)) { const k = [c.a, c.b].sort().join(' x '), L = T.get(k) ?? T.set(k, []).get(k), u = L.at(-1); if (u && t - u.fin <= +paso * 1.5) { u.fin = t; if (c.hondo > u.hondo) Object.assign(u, { hondo: c.hondo, donde: c.donde, en: t, n: c.n }) } else L.push({ ini: t, fin: t, en: t, hondo: c.hondo, n: c.n, donde: c.donde }) }
    if (!T.size) console.log('sin choques'); for (const [k, L] of [...T].sort((p, q) => Math.max(...q[1].map(u => u.hondo)) - Math.max(...p[1].map(u => u.hondo)))) console.log(k.padEnd(24), L.map(u => `${u.ini}-${u.fin}s: ${u.hondo} (${u.n}) @${u.en} [${u.donde}]`).join(' | '))
  } catch (e) { console.log('fallo', e.message, e.stack?.slice(0, 600)) } app.exit()
})
