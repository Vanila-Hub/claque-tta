// "Comprobado" lo decide la app, no la IA: abre la pagina de cada dato y mira si existe y si habla de eso. Una IA pequena llego a inventarse el enlace entero.
import { lookup } from 'node:dns/promises'
import { isIP } from 'node:net'
const llano = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const DENTRO4 = /^(0|10|127)\.|^169\.254\.|^192\.168\.|^172\.(1[6-9]|2\d|3[01])\.|^100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.|^(22[4-9]|2[3-5]\d)\./
/** Direcciones de casa o del propio ordenador: ahi no se mira nunca. */
export const deCasa = ip => { const x = String(ip).toLowerCase().replace(/^::ffff:(?=\d+\.)/, ''); return isIP(x) === 4 ? DENTRO4.test(x) : !/^[23]/.test(x) }
const PORTADA = u => u.pathname.replace(/\/+$/, '') === '' && !u.search || /youtube\.com$/.test(u.hostname) && u.pathname === '/watch' && !u.searchParams.get('v'), FALSA = /(?<!\d)(12345678?9?0?|0{6,}|x{4,})(?!\d)|ejemplo|example/i
/** Las palabras y cifras que tendrian que salir en la pagina. Las cifras y los nombres valen en cualquier idioma. */
const pistas = d => { const s = String(d.dato ?? ''); return [...new Set([...(s.match(/\d[\d.,]*\d|\d{2,}/g) ?? []), ...(s.match(/\p{Lu}[\p{L}]{3,}/gu) ?? []), ...(llano(s).match(/[a-z]{7,}/g) ?? [])].map(x => llano(x).replace(/[.,]/g, '')))] }
async function abre(url, pide, resuelve) {
  let u = new URL(url); const corta = AbortSignal.timeout(9000)
  for (let i = 0; i < 5; i++) {
    if (u.protocol !== 'https:' && u.protocol !== 'http:' || u.port || u.username) return { raro: true }
    const casa = u.hostname.replace(/^\[|\]$/g, ''), ips = isIP(casa) ? [casa] : (await resuelve(casa)).map(x => x.address); if (!ips.length || ips.some(deCasa)) return { raro: true }
    const r = await pide(u, { redirect: 'manual', signal: corta, credentials: 'omit', headers: { 'User-Agent': 'Mozilla/5.0', Accept: 'text/html,application/pdf,*/*' } }); const va = r.status >= 300 && r.status < 400 && r.headers.get('location')
    if (va) { await r.body?.cancel(); u = new URL(va, u); continue }
    if (!r.ok || !/html|text|xml/.test(r.headers.get('content-type') ?? '')) { await r.body?.cancel(); return { estado: r.status } }
    let t = '', n = 0; const de = new TextDecoder(); for await (const c of r.body) { t += de.decode(c, { stream: true }); if ((n += c.length) > 3e6) break } return { estado: r.status, t, fin: u }
  }
  return { estado: 310 }
}
/** null si vale; si no, por que. "duda": no se puede saber (la pagina no se deja leer): no se acusa, pero tampoco cuenta como comprobado. */
export async function mira(d, { pide = fetch, resuelve = h => lookup(h, { all: true }) } = {}) {
  let u; try { u = new URL(d.url) } catch { return { mal: 'no tiene enlace' } }
  if (PORTADA(u)) return { mal: 'el enlace es la portada de la web, no la pagina donde lo dice' }; if (FALSA.test(u.href)) return { mal: 'ese enlace parece inventado' }
  let r; try { r = await abre(u, pide, resuelve) } catch (e) { return /ENOTFOUND/.test(e.code ?? e.cause?.code ?? '') ? { mal: 'esa web no existe' } : { duda: 'la pagina no ha contestado' } }
  if (r.raro) return { mal: 'ese enlace no es de una web publica' }; if (r.estado === 404 || r.estado === 410) return { mal: 'esa pagina no existe' }; if (r.t == null) return { duda: 'la pagina no se deja leer desde aqui' }
  const T = llano(r.t.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ')), TT = T.replace(/(\d)[.,](?=\d)/g, '$1'), P = pistas(d), k = P.filter(p => TT.includes(p)).length; if (T.trim().length < 400) return { duda: 'la pagina no se deja leer desde aqui' }
  const C = [...new Set((String(d.dato).replace(/(\d)[.,](?=\d)/g, '$1').match(/\d{2,}/g) ?? []))]; if (C.length && C.filter(c => TT.includes(c)).length < C.length / 2) return { mal: `en esa pagina no salen esas cifras (${C.filter(c => !TT.includes(c)).join(', ')})` }
  return P.length && !k ? { mal: 'esa pagina no habla de eso' } : null
}
/** Cambia "comprobado" por lo que se ha visto de verdad. Devuelve los que hay que arreglar. */
export async function verifica(datos, o) { const M = await Promise.all(datos.map(d => d.mirado === d.url + d.dato ? null : mira(d, o).then(r => [d, r]))), mal = []; for (const [d, r] of M.filter(Boolean)) { d.mirado = d.url + d.dato; delete d.pega; if (r) { d.comprobado = false; d.pega = r.mal ?? r.duda; if (r.mal) d.mala = true } else delete d.mala } for (const d of datos) if (d.mala) mal.push(`${d.id}: ${d.pega}`); return mal }
