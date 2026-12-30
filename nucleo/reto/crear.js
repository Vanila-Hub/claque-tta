// Pinta un "Reto de ritmo" (ui/reto.html, con las ventanas ocultas de taller/crear.js), hace su cancion o sigue la del usuario, y lo junta en un video. Lo usa la herramienta "reto".
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { analizarAudio, ff } from '../medios.js'
import { bandas } from '../musica.js'
import { abre, pinta as dibuja } from '../taller/crear.js'
import { examen, golpes, partitura, repasa } from './ficha.js'
import { cancion } from './musica.js'
/** Cambios sueltos: lo de fuera se sustituye y "niveles" puede ser {"2":{...}}. */
export const cambia = (B, { niveles, ...mas }) => { const E = { ...structuredClone(B), ...mas }; if (Array.isArray(niveles)) E.niveles = niveles; else for (const [n, v] of Object.entries(niveles ?? {})) { if (!E.niveles[n - 1]) throw Error(`No hay nivel ${n}: hay ${E.niveles.length}`); E.niveles[n - 1] = { ...E.niveles[n - 1], ...v } } return E }
/** La cancion del usuario: su compas, donde empieza y que casillas pegan. */
export async function escucha(E0, m, desde) {
  const a = await analizarAudio(m), r = a.ritmo; if (!r) throw Error('A esa cancion no se le encuentra el compas: usa otra, o quita "medio" y Clipper hace la musica'); let p = r.pulso; while (60 / p > 150) p *= 2; while (60 / p < 75) p /= 2
  const E = repasa({ ...E0, pulso: p, bpm: undefined }), pide = Number(desde), quiere = Number.isFinite(pide) ? pide : Math.max(0, (a.subidon ?? 0) - E.niveles[0].dur), ini = r.primer_pulso + Math.max(0, Math.round((quiere - r.primer_pulso) / p)) * p; if (ini + E.dur > m.dur + .05) throw Error(`Desde el segundo ${ini.toFixed(1)} solo quedan ${(m.dur - ini).toFixed(0)} s de cancion y el reto dura ${E.dur.toFixed(0)}: baja "desde" o quita "compases"`)
  const n = Math.round(E.dur / (p / 4)), B = await bandas(m.ruta, { desde: ini, dur: E.dur, n: 8, ritmo: 50 }); return { ...E, fuerza: golpes(B, 0, p / 4, n), son: { ruta: m.ruta, desde: ini } }
}
/** Una foto por nivel y lo que falta. */
export async function prueba(E) {
  const [w, h] = E.pantalla, k = 540 / Math.min(w, h), v = await abre({ ...E, pantalla: [w, h].map(x => 2 * Math.round(x * k / 2)) }), P = partitura(E)
  try { const T = [.6, ...E.niveles.map(n => { const L = P.filter(x => x.t >= n.de + n.dur * .3 && x.t < n.de + n.dur); return (L.find(x => x.tipo !== 'nota') ?? L[0] ?? { t: n.de + 1 }).t + .02 }), E.dur - .8]; return { faltan: examen(E), foto: Buffer.from((await v.pide(`V.hoja(X, ${JSON.stringify(T)}, 4)`)).split(',')[1], 'base64') } } finally { v.w.destroy() }
}
/** El video entero, con su musica dentro: asi nadie puede descuadrarla de las notas. */
export async function pinta(E, archivo, alHacer, fps = 60) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'clipper-reto-')), mudo = d + '/v.mp4', son = d + '/s.wav'
  try { await Promise.all([dibuja(E, mudo, alHacer, fps), E.son ? ff(['-y', '-v', 'error', '-ss', String(E.son.desde), '-t', String(E.dur), '-i', E.son.ruta, '-vn', '-af', `afade=t=out:st=${E.dur - 1.2}:d=1.2`, '-ar', '44100', '-ac', '2', son]) : cancion(son, E)]); await ff(['-y', '-v', 'error', '-i', mudo, '-i', son, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', archivo]); fs.writeFileSync(archivo.replace(/\.mp4$/, '.json'), JSON.stringify(E)); return archivo } finally { await fs.promises.rm(d, { recursive: true, force: true, maxRetries: 8, retryDelay: 150 }).catch(() => {}) }
}
