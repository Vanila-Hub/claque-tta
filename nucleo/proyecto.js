// El proyecto es un JSON. Todo cambio pasa por aplicar(): validado, en bloque y reversible.
import { DIBUJOS, LUGARES } from './mundo.js'
import { avance, cola, correr, CURVAS, dePista, duracion, fin, inverso } from './tiempo.js'
import { LOOKS, PERFILES, BASE } from './color.js'
import { recortar } from './texto.js'
export const FORMATOS = { youtube: [1920, 1080], '4k': [3840, 2160], reel: [1080, 1920], tiktok: [1080, 1920], shorts: [1080, 1920], instagram: [1080, 1350], cuadrado: [1080, 1080], cine: [1920, 804], clasico: [1440, 1080] }
const PROP = { '16:9': [1920, 1080], '9:16': [1080, 1920], '1:1': [1080, 1080], '4:5': [1080, 1350], '4:3': [1440, 1080], '21:9': [2520, 1080] }
export const medida = f => Array.isArray(f) ? f : FORMATOS[f] ?? PROP[f] ?? (/^(\d+)x(\d+)$/i.exec(f ?? '')?.slice(1).map(Number)) ?? falla(`Formato desconocido: ${f}. Validos: ${[...Object.keys(FORMATOS), ...Object.keys(PROP)].join(', ')} o 1920x800`)
export const nuevo = (nombre = 'Sin título', formato = '9:16', fps = 30) => {
  const [ancho, alto] = medida(formato)
  return { version: 1, nombre, ancho, alto, fps, fondo: '#000000', medios: {}, pistas: [{ id: 'V1', tipo: 'video' }, { id: 'V2', tipo: 'video' }, { id: 'G1', tipo: 'grafico' }, { id: 'A1', tipo: 'audio' }], clips: [], notas: [] }
}
const falla = m => { throw Error(m) }
const CAMPOS = {
  comun: ['id', 'pista', 'inicio', 'dur', 'nota'],
  video: ['medio', 'desde', 'velocidad', 'volumen', 'voz', 'mejorar', 'encaje', 'color', 'opacidad', 'entra', 'sale', 'fusion', 'ajuste'],
  audio: ['medio', 'desde', 'velocidad', 'volumen', 'voz', 'mejorar', 'entra', 'sale', 'bajar'],
  grafico: ['tipo', 'texto', 'antetitulo', 'html', 'css', 'lineas', 'modo', 'estilo', 'animacion', 'estatico', 'mundo']
}
const TR = ['fundido', 'negro', 'blanco', 'deslizar', 'izquierda', 'subir', 'bajar', 'zoom', 'barrido', 'circulo'], ANIM = ['ninguna', 'fundido', 'subir', 'zoom', 'maquina', 'palabras', 'barrido']
export const FUSION = ['normal', 'pantalla', 'multiplicar', 'sumar']
const MODOS = ['normal', 'karaoke', 'palabra', 'caja', 'pop', 'una']
const ESTILO = ['fuente', 'tam', 'color', 'peso', 'alinear', 'x', 'y', 'ancho', 'caja', 'borde', 'sombra', 'mayusculas', 'separacion', 'interlinea', 'destacado']
const solo = (o, ks, q) => { const m = Object.keys(o ?? {}).filter(k => !ks.includes(k)); if (m.length) falla(`${q}: campos desconocidos: ${m.join(', ')}. Validos: ${ks.join(', ')}`) }
const mezcla = (a, b) => { const r = { ...a }; for (const [k, v] of Object.entries(b)) { if (v === null) delete r[k]; else r[k] = v && typeof v === 'object' && !Array.isArray(v) && r[k] && typeof r[k] === 'object' && !Array.isArray(r[k]) ? mezcla(r[k], v) : v } return r }

