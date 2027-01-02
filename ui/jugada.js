// Dibuja la "Jugada" (nucleo/jugada): campo en perspectiva, jugadores y rotulos en pixel art. Se pinta pequeño y se amplia sin suavizar.
const W = 270, H = 480, lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; return [c, x] }
const [bajo, g] = lienzo(W * 2, H * 2); g.setTransform(2, 0, 0, 2, 0, 0)   // el doble de finura para gente y jugadores; los rotulos siguen en 270x480
const azar = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s) }, mez = (a, b, k) => a + (b - a) * k, ent = (a, b, v) => Math.min(1, Math.max(0, (v - a) / (b - a))), suave = k => k * k * (3 - 2 * k)
// letras de 5x7, una cadena de filas en base 32 por letra
const LETRAS = { A: 'ehhvhhh', B: 'uhhuhhu', C: 'ehggghe', D: 'uhhhhhu', E: 'vggugg v', F: 'vgguggg', G: 'ehgnhhf', H: 'hhhvhhh', I: 'e44444e', J: '72222ic', K: 'hikokih', L: 'ggggggv', M: 'hrllhhh', N: 'hhpljhh', O: 'ehhhhhe', P: 'uhhuggg', Q: 'ehhhlid', R: 'uhhukih', S: 'fgge11u', T: 'v444444', U: 'hhhhhhe', V: 'hhhhha4', W: 'hhhllla', X: 'hha4ahh', Y: 'hha4444', Z: 'v1248gv', 0: 'ehjlphe', 1: '4c4444e', 2: 'eh1248v', 3: 'v2421he', 4: '26aiv22', 5: 'vgu11he', 6: '68guhhe', 7: 'v124888', 8: 'ehhehhe', 9: 'ehhf12c', '?': 'eh12404', '¿': '4048ghe', '!': '4444404', '¡': '4044444', '.': '00000cc', ',': '0000cc8', ':': '0cc0cc0', '-': '000v000', "'": '4480000', '+': '044v440' }
const TILDE = { 'Á': 'A', 'É': 'E', 'Í': 'I', 'Ó': 'O', 'Ú': 'U', 'Ü': 'U', 'Ñ': 'N' }
const ancho = (s, e) => [...s].length * 6 * e - e
function escribe(c, s, x, y, e, tinta, borde = '#0b0b16') {
  const L = [...s], pon = (dx, dy, col) => { c.fillStyle = col; L.forEach((ch, i) => { const b = TILDE[ch] ?? ch, f = LETRAS[b]?.replace(' ', ''), px = x + i * 6 * e + dx; if (!f) return; [...f].forEach((r, j) => { const n = parseInt(r, 32); for (let k = 0; k < 5; k++) if (n >> 4 - k & 1) c.fillRect(px + k * e, y + j * e + dy, e, e) }); if (ch === 'Ñ') c.fillRect(px + e, y - 2 * e + dy, 3 * e, e); else if (TILDE[ch]) c.fillRect(px + 2 * e, y - 2 * e + dy, 2 * e, e) }) }
  if (borde) for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1], [-1, 1]]) pon(dx * Math.ceil(e / 2), dy * Math.ceil(e / 2), borde)
  pon(0, 0, tinta)
}
/** Centrado y, si no cabe, en dos lineas. Devuelve donde acaba. */
function titular(s, y, e, tinta) {
  let l = [s]; if (ancho(s, e) > W - 16) { const p = s.split(' '); let mejor = 1, d = 1e9; for (let i = 1; i < p.length; i++) { const m = Math.max(ancho(p.slice(0, i).join(' '), e), ancho(p.slice(i).join(' '), e)); if (m < d) { d = m; mejor = i } } l = [p.slice(0, mejor).join(' '), p.slice(mejor).join(' ')].filter(Boolean) }
  for (const x of l) { const k = ancho(x, e) > W - 10 ? Math.max(1, e - 1) : e; escribe(g, x, Math.round((W - ancho(x, k)) / 2), y, k, tinta); y += 11 * k } return y
}
// ---------- camara ----------
let cam
function mira(tx, ty, d, giro, baja, f = 370, cy = H * .55) {
  const cg = Math.cos(giro), sg = Math.sin(giro), cb = Math.cos(baja), sb = Math.sin(baja)
  cam = { o: [tx - d * cb * cg, ty - d * cb * sg, d * sb + 1], f, cy, F: [cb * cg, cb * sg, -sb], R: [sg, -cg, 0], U: [sb * cg, sb * sg, cb] }
}
const aCam = p => { const v = [p[0] - cam.o[0], p[1] - cam.o[1], p[2] - cam.o[2]], d = k => v[0] * cam[k][0] + v[1] * cam[k][1] + v[2] * cam[k][2]; return [d('R'), d('U'), d('F')] }
const aPan = c => [W / 2 + cam.f * c[0] / c[2], cam.cy - cam.f * c[1] / c[2], c[2]], pro = p => { const c = aCam(p); return c[2] > 1 ? aPan(c) : null }
function poli(puntos, color) {
  const C = puntos.map(aCam), S = []
  C.forEach((a, i) => { const b = C[(i + 1) % C.length]; if (a[2] > 1) S.push(a); if ((a[2] > 1) !== (b[2] > 1)) { const k = (1 - a[2]) / (b[2] - a[2]); S.push([0, 1, 2].map(j => mez(a[j], b[j], k))) } })
  if (S.length < 3) return; g.fillStyle = color; g.beginPath(); S.map(aPan).forEach(([x, y], i) => i ? g.lineTo(Math.round(x), Math.round(y)) : g.moveTo(Math.round(x), Math.round(y))); g.closePath(); g.fill()
}
const raya = (x0, y0, x1, y1, a = .16) => { const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy), nx = -dy / l * a / 2, ny = dx / l * a / 2, n = Math.ceil(l / 6); for (let i = 0; i < n; i++) { const p = [x0 + dx * i / n, y0 + dy * i / n], q = [x0 + dx * (i + 1) / n, y0 + dy * (i + 1) / n]; poli([[p[0] + nx, p[1] + ny, 0], [q[0] + nx, q[1] + ny, 0], [q[0] - nx, q[1] - ny, 0], [p[0] - nx, p[1] - ny, 0]], '#e9f6e4') } }
function recta(a, b, color, gr = 1) { const p = pro(a), q = pro(b); if (!p || !q) return; const n = Math.ceil(Math.max(Math.abs(q[0] - p[0]), Math.abs(q[1] - p[1]))) || 1; g.fillStyle = color; for (let i = 0; i <= n; i++) g.fillRect(Math.round(mez(p[0], q[0], i / n)), Math.round(mez(p[1], q[1], i / n)), gr, gr) }
// ---------- campo y grada ----------
const OSCURA = '#10101c', contorno = a => { const [o, y] = lienzo(a.width, a.height); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) y.drawImage(a, dx, dy); y.globalCompositeOperation = 'source-in'; y.fillStyle = OSCURA; y.fillRect(0, 0, a.width, a.height); y.globalCompositeOperation = 'source-over'; y.drawImage(a, 0, 0); return o }
const PIELES = ['#e8b48a', '#d29a6e', '#a87048', '#7a4a30', '#f0c6a0'], PELOS = ['#17100c', '#3a2414', '#6b4a24', '#b8863c', '#9a9a9a']
const PRENDAS = ['#b3182f', '#b3182f', '#8a1225', '#d9dde8', '#7fb6e4', '#e2b21c', '#262c52', '#2f6b4a', '#1c1c24', '#5a3a78']
/** Un aficionado de 14x18, sentado o saltando: camiseta, cara, pelo y lo que lleve en las manos. */
function aficionado(n, arriba) {
  const [a, x] = lienzo(14, 18), r = (col, px, py, w, h) => { x.fillStyle = col; x.fillRect(px, py, w, h) }, q = k => azar(n * 7.3 + k)
  const ropa = PRENDAS[q(1) * PRENDAS.length | 0], piel = PIELES[q(2) * PIELES.length | 0], pelo = PELOS[q(3) * PELOS.length | 0], gesto = arriba ? 1 + (q(4) * 3 | 0) : q(4) < .12 ? 2 : 0, sube = arriba ? 0 : 2
  r(ropa, 3, 8 + sube, 8, 10 - sube); r(ropa, 2, 9 + sube, 10, 3)
  if (ropa === '#7fb6e4' || q(5) < .12) { r('#eef0f6', 5, 8 + sube, 1, 10); r('#eef0f6', 8, 8 + sube, 1, 10) }
  r(piel, 6, 7 + sube, 2, 2); r(piel, 4, 2 + sube, 6, 6); r(pelo, 4, 1 + sube, 6, 2); r(pelo, 3, 2 + sube, 1, q(6) < .3 ? 6 : 2); r(pelo, 10, 2 + sube, 1, q(6) < .3 ? 6 : 2)
  r(OSCURA, 5, 4 + sube, 1, 1); r(OSCURA, 8, 4 + sube, 1, 1); if (arriba) r('#5a1a1a', 6, 6, 2, 1)
  if (q(7) < .18) { r(ropa === '#b3182f' ? '#e2b21c' : '#b3182f', 4, sube, 6, 2); r(ropa === '#b3182f' ? '#e2b21c' : '#b3182f', 3, 2 + sube, 8, 1) }
  if (gesto) { for (const px of [1, 11]) { r(ropa, px, 5, 2, 6); r(piel, px, 2, 2, 3) } if (gesto === 2) { const c2 = q(8) < .5 ? ['#b3182f', '#e2b21c'] : ['#7fb6e4', '#eef0f6']; for (let i = 0; i < 14; i++) r(c2[i >> 1 & 1], i, 0, 1, 3) } }
  else { r(ropa, 1, 10 + sube, 2, 5); r(ropa, 11, 10 + sube, 2, 5); r(piel, 1, 15, 2, 2); r(piel, 11, 15, 2, 2) }
  x.globalCompositeOperation = 'source-atop'; r('#1a1f4470', 0, 0, 14, 18); r('#00000030', 9, 8, 4, 10)
  return contorno(a)
}
const GENTE = Array.from({ length: 64 }, (_, n) => [aficionado(n, false), aficionado(n, true)])
const PANCARTAS = ['¡VAMOS ESPAÑA!', 'FINAL 2026', 'ARGENTINA', 'LA ROJA', 'ALBICELESTE']
/** Dos pisos de butacas con pasillos, barandilla con pancartas, banderas y techo. */
function grada(a, b, t, alegria) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), en = (k, z) => [mez(a[0], b[0], k), mez(a[1], b[1], k), z], banda = (z0, z1, col) => poli([en(0, z0), en(1, z0), en(1, z1), en(0, z1)], col)
  const n = Math.floor(l), PISO = [2, 10.8]
  banda(0, 30, '#171a2e'); banda(19, 30, '#0e1020')
  for (const z0 of PISO) for (let f = 6; f >= 0; f--) banda(z0 + f * 1.1 - .1, z0 + f * 1.1 + .35, '#2c3150')
  for (let i = 7; i < n; i += 14) for (const z0 of PISO) { poli([en((i - .6) / n, z0 - .1), en((i + .6) / n, z0 - .1), en((i + .6) / n, z0 + 7.9), en((i - .6) / n, z0 + 7.9)], '#555a78'); for (let k = 0; k < 14; k++) recta(en((i - .6) / n, z0 + k * .56), en((i + .6) / n, z0 + k * .56), '#8388a6') }
  for (const z0 of [10.8, 2]) for (let f = 6; f >= 0; f--) for (let i = 0; i < n; i++) {
    if (i % 14 === 7) continue
    const s = i * 31 + f * 7 + z0 * 3 + a[0] + a[1] * 5, salto = alegria * Math.max(0, Math.sin(t * 11 + azar(s) * 6.3)), p = pro(en((i + .5 + (azar(s + 2) - .5) * .25) / n, z0 + f * 1.1 + salto * .35))
    if (!p || p[0] < -20 || p[0] > W + 20 || p[1] < -30 || p[1] > H + 10) continue
    const e = cam.f * .95 / p[2] / 14
    g.drawImage(GENTE[azar(s + 1) * GENTE.length | 0][salto > .45 ? 1 : 0], Math.round((p[0] - 7 * e) * 2) / 2, Math.round((p[1] - 17 * e) * 2) / 2, Math.ceil(28 * e) / 2, Math.ceil(36 * e) / 2)
  }
  for (let i = 5; i < n - 4; i += 11) { const s = i + a[0] + a[1], z = (azar(s) < .5 ? 3.2 : 12) + azar(s + 1) * 4, col = azar(s + 2) < .5 ? ['#b3182f', '#e2b21c', '#b3182f'] : ['#7fb6e4', '#eef0f6', '#7fb6e4']
    for (let k = 0; k < 6; k++) { const onda = Math.sin(t * 6 + k * .9 + i) * .22, x0 = (i + k * .55) / n, x1 = (i + (k + 1) * .55) / n; col.forEach((cl, h) => poli([en(x0, z + onda + h * .55), en(x1, z + onda * .6 + h * .55), en(x1, z + onda * .6 + (h + 1) * .55), en(x0, z + onda + (h + 1) * .55)], cl)) } }
  banda(9.4, 10.8, '#101a3a'); banda(10.65, 10.9, '#c9cde0'); banda(0, 1.7, '#101a3a'); banda(1.55, 1.75, '#f2c200')
  for (let i = 9; i < n; i += 18) { const q = pro(en(i / n, 10.1)), s = PANCARTAS[(i / 18 | 0) % PANCARTAS.length]; if (q && q[0] > -60 && q[0] < W + 60 && q[1] > 70) escribe(g, s, Math.round(q[0] - ancho(s, 1) / 2), Math.round(q[1]) - 3, 1, '#ffd21e', null) }
  banda(18.9, 19.6, '#3a4066'); for (let i = 4; i < n; i += 9) { const q = pro(en(i / n, 18.9)); if (q) { g.fillStyle = '#fff6c8'; g.fillRect(q[0] - 3, q[1], 6, 2); g.fillStyle = '#fff6c825'; g.fillRect(q[0] - 7, q[1] - 2, 14, 7) } }
}
function campo(t, alegria, firma) {
  g.fillStyle = '#141830'; g.fillRect(0, 0, W, H)
  grada([-8, -7], [112, -7], t, alegria); grada([112, -7], [112, 75], t, alegria)
  poli([[-8, -7, 0], [112, -7, 0], [112, 75, 0], [-8, 75, 0]], '#47b04a')
  for (let i = 0; i < 20; i++) if (i % 2) poli([[i * 5.25, 0, 0], [(i + 1) * 5.25, 0, 0], [(i + 1) * 5.25, 68, 0], [i * 5.25, 68, 0]], '#5cc455')
  for (let i = 0; i < 1500; i++) { const p = pro([42 + azar(i) * 68, azar(i + 9999) * 74 - 3, 0]); if (p) { g.fillStyle = i % 2 ? '#63c45c' : '#358a3d'; g.fillRect(Math.round(p[0]), Math.round(p[1]), 2, 1) } }
  for (const [a, b, c2] of [[38, 47, 16], [62, 66, 40], [70, 76, 48]]) poli([[-8, a, 0], [112, a - c2 * .6, 0], [112, b - c2 * .6, 0], [-8, b, 0]], '#06301a38')
  raya(0, 0, 105, 0); raya(0, 68, 105, 68); raya(105, 0, 105, 68); raya(52.5, 0, 52.5, 68)
  for (const [f, w] of [[16.5, 20.16], [5.5, 9.16]]) { raya(105 - f, 34 - w, 105, 34 - w); raya(105 - f, 34 + w, 105, 34 + w); raya(105 - f, 34 - w, 105 - f, 34 + w) }
  const arco = (cx, cy, r, a0, a1) => { for (let i = 0; i < 20; i++) { const a = mez(a0, a1, i / 20), b = mez(a0, a1, (i + 1) / 20); raya(cx + r * Math.cos(a), cy + r * Math.sin(a), cx + r * Math.cos(b), cy + r * Math.sin(b)) } }
  arco(52.5, 34, 9.15, 0, 6.283); arco(94, 34, 9.15, Math.PI * .705, Math.PI * 1.295)
  if (firma) for (const x of [24, 58, 86]) { const p = pro([x + 6, -7, .9]); if (p && p[0] > -90 && p[0] < W + 90) escribe(g, firma, Math.round(p[0] - ancho(firma, 1) / 2), Math.round(p[1]) - 6, 1, '#ffffff', null) }
}
/** Porteria: postes, larguero y red. Si el balon entra, la red cede donde pega. */
function porteria(golpe) {
  const Y0 = 30.34, Y1 = 37.66, Z = 2.44, X = 105, fondo = (y, z) => { let x = X + 2.2 - z * .25; if (golpe) x += golpe.k * 1.2 * Math.exp(-((y - golpe.y) ** 2 + (z - golpe.z) ** 2) * 1.4); return [x, y, z] }
  for (let i = 0; i <= 12; i++) { const y = mez(Y0, Y1, i / 12); for (let k = 0; k < 6; k++) recta(fondo(y, Z * k / 6), fondo(y, Z * (k + 1) / 6), '#b9c6d8'); recta(fondo(y, Z), [X, y, Z], '#b9c6d8') }
  for (let k = 0; k <= 5; k++) { const z = Z * k / 5; for (let i = 0; i < 12; i++) recta(fondo(mez(Y0, Y1, i / 12), z), fondo(mez(Y0, Y1, (i + 1) / 12), z), '#b9c6d8'); for (const y of [Y0, Y1]) recta([X, y, z], fondo(y, z), '#9fb0c6') }
}
const marco = () => { for (const y of [30.34, 37.66]) recta([105, y, 0], [105, y, 2.44], '#ffffff', 2); recta([105, 30.34, 2.44], [105, 37.66, 2.44], '#ffffff', 2) }
// ---------- jugadores ----------
const hechos = new Map(), CIFRAS = ['75557', '26227', '71747', '71717', '55711', '74717', '74757', '71111', '75757', '75717']
/**
 * El muñeco, de 48x64 con los pies en (24, 60), armado con piernas y brazos articulados.
 * perfil: corre de lado (mira a la derecha); si no, de frente o de espaldas.
 */
