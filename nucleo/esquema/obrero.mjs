// Dibuja un trozo de un esquema. Uso: obrero.mjs datos.json salida.mp4|.png ffmpeg desde hasta | segundos...
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import { cuadro, crudo, examen, hoja, prepara } from './dibuja.js'
const FALLO = e => { console.error('Error: ' + e.message); process.exit(1) }; process.on('uncaughtException', FALLO)
const [datos, sal, ff, ...N] = process.argv.slice(2), X = prepara(JSON.parse(fs.readFileSync(datos, 'utf8'))), ex = N[0] === 'examen' ? (N.shift(), examen(X)) : null, foto = /\.(png|jpg)$/.test(sal), S = foto ? hoja(X, N.map(Number)) : X.P, mal = e => { console.error(e); process.exit(1) }
if (ex) process.send?.({ examen: ex })
const f = spawn(ff, ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${S.w}x${S.h}`, '-r', '60', '-i', '-', ...(foto ? ['-frames:v', '1', '-q:v', '3'] : ['-c:v', 'libx264', '-crf', '19', '-preset', 'veryfast', '-pix_fmt', 'yuv420p']), sal], { stdio: ['pipe', 'inherit', 'inherit'], windowsHide: true }); f.on('error', mal); f.stdin.on('error', () => {})
if (foto) f.stdin.write(crudo(S)); else for (let i = +N[0]; i < +N[1]; i++) { if (!f.stdin.write(crudo(cuadro(X, i / 60)))) await new Promise(r => f.stdin.once('drain', r)); if (i % 60 === 0) process.send?.({ hechos: i - N[0] }) }
f.stdin.end(); f.on('close', c => process.exit(c ?? 1))
