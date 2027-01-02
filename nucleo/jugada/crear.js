// Pinta una "Jugada" (ui/jugada.html, con las ventanas ocultas de taller/crear.js) y le pone su sonido: grada, golpes, red y silbato. Lo usa la herramienta "jugada".
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { ff } from '../medios.js'
import { abre, pinta as dibuja } from '../taller/crear.js'
import { sonido } from './sonido.js'
/** Seis fotos del video y dos ventanas menos que esperar. */
export async function prueba(E) {
  const [w, h] = E.pantalla, k = 540 / Math.min(w, h), v = await abre({ ...E, pantalla: [w, h].map(x => 2 * Math.round(x * k / 2)) }), R = E.repeticion, d1 = E.directo, d2 = d1 + (R.a - R.de) / R.velocidad
  try { const T = [.4, (E.gol ?? d1) - .5, (E.gol ?? d1) + .4, d1 + (d2 - d1) * .3, d1 + (d2 - d1) * .65, d2 + 1.5]; return { foto: Buffer.from((await v.pide(`V.hoja(X, ${JSON.stringify(T)}, 3)`)).split(',')[1], 'base64') } } finally { v.w.destroy() }
}
export async function pinta(E, archivo, alHacer, fps = 30) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'clipper-jugada-')), mudo = d + '/v.mp4', son = d + '/s.wav'
  try { sonido(son, E); await dibuja(E, mudo, alHacer, fps); await ff(['-y', '-v', 'error', '-i', mudo, '-i', son, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', archivo]); fs.writeFileSync(archivo.replace(/\.mp4$/, '.json'), JSON.stringify(E)); return archivo } finally { await fs.promises.rm(d, { recursive: true, force: true, maxRetries: 8, retryDelay: 150 }).catch(() => {}) }
}
