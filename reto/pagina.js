// Lo que carga ui/reto.html: el mismo trato que ui/taller.html (prepara, cuadro, hoja). Solo depende de los datos y de t.
import { partitura, repasa } from '../nucleo/reto/ficha.js'
import { escenaDedos } from './dedos.js'
import { escenaPies } from './pies.js'
window.V = {
  prepara: E0 => { const E = repasa(E0), P = partitura(E), [W, H] = E.pantalla, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const S = E.cuerpo === 'pies' ? escenaPies(E, P, W, H, cv) : escenaDedos(E, P, W, H, cv); return { E, P, W, H, DUR: E.dur, cuadro: (t, n = 4) => S.cuadro(Math.min(E.dur - .001, Math.max(0, t)), n), S } },
  hoja: async (X, T, n = 4) => { const k = Math.min(1, 380 / Math.min(X.W, X.H)), w = Math.round(X.W * k), h = Math.round(X.H * k), col = X.W < X.H ? Math.min(6, T.length) : Math.min(3, T.length), c = document.createElement('canvas'); c.width = w * col; c.height = h * Math.ceil(T.length / col); const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; T.forEach((t, i) => g.drawImage(X.cuadro(t, n), i % col * w, Math.floor(i / col) * h, w, h)); return c.toDataURL('image/jpeg', .9) }
}
await Promise.all(['800 40px Montserrat', '600 40px Montserrat', '600 40px Caveat'].map(f => document.fonts.load(f, 'Áñ1'))); window.LISTO = true
