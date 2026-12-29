// Copia de estudio del oficio de un corto anime de TikTok: planos cortos, linea gruesa, luz de bosque, rayos y subtitulo de una palabra. Los personajes son nuestros.
export const W = 720, H = 1280, FPS = 30, DUR = 12
const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), PI = Math.PI, S = Math.sin, C = Math.cos
const az = n => { const x = S(n * 12.9898) * 43758.5453; return x - Math.floor(x) }, cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sal = x => 1 - (1 - cl(x)) ** 3
const TINTA = '#1a1220'
function forma(P, color, linea = 7) { g.beginPath(); P.forEach((p, i) => { if (!i) g.moveTo(p[0], p[1]); else if (p.length === 2) g.lineTo(p[0], p[1]); else g.quadraticCurveTo(p[0], p[1], p[2], p[3]) }); g.closePath(); g.fillStyle = color; g.fill(); if (linea) { g.lineWidth = linea; g.lineJoin = 'round'; g.strokeStyle = TINTA; g.stroke() } }
/** Sombra de dos tonos dentro de una forma. */
function sombra(P, color, S_, tono) { forma(P, color, 0); g.save(); g.clip(); forma(S_, tono, 0); g.restore(); forma(P, 'transparent', 7) }
function ovalo(x, y, a, b, color, linea = 6, giro = 0) { g.beginPath(); g.ellipse(x, y, a, b, giro, 0, 7); g.fillStyle = color; g.fill(); if (linea) { g.lineWidth = linea; g.strokeStyle = TINTA; g.stroke() } }

function bosque(t, desenfoque) {
  const G = g.createLinearGradient(0, 0, 0, H); G.addColorStop(0, '#0d2b33'); G.addColorStop(.38, '#2f8b8a'); G.addColorStop(.62, '#2b6a63'); G.addColorStop(1, '#0a1418'); g.fillStyle = G; g.fillRect(-200, -200, W + 400, H + 400)
  g.save(); g.filter = `blur(${desenfoque}px)`
  const L = g.createRadialGradient(400, 420, 20, 400, 420, 520); L.addColorStop(0, '#e9fff0ee'); L.addColorStop(.4, '#8fe8d255'); L.addColorStop(1, '#0000'); g.fillStyle = L; g.fillRect(0, 0, W, H)
  for (const [n, col, an, y0] of [[11, '#1f5d5c', 34, 60], [8, '#123c3f', 60, 30], [5, '#0b262b', 96, 0]]) for (let i = 0; i < n; i++) { const x = az(i + an) * 900 - 90; if (Math.abs(x - 380) < 110 && an > 40) continue; forma([[x, y0], [x + an * .7, y0], [x + an, 1050], [x - an * .3, 1050]], col, 0) }
  for (let i = 0; i < 130; i++) { const x = az(i * 3) * 900 - 90, y = az(i * 7) * 330 - 60, s = 30 + az(i) * 60, a = az(i * 5) * 6; g.save(); g.translate(x, y); g.rotate(a + S(t + i) * .04); forma([[-s, 0], [0, -s * .42, s, 0], [0, s * .42, -s, 0]], ['#12443a', '#1c5c45', '#2b7a50', '#0c2e2c'][i % 4], 0); g.restore() }
  g.globalCompositeOperation = 'screen'; for (let i = 0; i < 6; i++) { const x = 120 + i * 110 + S(t * .7 + i) * 18; forma([[x, -50], [x + 36, -50], [x - 120, 1000], [x - 230, 1000]], '#7fe8d414', 0) }
  g.restore()
}
function hojas(t, n = 26) { for (let i = 0; i < n; i++) { const v = 60 + az(i) * 150, x = (az(i * 2) * 900 + t * v * .5 + S(t * 2 + i) * 30) % 820 - 50, y = (az(i * 3) * 1400 + t * v) % 1400 - 60, s = 8 + az(i * 4) * 16; g.save(); g.translate(x, y); g.rotate(t * (1 + az(i)) * 2 + i); g.scale(1, .35 + .65 * Math.abs(S(t * 3 + i))); forma([[-s, 0], [0, -s * .7, s, 0], [0, s * .7, -s, 0]], ['#8fd14a', '#e08a2c', '#4fae55'][i % 3], 2.500); g.restore() } for (let i = 0; i < 40; i++) ovalo(az(i + 90) * W, (az(i + 40) * H - t * 25 * az(i) + H) % H, 2 + az(i) * 6, 2 + az(i) * 6, '#d8fff055', 0) }
function rayo(x0, y0, x1, y1, k) { const P = [[x0, y0]]; for (let i = 1; i < 9; i++) P.push([x0 + (x1 - x0) * i / 9 + (az(k + i) - .5) * 90, y0 + (y1 - y0) * i / 9 + (az(k + i * 3) - .5) * 90]); P.push([x1, y1]); for (const [w, col] of [[22, '#2b9cff66'], [10, '#66d4ff'], [4, '#ffffff']]) { g.beginPath(); P.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.lineWidth = w; g.strokeStyle = col; g.stroke() } }

