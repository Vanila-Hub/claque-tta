// La ventana de estilos: una cuadricula con nombre, como las LUTs. Vale para el video entero o para una escena.
import { DIBUJO } from '../nucleo/mundo.js'
import { tx } from '../nucleo/idioma.js'
const $ = i => document.getElementById(i), el = (n, c, x) => { const e = document.createElement(n); if (c) e.className = c; if (x != null) e.textContent = x; return e }
/** Nombre de un estilo en el idioma de la ventana. */
export const nombreEstilo = id => id ? tx(DIBUJO[id]) : tx('Automático')
/** lee() da el proyecto y el clip elegido; pon(id, clip) lo aplica. */
export function estilos({ lee, pon }) {
  const d = $('de'), rejilla = $('deg'); let solo = false
  const ficha = id => {
    const b = el('button', 'estilo'), i = el('img'); b.type = 'button'; b.dataset.id = id; i.alt = ''; i.width = 320; i.height = 200; i.loading = 'lazy'; i.src = `estilos/${id || 'bloques'}.jpg`; if (!id) b.classList.add('auto')
    const vive = si => { if (id && !matchMedia('(prefers-reduced-motion: reduce)').matches) i.src = `estilos/${id}.${si ? 'webp' : 'jpg'}` }
    b.append(i, el('span', '', nombreEstilo(id))); b.onpointerenter = b.onfocus = () => vive(true); b.onpointerleave = b.onblur = () => vive(false); b.onclick = async () => { const { clip } = lee(); d.close(); await pon(id, solo ? clip : null) }; return b
  }
  const marca = () => { const { p, clip } = lee(), ya = solo ? clip?.mundo.dibujo : p.dibujo ?? ''; rejilla.querySelector('[data-id=""]').hidden = solo; for (const b of rejilla.children) b.setAttribute('aria-pressed', b.dataset.id === ya); for (const b of $('dea').children) b.setAttribute('aria-pressed', (b.dataset.solo === '1') === solo) }
  for (const b of $('dea').children) b.onclick = () => { solo = b.dataset.solo === '1'; marca() }
  $('dec').onclick = () => d.close()
  return { abre(deClip) { if (!rejilla.childElementCount) rejilla.append(...['', ...Object.keys(DIBUJO)].map(ficha)); const { clip } = lee(); solo = !!deClip && !!clip?.mundo; $('dea').hidden = !clip?.mundo; marca(); d.showModal(); (rejilla.querySelector('[aria-pressed=true]') ?? rejilla.firstChild).focus() } }
}
