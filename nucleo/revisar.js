// Busca fallos en el montaje y propone un arreglo para cada uno. Aqui solo se decide: las medidas (luz, volumen, textos) llegan en "med".
// Cada arreglo son operaciones normales de "editar", asi que se validan y se deshacen como cualquier otro cambio.
import { Editor } from './proyecto.js'
import { avance, base, dePista, duracion, fin, pistas } from './tiempo.js'
const r2 = x => +x.toFixed(2), s = x => r2(x).toString().replace('.', ',') + ' s', maxClave = v => Array.isArray(v) ? Math.max(...v.map(k => k[1])) : v ?? 1
/** Las operaciones, solo si el proyecto las admite. */
const sirve = (p, ops) => { try { new Editor(p).aplicar(structuredClone(ops)); return ops } catch { return null } }
const primero = (p, L) => { for (const [ops, dice] of L) if (ops && sirve(p, ops)) return { ops, arreglo: dice }; return {} }
const corto = c => (c.texto ?? c.medio ?? 'clip').replace(/\s+/g, ' ').slice(0, 40)

function huecos(p) {
  const D = duracion(p), q = 1 / p.fps, T = [...pistas(p, 'video').flatMap(k => dePista(p, k.id).filter(c => c.medio)), ...pistas(p, 'grafico').flatMap(k => dePista(p, k.id).filter(c => c.tipo !== 'subtitulos'))].sort((a, b) => a.inicio - b.inicio), r = []; let t = 0
  for (const c of T) { if (c.inicio > t + q / 2) r.push([t, c.inicio, c]); t = Math.max(t, fin(c)) } if (D > t + q / 2) r.push([t, D, null])
  const V = p.clips.filter(c => c.medio && p.pistas.find(k => k.id === c.pista).tipo === 'video')
  return r.map(([a, b, sig]) => {
    const d = b - a, ant = V.find(c => Math.abs(fin(c) - a) < q / 2), cruza = p.clips.some(c => c.inicio < b - q / 2 && fin(c) > a + q / 2), L = [], alarga = ant && [[{ op: 'cambiar', id: ant.id, dur: b - ant.inicio }], `Alargar "${corto(ant)}" hasta tapar el hueco`]
    if (sig) {
      if (!cruza) L.push([[{ op: 'desplazar', desde: b, por: -d }], `Juntar los clips: el vídeo dura ${s(d)} menos`]); if (alarga) L.push(alarga)
      const m = p.medios[sig.medio], fijo = !Array.isArray(sig.velocidad) && !['x', 'y', 'escala', 'acercar'].some(k => Array.isArray(sig.encaje?.[k])), de = (sig.desde ?? 0) - d * (Array.isArray(sig.velocidad) ? 1 : sig.velocidad ?? 1); if (m && fijo && (m.tipo === 'imagen' || de >= 0)) L.push([[{ op: 'cambiar', id: sig.id, inicio: a, dur: sig.dur + d, ...(m.tipo !== 'imagen' && { desde: +de.toFixed(4) }) }], `Empezar antes "${corto(sig)}" hasta tapar el hueco`])
    } else if (a > 0) {
      if (alarga) L.push(alarga); const F = p.clips.filter(c => fin(c) > a + q / 2)
      if (!F.some(c => c.voz)) L.push([F.map(c => c.inicio >= a - q / 2 ? { op: 'quitar', ids: [c.id] } : { op: 'cambiar', id: c.id, dur: a - c.inicio, ...(p.medios[c.medio] && { sale: { tipo: 'fundido', dur: Math.min(1, (a - c.inicio) / 2) } }) }), 'Terminar el sonido a la vez que la imagen'])
    }
    return { id: `hueco:${sig?.id ?? 'final'}`, grave: 1, t: a, dur: d, titulo: sig ? 'Se queda en negro' : a > 0 ? 'El final se queda en negro' : 'No hay imagen', detalle: `No hay imagen durante ${s(d)}.`, clips: [ant?.id, sig?.id].filter(Boolean), ...primero(p, L) }
  })
}