/** Roco: grande, piel tostada, cabeza rapada con cinta naranja y barba corta. Busto centrado en 0,0 (la cara), mide unos 300 de cabeza. */
function roco(t, ex = 'serio') {
  const piel = '#b9714a', som = '#8d4f36', ropa = '#e9e2d4', rs = '#bdb3a6', resp = S(t * 2.200) * 5
  sombra([[-90, 120], [-250, 190], [-330, 300 + resp], [-340, 640], [340, 640], [330, 300 + resp], [250, 190], [90, 120]], piel, [[20, 0], [400, 0], [400, 700], [90, 700], [140, 320]], som)
  sombra([[-215, 210], [-70, 200], [250, 640], [-250, 640]], ropa, [[60, 250], [400, 640], [40, 640]], rs)
  for (let i = 0; i < 4; i++) forma([[-60 + i * 42, 420 + i * 20], [-40 + i * 42, 412 + i * 20], [0 + i * 42, 490 + i * 20], [-20 + i * 42, 498 + i * 20]], TINTA, 0)
  sombra([[-90, 60], [90, 60], [96, 190], [0, 235], [-96, 190]], piel, [[-100, 80], [100, 80], [100, 180], [-100, 130]], som)
  for (const s of [-1, 1]) ovalo(s * 152, 8, 28, 44, piel)
  const cara = [[-148, -90], [-158, 30], [-118, 104], [-60, 160], [0, 166], [60, 160], [118, 104], [158, 30], [148, -90], [0, -205, -148, -90]]
  sombra(cara, piel, [[60, -200], [200, -100], [200, 200], [20, 180], [110, 60]], som)
  forma([[-112, 92], [-55, 118], [0, 104], [55, 118], [112, 92], [66, 162], [0, 178], [-66, 162]], '#e8d9a8')
  forma([[-52, 100], [0, ex === 'grito' ? 88 : 96, 52, 100], [ex === 'grito' ? 40 : 30, ex === 'grito' ? 150 : 110], [ex === 'grito' ? -40 : -30, ex === 'grito' ? 150 : 110]], ex === 'grito' ? '#4a1620' : '#6d2c26', 6)
  if (ex === 'grito') forma([[-40, 100], [40, 100], [34, 114], [-34, 114]], '#fff', 3)
  forma([[-12, 8], [20, 62], [-18, 66]], som, 0)
  for (const s of [-1, 1]) { const x = s * 66, y = 6; forma([[x - s * 40, y + 8], [x, y - 18, x + s * 42, y - 8], [x + s * 6, y + 22, x - s * 40, y + 8]], '#fff', 6); ovalo(x - s * 2, y + 1, 11, 13, '#3a2416', 0); ovalo(x + 3, y - 4, 3.500, 3.500, '#fff', 0); forma([[x - s * 58, y - 16], [x + s * 56, y - 52], [x + s * 52, y - 28], [x - s * 54, y + 2]], '#e8d9a8', 5) }
  sombra([[-158, -108], [0, -150, 158, -108], [152, -44], [0, -84, -152, -44]], '#e8702a', [[40, -200], [200, -200], [200, 0], [70, 0]], '#b44a17')
  forma([[-30, -112], [0, -139], [30, -112], [0, -87]], '#d9dde6', 5)
  g.save(); g.translate(150, -84); g.rotate(S(t * 6) * .14); forma([[0, -12], [150, -52], [210, -18], [120, -8]], '#e8702a'); g.rotate(.3 + S(t * 7) * .1); forma([[0, 6], [160, 20], [150, 52], [0, 26]], '#b44a17'); g.restore()
}
/** Kiri: joven y agil, coleta turquesa y chaleco ciruela. */
function kiri(t) {
  const piel = '#f3c39c', som = '#d49572', pelo = '#1fb6a6', ps = '#0f7d78'
  g.save(); g.translate(96, -96); g.rotate(S(t * 5) * .09); forma([[0, -30], [150, -70, 240, 40], [200, 30], [230, 150], [110, 30, 0, 30]], ps); g.restore()
  sombra([[-60, 110], [-190, 190], [-235, 640], [235, 640], [190, 190], [60, 110]], '#24344f', [[40, 100], [300, 100], [300, 700], [90, 700]], '#161f33')
  sombra([[-132, 200], [-40, 178], [0, 290], [40, 178], [132, 200], [160, 640], [-160, 640]], '#7b3560', [[30, 150], [200, 150], [200, 700], [60, 700]], '#552144')
  for (const s of [-1, 1]) for (let i = 0; i < 2; i++) forma([[s * 40, 350 + i * 100], [s * 120, 340 + i * 100], [s * 122, 420 + i * 100], [s * 42, 425 + i * 100]], '#8f4471', 5)
  sombra([[-40, 90], [40, 90], [46, 180], [0, 205], [-46, 180]], piel, [[-60, 90], [60, 90], [60, 170], [-60, 120]], som)
  sombra([[-118, -60], [-112, 40], [-55, 122], [0, 148], [55, 122], [112, 40], [118, -60], [0, -170, -118, -60]], piel, [[45, -170], [160, -80], [160, 180], [10, 160], [80, 50]], som)
  for (const s of [-1, 1]) { const x = s * 52; forma([[x - s * 30, 10], [x, -18, x + s * 34, -6], [x + s * 8, 26, x - s * 30, 10]], '#fff', 5); ovalo(x, 4, 12, 17, '#1f7fd0', 0); ovalo(x, 5, 6, 9, TINTA, 0); ovalo(x + 5, -3, 4, 4, '#fff', 0); forma([[x - s * 34, -28], [x + s * 38, -48], [x + s * 36, -36], [x - s * 32, -18]], ps, 3) }
  forma([[-4, 46], [10, 62], [-6, 66]], som, 0); g.beginPath(); g.moveTo(-28, 98); g.quadraticCurveTo(2, 90, 30, 94); g.lineWidth = 6; g.strokeStyle = TINTA; g.stroke()
  sombra([[-134, 20], [-150, -90], [-90, -190], [40, -215], [130, -150], [160, -20], [118, 10], [104, -74], [58, -40], [62, -96], [6, -48], [2, -104], [-62, -44], [-62, -92], [-108, -10]], pelo, [[20, -240], [220, -240], [220, 60], [90, 60]], ps)
}
function cuchillo(x, y, giro, k = 1) { g.save(); g.translate(x, y); g.rotate(giro); g.scale(k, k); forma([[0, 150], [-36, 60], [-10, 0], [10, 0], [36, 60]], '#cfd6e4'); forma([[0, 150], [0, 6], [36, 60]], '#8d97ab', 0); forma([[-13, -100], [13, -100], [13, 2], [-13, 2]], '#d9b36a'); for (let i = 0; i < 4; i++) forma([[-13, -88 + i * 24], [13, -78 + i * 24], [13, -68 + i * 24], [-13, -78 + i * 24]], '#7a5326', 0); g.beginPath(); g.arc(0, -122, 22, 0, 7); g.lineWidth = 16; g.strokeStyle = TINTA; g.stroke(); g.lineWidth = 7; g.strokeStyle = '#aab3c6'; g.stroke(); g.restore() }
const en = (x, y, k, f, giro = 0, sx = 1) => { g.save(); g.translate(x, y); g.rotate(giro); g.scale(k * sx, k); f(); g.restore() }
function velocidad(t, cx, cy, col) { g.save(); g.translate(cx, cy); for (let i = 0; i < 46; i++) { const a = az(i + Math.floor(t * 15)) * 2 * PI, r = 300 + az(i * 3) * 260; g.rotate(0); forma([[C(a) * r, S(a) * r], [C(a - .012) * 1100, S(a - .012) * 1100], [C(a + .012) * 1100, S(a + .012) * 1100]], col, 0) } g.restore() }

