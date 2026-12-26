// Color: log -> lineal Rec.709 -> look. La misma tabla sirve para la vista previa (WebGL) y para exportar (.cube).
const W = [.2126, .7152, .0722], P709 = [.64, .33, .30, .60, .15, .06], P2020 = [.708, .292, .170, .797, .131, .046], CIN = [.74, .27, .17, 1.14, .08, -.10], SG3 = [.73, .28, .14, .855, .10, -.05]
const p10 = x => 10 ** Math.min(60, Math.max(-60, x)), ex = x => Math.exp(Math.min(60, Math.max(-60, x))), si = (c, a, b) => c ? a() : b()
function inv(m) {
  const [a, b, c, d, e, f, g, h, i] = m.flat(), D = a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g)
  return [[(e * i - f * h) / D, (c * h - b * i) / D, (b * f - c * e) / D], [(f * g - d * i) / D, (a * i - c * g) / D, (c * d - a * f) / D], [(d * h - e * g) / D, (b * g - a * h) / D, (a * e - b * d) / D]]
}
const mv = (m, v) => m.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]), mm = (a, b) => a.map(r => [0, 1, 2].map(j => r[0] * b[0][j] + r[1] * b[1][j] + r[2] * b[2][j]))
function xyz(p) {
  const M = [0, 1, 2].map(f => [0, 1, 2].map(k => { const x = p[2 * k], y = p[2 * k + 1]; return [x / y, 1, (1 - x - y) / y][f] })), s = mv(inv(M), [.3127 / .3290, 1, (1 - .3127 - .3290) / .3290])
  return M.map(r => r.map((v, k) => v * s[k]))
}
const matriz = p => mm(inv(xyz(P709)), xyz(p))
const canon = (c, a, k) => y => { const d = y - c; return .9 * Math.sign(d) * (p10(Math.abs(d) / a) - 1) / k }
const clog3 = y => .9 * si(y < .097465473, () => -(p10((.12783901 - y) / .36726845) - 1) / 14.98325, () => si(y <= .15277891, () => (y - .12512219) / 1.9754798, () => (p10((y - .12240537) / .36726845) - 1) / 14.98325))
const slog3 = y => { const c = y * 1023; return c >= 171.2103 ? p10((c - 420) / 261.5) * .19 - .01 : (c - 95) * .01125 / 76.2103 }
// [curva, primarias, senal ya normalizada]
export const PERFILES = {
  rec709: [y => Math.max(y, 0) ** 2.2, P709, true],
  slog2: [y => { const k = (y * 1023 - 64) / 876; return .9 * (k >= .0300012 ? 219 * (p10((k - .646596) / .432699) - .037584) / 155 : (k - .0300012) / 3.538813) }, SG3, false],
  slog3: [slog3, [.766, .275, .225, .80, .089, -.087], false], 'slog3-sgamut3': [slog3, SG3, false],
  clog: [canon(.12512248, .45310179, 10.1596), CIN, false], clog2: [canon(.092864125, .24136077, 87.099375), CIN, false], clog3: [clog3, CIN, false],
  vlog: [y => y < .181 ? (y - .125) / 5.6 : p10((y - .598206) / .241514) - .00873, [.73, .28, .165, .84, .10, -.03], false],
  flog: [y => y < .100537775 ? (y - .092864) / 8.735631 : (p10((y - .790453) / .344676) - .009468) / .555556, P2020, false],
  flog2: [y => y < .100686685 ? (y - .092864) / 8.799461 : (p10((y - .384316) / .245281) - .064829) / 5.555556, P2020, false],
  nlog: [y => { const c = y * 1023; return c < 452 ? (c / 650) ** 3 - .0075 : ex((c - 619) / 150) }, P2020, false],
  dlog: [y => y <= .14 ? (y - .0929) / 6.025 : (p10(3.89616 * y - 2.27752) - .0108) / .9892, [.71, .31, .21, .88, .09, -.08], false],
  logc3: [y => y > .149658 ? (p10((y - .385537) / .247190) - .052272) / 5.555556 : (y - .092809) / 5.367655, [.684, .313, .221, .848, .0861, -.102], true],
  protune: [y => (113 ** y - 1) / 112, [.69848, .19303, .32956, 1.0246, .10844, -.03468], true],
  applelog: [y => y >= .20856 ? 2 ** ((y - .69336945) / .08550479) - .00964052 : Math.sqrt(Math.max(y, 0) / 47.28711236) - .05641088, P2020, true],
  bmdfilm5: [y => y < .1338838 ? (y - .0924658) / 8.2836059 : ex((y - .5300133) / .0869288) - .0054941, [.71772, .31712, .22804, .86157, .10058, -.08205], true],
  redlog3g10: [y => (y < 0 ? y / 15.1927 : (p10(y / .224282) - 1) / 155.975327) - .01, [.780308, .304253, .121595, 1.493994, .095612, -.084589], true],
  hlg: [y => 3.4 * (y <= .5 ? y * y / 3 : (ex((y - .55991073) / .17883277) + .28466892) / 12), P2020, true],
  generico: [clog3, P2020, false]
}
export const BASE = { sat: 1, contraste: 1.12, luces: 1.10, negros: 0, brillo: 1, sombras: [0, 0, 0], medios: [0, 0, 0], altas: [1, 1, 1], turquesa: 0, oliva: 0, mezcla: 1 }
export const LOOKS = {
  neutro: { contraste: 1, luces: 1 }, natural: {}, vivo: { sat: 1.28, contraste: 1.18, luces: 1.15 },
  dolcevita: { sat: 1.5, contraste: 1.38, luces: 1.18, negros: .008, sombras: [0, .030, .034], medios: [.035, 0, -.075], altas: [1, .975, .76], turquesa: 1, oliva: 1 },
  creditos: { sat: .84, contraste: 1.18, luces: 1.12, negros: .012, brillo: 1.05, sombras: [.012, .022, .020], altas: [.93, .965, .74] },
  tealorange: { sat: 1.2, contraste: 1.3, luces: 1.15, sombras: [-.01, .025, .05], medios: [.07, 0, -.06], altas: [1.03, .98, .88], turquesa: .6, oliva: .5 },
  calido: { sat: 1.08, contraste: 1.08, negros: .02, medios: [.05, .01, -.06], altas: [1.02, .98, .88] }, frio: { sat: .85, contraste: 1.2, sombras: [0, .012, .035], medios: [-.05, 0, .05], altas: [.94, .99, 1.02] },
  pastel: { sat: .78, contraste: .92, luces: 1, negros: .06, brillo: 1.12, altas: [1, .97, .95], sombras: [.02, .015, .03] }, vintage: { sat: .8, contraste: 1, negros: .055, medios: [.05, .015, -.05], altas: [1, .95, .8], sombras: [.03, .01, .02], oliva: .6 },
  neon: { sat: 1.45, contraste: 1.35, luces: 1.2, sombras: [.02, -.005, .055], medios: [.03, -.03, .06], altas: [1.02, .97, 1.03] }, bn: { sat: 0, contraste: 1.3, luces: 1.18, negros: .01 }
}
export function leerCube(txt) {
  let n = 0, lo = [0, 0, 0], hi = [1, 1, 1]; const v = []
  for (const l of txt.split(/\r?\n/)) {
    const p = l.trim().split(/\s+/); if (!p[0] || p[0][0] === '#') continue
    if (p[0] === 'LUT_3D_SIZE') n = +p[1]; else if (p[0] === 'LUT_1D_SIZE') throw Error('Es una LUT 1D; hace falta una 3D'); else if (p[0] === 'DOMAIN_MIN') lo = p.slice(1, 4).map(Number); else if (p[0] === 'DOMAIN_MAX') hi = p.slice(1, 4).map(Number)
    else if (/^[-.\d]/.test(p[0])) v.push(p.slice(0, 3).map(Number))
  }
  if (n < 2 || v.length !== n ** 3) throw Error('Archivo .cube incompleto o no valido'); return { n, lo, hi, v }
}
function muestrear({ n, lo, hi, v }, c) {
  const x = c.map((q, k) => Math.min(1, Math.max(0, (q - lo[k]) / (hi[k] - lo[k]))) * (n - 1)), i = x.map(q => Math.min(n - 2, q | 0)), f = x.map((q, k) => q - i[k]), o = [0, 0, 0]
  for (let k = 0; k < 8; k++) { const d = [k & 1, k >> 1 & 1, k >> 2 & 1], w = d.reduce((a, b, j) => a * (b ? f[j] : 1 - f[j]), 1), t = v[((i[2] + d[2]) * n + i[1] + d[1]) * n + i[0] + d[0]]; for (let j = 0; j < 3; j++) o[j] += w * t[j] }
  return o
}
const film = x => (x * (.22 * x + .03) + .002) / (x * (.22 * x + .30) + .06) - .01 / .30, c01 = x => Math.min(1, Math.max(0, x)), rod = x => x > 0 ? x * x / (x + .07) : 0
const FB = film(2.5 * 5.8)
function aspecto(L, q, log, cube) {
  let o = L.map(x => { x = Math.max(x, 0); return (log ? c01(film(x * 2.5) / FB) : c01(x)) ** (1 / 2.2) }); const neutro = o, fz = log ? 1 : .4, p = .42
  const curva = (o, a, b) => o.map(x => x < p ? p * (x / p) ** (1 + (a - 1) * fz) : 1 - (1 - p) * ((1 - x) / (1 - p)) ** (1 + (b - 1) * fz))
  if (cube) { const b = curva(o, q.contraste, q.luces), r = muestrear(cube, b); return b.map((x, k) => c01(x + (c01(r[k]) - x) * q.mezcla)) }
  let [r, g, b] = curva(o, q.contraste, q.luces)
  if (q.turquesa) { const bl = rod(b - Math.max(r, g)) * 1.25 * q.turquesa, cy = rod(Math.min(b, g) - r) * q.turquesa; r -= .30 * bl + .12 * cy; g += .38 * bl; b -= .18 * bl }
  if (q.oliva) { const v = rod(g - Math.max(r, b)) * q.oliva; r += .12 * v; g -= .22 * v; b -= .10 * v }
  const l = v => v[0] * W[0] + v[1] * W[1] + v[2] * W[2], y = c01(l([r, g, b]))
  o = [r, g, b].map((x, k) => x * (1 + y ** 1.25 * (q.altas[k] - 1)) * (1 + 4 * y * (1 - y) * q.medios[k]) + (1 - y) ** 3.2 * q.sombras[k])
  const Y = l(o); let k = c01((Y - .015) / .16); k = k * k * (3 - 2 * k); const s = q.sat <= 1 ? q.sat : .45 + (q.sat - .45) * k
  return o.map((x, j) => { x = c01(Y + (x - Y) * s) ** (1 / q.brillo); x = q.negros + x * (1 - q.negros * 1.5); return c01(neutro[j] + (x - neutro[j]) * q.mezcla) })
}
/** color del clip: {perfil, look, ev, wb:[r,g,b], ...ajustes}. completo = clip en rango completo. cubes: {perfil?, look?} ya leidos. */
export function tabla(color = {}, completo = false, cubes = {}, n = 33) {
  const { perfil = 'rec709', look = 'neutro', ev = 0, wb = [1, 1, 1], ...aj } = color, q = { ...BASE, ...(cubes.look ? {} : LOOKS[look]), ...aj }, P = cubes.perfil ? null : PERFILES[perfil], M = P && matriz(P[1]), log = !!P && perfil !== 'rec709', g = 2 ** ev, out = new Float32Array(n ** 3 * 3)
  let i = 0
  for (let b = 0; b < n; b++) for (let v = 0; v < n; v++) for (let r = 0; r < n; r++) {
    const c = [r, v, b].map(x => x / (n - 1)); let L
    if (P) L = mv(M, c.map(y => P[0](P[2] || completo ? y : (64 + 876 * y) / 1023))); else L = muestrear(cubes.perfil, c).map(x => c01(x) ** 2.2)
    for (const x of aspecto(L.map((x, k) => x * g * wb[k]), q, log, cubes.look)) out[i++] = x
  }
  return out
}
export const aCube = (t, n = 33) => { const l = [`LUT_3D_SIZE ${n}`]; for (let i = 0; i < t.length; i += 3) l.push(`${t[i].toFixed(5)} ${t[i + 1].toFixed(5)} ${t[i + 2].toFixed(5)}`); return l.join('\n') + '\n' }
export const sinColor = c => !c || (!Object.keys(c).some(k => !['perfil', 'look'].includes(k)) && (c.perfil ?? 'rec709') === 'rec709' && (c.look ?? 'neutro') === 'neutro')
/** Exposicion y blancos sugeridos a partir de pixeles RGB (bytes). */
export function medir(rgb, perfil, completo, cubePerfil, noche) {
  const P = cubePerfil ? null : PERFILES[perfil], M = P && matriz(P[1]), Ys = [], X = []
  for (let i = 0; i < rgb.length; i += 12) { const c = [rgb[i] / 255, rgb[i + 1] / 255, rgb[i + 2] / 255], L = (P ? mv(M, c.map(y => P[0](P[2] || completo ? y : (64 + 876 * y) / 1023))) : muestrear(cubePerfil, c).map(x => c01(x) ** 2.2)).map(x => Math.max(x, 1e-4)); X.push(L); Ys.push(Math.max(2e-4, L[0] * W[0] + L[1] * W[1] + L[2] * W[2])) }
  const s = [...Ys].sort((a, b) => a - b), pc = q => s[Math.min(s.length - 1, Math.floor(q * s.length))], gm = Math.exp(Ys.reduce((a, y) => a + Math.log(y), 0) / Ys.length)
  let ev = Math.min(Math.log2((noche ? .085 : .125) / gm) * .75, Math.log2((noche ? 2.2 : 1.2) / pc(.96))); ev = !P || perfil === 'rec709' ? Math.min(.4, Math.max(-.4, ev)) : Math.min(1.7, Math.max(-2.2, ev))
  const lo = pc(.2), hi = pc(.97), m = [0, 0, 0]; X.forEach((x, i) => { if (Ys[i] >= lo && Ys[i] <= hi) x.forEach((v, k) => m[k] += v) }); let wb = m.map(v => (m[1] / Math.max(v, 1e-3)) ** .1); const z = wb[0] * W[0] + wb[1] * W[1] + wb[2] * W[2]
  return { ev: +ev.toFixed(2), wb: wb.map(v => +(v / z).toFixed(3)) }
}