async function imagen(p, med) {
  const r = huecos(p), rotos = new Set(Object.keys(p.medios).filter(k => p.clips.some(c => c.medio === k) && !med.existe(p.medios[k]))), V = pistas(p, 'video').flatMap(k => dePista(p, k.id).filter(c => c.medio)), q = 1 / p.fps
  for (const k of rotos) { const C = p.clips.filter(c => c.medio === k); r.push({ id: `falta:${k}`, grave: 1, t: Math.min(...C.map(c => c.inicio)), titulo: 'Falta un archivo', detalle: `No encuentro ${p.medios[k].ruta}. Quizás se ha movido o borrado.`, clips: C.map(c => c.id) }) }
  for (const c of V) {
    if (rotos.has(c.medio)) continue; const m = p.medios[c.medio], e = c.encaje ?? {}, z = base(p, m, e).s * maxClave(e.escala) * maxClave(e.acercar)
    if (c.dur < .2 - 1e-6) { const a = V.find(x => x.pista === c.pista && Math.abs(fin(x) - c.inicio) < q / 2), b = V.find(x => x.pista === c.pista && Math.abs(x.inicio - fin(c)) < q / 2); r.push({ id: `destello:${c.id}`, grave: 2, t: c.inicio, titulo: 'Plano demasiado corto', detalle: `"${corto(c)}" dura ${s(c.dur)}: se ve como un parpadeo.`, clips: [c.id], ...(a && b ? primero(p, [[[{ op: 'quitar', ids: [c.id] }, { op: 'cambiar', id: a.id, dur: fin(c) - a.inicio }], `Quitarlo y alargar "${corto(a)}"`]]) : {}) }) }
    if (z > 2.5) r.push({ id: `borroso:${c.id}`, grave: 3, t: c.inicio, titulo: 'Puede verse borroso', detalle: `"${corto(c)}" es de ${m.ancho}×${m.alto} y se amplía ${z.toFixed(1).replace('.', ',')} veces.`, clips: [c.id] })
    if (m.log && (c.color?.perfil ?? 'rec709') === 'rec709') r.push({ id: `apagado:${c.id}`, grave: 2, t: c.inicio, titulo: 'Colores apagados', detalle: `"${corto(c)}" está grabado en log y se ve gris.`, clips: [c.id], ...primero(p, [[[{ op: 'cambiar', id: c.id, color: { perfil: m.log } }], 'Pasarlo a color normal']]) })
  }
  const vid = V.filter(c => p.medios[c.medio].tipo === 'video'), tr = c => [c.desde ?? 0, (c.desde ?? 0) + avance(c.velocidad, c.dur)]
  vid.sort((a, b) => a.inicio - b.inicio).forEach((c, i) => { const [a, b] = tr(c), o = vid.slice(0, i).find(x => { const [y, z] = tr(x); return x.medio === c.medio && fin(x) <= c.inicio + q / 2 && Math.min(b, z) - Math.max(a, y) > .6 * Math.min(b - a, z - y) }); if (o) r.push({ id: `repetido:${c.id}`, grave: 3, t: c.inicio, titulo: 'Plano repetido', detalle: `Este trozo de "${corto(c)}" ya sale en ${s(o.inicio)}.`, clips: [c.id] }) })
  const tapa = t => p.clips.some(c => c.tipo === 'html' && t >= c.inicio && t < fin(c)), L = V.filter(c => !rotos.has(c.medio) && c.dur >= .2 && !c.fusion), n = L.length > 150 ? [.5] : [.25, .5, .75]
  const luz = await med.luz(p, L.flatMap(c => n.map(k => c.inicio + c.dur * k)).filter(t => !tapa(t)))
  for (const c of L) {
    const x = n.map(k => c.inicio + c.dur * k), encima = t => pistas(p, 'video').flatMap(k => dePista(p, k.id).filter(o => o.medio && t >= o.inicio && t < fin(o))).at(-1) === c, M = x.filter(encima).map(t => luz.get(t)).filter(Boolean); if (!M.length || !M.every(v => v.media < .15 && v.alto < .45)) continue
    const lin = M.reduce((a, v) => a + v.lineal, 0) / M.length, negro = M.every(v => v.alto < .03), ev = Math.min(2.5, Math.max(.3, Math.log2(.075 / Math.max(lin, 1e-4)))), fue = c.color?.ev ?? 0
    r.push({ id: `oscuro:${c.id}`, grave: 2, t: c.inicio, titulo: negro ? 'Se ve casi negro' : 'Plano muy oscuro', detalle: `Cuesta ver lo que pasa en "${corto(c)}".`, clips: [c.id], ...(negro || fue > 2 ? {} : primero(p, [[[{ op: 'cambiar', id: c.id, color: { ev: r2(Math.min(4, fue + ev)) } }], 'Aclararlo']])) })
  }
  return r
}

