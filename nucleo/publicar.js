// El calendario: temas con prioridad, un video al dia y lo que le falta a cada uno. Aqui no se sube nada: lo hace youtube.js cuando la persona aprueba.
import fs from 'node:fs'
import path from 'node:path'
const falla = m => { throw Error(m) }, z = n => String(n).padStart(2, '0')
/** Dias como 'AAAA-MM-DD', en la hora de la persona. */
export const dia = d => `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`, deDia = s => { const [a, m, d] = String(s).split('-').map(Number); return new Date(a, m - 1, d) }
export const suma = (s, n) => { const d = deDia(s); d.setDate(d.getDate() + n); return dia(d) }, lunes = s => suma(s, -((deDia(s).getDay() + 6) % 7))
const esDia = s => /^\d{4}-\d\d-\d\d$/.test(s ?? '') && dia(deDia(s)) === s, esHora = s => /^([01]\d|2[0-3]):[0-5]\d$/.test(s ?? '')
export const COLORES = ['voz', 'video', 'texto', 'musica', 'efecto', 'subs', 'html', 'color']
/** Reparte los temas segun su prioridad (3 alta, 2 media, 1 baja) sin juntar los iguales: cada uno suma puntos y sale el que mas lleva. */
export function rueda(temas) { const s = temas.map(() => 0), total = temas.reduce((a, t) => a + t.prioridad, 0); return Array.from({ length: total }, () => { let m = 0; temas.forEach((t, i) => { s[i] += t.prioridad; if (s[i] > s[m]) m = i }); s[m] -= total; return temas[m].id }) }
export class Agenda {
  constructor({ dir, ahora = () => Date.now() }) {
    this.f = path.join(dir, 'publicar.json'); this.ahora = ahora; let j = null; try { j = JSON.parse(fs.readFileSync(this.f, 'utf8')) } catch {}
    this.temas = Array.isArray(j?.temas) ? j.temas : []; this.ajustes = { hora: '18:00', dias: [1, 2, 3, 4, 5, 6, 7], ...j?.ajustes }; this.videos = j?.videos ?? {}
    for (const [k, v] of Object.entries(this.videos)) if (v.estado === 'subiendo') Object.assign(v, { estado: 'revisar', error: 'La subida se quedó a medias. Vuelve a aprobarlo' }); else if (v.estado === 'haciendo') { if (v.proyecto) v.estado = 'cortado'; else delete this.videos[k] }
  }
  guarda() { fs.writeFileSync(this.f + '.tmp', JSON.stringify({ temas: this.temas, ajustes: this.ajustes, videos: this.videos }, null, 1)); fs.renameSync(this.f + '.tmp', this.f) }
  #tema(id) { return this.temas.find(t => t.id === id) ?? falla('Ese tema ya no está') }
  ponTema({ id, nombre, prioridad } = {}) {
    nombre = nombre === undefined ? undefined : String(nombre).replace(/\s+/g, ' ').trim().slice(0, 80); if (nombre === '') falla('Escribe un tema'); if (prioridad !== undefined && ![1, 2, 3].includes(prioridad)) falla('Prioridad desconocida')
    if (nombre && this.temas.some(t => t.id !== id && t.nombre.toLowerCase() === nombre.toLowerCase())) falla('Ese tema ya está')
    if (id) Object.assign(this.#tema(id), { ...(nombre && { nombre }), ...(prioridad && { prioridad }) }); else { if (!nombre) falla('Escribe un tema'); if (this.temas.length >= 12) falla('Con 12 temas ya no caben más'); const libre = COLORES.find(c => !this.temas.some(t => t.color === c)) ?? COLORES[this.temas.length % COLORES.length]; let n = 1; while (this.temas.some(t => t.id === 't' + n) || Object.values(this.videos).some(v => v.tema === 't' + n)) n++; this.temas.push({ id: 't' + n, nombre, prioridad: prioridad ?? 2, color: libre }) } this.guarda()
  }
  quitaTema(id) { this.#tema(id); this.temas = this.temas.filter(t => t.id !== id); this.guarda() }
  ponAjustes({ hora, dias } = {}) { if (hora !== undefined) this.ajustes.hora = esHora(hora) ? hora : falla('Esa hora no vale'); if (dias) this.ajustes.dias = [...new Set(dias)].filter(d => d >= 1 && d <= 7).sort(); this.guarda() }
  cuando(d) { const [h, m] = (this.videos[d]?.hora ?? this.ajustes.hora).split(':').map(Number), x = deDia(d); x.setHours(h, m); return x }
  /** Que toca un dia: lo que ya tiene o, si esta libre, el tema que le corresponde. */
  del(d) {
    const v = this.videos[d], t = this.cuando(d).getTime(), hora = v?.hora ?? this.ajustes.hora; if (v) return { ...v, dia: d, hora, titulo: v.titulo || v.nombre, ...(v.estado === 'programado' && t < this.ahora() && { estado: 'publicado' }), pasado: t < this.ahora() }
    const n = deDia(d).getDay() || 7, D = this.ajustes.dias, r = rueda(this.temas); if (t < this.ahora()) return { dia: d, hora, estado: 'pasado', pasado: true }; if (!D.includes(n) || !r.length) return { dia: d, hora, estado: 'libre' }
    const semana = Math.round((deDia(lunes(d)) - new Date(2024, 0, 1)) / 6048e5), k = this.temas.find(x => x.id === r[(semana * D.length + D.indexOf(n)) % r.length]); return { dia: d, hora, estado: 'idea', tema: k.id, nombre: k.nombre, color: k.color }
  }
  semana(d) { d = lunes(esDia(d) ? d : dia(new Date(this.ahora()))); return Array.from({ length: 7 }, (_, i) => this.del(suma(d, i))) }
  /** Se empieza un video: el dia se queda con ese tema aunque luego cambien las prioridades. */
  empieza(d, proyecto) { const v = this.del(esDia(d) ? d : falla('Ese día no existe')); if (!['idea', 'cortado', 'revisar'].includes(v.estado)) falla('Ese día no tiene vídeo por hacer'); this.videos[d] = { ...this.videos[d], tema: v.tema, nombre: v.nombre, color: v.color, proyecto, estado: 'haciendo', error: null }; this.guarda(); return v }
  /** Titulos ya hechos de ese tema, para no repetirse. */
  hechos(tema, menos) { return Object.entries(this.videos).filter(([k, v]) => k !== menos && v.tema === tema && v.titulo).sort(([a], [b]) => b.localeCompare(a)).slice(0, 25).map(([, v]) => v.titulo) }
  cambia(d, x) { Object.assign(this.videos[d] ?? falla('Ese día no tiene vídeo'), x); this.guarda() }
  /** Lo que la persona retoca antes de aprobar. Devuelve el dia, que puede haber cambiado. */
  edita(d, { titulo, descripcion, etiquetas, hora, a, visibilidad, ia, ninos } = {}) {
    const v = this.videos[d] ?? falla('Ese día no tiene vídeo'); if (!['revisar', 'cortado'].includes(v.estado)) falla('Ese vídeo ya no se puede cambiar aquí'); if (hora !== undefined && !esHora(hora)) falla('Esa hora no vale'); if (visibilidad !== undefined && !['publico', 'oculto', 'privado'].includes(visibilidad)) falla('Visibilidad desconocida'); if (a !== undefined && a !== d && (!esDia(a) || this.videos[a])) falla(esDia(a) ? 'Ese día ya tiene vídeo' : 'Ese día no existe')
    Object.assign(v, { ...(titulo !== undefined && { titulo: String(titulo).trim().slice(0, 100) }), ...(descripcion !== undefined && { descripcion: String(descripcion).slice(0, 5000) }), ...(etiquetas !== undefined && { etiquetas: (Array.isArray(etiquetas) ? etiquetas : String(etiquetas).split(',')).map(x => String(x).trim()).filter(Boolean).slice(0, 40) }), ...(hora && { hora }), ...(visibilidad && { visibilidad }), ...(ia !== undefined && { ia: !!ia }), ...(ninos !== undefined && { ninos: !!ninos }), sesion: null, error: null }); if (a && a !== d) { this.videos[a] = v; delete this.videos[d]; d = a } this.guarda(); return d
  }
  quita(d) { const v = this.videos[d]; if (v?.estado === 'subiendo') falla('Se está subiendo. Páralo antes'); if (v && this.del(d).estado === 'programado') falla('Ya está en YouTube. Quítalo desde YouTube Studio'); delete this.videos[d]; this.guarda() }
}
/** Lo que se le pide a la IA para un dia del calendario. */
export const encargo = (v, hechos) => `Haz un vídeo vertical, de principio a fin, sobre este tema: ${v.nombre}.\nEl proyecto ya está creado y abierto: trabaja en él, no hagas otro.\nPiensa tú la idea: usa "ideas", apunta diez, y quédate con la que más sorprenda y mejor se vea, con gancho${hechos.length ? `, distinto de los que ya tengo:\n${hechos.map(t => '- ' + t).join('\n')}\n` : '. '}Comprueba los datos antes de contarlos. Al acabar, guarda el título, la descripción y las etiquetas con "publicacion". No lo exportes: lo reviso yo y se publica desde el calendario.`
