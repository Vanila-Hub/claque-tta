/** Las voces, con nombre: el numero es el de Supertonic (primero las de mujer, despues las de hombre). */
export const VOCES = { lucia: 0, sara: 1, elena: 2, marta: 3, nora: 4, hugo: 5, mateo: 6, leo: 7, bruno: 8, dario: 9, rodrigo: 5, ximena: 0 }
/** Las que hablan con la tarjeta grafica (nucleo/viva.js): su numero en el modelo y su archivo. */
export const VIVAS = { rodrigo: ['default_87250baa043e5bba', 'Rodrigo_es_M_1'], ximena: ['default_43e790fc116fd62a', 'Ximena_es_F_1'] }
/** Con que energia se lee. "animada": mas rapida, con subidas y bajadas, para accion y deporte. La mezcla se eligio probando: mas dosis acaba en gritos. */
export const ANIMOS = ['tranquila', 'animada', 'euforica', 'intriga'], ANIMO = { rodrigo: { 'texture.authoritative': 2, 'pitch.pitch_range': 2, 'mood.arousal': 1.5, 'delivery.tempo': .7 }, ximena: { 'pitch.pitch_range': 2, 'mood.arousal': 1.3, 'delivery.tempo': .8 } }
const ACCION = /boxe|\bmma\b|\bufc\b|pelea|combate|punet|punetazo|nocaut|knockout|futbol|\bgol(es)?\b|deport|atlet|anime|manga|superheroe|batalla|carrera|persecucion|velocidad|explosi|record|gimnasio|entren|musculo|videojuego|gaming|tiburon|depredador|locura|brutal|increible/g, CALMA = /leyenda|cuento|dormir|triste|muerte|murio|guerra|poesia|medita|relaj|duelo|holocausto|enfermedad|cancer|suicid/g
/** La animada es la de siempre (la eligio Franky); la tranquila, solo si el tema es claramente triste o de cuento. */
export const animoAuto = (texto, dibujo) => { const s = String(texto ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), a = (s.match(ACCION) ?? []).length, c = (s.match(CALMA) ?? []).length; return a + (/^(atleta|anime|comic)$/.test(dibujo ?? '') ? 2 : 0) >= c ? 'animada' : 'tranquila' }
/** Quien las sustituye si no pueden hablar. */
export const SUPLENTE = { rodrigo: 'hugo', ximena: 'lucia' }

/** Como se lee cada animo. "euforica": cuentos con humor; sube y baja mas que la animada. "intriga": misterio que se va abriendo, seguido y sin correr. Las dos, a unas 3 palabras por segundo (medido): a 4 no se siguen. */
export const MANDOS = { animada: ANIMO, euforica: { rodrigo: { 'pitch.pitch_range': 2.6, 'mood.arousal': 2, 'delivery.tempo': -.4 }, ximena: { 'pitch.pitch_range': 2.6, 'mood.arousal': 1.9, 'delivery.tempo': -.6 } }, intriga: { rodrigo: { 'texture.authoritative': 1.5, 'pitch.pitch_range': 1.8, 'mood.arousal': .9, 'delivery.tempo': -.6 }, ximena: { 'pitch.pitch_range': 1.8, 'mood.arousal': .9, 'delivery.tempo': -.8 } } }
/** Papeles: una voz de las de siempre, subida o bajada en semitonos. Ninguna imita a nadie de verdad. */
export const PAPELES = { nino: ['ximena', 4], nina: ['ximena', 5.5], chico: ['rodrigo', 2], abuela: ['ximena', -2], abuelo: ['rodrigo', -1.5], gigante: ['rodrigo', -5], duende: ['ximena', 8] }
export const TODAS = [...Object.keys(PAPELES), ...Object.keys(VOCES)]
const llano = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
/** La voz de un personaje: la que traiga, o la que pega con lo que es. */
export function papelDe(nombre, r = {}) {
  if (TODAS.includes(r.voz)) return r.voz; const n = llano(nombre), s = llano(r.ser ?? r.tipo)
  if (/gigante|monstruo|ogro|demonio|troll|dragon/.test(n + s)) return 'gigante'; if (/duende|hada|raton/.test(n + s)) return 'duende'; if (/abuela|bisabuela|anciana|vieja/.test(n)) return 'abuela'; if (/abuelo|anciano|viejo/.test(n)) return 'abuelo'
  const ella = !r.barba && (/^(madre|mama|mujer|profesora|doctora|carmen|isabel|raquel|ines|beatriz|pilar|luz|sol)\b/.test(n) || /a$/.test(n.split(/\s+/)[0]) && !/^(papa|luca|policia|guardia|artista|borja|noa?h)\b/.test(n))
  if (s === 'nino' || /^(nino|nina|hijo|hija|bebe)\b/.test(n)) return ella ? 'nina' : 'nino'; return ella ? 'ximena' : 'rodrigo'
}
/** El animo de un cuento: si hay ruido a compas o es de risa, euforica; si se investiga algo, intriga. */
export const animoCuento = (texto, coro) => !coro && (llano(texto).match(/nadie sabe|secreto|descubr|bajamos|bajo tierra|sotano|mapa|nota|documento|maquina|antepasad|regla|escrit|investig|desaparec|puerta|guerra|nunca/g) ?? []).length >= 3 ? 'intriga' : 'euforica'
/** Quien narra si nadie lo ha dicho. Un cuento en primera persona lo cuenta su protagonista, con voz de crio; lo demas, una vez ella y otra el, segun el nombre del video. */
export function narradorDe(nombre, { cuento = false, prota, reparto = {} } = {}) {
  if (cuento) { const p = papelDe(prota ?? '', reparto[prota]); return { rodrigo: reparto[prota]?.barba || reparto[prota]?.traje ? 'rodrigo' : 'nino', ximena: 'nina' }[p] ?? p } return [...String(nombre ?? '')].reduce((a, c) => (a * 31 + c.codePointAt(0)) >>> 0, 7) % 2 ? 'ximena' : 'rodrigo'
}
