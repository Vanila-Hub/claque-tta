// Efectos de pixeles (PixelFX, licencia MIT): se dibujan aqui y salen en una sola imagen con todos los fotogramas, que el css va pasando.
import zlib from 'node:zlib'
let cat = null
const todo = async () => cat ??= await (async () => { const [{ effects }, nucleo] = await Promise.all([import('./pixelfx/fx/index.js'), import('./pixelfx/core/index.js')]); return { nucleo, E: Object.fromEntries(Object.entries(effects).filter(([k]) => !k.startsWith('moves/'))) } })() // los "moves" necesitan un personaje actuando
const ES = { fuego: 'fire', llama: 'fire', antorcha: 'torch', hoguera: 'campfire', vela: 'candle', explosion: 'explosion', bomba: 'explosion', humo: 'smoke', rayo: 'lightning', electricidad: 'lightning', trueno: 'lightning', agua: 'water', lluvia: 'rain', ola: 'wave', burbujas: 'bubbles', hielo: 'ice', nieve: 'snow', moneda: 'coin', dinero: 'coin', corazon: 'heart', estrella: 'star', gema: 'gem', diamante: 'gem', cofre: 'chest', confeti: 'confetti', fuegos: 'firework', portal: 'portal', magia: 'arcane', escudo: 'shield', veneno: 'poison', calavera: 'skull', fantasma: 'ghost', murcielago: 'bat', pajaro: 'bird', mariposa: 'butterfly', pez: 'fish', rana: 'frog', serpiente: 'snake', laser: 'laser', holograma: 'hologram', cohete: 'rocket', meteorito: 'meteor', tornado: 'tornado', hojas: 'leaf', transicion: 'transition', cortinilla: 'transition', nivel: 'level', golpe: 'impact', espada: 'sword', terremoto: 'quake', agujero: 'black-hole', planta: 'nature', glitch: 'glitch', fallo: 'glitch', dormir: 'sleep', pocion: 'potion', llave: 'key', cuenta: 'countdown' }
const llano = s => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
export async function lista(q) {
  const { E } = await todo(), W = llano(q).split(/[^\w-]+/).filter(Boolean).map(w => ES[w] ?? w), L = Object.entries(E).filter(([k, { meta: m }]) => { const h = [k, m.name, m.desc, ...m.tags].join(' ').toLowerCase(); return W.every(w => h.includes(w)) })
  if (!W.length || !L.length) { const C = {}; for (const k of Object.keys(E)) { const [a, b] = k.split('/'); (C[a] ??= []).push(b) } return { ...(W.length && { nota: `No hay nada con ${JSON.stringify(q)}` }), efectos: C } }
  return { efectos: L.slice(0, 30).map(([k, { meta: m }]) => ({ efecto: k, dur: m.duration, se_repite: !!m.loop, que: m.desc })) }
}
const TC = [...Array(256)].map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0 }), crc = b => { let c = 0xffffffff; for (const x of b) c = TC[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0 }
export function png(w, h, rgba) {
  const f = Buffer.alloc((w * 4 + 1) * h); for (let y = 0; y < h; y++) rgba.copy(f, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4)
  const t = (n, d) => { const b = Buffer.alloc(12 + d.length); b.writeUInt32BE(d.length, 0); b.write(n, 4, 'latin1'); d.copy(b, 8); b.writeUInt32BE(crc(b.subarray(4, 8 + d.length)), 8 + d.length); return b }, ih = Buffer.alloc(13); ih.writeUInt32BE(w, 0); ih.writeUInt32BE(h, 4); ih[8] = 8; ih[9] = 6
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), t('IHDR', ih), t('IDAT', zlib.deflateSync(f, { level: 9 })), t('IEND', Buffer.alloc(0))])
}
const tono = (c, k) => '#' + [1, 3, 5].map(i => { const v = parseInt(c.slice(i, i + 2), 16); return Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k).toString(16).padStart(2, '0') }).join('')
/** Todos los fotogramas en una hoja, recortados a lo que se ve. */
export async function hoja(id, { color, semilla, dur, ritmo = 20 } = {}) {
  const { E, nucleo: N } = await todo(), m = E[id]; if (!m) throw Error(`No existe el efecto ${JSON.stringify(id ?? null)}. Busca antes con pixel {"buscar":"fuego"}`)
  const M = m.meta, D = M.loop ? M.duration : Math.min(M.duration, dur || Infinity), pant = id.startsWith('transitions/'), n = Math.max(2, Math.min(96, Math.round(D * Math.min(ritmo, M.fps ?? 20)))), [w, h] = M.size, o = { x: 0, y: 0, ...(semilla != null && { seed: Number(semilla) || 1 }), ...(/^#[0-9a-f]{6}$/i.test(color ?? '') && { palette: [-.75, -.5, -.22, 0, .3, .6, .88].map(k => tono(color, k)) }) }
  const fx = N.createFx(m, o), F = N.createFrame(w, h, -M.origin[0], -M.origin[1]), L = []; let x0 = w, y0 = h, x1 = -1, y1 = -1
  for (let i = 0; i < n; i++) { N.clearFrame(F); fx.draw(F); const b = Buffer.alloc(w * h * 4); N.composite(F, b); L.push(b); fx.update(D / n); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (b[(y * w + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y } }
  if (x1 < 0) throw Error('Ese efecto sale vacio: prueba otro'); if (pant) { x0 = y0 = 0; x1 = w - 1; y1 = h - 1 }
  const cw = x1 - x0 + 1, ch = y1 - y0 + 1, W = cw + 2, H = ch + 2, col = Math.max(1, Math.min(n, Math.floor(4000 / W))), fil = Math.ceil(n / col), S = Buffer.alloc(col * W * fil * H * 4) // un pixel libre alrededor: que no asome el de al lado
  L.forEach((b, i) => { const X = (i % col) * W + 1, Y = Math.floor(i / col) * H + 1; for (let y = 0; y < ch; y++) b.copy(S, ((Y + y) * col * W + X) * 4, ((y0 + y) * w + x0) * 4, ((y0 + y) * w + x0 + cw) * 4) })
  const P = png(col * W, fil * H, S); if (P.length > 1.2e6 && ritmo > 6) return hoja(id, { color, semilla, dur, ritmo: ritmo / 2 }) // los muy grandes, con menos fotogramas: van dentro del proyecto
  return { png: P, col, fil, n, w: W, h: H, dur: D, repite: !!M.loop, pantalla: pant }
}
/** Grafico html listo para la linea de tiempo. x, y: centro (0 a 1); tam: parte del ancho del video que ocupa. */
export async function grafico(id, p, { x = .5, y = .5, tam = .6, voltear, ...mas } = {}) {
  const s = await hoja(id, mas), en = (v, a, b, d) => Number.isFinite(+v) ? Math.min(b, Math.max(a, +v)) : d, an = s.pantalla ? Math.max(p.ancho * 1.02, p.alto * 1.02 * s.w / s.h) : p.ancho * en(tam, .03, 3, .6), al = an * s.h / s.w, pc = (k, N) => N < 2 ? 0 : +(k / (N - 1) * 100).toFixed(4), K = [...Array(s.n)].map((_, i) => `${+(i / s.n * 100).toFixed(3)}%{background-position:${pc(i % s.col, s.col)}% ${pc(Math.floor(i / s.col), s.fil)}%}`).join('')
  const cx = s.pantalla ? .5 : en(x, -.5, 1.5, .5), cy = s.pantalla ? .5 : en(y, -.5, 1.5, .5), r = v => +v.toFixed(3)
  return { dur: s.dur, repite: s.repite, html: `<div class="px" data-efecto="${id}"></div>`, css: `.px{position:absolute;left:${r(cx * 100)}%;top:${r(cy * 100)}%;width:${r(an / p.ancho * 100)}%;height:${r(al / p.alto * 100)}%;transform:translate(-50%,-50%)${voltear ? ' scaleX(-1)' : ''};image-rendering:pixelated;background:url(data:image/png;base64,${s.png.toString('base64')}) 0 0/${s.col * 100}% ${s.fil * 100}% no-repeat;animation:px ${r(s.dur)}s step-end ${s.repite ? 'infinite' : '1 both'}}@keyframes px{${K}${s.repite ? '' : '100%{opacity:0}'}}` }
}
