// El calendario: temas con prioridad, de uno a tres videos al dia y lo que le falta a cada uno. La clave de un video es su dia ('2027-02-01') y, si no es el primero, su turno ('2027-02-01.2'). Aqui no se sube nada: lo hace youtube.js cuando la persona aprueba.
import fs from 'node:fs'
import path from 'node:path'
import { DIBUJO, DIBUJOS, esReto } from './mundo.js'
const falla = m => { throw Error(m) }, z = n => String(n).padStart(2, '0')
/** Dias como 'AAAA-MM-DD', en la hora de la persona. */
export const dia = d => `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`, deDia = s => { const [a, m, d] = String(s).slice(0, 10).split('-').map(Number); return new Date(a, m - 1, d) }
export const suma = (s, n) => { const d = deDia(s); d.setDate(d.getDate() + n); return dia(d) }, lunes = s => suma(s, -((deDia(s).getDay() + 6) % 7))
const esDia = s => /^\d{4}-\d\d-\d\d$/.test(s ?? '') && dia(deDia(s)) === s, esClave = s => esDia(String(s ?? '').slice(0, 10)) && /^.{10}(\.[23])?$/.test(s), clave = (d, i) => i ? `${d}.${i + 1}` : d, turno = k => (+k.slice(11) || 1) - 1, esHora = s => /^([01]\d|2[0-3]):[0-5]\d$/.test(s ?? '')
export const MAX_DIA = 3
export const COLORES = ['voz', 'video', 'texto', 'musica', 'efecto', 'subs', 'html', 'color']
/** Reparte los temas segun su prioridad (3 alta, 2 media, 1 baja) sin juntar los iguales: cada uno suma puntos y sale el que mas lleva. */
export function rueda(temas) { const s = temas.map(() => 0), total = temas.reduce((a, t) => a + t.prioridad, 0); return Array.from({ length: total }, () => { let m = 0; temas.forEach((t, i) => { s[i] += t.prioridad; if (s[i] > s[m]) m = i }); s[m] -= total; return temas[m].id }) }
export class Agenda {
  constructor({ dir, ahora = () => Date.now() }) {
    this.f = path.join(dir, 'publicar.json'); this.ahora = ahora; let j = null; try { j = JSON.parse(fs.readFileSync(this.f, 'utf8')) } catch {}
    this.temas = Array.isArray(j?.temas) ? j.temas : []; const { hora, ...aj } = j?.ajustes ?? {}; this.ajustes = { horas: [hora ?? '18:00'], dias: [1, 2, 3, 4, 5, 6, 7], dibujo: '', dur: 45, solo: false, ...aj }; this.videos = j?.videos ?? {}
    for (const [k, v] of Object.entries(this.videos)) if (v.estado === 'subiendo') Object.assign(v, { estado: 'revisar', error: 'La subida se quedó a medias. Vuelve a aprobarlo' }); else if (v.estado === 'haciendo') { if (v.proyecto) v.estado = 'cortado'; else delete this.videos[k] }
    for (const v of Object.values(this.videos)) for (const s of Object.keys(v.redes ?? {})) if (v.redes[s] === 'enviando') v.redes[s] = 'Se quedó a medias. Mira en la app si llegó a salir antes de repetir'
  }
  guarda() { fs.writeFileSync(this.f + '.tmp', JSON.stringify({ temas: this.temas, ajustes: this.ajustes, videos: this.videos }, null, 1)); fs.renameSync(this.f + '.tmp', this.f) }
  #tema(id) { return this.temas.find(t => t.id === id) ?? falla('Ese tema ya no está') }
  ponTema({ id, nombre, prioridad, dibujo, nota } = {}) {
    nombre = nombre === undefined ? undefined : String(nombre).replace(/\s+/g, ' ').trim().slice(0, 80); if (nombre === '') falla('Escribe un tema'); if (prioridad !== undefined && ![1, 2, 3].includes(prioridad)) falla('Prioridad desconocida'); if (dibujo && !DIBUJOS.includes(dibujo)) falla('Ese estilo no existe'); const mas = { ...(dibujo !== undefined && { dibujo }), ...(nota !== undefined && { nota: String(nota).trim().slice(0, 400) }) }
    if (nombre && this.temas.some(t => t.id !== id && t.nombre.toLowerCase() === nombre.toLowerCase())) falla('Ese tema ya está')
    if (id) Object.assign(this.#tema(id), { ...(nombre && { nombre }), ...(prioridad && { prioridad }), ...mas }); else { if (!nombre) falla('Escribe un tema'); if (this.temas.length >= 12) falla('Con 12 temas ya no caben más'); const libre = COLORES.find(c => !this.temas.some(t => t.color === c)) ?? COLORES[this.temas.length % COLORES.length]; let n = 1; while (this.temas.some(t => t.id === 't' + n) || Object.values(this.videos).some(v => v.tema === 't' + n)) n++; this.temas.push({ id: 't' + n, nombre, prioridad: prioridad ?? 2, color: libre, ...mas }) } this.guarda()
  }
  quitaTema(id) { this.#tema(id); this.temas = this.temas.filter(t => t.id !== id); this.guarda() }
  ponAjustes({ horas, dias, dibujo, dur, solo } = {}) {
    if (horas !== undefined) { const H = [...new Set(horas)].sort(); if (!H.length || !H.every(esHora)) falla('Esa hora no vale'); if (H.length > MAX_DIA) falla('Tres vídeos al día es el máximo'); this.ajustes.horas = H }
    if (dibujo !== undefined) this.ajustes.dibujo = !dibujo || DIBUJOS.includes(dibujo) ? dibujo : falla('Ese estilo no existe'); if (dur !== undefined) this.ajustes.dur = [20, 30, 45, 60, 90].includes(+dur) ? +dur : falla('Esa duración no vale'); if (solo !== undefined) this.ajustes.solo = !!solo
    if (dias) this.ajustes.dias = [...new Set(dias)].filter(d => d >= 1 && d <= 7).sort(); this.guarda()
  }
  hora(k) { return this.videos[k]?.hora ?? this.ajustes.horas[turno(k)] ?? this.ajustes.horas.at(-1) }
  cuando(d) { const [h, m] = this.hora(d).split(':').map(Number), x = deDia(d); x.setHours(h, m); return x }
  /** Que toca un dia: lo que ya tiene o, si esta libre, el tema que le corresponde. */
  del(d) { const x = this.toca(d); return x.tema ? { ...x, sitios: this.sitios(x) } : x }
  toca(d) {
    const v = this.videos[d], t = this.cuando(d).getTime(), hora = v ? this.hora(d) : this.#tarde(d).hora ?? this.hora(d), fecha = d.slice(0, 10); if (v) return { ...v, dia: d, fecha, hora, titulo: v.titulo || v.nombre, ...(v.estado === 'programado' && !v.cola?.length && t < this.ahora() && { estado: 'publicado' }), pasado: t < this.ahora() }
    const n = deDia(d).getDay() || 7, D = this.ajustes.dias, H = this.ajustes.horas.length, r = rueda(this.temas); if (t < this.ahora() && !this.#tarde(d).hora) return { dia: d, fecha, hora, estado: 'pasado', pasado: true }; if (!D.includes(n) || !r.length || turno(d) >= H) return { dia: d, fecha, hora, estado: 'libre' }
    const semana = Math.round((deDia(lunes(d)) - new Date(2024, 0, 1)) / 6048e5), k = this.temas.find(x => x.id === r[((semana * D.length + D.indexOf(n)) * H + turno(d)) % r.length]); return { dia: d, fecha, hora, estado: 'idea', tema: k.id, nombre: k.nombre, color: k.color }
  }
  /** La hora mas cercana para algo puesto hoy cuando la suya ya ha pasado: la siguiente en punto, con media hora de margen. */
  #ya(n = 0) { const a = new Date(this.ahora()), h = new Date(this.ahora() + 9e5 * 2); h.setMinutes(h.getMinutes() ? 60 : 0, 0, 0); h.setHours(h.getHours() + n); return dia(h) === dia(a) ? `${z(h.getHours())}:00` : '23:59' }
  /** Hoy tambien salen videos: si su hora ya paso, se le da otra (el segundo del dia, una hora despues). Al guardarlo hay que guardar esa hora. */
  #tarde(d) { return d.slice(0, 10) === dia(new Date(this.ahora())) && this.cuando(d).getTime() < this.ahora() ? { hora: this.#ya(turno(d)) } : {} }
  /** Siete dias desde el que se pida; sin pedir, desde hoy, y por delante lo de dias pasados que aun quede por aprobar o subir. */
  semana(d) { const hoy = dia(new Date(this.ahora())), de = esDia(d) ? d : hoy, antes = esDia(d) ? [] : Array.from({ length: 7 }, (_, i) => this.#delDia(suma(hoy, i - 7))).flat().filter(x => ['revisar', 'listo'].includes(x.estado)); return [...antes, ...Array.from({ length: 7 }, (_, i) => this.#delDia(suma(de, i))).flat()] }
  /** Los turnos de un dia, por hora: los que tocan y los que ya tienen video aunque luego se quitara esa hora. */
  #delDia(d) { return Array.from({ length: MAX_DIA }, (_, i) => clave(d, i)).filter((k, i) => i < this.ajustes.horas.length || this.videos[k]).map(k => this.del(k)).sort((a, b) => a.hora.localeCompare(b.hora)) }
  /** Lo que falta por hacer de aqui a unos dias: es lo que se hace solo. */
  pendientes(n = 3) { const h = dia(new Date(this.ahora())); return Array.from({ length: n }, (_, i) => this.#delDia(suma(h, i))).flat().filter(v => v.estado === 'idea').map(v => v.dia) }
  /** Como se cuenta y como se dibuja el siguiente video: cada vez de una forma, para que el canal no se repita. */
  receta(v) { const t = this.temas.find(t => t.id === v.tema), hechas = Object.values(this.videos).filter(x => x.tema === v.tema && x.forma).map(x => x.forma), n = k => hechas.filter(x => x === k).length, F = Object.keys(FORMAS), i = Math.max(0, this.temas.findIndex(x => x.id === v.tema)), forma = v.forma ?? F.map((_, j) => F[(j + i * 3) % F.length]).reduce((a, b) => n(b) < n(a) ? b : a); return { forma, dibujo: v.dibujo || t?.dibujo || this.ajustes.dibujo, nota: t?.nota ?? '', dur: this.ajustes.dur } }
  /** Se empieza un video: el dia se queda con ese tema aunque luego cambien las prioridades. */
  empieza(d, proyecto) { const v = this.del(esClave(d) ? d : falla('Ese día no existe')); if (!['idea', 'cortado', 'revisar'].includes(v.estado)) falla('Ese día no tiene vídeo por hacer'); this.videos[d] = { ...this.videos[d], ...this.#tarde(d), tema: v.tema, nombre: v.nombre, color: v.color, proyecto, forma: this.receta(v).forma, estado: 'haciendo', error: null }; this.guarda(); return v }
  /** Titulos ya hechos de ese tema, para no repetirse. */
  hechos(tema, menos) { return Object.entries(this.videos).filter(([k, v]) => k !== menos && v.tema === tema && v.titulo).sort(([a], [b]) => b.localeCompare(a)).slice(0, 25).map(([, v]) => v.titulo) }
  cambia(d, x) { Object.assign(this.videos[d] ?? falla('Ese día no tiene vídeo'), x); this.guarda() }
  /** Lo que la persona retoca antes de aprobar. Devuelve el dia, que puede haber cambiado. */
  edita(d, { titulo, descripcion, etiquetas, hora, a, visibilidad, ia, ninos } = {}) {
    const v = this.videos[d] ?? falla('Ese día no tiene vídeo'); if (!['revisar', 'cortado'].includes(v.estado)) falla('Ese vídeo ya no se puede cambiar aquí'); if (hora !== undefined && !esHora(hora)) falla('Esa hora no vale'); if (visibilidad !== undefined && !['publico', 'oculto', 'privado'].includes(visibilidad)) falla('Visibilidad desconocida'); if (a !== undefined && a !== d.slice(0, 10)) { if (!esDia(a)) falla('Ese día no existe'); const libre = Array.from({ length: MAX_DIA }, (_, i) => clave(a, i)).find(k => !this.videos[k]); hora ??= this.hora(d); a = libre ?? falla('Ese día ya tiene tres vídeos') } else a = d
    Object.assign(v, { ...(titulo !== undefined && { titulo: String(titulo).trim().slice(0, 100) }), ...(descripcion !== undefined && { descripcion: String(descripcion).slice(0, 5000) }), ...(etiquetas !== undefined && { etiquetas: (Array.isArray(etiquetas) ? etiquetas : String(etiquetas).split(',')).map(x => String(x).trim()).filter(Boolean).slice(0, 40) }), ...(hora && { hora }), ...(visibilidad && { visibilidad }), ...(ia !== undefined && { ia: !!ia }), ...(ninos !== undefined && { ninos: !!ninos }), sesion: null, error: null }); if (a !== d) { this.videos[a] = v; delete this.videos[d]; d = a } this.guarda(); return d
  }
  /** Los que esperan a que la persona los suba y ya es su hora. Cada uno se avisa una vez. */
  tocan() { const L = Object.entries(this.videos).filter(([k, v]) => v.estado === 'listo' && !v.avisado && this.cuando(k).getTime() <= this.ahora()).map(([k]) => k); for (const k of L) this.videos[k].avisado = true; if (L.length) this.guarda(); return L }
  /** Subido por la persona, o de vuelta a revisar. */
  aMano(d, si) { const v = this.videos[d] ?? falla('Ese día no tiene vídeo'); if (v.estado !== 'listo' && !(!si && v.estado === 'programado' && !v.youtube)) falla('Ese vídeo todavía no está listo'); this.cambia(d, { estado: si ? 'publicado' : 'revisar', avisado: false, ...(!si && { cola: [] }) }) }
  /**
   * Lo aprobado para TikTok o Instagram cuya hora ha llegado. Sale de la cola antes de mandarlo: si algo falla, nunca se publica dos veces.
   * Con mas de 12 horas de retraso no se manda: que decida la persona.
   */
  porEnviar() {
    const L = []; let algo = false
    for (const [d, v] of Object.entries(this.videos)) { const t = this.cuando(d).getTime(); if (!v.cola?.length || v.estado === 'subiendo' || t > this.ahora()) continue; algo = true
      const tarde = this.ahora() - t > 12 * 36e5; for (const s of v.cola) { v.redes = { ...v.redes, [s]: tarde ? 'Se pasó la hora con Clipper cerrado. Vuelve a revisarlo para mandarlo' : 'enviando' }; if (!tarde) L.push([d, s]) } v.cola = []; if (tarde && !v.youtube) Object.assign(v, { estado: 'listo', avisado: false }) }
    if (algo) this.guarda(); return L
  }
  quita(d) { const v = this.videos[d]; if (v?.estado === 'subiendo' || Object.values(v?.redes ?? {}).includes('enviando')) falla('Se está subiendo. Páralo antes'); if (v?.youtube && this.del(d).estado === 'programado') falla('Ya está en YouTube. Quítalo desde YouTube Studio'); delete this.videos[d]; this.guarda() }
  /** El tema y el estilo de un solo dia, mientras ese video no este hecho. Los demas dias no cambian. */
  ponDia(d, { nombre, dibujo } = {}) {
    if (!esClave(d)) falla('Ese día no existe'); const v = this.del(d); if (!['idea', 'cortado', 'libre'].includes(v.estado)) falla('Ese vídeo ya no se puede cambiar aquí')
    const n = String(nombre ?? v.nombre ?? '').replace(/\s+/g, ' ').trim().slice(0, 80) || falla('Escribe un tema'); if (dibujo && !DIBUJOS.includes(dibujo)) falla('Ese estilo no existe')
    // si es uno de los temas del canal, el dia pasa a ser suyo; un dia libre tambien se puede llenar
    const t = this.temas.find(t => t.nombre.toLowerCase() === n.toLowerCase())
    this.videos[d] = { ...this.videos[d], tema: t?.id ?? v.tema ?? 'suelto', nombre: n, color: t?.color ?? v.color ?? COLORES[0], estado: v.estado === 'libre' ? 'idea' : v.estado, ...this.#tarde(d), ...(dibujo !== undefined && { dibujo: dibujo || undefined }) }; this.guarda()
  }
  /** A que redes va un video: a las tres mientras no se quite ninguna. */
  sitios(v) { return v?.sitios ?? (v?.sitio ? [v.sitio] : Object.keys(SITIOS)) }
  /** Pone o quita una red. Si el dia aun no tiene video, deja apuntado el tema que le toca. */
  ponSitio(d, sitio) {
    if (!esClave(d)) falla('Ese día no existe'); if (!Object.hasOwn(SITIOS, sitio ?? '')) falla('No conozco ese sitio')
    const v = this.videos[d] ?? this.del(d); if (!v.tema) falla('Ese día no tiene tema')
    const L = this.sitios(v), sitios = L.includes(sitio) ? L.filter(x => x !== sitio) : Object.keys(SITIOS).filter(x => x === sitio || L.includes(x)); if (!sitios.length) falla('Tiene que ir al menos a un sitio')
    this.videos[d] = { ...this.videos[d], ...(!this.videos[d] && this.#tarde(d)), tema: v.tema, nombre: v.nombre, color: v.color, estado: this.videos[d]?.estado ?? 'idea', sitios, sitio: undefined }; this.guarda()
  }
}
/** Donde se sube a mano y lo que se copia para pegarlo alli. */
export const SITIOS = { youtube: 'https://www.youtube.com/upload', tiktok: 'https://www.tiktok.com/upload', instagram: 'https://www.instagram.com/' }
export const textoPara = (v, sitio) => { const h = (v.etiquetas ?? []).map(x => '#' + String(x).replace(/[^\p{L}\p{N}_]/gu, '')).filter(x => x.length > 1).slice(0, 5).join(' '), des = String(v.descripcion ?? '').trim(); return [String(v.titulo || v.nombre || '').trim(), des, sitio === 'youtube' && /#/.test(des) ? '' : h].filter(Boolean).join('\n\n') }
/** Maneras de contar un tema. Se van turnando. */
export const FORMAS = {
  historia: 'una historia con un protagonista con nombre, un problema y un giro',
  mito: 'un mito: algo que todos creen, por qué es falso y qué pasa de verdad',
  'y-si': 'un «¿qué pasaría si…?» llevado hasta el final, paso a paso',
  escala: 'una comparación de tamaños, velocidades o cantidades que se ve en pantalla y va creciendo',
  dentro: 'un viaje por dentro: la cámara entra en la cosa y enseña cómo funciona',
  error: 'el error que comete casi todo el mundo, y cómo se hace bien',
  cuenta: 'tres casos, del más normal al más increíble',
  misterio: 'una pregunta que parece no tener respuesta y se resuelve al final'
}
/** Lo que se le pide a la IA para un video del calendario. */
export const encargo = (v, hechos, { forma, dibujo, nota, dur = 45 } = {}) => [`Haz un vídeo vertical de unos ${dur} segundos, de principio a fin, sobre este tema: ${v.nombre}.`,
  'El proyecto ya está creado y abierto: trabaja en él, no hagas otro. No me preguntes nada: decide tú y termina.',
  !esReto(dibujo) && 'Antes de nada, y aunque creas que ya sabes hacerlo, lee con "skills" estas guías y aplícalas: "animacion-pulida", "videos-vivos", "guion-que-engancha", "video-explicativo", "por-dentro-3d" si explica como funciona o se monta algo ("por-dentro" si va en pixel art, siempre sin voz), "sonido-que-se-siente" y, si están, "video-shotcraft" y "motion-principles". Al acabar, usa "ver", "ritmo" y "revisar" y arregla lo que salga.',
  !esReto(dibujo) && 'Nunca una pantalla de texto ni una lista, tampoco al final: personajes u objetos en marcha hasta el último segundo. Si es de acción, deporte o anime, la voz va animada.',
  nota && `Lo que quiero para este tema: ${nota}`,
  esReto(dibujo) ? 'Este estilo es un reto de ritmo SIN narrador: no uses "guion", "voz" ni "crear_video". Lee skills {"nombre":"reto-de-ritmo"} y haz el vídeo entero con la herramienta "reto". El tema va en el título, los nombres de los niveles, los colores y la canción. No hay a quién preguntar: busca con "buscar_material" una canción que pegue con el tema, distinta de las ya usadas, e impórtala; si no hay ninguna, usa "aire".' : dibujo === 'esquema' ? 'Este estilo va siempre SIN narrador: no uses "guion" ni "voz". Lo cuentan la animación, un "rotulo" de 2 a 7 palabras por escena, la música y los sonidos. El primero engancha, cada uno contesta al anterior y el último lo cierra.' : 'Escribe el guion con "guion" antes de montar nada: una sola historia que entienda quien no sabe del tema, con gancho, hilo y un final que lo contesta. Corrige hasta que diga AL NIVEL.',
  !esReto(dibujo) && 'Piensa tú la idea: usa "ideas", apunta diez, y quédate con la que más sorprenda y mejor se vea, con gancho.',
  dibujo === 'barrio' ? 'Este estilo trae su forma de contar: "En este pueblo...", en primera persona, con el molde J de "guion" (o el M si es un misterio).' : FORMAS[forma] && `Esta vez cuéntalo como ${FORMAS[forma]}.`,
  hechos.length > 0 && `Que sea distinto de los que ya tengo, también en el gancho, el sitio y el final:\n${hechos.map(t => '- ' + t).join('\n')}`,
  dibujo ? `Estilo de dibujo ya elegido: ${DIBUJO[dibujo]} ("${dibujo}"). No lo cambies.` : 'Elige tú el estilo de dibujo que mejor le vaya a la idea, y no siempre el mismo.',
  'Comprueba los datos antes de contarlos y aporta algo tuyo: una comparación o una cuenta que no sea lo primero que sale al buscar.',
  'Nada de personajes, escudos, marcas ni caras reales de otros: diseños propios.',
  'Al acabar, míralo con "ver", arregla lo que falle y guarda el título, la descripción y las etiquetas con "publicacion". No lo exportes: lo reviso yo.'].filter(Boolean).join('\n')
/** Un retoque pedido desde el calendario. */
export const retoque = x => `Cambia esto en el vídeo que ya está hecho y abierto, sin rehacer lo demás (si dudas de cómo, mira la tabla de "skills" {"nombre":"videos-vivos"}): ${String(x).trim().slice(0, 1000)}\nNo me preguntes nada. Al acabar, compruébalo con "ver". No lo exportes.`
