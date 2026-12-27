// Cuando puede exportar una IA. Los modelos pequenos exportan sin montar nada o sin que nadie lo pida: aqui se les para y se les dice que hacer.
import { duracion } from './tiempo.js'
const PIDE = /exp[oó]rt|descarg|download|render|\bmp4\b|\bmov\b/i, NIEGA = /\b(no|sin|nunca|deja(?:r|d)? de|para de|don['’]?t|do not|not|never|stop|without)\s+(?:\S+\s+){0,2}?(?:exp[oó]rt|descarg|download|render)/i
const SI = /^\W*(s[ií]|vale|ok(?:ay)?|dale|venga|claro|adelante|perfecto|hazlo|yes|yep|sure|go|please|do it)(?!\p{L})/iu
/** pide: lo ultimo que ha escrito la persona. antes: lo ultimo que le dijo la IA, por si solo contesta "si". */
export function quiereExportar(pide = '', antes = '') { if (NIEGA.test(pide)) return false; return PIDE.test(pide) || pide.length < 60 && SI.test(pide) && PIDE.test(antes) }
const seMueve = c => c.tipo === 'html' && /@keyframes|data-estilo=/.test((c.css ?? '') + (c.html ?? ''))
/** Que le falta a la linea de tiempo para ser un video. null: esta bien. */
export function sinMontar(p) {
  const sueltos = Object.entries(p.medios).filter(([k, m]) => m.tipo !== 'audio' && !p.clips.some(c => c.medio === k)).map(([k]) => k).slice(0, 12), coloca = sueltos.length ? `Tienes sin colocar: ${sueltos.join(', ')}. Ponlos asi: editar {"operaciones":[{"op":"secuencia","pista":"V1","clips":[{"medio":"${sueltos[0]}","desde":0,"dur":3}]}]}` : 'Crea las escenas con "crear_video" {"escenas":[...]}: entran solas en la linea de tiempo'
  if (!duracion(p)) return `La linea de tiempo esta VACIA: no hay video. ${coloca}`
  if (!p.clips.some(c => seMueve(c) || c.medio && ['video', 'imagen'].includes(p.medios[c.medio]?.tipo))) return `En la linea de tiempo solo hay textos quietos o sonido: eso no es un video. ${sueltos.length ? coloca : 'Rehazlo con "crear_video" {"escenas":[...]}, con "voz" en cada escena, y quita con "editar" los textos sueltos'}`
  return null
}
/** El motivo para no exportar todavia, o null. pide === undefined: IA de otra aplicacion, no se sabe que le han dicho. ya: este mismo montaje ya se freno una vez. */
export function freno(p, { pide, antes, ya } = {}) {
  const f = sinMontar(p); if (f && (!duracion(p) || !ya)) return `ESPERA, no se exporta. ${f}. Despues mira el resultado con "ver"`
  if (pide !== undefined && !quiereExportar(pide, antes)) return 'ESPERA, no se exporta: la persona no lo ha pedido. El video es la linea de tiempo y ya lo esta viendo ahi; exportar no la cambia ni ensena nada nuevo. Sigue montando con "crear_video" o "editar", compruebalo con "ver" y termina contando que has hecho. No vuelvas a llamar a "exportar"'
  return null
}
