// Las sesiones del chat, como en Bridge: se crean con un + eligiendo el programa de IA, siguen vivas aunque mires otra y no hay que abrir ninguna ventana.
// Cada sesion es una Charla con su IA, su modelo y su conversacion. Todas montan en la misma linea de tiempo, asi que trabajan de una en una: la segunda espera su turno.
import fs from 'node:fs'
import path from 'node:path'
import { randomUUID } from 'node:crypto'
import { Charla } from './charla.js'
import { CONSOLAS } from './consolas.js'
const corto = x => String(x ?? '').replace(/\s+/g, ' ').trim().slice(0, 60), DESPIERTAS = 3
export class Sesiones {
  constructor(o) { this.o = o; this.f = path.join(o.dir, 'sesiones.json'); this.vivas = new Map(); this.cola = []; this.trabaja = null; this.turno = Promise.resolve(); this.base = new Charla({ ...o, emitir: () => {} }) } // base: sabe que IA hay conectadas
  // ---- lo guardado: { proyecto: { activa, lista: [{ id, nombre, puesto, ia, modelo, nativa, sabe, fecha, archivada, mal, nuevo }] } } ----
  #todo() { if (!this.t) try { this.t = JSON.parse(fs.readFileSync(this.f, 'utf8')) ?? {} } catch { this.t = {} } return this.t }
  #guarda() { fs.writeFileSync(this.f, JSON.stringify(this.t), { mode: 0o600 }) }
  #fDicho(id) { return path.join(this.o.dir, 'sesiones', id + '.json') }
  get #mio() { const T = this.#todo(), k = this.o.proyecto(), m = T[k] ??= { activa: null, lista: [] }; if (!m.lista.some(s => s.id === m.activa)) { const s = m.lista.find(s => !s.archivada) ?? this.#nueva(m, { ia: this.base.ia, nativa: this.base.actual(k) }); m.activa = s.id } return m }
  #nueva(m, { ia, modelo, nombre, nativa }) { const s = { id: randomUUID(), nombre: corto(nombre) || null, puesto: !!corto(nombre), ia, modelo: modelo ?? this.base.modeloDe(ia), nativa: nativa ?? null, fecha: Date.now() }; m.lista.unshift(s); return s }
  #una(id) { const s = this.#mio.lista.find(s => s.id === id); if (!s) throw Error('Esa sesión ya no está'); return s }
  get #s() { const m = this.#mio; return m.lista.find(s => s.id === m.activa) }
  /** La Charla de una sesion. Solo unas pocas tienen su programa en marcha: las demas se reabren al hablarles. */
  #viva(s) {
    let c = this.vivas.get(s.id); if (c) { this.vivas.delete(s.id); this.vivas.set(s.id, c); return c }
    c = new Charla({ ...this.o, comun: this.base, emitir: x => this.#llega(s, x) }); c.toma(s); let g = null; try { g = JSON.parse(fs.readFileSync(this.#fDicho(s.id), 'utf8')) } catch {} if (g) c.retoma(g, CONSOLAS[s.ia] ? s.nativa : null, s.sabe); else if (s.nativa && CONSOLAS[s.ia]) c.leer = s.nativa
    this.vivas.set(s.id, c); for (const [k, v] of [...this.vivas].slice(0, -DESPIERTAS)) if (k !== s.id && !v.corte && k !== this.trabaja) v.dormir(); return c
  }
  get #c() { return this.#viva(this.#s) }
  #llega(s, x) { this.o.emitir({ ...x, ...(x.tipo === 'fin' && { ...this.estado(), ocupada: false }), tipo: x.tipo, s: s.id, sesionDe: s.nombre }); if (['inicio', 'fin', 'permiso', 'respondido', 'error'].includes(x.tipo)) { if (x.tipo === 'error') s.mal = true; this.#avisa() } }
  #avisa() { this.o.emitir({ tipo: 'sesiones', ...this.#lista() }) }
  #como(s) { const c = this.vivas.get(s.id); return this.cola.includes(s.id) ? 'cola' : c?.corte || this.trabaja === s.id ? c?.permisos.size ? 'permiso' : 'trabaja' : s.mal ? 'error' : s.nuevo ? 'nuevo' : 'lista' }
  #lista() { const m = this.#mio; return { activa: m.activa, sesiones: m.lista.map(s => ({ id: s.id, nombre: s.nombre, ia: s.ia, programa: CONSOLAS[s.ia]?.nombre ?? this.base.nombreDe(s.ia), puesta: !!this.base.c[s.ia]?.lista, modelo: s.modelo, fecha: s.fecha, archivada: !!s.archivada, como: this.#como(s) })) } }
  #apunta(s, c = this.vivas.get(s.id)) { if (c) { s.ia = c.ia; s.modelo = c.modelo; s.nativa = CONSOLAS[c.ia] ? c.estado().sesion : null; s.sabe = c.sabe; this.base.ia = c.ia } this.#guarda() }
  #libre() { if (this.trabaja || this.cola.length) throw Error('Espera a que termine o pulsa Parar') }
  // ---- lo que pide la ventana ----
  estado() { const s = this.#s, c = this.#c; return { ...c.estado(), ocupada: this.trabaja === s.id || this.cola.includes(s.id), s: s.id, ...this.#lista() } }
  /** Nueva y vacia. Si ese programa no se habia usado nunca, se comprueba en el momento. Nada se envia hasta que escribas. */
  async crear({ ia, modelo, nombre } = {}) { ia ??= this.#s.ia; if (!this.base.c[ia]?.lista && CONSOLAS[ia]) await this.base.conectar({ ia }); const m = this.#mio, sobra = m.lista.filter(s => !this.base.c[s.ia]?.lista && !s.nombre && !s.nativa && !this.vivas.get(s.id)?.dicho.length); for (const s of sobra) this.vivas.delete(s.id); m.lista = m.lista.filter(s => !sobra.includes(s)); const s = this.#nueva(m, { ia, modelo, nombre }); m.activa = s.id; this.#guarda(); this.#avisa(); return this.abrir(s.id) }
  async abrir(id) {
    const s = this.#una(id), c = this.#viva(s), m = this.#mio; m.activa = id; s.nuevo = false; if (c.leer) { const n = c.leer; c.leer = null; await c.abreNativa(n) } this.#guarda(); this.#avisa()
    return { estado: this.estado(), dicho: c.dicho.map(({ yo, x, cerrado, h }) => ({ yo, x, cerrado, h })), permisos: c.pendientes(), espera: this.cola.includes(id) ? this.#delante() : null }
  }
  #delante() { return this.#mio.lista.find(s => s.id === this.trabaja)?.nombre ?? '' }
  renombrar({ id, nombre } = {}) { const s = this.#una(id), n = corto(nombre); if (n) { s.nombre = n; s.puesto = true; this.#guarda(); this.#avisa() } return this.estado() }
  async archivar({ id, si = true } = {}) { const s = this.#una(id); if (this.#como(s) !== 'lista' && this.#ocupa(id)) throw Error('Espera a que termine o pulsa Parar'); s.archivada = !!si; return this.#traslada(id, si) }
  /** Se quita de Clipper. Si era de una consola, su conversacion sigue en ese programa. */
  async borrar(id) { const m = this.#mio, s = this.#una(id); if (this.#ocupa(id)) throw Error('Espera a que termine o pulsa Parar'); this.vivas.get(id)?.dormir(); this.vivas.delete(id); m.lista = m.lista.filter(x => x !== s); fs.rmSync(this.#fDicho(id), { force: true }); return this.#traslada(id, true) }
  #ocupa(id) { return this.trabaja === id || this.cola.includes(id) }
  async #traslada(id, fuera) { const m = this.#todo()[this.o.proyecto()]; if (fuera && m.activa === id) m.activa = m.lista.find(s => !s.archivada && s.id !== id)?.id ?? null; return this.abrir(this.#s.id) }
  /** Conversaciones que ya tenian las consolas en la carpeta de Clipper y no son de ninguna sesion. */
  async antiguas() { const de = new Set(Object.values(this.#todo()).flatMap(p => p.lista.map(s => s.nativa)).filter(Boolean)), L = []; for (const ia of Object.keys(CONSOLAS)) if (this.base.c[ia]?.lista) { const c = [...this.vivas.values()].find(c => c.ia === ia && !c.corte) ?? new Charla({ ...this.o, comun: this.base, emitir: () => {} }); if (!c.con && c.ia !== ia) c.toma({ ia }); try { for (const x of await c.sesiones()) if (!de.has(x.id)) L.push({ ...x, ia, programa: CONSOLAS[ia].nombre }) } catch {} finally { if (![...this.vivas.values()].includes(c)) c.dormir() } } return L.sort((a, b) => b.fecha - a.fecha).slice(0, 60) }
  async vincular({ ia, id } = {}) { const m = this.#mio, ya = m.lista.find(s => s.nativa === id); if (ya) return this.abrir(ya.id); const x = (await this.antiguas()).find(x => x.id === id && x.ia === ia); if (!x) throw Error('Esa conversación ya no está'); const s = this.#nueva(m, { ia, nombre: x.titulo, nativa: id }); s.fecha = x.fecha; m.activa = s.id; this.#guarda(); return this.abrir(s.id) }
  async #con(f) { const s = this.#s, c = this.#c; if (this.#ocupa(s.id)) throw Error('Espera a que termine o pulsa Parar'); await f(c); s.mal = false; this.#apunta(s, c); this.#avisa(); return this.estado() }
  conectar(q) { return this.#con(c => c.conectar(q)) }
  usar(q) { return this.#con(c => c.usar(q)) }
  poner(m) { return this.#con(c => c.poner(m)) }
  olvidar(ia) { this.#libre(); return this.#con(c => c.olvidar(ia)) }
  otra() { return this.crear() }
  parar(id) { const s = id ? this.#una(id) : this.#s, i = this.cola.indexOf(s.id); if (i >= 0) { this.cola.splice(i, 1); this.deja?.get(s.id)?.() } else this.vivas.get(s.id)?.parar(); return this.estado() }
  /** Un mensaje para la sesion abierta. Si otra esta montando, espera a que acabe. */
  async enviar(texto, visto, web) {
    const s = this.#s, c = this.#c; if (this.#ocupa(s.id)) throw Error('Todavía está trabajando'); if (c.leer) { const n = c.leer; c.leer = null; await c.abreNativa(n) }
    s.mal = false; s.fecha = Date.now(); if (!s.nombre) s.nombre = corto(visto ?? texto); this.#guarda(); const antes = this.turno; let suelta, sigue; this.turno = new Promise(r => { suelta = r })
    const k = this.o.proyecto(); try {
      if (this.trabaja || this.cola.length) { this.cola.push(s.id); this.o.emitir({ tipo: 'cola', s: s.id, tras: this.#delante() }); this.#avisa(); await Promise.race([antes, new Promise(r => (this.deja ??= new Map()).set(s.id, r))]); this.deja.delete(s.id); const i = this.cola.indexOf(s.id); if (i < 0) { sigue = antes; this.o.emitir({ ...this.estado(), tipo: 'fin', s: s.id }); return this.estado() } this.cola.splice(i, 1) }
      this.trabaja = s.id; try { await c.enviar(texto, visto, web) } finally { this.trabaja = null; if (this.o.proyecto() === k && this.#mio.activa !== s.id) s.nuevo = true; fs.mkdirSync(path.dirname(this.#fDicho(s.id)), { recursive: true }); fs.writeFileSync(this.#fDicho(s.id), JSON.stringify(c.dicho.slice(-200)), { mode: 0o600 }); s.sabe = c.sabe -= Math.max(0, c.dicho.length - 200); if (c.dicho.length > 200) c.dicho = c.dicho.slice(-200); this.#apunta(s, c) }
    } finally { sigue ? sigue.then(suelta) : suelta(); this.#avisa() } return this.estado()
  }
  /** Al entrar en un proyecto vuelven sus sesiones. */
  async delProyecto() { this.#libre(); for (const c of this.vivas.values()) c.dormir(); this.vivas.clear(); return this.abrir(this.#s.id) }
  mudar(de, a) { const T = this.#todo(); this.base.mudar(de, a); if (de === a || !T[de]) return; T[a] = T[de]; delete T[de]; this.#guarda() }
  olvidarProyecto(k) { const T = this.#todo(); this.base.olvidarProyecto(k); if (T[k]) { for (const s of T[k].lista) fs.rmSync(this.#fDicho(s.id), { force: true }); delete T[k]; this.#guarda() } }
  // ---- lo que pregunta el resto de la app: siempre sobre la que esta montando ----
  get #monta() { return this.trabaja ? this.vivas.get(this.trabaja) : null }
  encargo() { return this.#monta?.encargo() ?? {} }
  permisoDe(a) { return this.#monta?.permisoDe(a) ?? Promise.resolve(false) }
  responder(a) { for (const c of this.vivas.values()) if (c.permisos.has(a?.id)) c.responder(a); return this.estado() }
  cerrar() { for (const c of this.vivas.values()) c.dormir() }
}
