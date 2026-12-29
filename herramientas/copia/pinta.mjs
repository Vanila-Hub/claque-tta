// Pinta un video dibujado por codigo. Uso: npx electron herramientas/copia/pinta.mjs <dibujo.js> salida.mp4 [segundos sueltos...]   (con salida .jpg y segundos hace una sola hoja)
// El modulo exporta W, H, DUR, FPS y cuadro(t), que devuelve un lienzo.
import { app, BrowserWindow } from 'electron'
import { spawn } from 'node:child_process'
import { build } from 'esbuild'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
const [dib, sale, ...T] = process.argv.slice(process.argv.findIndex(a => a.endsWith('pinta.mjs')) + 1), FF = path.resolve(import.meta.dirname, '../../../Clipper/resources/ff/ffmpeg.exe')
app.setPath('userData', fs.mkdtempSync(path.join(os.tmpdir(), 'copia-')))
app.whenReady().then(async () => {
  try {
    const R = await build({ entryPoints: [dib], bundle: true, format: 'iife', globalName: 'V', write: false, logLevel: 'error' })
    const b = new BrowserWindow({ show: false, webPreferences: { backgroundThrottling: false } }); await b.loadURL('data:text/html,<body>'); const js = c => b.webContents.executeJavaScript(c)
    await js(R.outputFiles[0].text + ';window.V=V;1'); const M = await js('({DUR:V.DUR,FPS:V.FPS,PNG:!!V.PNG})'), foto = async t => Buffer.from((await js(`V.cuadro(${t}).toDataURL(${M.PNG ? "'image/png'" : "'image/jpeg',.93"})`)).split(',')[1], 'base64')
    if (T.length && /\.jpg$/.test(sale)) { const u = await js(`(async()=>{const T=[${T}],k=${process.env.K ?? .4},n=${process.env.COL ?? 8},m=V.cuadro(T[0]),w=m.width*k,h=m.height*k,c=document.createElement('canvas');c.width=w*Math.min(n,T.length);c.height=h*Math.ceil(T.length/n);const x=c.getContext('2d');T.forEach((t,i)=>x.drawImage(V.cuadro(t),(i%n)*w,Math.floor(i/n)*h,w,h));return c.toDataURL('image/jpeg',.9)})()`); fs.writeFileSync(sale, Buffer.from(u.split(',')[1], 'base64')) }
    else if (T.length) for (const [i, t] of T.entries()) fs.writeFileSync(sale.replace(/\.\w+$/, `-${i}.jpg`), await foto(+t))
    else { const f = spawn(FF, ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(M.FPS), '-i', '-', ...(M.PNG ? ['-c:v', 'qtrle'] : ['-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '19']), sale], { stdio: ['pipe', 'inherit', 'inherit'] }); for (let i = Math.round((process.env.DESDE ?? 0) * M.FPS), z = Math.round((process.env.HASTA ?? M.DUR) * M.FPS); i < z; i++) if (!f.stdin.write(await foto(i / M.FPS))) await new Promise(r => f.stdin.once('drain', r)); f.stdin.end(); await new Promise(r => f.on('close', r)) }
    console.log('hecho')
  } catch (e) { console.log('FALLO', e.message) } app.exit()
})
