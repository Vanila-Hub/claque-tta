// Lo que se escribe pegado a las cosas, ya con el estilo pintado: etiquetas con su linea, circulos de foco, contador y barra de avance. Siempre se lee, tambien en pixeles.
import * as T from 'three'
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), FU = 'Montserrat, sans-serif', ORO = '#ffd23f'
/** 200000 -> 200.000; con decimales si hacen falta. */
const cifra = (v, dec) => { const [a, b] = v.toFixed(dec).split('.'); return a.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (b ? ',' + b : '') }
export function dibujaMarcas(cx, W, H, t, D, m, e, cam) {
  const U = Math.min(W, H) / 1080, ve = p => { const q = p.clone().project(cam); return q.z < 1 && Math.abs(q.x) < 1.15 && Math.abs(q.y) < 1.15 ? [(q.x * .5 + .5) * W, (.5 - q.y * .5) * H] : null }, M = []; cx.save(); cx.textBaseline = 'middle'; cx.lineJoin = 'round'
  for (const c of e.cosas) {
    for (const k of c.g.marcas ?? []) M.push({ ...k, de: k.de(D), hasta: k.hasta?.(D) ?? D + 1, radio: k.foco && k.foco * c.o.tam })
    if (c.o.etiqueta) M.push({ texto: c.o.etiqueta, de: (c.o.cuando ?? .08 + c.i * .16) + .25, hasta: D + 1, encima: 1, en: () => c.w.position.clone().add(new T.Vector3(0, c.alto * 1.04, 0)) })
  }
  // primero los circulos, debajo de las letras
  for (const k of M) { if (!k.radio || t < k.de || t > k.de + k.dura) continue; const p = k.en(), a = ve(p); if (!a) continue; const der = new T.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), b = ve(p.clone().addScaledVector(der, k.radio)) ?? a, r = Math.max(30 * U, Math.abs(b[0] - a[0])), f = (t - k.de) / k.dura; cx.globalAlpha = cl((1 - f) * 2); cx.strokeStyle = ORO; cx.lineWidth = 6 * U; cx.beginPath(); cx.arc(...a, r * (1.7 - .7 * (1 - (1 - f) ** 4)), 0, 7); cx.stroke() }
  const ya = [], tam = (W < H ? 40 : 34) * U
  for (const k of M) { if (!k.texto || t < k.de || t > k.hasta) continue; const p = k.en(), a = ve(p); if (!a) continue; const f = cl((t - k.de) / .22), s = 1 - (1 - f) ** 3; cx.font = `800 ${tam}px ${FU}`; const w = cx.measureText(k.texto).width + tam * 1.1, h = tam * 1.6; let x = a[0], y = a[1] - (k.encima ? tam * 1.6 : 0)
    if (k.lado) { const der = new T.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), b = ve(p.clone().addScaledVector(der, k.lado * k.aparte)) ?? a; x = b[0] + k.lado * (w / 2 + 34 * U) } x = cl(x, w / 2 + 26 * U, W - w / 2 - 26 * U); for (let v = 0; v < 6; v++) { const c = ya.find(q => Math.abs(q[0] - x) < (q[2] + w) / 2 + 8 * U && Math.abs(q[1] - y) < h + 6 * U); if (!c) break; y = c[1] - h - 10 * U } ya.push([x, y, w]); cx.globalAlpha = cl(f * 1.6)
    if (k.lado || k.encima) { cx.strokeStyle = '#fff'; cx.lineWidth = 4 * U; cx.beginPath(); cx.moveTo(...a); cx.lineTo(a[0] + (x - a[0]) * s, a[1] + (y - a[1]) * s); cx.stroke(); cx.fillStyle = ORO; cx.beginPath(); cx.arc(...a, 8 * U, 0, 7); cx.fill() }
    cx.save(); cx.translate(x, W < H && y > H * .67 && y < H * .79 ? H * .8 : y); /* donde van los subtitulos, no */ cx.scale(.7 + .3 * s, .7 + .3 * s); cx.fillStyle = 'rgba(13,16,28,.9)'; cx.beginPath(); cx.roundRect(-w / 2, -h / 2, w, h, h * .28); cx.fill(); cx.strokeStyle = ORO; cx.lineWidth = 3 * U; cx.stroke(); cx.fillStyle = '#fff'; cx.textAlign = 'center'; cx.fillText(k.texto, 0, tam * .06); cx.restore() }
  cx.globalAlpha = 1; if (m.progreso) { const [a, b] = m.progreso, x = W * .08, w = W * .84, y = H * (W < H ? .052 : .035), h = 10 * U; cx.fillStyle = 'rgba(255,255,255,.3)'; cx.beginPath(); cx.roundRect(x, y, w, h, h / 2); cx.fill(); cx.fillStyle = ORO; cx.beginPath(); cx.roundRect(x, y, Math.max(h, w * (a + (b - a) * cl(t / D))), h, h / 2); cx.fill() }
  if (m.contador) { const { de, a, unidad } = m.contador, v = de + (a - de) * cl(t / D), T_ = (W < H ? 78 : 64) * U, y = H * (W < H ? .092 : .085); cx.textAlign = 'right'; cx.shadowColor = 'rgba(0,0,0,.65)'; cx.shadowBlur = 18 * U; let x = W * .92; if (unidad) { cx.font = `800 ${T_ * .5}px ${FU}`; cx.fillStyle = ORO; cx.fillText(unidad, x, y + T_ * .14); x -= cx.measureText(unidad).width + 10 * U } cx.font = `800 ${T_}px ${FU}`; cx.fillStyle = '#fff'; cx.fillText(cifra(v, m.contador.dec ?? 0), x, y) }
  cx.restore()
}
