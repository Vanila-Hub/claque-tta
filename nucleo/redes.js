// TikTok e Instagram. Como youtube.js: las claves y el pase se guardan cifrados por el sistema y solo se publica lo que la persona aprueba.
// TikTok: sin que TikTok revise la app, solo deja mandar el video como borrador a la bandeja de la persona, que lo publica desde el movil.
// Instagram: subir un archivo del ordenador solo se puede con "Facebook Login for Business": cuenta profesional enlazada a una pagina.
import crypto from 'node:crypto'
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
const falla = m => { throw Error(m) }, espera = ms => new Promise(r => setTimeout(r, ms)), TROZO = 10 * 1024 * 1024, ENTERO = 64 * 1024 * 1024
const PAGINA = t => `<!doctype html><meta charset="utf-8"><title>Clipper</title><style>body{margin:0;height:100vh;display:grid;place-items:center;background:#0b0d10;color:#d7dae0;font:18px system-ui}</style><p>${t}</p>`

class Cuenta {
  constructor(nombre, { dir, cifrar, descifrar, casa, pausa = 4000 }, suya) {
    Object.assign(this, { cifrar, descifrar, pausa, casa: { ...suya, ...casa } }); this.f = path.join(dir, nombre + '.json'); this.d = {}
    try { const j = JSON.parse(fs.readFileSync(this.f, 'utf8')), abre = x => x ? JSON.parse(descifrar(x)) : null; this.d = { canal: j.canal ?? null, app: abre(j.app), pase: abre(j.pase) } } catch {}
  }
  estado() { return { lista: !!this.d.app, conectada: !!this.d.pase, canal: this.d.canal ?? null, esperando: !!this.srv } }
  guarda() { const c = x => x ? this.cifrar(JSON.stringify(x)) : null; fs.writeFileSync(this.f, JSON.stringify({ canal: this.d.canal ?? null, app: c(this.d.app), pase: c(this.d.pase) }), { mode: 0o600 }) }
  olvida() { this.d = { ...this.d, pase: null, canal: null }; this.guarda() }
  /** fetch que dice claro que no hay internet. */
  async pide(u, o = {}) { try { return await fetch(u, { signal: AbortSignal.timeout(o.largo ?? 30000), ...o }) } catch (e) { if (o.signal?.aborted) throw Error('cancelada'); falla(`Sin conexión con ${this.casaNombre}. Mira tu internet`) } }
}

