// Trazador de luz en la tarjeta grafica: cada pixel sigue rayos que rebotan, atraviesan cristal y agua, y se desenfocan como en una camara. Las formas son formulas de distancia.
// Cada escena pone: float map(vec3 p) (deja el material en gM), void mat(int id, vec3 p, inout vec3 n, inout Mat m) y vec3 cielo(vec3 rd).
export const BASE = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
layout(location=0) out vec4 oC; layout(location=1) out vec4 oA; layout(location=2) out vec4 oN;
uniform vec2 R, tile; uniform float T; uniform int S, REB, TF; uniform vec3 cP, cX, cY, cZ; uniform float cF, cA, cD; uniform float P[40]; uniform vec3 lD, lC; uniform float lA; uniform float niebla; uniform vec3 nieblaC; uniform float nieblaG; uniform float tMax; uniform sampler2D tex;
const float PI = 3.14159265, TAU = 6.2831853;
struct Mat { vec3 c; float ru, me, tr, fino, ior; vec3 em, ab; float sss; };
float prof; vec3 gRD; int gM; bool gS, gN; uint sm;
uint pcg(uint v) { uint s = v * 747796405u + 2891336453u, w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u; return (w >> 22u) ^ w; }
/* los primeros sorteos de cada pixel van repartidos, no al azar: mucho menos grano con las mismas pasadas */
const uint RZ[16] = uint[16](1779033703u, 3144134277u, 1013904242u, 2773480762u, 1359893119u, 2600822924u, 528734635u, 1541459225u, 3418070365u, 1654270250u, 2438529370u, 355462360u, 1731405415u, 2394180231u, 3675008525u, 1203062813u); uint px; int dm;
float az() { if (dm < 16) { uint v = pcg(px + uint(dm) * 7919u) + uint(S) * RZ[dm]; dm++; return float(v >> 8) / 16777216.; } sm = pcg(sm); return float(sm >> 8) / 16777216.; }
vec2 az2() { return vec2(az(), az()); }
float h1(float n) { return fract(sin(n) * 43758.5453); }
float h2(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float h3(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
vec3 h33(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float ru2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
float ru3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
float fbm(vec3 p) { float a = .5, s = 0.; for (int i = 0; i < 4; i++) { s += a * ru3(p); p = p * 2.03 + 7.1; a *= .5; } return s; }
float fbm2(vec2 p) { float a = .5, s = 0.; for (int i = 0; i < 4; i++) { s += a * ru2(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.7; a *= .5; } return s; }
mat2 gira(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float sfe(vec3 p, float r) { return length(p) - r; }
float cil(vec3 p, float r, float h) { vec2 d = abs(vec2(length(p.xz), p.y)) - vec2(r, h); return min(max(d.x, d.y), 0.) + length(max(d, 0.)); }
float cilr(vec3 p, float r, float h, float k) { return cil(p, r - k, h - k) - k; }
float anillo(vec3 p, float r, float g, float h, float k) { vec2 d = abs(vec2(length(p.xz) - r, p.y)) - vec2(g, h) + k; return min(max(d.x, d.y), 0.) + length(max(d, 0.)) - k; }
float caja(vec3 p, vec3 b, float k) { vec3 q = abs(p) - b + k; return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.) - k; }
float cap(vec3 p, vec3 a, vec3 b, float r) { vec3 q = p - a, e = b - a; return length(q - e * clamp(dot(q, e) / dot(e, e), 0., 1.)) - r; }
float seg(vec2 p, vec2 a, vec2 b) { vec2 q = p - a, e = b - a; return length(q - e * clamp(dot(q, e) / dot(e, e), 0., 1.)); }
float sun(float a, float b, float k) { float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * .25; }
float sre(float a, float b, float k) { return -sun(-a, b, k); }
/* lo transparente: se cruza por los dos lados y no da sombra */
float vid(float d) { return gS ? 1e5 : gN ? d : abs(d); }
void une(inout float d, float e, int m) { if (e < d) { d = e; gM = m; } }
/* marcas de lente: bola de gotas y burbujas repartidas por una superficie */
`
export const TRAZA = `
vec3 normal(vec3 p, float e) { gN = true; vec3 n = vec3(0); for (int i = 0; i < 4; i++) { vec3 k = .5773 * (2. * vec3((((i + 3) >> 1) & 1), ((i >> 1) & 1), (i & 1)) - 1.); n += k * map(p + k * e); } gN = false; return dot(n, n) > 1e-12 ? normalize(n) : vec3(0, 1, 0); }
float marcha(vec3 ro, vec3 rd, float mx) { float t = 0.; for (int i = 0; i < PASOS; i++) { float d = map(ro + rd * t); if (d < EPS * (1. + t * .35)) return t; t += d * FRENO; if (t > mx) break; } return t > mx ? 1e6 : t; }
float sombra(vec3 ro, vec3 rd) { gS = true; float t = .004; float v = 1.; for (int i = 0; i < 60; i++) { float d = map(ro + rd * t); if (d < EPS) { v = 0.; break; } t += max(d * FRENO, .003); if (t > 14.) break; } gS = false; return v; }
void base(vec3 n, out vec3 a, out vec3 b) { float s = n.z >= 0. ? 1. : -1., q = -1. / (s + n.z), c = n.x * n.y * q; a = vec3(1. + s * n.x * n.x * q, s * c, -s * n.x); b = vec3(c, s + n.y * n.y * q, -n.y); }
vec3 cono(vec3 d, float ang) { vec2 u = az2(); vec3 a, b; base(d, a, b); float c = mix(1., cos(ang), u.x), s = sqrt(1. - c * c); return a * cos(TAU * u.y) * s + b * sin(TAU * u.y) * s + d * c; }
vec3 semi(vec3 n) { vec2 u = az2(); vec3 a, b; base(n, a, b); float r = sqrt(u.x); return normalize(a * r * cos(TAU * u.y) + b * r * sin(TAU * u.y) + n * sqrt(1. - u.x)); }
vec3 ggx(vec3 n, float r) { vec2 u = az2(); float a = r * r, c = sqrt((1. - u.x) / (1. + (a * a - 1.) * u.x)), s = sqrt(1. - c * c); vec3 x, y; base(n, x, y); return normalize(x * s * cos(TAU * u.y) + y * s * sin(TAU * u.y) + n * c); }
vec3 llave(vec3 p, vec3 n) { vec3 l = cono(lD, lA); float c = dot(n, l); if (c <= 0.) return vec3(0); vec3 g = gobo(p, l); if (g.x + g.y + g.z < .001) return vec3(0); return lC * g * c * sombra(p + n * .004, l); }
vec3 traza(vec3 ro, vec3 rd) {
  vec3 col = vec3(0), th = vec3(1), ab = vec3(0); bool esp = true, primero = true, reb = false; oA = vec4(0); oN = vec4(0); prof = tMax;
  for (int b = 0; b < REB; b++) {
    float t = marcha(ro, rd, tMax); int id = gM;
    if (niebla > 0.) { float s = -log(1. - az()) / niebla; if (s < min(t, tMax)) { vec3 q = ro + rd * s; th *= nieblaC; vec3 l = cono(lD, lA); float g = nieblaG, c = dot(rd, l), f = (1. - g * g) / pow(1. + g * g - 2. * g * c, 1.5) * .5; col += min(th * lC * gobo(q, l) * f * sombra(q, l), vec3(6)); if (primero) { oA = vec4(1); prof = s; primero = false; } ro = q; float u = az(), sq = (1. - g * g) / (1. - g + 2. * g * u), co = g > .01 ? (1. + g * g - sq * sq) / (2. * g) : 1. - 2. * u, si = sqrt(max(0., 1. - co * co)), fi = TAU * az(); vec3 x, y; base(rd, x, y); rd = normalize(x * si * cos(fi) + y * si * sin(fi) + rd * co); esp = false; continue; } }
    if (t > 1e5) { vec3 e = cielo(rd); if (esp && dot(rd, lD) > cos(lA * 1.6)) e += lC * 1.2; if (!primero) e = min(e, vec3(9)); col += th * e; if (primero && !reb) oA = vec4(1); break; }
    th *= exp(-ab * t); vec3 p = ro + rd * t, n = normal(p, EPS * (1.5 + t * .5)), ng = n; bool dentro = dot(n, rd) > 0.; if (dentro) { n = -n; ng = n; }
    Mat m; m.c = vec3(.8); m.ru = .5; m.me = 0.; m.tr = 0.; m.fino = 0.; m.ior = 1.45; m.em = vec3(0); m.ab = vec3(0); m.sss = 0.; gRD = rd; mat(id, p, n, m); if (dot(n, rd) > -.02) n = normalize(n - rd * (dot(n, rd) + .03));
    col += th * (primero ? m.em : min(m.em, vec3(9)));
    if (primero && m.tr < .5) { if (!reb) { oA = vec4(m.me > .5 ? mix(vec3(1), m.c, .5) : m.c, 1); oN = vec4(n, 1); prof = t; } primero = false; }
    float ca = clamp(-dot(n, rd), 0., 1.), of = EPS * 4. * (1. + t * .35) + .0008;
    if (az() < m.tr) {
      vec3 h = m.ru > .02 ? ggx(n, m.ru) : n; ca = clamp(-dot(h, rd), 0., 1.);
      if (m.fino > 0.) { float F = .04 + .96 * pow(1. - ca, 5.); F = F * 2. / (1. + F); if (az() < F) { if (primero) reb = true; rd = reflect(rd, h); ro = p + ng * of; } else { th *= pow(m.c, vec3(min(1. / max(ca, .18), 4.) * .6)); ro = p + rd * (m.fino / max(ca, .2) + of); if (m.ru > .02) rd = normalize(rd + (h - n) * .6); } esp = true; continue; }
      float e = dentro ? m.ior : 1. / m.ior, f0 = pow((1. - m.ior) / (1. + m.ior), 2.); vec3 rf = refract(rd, h, e); float cc = dentro ? sqrt(max(0., 1. - e * e * (1. - ca * ca))) : ca, F = dot(rf, rf) < .5 ? 1. : f0 + (1. - f0) * pow(1. - cc, 5.);
      if (az() < F) { if (primero) reb = true; rd = reflect(rd, h); ro = p + ng * of; } else { rd = rf; ro = p - ng * of; th *= m.c; ab = dentro ? vec3(0) : m.ab; } esp = true; continue;
    }
    vec3 F0 = mix(vec3(.04), m.c, m.me), F = F0 + (1. - F0) * pow(1. - ca, 5.) * (1. - m.ru * .7); float pe = m.me > .5 ? 1. : clamp(max(F.x, max(F.y, F.z)), .06, .95);
    if (az() < pe) { vec3 h = ggx(n, max(m.ru, .02)); vec3 r = reflect(rd, h); if (dot(r, ng) <= 0.) r = reflect(rd, ng); if (m.ru > .3) { vec3 l = lD; float nh = max(dot(n, normalize(l - rd)), 0.), a2 = pow(m.ru, 4.), dd = nh * nh * (a2 - 1.) + 1.; col += min(th * F / pe * llave(p, n) * a2 / (dd * dd) * .25, vec3(5)); esp = false; } else esp = true; th *= F / pe; rd = r; ro = p + ng * of; }
    else { th *= m.c / (1. - pe) * (1. - pe); vec3 nn = m.sss > 0. ? normalize(mix(n, lD, m.sss)) : n; col += min(th * (gobo(p, lD).x >= 0. ? llave(p, nn) : vec3(0)), vec3(9)); rd = semi(n); ro = p + ng * of; esp = false; }
    float mx = max(th.x, max(th.y, th.z)); if (b > 2) { if (az() > mx) break; th /= max(mx, .05); }
  } return col; }
void main() { ivec2 q = ivec2(gl_FragCoord.xy); sm = pcg(uint(q.x) + pcg(uint(q.y) + pcg(uint(S) * 7919u + uint(T * 977.)))); px = pcg(uint(q.x) + 4096u * uint(q.y) + pcg(uint(TF))); dm = 0; gS = false; gN = false; vec2 j = az2(); vec2 u = (gl_FragCoord.xy + (j - .5) * 1.3 - .5 * R) / R.y; vec3 rd = normalize(u.x * cX + u.y * cY + cF * cZ), ro = cP; if (cA > 0.) { vec2 k = az2(); float r = sqrt(k.x) * cA, a = TAU * k.y; vec3 f = ro + rd * (cD / dot(rd, cZ)); ro += cX * r * cos(a) + cY * r * sin(a); rd = normalize(f - ro); } vec3 c = traza(ro, rd); if (any(isnan(c)) || any(isinf(c))) c = vec3(0); if (any(isnan(oA))) oA = vec4(0); if (any(isnan(oN))) oN = vec4(0); c = min(c, vec3(40)); oC = vec4(c, 4. / (4. + abs(prof))); float lu = dot(c, vec3(1. / 3.)); oN.w = lu * lu; }
`
/* limpia el grano sin borrar bordes: reparte cada pixel con los que tienen parecida luz, color y forma */
export const LIMPIA = `#version 300 es
precision highp float; uniform sampler2D c, a, n, z0; uniform float paso, inv, fuerza; uniform int ini; out vec4 o;
vec3 A(ivec2 q) { vec4 v = texelFetch(a, q, 0); return v.w > .5 ? v.rgb / v.w : vec3(1); }
vec3 N3(ivec2 q) { return texelFetch(n, q, 0).xyz / max(texelFetch(a, q, 0).w, 1.); }
vec3 L(ivec2 q) { vec4 v = texelFetch(c, q, 0); vec3 k = ini == 1 ? v.rgb * inv / max(A(q), vec3(.2)) : v.rgb; return ini == 1 ? log(1. + k * 4.) : k; }
float ruido(ivec2 q) { float m = dot(texelFetch(c, q, 0).rgb * inv, vec3(1. / 3.)), al = max(dot(A(q), vec3(1. / 3.)), .2), v = max(texelFetch(n, q, 0).w * inv - m * m, 0.) * inv, k = 4. / al / (1. + 4. * m / al); return v * k * k; }
void main() { ivec2 q = ivec2(gl_FragCoord.xy), z = textureSize(c, 0) - 1; vec3 c0 = L(q); vec4 a0 = vec4(A(q), texelFetch(z0, q, 0).w * inv); vec3 n0 = N3(q); float v0; if (ini == 1) { v0 = 0.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) v0 += ruido(clamp(q + ivec2(x, y), ivec2(0), z)) / 9.; } else v0 = texelFetch(c, q, 0).w; vec3 s = c0 * 2.; float w = 2., sv = v0 * 4., k2 = fuerza * fuerza * v0 * 3. + .0005; float K[3]; K[0] = 1.; K[1] = .667; K[2] = .167; vec3 mx = vec3(-1e9);
for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) { if (x == 0 && y == 0) continue; ivec2 r = clamp(q + ivec2(x, y) * int(paso), ivec2(0), z); vec3 d = L(r); vec4 a1 = vec4(A(r), texelFetch(z0, r, 0).w * inv); vec3 n1 = N3(r); float e = K[abs(x)] * K[abs(y)] * exp(-dot(d - c0, d - c0) / k2 - dot(a1.rgb - a0.rgb, a1.rgb - a0.rgb) * 60. - dot(n1 - n0, n1 - n0) * 10. - abs(a1.w - a0.w) * 14.); s += d * e; w += e; sv += e * e * (ini == 1 ? v0 : texelFetch(c, r, 0).w); if (abs(x) < 2 && abs(y) < 2) mx = max(mx, d); }
s /= w; if (any(isnan(s))) s = vec3(0); if (ini == 1) s = min(s, mx + .02); o = vec4(s, sv / (w * w)); }`
export const FINAL = `#version 300 es
precision highp float; uniform sampler2D c, a, g; uniform float inv, expo, grano, vin, zumo; uniform vec2 R; uniform float T; uniform vec3 tinte; out vec4 o;
vec3 A(ivec2 q) { vec4 v = texelFetch(a, q, 0); return v.w > .5 ? v.rgb / v.w : vec3(1); }
float h(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 lee(vec2 u) { ivec2 q = ivec2(clamp(u, vec2(0), vec2(.9999)) * vec2(textureSize(c, 0))); return (exp(texelFetch(c, q, 0).rgb) - 1.) / 4. * max(A(q), vec3(.2)); }
vec3 aces(vec3 x) { mat3 m = mat3(.59719, .076, .0284, .35458, .90834, .13383, .04823, .01566, .83777), k = mat3(1.60475, -.10208, -.00327, -.53108, 1.10813, -.07276, -.07367, -.00605, 1.07602); x = m * x; x = (x * (x + .0245786) - .000090537) / (x * (.983729 * x + .432951) + .238081); return clamp(k * x, 0., 1.); }
void main() { vec2 u = gl_FragCoord.xy / R, d = u - .5; vec3 x = lee(u); if (zumo > 0.) { vec3 s = vec3(0); float j = h(gl_FragCoord.xy + T); for (int i = 0; i < 24; i++) s += lee(.5 + d * (1. - zumo * (float(i) + j) / 24.)); x = s / 24.; } x += textureLod(g, u, 0.).rgb * .55; x *= expo * tinte; x *= 1. - vin * dot(d * vec2(.8, 1.1), d * vec2(.8, 1.1)) * 1.9; x = pow(aces(x), vec3(1. / 2.2)); x += (h(gl_FragCoord.xy + fract(T) * 91.7) - .5) * grano; o = vec4(x, 1); }`
export const BRILLO = `#version 300 es
precision highp float; uniform sampler2D c, a; uniform float inv; uniform vec2 dir; uniform int ini; uniform vec2 R; out vec4 o;
vec3 A(ivec2 q) { vec4 v = texelFetch(a, q, 0); return v.w > .5 ? v.rgb / v.w : vec3(1); }
void main() { vec2 u = gl_FragCoord.xy / R; vec3 s = vec3(0); float w = 0.; for (int i = -12; i <= 12; i++) { float e = exp(-float(i * i) / 60.); vec2 v = clamp(u + dir * float(i), vec2(0), vec2(.999)); vec3 x; if (ini == 1) { ivec2 q = ivec2(v * vec2(textureSize(c, 0))); x = (exp(texelFetch(c, q, 0).rgb) - 1.) / 4. * max(A(q), vec3(.2)); x = min(max(x - 1.6, 0.), vec3(6)); } else x = textureLod(c, v, 0.).rgb; s += x * e; w += e; } o = vec4(s / w * (ini == 1 ? .5 : 1.), 1); }`