export class Editor {
  constructor(p = nuevo()) { this.p = p; this.atras = []; this.adelante = []; this.actividad = []; this.ruta = null; this.alCambiar = () => {} }
  cargar(p, ruta = null) { if (p?.version !== 1 || !Array.isArray(p.clips)) falla('No es un proyecto de Clipper'); this.p = p; this.ruta = ruta; this.atras = []; this.adelante = []; this.alCambiar() }
  registrar(texto, quien = 'agente') { this.actividad.push({ hora: Date.now(), texto, quien }); if (this.actividad.length > 300) this.actividad.shift(); this.alCambiar() }
  aplicar(ops, nota, quien = 'agente') {
    const p = structuredClone(this.p), creados = []; ops.forEach((o, i) => { try { this.#op(p, o, creados) } catch (e) { falla(`Operacion ${i} (${o.op}): ${e.message}. No se ha aplicado ninguna.`) } })
    validar(p); this.atras.push(this.p); if (this.atras.length > 100) this.atras.shift(); this.adelante = []; this.p = p; this.registrar(nota || `${ops.length} cambio${ops.length > 1 ? 's' : ''}`, quien); return creados
  }
  deshacer(q = 'agente') { if (!this.atras.length) falla('No hay nada que deshacer'); this.adelante.push(this.p); const m = this.p.medios, n = this.p.notas, v = this.p.vistos, { nombre, guion, historia, investigacion } = this.p; this.p = { ...this.atras.pop(), nombre, ...(guion && { guion }), ...(historia && { historia }), ...(investigacion && { investigacion }) }; if (v) this.p.vistos = v; this.p.medios = { ...this.p.medios, ...m }; this.p.notas = n; this.registrar('Deshacer', q) }
  rehacer(q = 'agente') { if (!this.adelante.length) falla('No hay nada que rehacer'); this.atras.push(this.p); this.p = { ...this.adelante.pop(), notas: this.p.notas, nombre: this.p.nombre, ...(this.p.guion && { guion: this.p.guion }), ...(this.p.historia && { historia: this.p.historia }), ...(this.p.investigacion && { investigacion: this.p.investigacion }), ...(this.p.vistos && { vistos: this.p.vistos }) }; this.registrar('Rehacer', q) }
  #id(p, t) { let n = 1; while (p.clips.some(c => c.id === t + n)) n++; return t + n }
  #poner(p, c, creados) {
    const k = p.pistas.find(x => x.id === c.pista) ?? falla(`No existe la pista ${c.pista}. Hay: ${p.pistas.map(x => x.id).join(', ')}`), f = x => Math.round(x * p.fps) / p.fps
    c = { ...c, inicio: f(c.inicio ?? 0) }; if (c.medio && c.dur == null) { const m = p.medios[c.medio] ?? falla(`No existe el medio ${c.medio}`); c.dur = m.tipo === 'imagen' ? 4 : inverso(c.velocidad, m.dur - (c.desde ?? 0)) - .5 / p.fps }
    if (!(c.dur > 0)) falla('Falta "dur" en segundos'); c.dur = Math.max(1 / p.fps, f(c.dur)); c.id ??= this.#id(p, { video: 'v', audio: 'a', grafico: 'g' }[k.tipo]); if (p.clips.some(x => x.id === c.id)) falla(`Ya existe un clip ${c.id}`)
    if (k.tipo === 'grafico') c.tipo ??= c.html ? 'html' : c.lineas ? 'subtitulos' : 'texto'; p.clips.push(c); creados.push(c.id); return c
  }
  #op(p, { op, ...o }, creados) {
    const clip = id => p.clips.find(c => c.id === id) ?? falla(`No existe el clip ${id}`), f = x => Math.round(x * p.fps) / p.fps
    switch (op) {
      case 'poner': this.#poner(p, o, creados); break
      case 'secuencia': { let t = o.inicio ?? dePista(p, o.pista).reduce((m, c) => Math.max(m, fin(c)), 0); for (const c of o.clips ?? falla('Falta "clips"')) t = fin(this.#poner(p, { ...o.comun, ...c, pista: o.pista, inicio: t }, creados)); break }
      case 'cambiar': { const { id, ids, ...c } = o; for (const x of ids ?? [id]) { const k = p.clips.indexOf(clip(x)); p.clips[k] = mezcla(p.clips[k], c); p.clips[k].inicio = f(p.clips[k].inicio); p.clips[k].dur = f(p.clips[k].dur) } break }
      case 'quitar': { const ids = o.ids ?? [o.id]; ids.forEach(clip); if (o.cerrar) for (const c of ids.map(clip).sort((a, b) => b.inicio - a.inicio)) for (const x of p.clips) if (x.pista === c.pista && x.inicio >= fin(c) - 1e-6) x.inicio = f(x.inicio - c.dur); p.clips = p.clips.filter(c => !ids.includes(c.id)); break }
      case 'cortar': { const c = clip(o.id), t = f(o.en); if (t <= c.inicio || t >= fin(c)) falla(`${o.en}s no esta dentro de ${o.id}`); if (!c.medio && !c.ajuste) falla('Solo se cortan clips con medio'); const d = t - c.inicio, { entra, id, ...b } = structuredClone(c); c.dur = f(d); delete c.sale; if (b.encaje) for (const q of ['x', 'y', 'escala', 'acercar']) if (Array.isArray(b.encaje[q])) b.encaje[q] = correr(b.encaje[q], -d); if (Array.isArray(b.velocidad)) b.velocidad = correr(b.velocidad, -d); this.#poner(p, { ...b, inicio: t, dur: b.dur - d, ...(c.medio && { desde: (c.desde ?? 0) + avance(c.velocidad, d) }) }, creados); break }
      case 'desplazar': for (const c of p.clips) if ((!o.pistas || o.pistas.includes(c.pista)) && c.inicio >= o.desde - 1e-6) c.inicio = f(c.inicio + o.por); break
      case 'recortar': { solo(o, ['tramos'], 'recortar'); if (!Array.isArray(o.tramos) || !o.tramos.length || o.tramos.some(x => !(Array.isArray(x) && x.length === 2 && x.every(Number.isFinite) && x[1] > x[0]))) falla('"tramos": [[desde, hasta], ...] en segundos del montaje')
        recortar(p, o.tramos, (q, todos, k) => { const t = { video: 'v', audio: 'a' }[k]; let n = 1; while ([...todos, ...q.clips].some(c => c.id === t + n)) n++; creados.push(t + n); return t + n }); break }
      case 'pista': { const k = p.pistas.find(x => x.id === o.id); solo(o, ['id', 'tipo', 'volumen', 'silenciada', 'oculta', 'quitar'], 'pista'); if (o.quitar) { p.pistas = p.pistas.filter(x => x !== k); p.clips = p.clips.filter(c => c.pista !== o.id) } else if (k) Object.assign(k, o, { tipo: k.tipo }); else p.pistas.push({ id: o.id, tipo: ['video', 'grafico', 'audio'].includes(o.tipo) ? o.tipo : falla('tipo: video, grafico o audio'), ...o }); break }
      case 'formato': { solo(o, ['formato', 'fps', 'fondo', 'nombre', 'dibujo'], 'formato'); if (o.dibujo !== undefined) { if (o.dibujo) { if (!DIBUJOS.includes(o.dibujo)) falla(`dibujo: ${DIBUJOS.join(', ')}`); p.dibujo = o.dibujo; for (const c of p.clips) if (c.mundo) c.mundo.dibujo = o.dibujo === 'esquema' ? 'pixel' : /^reto-/.test(o.dibujo) ? 'bloques' : o.dibujo } else delete p.dibujo } if (o.formato) { const [w, h] = medida(o.formato); p.ancho = w; p.alto = h } if (o.fps) p.fps = o.fps; if (o.fondo) p.fondo = o.fondo; if (o.nombre) p.nombre = o.nombre; break }
      default: falla(`Operacion desconocida: ${op}. Validas: poner, secuencia, cambiar, quitar, cortar, recortar, desplazar, pista, formato`)
    }
  }
}
const num = (v, q, lo = -Infinity, hi = Infinity) => { if (v != null && !(typeof v === 'number' && v >= lo && v <= hi)) falla(`${q} debe ser un numero${lo > -Infinity ? ` entre ${lo} y ${hi}` : ''}`) }
const anim = (v, q, lo, hi) => { if (Array.isArray(v)) { if (!v.length || v.some((k, i) => !Array.isArray(k) || k.length < 2 || k.length > 3 || (k.length === 3 && !Object.hasOwn(CURVAS, k[2])) || k.slice(0, 2).some(x => typeof x !== 'number') || (i && k[0] <= v[i - 1][0]))) falla(`${q}: fotogramas clave [[segundo, valor, curva?], ...] en orden. Curvas: ${Object.keys(CURVAS).join(', ')}`); v.forEach(k => num(k[1], q, lo, hi)) } else num(v, q, lo, hi) }
const vColor = (c, q) => { solo(c.color, ['perfil', 'look', 'ev', 'wb', ...Object.keys(BASE)], q + '.color'); for (const [n, T] of [['perfil', PERFILES], ['look', LOOKS]]) if (c.color[n] && !T[c.color[n]] && !/\.cube$/i.test(c.color[n])) falla(`${q}.color.${n}: ${Object.keys(T).join(', ')} o una ruta .cube`); num(c.color.ev, q + '.color.ev', -6, 6) }
export function validar(p) {
  if (!(p.fps >= 1 && p.fps <= 120) || [p.ancho, p.alto].some(x => !(x >= 16 && x <= 7680) || x % 2)) falla('Formato no valido: medidas pares de hasta 7680 y fps de 1 a 120')
  if (!/^#[0-9a-f]{6}$/i.test(p.fondo)) falla('fondo: color #rrggbb')
  for (const c of p.clips) {
    const k = p.pistas.find(x => x.id === c.pista) ?? falla(`${c.id}: no existe la pista ${c.pista}`), q = c.id; solo(c, [...CAMPOS.comun, ...CAMPOS[k.tipo]], q); num(c.inicio, q + '.inicio', 0, 86400); num(c.dur, q + '.dur', .001, 86400)
    if (c.fusion && !FUSION.includes(c.fusion)) falla(`${q}.fusion: ${FUSION.join(', ')}`)
    if (c.ajuste) {
      const de = ['medio', 'desde', 'velocidad', 'volumen', 'voz', 'mejorar', 'encaje', 'fusion'].filter(x => c[x] != null); if (de.length) falla(`${q}: una capa de ajuste no lleva ${de.join(', ')}`); if (!c.color) falla(`${q}: a la capa de ajuste le falta color`); num(c.opacidad, q + '.opacidad', 0, 1); vColor(c, q)
      for (const z of ['entra', 'sale']) if (c[z]) { c[z].tipo ??= 'fundido'; solo(c[z], ['tipo', 'dur'], `${q}.${z}`); if (c[z].tipo !== 'fundido') falla(`${q}.${z}.tipo: en una capa de ajuste, fundido`); if (c[z].dur == null) falla(`${q}.${z}: falta dur`); num(c[z].dur, `${q}.${z}.dur`, .02, c.dur) }
    } else if (k.tipo !== 'grafico') {
      const m = p.medios[c.medio] ?? falla(`${q}: no existe el medio "${c.medio}"`); if (Array.isArray(c.velocidad)) { if (k.tipo === 'audio') falla(`${q}.velocidad: en audio, un solo numero`); if (c.velocidad.some(x => x?.length !== 2)) falla(`${q}.velocidad: claves [[segundo, velocidad], ...], sin curva`) } anim(c.velocidad, q + '.velocidad', .1, 16); num(c.desde, q + '.desde', 0, 86400); num(c.volumen, q + '.volumen (dB)', -90, 24)
      if (k.tipo === 'audio' && !m.audio) falla(`${q}: ${c.medio} no tiene sonido`); if (k.tipo === 'video' && m.tipo === 'audio') falla(`${q}: ${c.medio} es solo audio; ponlo en una pista de audio`)
      const nec = (c.desde ?? 0) + avance(c.velocidad, c.dur + cola(p, c)); if (m.tipo !== 'imagen' && nec > m.dur + 1.5 / p.fps) falla(`${q}: necesita llegar al segundo ${nec.toFixed(2)} de ${c.medio}, que dura ${m.dur.toFixed(2)}${cola(p, c) ? ' (cuenta la transicion del clip siguiente)' : ''}`)
      for (const z of ['entra', 'sale']) if (c[z]) { c[z].tipo ??= 'fundido'; solo(c[z], ['tipo', 'dur'], `${q}.${z}`); num(c[z].dur, `${q}.${z}.dur`, .02, c.dur); if (c[z].dur == null) falla(`${q}.${z}: falta dur`); const v = z === 'sale' ? TR.slice(0, 3) : TR; if (!v.includes(c[z].tipo)) falla(`${q}.${z}.tipo: ${v.join(', ')}`) }
      if (c.encaje) { solo(c.encaje, ['modo', 'x', 'y', 'escala', 'rotar', 'recorte', 'redondeo', 'acercar', 'foco'], q + '.encaje'); if (c.encaje.modo && !['cubrir', 'contener'].includes(c.encaje.modo)) falla(`${q}.encaje.modo: cubrir o contener`); num(c.encaje.redondeo, q + '.encaje.redondeo', 0, 2000); anim(c.encaje.acercar, q + '.encaje.acercar', 1, 10); if (c.encaje.foco && !(Array.isArray(c.encaje.foco) && c.encaje.foco.length === 2 && c.encaje.foco.every(x => x >= 0 && x <= 1))) falla(`${q}.encaje.foco: [x, y] de 0 a 1`); anim(c.encaje.x, q + '.encaje.x', -3, 3); anim(c.encaje.y, q + '.encaje.y', -3, 3); anim(c.encaje.escala, q + '.encaje.escala', .01, 10); if (![undefined, 0, 90, 180, 270, -90].includes(c.encaje.rotar)) falla(`${q}.encaje.rotar: 0, 90, 180, 270`); if (c.encaje.recorte && (c.encaje.recorte.length !== 4 || c.encaje.recorte.some(x => !(x >= 0 && x < .95)))) falla(`${q}.encaje.recorte: [izq, arriba, der, abajo] de 0 a 0.95`) }
      if (c.color) vColor(c, q)
      if (c.bajar) { solo(c.bajar, ['db'], q + '.bajar'); num(c.bajar.db, q + '.bajar.db', -60, 0) } num(c.opacidad, q + '.opacidad', 0, 1)
    } else {
      if (c.mundo) { const w = c.mundo; if (c.tipo !== 'html' || !LUGARES.includes(w.lugar) || ![w.quien, w.cosas, w.pasa, w.camara].every(Array.isArray)) falla(`${q}.mundo: lo escribe "crear_video"; aqui solo se puede cambiar "dibujo"`); if (!DIBUJOS.includes(w.dibujo)) falla(`${q}.mundo.dibujo: ${DIBUJOS.join(', ')}`) }
      if (!['texto', 'subtitulos', 'html'].includes(c.tipo)) falla(`${q}.tipo: texto, subtitulos o html`); solo(c.estilo, ESTILO, q + '.estilo'); if (c.modo && !MODOS.includes(c.modo)) falla(`${q}.modo: ${MODOS.join(', ')}`); if (c.animacion) { solo(c.animacion, ['entra', 'sale', 'dur'], q + '.animacion'); for (const z of ['entra', 'sale']) if (c.animacion[z] && !ANIM.includes(c.animacion[z])) falla(`${q}.animacion.${z}: ${ANIM.join(', ')}`) }
      if (c.tipo === 'subtitulos' && !(Array.isArray(c.lineas) && c.lineas.every(l => Array.isArray(l) && (l.length === 3 || (l.length === 4 && Array.isArray(l[3]))) && l[1] > l[0]))) falla(`${q}.lineas: [[desde, hasta, texto, inicio_de_cada_palabra?], ...] en segundos del clip`); if (c.tipo === 'texto' && !c.texto) falla(`${q}: falta texto`); if (c.tipo === 'html' && !c.html) falla(`${q}: falta html`)
    }
  }
  for (const k of p.pistas) if (k.tipo !== 'grafico') { const l = dePista(p, k.id); for (let i = 1; i < l.length; i++) if (l[i].inicio < fin(l[i - 1]) - 1e-3) falla(`En ${k.id} se pisan ${l[i - 1].id} (acaba en ${fin(l[i - 1]).toFixed(2)}) y ${l[i].id} (empieza en ${l[i].inicio.toFixed(2)}). Usa otra pista o mueve uno`) }
}
export function resumen(e) {
  const p = e.p, r = x => +x.toFixed(2)
  return { nombre: p.nombre, ruta: e.ruta, formato: `${p.ancho}x${p.alto}`, fps: p.fps, duracion: r(duracion(p)), ...(p.dibujo && { dibujo_elegido: p.dibujo }), ...(p.dibujo === 'esquema' && { como_se_cuenta: 'Este estilo va SIEMPRE sin narrador. No escribas guion ni voz: lo cuentan la animacion, un "rotulo" corto por escena, los nombres de las piezas, la musica y los sonidos. Skills por-dentro' }), ...(/^reto-/.test(p.dibujo ?? '') && { como_se_cuenta: 'Este estilo es un juego: notas que caen al compas y el publico las sigue con los dedos o los pies. SIEMPRE sin narrador ni guion: lo hace entero la herramienta "reto", sobre una cancion elegida. Skills reto-de-ritmo' }), ...(p.dibujo === 'barrio' && { como_se_cuenta: 'Este estilo trae su forma de contar. Cuento de humor o emocion: molde J de "guion". Misterio: molde M. En primera persona, y con el ejemplo entero en skills guion-que-engancha' }), medios: Object.keys(p.medios).length, pistas: p.pistas.map(k => ({ ...k, clips: dePista(p, k.id).map(({ pista, ...c }) => ({ ...c, inicio: r(c.inicio), dur: r(c.dur), html: c.html ? '(html)' : undefined, css: undefined, ...(c.mundo && { mundo: { lugar: c.mundo.lugar, dibujo: c.mundo.dibujo, quien: c.mundo.quien.map(x => x.nombre + ' ' + x.hace), cosas: c.mundo.cosas.map(x => x.cosa) } }) })) })), notas_del_usuario: p.notas.filter(n => !n.hecha) }
}
