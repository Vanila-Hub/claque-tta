// Sonidos reales de Openverse (Freesound, Wikimedia...): solo los que se pueden usar en un video, tambien si gana dinero. Sin cuenta.
import fs from 'node:fs'
import path from 'node:path'
const API = 'https://api.openverse.org/v1/audio/', CAB = { 'User-Agent': 'Clipper', Accept: 'application/json' }, EXT = { mp3: 1, ogg: 1, oga: 1, wav: 1, flac: 1, m4a: 1 }, LIBRES = ['cc0', 'pdm', 'by'], TOPE = 25e6
const dicho = new Map() // sin cuenta dejan pocas busquedas al dia: no se repite ninguna
const web = u => { try { const x = new URL(u); return x.protocol === 'https:' ? x : null } catch { return null } }
async function pide(u, baja) { const r = await baja(u, { headers: CAB, signal: AbortSignal.timeout(30000) }).catch(() => { throw Error('No hay conexion con el buscador de sonidos. Usa los incluidos: "importar" con "efecto:..."') }); if (r.status === 429) throw Error('Openverse ha cortado por hoy: sin cuenta deja unas 10 busquedas al dia. Usa los sonidos incluidos: "importar" con "efecto:..."'); if (!r.ok) throw Error('El buscador de sonidos no responde: ' + r.status); return r }
const ficha = r => ({ id: r.id, titulo: String(r.title ?? '').slice(0, 90), dur: +((r.duration ?? 0) / 1000).toFixed(2), autor: String(r.creator ?? '').slice(0, 60), licencia: r.license === 'by' ? 'CC BY: hay que nombrar al autor' : 'libre, sin nombrar a nadie', pagina: r.foreign_landing_url })
export async function busca({ texto, max_segundos, sin_credito }, baja = fetch) {
  const q = String(texto ?? '').trim().slice(0, 100); if (!q) throw Error('Falta "buscar": que sonido, en ingles. Por ejemplo "door creak"')
  const lic = sin_credito ? 'cc0,pdm' : LIBRES.join(','), k = lic + q.toLowerCase(); let L = dicho.get(k)
  if (!L) { const j = await (await pide(`${API}?${new URLSearchParams({ q, license: lic, page_size: '20', format: 'json' })}`, baja)).json(); L = (j.results ?? []).filter(r => !r.mature && LIBRES.includes(r.license) && EXT[r.filetype] && web(r.url)); dicho.set(k, L); for (const r of L) dicho.set(r.id, r) }
  return L.filter(r => !max_segundos || (r.duration ?? 0) / 1000 <= max_segundos).slice(0, 12).map(ficha)
}
/** Baja uno ya encontrado y apunta de quien es. Devuelve la ruta. */
export async function trae(id, dir, baja = fetch) {
  const r = dicho.get(String(id)); if (!r?.url) throw Error(`No conozco el sonido ${id}. Busca primero y usa un id de la lista`)
  const f = path.join(dir, `${String(r.title).normalize('NFD').replace(/[^\w-]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 40) || 'sonido'}-${String(r.id).slice(0, 8)}.${r.filetype}`)
  if (!fs.existsSync(f)) {
    const x = await pide(r.url, baja), L = []; let n = 0; for await (const c of x.body) { if ((n += c.length) > TOPE) throw Error('Ese sonido pesa demasiado: elige otro'); L.push(c) }
    fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(f, Buffer.concat(L)); fs.appendFileSync(path.join(dir, 'creditos.txt'), `${path.basename(f)}: ${String(r.attribution ?? r.creator ?? '').replace(/\s+/g, ' ')} ${r.foreign_landing_url ?? ''}\n`)
  }
  return { ruta: f, ...(r.license === 'by' && { credito: `"${r.title}" de ${r.creator} (CC BY ${r.license_version ?? ''}), ${r.foreign_landing_url}` }) }
}