const TIKTOK = { entrar: 'https://www.tiktok.com/v2/auth/authorize/', api: 'https://open.tiktokapis.com/v2' }
const DE_TIKTOK = { spam_risk_too_many_pending_share: 'TikTok ya tiene 5 borradores tuyos sin publicar. Publícalos o bórralos en el móvil', spam_risk_user_banned_from_posting: 'TikTok no deja publicar a esa cuenta', spam_risk_too_many_posts: 'TikTok no deja mandar más vídeos hoy. Prueba mañana', scope_not_authorized: 'Falta el permiso para subir vídeos a TikTok. Vuelve a conectar', access_token_invalid: 'El permiso de TikTok ha caducado. Vuelve a conectar la cuenta', rate_limit_exceeded: 'TikTok pide esperar un momento. Vuelve a intentarlo', duration_check_failed: 'TikTok no acepta un vídeo de esa duración', file_format_check_failed: 'TikTok no acepta ese formato de vídeo' }
export class TikTok extends Cuenta {
  casaNombre = 'TikTok'
  constructor(o) { super('tiktok', o, TIKTOK); this.abrir = o.abrir; this.corto = null }
  /** Las dos claves de la app que la persona crea en developers.tiktok.com. */
  ponApp({ id, clave } = {}) { id = String(id ?? '').trim(); clave = String(clave ?? '').trim(); if (!/^[\w-]{8,64}$/.test(id) || !/^[\w-]{8,128}$/.test(clave)) falla('Copia las dos claves tal como las da TikTok'); this.d = { app: { id, clave }, pase: null, canal: null }; this.corto = null; this.guarda(); return this.estado() }
  async conectar() {
    const app = this.d.app ?? falla('Faltan las claves de TikTok'); this.cancelar(); const verifica = crypto.randomBytes(48).toString('hex'), sello = crypto.randomBytes(24).toString('hex'); let srv, t
    try {
      const { codigo, vuelta } = await new Promise((ok, mal) => {
        srv = this.srv = http.createServer((q, r) => {
          const u = new URL(q.url, 'http://127.0.0.1'), p = u.searchParams; if (u.pathname !== '/callback/' || p.get('state') !== sello) { r.writeHead(404); return r.end() }
          const si = !p.get('error') && p.get('code'); r.writeHead(200, { 'content-type': 'text/html; charset=utf-8', connection: 'close' }); r.end(PAGINA(si ? 'Listo. Ya puedes volver a Clipper.' : 'No se ha conectado. Puedes cerrar esta página.')); if (si) ok({ codigo: p.get('code'), vuelta: `http://127.0.0.1:${srv.address().port}/callback/` }); else mal(Error('No has dado permiso a Clipper'))
        }); srv.mal = mal; srv.on('error', mal)
        // TikTok quiere el reto en hexadecimal, no en base64url como los demas
        srv.listen(0, '127.0.0.1', () => { const u = new URL(this.casa.entrar); for (const [k, v] of Object.entries({ client_key: app.id, scope: 'video.upload', redirect_uri: `http://127.0.0.1:${srv.address().port}/callback/`, response_type: 'code', state: sello, code_challenge: crypto.createHash('sha256').update(verifica).digest('hex'), code_challenge_method: 'S256' })) u.searchParams.set(k, v); Promise.resolve(this.abrir(u.href)).catch(mal) }); t = setTimeout(() => mal(Error('Ha pasado mucho tiempo. Vuelve a pulsar Conectar')), 300000)
      })
      const j = await this.#pase({ code: codigo, code_verifier: verifica, redirect_uri: vuelta, grant_type: 'authorization_code' }); if (!String(j.scope ?? '').split(',').includes('video.upload')) falla('Falta el permiso para subir vídeos a TikTok. Vuelve a conectar'); this.d.canal = null; this.guarda(); return this.estado()
    } finally { clearTimeout(t); srv?.close(); srv?.closeIdleConnections?.(); if (this.srv === srv) this.srv = null }
  }
  cancelar() { this.srv?.mal(Error('Cancelado')); this.srv = null; return this.estado() }
  async #pase(datos) {
    const a = this.d.app, r = await this.pide(this.casa.api + '/oauth/token/', { method: 'POST', body: new URLSearchParams({ client_key: a.id, client_secret: a.clave, ...datos }) }), j = await r.json().catch(() => ({}))
    if (!r.ok || !j.access_token) { if (j.error === 'invalid_grant' && datos.refresh_token) { this.corto = null; this.olvida(); falla('El permiso de TikTok ha caducado. Vuelve a conectar la cuenta') } falla('TikTok: ' + String(j.error_description ?? j.error ?? r.status).slice(0, 200)) }
    this.corto = { x: j.access_token, hasta: Date.now() + ((j.expires_in ?? 3600) - 120) * 1000 }; this.d.pase = { largo: j.refresh_token }; this.guarda(); return j // cada vez da un pase largo nuevo y el anterior muere
  }
  async #llama(ruta, cuerpo, signal) {
    if (!this.d.pase) falla('Conecta tu cuenta de TikTok'); if (!this.corto || Date.now() > this.corto.hasta) await this.#pase({ refresh_token: this.d.pase.largo, grant_type: 'refresh_token' })
    const r = await this.pide(this.casa.api + ruta, { method: 'POST', signal, headers: { authorization: 'Bearer ' + this.corto.x, 'content-type': 'application/json; charset=UTF-8' }, body: JSON.stringify(cuerpo) }), j = await r.json().catch(() => ({}))
    if (!r.ok || j.error?.code && j.error.code !== 'ok') { const c = j.error?.code; if (c === 'access_token_invalid') this.corto = null; falla(DE_TIKTOK[c] ?? 'TikTok: ' + String(j.error?.message || c || r.status).slice(0, 200)) } return j.data ?? {}
  }
  async salir() { const a = this.d.app, k = this.corto?.x; this.corto = null; this.olvida(); if (a && k) await this.pide(this.casa.api + '/oauth/revoke/', { method: 'POST', body: new URLSearchParams({ client_key: a.id, client_secret: a.clave, token: k }) }).catch(() => {}); return this.estado() }
  /** Manda el video a la bandeja de la persona; lo publica ella desde la app. */
  async subir({ archivo, signal, alProgreso = () => {} }) {
    const n = fs.statSync(archivo).size, trozo = n <= ENTERO ? n : TROZO, cuantos = Math.floor(n / trozo)
    const d = await this.#llama('/post/publish/inbox/video/init/', { source_info: { source: 'FILE_UPLOAD', video_size: n, chunk_size: trozo, total_chunk_count: cuantos } }, signal)
    const u = new URL(d.upload_url ?? falla('TikTok no ha dado sitio para la subida')); if (this.casa.api === TIKTOK.api && !(u.protocol === 'https:' && /\.tiktokapis\.com$/.test(u.hostname))) falla('TikTok no ha dado sitio para la subida')
    const h = await fs.promises.open(archivo, 'r'); try {
      for (let i = 0; i < cuantos; i++) { const de = i * trozo, a = i === cuantos - 1 ? n : de + trozo, b = Buffer.alloc(a - de); await h.read(b, 0, b.length, de)
        const r = await this.pide(u, { method: 'PUT', signal, largo: 600000, headers: { 'content-type': 'video/mp4', 'content-range': `bytes ${de}-${a - 1}/${n}` }, body: b }); if (!r.ok && r.status !== 206) falla('TikTok ha cortado la subida. Vuelve a intentarlo'); alProgreso(a / n) }
    } finally { await h.close() }
    for (let i = 0; i < 60; i++) { const s = await this.#llama('/post/publish/status/fetch/', { publish_id: d.publish_id }, signal); if (['SEND_TO_USER_INBOX', 'PUBLISH_COMPLETE'].includes(s.status)) return { id: d.publish_id }; if (s.status === 'FAILED') falla(DE_TIKTOK[s.fail_reason] ?? 'TikTok no ha aceptado el vídeo: ' + s.fail_reason); await espera(this.pausa) }
    return { id: d.publish_id } // sigue procesando: llegara a la bandeja
  }
}

