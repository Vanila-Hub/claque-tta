// PROTOTIPO del calco: recorridos a datos de "jugada" (balon y dorsales a mano, para este clip).
import fs from 'node:fs'
const J = JSON.parse(fs.readFileSync('jugadores.json')), C = JSON.parse(fs.readFileSync('camaras.json')), N = C.length
// fuera los dobles: dos recorridos del mismo equipo casi encima uno del otro
const largos = [...J].sort((a, b) => b.vistos - a.vistos), quedan = []
const grupo = e => e === 'portero' ? 'p' : e
for (const j of largos) { const doble = quedan.some(o => { if (grupo(o.equipo) !== grupo(j.equipo)) return false; let n = 0, c = 0; j.p.forEach((p, k) => { const q = o.p[j.de + k - o.de]; if (q) { n++; if (Math.hypot(p[0] - q[0], p[1] - q[1]) < 1.8) c++ } }); return n && c / n > .5 && n > j.p.length * .5 }); if (!doble && !(j.equipo === 'arbitro' && j.p[0][1] > 60)) quedan.push(j) }
// en el segundo t de la foto i: t = i / 10
const DORSAL = { 1: [17, 'Nico Williams'], 24: [7, 'Ferran Torres'], 9: [24], 8: [23], 10: [20], 2: [19], 11: [21], 16: [3], 12: [22], 17: [16] }
const jugadores = quedan.map(j => {
  const ruta = []; j.p.forEach((p, k) => { if (k % 2 === 0 || k === j.p.length - 1) ruta.push([(j.de + k) / 10, p[0], p[1]]) })
  // quien aparece a mitad viene de fuera de cuadro: se le trae a su paso
  if (j.de > 0) { const q = j.p[Math.min(8, j.p.length - 1)], k = Math.min(8, j.p.length - 1), vx = (q[0] - j.p[0][0]) / k, vy = (q[1] - j.p[0][1]) / k; ruta.unshift([0, +(j.p[0][0] - vx * j.de * .5).toFixed(2), +(j.p[0][1] - vy * j.de * .5).toFixed(2)]) }
  const [n, nombre] = DORSAL[j.id] ?? [0]
  return { id: 'j' + j.id, equipo: j.equipo === 'portero' ? 'visitante' : j.equipo, portero: j.id === 8, n, ...(nombre && { nombre }), pelo: ['#1c120c', '#3a2414', '#15100c', '#6b4a24'][j.id % 4], piel: ['#d9a374', '#c98e62', '#8a5a3c', '#e0b088'][(j.id * 3) % 4], ruta, acciones: [] }
})
const de = id => jugadores.find(j => j.id === 'j' + id)
de(24).acciones.push({ t: 5.5, tipo: 'chuta' }, { t: 5.95, tipo: 'celebra' }); de(1).acciones.push({ t: 4.2, tipo: 'cabecea' }, { t: 6.1, tipo: 'celebra' }); de(9)?.acciones.push({ t: 6.1, tipo: 'celebra' }); de(8).acciones.push({ t: 5.68, tipo: 'estirada' }); de(21)?.acciones.push({ t: 2.3, tipo: 'chuta' })
// el balon, marcado en las fotos (x, y de la imagen de 1152x648) y su altura
function en(i, sx, sy, z) { const [cx, cy, cz, g, t, f, r] = C[i], dx = sx - 576, dy = sy - 324, a = (dx * Math.cos(r) + dy * Math.sin(r)) / f, b = (-dx * Math.sin(r) + dy * Math.cos(r)) / f
  const F = [Math.cos(t) * Math.cos(g), Math.cos(t) * Math.sin(g), -Math.sin(t)], R = [Math.sin(g), -Math.cos(g), 0], U = [Math.sin(t) * Math.cos(g), Math.sin(t) * Math.sin(g), Math.cos(t)], d = [0, 1, 2].map(k => F[k] + a * R[k] - b * U[k]), s = (z - cz) / d[2]
  return [+(i / 10).toFixed(2), +(cx + d[0] * s).toFixed(2), +(cy + d[1] * s).toFixed(2), z] }