// cada plano: cuanto dura, que se ve y las palabras que se dicen
const PLANOS = [
  [1.500, t => { bosque(t, 3); en(520 - sal(t) * 40, 520, .72, () => kiri(t), .06); en(250, 690, 1.020, () => roco(t)) }, ['Roco', 'no', 'lo', 'oyó'], '#ffc93c'],
  [1.200, t => { bosque(t, 9); en(360, 640, 1, () => { cuchillo(0, 0, -.9 - sal(t * 2.500) * .5, 2.600); g.globalCompositeOperation = 'screen'; const k = cl(1 - Math.abs(t - .5) * 4); for (const a of [0, PI / 2]) { g.save(); g.translate(130, 190); g.rotate(a); forma([[-260 * k, 0], [0, -14 * k], [260 * k, 0], [0, 14 * k]], '#fff', 0); g.restore() } g.globalCompositeOperation = 'source-over' }) }, ['una', 'hoja', 'brilló'], '#ff4d6d'],
  [1.600, t => { bosque(t, 7); velocidad(t, 360, 520, '#bfeaff33'); en(360, 560, 1.500 + t * .08, () => roco(t, 'grito')); for (let i = 0; i < 5; i++) rayo(360 + (i - 2) * 80, 150 + az(i) * 200, az(i + Math.floor(t * 12)) * W, 400 + az(i * 2 + Math.floor(t * 12)) * 600, Math.floor(t * 12) * 9 + i) }, ['carga', 'su', 'rayo'], '#59d8ff'],
  [1.700, t => { bosque(t, 4); g.fillStyle = '#c9b27a'; forma([[0, 720], [360, 690, 720, 720], [720, 1280], [0, 1280]], '#3f5f4a', 0); const P = [[150, 640, .75], [540, 610, .68], [340, 820, 1.150]]; g.setLineDash([16, 12]); g.lineWidth = 5; g.strokeStyle = '#e8fff8'; g.beginPath(); const u = sal((t - .5) / .8); P.forEach((p, i) => { const q = P[(i + 1) % 3]; g.moveTo(p[0], p[1] + 110 * p[2]); g.lineTo(p[0] + (q[0] - p[0]) * u, p[1] + 110 * p[2] + (q[1] + 110 * q[2] - p[1] - 110 * p[2]) * u) }); g.stroke(); g.setLineDash([]); P.forEach(([x, y, k], i) => { const cae = sal((t - i * .12) * 4); g.lineWidth = 5; g.strokeStyle = '#ffe28a'; g.beginPath(); g.ellipse(x, y + 112 * k, 80 * k * cae + 1, 22 * k * cae + 1, 0, 0, 7); g.stroke(); cuchillo(x, y - (1 - cae) * 700, 0, k) }) }, ['tres', 'marcas', 'en', 'el', 'suelo'], '#ffc93c'],
  [1.300, t => { bosque(t, 8); en(330, 640, 1.650 + sal(t) * .1, () => kiri(t)) }, ['Kiri', 'sonrió'], '#4fe0c8'],
  [1.400, t => { bosque(t, 10); velocidad(t, 360, 600, '#ffffff40'); const u = sal(t * 1.800); en(-200 + u * 560, 420 + u * 160, 1.150, () => kiri(t), .45 - u * .2); cuchillo(-80 + u * 640, 560 + u * 150, -2.100, 1.500) }, ['ya', 'no', 'estaba'], '#c38bff'],
  [1.500, t => { bosque(t, 6); en(240, 620, 1.100, () => roco(t, 'grito'), -.08); en(560 + S(t * 30) * 4, 520, .9, () => kiri(t), -.12, -1); const k = cl(1 - t * 2.200); if (k > 0) { g.fillStyle = `rgba(255,255,255,${k})`; g.fillRect(0, 0, W, H) } velocidad(t, 400, 600, '#fff3') }, ['¡justo', 'detrás!'], '#ff4d6d'],
  [1.800, t => { bosque(t, 8); en(360, 600, 1.850 + t * .12, () => roco(t)); for (let i = 0; i < 2; i++) rayo(120 + i * 480, 260, 200 + i * 320, 900, Math.floor(t * 10) * 3 + i) }, ['¿qué', 'harías', 'tú?'], '#ffc93c']
]
export function cuadro(t) {
  let a = 0, i = 0; while (i < PLANOS.length - 1 && t >= a + PLANOS[i][0]) a += PLANOS[i++][0]; const [d, pinta, P, color] = PLANOS[i], k = t - a
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); const golpe = 1 + .12 * (1 - sal(k * 6)) + k * .012, tiembla = i === 2 || i === 6 ? 7 : 1.500
  g.translate(W / 2 + S(t * 47) * tiembla, H / 2 + C(t * 53) * tiembla); g.scale(golpe, golpe); g.translate(-W / 2, -H / 2); pinta(k); hojas(t); g.restore()
  const v = g.createLinearGradient(0, H * .55, 0, H); v.addColorStop(0, '#0000'); v.addColorStop(1, '#05070df0'); g.fillStyle = v; g.fillRect(0, 0, W, H)
  const n = Math.min(P.length - 1, Math.floor(k / d * P.length)), s = 1 + .25 * (1 - sal((k / d * P.length - n) * 4))
  g.save(); g.translate(W / 2, H * .69); g.scale(s, s); g.font = '900 68px "Arial Black", sans-serif'; g.textAlign = 'center'; g.lineWidth = 12; g.lineJoin = 'round'; g.strokeStyle = '#0b0a12'; const x = P[n].toUpperCase(); g.strokeText(x, 0, 0); g.fillStyle = n === P.length - 1 ? color : '#fff'; g.fillText(x, 0, 0); g.restore()
  return c
}
