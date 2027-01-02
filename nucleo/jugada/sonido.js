// El sonido de la "Jugada", calculado: murmullo de grada que estalla con el gol, golpes al balon, la red y el silbato. Sin archivos de nadie.
import fs from 'node:fs'
const S = 44100
export function sonido(archivo, E) {
  const n = Math.ceil(E.dur * S), x = new Float32Array(n), R = E.repeticion, d1 = E.directo, d2 = d1 + (R.a - R.de) / R.velocidad
  let semilla = 7; const azar = () => { semilla = (semilla * 16807) % 2147483647; return semilla / 2147483647 * 2 - 1 }
  const rampa = (a, b, t) => Math.min(1, Math.max(0, (t - a) / (b - a)))
  /** Cuanto grita la grada en el segundo t del video. */
  const gente = t => { const g = E.gol
    if (t < d1) return g == null ? .25 : t < g ? .16 + .2 * rampa(g - 2.5, g, t) : .36 + .64 * rampa(g, g + .25, t)
    if (t < d2) { const u = R.de + (t - d1) * R.velocidad; return g != null && u >= g ? .6 : .2 }
    return .75 * (1 - rampa(E.dur - 1, E.dur, t)) }
  let a = 0, b = 0, c = 0, fuerza = .2
  for (let i = 0; i < n; i++) { const t = i / S; if (i % 441 === 0) fuerza += (gente(t) - fuerza) * .18; const r = azar(); a += (r - a) * .12; b += (a - b) * .03; c += (r - c) * .35; const ola = 1 + .25 * Math.sin(t * 5.3) * Math.sin(t * 2.1); x[i] = ((a - b) * 1.1 + (c - a) * .25 * fuerza) * fuerza * ola }
  const suma = (t0, dur, f) => { const i0 = Math.round(t0 * S); for (let i = 0; i < dur * S; i++) if (i0 + i >= 0 && i0 + i < n) x[i0 + i] += f(i / S) }
  const golpe = (t, v, grave) => suma(t, .18, u => v * (Math.sin(6.283 * (grave - u * 260) * u) * Math.exp(-u * 26) + azar() * .5 * Math.exp(-u * 90)))
  const silbato = (t, dur) => suma(t, dur, u => .14 * Math.sin(6.283 * 2850 * u + 3 * Math.sin(6.283 * 38 * u)) * Math.min(1, u * 60, (dur - u) * 30))
  const toques = (de, a, en) => { for (const p of E.balon) if (p[4] && p[0] >= de && p[0] <= a) { if (p[4] === 'red') suma(en(p[0]), .5, u => azar() * .35 * Math.exp(-u * 9)); else golpe(en(p[0]), p[4] === 'cabeza' ? .45 : .6, p[4] === 'cabeza' ? 240 : 150) } }
  toques(0, d1, t => t); toques(R.de, R.a, t => d1 + (t - R.de) / R.velocidad)
  if (E.gol != null) silbato(E.gol + .35, .55)
  for (const c of [d1, d2]) suma(c - .16, .32, u => azar() * .16 * Math.sin(Math.PI * u / .32))
  let tope = 0; for (const v of x) tope = Math.max(tope, Math.abs(v))
  const k = .89 / (tope || 1), w = Buffer.alloc(44 + n * 2); w.write('RIFF'); w.writeUInt32LE(36 + n * 2, 4); w.write('WAVEfmt ', 8); w.writeUInt32LE(16, 16); w.writeUInt16LE(1, 20); w.writeUInt16LE(1, 22); w.writeUInt32LE(S, 24); w.writeUInt32LE(S * 2, 28); w.writeUInt16LE(2, 32); w.writeUInt16LE(16, 34); w.write('data', 36); w.writeUInt32LE(n * 2, 40)
  for (let i = 0; i < n; i++) w.writeInt16LE(Math.round(x[i] * k * 32767), 44 + i * 2)
  fs.writeFileSync(archivo, w)
}