const pie = (id, i) => { const j = quedan.find(o => o.id === id), p = j.p[Math.min(j.p.length - 1, Math.max(0, i - j.de))]; return [i / 10, p[0] + .3, p[1]] }
const balon = [en(0, 747, 246, .11), en(3, 744, 248, .11), en(6, 737, 247, .11), [...en(9, 757, 255, .11), 'pie'], en(12, 801, 266, .11), en(15, 830, 274, .11), en(18, 858, 281, .11), en(21, 874, 283, .11), [...en(23, 862, 276, .2), 'pie'],
  [...pie(1, 42), 2.2, 'cabeza'], en(45, 484, 288, 1.3), en(48, 556, 323, .15), en(50, 585, 307, .4), en(52, 612, 312, .3), [...en(55, 640, 322, .3), 'pie'], [5.9, 105.7, 35.4, 2.1, 'red'], [6.4, 106.4, 35.2, .11]]
const datos = {
  titulo: '¿El gol más importante de 2026?', firma: 'CLIPPER', marcador: { local: 'ESP', visitante: 'ARG', goles: [0, 0], torneo: 'Final del Mundial', fase: 'Prórroga', minuto: '105:31' },
  equipos: { local: { camiseta: '#d5122f', pantalon: '#1c2552', medias: '#1c2552' }, visitante: { camiseta: '#f2f4f8', rayas: '#7fb6e4', pantalon: '#f2f4f8', medias: '#f2f4f8', portero: '#5fd13a' } },
  camara: { x: +C[30][0].toFixed(1), y: +C[30][1].toFixed(1), z: 40 }, jugadores, balon, directo: 6.5, gol: 5.9,
  repeticion: { de: 3.6, a: 6.2, velocidad: .32, rotulos: [{ t: 4.2, texto: '¡Contacto!', quien: 'j1' }, { t: 5, texto: '¡Llega Ferran!', quien: 'j24' }, { t: 5.55, texto: '¡Zurdazo!', quien: 'j24' }, { t: 5.9, texto: '¡Gloria!', quien: 'j24' }] },
  final: { quien: 'j24', arriba: '¡Feliz 2027!', abajo: 'Así se ganó un Mundial', dur: 3.4 }
}
fs.writeFileSync('datos.json', JSON.stringify(datos)); console.log(jugadores.length, 'jugadores')

// Solo los que cuentan: los de la jugada y los mas cercanos al balon, sin amontonarse.
const pos = (R, t) => { let i = 1; while (i < R.length && R[i][0] < t) i++; const a = R[i - 1], b = R[Math.min(i, R.length - 1)], k = b[0] > a[0] ? Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0]))) : 0; return [a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k] }
const T = Array.from({ length: 33 }, (_, i) => i * .2), lejos = j => Math.min(...T.map(t => { const p = pos(j.ruta, t), b = pos(balon, t); return Math.hypot(p[0] - b[0], p[1] - b[1]) }))
const fijos = ['j24', 'j1', 'j8', 'j21'], elegidos = jugadores.filter(j => fijos.includes(j.id))
const encima = j => elegidos.some(o => T.filter(t => { const p = pos(j.ruta, t), q = pos(o.ruta, t); return Math.hypot(p[0] - q[0], p[1] - q[1]) < 2.2 }).length > 6)
for (const j of jugadores.filter(j => !fijos.includes(j.id) && j.equipo !== 'arbitro').sort((a, b) => lejos(a) - lejos(b))) if (elegidos.length < 11 && !encima(j)) elegidos.push(j)
datos.jugadores = elegidos; fs.writeFileSync('datos.json', JSON.stringify(datos)); console.log('quedan', elegidos.length, elegidos.map(j => j.id + ':' + j.equipo[0]).join(' '))
