// Personas en cada imagen (YOLOX), su color de camiseta y donde pisan en el campo.
import fs from 'node:fs'
import { createRequire } from 'node:module'
import { lee, suelo } from './camara.mjs'
const o = createRequire('C:/Users/Vanila/Documents/Github/claque-tta/package.json')('onnxruntime-node'), C = JSON.parse(fs.readFileSync('camaras.json')), W = 1152, H = 648
const s = await o.InferenceSession.create('../descarga-yolox/yolox_s.onnx', { logSeverityLevel: 3 })
const REJ = []; for (const k of [8, 16, 32]) for (let y = 0; y < 640 / k; y++) for (let x = 0; x < 640 / k; x++) REJ.push([x, y, k])
async function trozo(img, x0, y0, w, h) {
  const k = Math.min(640 / w, 640 / h), nw = Math.round(w * k), nh = Math.round(h * k), t = new Float32Array(3 * 640 * 640).fill(114)
  for (let y = 0; y < nh; y++) for (let x = 0; x < nw; x++) { const u = Math.min(w - 1.001, x / k), v = Math.min(h - 1.001, y / k), a = u - (u | 0), b = v - (v | 0), i = ((y0 + (v | 0)) * W + x0 + (u | 0)) * 3; for (let c = 0; c < 3; c++) t[(2 - c) * 409600 + y * 640 + x] = (img[i + c] * (1 - a) + img[i + 3 + c] * a) * (1 - b) + (img[i + W * 3 + c] * (1 - a) + img[i + W * 3 + 3 + c] * a) * b }
  const r = (await s.run({ [s.inputNames[0]]: new o.Tensor('float32', t, [1, 3, 640, 640]) }))[s.outputNames[0]].data, L = []
  REJ.forEach(([gx, gy, st], i) => { const p = i * 85, n = r[p + 4] * r[p + 5]; if (n < .25) return; const cx = (r[p] + gx) * st / k + x0, cy = (r[p + 1] + gy) * st / k + y0, bw = Math.exp(r[p + 2]) * st / k, bh = Math.exp(r[p + 3]) * st / k
    // las cajas cortadas por el borde de un trozo las ve entero el vecino
    if ((cx - bw / 2 < x0 + 3 && x0 > 0) || (cx + bw / 2 > x0 + w - 3 && x0 + w < W) || (cy - bh / 2 < y0 + 3 && y0 > 0) || (cy + bh / 2 > y0 + h - 3 && y0 + h < H)) return; L.push({ n, x: cx - bw / 2, y: cy - bh / 2, w: bw, h: bh }) })
  return L
}
const iou = (a, b) => { const x = Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)), y = Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y)); return x * y / (a.w * a.h + b.w * b.h - x * y) }
function camiseta(img, d) {
  const c = { rojo: 0, claro: 0, verde: 0, oscuro: 0 }; let n = 0
  for (let y = Math.max(0, d.y + d.h * .18 | 0); y < Math.min(H, d.y + d.h * .52); y++) for (let x = Math.max(0, d.x + d.w * .3 | 0); x < Math.min(W, d.x + d.w * .7); x++) { const i = (y * W + x) * 3, r = img[i], g = img[i + 1], b = img[i + 2]; n++
    if (r > 70 && r > g * 1.6 && r > b * 1.4) c.rojo++; else if (b > 110 && g > 105 && b >= g * .92 && r > 70 && r < 256) c.claro++; else if (g > 110 && g > r * 1.25 && g > b * 1.05) c.verde++; else if (r < 75 && g < 75 && b < 75) c.oscuro++ }
  return Object.fromEntries(Object.entries(c).map(([k, v]) => [k, +(v / (n || 1)).toFixed(3)]))
}
const R = []
for (let i = 0; i < C.length; i++) {
  const img = lee(i), L = []; for (const y0 of [90, 272]) for (const x0 of [0, 235, 470, 704]) L.push(...await trozo(img, x0, y0, 448, 376))
  L.sort((a, b) => b.n - a.n); const G = []; for (const d of L) if (!G.some(e => iou(d, e) > .55)) G.push(d)
  R.push(G.map(d => { const p = suelo(C[i], d.x + d.w / 2, d.y + d.h * .96); return p && p[0] > 55 && p[0] < 108 && p[1] > -1 && p[1] < 69 ? { ...d, p, c: camiseta(img, d) } : null }).filter(Boolean))
  if (i % 12 === 0) console.log(i, R[i].length)
}
fs.writeFileSync('personas.json', JSON.stringify(R))
