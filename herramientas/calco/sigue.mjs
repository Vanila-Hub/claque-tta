// De detecciones sueltas a jugadores con recorrido.
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
import { lee, proyecta } from './camara.mjs'
const R = JSON.parse(fs.readFileSync('personas.json')), C = JSON.parse(fs.readFileSync('camaras.json')), N = R.length, T = []
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
for (let i = 0; i < N; i++) {
  const pares = []; R[i].forEach((d, k) => T.forEach((t, j) => { const u = t.at(-1), h = i - u.i; if (h > 14) return; const a = t.find(x => x.i >= u.i - 5), v = a && u.i > a.i ? [(u.p[0] - a.p[0]) / (u.i - a.i), (u.p[1] - a.p[1]) / (u.i - a.i)] : [0, 0], q = [u.p[0] + v[0] * Math.min(h, 5), u.p[1] + v[1] * Math.min(h, 5)], e = dist(q, d.p)
    const ropa = Math.abs(d.c.rojo - u.c.rojo) * 6; if (e < 1.6 + h * .35) pares.push([e + ropa + h * .15, k, j]) }))
  const yaD = new Set(), yaT = new Set(); for (const [, k, j] of pares.sort((a, b) => a[0] - b[0])) if (!yaD.has(k) && !yaT.has(j)) { yaD.add(k); yaT.add(j); T[j].push({ i, ...R[i][k] }) }
  R[i].forEach((d, k) => { if (!yaD.has(k) && d.n > .4) T.push([{ i, ...d }]) })
}
const J = T.filter(t => t.length >= 9).map(t => {
  const m = k => t.reduce((s, d) => s + d.c[k], 0) / t.length, c = { rojo: m('rojo'), claro: m('claro'), verde: m('verde'), oscuro: m('oscuro') }
  const equipo = c.verde > .18 ? 'portero' : c.rojo > .12 ? 'local' : c.claro > .08 ? 'visitante' : c.oscuro > .35 ? 'arbitro' : 'visitante'
  const bruto = []; for (let i = t[0].i, k = 0; i <= t.at(-1).i; i++) { while (t[k + 1] && t[k + 1].i <= i) k++; const a = t[k], b = t[k + 1] ?? a, f = b.i > a.i ? (i - a.i) / (b.i - a.i) : 0; bruto.push([a.p[0] + (b.p[0] - a.p[0]) * f, a.p[1] + (b.p[1] - a.p[1]) * f]) }
  const p = bruto.map((_, n) => { let x = 0, y = 0, w = 0; for (let d = -4; d <= 4; d++) { const q = bruto[n + d]; if (!q) continue; const g = Math.exp(-d * d / 6); x += q[0] * g; y += q[1] * g; w += g } return [+(x / w).toFixed(2), +(y / w).toFixed(2)] })
  return { de: t[0].i, equipo, c, p, vistos: t.length }
})
J.forEach((j, n) => j.id = n); fs.writeFileSync('jugadores.json', JSON.stringify(J))
console.log(J.map(j => `${j.id}:${j.equipo[0]} ${j.de}-${j.de + j.p.length - 1}(${j.vistos}) [${j.p[0].map(Math.round)}>${j.p.at(-1).map(Math.round)}]`).join('\n'))
const FF = process.env.LOCALAPPDATA + '/Programs/Clipper/resources/ff/ffmpeg.exe', COL = { local: [255, 0, 0], visitante: [255, 255, 255], portero: [0, 255, 0], arbitro: [0, 0, 0] }
for (const [n, i] of [10, 30, 50, 66].entries()) {
  const im = Buffer.from(lee(i)), txt = []
  for (const j of J) { const p = j.p[i - j.de]; if (!p) continue; const q = proyecta(C[i], p); if (!q) continue; const x = q[0] | 0, y = q[1] | 0; for (let a = -12; a <= 12; a++) for (let b = 0; b < 4; b++) if (x + a >= 0 && x + a < 1152 && y + b < 648) im.set(COL[j.equipo], ((y + b) * 1152 + x + a) * 3); txt.push(`drawtext=fontfile='C\\:/Windows/Fonts/arialbd.ttf':text='${j.id}':x=${x - 8}:y=${y + 4}:fontsize=17:fontcolor=yellow:borderw=2`) }
  execFileSync(FF, ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '1152x648', '-i', '-', '-vf', txt.join(','), '-frames:v', '1', `sig${n}.png`], { input: im })
}