const META = { api: 'https://graph.facebook.com', subida: 'https://rupload.facebook.com' }
export class Instagram extends Cuenta {
  casaNombre = 'Instagram'
  constructor(o) { super('instagram', o, META) }
  async #pide(ruta, { token, datos, metodo = 'GET', signal } = {}) {
    const u = new URL(this.casa.api + ruta), o = { method: metodo, signal, headers: token ? { authorization: 'Bearer ' + token } : {} }
    if (datos) { if (metodo === 'GET') for (const [k, v] of Object.entries(datos)) u.searchParams.set(k, v); else o.body = new URLSearchParams(datos) }
    const r = await this.pide(u, o), j = await r.json().catch(() => ({})); if (r.ok && !j.error) return j
    if (j.error?.code === 190) falla('El permiso de Instagram ha caducado. Vuelve a conectar la cuenta'); falla('Instagram: ' + String(j.error?.error_user_msg ?? j.error?.message ?? r.status).slice(0, 250))
  }
  /** App id, clave y un pase corto del Explorador de la API Graph: se cambian por el pase de la pagina, que no caduca. */
  async conectar({ id, clave, token } = {}) {
    id = String(id ?? '').trim(); clave = String(clave ?? '').trim(); token = String(token ?? '').trim(); if (!/^\d{8,20}$/.test(id) || !/^[0-9a-f]{20,64}$/i.test(clave) || token.length < 40) falla('Copia los tres datos tal como los da Meta')
    const largo = (await this.#pide('/oauth/access_token', { datos: { grant_type: 'fb_exchange_token', client_id: id, client_secret: clave, fb_exchange_token: token } })).access_token ?? falla('Meta no ha dado el permiso. Genera otro pase y vuelve a intentarlo')
    const paginas = (await this.#pide('/me/accounts', { token: largo, datos: { fields: 'name,access_token,instagram_business_account{id,username}' } })).data ?? []
    const p = paginas.find(p => p.instagram_business_account && p.access_token) ?? falla('No veo ninguna cuenta profesional de Instagram enlazada a tus páginas de Facebook'), ig = p.instagram_business_account
    this.d = { app: { id }, pase: { x: p.access_token, ig: ig.id }, canal: ig.username ? '@' + ig.username : p.name }; this.guarda(); return this.estado()
  }
  cancelar() { return this.estado() }
  async salir() { this.olvida(); return this.estado() }
  /** Publica un Reel ahora mismo: Instagram no deja programarlo. */
  async subir({ archivo, texto = '', ia = true, signal, alProgreso = () => {} }) {
    const { x: token, ig } = this.d.pase ?? falla('Conecta tu cuenta de Instagram'), n = fs.statSync(archivo).size
    const c = await this.#pide(`/${ig}/media`, { token, metodo: 'POST', signal, datos: { media_type: 'REELS', upload_type: 'resumable', caption: String(texto).slice(0, 2200), ...(ia && { is_ai_generated: 'true' }) } })
    const u = new URL(c.uri ?? `${this.casa.subida}/ig-api-upload/v23.0/${c.id}`); if (u.origin !== new URL(this.casa.subida).origin) falla('Instagram no ha dado sitio para la subida')
    const r = await this.pide(u, { method: 'POST', signal, largo: 600000, headers: { authorization: 'OAuth ' + token, offset: '0', file_size: String(n) }, body: await fs.promises.readFile(archivo) }); if (!r.ok) falla('Instagram ha cortado la subida. Vuelve a intentarlo'); alProgreso(.7)
    for (let i = 0; ; i++) { const s = await this.#pide('/' + c.id, { token, signal, datos: { fields: 'status_code,status' } }); if (s.status_code === 'FINISHED') break; if (['ERROR', 'EXPIRED'].includes(s.status_code)) falla('Instagram no ha aceptado el vídeo: ' + String(s.status ?? s.status_code).slice(0, 200)); if (i >= 75) falla('Instagram tarda demasiado en preparar el vídeo. Vuelve a intentarlo'); await espera(this.pausa) }
    const p = await this.#pide(`/${ig}/media_publish`, { token, metodo: 'POST', signal, datos: { creation_id: c.id } }); alProgreso(1); return { id: p.id ?? falla('Instagram no ha confirmado la publicación. Míralo en la app antes de repetir') }
  }
}
