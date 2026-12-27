// Subir videos al canal de la persona. Entra en Google desde su navegador (OAuth para apps de escritorio, con PKCE): Clipper nunca ve la contrasena.
// Solo pide permiso para subir. El pase se guarda cifrado por el sistema; si no se puede cifrar, dura lo que la app abierta.
import crypto from 'node:crypto'
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
const falla = m => { throw Error(m) }, b64 = b => b.toString('base64url'), espera = s => new Promise(r => setTimeout(r, s * 1000))
const PERMISO = 'https://www.googleapis.com/auth/youtube.upload', TROZO = 8 * 1024 * 1024
const CASA = { entrar: 'https://accounts.google.com/o/oauth2/v2/auth', pase: 'https://oauth2.googleapis.com/token', salir: 'https://oauth2.googleapis.com/revoke', subir: 'https://www.googleapis.com/upload/youtube/v3/videos' }
/** Lo que YouTube contesta al fallar, dicho claro. */
const MOTIVOS = { quotaExceeded: 'YouTube no deja subir más vídeos hoy desde Clipper. Prueba mañana', uploadLimitExceeded: 'Tu canal ha llegado al máximo de vídeos por día. Prueba mañana', youtubeSignupRequired: 'Esa cuenta no tiene canal de YouTube. Créalo y vuelve a conectar', invalidTitle: 'YouTube no acepta ese título', invalidDescription: 'YouTube no acepta esa descripción', invalidTags: 'YouTube no acepta esas etiquetas', invalidPublishAt: 'YouTube no acepta esa fecha' }
const PAGINA = t => `<!doctype html><meta charset="utf-8"><title>Clipper</title><style>body{margin:0;height:100vh;display:grid;place-items:center;background:#0b0d10;color:#d7dae0;font:18px system-ui}</style><p>${t}</p>`
export class YouTube {
  /** abrir(url): el navegador de la persona. fabrica: acceso de Clipper que va con el instalador, si lo hay. casa: otros servidores, para las pruebas. */
  constructor({ dir, cifrar, descifrar, abrir, fabrica, casa }) {
    Object.assign(this, { cifrar, descifrar, abrir, casa: { ...CASA, ...casa } }); this.f = path.join(dir, 'youtube.json'); this.fabrica = fabrica ?? null; this.d = {}; this.corto = null
    try { const j = JSON.parse(fs.readFileSync(this.f, 'utf8')), abre = x => x ? JSON.parse(descifrar(x)) : null; this.d = { canal: j.canal ?? null, app: abre(j.app), pase: abre(j.pase) } } catch {}
  }
  get #app() { return this.d.app ?? this.fabrica }
  estado() { return { lista: !!this.#app, conectada: !!(this.#app && this.d.pase), canal: this.d.canal ?? null, esperando: !!this.srv } }
  #guarda() { const c = x => x ? this.cifrar(JSON.stringify(x)) : null; fs.writeFileSync(this.f, JSON.stringify({ canal: this.d.canal ?? null, app: c(this.d.app), pase: c(this.d.pase) }), { mode: 0o600 }) }
  /** El archivo que da Google al crear un acceso de escritorio (client_secret_….json). */
  ponApp(f) {
    let j; try { if (fs.statSync(f).size > 20000) throw 0; j = JSON.parse(fs.readFileSync(f, 'utf8')) } catch { falla('Ese no es el archivo de acceso de Google') }
    if (j?.web) falla('Ese acceso es para una web. En Google elige el tipo "App de escritorio"'); const a = j?.installed; if (!/\.apps\.googleusercontent\.com$/.test(a?.client_id ?? '')) falla('Ese no es el archivo de acceso de Google')
    this.d = { app: { id: a.client_id, clave: a.client_secret ?? '' }, pase: null, canal: null }; this.corto = null; this.#guarda(); return this.estado()
  }
  /** Abre Google en el navegador y espera a que la persona acepte. */
  async conectar() {
    const app = this.#app ?? falla('Falta el acceso de Google de Clipper'); this.cancelar(); const verifica = b64(crypto.randomBytes(48)), sello = b64(crypto.randomBytes(24)); let srv, t
    try {
      const { codigo, vuelta } = await new Promise((ok, mal) => {
        srv = this.srv = http.createServer((q, r) => {
          const u = new URL(q.url, 'http://127.0.0.1'), p = u.searchParams; if (u.pathname !== '/' || p.get('state') !== sello) { r.writeHead(404); return r.end() }
          const si = !p.get('error') && p.get('code'); r.writeHead(200, { 'content-type': 'text/html; charset=utf-8', connection: 'close' }); r.end(PAGINA(si ? 'Listo. Ya puedes volver a Clipper.' : 'No se ha conectado. Puedes cerrar esta página.')); if (si) ok({ codigo: p.get('code'), vuelta: `http://127.0.0.1:${srv.address().port}` }); else mal(Error('No has dado permiso a Clipper'))
        }); srv.mal = mal; srv.on('error', mal)
        srv.listen(0, '127.0.0.1', () => { const u = new URL(this.casa.entrar); for (const [k, v] of Object.entries({ client_id: app.id, redirect_uri: `http://127.0.0.1:${srv.address().port}`, response_type: 'code', scope: PERMISO, state: sello, code_challenge: b64(crypto.createHash('sha256').update(verifica).digest()), code_challenge_method: 'S256', access_type: 'offline', prompt: 'consent select_account' })) u.searchParams.set(k, v); Promise.resolve(this.abrir(u.href)).catch(mal) }); t = setTimeout(() => mal(Error('Ha pasado mucho tiempo. Vuelve a pulsar Conectar')), 300000)
      })
      const j = await this.#pase({ code: codigo, code_verifier: verifica, redirect_uri: vuelta, grant_type: 'authorization_code' }); if (!String(j.scope ?? '').split(' ').includes(PERMISO)) falla('Falta marcar el permiso para subir vídeos. Vuelve a conectar y márcalo'); if (!j.refresh_token) falla('Google no ha dado el permiso completo. Vuelve a conectar')
      this.d = { ...this.d, pase: { largo: j.refresh_token }, canal: null }; this.#guarda(); return this.estado()
    } finally { clearTimeout(t); srv?.close(); srv?.closeIdleConnections?.(); if (this.srv === srv) this.srv = null }
  }
  cancelar() { this.srv?.mal(Error('Cancelado')); this.srv = null; return this.estado() }
  async #pase(datos) {
    const a = this.#app, r = await fetch(this.casa.pase, { method: 'POST', signal: AbortSignal.timeout(30000), body: new URLSearchParams({ client_id: a.id, ...(a.clave && { client_secret: a.clave }), ...datos }) }).catch(() => falla('Sin conexión con Google. Mira tu internet')), j = await r.json().catch(() => ({}))
    if (!r.ok) { if (j.error === 'invalid_grant') { this.d.pase = null; this.corto = null; this.#guarda(); falla('El permiso de YouTube ha caducado. Vuelve a conectar la cuenta') } falla('Google: ' + (j.error_description ?? j.error ?? r.status)) }
    this.corto = { x: j.access_token, hasta: Date.now() + ((j.expires_in ?? 3600) - 120) * 1000 }; return j
  }
  async #llave() { if (!this.d.pase) falla('Conecta tu cuenta de YouTube'); if (!this.corto || Date.now() > this.corto.hasta) await this.#pase({ refresh_token: this.d.pase.largo, grant_type: 'refresh_token' }); return { authorization: 'Bearer ' + this.corto.x } }
  /** Retira el permiso en Google y olvida la cuenta. */
  async salir() { const k = this.d.pase?.largo; this.d = { ...this.d, pase: null, canal: null }; this.corto = null; this.#guarda(); if (k) await fetch(this.casa.salir, { method: 'POST', signal: AbortSignal.timeout(10000), body: new URLSearchParams({ token: k }) }).catch(() => {}); return this.estado() }
  async #mal(r) { const j = await r.json().catch(() => ({})), m = j.error?.errors?.[0]?.reason; if (r.status === 401) this.corto = null; throw Error(MOTIVOS[m] ?? 'YouTube: ' + String(j.error?.message ?? r.status).replace(/<[^>]+>/g, '').slice(0, 300)) }
  /** Sube a trozos y sigue donde iba si se corta internet. sesion: direccion de una subida a medias; alEmpezar la da en cuanto se sabe. */
  async subir({ archivo, titulo, descripcion = '', etiquetas = [], publicar = null, visibilidad = 'publico', ia = true, ninos = false, lengua, sesion, signal, alProgreso = () => {}, alEmpezar = () => {} }) {
    const n = fs.statSync(archivo).size, cuerpo = { snippet: { title: limpio(titulo).slice(0, 100), description: limpio(descripcion, true), tags: recorta(etiquetas), categoryId: '22', ...(lengua && { defaultLanguage: lengua, defaultAudioLanguage: lengua }) }, status: { privacyStatus: publicar || visibilidad === 'privado' ? 'private' : visibilidad === 'oculto' ? 'unlisted' : 'public', ...(publicar && { publishAt: publicar }), selfDeclaredMadeForKids: !!ninos, containsSyntheticMedia: !!ia } }
    const corta = () => { if (signal?.aborted) throw Error('cancelada') }, fin = async r => { const j = await r.json(); if (!j.id) falla('YouTube no ha confirmado la subida. Míralo en YouTube Studio'); if (j.snippet?.channelTitle && j.snippet.channelTitle !== this.d.canal) { this.d.canal = j.snippet.channelTitle; this.#guarda() } alProgreso(1); return { id: j.id, estado: j.status?.privacyStatus } }
    let u = sesion, va = 0, fallos = 0, pregunta = !!sesion
    const abre = async () => { const r = await fetch(this.casa.subir + '?uploadType=resumable&part=snippet,status', { method: 'POST', signal, headers: { ...await this.#llave(), 'content-type': 'application/json; charset=UTF-8', 'x-upload-content-length': String(n), 'x-upload-content-type': 'video/mp4' }, body: JSON.stringify(cuerpo) }); if (!r.ok) await this.#mal(r); u = r.headers.get('location') ?? falla('YouTube no ha dado sitio para la subida'); if (new URL(u).origin !== new URL(this.casa.subir).origin) falla('YouTube no ha dado sitio para la subida'); va = 0; alEmpezar(u) }
    const h = await fs.promises.open(archivo, 'r'); try {
      for (;;) {
        corta(); let r; try {
          if (!u) await abre(); let b = null; if (!pregunta) { b = Buffer.alloc(Math.min(TROZO, n - va)); await h.read(b, 0, b.length, va) }
          r = await fetch(u, { method: 'PUT', redirect: 'manual', signal, headers: { ...await this.#llave(), 'content-range': b ? `bytes ${va}-${va + b.length - 1}/${n}` : `bytes */${n}` }, body: b ?? undefined })
        } catch (e) { corta(); if (!(e instanceof TypeError) || ++fallos > 6) throw e instanceof TypeError ? Error('Se ha cortado la conexión con YouTube. Vuelve a intentarlo') : e; await espera(Math.min(30, 2 ** fallos)); pregunta = !!u; continue } // se corto internet: se pregunta por donde iba
        if (r.status === 200 || r.status === 201) return await fin(r)
        if (r.status === 308) { const m = /bytes=0-(\d+)/.exec(r.headers.get('range') ?? ''); const antes = va; va = m ? +m[1] + 1 : 0; if (va > antes) fallos = 0; else if (!pregunta && ++fallos > 6) falla('Se ha cortado la conexión con YouTube. Vuelve a intentarlo'); pregunta = false; alProgreso(va / n); await r.body?.cancel().catch(() => {}); continue }
        if (r.status === 404 && u && ++fallos < 7) { u = null; pregunta = false; continue } // la subida a medias ha caducado
        if (r.status === 401 && ++fallos < 3) { this.corto = null; pregunta = true; continue }
        if (r.status >= 500 && ++fallos < 7) { await espera(Math.min(30, 2 ** fallos)); pregunta = true; continue } await this.#mal(r)
      }
    } finally { await h.close() }
  }
}
const limpio = (s, lineas) => { s = String(s ?? '').replace(/[<>]/g, ''); return lineas ? Buffer.from(s.trim()).subarray(0, 4990).toString('utf8').replace(/\uFFFD+$/, '') : s.replace(/\s+/g, ' ').trim() }
/** Como mucho 500 letras entre todas; las que llevan espacios cuentan dos mas. */
const recorta = L => { let n = 0; return [...new Set(L.map(x => limpio(x).replace(/^#|,/g, '').trim()).filter(Boolean))].filter(x => (n += x.length + 1 + (/\s/.test(x) ? 2 : 0)) <= 500) }
