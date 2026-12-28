// Pinta las miniaturas de la ventana de estilos con el propio motor: ui/estilos/<id>.jpg y .webp (se mueve al pasar el raton). Van en git: solo hace falta si cambia un estilo.
// Uso: npx electron herramientas/estilos.mjs [id id ...]
import { app, BrowserWindow, net, protocol } from 'electron'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { DIBUJOS, mundo } from '../nucleo/mundo.js'
const R = path.resolve(import.meta.dirname, '..'), T = fs.mkdtempSync(path.join(os.tmpdir(), 'estilos-')), W = 320, H = 200, N = 24, D = 3, L = process.argv.slice(2).filter(x => DIBUJOS.includes(x)), ff = [path.join(R, '../Clipper/resources/ff/ffmpeg.exe'), ...fs.globSync(path.join(R, 'ff/*/ffmpeg*'))].find(f => fs.existsSync(f)) ?? 'ffmpeg'
app.setPath('userData', T + '/perfil'); app.commandLine.appendSwitch('enable-unsafe-swiftshader'); protocol.registerSchemesAsPrivileged([{ scheme: 'estilos', privileges: { standard: true, secure: true, supportFetchAPI: true } }]); process.on('unhandledRejection', e => { console.log(e); app.exit(1) }); fs.mkdirSync(R + '/ui/estilos', { recursive: true })
app.whenReady().then(async () => {
  protocol.handle('estilos', r => { const u = new URL(r.url).pathname; return u === '/' ? new Response('<body>', { headers: { 'content-type': 'text/html' } }) : net.fetch(pathToFileURL(R + u)) }); const b = new BrowserWindow({ show: false, webPreferences: { backgroundThrottling: false } }); await b.loadURL('estilos://a/')
  for (const id of L.length ? L : DIBUJOS) {
    if (id === 'esquema') { // este no lo dibuja el motor 3D
      const { cuadro, crudo, prepara } = await import('../nucleo/esquema/dibuja.js'), X = prepara({ mundo: [320, 200], pantalla: [1280, 800], piezas: [{ id: 'd', tipo: 'hueco', x: 58, y: 96, w: 84, h: 120, redondo: 16, contiene: 'liquido', sustancia: 'oxigeno', nivel: .8, escarcha: true }, { id: 'h', tipo: 'hueco', x: 262, y: 96, w: 88, h: 124, redondo: 18, contiene: 'fuego', entran: [{ sustancia: 'oxigeno', parte: .6 }] }, { id: 't', tipo: 'tubo', camino: [[94, 130], [226, 130]], ancho: 22, sustancia: 'oxigeno' }, { id: 'u', tipo: 'tubo', camino: [[94, 62], [226, 62]], ancho: 8, pared: 2, sustancia: 'metano' }, { id: 'r', tipo: 'rotor', clase: 'turbina', x: 160, y: 96, r: 30, h: 40, aspas: 11, material: 'cobre' }], escenas: [{ dur: 9 }] }); X.PZ.forEach(p => { p.on = () => 1; p.fase = t => t; p.ini = () => -99 })
      for (let i = 0; i < N; i++) execFileSync(ff, ['-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '1280x800', '-i', '-', '-vf', `scale=${W}:${H}:flags=neighbor`, '-frames:v', '1', `${T}/${String(i).padStart(2, '0')}.png`], { input: crudo(cuadro(X, 2 + i / N * D)) })
    } else {
    const m = mundo({ lugar: 'ciudad', quien: [{ quien: 'Leo', hace: 'saluda', cara: 'feliz', ropa: '#f0b429', peinado: 'rizado', pelo: '#5a2f1a', piel: '#e0a878' }], cosas: [{ cosa: 'coche', en: [2.3, -2.2], color: '#e23b3b' }], camara: ['medio'] }, 1, {}, { dur: D, dibujo: id })
    const F = await b.webContents.executeJavaScript(`(async () => { const { motor } = await import('/ui/mundo.js'), c = document.createElement('canvas'), g = document.createElement('canvas'), S = []; c.width = ${W * 2}; c.height = ${H * 2}; g.width = ${W}; g.height = ${H}; const x = g.getContext('2d'); x.imageSmoothingQuality = 'high'; for (let i = 0; i < ${N}; i++) { motor().pinta(${JSON.stringify(m)}, ${D}, i / ${N} * ${D}, c); x.drawImage(c, ${W * .3}, 0, ${W * 1.4}, ${H * 1.4}, 0, 0, ${W}, ${H}); S.push(g.toDataURL('image/png')) } return S })()`)
    F.forEach((u, i) => fs.writeFileSync(`${T}/${String(i).padStart(2, '0')}.png`, Buffer.from(u.split(',')[1], 'base64'))) } const s = R + '/ui/estilos/' + id
    execFileSync(ff, ['-y', '-v', 'error', '-i', `${T}/10.png`, '-q:v', '3', s + '.jpg']); execFileSync(ff, ['-y', '-v', 'error', '-framerate', String(N / D), '-i', `${T}/%02d.png`, '-filter_complex', '[0]split[a][b];[b]reverse[r];[a][r]concat', '-c:v', 'libwebp_anim', '-loop', '0', '-q:v', '55', s + '.webp']); console.log(id, Math.round(fs.statSync(s + '.webp').size / 1024) + ' KB')
  } app.exit(0)
})
