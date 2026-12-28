// Clipper se pone al dia solo: mira si hay version nueva en GitHub, la baja por detras, comprueba que llego entera y la instala al reiniciar o al cerrar.
import { spawn } from 'node:child_process'
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
export const REPO = 'Vanila-Hub/claque-tta'
/** ¿a es mas nueva que b? */
export const masNueva = (a, b) => { const n = v => String(v).replace(/^v/, '').split('-')[0].split('.').map(x => +x || 0), [x, y] = [n(a), n(b)]; for (let i = 0; i < 3; i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) > (y[i] ?? 0); return false }
const huella = f => new Promise((si, no) => { const h = crypto.createHash('sha256'); fs.createReadStream(f).on('data', d => h.update(d)).on('end', () => si(h.digest('hex'))).on('error', no) })
export class Actualizador {
  /** estado: quieta | mirando | bajando | lista | al-dia | mal */
  constructor({ dir, version, api = 'https://api.github.com', origen = 'https://github.com', avisa = () => {}, lanza = (f, a) => spawn(f, a, { detached: true, stdio: 'ignore' }) }) { Object.assign(this, { dir: path.join(dir, 'actualizacion'), version, api, origen, avisa, lanza }); this.f = path.join(dir, 'actualizacion.json'); this.e = { estado: 'quieta', version }; this.sola = this.#lee().sola !== false }
  #lee() { try { return JSON.parse(fs.readFileSync(this.f, 'utf8')) } catch { return {} } }
  #pon(x) { this.e = { ...this.e, ...x }; this.avisa(this.ver()) }
  ver() { return { ...this.e, sola: this.sola } }
  ajusta(si) { this.sola = !!si; fs.writeFileSync(this.f, JSON.stringify({ ...this.#lee(), sola: this.sola })); if (!si) this.corte?.abort(); this.avisa(this.ver()); return this.ver() }
  /** Mira y, si hay algo nuevo, lo baja. Dos a la vez son la misma. */
  mira({ aMano = false } = {}) { return this.va ??= this.#mira(aMano).catch(e => { if (this.e.estado !== 'lista') this.#pon({ estado: e.name === 'AbortError' ? 'quieta' : 'mal', porque: e.message }) }).then(() => this.ver()).finally(() => { this.va = null }) }
  async #mira(aMano) {
    if (!aMano && !this.sola) return; if (this.e.estado !== 'lista') this.#pon({ estado: 'mirando', porque: null })
    const v = await this.#ultima(), nueva = String(v.tag_name ?? '').replace(/^v/, ''); if (!/^\d+\.\d+\.\d+$/.test(nueva) || !masNueva(nueva, this.version)) { this.#limpia(); return this.#pon({ estado: 'al-dia', nueva: null }) }
    // el instalador debería llamarse con la versión de la etiqueta, pero las 0.12.8 y 0.12.9 salieron como 0.12.7: si no está con su nombre, se toma el que haya
    const a = (v.assets ?? []).find(x => x.name === `Clipper-Instalar-${nueva}.exe`) ?? (v.assets ?? []).find(x => /^Clipper-Instalar-[\d.]+\.exe$/.test(x.name)), sello = /^sha256:([0-9a-f]{64})$/.exec(a?.digest ?? '')?.[1]; if (!a || !sello || !String(a.browser_download_url).startsWith(`${this.origen}/${REPO}/releases/download/`)) throw Error('La versión nueva aún no está completa')
    const f = path.join(this.dir, a.name); if (this.e.estado === 'lista' && this.e.nueva === nueva) return
    this.#limpia(a.name); fs.mkdirSync(this.dir, { recursive: true }); if (!(fs.existsSync(f) && await huella(f) === sello)) await this.#baja(a, f, sello, nueva)
    this.archivo = f; this.sello = sello; this.#pon({ estado: 'lista', nueva, hecho: 100 })
  }
  /** La ultima version. La API de GitHub solo deja 60 consultas por hora y conexion (con una VPN se comparten): si no contesta, se saca de la pagina de descargas. */
  async #ultima() {
    const pide = (u, o = {}) => fetch(u, { headers: { 'User-Agent': 'Clipper', ...(u.startsWith(this.api + '/repos/') && { Accept: 'application/vnd.github+json' }) }, signal: AbortSignal.timeout(20000), ...o }).catch(() => { throw Error('No hay conexión con GitHub') })
    const r = await pide(`${this.api}/repos/${REPO}/releases/latest`); if (r.ok) return r.json(); const no = () => Error('GitHub no ha respondido. Prueba en un rato'), W = `${this.origen}/${REPO}/releases`
    const p = await pide(W + '/latest', { redirect: 'manual' }), tag = /\/releases\/tag\/(v\d+\.\d+\.\d+)$/.exec(p.headers.get('location') ?? '')?.[1]; if (!tag) throw no(); if (!masNueva(tag, this.version)) return { tag_name: tag }
    // los nombres de los archivos salen de la página de la versión: el instalador puede no llevar la versión de la etiqueta
    const u = `${W}/download/${tag}/`, e = await pide(`${W}/releases/expanded_assets/${tag}`).catch(() => null), nombres = e?.ok ? [...new Set((await e.text()).matchAll(/Clipper-Instalar-[\d.]+\.exe/g))].map(x => x[0]) : [], name = nombres.find(x => x === `Clipper-Instalar-${tag.slice(1)}.exe`) ?? nombres[0]; if (!name) throw no()
    const h = await pide(u + 'SHA256.txt'), sello = h.ok && (await h.text()).split('\n').map(l => l.trim().split(/\s+\*?/)).find(([x, n]) => n === name && /^[0-9a-f]{64}$/i.test(x))?.[0], c = await pide(u + name, { method: 'HEAD' }), size = +c.headers.get('content-length'); if (!sello || !c.ok || !size) throw no()
    return { tag_name: tag, assets: [{ name, size, digest: 'sha256:' + sello.toLowerCase(), browser_download_url: u + name }] }
  }
  async #baja(a, f, sello, nueva) {
    const parte = f + '.parte'; let ya = fs.existsSync(parte) ? fs.statSync(parte).size : 0; if (ya >= a.size) { fs.rmSync(parte); ya = 0 } this.corte = new AbortController(); this.#pon({ estado: 'bajando', nueva, hecho: Math.floor(ya / a.size * 100) })
    const r = await fetch(a.browser_download_url, { headers: { 'User-Agent': 'Clipper', ...(ya && { Range: `bytes=${ya}-` }) }, signal: this.corte.signal }); if (!r.ok) throw Error('GitHub no ha respondido. Prueba en un rato'); if (r.status !== 206) ya = 0
    const s = fs.createWriteStream(parte, { flags: ya ? 'a' : 'w' }); try { for await (const c of r.body) { if ((ya += c.length) > a.size) throw Error('La descarga no cuadra'); if (!s.write(c)) await new Promise(k => s.once('drain', k)); const h = Math.floor(ya / a.size * 100); if (h !== this.e.hecho) this.#pon({ hecho: h }) } } finally { await new Promise(k => s.end(k)) }
    if (await huella(parte) !== sello) { fs.rmSync(parte); throw Error('La descarga llegó dañada. Se volverá a intentar') } fs.renameSync(parte, f)
  }
  #limpia(menos) { try { for (const n of fs.readdirSync(this.dir)) if (!menos || !n.startsWith(menos)) fs.rmSync(path.join(this.dir, n), { force: true }) } catch {} }
  /** Lanza el instalador sin preguntas. Se comprueba otra vez: ha podido pasar un dia desde que se bajo. */
  async instala({ abrir = true } = {}) { if (this.e.estado !== 'lista') throw Error('Todavía no hay ninguna versión lista'); if (!fs.existsSync(this.archivo) || await huella(this.archivo) !== this.sello) { this.#limpia(); this.#pon({ estado: 'quieta' }); throw Error('La descarga llegó dañada. Se volverá a intentar') } return this.#lanza(abrir) }
  /** Al cerrar la ventana no se puede esperar: se lanza con lo comprobado al bajar. */
  alCerrar() { if (this.sola && this.e.estado === 'lista' && !this.lanzado && fs.existsSync(this.archivo)) this.#lanza(false) }
  #lanza(abrir) { this.lanzado = true; const p = this.lanza(this.archivo, ['--updated', '/S', ...(abrir ? ['--force-run'] : [])]); return new Promise((si, no) => { const mal = () => { this.lanzado = false; no(Error('Windows no ha dejado instalarla. Descárgala desde la página de Clipper')) }; if (!p?.once) return si(true); p.once('error', mal); p.once('spawn', () => { p.unref(); si(true) }) }) }
}
