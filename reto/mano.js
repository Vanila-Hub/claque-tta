// La mano del "Reto de ritmo": de goma, suave, con un anillo de color en cada dedo. Se calcula punto a punto en la tarjeta grafica (sin modelo 3D) y los dedos se doblan de verdad hasta tocar el pulgar.
const N = 5, VERT = '#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}'
// dedo: base, hacia donde sale (grados), largos de sus tres huesos y grueso
export const DEDOS = [{ b: [-.62, .5], a: 11, l: [.66, .42, .33], r: .205 }, { b: [-.13, .62], a: 1.5, l: [.74, .47, .35], r: .213 }, { b: [.34, .55], a: -8, l: [.68, .43, .33], r: .2 }, { b: [.74, .33], a: -21, l: [.52, .33, .28], r: .175 }], PULGAR = { r: .235, l: [.5, .5, .4], cero: [[-.52, -.62, .08], [-.93, -.24, .2], [-1.2, .14, .24], [-1.24, .53, .24]] }
const G = Math.PI / 180, mas = (a, b, k = 1) => a.map((x, i) => x + b[i] * k), lar = a => Math.hypot(...a), uni = a => { const l = lar(a) || 1; return a.map(x => x / l) }, mz = (a, b, k) => a.map((x, i) => x + (b[i] - x) * k)
/** Los cuatro puntos de un dedo doblado "q" (0 recto, 1 tocando el pulgar). */
export function dedo(i, q) { const d = DEDOS[i], pl = [Math.sin(-d.a * G) * -1, Math.cos(d.a * G)], X = [-Math.sin(d.a * G), Math.cos(d.a * G)]; let ang = 7 * G, p = [d.b[0], d.b[1], 0]; const P = [p], giro = [46, 74, 44]; for (let k = 0; k < 3; k++) { ang += (giro[k] * q + 3) * G; p = mas(p, [X[0] * Math.cos(ang), X[1] * Math.cos(ang), Math.sin(ang)], d.l[k]); P.push(p) } return { P, dorso: [X[0] * Math.sin(ang), X[1] * Math.sin(ang), -Math.cos(ang)] } }
/** El pulgar que llega a un punto: cadena que conserva sus largos. q: cuanto se ha acercado. */
export function pulgar(meta, q) {
  const C = PULGAR.cero.map(p => [...p]); if (!meta || q <= 0) return C; const L = [0, 1, 2].map(i => lar(mas(C[i + 1], C[i], -1))), m = mz(C[3], meta, q), base = C[0]; m[2] += Math.sin(q * Math.PI) * .16
  C[1] = mas(C[1], [.1 * q, -.02 * q, .22 * q]); C[2] = mas(mz(C[2], m, .45 * q), [-.1 * q, -.06 * q, .2 * q]) // el codo del pulgar, hacia fuera y hacia delante
  for (let v = 0; v < 14; v++) { C[3] = [...m]; for (let i = 2; i > 0; i--) C[i] = mas(C[i + 1], uni(mas(C[i], C[i + 1], -1)), L[i]); C[0] = base; for (let i = 0; i < 3; i++) C[i + 1] = mas(C[i], uni(mas(C[i + 1], C[i], -1)), L[i]) } return C
}
const FRAG = `#version 300 es
precision highp float; out vec4 o; uniform vec2 R, J; uniform vec3 P[20], D[5], A[5], pielA, pielB, tela, tela2, borde; uniform float rad[5], brilla[5], esc, k, giro, lejos; uniform vec4 bola[5]; uniform vec2 cen;
float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * .25; }
float cap(vec3 p, vec3 a, vec3 b, float ra, float rb) { vec3 q = p - a, d = b - a; float h = clamp(dot(q, d) / dot(d, d), 0., 1.); return length(q - d * h) - mix(ra, rb, h); }
float elip(vec3 p, vec3 c, vec3 r) { p -= c; float a = length(p / r), b = length(p / (r * r)); return a * (a - 1.) / b; }
float palma(vec3 p) { float d = cap(p, vec3(-.02, -1.55, -.06), vec3(-.04, -.85, -.02), .4, .47); d = smin(d, elip(p, vec3(.03, -.28, -.04), vec3(.86, .92, .3)), .3); for (int i = 0; i < 4; i++) d = smin(d, cap(p, vec3(mix(-.2, .28, float(i) / 3.), -.75, -.02), P[i * 4], .3, rad[i] * 1.12), .13); d = smin(d, elip(p, vec3(.5, -.5, .1), vec3(.3, .5, .23)), .22); return d; }
float resto(vec3 p, int i, out float h) { vec3 a = P[i * 4], b = P[i * 4 + 1], c = P[i * 4 + 2], e = P[i * 4 + 3]; float r = rad[i], d = smin(cap(p, a, b, r * 1.06, r * 1.0), cap(p, b, c, r * 1.02, r * .97), .05); vec3 t = e - c; h = dot(p - c, t) / dot(t, t); float y = cap(p, c, e, r * .98, r * .9); if (h > .02 && h < .36) y -= .016 * smoothstep(.02, .05, h) * smoothstep(.36, .33, h); return smin(d, y, .05); }
float puno(vec3 p) { vec3 q = p - vec3(-.03, 0., -.06); float y = q.y; q.y = 0.; float r = length(q / vec3(.66, 1., .54)); float w = .035 * smoothstep(-1.5, -1.42, y) * (1. - smoothstep(-1.18, -1.1, y)) + .012 * cos(y * 58.) * smoothstep(-1.5, -1.42, y); return max(max((r - 1.) * .54 - w - .02 * (-1.2 - y), y + 1.14), -(r - .88) * .54 - .3 * step(y, -1.3)) * .85; }
float mundo(vec3 p, out int m, out float h) {
  float hh; m = 0; h = -1.; float d = palma(p); d = smin(d, cap(p, P[16], P[17], .36, rad[4] * 1.12), .28);
  for (int i = 0; i < 5; i++) { if (length(p - bola[i].xyz) - bola[i].w > d + .12) continue; float e = i < 4 ? smin(d, cap(p, P[i * 4], P[i * 4 + 1], rad[i] * 1.06, rad[i]), .1) : d; float f = resto(p, i, hh); if (i < 4) d = e; else d = smin(d, cap(p, P[17], P[18], rad[4] * 1.06, rad[4]), .1); if (f < d + .004) { if (f < d) d = f; m = i + 1; h = hh; } }
  float c = puno(p); if (c < d) { d = c; m = 9; } return d; }
float solo(vec3 p) { int m; float h; return mundo(p, m, h); }
vec3 nor(vec3 p) { vec2 e = vec2(.0025, -.0025); return normalize(e.xyy * solo(p + e.xyy) + e.yyx * solo(p + e.yyx) + e.yxy * solo(p + e.yxy) + e.xxx * solo(p + e.xxx)); }
float raya(vec2 p, vec2 a, vec2 b, float cur) { vec2 d = b - a; float h = clamp(dot(p - a, d) / dot(d, d), 0., 1.); vec2 n = normalize(vec2(-d.y, d.x)); return length(p - a - d * h - n * cur * 4. * h * (1. - h)) / (1. - .75 * abs(h * 2. - 1.)); }
float bulto(vec2 q) { float d = cap(vec3(q, 0.), vec3(0., -2.6, 0.), vec3(0., .1, 0.), .95, 1.02); for (int i = 0; i < 5; i++) d = min(d, length(q - bola[i].xy) - bola[i].w); return d; }
void main() {
  vec2 uv = (gl_FragCoord.xy + J - R * .5) / R.x * esc - cen; float cg = cos(giro), sg = sin(giro); uv = mat2(cg, -sg, sg, cg) * uv; vec3 ro = vec3(uv * .86, 7.), rd = normalize(vec3(uv * .02, -1.)); ro.xy = uv - rd.xy / -rd.z * 7. * 1.;
  if (bulto(ro.xy) > .1) { o = vec4(0.); return; }
  float t = 7. - 2.05, d = 1., cerca = 9.; int m; float h; bool da = false; for (int i = 0; i < 80; i++) { d = mundo(ro + rd * t, m, h); cerca = min(cerca, d); if (d < .0012) { da = true; break; } t += d * .93; if (t > lejos) break; }
  if (!da) { o = vec4(0.); return; }
  vec3 p = ro + rd * t, n = nor(p), L = normalize(vec3(-.5, .72, .78)), V = -rd, H = normalize(L + V);
  float so = 1., s = .03; for (int i = 0; i < 22; i++) { float q = solo(p + n * .012 + L * s); so = min(so, 9. * q / s); s += clamp(q, .025, .16); if (so < .01 || s > 2.2) break; } so = smoothstep(0., 1., clamp(so, 0., 1.));
  float ao = 0., w = 1.; for (int i = 1; i < 5; i++) { float e = .07 * float(i); ao += (e - solo(p + n * e)) * w; w *= .7; } ao = clamp(1. - 1.35 * ao, 0., 1.);
  vec3 c = mix(pielB, pielA, smoothstep(-1.4, 1.2, p.y)); float br = .28, sup = 0.; int f = m - 1;
  if (m == 9) { c = mix(tela, tela2, smoothstep(.012, .0, abs(p.y + 1.23) - .016)); c = mix(c, tela * .45, smoothstep(.01, .0, abs(p.y + 1.31) - .05)); c = mix(c, vec3(.92, .95, .9), smoothstep(.006, .0, abs(p.y + 1.31) - .006)); br = .1; }
  else {
    if (n.z > .2 && p.y < .55) { vec2 q = p.xy; float l = min(raya(q, vec2(-.58, .06), vec2(.34, -.1), .05), raya(q, vec2(.66, .1), vec2(-.12, .24), -.05)); c *= 1. - .24 * smoothstep(.02, .004, l) * smoothstep(.2, .5, n.z); }
    if (f >= 0 && f < 5) { vec3 a = P[f * 4 + 1], b = P[f * 4 + 2]; float r = rad[f]; if (dot(n, D[f]) < -.35) { float g = min(abs(dot(p - b, normalize(P[f * 4 + 3] - a))), abs(dot(p - a, normalize(b - P[f * 4])))); c *= 1. - .17 * smoothstep(.02, .004, g); }
      float an = smoothstep(.02, .035, h) * smoothstep(.36, .345, h); vec3 ca = f == 4 ? vec3(1., .93, .86) : A[f]; c = mix(c, ca, an); c = mix(c, vec3(1.), an * smoothstep(.022, .014, abs(h - .3)) * (f == 4 ? 0. : .95)); br = mix(br, .5, an);
      float un = smoothstep(.5, .56, h) * smoothstep(.12, .3, dot(n, D[f])); vec3 lat = normalize(cross(P[f * 4 + 3] - b, D[f])); un *= smoothstep(.72, .6, abs(dot(p - b, lat)) / r); c = mix(c, mix(vec3(1., .8, .74), vec3(1., .97, .94), smoothstep(1.05, 1.25, h)), un * .9); br = mix(br, .9, un); c += ca * brilla[f] * .55 * smoothstep(-.5, .9, h); } }
  float di = dot(n, L), dl = clamp(di, 0., 1.), en = clamp(di * .6 + .4, 0., 1.); vec3 luz = vec3(1.18, 1.08, 1.) * mix(dl, en, .35) * mix(.16, 1., so); luz += vec3(.3, .32, .5) * (.62 + .38 * n.y) * ao; luz += vec3(.5, .2, .12) * (1. - so) * clamp(di + .3, 0., 1.) * .35;
  float fr = pow(1. - clamp(dot(n, V), 0., 1.), 3.2); vec3 col = c * luz; col += pow(clamp(dot(n, H), 0., 1.), 42.) * br * mix(.25, 1., so) + pow(clamp(dot(n, H), 0., 1.), 9.) * .07; col += borde * fr * .62 * (.4 + .6 * ao); for (int i = 0; i < 5; i++) { float x = brilla[i]; if (x > 0.) { vec3 q = P[i * 4 + 3] - p; col += (i == 4 ? vec3(1., .9, .8) : A[i]) * x * .16 / (.06 + dot(q, q) * 3.); } }
  col = pow(clamp(col, 0., 4.), vec3(.92)); o = vec4(mix(col, 1. - exp(-col * 1.35), .45), 1.) * k; o.a = k; }`
