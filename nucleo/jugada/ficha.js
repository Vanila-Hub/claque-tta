// "Jugada": un gol o una jugada contada en pixel art. Directo con marcador, repeticion lenta con la trayectoria y rotulos, y celebracion.
// Aqui se repasan los datos. Sin dibujo: lo usan la herramienta, el sonido y las pruebas. El campo: x de 0 a 105 (la porteria atacada esta en x=105), y de 0 a 68 (centro 34), z hacia arriba, en metros.
const falla = m => { throw Error(m) }, txt = (v, n = 60) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n)
const num = (v, a, b, d) => { const n = Number(v); return v == null || v === '' || !Number.isFinite(n) ? d : Math.min(b, Math.max(a, n)) }
const color = (v, d) => /^#[0-9a-f]{6}$/i.test(v) ? v : d
export const HACE = ['chuta', 'cabecea', 'estirada', 'cae', 'celebra'], TOQUES = ['pie', 'cabeza', 'red', 'mano']
const equipo = (e, d) => ({ camiseta: color(e?.camiseta, d.camiseta), rayas: e?.rayas ? color(e.rayas, '') : d.rayas ?? '', pantalon: color(e?.pantalon, d.pantalon), medias: color(e?.medias, d.medias), portero: color(e?.portero, d.portero) })
const ARBITRO = { camiseta: '#1b1b22', rayas: '', pantalon: '#1b1b22', medias: '#1b1b22', portero: '#1b1b22' }
/** Datos completos y con sus topes. Falla explicando que falta. */
export function repasa(E0 = {}) {
  const L = E0.jugadores, B = E0.balon
  if (!Array.isArray(L) || L.length < 2) falla('Falta "jugadores": [{"id","equipo":"local|visitante","n":7,"ruta":[[segundo,x,y],...]}], al menos el que marca y el portero')
  if (!Array.isArray(B) || B.length < 2) falla('Falta "balon": [[segundo,x,y,altura,"pie|cabeza|red"],...] con cada toque')
  if (L.length > 28) falla('Como mucho 28 personas en el campo')
  const punto = (p, que) => { if (!Array.isArray(p) || ![p[0], p[1], p[2]].every(v => Number.isFinite(+v))) falla(`${que}: cada punto es [segundo, x, y]`); return [num(p[0], 0, 20, 0), num(p[1], -4, 109, 50), num(p[2], -4, 72, 34)] }
  const balon = B.map(p => [...punto(p, 'balon'), num(p[3], 0, 15, .11), TOQUES.includes(p[4]) ? p[4] : '']).sort((a, b) => a[0] - b[0])
  const directo = num(E0.directo, 3, 15, Math.min(15, balon.at(-1)[0] + 1.4)), red = balon.find(p => p[4] === 'red'), gol = E0.gol === null ? null : num(E0.gol, 0, directo, red ? red[0] : null)
  const jugadores = L.map((j, i) => { const id = txt(j.id, 24) || 'j' + i; if (!Array.isArray(j.ruta) || !j.ruta.length) falla(`El jugador "${id}" no tiene "ruta"`); return { id, equipo: ['visitante', 'arbitro'].includes(j.equipo) ? j.equipo : 'local', portero: !!j.portero, n: Math.round(num(j.n, 0, 99, 0)), nombre: txt(j.nombre, 14).toUpperCase(), pelo: color(j.pelo, '#2a1a10'), piel: color(j.piel, '#d9a374'), ruta: j.ruta.map(p => punto(p, id)).sort((a, b) => a[0] - b[0]), acciones: [].concat(j.acciones ?? []).filter(a => HACE.includes(a?.tipo)).map(a => ({ t: num(a.t, 0, 20, 0), tipo: a.tipo })) } })
  const m = E0.marcador ?? {}, marcador = { local: txt(m.local || 'LOC', 3).toUpperCase(), visitante: txt(m.visitante || 'VIS', 3).toUpperCase(), goles: [0, 1].map(i => Math.round(num(m.goles?.[i], 0, 99, 0))), marca: m.marca === 'visitante' ? 1 : 0, torneo: txt(m.torneo, 24).toUpperCase(), fase: txt(m.fase, 16).toUpperCase(), minuto: /^\d{1,3}:\d\d$/.test(m.minuto) ? m.minuto : '' }
  const R = E0.repeticion ?? {}, de = num(R.de, 0, directo - .5, Math.max(0, (gol ?? directo) - 2.6)), rep = { de, a: num(R.a, de + .5, directo, Math.min(directo, (gol ?? directo) + .8)), velocidad: num(R.velocidad, .2, 1, .4), rotulos: [].concat(R.rotulos ?? []).slice(0, 6).map(r => ({ t: num(r.t, 0, directo, de), texto: txt(r.texto, 16).toUpperCase(), quien: txt(r.quien, 24) })).filter(r => r.texto) }
  const F = E0.final ?? {}, final = { dur: num(F.dur, 2, 6, 3.4), quien: jugadores.find(j => j.id === F.quien)?.id ?? jugadores[0].id, arriba: txt(F.arriba, 22).toUpperCase(), abajo: txt(F.abajo, 40).toUpperCase() }
  const dur = directo + (rep.a - rep.de) / rep.velocidad + final.dur
  const K = E0.camara, camara = K && [K.x, K.y, K.z].every(Number.isFinite) ? { x: num(K.x, -50, 160, 64), y: num(K.y, 72, 180, 90), z: num(K.z, 6, 60, 20) } : null
  return { jugada: true, camara, titulo: txt(E0.titulo, 44).toUpperCase(), firma: txt(E0.firma, 24).toUpperCase(), marcador, equipos: { local: equipo(E0.equipos?.local, { camiseta: '#c8102e', pantalon: '#1d2a5b', medias: '#1d2a5b', portero: '#f2c200' }), visitante: equipo(E0.equipos?.visitante, { camiseta: '#f4f4f4', pantalon: '#16161c', medias: '#f4f4f4', portero: '#3ec46d' }), arbitro: ARBITRO }, jugadores, balon, directo, gol, repeticion: rep, final, dur, pantalla: E0.pantalla ?? [1080, 1920], escenas: [{ dur }] }
}
/** Lo que le falta para estar al nivel. */
export function examen(E) {
  const F = [], P = E.balon
  if (!E.titulo) F.push('Falta "titulo": la pregunta que engancha ("¿El gol mas importante del año?")')
  if (E.jugadores.length < 6) F.push('Pon 6 jugadores o mas: con menos el campo parece vacio')
  if (!E.jugadores.some(j => j.portero)) F.push('Falta un portero ("portero": true)')
  if (E.repeticion.rotulos.length < 2) F.push('"repeticion.rotulos": 2 o mas, uno por momento clave ({"t","texto","quien"})')
  if (P.filter(p => p[4]).length < 2) F.push('Marca los toques del "balon" (quinto valor: "pie", "cabeza", "red"): de ahi salen los golpes')
  for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2]), s = P[i][0] - P[i - 1][0]; if (s > 0 && d / s > 45) F.push(`El balon va a ${Math.round(d / s * 3.6)} km/h en el segundo ${P[i - 1][0]}: separa mas esos toques`) }
  for (const j of E.jugadores) for (let i = 1; i < j.ruta.length; i++) { const d = Math.hypot(j.ruta[i][1] - j.ruta[i - 1][1], j.ruta[i][2] - j.ruta[i - 1][2]), s = j.ruta[i][0] - j.ruta[i - 1][0]; if (s > 0 && d / s > 11) F.push(`"${j.id}" corre a ${(d / s).toFixed(0)} m/s: como mucho 10`) }
  if (E.dur < 12 || E.dur > 40) F.push(`Dura ${E.dur.toFixed(0)} s: de 15 a 30 es lo que funciona`)
  return F
}