function muneco(j, eq, pose, paso, espalda, perfil) {
  const clave = [j.id, pose, paso, espalda, perfil].join(); let cache = hechos.get(clave); if (cache) return cache
  const [a, x] = lienzo(48, 64), r = (col, px, py, w, h) => { x.fillStyle = col; x.fillRect(px, py, w, h) }
  const hueso = (col, p, q, gr, gr2 = gr) => { const n = Math.ceil(Math.max(Math.abs(q[0] - p[0]), Math.abs(q[1] - p[1]))) || 1; x.fillStyle = col; for (let i = 0; i <= n; i++) { const w = Math.round(mez(gr, gr2, i / n)); x.fillRect(Math.round(mez(p[0], q[0], i / n) - w / 2), Math.round(mez(p[1], q[1], i / n) - w / 2), w, w) } }
  const camisa = j.portero ? eq.portero : eq.camiseta, corre = pose === 'corre', fase = paso / 8 * 6.283, bota = ['#f23f8e', '#3fe0c8', '#f2e33f', '#f4f4f4'][j.n % 4], guante = j.portero ? '#f4f4f4' : j.piel
  const polar = (p, ang, largo) => [p[0] + Math.sin(ang) * largo, p[1] + Math.cos(ang) * largo]
  const inclina = corre && perfil ? 4 : pose === 'chuta' ? -3 : 0, bote = corre ? Math.round(Math.abs(Math.sin(fase)) * 2) - 1 : 0
  const cadera = [24, 35 - bote], hombro = [24 + inclina, 20 - bote], cabeza = [24 + inclina * 1.4, 12 - bote]
  // piernas: [rodilla, tobillo] de cada una
  const pierna = i => { const h = [cadera[0] + (perfil ? (i ? 1 : -1) : (i ? 3 : -3)), cadera[1]]
    if (perfil) { let m = 0, d = 0
      if (corre) { const f = fase + (i ? Math.PI : 0); m = Math.sin(f) * .85; d = Math.max(0, Math.cos(f)) * 1.5 + .15 }
      else if (pose === 'chuta') { m = i ? 1.15 : -.15; d = i ? .25 : .25 }
      else { m = i ? .2 : -.2; d = .05 }
      const k = polar(h, m, 12); return [h, k, polar(k, m - d, 12)] }
    const f = fase + (i ? Math.PI : 0), alza = corre ? Math.max(0, Math.sin(f)) * 8 : pose === 'chuta' && i ? 7 : 0
    const abre = pose === 'celebra' || pose === 'cabecea' ? (i ? 3 : -3) : 0, dobla = pose === 'cabecea' ? 5 : 0
    return [h, [h[0] + abre * .6, 47 - bote - alza * .6], [h[0] + abre + (i ? 1 : -1), 58 - bote - alza - dobla]] }
  // brazos: [codo, mano]
  const brazo = i => { const lado = i ? 1 : -1, h = [hombro[0] + (perfil ? lado : lado * 6), hombro[1] + 1]
    if (pose === 'celebra') { const k = [h[0] + lado * 6, h[1] - 6]; return [h, k, [k[0] + lado * 2, k[1] - 9]] }
    if (pose === 'estirada') { const k = [h[0] + lado, h[1] - 9]; return [h, k, [k[0] - lado, k[1] - 9]] }
    if (pose === 'cabecea') { const k = [h[0] + lado * 8, h[1] + 3]; return [h, k, [k[0] + lado * 4, k[1] - 6]] }
    if (perfil) { const f = fase + (i ? 0 : Math.PI), m = corre ? Math.sin(f) * 1.1 : pose === 'chuta' ? lado * 1.2 : lado * .12, k = polar(h, m, 7.5); return [h, k, polar(k, m + (corre ? 1.4 : .35), 7.5)] }
    const v = corre ? Math.sin(fase + (i ? 0 : Math.PI)) * 5 : 0, k = [h[0] + lado * 2, h[1] + 7 - Math.max(0, v) * .6]; return [h, k, [k[0] + lado, k[1] + 7 - v]] }
  const dibPierna = (i, sombra) => { const [h, k, t] = pierna(i), m = [mez(h[0], k[0], .6), mez(h[1], k[1], .6)]
    hueso(j.piel, m, k, 4); hueso(eq.pantalon, h, m, 6, 5); hueso(eq.medias, [mez(k[0], t[0], .1), mez(k[1], t[1], .1)], t, 4, 3)
    const c1 = [mez(k[0], t[0], .22), mez(k[1], t[1], .22)]; hueso('#f4f4f4', c1, [mez(k[0], t[0], .3), mez(k[1], t[1], .3)], 4)
    const bx = Math.round(t[0]), by = Math.round(t[1]); if (perfil) { r(bota, bx - 2, by, 8, 3); r(OSCURA, bx - 2, by + 3, 8, 1) } else { r(bota, bx - 3, by, 6, 3); r(OSCURA, bx - 3, by + 3, 6, 1) }
    if (sombra) { x.globalCompositeOperation = 'source-atop'; x.globalAlpha = .22; hueso(OSCURA, h, t, 5); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over' } }
  const dibBrazo = (i, lejos) => { const [h, k, m] = brazo(i); hueso(camisa, h, k, 4, 3); hueso(j.portero ? camisa : j.piel, k, m, 2); r(guante, Math.round(m[0]) - 2, Math.round(m[1]) - 2, j.portero ? 5 : 3, j.portero ? 5 : 3); if (lejos) { x.globalCompositeOperation = 'source-atop'; x.globalAlpha = .25; hueso(OSCURA, h, m, 4); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over' } }
  if (perfil) { dibPierna(0, true); dibBrazo(0, true) } else { dibPierna(0); dibPierna(1) }
  if (perfil) dibPierna(1)
  // tronco, fila a fila para que estreche en la cintura
  const alto = cadera[1] - hombro[1]
  for (let f = 0; f <= alto; f++) { const k = f / alto, w = Math.round(perfil ? mez(9, 7, k) : mez(13, 9, k)), cx = mez(hombro[0], cadera[0], k), x0 = Math.round(cx - w / 2), y = hombro[1] + f
    r(camisa, x0, y, w, 1)
    if (eq.rayas && !j.portero) for (let q = 2; q < w - 1; q += 4) r(eq.rayas, x0 + q, y, 2, 1)
    r('#00000033', x0 + w - 3, y, 3, 1); r('#ffffff26', x0 + 1, y, 1, 1) }
  r(eq.pantalon, cadera[0] - (perfil ? 4 : 5), cadera[1] - 1, perfil ? 8 : 10, 4); r('#ffffff55', cadera[0] - (perfil ? 4 : 5), cadera[1] - 1, perfil ? 8 : 10, 1)
  if (!perfil) { dibBrazo(0); dibBrazo(1) }
  // dorsal
  if (j.n && !perfil) { const t = String(j.n), grande = espalda ? 2 : 1, w = (t.length * 4 - 1) * grande, x0 = Math.round(hombro[0] - w / 2), y0 = hombro[1] + (espalda ? 3 : 4), tinta = eq.rayas && !j.portero ? '#101018' : '#ffe9a0'
    ;[...t].forEach((d, k) => [...CIFRAS[+d]].forEach((fila, py) => { for (let q = 0; q < 3; q++) if (+fila >> 2 - q & 1) r(tinta, x0 + (k * 4 + q) * grande, y0 + py * grande, grande, grande) })) }
  if (perfil) dibBrazo(1)
  // cabeza
  const cx = Math.round(cabeza[0]), cy = Math.round(cabeza[1]), tipo = (j.n + j.id.length * 3 + j.id.charCodeAt(j.id.length - 1)) % 4
  r(j.piel, cx - 2, cy + 4, 3, 5); r(j.piel, cx - 4, cy - 3, 8, 8); r(j.piel, cx - 3, cy - 4, 6, 10); r('#00000030', cx + 2, cy - 2, 2, 7)
  r(j.pelo, cx - 4, cy - 5, 8, 3); r(j.pelo, cx - 3, cy - 6, 6, 1)
  if (tipo === 1) { r(j.pelo, cx - 5, cy - 7, 10, 4); r(j.pelo, cx - 4, cy - 8, 8, 1) }
  if (tipo === 2) { r(j.pelo, cx - 5, cy - 3, 2, 8); r(j.pelo, cx + 3, cy - 3, 2, 8) }
  if (tipo === 3) r(j.pelo, cx - 1, cy - 8, 4, 3)
  if (espalda && !perfil) r(j.pelo, cx - 4, cy - 2, 8, 6)
  else if (perfil) { r(j.pelo, cx - 4, cy - 2, 3, 5); r(j.piel, cx + 4, cy, 1, 2); r(OSCURA, cx + 2, cy - 1, 1, 2); r('#7a3a2a', cx + 1, cy + 3, 3, 1) }
  else { r(OSCURA, cx - 2, cy - 1, 1, 2); r(OSCURA, cx + 1, cy - 1, 1, 2); r('#7a3a2a', cx - 1, cy + 3, 2, 1) }
  cache = contorno(a); hechos.set(clave, cache); return cache
}
const en = (R, t) => { let i = 1; while (i < R.length && R[i][0] < t) i++; const a = R[i - 1], b = R[Math.min(i, R.length - 1)], k = b[0] > a[0] ? ent(a[0], b[0], t) : 0; return [mez(a[1], b[1], k), mez(a[2], b[2], k)] }
const andado = (R, t) => { let s = 0, a = en(R, 0); for (let u = .1; u <= t + 1e-6; u += .1) { const b = en(R, u); s += Math.hypot(b[0] - a[0], b[1] - a[1]); a = b } return s }
/** Donde esta el balon: recto entre toques, con un arco segun lo que tarda. */
function balon(B, t) {
  if (t <= B[0][0]) return [B[0][1], B[0][2], B[0][3]]; let i = 1; while (i < B.length && B[i][0] < t) i++; if (i >= B.length) { const p = B.at(-1); return [p[1], p[2], p[4] === 'red' ? Math.max(.11, p[3] - (t - p[0]) ** 2 * 5) : p[3]] }
  const a = B[i - 1], b = B[i], s = b[0] - a[0], k = ent(a[0], b[0], t), rodando = a[3] < .3 && b[3] < .3 && s < .8; return [mez(a[1], b[1], k), mez(a[2], b[2], k), mez(a[3], b[3], k) + (rodando ? 0 : Math.min(3, s * s * 2.4) * 4 * k * (1 - k))]
}
function jugador(E, j, t, marca) {
  const [x, y] = en(j.ruta, t), [x1, y1] = en(j.ruta, t + .08), v = Math.hypot(x1 - x, y1 - y) / .08, p = pro([x, y, 0]); if (!p) return
  let pose = v > 1.2 ? 'corre' : 'quieto', z = 0, tumba = 0, lado = 1
  for (const a of j.acciones) { const d = t - a.t
    if (a.tipo === 'chuta' && d > -.18 && d < .3) pose = 'chuta'
    if (a.tipo === 'cabecea' && d > -.35 && d < .35) { pose = 'cabecea'; z = (1 - (d / .35) ** 2) * .75 }
    if (a.tipo === 'celebra' && d > 0) { pose = 'celebra'; z = Math.abs(Math.sin(d * 7)) * .25 }
    if (a.tipo === 'estirada' && d > -.15) { pose = 'estirada'; const k = suave(ent(-.15, .3, d)); tumba = 1.35 * k; z = Math.max(0, .9 * Math.sin(ent(-.15, .6, d) * Math.PI)); lado = Math.sign(aCam([x1, j.ruta.at(-1)[2], 0])[0] - aCam([x, y, 0])[0]) || 1 }
    if (a.tipo === 'cae' && d > 0) { pose = 'quieto'; tumba = 1.5 * suave(ent(0, .25, d)) } }
  const vb = balon(E.balon, t), hacia = v > 1.2 ? [x1 - x, y1 - y] : [vb[0] - x, vb[1] - y], dr = hacia[0] * cam.R[0] + hacia[1] * cam.R[1], df = hacia[0] * cam.F[0] + hacia[1] * cam.F[1], espalda = df > 0, perfil = (pose === 'corre' || pose === 'chuta') && Math.abs(dr) > Math.abs(df) * .6, vuelto = dr < 0 && perfil
  const paso = pose === 'corre' ? Math.floor(andado(j.ruta, t) * 3) % 8 : 0, sprite = muneco(j, E.equipos[j.equipo], pose, paso, espalda, perfil)
  const e = cam.f * 1.75 * 1.5 / p[2] / 38, s = pro([x, y, z]); if (!s) return
  g.fillStyle = '#0a2a1466'; g.beginPath(); g.ellipse(p[0], p[1], 9 * e, 3 * e, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(p[0] + 11 * e, p[1] - e, 12 * e, 1.8 * e, -.08, 0, 7); g.fill()
  if (marca) { g.strokeStyle = '#ffd21e'; g.lineWidth = 2; g.beginPath(); g.ellipse(p[0], p[1], 14 * e, 5 * e, 0, 0, 7); g.stroke() }
  g.save(); g.translate(Math.round(s[0]), Math.round(s[1])); if (tumba) { g.translate(0, -8 * e * Math.sin(tumba)); g.rotate(tumba * (pose === 'estirada' ? lado : dr < 0 ? -1 : 1)) } if (vuelto) g.scale(-1, 1); const m = e * .76; g.drawImage(sprite, -24 * m, -60 * m, 48 * m, 64 * m); g.restore()
}
function pelota(p, t) {
  const s = pro(p), suelo = pro([p[0], p[1], 0]); if (!s) return; const r = Math.max(2, cam.f * .2 / s[2])
  if (suelo) { g.fillStyle = '#0a2a1466'; g.beginPath(); g.ellipse(suelo[0], suelo[1], r * 1.1, r * .45, 0, 0, 7); g.fill() }
  g.fillStyle = '#10101c'; g.beginPath(); g.arc(s[0], s[1] - r, r + 1, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(s[0], s[1] - r, r, 0, 7); g.fill()
  g.fillStyle = '#20202c'; const a = t * 14; g.fillRect(Math.round(s[0] + Math.cos(a) * r * .45), Math.round(s[1] - r + Math.sin(a) * r * .45), Math.max(1, r * .6 | 0), Math.max(1, r * .6 | 0))
}
/** Todo lo del campo en el segundo t de la jugada, de lo lejano a lo cercano. */
function escena(E, t, marca, alegria) {
  campo(t, alegria, E.firma)
  const b = balon(E.balon, t), dentro = E.gol != null && t >= E.gol, red = dentro && { y: E.balon.find(p => p[4] === 'red')?.[2] ?? 34, z: E.balon.find(p => p[4] === 'red')?.[3] ?? 1.5, k: Math.max(0, 1 - (t - E.gol) * .6) * (1 + .4 * Math.sin((t - E.gol) * 18)) }
  const L = E.jugadores.map(j => { const [x, y] = en(j.ruta, t); return [aCam([x, y, 0])[2], () => jugador(E, j, t, marca === j.id)] })
  const rastro = () => { for (let i = 5; i >= 1; i--) { const a = balon(E.balon, t - i * .03), q = pro(a); if (q && Math.hypot(a[0] - b[0], a[1] - b[1]) > i * .25) { g.fillStyle = `rgba(255,255,255,${.5 - i * .08})`; g.fillRect(Math.round(q[0]) - 1, Math.round(q[1]) - 3, 3, 3) } } pelota(b, t) }
  L.push([aCam([b[0], b[1], 0])[2] - .3, rastro], [aCam([106, 34, 1])[2], () => porteria(red)], [aCam([104.9, 34, 1])[2], marco])
  L.sort((a, b) => b[0] - a[0]).forEach(x => x[1]())
}
// ---------- camaras de cada parte ----------
const sigue = (E, t) => { let x = 0, y = 0; for (let i = -6; i <= 6; i++) { const b = balon(E.balon, Math.max(0, t + i * .09)); x += b[0] / 13; y += b[1] / 13 } return [Math.min(99, x), y] }
/** Desde donde miraba la tele: misma posicion, apuntando al balon. */
const desde = (C, x, y, tele, cy) => { const h = Math.hypot(x - C.x, y - C.y); mira(x, y, Math.hypot(h, C.z - 1), Math.atan2(y - C.y, x - C.x), Math.atan2(C.z - 1, h), tele * Math.hypot(h, C.z - 1), cy) }
const directa = (E, t) => { if (E.camara) { const [x, y] = sigue(E, t), k = ent(80, 99, x); desde(E.camara, mez(x, 99, k * .45), mez(y, 35, k * .4), mez(19, 22, k), H * .68); return } const [x, y] = sigue(E, t), k = ent(75, 97, x); mira(mez(x + 2, 98, k * .6), mez(y, 35, k * .6), mez(40, 30, k), mez(-1.15, -.72, k), mez(.5, .42, k)) }
const cercana = (E, t) => { if (E.camara) { const [x, y] = sigue(E, t), k = ent(E.repeticion.de, E.repeticion.a, t); desde({ ...E.camara, z: 34 }, mez(x, 101, .3), mez(y, 35, .3), mez(20, 27, suave(k)), H * .6); return } const [x, y] = sigue(E, t), k = ent(E.repeticion.de, E.repeticion.a, t); mira(mez(x, 100, .25), mez(y, 34, .25), mez(21, 16, k), mez(-.5, -.2, k), mez(.34, .22, k), 370, H * .6) }
// ---------- rotulos ----------
function marcador(E, t, gol) {
  const m = E.marcador, y = 34, caja = (x, w, c) => { g.fillStyle = '#0b0b16'; g.fillRect(x - 1, y - 1, w + 2, 20); g.fillStyle = c; g.fillRect(x, y, w, 18) }
  const goles = [...m.goles]; if (gol) goles[m.marca]++
  caja(14, 40, E.equipos.local.camiseta); escribe(g, m.local, 14 + (40 - ancho(m.local, 2)) / 2 | 0, y + 2, 2, '#fff')
  const s = goles.join('-'); caja(56, 42, '#f4f4f4'); escribe(g, s, 56 + (42 - ancho(s, 2)) / 2 | 0, y + 2, 2, '#101018', null)
  caja(100, 40, E.equipos.visitante.rayas || E.equipos.visitante.camiseta); escribe(g, m.visitante, 100 + (40 - ancho(m.visitante, 2)) / 2 | 0, y + 2, 2, '#fff')
  if (m.minuto) { const [mi, se] = m.minuto.split(':').map(Number), n = mi * 60 + se + Math.floor(t), r = `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`; caja(146, 52, '#12122a'); escribe(g, r, 146 + (52 - ancho(r, 1.5 | 0 || 1)) / 2 | 0, y + 6, 1, '#ffd21e', null) }
  if (m.torneo) escribe(g, m.torneo, 14, y + 23, 1, '#ffffff'); if (m.fase) escribe(g, m.fase, 14 + (m.torneo ? ancho(m.torneo, 1) + 8 : 0), y + 23, 1, '#ffd21e')
}
const sello = s => { if (!s) return; const w = ancho(s, 1); g.fillStyle = '#0b0b16cc'; g.fillRect(W - w - 16, 37, w + 10, 13); escribe(g, s, W - w - 11, 40, 1, '#ffffff', null) }
function chispas(t, cx, cy, i) { const k = (t * .8 + i * .37) % 1, col = ['#ffd21e', '#ff5a5a', '#6ad1ff', '#ffffff'][i % 4]; g.fillStyle = col; for (let a = 0; a < 14; a++) { const an = a / 14 * 6.283, r = k * 34; if (k < .85) g.fillRect(cx + Math.cos(an) * r | 0, cy + Math.sin(an) * r + k * k * 14 | 0, 2, 2) } }
function cuadro(E, t) {
  const R = E.repeticion, d1 = E.directo, d2 = d1 + (R.a - R.de) / R.velocidad
  if (t < d1) {                                                   // directo
    const gol = E.gol != null && t >= E.gol; directa(E, t); escena(E, t, '', gol ? 1 : ent((E.gol ?? d1) - 1, E.gol ?? d1, t) * .35); marcador(E, t, gol)
    if (E.titulo && !gol) { g.fillStyle = '#0b0b16b0'; g.fillRect(0, 66, W, 70); titular(E.titulo, 76, 3, '#ffffff') }
    if (gol) { const k = ent(E.gol, E.gol + .18, t), e = Math.round(mez(9, 6, k)); escribe(g, '¡GOL!', (W - ancho('¡GOL!', e)) / 2 | 0, 92, e, '#ffd21e') }
  } else if (t < d2) {                                            // repeticion lenta
    const u = R.de + (t - d1) * R.velocidad, rot = [...R.rotulos].reverse().find(r => u >= r.t - .05 && u < r.t + .7)
    cercana(E, u); escena(E, u, rot?.quien, E.gol != null && u >= E.gol ? 1 : 0)
    // por donde va a ir el balon
    const fin = E.gol ?? R.a; for (let s = u + .1; s <= fin; s += .09) { const p = pro(balon(E.balon, s)); if (p) { g.fillStyle = '#0b0b16'; g.fillRect(p[0] - 2, p[1] - 5, 4, 4); g.fillStyle = '#ffd21e'; g.fillRect(p[0] - 1, p[1] - 4, 2, 2) } }
    const por = E.jugadores.find(j => j.portero), vuela = por?.acciones.find(a => a.tipo === 'estirada')
    if (vuela && u > vuela.t - .45 && u < vuela.t + .25) { const [px, py] = en(por.ruta, vuela.t), q = pro([px - .3, py + 1.8, 1.5]); if (q) { const e = cam.f * 2.6 / q[2] / 38; g.save(); g.globalAlpha = .55; g.translate(Math.round(q[0]), Math.round(q[1])); g.rotate(1.2); g.drawImage(muneco({ ...por, id: 'fantasma' }, { ...E.equipos.visitante, portero: '#59e6ff' }, 'estirada', 0, false, false), -17 * e, -23 * e, 34 * e, 46 * e); g.restore(); escribe(g, '¡NO LLEGA!', Math.round(q[0]) - 30, Math.round(q[1]) + 14, 1, '#59e6ff') } }
    if ((t * 2 | 0) % 2) { g.fillStyle = '#ff3b3b'; g.fillRect(14, 38, 8, 8) } escribe(g, 'REPETICIÓN', 28, 35, 2, '#ffffff')
    if (rot) { const k = ent(rot.t - .05, rot.t + .08, u), e = k < 1 ? 4 : 3, y = 92, w = ancho(rot.texto, e); g.fillStyle = '#0b0b16cc'; g.fillRect((W - w) / 2 - 8, y - 7, w + 16, 7 * e + 14); escribe(g, rot.texto, (W - w) / 2 | 0, y, e, '#ffd21e') }
  } else {                                                        // celebracion
    const d = t - d2, j = E.jugadores.find(j => j.id === E.final.quien), u = R.a + d * .6
    const ruta = j.ruta.at(-1), fiesta = { ...j, ruta: [[0, ruta[1], ruta[2]], [R.a, ruta[1], ruta[2]], [R.a + 3, ruta[1] - 5, ruta[2] + 7]], acciones: [{ t: R.a + .1, tipo: 'celebra' }] }, E2 = { ...E, jugadores: E.jugadores.map(x => x === j ? fiesta : x) }
    const [x, y] = en(fiesta.ruta, u); mira(x, y, mez(15, 11.5, suave(ent(0, E.final.dur, d))), -.55, .14, 370, H * .68)
    const yo = aCam([x, y, 0]); E2.jugadores = E2.jugadores.filter(o => { if (o === fiesta) return true; const [ox, oy] = en(o.ruta, u), c = aCam([ox, oy, 0]); return c[2] > yo[2] ? true : Math.abs(aPan(c)[0] - aPan(yo)[0]) > 75 && c[2] > 4 }); escena(E2, u, '', 1)
    for (let i = 0; i < 70; i++) { g.fillStyle = ['#ffd21e', '#c8102e', '#ffffff', '#6ad1ff'][i % 4]; g.fillRect((azar(i) * W + Math.sin(d * 3 + i) * 6) | 0, ((azar(i + 5) * H + d * (40 + azar(i + 9) * 60)) % H) | 0, 2, 3) }
    for (let i = 0; i < 3; i++) chispas(d, 50 + i * 85, 60 + (i % 2) * 26, i)
    let yy = 86; if (E.final.arriba) yy = titular(E.final.arriba, yy, 3, '#ffd21e') + 4; if (E.final.abajo) titular(E.final.abajo, yy, 2, '#ffffff')
    if (j.nombre) { const s = j.nombre, w = ancho(s, 2); g.fillStyle = '#0b0b16cc'; g.fillRect((W - w) / 2 - 8, 392, w + 16, 26); escribe(g, s, (W - w) / 2 | 0, 398, 2, '#ffffff') }
  }
  sello(E.firma)
  // cortinilla entre partes
  for (const c of [d1, d2]) { const k = (t - c + .16) / .32; if (k > 0 && k < 1) for (let i = 0; i < 12; i++) { const h = H / 12, a = k * 2.4 - i * .03 - .2; g.fillStyle = i % 2 ? '#ffd21e' : '#0b0b16'; g.fillRect((a - 1) * W | 0, i * h, W * .9, h + 1) } }
}
window.V = {
  prepara: E => { hechos.clear(); const [w, h] = E.pantalla, [grande, x] = lienzo(w, h); return { E, cuadro: t => { cuadro(E, t); x.imageSmoothingEnabled = false; const k = Math.max(w / W, h / H); x.drawImage(bajo, Math.round((w - W * k) / 2), Math.round((h - H * k) / 2), Math.round(W * k), Math.round(H * k)); return grande } } },
  examen: () => [],
  hoja: (X, T, cols) => { const a = 270, [w, h] = X.E.pantalla, b = Math.round(a * h / w), [c, x] = lienzo(a * Math.min(cols, T.length), b * Math.ceil(T.length / cols)); T.forEach((t, i) => x.drawImage(X.cuadro(t), i % cols * a, Math.floor(i / cols) * b, a, b)); return c.toDataURL('image/jpeg', .9) }
}
window.LISTO = true
