// Junta imagen, voz, musica y efectos de una copia. Uso: node herramientas/copia/junta.mjs <PELEA|CAPSULA|PC> imagen.mp4 salida.mp4 [audio solo: imagen = -]
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import * as G from './guiones.js'
import { SONIDOS } from './sonidos.js'
import { musica } from '../../nucleo/auto.js'
const [n, img, sale] = process.argv.slice(2), FF = '../Clipper/resources/ff/ffmpeg.exe', D = `prueba/sal/copia-voz/${n}`, Q = SONIDOS[n]
await musica(`${D}/musica.wav`, Q.musica, Q.dur, 3)
const E = [`${D}/musica.wav`, ...G[n].map((_, i) => `${D}/c${i}f.wav`), ...Q.efectos.map(e => `efectos/${e[1]}.wav`)], nv = G[n].length, a = 'aresample=44100,aformat=channel_layouts=stereo', F = [`[0]${a},volume=${Q.vol ?? .3}[m]`]
G[n].forEach(([t], i) => F.push(`[${i + 1}]${a},adelay=${Math.round(t * 1000)}:all=1[v${i}]`)); Q.efectos.forEach(([t, , v = .5], i) => F.push(`[${i + 1 + nv}]${a},volume=${v},adelay=${Math.round(t * 1000)}:all=1[e${i}]`))
F.push(G[n].map((_, i) => `[v${i}]`).join('') + `amix=${nv}:normalize=0,loudnorm=I=-15:TP=-2,aresample=44100,asplit=2[v][k]`, Q.efectos.map((_, i) => `[e${i}]`).join('') + `amix=${Q.efectos.length}:normalize=0[e]`, '[m][k]sidechaincompress=threshold=0.04:ratio=5:attack=15:release=260[md]', `[v][md][e]amix=3:normalize=0,alimiter=limit=0.72:level=false,apad,atrim=0:${Q.dur}[a]`)
const con = img !== '-'; fs.writeFileSync(`${D}/mezcla.txt`, F.join(';\n'))
execFileSync(FF, ['-y', '-v', 'error', ...E.flatMap(x => ['-i', x]), ...(con ? ['-i', img] : []), '-filter_complex_script', `${D}/mezcla.txt`, ...(con ? ['-map', `${E.length}:v`, '-c:v', 'copy'] : []), '-map', '[a]', '-c:a', con ? 'aac' : 'pcm_s16le', ...(con ? ['-b:a', '192k', '-movflags', '+faststart', '-shortest'] : []), sale], { stdio: 'inherit' }); console.log('hecho', sale)
