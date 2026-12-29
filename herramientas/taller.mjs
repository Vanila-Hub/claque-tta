// Pinta "Por dentro" desde un archivo de datos, sin abrir la app. Uso: npx electron herramientas/taller.mjs datos.json salida.jpg|salida.mp4 [segundos...]   (sin segundos, una foto por escena; ANCHO=540, N=pasadas)
import { app, BrowserWindow } from 'electron'
import { spawn } from 'node:child_process'
import { build } from 'esbuild'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
const [dat, sal, ...T] = process.argv.slice(process.argv.findIndex(a => a.endsWith('taller.mjs')) + 1), FF = path.resolve(import.meta.dirname, '../../Clipper/resources/ff/ffmpeg.exe'), k = +(process.env.ANCHO ?? 1080), N = +(process.env.N ?? 10); app.setPath('userData', fs.mkdtempSync(path.join(os.tmpdir(), 'taller-')))
app.whenReady().then(async () => {
  try {
    const R = await build({ entryPoints: ['taller/escena.js'], bundle: true, format: 'iife', globalName: 'V', write: false, logLevel: 'error' }), b = new BrowserWindow({ show: false, webPreferences: { backgroundThrottling: false } }); await b.loadURL('data:text/html,<body>'); b.webContents.on('console-message', e => e.level === 'error' && console.log('consola:', e.message.slice(0, 900))); const js = c => b.webContents.executeJavaScript(`(async()=>{try{return await(${c})}catch(e){return{fallo:e.stack}}})()`).then(r => { if (r?.fallo) throw Error(r.fallo.slice(0, 1200)); return r })
    await b.webContents.executeJavaScript(R.outputFiles[0].text + ';window.V=V;1'); const E = JSON.parse(fs.readFileSync(dat, 'utf8')); E.pantalla = process.env.HORIZ ? [Math.round(k * 16 / 9), k] : [k, Math.round(k * 16 / 9)]; const M = await js(`(()=>{const t=performance.now();window.X=V.prepara(${JSON.stringify(E)});return{DUR:X.DUR,ini:X.ini,ms:performance.now()-t}})()`), t1 = Date.now(); console.log('dura', M.DUR.toFixed(1), 's · preparar', Math.round(M.ms), 'ms')
    if (/jpg$/.test(sal)) { if (!T.length) { const x = await js('V.examen(X)'); console.log('examen', Date.now() - t1, 'ms'); console.log(x.length ? '- ' + x.join('\n- ') : 'al nivel') } const L = T.length ? T.map(Number) : M.ini.map((a, i) => a + ((M.ini[i + 1] ?? M.DUR) - a) * .75), t0 = Date.now(); fs.writeFileSync(sal, Buffer.from((await js(`V.hoja(X,[${L}],${N})`)).split(',')[1], 'base64')); console.log(L.length, 'fotos en', Date.now() - t0, 'ms') }
    else { const f = spawn(FF, ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', '30', '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', sal], { stdio: ['pipe', 'inherit', 'inherit'] }), t0 = Date.now(), a = Math.round((process.env.DESDE ?? 0) * 30), z = Math.round((process.env.HASTA ?? M.DUR) * 30); for (let i = a; i < z; i++) if (!f.stdin.write(Buffer.from((await js(`X.cuadro(${i / 30},${N}).toDataURL('image/jpeg',.94)`)).split(',')[1], 'base64'))) await new Promise(r => f.stdin.once('drain', r)); f.stdin.end(); await new Promise(r => f.on('close', r)); console.log(z - a, 'fotogramas,', Math.round((Date.now() - t0) / (z - a)), 'ms cada uno') }
  } catch (e) { console.log('FALLO', e.message); process.exitCode = 1 } app.exit(process.exitCode ?? 0)
})