const PIEL = { clara: ['#ffc9a8', '#f3a07c'], media: ['#ffa777', '#ef7f55'], morena: ['#c98055', '#a35c39'], oscura: ['#8a5437', '#653723'] }, rgb = h => [1, 3, 5].map(i => (parseInt(h.slice(i, i + 2), 16) / 255) ** 1.25)
/** pinta(t, n, pose): pose(t) da {q: [4 dobleces], meta, llega, brilla: [5], giro, y}. Devuelve un lienzo transparente. */
export function mano(W, H, { piel, colores, borde, u: uP }) { const esc = 4.15 * W / (1080 * uP), foto = { k: null }
  const cv = document.createElement('canvas'); const W0 = W, H0 = H; W = Math.round(W * .8); H = Math.round(H * .8); cv.width = W; cv.height = H; const g = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: false }); if (!g) throw Error('SIN IMAGEN: no hay WebGL')
  const sh = (t, s) => { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(x)); return x }, pr = g.createProgram(); g.attachShader(pr, sh(g.VERTEX_SHADER, VERT)); g.attachShader(pr, sh(g.FRAGMENT_SHADER, FRAG)); g.linkProgram(pr); if (!g.getProgramParameter(pr, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(pr)); g.useProgram(pr); g.bindVertexArray(g.createVertexArray())
  const U = {}, u = n => U[n] ??= g.getUniformLocation(pr, n), [pa, pb] = PIEL[piel].map(rgb); g.uniform2f(u('R'), W, H); g.uniform3fv(u('pielA'), pa); g.uniform3fv(u('pielB'), pb); g.uniform3fv(u('tela'), rgb('#1fa79d')); g.uniform3fv(u('tela2'), rgb('#7ef0dc')); g.uniform3fv(u('borde'), rgb(borde)); g.uniform3fv(u('A'), [...colores, '#ffe9d6'].flatMap(rgb)); g.uniform1fv(u('rad'), [...DEDOS.map(d => d.r), PULGAR.r]); g.uniform1f(u('esc'), esc); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE)
  let puntas = []
  function pinta(t, n, pose, fps = 30) {
    if (foto.k === t) return cv; foto.k = t
    g.viewport(0, 0, W, H); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT)
    for (let s = 0; s < n; s++) { const e = pose(t + ((s + .5) / n - .5) / fps * .6), F = e.q.map((q, i) => dedo(i, q)), T = pulgar(e.meta != null ? mas(F[e.meta].P[3], F[e.meta].dorso, -.4) : null, e.llega), P = [...F.flatMap(f => f.P.flat()), ...T.flat()]; const B = [0, 1, 2, 3, 4].flatMap(i => { const Q = [0, 1, 2, 3].map(j => P.slice((i * 4 + j) * 3, (i * 4 + j) * 3 + 3)), c = [0, 1, 2].map(x => (Math.min(...Q.map(q => q[x])) + Math.max(...Q.map(q => q[x]))) / 2); return [...c, Math.max(...Q.map(q => lar(mas(q, c, -1)))) + .3] }); g.uniform4fv(u('bola'), B); g.uniform1f(u('lejos'), 7.75); g.uniform3fv(u('P'), P); g.uniform3fv(u('D'), [...F.flatMap(f => f.dorso), 0, 0, -1]); g.uniform1fv(u('brilla'), e.brilla); g.uniform2f(u('J'), ((s * .618 + .5) % 1) - .5, ((s + .5) / n) - .5); g.uniform1f(u('k'), 1 / n); g.uniform1f(u('giro'), e.giro); g.uniform2f(u('cen'), .02, e.y); g.drawArrays(g.TRIANGLES, 0, 3); puntas = F.map(f => f.P[3]) }
    if (g.isContextLost()) throw Error('SIN IMAGEN: el sistema ha cortado el dibujo'); return cv }
  /** Donde cae en pantalla la yema de un dedo. */
  const punta = (i, e) => { const p = puntas[i], c = Math.cos(e.giro), s = Math.sin(e.giro), x = c * p[0] - s * p[1] + .02, y = s * p[0] + c * p[1] + e.y; return [W0 / 2 + x / esc * W0, H0 / 2 - y / esc * W0, W0 / esc] }
  return { cv, pinta, punta }
}