async function sonido(p, med) {
  const r = [], pista = c => p.pistas.find(k => k.id === c.pista), muda = k => !!(k.silenciada || k.oculta), S = p.clips.filter(c => p.medios[c.medio]?.audio && med.existe(p.medios[c.medio])), voz = S.filter(c => c.voz), vol = c => (c.volumen ?? 0) + (pista(c).volumen ?? 0), N = new Map()
  for (const c of voz) {
    const k = pista(c), calla = muda(k) || vol(c) <= -50, rara = Array.isArray(c.velocidad); if (!calla && !rara) continue
    r.push({ id: `muda:${c.id}`, grave: 1, t: c.inicio, titulo: 'La voz no se oye', detalle: rara ? `"${corto(c)}" cambia de velocidad y por eso va sin sonido.` : muda(k) ? `La pista ${k.id} está silenciada.` : `"${corto(c)}" tiene el volumen quitado.`, clips: [c.id], ...(rara || k.oculta ? {} : primero(p, [[k.silenciada ? [{ op: 'pista', id: k.id, silenciada: false }] : [{ op: 'cambiar', id: c.id, volumen: 0 }], 'Volver a oírla']])) })
  }
  const oye = S.filter(c => !muda(pista(c)) && !Array.isArray(c.velocidad) && vol(c) > -50), hablan = oye.filter(c => c.voz && c.dur >= .8), junto = (a, b) => Math.min(fin(a), fin(b)) - Math.max(a.inicio, b.inicio), fondo = oye.filter(c => !c.voz && c.dur > 2.5 && hablan.some(v => junto(c, v) > .8))
  await med.niveles([...hablan, ...fondo], p).then(L => [...hablan, ...fondo].forEach((c, i) => { if (L[i] > -60) N.set(c.id, L[i] + vol(c)) }))
  const H = hablan.filter(c => N.has(c.id)), o = H.map(c => N.get(c.id)).sort((a, b) => a - b), ref = o[Math.floor(o.length / 2)]
  for (const c of H) { const d = N.get(c.id) - ref; if (Math.abs(d) > 6) r.push({ id: `voz:${c.id}`, grave: 2, t: c.inicio, titulo: d < 0 ? 'La voz baja de golpe' : 'La voz sube de golpe', detalle: `"${corto(c)}" se oye ${d < 0 ? 'mucho más bajo' : 'mucho más alto'} que el resto.`, clips: [c.id], ...primero(p, [[[{ op: 'cambiar', id: c.id, volumen: r2(Math.min(24, (c.volumen ?? 0) - d)) }], 'Igualarla con las demás']]) }) }
  for (const c of fondo) {
    if (!N.has(c.id)) continue; const v = H.filter(h => junto(c, h) > .8).map(h => N.get(h.id)); if (!v.length) continue; const L = Math.min(...v), baja = c.bajar ? -(c.bajar.db ?? -14) : 0, sobra = N.get(c.id) - baja - (L - 8); if (sobra <= 0) continue
    const db = Math.round(-Math.min(30, Math.max(8, N.get(c.id) - (L - 16)))), enAudio = pista(c).tipo === 'audio'; r.push({ id: `tapa:${c.id}`, grave: 1, t: Math.max(c.inicio, Math.min(...H.filter(h => junto(c, h) > .8).map(h => h.inicio))), titulo: 'El fondo tapa la voz', detalle: `"${corto(c)}" suena casi tan alto como quien habla.`, clips: [c.id], ...primero(p, [[enAudio && [{ op: 'cambiar', id: c.id, bajar: { db } }], 'Bajarlo solo mientras hablan'], [[{ op: 'cambiar', id: c.id, volumen: (c.volumen ?? 0) + db }], 'Bajarlo']]) })
  }
  const D = duracion(p); if (D > 4) {
    const C = await med.callados(p), todo = C.some(([a, b]) => b - a > D - .3); if (todo) r.push({ id: 'sin-sonido', grave: 3, t: 0, titulo: 'No suena nada', detalle: 'El vídeo no tiene sonido.', clips: [] })
    else if (C.length > 2 && C.reduce((x, [a, b]) => x + b - a, 0) > D * .6) r.push({ id: 'solo-efectos', grave: 3, t: 0, titulo: 'Solo suenan efectos', detalle: 'Le falta una voz o música de fondo.', clips: [] })
    else C.filter(([a, b]) => b - a >= 1.5 && b < D - .3).forEach(([a, b]) => { const c = p.clips.find(c => c.medio && p.pistas.find(k => k.id === c.pista).tipo === 'video' && a + .05 >= c.inicio && a + .05 < fin(c)); r.push({ id: `silencio:${c?.id ?? 'x'}:${c ? Math.round(a - c.inicio) : Math.round(a)}`, grave: 3, t: a, dur: b - a, titulo: 'Silencio largo', detalle: `No suena nada durante ${s(b - a)}.`, clips: c ? [c.id] : [] }) })
  }
  return r
}

