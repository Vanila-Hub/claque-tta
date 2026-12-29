// Solo las letras de la capsula, sobre negro liso, para ponerlas encima del video ya pintado.
import { CAPSULA } from './guiones.js'
import { rotula } from './rotulos.js'
import VOZ from './capsula-voz.json'
export const W = 576, H = 1024, FPS = 30, DUR = 37
const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), r = rotula(CAPSULA, VOZ)
export const PNG = true, cuadro = t => { g.clearRect(0, 0, W, H); r(g, t, W, H); return c }
