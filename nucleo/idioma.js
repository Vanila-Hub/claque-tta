// Idiomas. El español es el texto base y va escrito en el codigo; los demas son diccionarios (ver ingles.js).
//   tx`Arreglar ${n}` o tx('Arreglar'): textos que escribe la ventana.
//   tr(texto): frases ya hechas que llegan del motor o de proyectos guardados. El motor habla siempre en español, asi la IA y las pruebas no cambian.
import { MOTOR, VENTANA } from './ingles.js'
export const IDIOMAS = { es: 'Español', en: 'English' }
let idioma = globalThis.location ? new URLSearchParams(location.search).get('idioma') : 'es'; if (!Object.hasOwn(IDIOMAS, idioma)) idioma = 'es'
export const ponIdioma = q => { idioma = Object.hasOwn(IDIOMAS, q) ? q : 'es' }, cual = () => idioma
const TODO = { ...MOTOR, ...VENTANA }, exacto = s => Object.hasOwn(TODO, s) ? TODO[s] : null
export function tx(s, ...v) { const k = Array.isArray(s) ? s.join('{}') : s, x = idioma === 'es' ? k : exacto(k) ?? k; let i = 0; return Array.isArray(s) ? x.replace(/\{\}/g, () => v[i++]) : x }
/** Coma decimal en español, punto en ingles. */
export const num = x => idioma === 'es' ? String(x).replace('.', ',') : String(x)
const cifra = s => /^\d+,\d+( s)?$/.test(s) ? s.replace(',', '.') : s; let moldes
export function tr(s) {
  if (idioma === 'es' || typeof s !== 'string' || !s) return s; const d = exacto(s); if (d != null) return d
  moldes ??= Object.entries(MOTOR).filter(([k]) => k.includes('{}')).sort((a, b) => b[0].length - a[0].length).map(([k, x]) => [new RegExp('^' + k.split('{}').map(p => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('([\\s\\S]*?)') + '$'), x])
  for (const [re, x] of moldes) { const m = re.exec(s); if (m) { let i = 1; return x.replace(/\{\}/g, () => cifra(tr(m[i++]))) } } return s
}
/** Traduce los textos fijos de la pagina. */
export function pagina(raiz) {
  document.documentElement.lang = idioma; if (idioma === 'es') return; const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT); for (let n; (n = w.nextNode());) { const s = n.data.trim(); if (s && n.parentElement.tagName !== 'SCRIPT') n.data = n.data.replace(s, () => tx(s)) }
  for (const e of raiz.querySelectorAll('[title],[aria-label],[placeholder]')) for (const a of ['title', 'aria-label', 'placeholder']) if (e.hasAttribute(a)) e.setAttribute(a, tx(e.getAttribute(a)))
}