async function textos(p, med) {
  const r = [], D = duracion(p), vis = new Set(pistas(p, 'grafico').map(k => k.id)), G = p.clips.filter(c => vis.has(c.pista)), vertical = p.alto / p.ancho > 1.6
  for (const c of G) {
    if (c.tipo === 'texto') {
      const n = c.texto.trim().split(/\s+/).length, pide = Math.max(.8, .4 + n * .24); if (c.dur < pide - .05) { const libre = c.inicio + pide <= D + 1e-3 && !G.some(x => x !== c && x.pista === c.pista && x.inicio >= fin(c) - 1e-3 && x.inicio < c.inicio + pide); r.push({ id: `leer:${c.id}`, grave: 2, t: c.inicio, titulo: 'No da tiempo a leerlo', detalle: `"${corto(c)}" solo está ${s(c.dur)} en pantalla.`, clips: [c.id], ...primero(p, [[libre && [{ op: 'cambiar', id: c.id, dur: pide }], `Dejarlo ${s(pide)}`]]) }) }
    }
    if (c.tipo !== 'subtitulos' || !c.lineas.length) continue
    const L = c.lineas, orden = L.map((l, i) => [l, i]).sort((a, b) => a[0][0] - b[0][0]).map(x => x[1]), nuevas = f => L.map((l, i) => { const k = orden.indexOf(i), b = f(l, L[orden[k + 1]]); return b === l[1] ? l : [l[0], r3(b), ...l.slice(2)] }), r3 = x => +x.toFixed(3)
    const cps = l => l[2].length / (l[1] - l[0]), rap = l => l[2].length > 8 && cps(l) > 24, R = L.filter(rap), pisa = orden.filter((i, k) => k && L[i][0] < L[orden[k - 1]][1] - .02), fuera = Math.max(...L.map(l => l[1])), T = l => r2(c.inicio + l[0])
    if (R.length) { const N = nuevas((l, sig) => rap(l) ? Math.max(l[1], Math.min(l[0] + l[2].length / 18, sig?.[0] ?? c.dur, c.dur)) : l[1]), queda = N.filter(rap).length; r.push({ id: `rapido:${c.id}`, grave: 2, t: T(R[0]), titulo: 'Subtítulos demasiado rápidos', detalle: `${R.length === 1 ? 'Uno no da' : R.length + ' no dan'} tiempo a leerse: "${R[0][2].slice(0, 50)}".`, clips: [c.id], ...(queda < R.length ? primero(p, [[[{ op: 'cambiar', id: c.id, lineas: N }], queda ? `Dejar más tiempo los que se puede (${R.length - queda} de ${R.length})` : 'Dejarlos más tiempo en pantalla']]) : {}) }) }
    if (pisa.length) r.push({ id: `pisado:${c.id}`, grave: 2, t: T(L[pisa[0]]), titulo: 'Subtítulos que se pisan', detalle: `"${L[pisa[0]][2].slice(0, 50)}" empieza antes de que acabe el anterior.`, clips: [c.id], ...primero(p, [[[{ op: 'cambiar', id: c.id, lineas: nuevas((l, sig) => sig && sig[0] < l[1] && sig[0] > l[0] ? sig[0] : l[1]) }], 'Acabar cada uno cuando empieza el siguiente']]) })
    if (fuera > c.dur + .25) r.push({ id: `cortado:${c.id}`, grave: 1, t: fin(c), titulo: 'Subtítulos cortados', detalle: 'Los últimos no llegan a verse enteros.', clips: [c.id], ...primero(p, [[c.inicio + fuera <= D + .05 && [{ op: 'cambiar', id: c.id, dur: fuera }], 'Alargarlos hasta el final']]) })
  }
  for (const m of await med.textos(p)) {
    const c = G.find(x => x.id === m.id); if (!c) continue; const w = m.x1 - m.x0, h = m.y1 - m.y0, sale = m.x0 < -.004 || m.x1 > 1.004 || m.y0 < -.004 || m.y1 > 1.004, zona = vertical && !sale && (m.y0 < .13 || m.y1 > .82); if (!sale && !zona) continue
    const [a, b] = vertical ? [.15, .8] : [.04, .96], k = Math.min(1, .92 / w, (b - a) / h), mete = (v, lo, hi, x0, x1) => v + (x0 < lo ? lo - x0 : x1 > hi ? hi - x1 : 0), chico = k < 1, que = c.tipo === 'subtitulos' ? 'Los subtítulos' : `"${corto(c)}"`
    const estilo = chico ? { tam: Math.floor(m.tam * k * .97), x: .5, y: (a + b) / 2, alinear: 'centro' } : { x: +mete(m.x, .04, .96, m.x0, m.x1).toFixed(4), y: +mete(m.y, a, b, m.y0, m.y1).toFixed(4) }
    r.push({ id: `${sale ? 'fuera' : 'zona'}:${c.id}`, grave: sale ? 1 : 3, t: r2(c.inicio + (m.l ?? 0)), titulo: sale ? 'Texto fuera de la pantalla' : 'TikTok o Reels pueden taparlo', detalle: sale ? `${que} se ${c.tipo === 'subtitulos' ? 'salen' : 'sale'} del cuadro.` : `${que} ${c.tipo === 'subtitulos' ? 'están' : 'está'} donde esas apps ponen sus botones.`, clips: [c.id], ...primero(p, [[[{ op: 'cambiar', id: c.id, estilo }], chico ? 'Hacerlo más pequeño y centrarlo' : 'Moverlo a una zona visible']]) })
  }
  return r
}
const PARTES = { imagen, sonido, textos }, DE = { hueco: 'imagen', falta: 'imagen', destello: 'imagen', borroso: 'imagen', apagado: 'imagen', repetido: 'imagen', oscuro: 'imagen', muda: 'sonido', voz: 'sonido', tapa: 'sonido', 'sin-sonido': 'sonido', silencio: 'sonido', 'solo-efectos': 'sonido', leer: 'textos', rapido: 'textos', pisado: 'textos', cortado: 'textos', fuera: 'textos', zona: 'textos' }
/** Fallos del proyecto, los mas graves primero. "id" solo mira la parte de ese fallo. */
export async function revisar(p, med, id) {
  const r = (await Promise.all(Object.entries(PARTES).filter(([k]) => !id || DE[id.split(':')[0]] === k).map(([, f]) => f(p, med)))).flat()
  return r.map(x => ({ ...x, t: r2(x.t), ...(x.dur && { dur: r2(x.dur) }) })).sort((a, b) => a.grave - b.grave || a.t - b.t)
}
/** Resuelve varios fallos de una vez sobre una copia. Devuelve las operaciones, para aplicarlas en un solo paso. */
export async function resolver(p, ids, med) {
  const e = new Editor(p), ops = [], hechos = [], no = []
  for (const id of ids) { const x = (await revisar(e.p, med, id)).find(x => x.id === id); if (!x) continue; if (!x.ops) { no.push(id); continue } e.aplicar(structuredClone(x.ops)); ops.push(...structuredClone(x.ops)); hechos.push(x.titulo) }
  return { ops, hechos, no }
}
