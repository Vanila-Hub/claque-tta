// Mensajes de la IA en markdown con Streamdown (Vercel), que aguanta el texto a medio escribir
import { createRoot } from 'react-dom/client'
import { Streamdown } from 'streamdown/core' // "core": el HTML que venga en el texto se ve como texto, nunca se ejecuta

const piezas = {
  // Los enlaces los abre la app en el navegador, tras preguntar. Las imagenes de internet no se cargan solas.
  a: ({ href, children }) => /^https?:\/\//.test(href ?? '') ? <button type="button" className="enlace" title={href} data-enlace={href}>{children}</button> : <span>{children}</span>,
  img: ({ alt }) => <span>{alt}</span>,
  table: ({ children }) => <div className="tabla"><table>{children}</table></div>,
  pre: ({ children }) => <pre>{children}</pre>,
  code: ({ children }) => <code>{children}</code>,
  inlineCode: ({ children }) => <code>{children}</code>
}, raices = new WeakMap()

/** Pinta o actualiza un mensaje dentro de `caja`. `vivo`: todavia se esta escribiendo. */
export function mensaje(caja, texto, vivo) {
  let r = raices.get(caja); if (!r) raices.set(caja, r = createRoot(caja))
  r.render(<Streamdown className="md" components={piezas} controls={false} animated={{ animation: 'fadeIn', duration: 180 }} isAnimating={!!vivo}>{texto}</Streamdown>)
}
