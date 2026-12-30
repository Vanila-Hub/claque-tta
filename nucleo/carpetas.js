// Las carpetas de los videos del calendario: publicar/<dia>/<plataforma>/<titulo>.mp4, con su texto al lado listo para pegar.
import fs from 'node:fs'
import path from 'node:path'
import { textoPara } from './publicar.js'
export const NOMBRES = { youtube: 'YouTube', tiktok: 'TikTok', instagram: 'Instagram' }
const hay = f => { try { return fs.statSync(f) } catch { return null } }, mismo = (a, b) => path.resolve(a).toLowerCase() === path.resolve(b).toLowerCase()
const limpio = v => String(v.titulo || v.nombre || '').replace(/[^\p{L}\d ._-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 60).replace(/[ .]+$/, '') || 'video'
/** Donde va cada copia. "ocupado": rutas de otros videos del mismo dia, para no pisarlas. */
export function destinos(base, d, v, sitios, ocupado = [], suyos = null) {
  const O = new Set(ocupado.map(f => path.resolve(f).toLowerCase())), n = limpio(v), dir = path.join(base, 'publicar', d.slice(0, 10)), en = x => sitios.map(s => [s, path.join(dir, NOMBRES[s], x + '.mp4')])
  for (let i = 1; ; i++) { const L = en(i > 1 ? `${n} (${i})` : n); if (!L.some(([, f]) => O.has(path.resolve(f).toLowerCase()) || suyos && [f, f.replace(/\.mp4$/, '.txt')].some(x => hay(x) && !suyos.some(s => mismo(s, x))))) return L } // lo que haya puesto ahi la persona no se pisa
}
/** Lo que se pega al subirlo. YouTube pide cada cosa en su casilla; las otras, todo junto. */
export const texto = (v, sitio, t = x => x) => sitio !== 'youtube' ? textoPara(v, sitio) : [[t('Título'), v.titulo || v.nombre], [t('Descripción'), v.descripcion], [t('Etiquetas'), (v.etiquetas ?? []).join(', ')]].filter(x => String(x[1] ?? '').trim()).map(([a, b]) => `${a.toUpperCase()}\n${String(b).trim()}`).join('\n\n')
/** Deja las carpetas como toca: mueve, copia y quita SOLO lo que hizo antes Clipper ("copias"). Devuelve { archivo, copias }. */
export function ordena({ base, dia, v, sitios, ocupado, t }) {
  const antes = v.copias ?? [], copias = []; let archivo = v.archivo; const L = destinos(base, dia, v, sitios, ocupado, [...antes, archivo ?? '']); if (!hay(archivo)) return { archivo, copias: antes }
  const suyo = antes.some(f => mismo(f, archivo)) || L.some(([, f]) => mismo(f, archivo)) // un video de antes de las carpetas se queda donde estaba
  const igual = (a, b) => { const x = hay(a), y = hay(b); return x && y && x.size === y.size && (x.ino === y.ino || Math.abs(x.mtimeMs - y.mtimeMs) < 5) }
  for (const [s, f] of L) {
    fs.mkdirSync(path.dirname(f), { recursive: true }); if (!mismo(f, archivo) && !igual(f, archivo)) { fs.rmSync(f, { force: true }); try { fs.linkSync(archivo, f) } catch { fs.copyFileSync(archivo, f); const m = hay(archivo); fs.utimesSync(f, m.atime, m.mtime) } } // el mismo archivo con otro nombre: no ocupa mas
    const x = f.replace(/\.mp4$/, '.txt'); fs.writeFileSync(x, '\ufeff' + texto(v, s, t).replace(/\r?\n/g, '\r\n') + '\r\n'); copias.push(f, x)
  }
  if (suyo) archivo = L[0][1]; const sobran = antes.filter(f => !copias.some(c => mismo(c, f))); for (const f of sobran) { try { fs.rmSync(f, { force: true }); let c = path.dirname(f); for (let i = 0; i < 2; i++, c = path.dirname(c)) fs.rmdirSync(c) } catch (e) { if (['EBUSY', 'EPERM', 'EACCES'].includes(e.code) && hay(f)) copias.push(f) } } // si esta abierto en otro programa, se quitara la proxima vez
  return { archivo, copias }
}
