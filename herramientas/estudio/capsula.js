// La capsula de cafe por dentro: copia de estudio, plano a plano.
const sat = x => Math.min(1, Math.max(0, x)), su = (a, b, t) => { const x = sat((t - a) / (b - a)); return x * x * (3 - 2 * x) }, mix = (a, b, k) => Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * k) : a + (b - a) * k
/** Camara por puntos: [segundo, desde, hacia, lente, apertura, foco?], en curva y sin parones. */
const vuela = K => t => { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const a = K[i], b = K[Math.min(i + 1, K.length - 1)], u = b === a ? 0 : sat((t - a[0]) / (b[0] - a[0])), p = K[i - 1] ?? a, n = K[i + 2] ?? b, h = (j, c) => { const g = x => c == null ? x[j] : x[j]?.[c], q = (x, y, z) => (g(z) - g(x)) / Math.max(.001, z[0] - x[0]) * (b[0] - a[0]), m0 = p === a ? 0 : q(p, a, b), m1 = n === b ? 0 : q(a, b, n), u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * g(a) + (u3 - 2 * u2 + u) * m0 + (3 * u2 - 2 * u3) * g(b) + (u3 - u2) * m1 }, v = j => [0, 1, 2].map(c => h(j, c)); return { de: v(1), a: v(2), lente: h(3), abre: h(4), ...(a[5] != null && b[5] != null && { foco: h(5) }), giro: h(6) || 0 } }
const COCINA = `
vec3 gG;
float bolas(vec3 p, float e, float g, float n) { vec3 i = floor(p / e), f = p / e - i - .5, h = h33(i); if (h.x > n) return e * .4; float r = (.12 + h.y * .24) * g; return (length(f - (h.zxy - .5) * (.9 - 2. * r)) - r) * e; }
float ventana(vec3 p, vec3 l) { vec3 a = normalize(cross(lD, vec3(0, 1, 0))), b = cross(a, lD); vec3 d = (l - lD) * 9.; vec2 u = vec2(dot(p, a) + dot(d, a), dot(p, b) + dot(d, b)); u += vec2(.6, 1.2); vec2 c = abs(fract(u / vec2(3.1, 3.6)) - .5) * vec2(3.1, 3.6); float w = step(c.x, 1.33) * step(c.y, 1.56); return w; }
void piedra(vec3 p, inout Mat m, inout vec3 n) { vec2 u = p.xz; float v = fbm2(u * .7 + fbm2(u * 1.3) * 1.6), ve = smoothstep(.022, .0, abs(v - .5)) * smoothstep(.42, .62, fbm2(u * .9 + 9.)); m.c = mix(vec3(.72, .61, .47), vec3(.63, .51, .38), fbm2(u * 2.4)); m.c = mix(m.c, vec3(.3, .2, .13), ve * .75); m.c *= .93 + .07 * ru2(u * 60.); m.ru = .13 + .1 * ru2(u * 5.); }
void azulejo(vec3 p, inout Mat m, inout vec3 n) { vec2 u = p.xy / 1.55, i = floor(u), f = abs(fract(u) - .5); float j = smoothstep(.485, .47, max(f.x, f.y)); m.c = mix(vec3(.055, .038, .026), mix(vec3(.12, .078, .05), vec3(.17, .112, .072), h2(i)), j); m.ru = .28; }
`
const CIELO = `
float foco(vec3 d, vec3 c, vec2 t, float k) { c = normalize(c); if (dot(d, c) < 0.) return 0.; vec3 a = normalize(cross(vec3(0, 1, 0), c)), b = cross(c, a); vec2 q = vec2(dot(d, a), dot(d, b)) / dot(d, c); q = abs(q) - t; return smoothstep(k, 0., max(q.x, q.y)); }
vec3 cielo(vec3 d) { float h = d.y * .5 + .5; vec3 c = mix(vec3(.05, .034, .023), vec3(.16, .125, .095), smoothstep(.3, .95, h)); c += vec3(5.2, 4.5, 3.6) * foco(d, vec3(-1., .35, .28), vec2(.24, 1.1), .1); c += vec3(3.4, 2.9, 2.3) * foco(d, vec3(1., .25, .5), vec2(.1, 1.3), .06); c += vec3(1.5, 1.2, .9) * foco(d, vec3(.15, 1., .3), vec2(.6, .5), .3); c += vec3(.75, .5, .3) * foco(d, vec3(0., .1, -1.), vec2(1.3, .6), .5); return c; }
`
// ---------- La maquina con la capsula ----------
const MAQUINA = CIELO + COCINA + `
#define AG P[0]
#define RX P[1]
#define AGUA P[2]
#define CAFE P[3]
#define PANZA P[4]
#define PLACA P[5]
#define SUELO P[6]
#define CHORRO P[7]
#define MOJA P[8]
#define ABAJO P[9]
#define FLOTA P[10]
vec3 gobo(vec3 p, vec3 l) { return vec3(ventana(p + vec3(P[11], 0, 0), l)); }
float perfil(vec3 p) { vec2 q = vec2(length(p.xz), p.y); /* medio perfil que gira sobre su eje */
  vec2 V[8] = vec2[8](vec2(0, 0), vec2(1.13, 0), vec2(1.13, .035), vec2(.97, .05), vec2(.745, 1.4), vec2(.3, 1.66), vec2(.27, 1.69), vec2(0, 1.69)); float d = dot(q - V[0], q - V[0]), s = 1.; for (int i = 0, j = 7; i < 8; j = i, i++) { vec2 e = V[j] - V[i], w = q - V[i], b = w - e * clamp(dot(w, e) / dot(e, e), 0., 1.); d = min(d, dot(b, b)); bvec3 c = bvec3(q.y >= V[i].y, q.y < V[j].y, e.x * w.y > e.y * w.x); if (all(c) || all(not(c))) s = -s; } return s * sqrt(d) - .012; }
float dentroR(float y) { return y < 1.4 ? mix(.95, .725, clamp((y - .05) / 1.35, 0., 1.)) : mix(.725, .28, clamp((y - 1.4) / .26, 0., 1.)); }
float hoja(vec3 p) { /* las cuchillas: chapa con punta y ventana */ float a = atan(p.z, p.x), k = TAU / 4.; a = mod(a + k * .5 + .16, k) - k * .5; float r = length(p.xz); vec3 q = vec3(r * sin(a), p.y, r * cos(a) - .33); vec2 u = vec2(abs(q.x), q.y); float w = .125, d2 = max(u.x - w, max(-(u.y) + (u.x) * .95, u.y - .5)); vec2 v = u - vec2(0, .29); float ho = max(abs(v.x) - .066, max(-(v.y + .12) + v.x * .8, v.y - .11)); d2 = max(d2, -ho); return max(d2 * .72, abs(q.z) - .016); }
float cabezal(vec3 p) { float d = cilr(p - vec3(0, .53, 0), .43, .045, .015); d = min(d, cilr(p - vec3(0, .62, 0), .33, .05, .01)); d = min(d, cil(p - vec3(0, .75, 0), .2, .1)); if (p.y < .6) d = min(d, hoja(p)); return d; }
float tapa(vec3 p) { float r = length(p.xz), y = p.y + .012 + PANZA * smoothstep(1.02, .35, r); return max(abs(y) - .008, r - 1.02) * .8; }
float trozo1(vec3 p, float e, float se) { vec3 i = floor(p / e), f = p / e - i; float d = 1.; for (int z = 0; z < 2; z++) for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) { vec3 o = vec3(x, y, z) + step(.5, f) - 1., c = i + o + se, h = h33(c); vec3 q = f - o - .5 - (h.zxy - .5) * .62; q.xy *= gira(h.x * 6.3); q.yz *= gira(h.y * 6.3); vec3 b = vec3(.40, .30, .22) * (.55 + h.z * .7); vec3 u = abs(q) - b; float k = max(u.x, max(u.y, u.z)); k = max(k, dot(abs(q), vec3(.577)) - (b.x + b.y + b.z) * .4); k = max(k, dot(q, normalize(h - .5)) - .2); if (k < d) { d = k; gG = h; } } return d * e * .72; }
float trozo(vec3 p, float e, float g) { const mat3 G = mat3(.36, .48, -.8, -.8, .6, 0, .48, .64, .6); float a = trozo1(G * p, e, 0.); vec3 k = gG; float b = trozo1(p.zxy * mat3(.6, 0, .8, 0, 1, 0, -.8, 0, .6), e * .56, 7.); if (a < b) { gG = k; return a; } return b; }
float cubos(vec3 p) { /* la placa: troncos de piramide en rejilla */ vec2 k = p.xz / .3; vec2 i = clamp(round(k), -3., 3.); if (length(i) > 3.3) i *= .7; i = round(i); vec2 q = abs(p.xz - i * .3); float h = clamp(p.y, 0., .14), w = mix(.13, .088, h / .14); vec2 u = q - w + .018; float d = length(max(u, 0.)) + min(max(u.x, u.y), 0.) - .018; d = max(d * .92, p.y - .14); return d; }
float map(vec3 p) { float d = 1e5; gM = 0; float r = length(p.xz); vec3 q = p;
  une(d, p.y - SUELO, 1); if (p.z < -3.) une(d, p.z + 9., 2);
  /* arriba: rosca, bloque y cabezal */ float bl = cil(p - vec3(0, 2.95 + AG, 0), 2., .9); if (bl < .3) { float t = cilr(p - vec3(0, 2.86 + AG, 0), 1.72, .24, .05); une(d, t, 3); float s = cil(p - vec3(0, 3.6 + AG, 0), 1.02 + .035 * abs(fract(p.y * 5.5) * 2. - 1.), .52); une(d, s * .8, 3); } else une(d, bl, 3);
  float ca = cil(p - vec3(0, 2. + AG, 0), .5, .55); if (ca < .12) une(d, cabezal(p - vec3(0, 1.52 + AG, 0)), 4); else une(d, ca, 4);
  if (ABAJO < .5) { /* abajo: aro, embudo y cano */ une(d, anillo(p - vec3(0, -.16, 0), 1.36, .3, .115, .05), 5); une(d, anillo(p - vec3(0, -.36, 0), 1.3, .28, .09, .03), 3); float y = p.y + .4, rr = y < 0. ? mix(1.55, .34, clamp(-y / .95, 0., 1.)) : 1.5; une(d, max((r - rr) * .6, y), 3); une(d, cil(p - vec3(0, -2.6, 0), .34, 1.4), 3);
    if (!gS) { float gl = vid(max(abs(r - 1.42) - .05, abs(p.y - 1.3) - 1.32)); une(d, gl, 6); } }
  else if (ABAJO > 1.5) { vec3 k = p - vec3(0, PLACA, 0); une(d, min(cubos(k), cilr(k + vec3(0, .06, 0), 1.24, .055, .02)), 7); une(d, cilr(k + vec3(0, .27, 0), 1.45, .14, .05), 3); une(d, cilr(k + vec3(0, .42, 0), 1.36, .05, .02), 5); float y = k.y + .45; une(d, max((r - mix(1.36, .1, clamp(-y / 1.5, 0., 1.))) * .7, y), 3); }
  /* la capsula */ q.y -= FLOTA; float c = perfil(q); if (c < .14) { if (q.y > RX || gS) une(d, c < .02 && q.y > RX + .02 ? (gS ? 1e5 : abs(c)) : max(vid(c), RX - q.y), 9); if (q.y <= RX + .03) { une(d, max(c, q.y - RX), 8); } float ti = tapa(q - vec3(0, -.0, 0)); une(d, ti, 10); une(d, anillo(q - vec3(0, .012, 0), 1.09, .055, .026, .02), 11); } else une(d, c, 8);
  if (RX < 1.6 && c < .02) { float R1 = dentroR(q.y) - .035, dn = max(r - R1, max(-q.y - PANZA * smoothstep(1.02, .35, r) + .03, max(RX - q.y, 0.) )); float to = q.y - CAFE - .035 * (ru2(p.xz * 7.) - .5); float g = max(dn, to); if (g < .03) { float e = P[12]; float k = trozo(q + vec3(0, P[13], 0), e, 1.); une(d, max(k, g), 12); } else une(d, g, 12);
    if (AGUA > 0. && !gS) { float s = q.y - AGUA - .014 * sin(p.x * 9. + T * 6.) * sin(p.z * 8. - T * 5.) - .03 * CHORRO * sin(r * 22. - T * 16.) * exp(-r * 4.); une(d, abs(max(r - R1 - .012, s)) , 13); float zo = max(max(r - R1 + .03, q.y - AGUA), CAFE - .05 - q.y); if (zo < .05 && P[14] > 0.) une(d, max(bolas(q + vec3(0, -T * .5, 0), .085, 1., P[14]), zo), 14); float es = abs(q.y - AGUA) - .03; if (es < .05 && P[15] > 0.) une(d, max(bolas(q + vec3(T * .05, 0, 0), .07, 1.45, P[15]), max(r - R1 + .02, es)), 14); }
    if (CHORRO > 0.) for (int i = 0; i < 4; i++) { float a = float(i) * TAU / 4. - .35 + PI * .5; vec3 b = vec3(cos(a) * .3, 0, sin(a) * .3); float w = .028 + .018 * ru2(vec2(p.y * 9. + T * 22., float(i))); une(d, vid(cap(p, b + vec3(0, 1.62 + AG, 0), b * .82 + vec3(0, max(AGUA, CAFE), 0), w)) * .7, 13); } }
  return d; }
void mat(int id, vec3 p, inout vec3 n, inout Mat m) { float a = atan(p.z, p.x), r = length(p.xz);
  if (id == 1) piedra(p, m, n); else if (id == 2) azulejo(p, m, n);
  else if (id == 3) { m.c = vec3(.012, .0115, .012); m.ru = .26 + .08 * ru2(vec2(p.y * 160., a * 2.)); }
  else if (id == 4) { m.c = vec3(.78, .76, .73); m.me = 1.; m.ru = .15 + .1 * ru2(vec2(p.y * 140., a * 3.)); }
  else if (id == 5) { m.c = vec3(.68, .66, .64); m.me = 1.; m.ru = .22 + .1 * ru2(vec2(p.y * 120., a * 3.)); }
  else if (id == 6) { m.tr = 1.; m.ior = 1.24; m.c = vec3(.985, .99, .985); m.ru = 0.; }
  else if (id == 7) { m.c = vec3(.27, .265, .26); m.me = 1.; m.ru = .3 + .12 * ru3(p * 34.); n = normalize(n + (h33(floor(p * 210.)) - .5) * .05); }
  else if (id == 8) { vec3 t = vec3(-sin(a), 0, cos(a)); float s = ru2(vec2(a * 34., p.y * .7)) - .5 + .6 * (ru2(vec2(a * 95., p.y * 1.4 + 4.)) - .5); if (p.y - FLOTA < 1.39) n = normalize(n + t * (s * .3 + .14 * (ru2(vec2(a * 210., p.y * 2.)) - .5))); else n = normalize(n + t * s * .04); m.c = vec3(.2, .045, .66); m.me = 1.; m.ru = .2; float rx = p.y - FLOTA - RX; m.em = vec3(1.5, .75, 3.4) * exp(-rx * rx * 160.) * step(RX, 1.6) * P[16]; if (P[17] > 0.) { vec3 c = p - vec3(0, 1.6, 0); m.c *= 1.; } }
  else if (id == 9) { m.tr = 1.; m.fino = .012; m.c = vec3(.8, .62, .93); float s = ru2(vec2(a * 34., p.y * .7)) - .5; n = normalize(n + vec3(-sin(a), 0, cos(a)) * s * .07); m.ru = .0; float rx = p.y - FLOTA - RX; m.em = vec3(1.5, .75, 3.4) * exp(-rx * rx * 90.) * P[16]; }
  else if (id == 10) { m.c = vec3(.87, .86, .84); m.me = 1.; float w = sin(r * 62.) * .5 + ru2(p.xz * 5.) * .8; n = normalize(n + vec3(p.x, 0, p.z) / max(r, .02) * cos(r * 62.) * .1 + (vec3(ru2(p.xz * 6.), 0, ru2(p.xz * 6. + 9.)) - .5) * .16 * vec3(1, 0, 1)); m.ru = .34; m.em = vec3(.2, .18, .16) * step(1.5, P[19]) * (.6 + .5 * ru2(p.xz * 2.)); }
  else if (id == 11) { m.c = vec3(.86, .85, .83); m.me = 1.; m.ru = .13; }
  else if (id == 12) { map(p); vec3 h = gG; float moj = smoothstep(.06, -.06, MOJA - p.y + (h.x - .5) * .08); m.c = mix(vec3(.075, .028, .013), vec3(.2, .088, .04), h.x * h.x + .15 * h.z); if (h.y > .945) m.c = vec3(.62, .4, .19); else if (h.y > .88) m.c = vec3(.32, .13, .05); m.c *= .7 + .6 * ru3(p * 90.); m.c = mix(m.c * 1.2, m.c * vec3(.7, .5, .42), moj); m.ru = mix(.55, .2, moj); }
  else if (id == 13) { m.tr = 1.; m.ior = abs(n.y) > .6 || CHORRO > 0. && r < .4 ? 1.33 : 1.02; m.ab = mix(vec3(.12, .1, .08), vec3(.65, 1.5, 2.8), P[18]); }
  else if (id == 14) { m.tr = 1.; m.ior = 1.32; m.c = vec3(1); m.fino = .0; }
}
`
const SOL = { dir: [.62, .62, .5], color: [7., 5.4, 3.7], ang: .035 }
const base = (o = {}) => { const d = Array(20).fill(0); d[1] = 9; d[6] = -4; d[9] = 0; d[12] = .066; Object.assign(d, o); return d }
const LAMP = { dir: [-.55, .75, -.3], color: [4.4, 3.8, 3], ang: .1 }

// ---------- La placa, sola ----------
const OSCURO = CIELO.replace('vec3 cielo(vec3 d)', 'vec3 cieloC(vec3 d)') + `vec3 cielo(vec3 d) { float h = d.y * .5 + .5; vec3 c = mix(vec3(.05, .033, .022), vec3(.24, .15, .09), smoothstep(.25, .75, h)); c += vec3(5.5, 5., 4.4) * foco(d, vec3(-.5, 1., -.25), vec2(.5, .35), .25); c += vec3(2.2, 1.9, 1.6) * foco(d, vec3(1., .5, .2), vec2(.12, 1.), .1); c += vec3(1.6, 1.4, 1.1) * foco(d, vec3(-1., .2, .3), vec2(.1, 1.), .1); return c; }`
const CUBO = `
float cubos(vec3 p) { vec2 i = clamp(round(p.xz / .3), -3., 3.); if (length(i) > 3.4) i = round(i * .7); vec2 q = abs(p.xz - i * .3); float h = clamp(p.y, 0., .14), w = mix(.13, .088, h / .14); vec2 u = q - w + .016; float d = length(max(u, 0.)) + min(max(u.x, u.y), 0.) - .016; return max(d * .9, p.y - .14); }
`
const PLACA = OSCURO + COCINA + CUBO + `
float map(vec3 p) { float d = 1e5; gM = 0; float r = length(p.xz); une(d, cubos(p), 1); une(d, cilr(p + vec3(0, .07, 0), 1.22, .07, .02), 2); if (!gS) une(d, vid(max(abs(r - 1.42) - .035, abs(p.y + .22) - .44)), 3); une(d, anillo(p + vec3(0, .5, 0), 1.3, .14, .03, .02), 2); return d; }
void mat(int id, vec3 p, inout vec3 n, inout Mat m) { if (id == 3) { m.tr = 1.; m.ior = 1.48; m.c = vec3(.97, .965, .95); return; } m.c = id == 1 ? vec3(.42, .41, .4) : vec3(.05, .045, .04); m.me = id == 1 ? 1. : 0.; m.ru = .26 + .14 * ru3(p * 40.); n = normalize(n + (h33(floor(p * 260.)) - .5) * .05); }
`
// ---------- Debajo del aluminio: se estira, se marca y revienta ----------
const DEBAJO = COCINA + `
#define APR P[0]
#define ROTO P[1]
#define JET P[2]
vec3 cielo(vec3 d) { vec3 c = mix(vec3(.05, .043, .036), vec3(.1, .1, .11), d.y * .5 + .5); c += vec3(2.2, 2., 1.75) * smoothstep(.75, 1., dot(d, normalize(vec3(.1, .05, -1.)))) * P[7]; c += vec3(2.6, 2.5, 2.4) * smoothstep(.72, .95, dot(d, normalize(vec3(.8, .45, .5)))); c += vec3(1.3, 1.2, 1.05) * smoothstep(.75, .97, dot(d, normalize(vec3(-.8, .3, .4)))); c += vec3(.8, .75, .7) * smoothstep(.6, 1., dot(d, normalize(vec3(.1, -.7, .7)))); return c; }
float cub(vec3 p) { vec2 i = clamp(round(p.xz), -3., 3.); vec2 q = abs(p.xz - i); float h = clamp(p.y, 0., .62), w = mix(.37, .235, h / .62); vec2 u = q - w + .06; float d = length(max(u, 0.)) + min(max(u.x, u.y), 0.) - .06; vec2 e = vec2(d, p.y - .62 + .05); return (min(max(e.x, e.y), 0.) + length(max(e, 0.)) - .05) * .9; }
float gotas(vec3 p, float d, float e) { if (d > .06) return d; vec3 i = floor(p / e), f = p / e - i - .5, h = h33(i); if (h.x > .34) return d; float r = .1 + h.y * .24; vec3 c = (h.yzx - .5) * .4; c.y *= 1.2; f.y *= .85; float g = (length(f - c) - r) * e; return sun(d, max(g, d - .013), .01); }
float alt(vec2 q) { vec2 f = abs(q - round(q)); float b = max(f.x, f.y), s = smoothstep(.24, .5, b); float libre = .66 + .17 * (1. - APR), hun = mix(.0, .34, APR); return libre - hun * s + .012 * sin(q.x * 7.) * sin(q.y * 5.) * (1. - APR); }
float roto(vec3 p) { vec2 q = p.xz - vec2(.5 * sign(p.x + 1e-4) * P[4] + P[5], P[6]); float a = atan(q.y, q.x); return length(q * vec2(1.6, .8)) - ROTO * (.2 + .07 * sin(a * 5. + 1.) + .05 * sin(a * 11.) + .03 * sin(a * 23.)); }
float map(vec3 p) { float d = 1e5; gM = 0; if (!gS) une(d, p.y + .02 * ru2(p.xz * 3.), 3); float c = cub(p); c = gotas(p, c, .085); c = gotas(p + 3.3, c, .05); une(d, c, 1);
  if (p.y > .2) { float a = alt(p.xz); vec2 t = p.xz * 21.; float x = (sin(t.x) * sin(t.y)) * .006; float f = p.y - a - x; float ho = ROTO > 0. ? roto(p) : 1.; float lab = ROTO > 0. ? smoothstep(.12, 0., ho) * .16 * (1. + .5 * sin(atan(p.z - P[6], p.x) * 7.)) : 0.; f += lab * ROTO; une(d, max(abs(f) - .004, -ho) * .62, 2); if (ROTO > 0.) une(d, max(abs(f) - .0075, abs(ho - .012) - .012) * .6, 5); }
  if (JET > 0.) { vec3 q = p; q.x -= .5; float s = q.x > 0. ? 1. : -1.; float k = (.5 - abs(q.x)) ; float y0 = .62 - 1.5 * k * k * 1.2 - k * .3; float vol = max(max(abs(q.y - y0) - .1 - .1 * k, abs(q.z - P[6]) - .35 - .3 * k), k - .52); if (vol < .08) { vec3 g = q + vec3(-s * T * 2.4, T * 1.4 * k, T * .1); float b = min(bolas(g, .06, 1.5, JET), bolas(g.zxy + 4.1, .034, 1.5, JET)); une(d, max(b, vol) * .8, 4); } float ch = max(max(abs(q.x) - .1, abs(q.z - P[6]) - .5), abs(q.y - .15) - .3); if (ch < .08) une(d, max(bolas(q + vec3(0, T * 1.9, 0), .05, 1.5, JET), ch), 4); }
  return d; }
void mat(int id, vec3 p, inout vec3 n, inout Mat m) { if (id == 1) { m.c = vec3(.2, .19, .18); m.me = 1.; m.ru = .3 + .1 * ru3(p * 30.); n = normalize(n + (h33(floor(p * 160.)) - .5) * .04); if (cub(p) < -.0 || cub(p) > .0035) { m.ru = .04; m.c = vec3(.5, .47, .43); } } else if (id == 2) { m.c = vec3(.84, .83, .81); m.me = 1.; m.ru = .3; vec2 t = p.xz * 46.; n = normalize(n + vec3(cos(t.x) * smoothstep(-.6, .6, sin(t.y)), 0, cos(t.y) * smoothstep(-.6, .6, sin(t.x))) * .3); } else if (id == 3) { m.c = vec3(.16, .15, .14); m.me = 1.; m.ru = .3; } else if (id == 5) { m.c = vec3(.45, .17, .05); m.ru = .2; } if (id == 4) { m.tr = 1.; m.ior = 1.33; m.ab = vec3(1.5, 5., 10.); } else m.em = m.c * (cielo(reflect(gRD, n)) * P[8] + P[9] * vec3(1., .96, .9) * pow(max(0., 1. - abs(dot(gRD, n))), 2.)); }
`

// ---------- La crema, de cerca ----------
const CALIDO = `vec3 cielo(vec3 d) { float h = d.y * .5 + .5; vec3 c = mix(vec3(.05, .022, .01), vec3(.12, .085, .06), h); c += vec3(6., 5.2, 4.2) * smoothstep(.86, .97, dot(d, normalize(vec3(-.55, .75, -.3)))); c += vec3(2.4, 2., 1.5) * smoothstep(.8, .96, dot(d, normalize(vec3(.8, .5, .2)))); return c; }
`
const CREMA = CALIDO + COCINA + `
float cup(vec2 q, float e, float n, float se) { vec2 i = floor(q / e); float d = 0.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 c = i + vec2(x, y); vec3 h = h33(vec3(c, se)); if (h.x > n) continue; float r = (.16 + .34 * h.y * h.y) * e; vec2 v = q - (c + .5 + (h.yz - .5) * .6) * e; float k = r * r - dot(v, v); if (k > 0.) d = max(d, sqrt(k) * .75); } return d; }
float map(vec3 p) { float d = 1e5; gM = 0; float b = p.y + .05 * fbm2(p.xz * 1.6); if (b < .2) { float o = 0.; o = max(o, cup(p.xz, .055, .8, 1.)); o = max(o, cup(p.xz + 3.1, .13, .42, 2.)); o = max(o, cup(p.xz * mat2(.8, .6, -.6, .8), .025, .7, 3.)); float R0 = length(p.xz - P[1] * vec2(-.28, .1)); o *= smoothstep(.36, .46, R0 + (1. - P[1])); une(d, (b - o) * .62, 1); } else une(d, b - .08, 1);
  if (P[1] > 0.) { vec3 q = p - vec3(-.28, .1, .1); q.y *= 1.08; une(d, vid(length(q) - .36), 2); if (length(q) < .4) une(d, max(bolas(p + vec3(0, -T * .05, 0), .075, .55, .7), length(q) - .3), 4); vec3 g = p - vec3(.3, .08, .28); float k = length(g) - .17 + .07 * (ru3(p * 14.) - .5) + .03 * (ru3(p * 45.) - .5); une(d, k * .7, 3); }
  if (P[2] > 0.) { float r = length(p.xz - vec2(.5, -.9)); une(d, max((r - .07 - .012 * sin(p.y * 6. + T * 20.) - .12 * exp(-p.y * 9.)) * .7, -p.y), 5); une(d, max(anillo(p - vec3(0, .1, 0), 4.05, .05, .7, .03), -9.), 6); }
  return d; }
void mat(int id, vec3 p, inout vec3 n, inout Mat m) { if (id == 1) { float f = fbm2(p.xz * 2.2 + fbm2(p.xz * 5.)); m.c = mix(vec3(.5, .17, .035), vec3(.83, .43, .13), smoothstep(.3, .7, f)); m.c = mix(m.c, vec3(.27, .075, .018), smoothstep(.62, .9, ru2(p.xz * 31.)) * .7); m.ru = .16; m.sss = .35; m.em = m.c * .06; } else if (id == 2) { m.tr = 1.; m.fino = .01; m.c = vec3(1., .93, .82); } else if (id == 4) { m.c = vec3(1., .75, .4); m.me = 1.; m.ru = .1; m.em = vec3(.5, .33, .12); } else if (id == 3) { m.c = vec3(.028, .016, .012); m.ru = .45; } else if (id == 6) { m.tr = 1.; m.ior = 1.4; } else { m.c = vec3(.35, .14, .04); m.ru = .06; } }
`
// ---------- Granos por dentro: celdas que brillan ----------
const CELDAS = CALIDO + COCINA + `
vec4 voro(vec2 p) { vec2 i = floor(p), f = p - i; float a = 9., b = 9.; vec2 c = i; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y), o = h33(vec3(i + g, 3.)).xy; vec2 v = g + o * .85 - f; float d = dot(v, v); if (d < a) { b = a; a = d; c = i + g; } else if (d < b) b = d; } return vec4(sqrt(a), sqrt(b), c); }
float map(vec3 p) { gM = 1; if (p.z > .3) return p.z - .2; vec2 q = p.xy * 4.6 + fbm2(p.xy * 3.) * .5; vec4 v = voro(q); float e = v.y - v.x, h = h2(v.zw); float d = p.z - .14 * smoothstep(0., .3, e) * (.5 + h) + .02 * ru3(p * 30.); return d * .45; }
void mat(int id, vec3 p, inout vec3 n, inout Mat m) { vec2 q = p.xy * 4.6 + fbm2(p.xy * 3.) * .5; vec4 v = voro(q); float e = v.y - v.x, h = h2(v.zw); m.c = mix(vec3(.24, .08, .02), vec3(.75, .4, .13), h); m.ru = .2; float bo = smoothstep(.14, .02, abs(e - .1)); m.em = (vec3(1., .5, .14) * (.08 + .9 * h * h * smoothstep(.05, .7, e)) + vec3(1., .6, .22) * bo * .55) * (.35 + .8 * smoothstep(1.9, .2, length(p.xy - vec2(-.1, -.2)))) * P[0]; m.em += vec3(3., 2., .9) * step(.988, h2(floor(p.xy * 60.))) * step(.4, ru2(p.xy * 3. + T)); }
`
// ---------- Granos de cafe: verdes y tostados ----------
const TUESTE = `vec3 cielo(vec3 d) { float h = d.y * .5 + .5; vec3 a = mix(vec3(.05, .024, .013), vec3(.32, .15, .08), smoothstep(.2, .8, h + d.x * .3)); a += vec3(5., 4.2, 3.2) * smoothstep(.86, .97, dot(d, normalize(vec3(-.6, .7, .5)))); a += vec3(3., 1.5, .7) * smoothstep(.86, .97, dot(d, normalize(vec3(.9, .1, -.2)))); return a; }
` + COCINA + `
float grano(vec3 p) { vec3 r = vec3(.56, .74, .4); float k0 = length(p / r), k1 = length(p / (r * r)); float d = k0 * (k0 - 1.) / k1; d = sre(d, p.z - .32, .07); float cu = p.x - .07 * sin(p.y * 4.6) - .02 * sin(p.y * 11.); float ra = length(vec2(cu * 1.3, (p.z - .36) * .8)) - .022; d = sre(d, ra, .07); return d * .7; }
float map(vec3 p) { float d = 1e5; gM = 0; for (int i = 0; i < 13; i++) { vec3 h = h33(vec3(i, 3, 7)), c; float g = 1.; if (i == 0) c = vec3(0, .05, 0); else { float a = float(i) * 2.4; c = vec3(cos(a) * (1.05 + h.x * .7), sin(a) * (1.5 + h.y * 1.2), -1.7 * h.z - .25 + (i > 10 ? 1.4 : 0.)); g = .8 + .25 * h.x; } c.y += .06 * sin(T * 1.6 + float(i) * 2.) ; vec3 q = p - c; float e = length(q) - .78 * g; if (e > .25) { une(d, e, 1); continue; } q /= g; float t = T * .35 + float(i); q.xy *= gira(i == 0 ? -.42 + (T - P[1]) * .12 : h.x * 6.); q.yz *= gira(i == 0 ? .55 + (T - P[1]) * .12 : (h.y - .5) * 1.6 + t * .2); q.xz *= gira(i == 0 ? -.12 : (h.z - .5) * 1.8); float k = grano(q) * g; if (k < d) { d = k; gM = 1; gG = q; } } return d; }
void mat(int id, vec3 p, inout vec3 n, inout Mat m) { map(p); vec3 q = gG; float cu = abs(q.x - .07 * sin(q.y * 4.6) - .02 * sin(q.y * 11.)); float ra = smoothstep(.055, .02, cu) * smoothstep(.36, .2, q.z) * step(0., q.z); vec3 ve = mix(vec3(.5, .42, .22), vec3(.68, .58, .34), fbm(q * 5.)), to = mix(vec3(.05, .016, .007), vec3(.15, .05, .02), fbm(q * 6.)); m.c = mix(ve, to, P[0]); m.c = mix(m.c, mix(vec3(.3, .22, .1), vec3(.72, .45, .2), P[0]), ra); m.ru = mix(.5, .23, P[0]); n = normalize(n + (vec3(ru3(q * vec3(40, 9, 40)), ru3(q * 30.), ru3(q * 24. + 4.)) - .5) * .22); m.sss = .1; }
`
// ---------- Dentro del agua: cueva, boca rota y burbujas ----------
const CUEVA = `vec3 cielo(vec3 d) { vec3 c = vec3(.09, .035, .01); c += vec3(3.4, 1.7, .5) * smoothstep(.2, 1., dot(d, normalize(vec3(-.1, .35, -1.)))); return c; }
` + COCINA + `
float map(vec3 p) { float d = 1e5; gM = 0; float a = atan(p.y - .1, p.x), r = length(p.xy - vec2(0, .1)); float w = 1.05 + .3 * p.z + .32 * (fbm(vec3(p.xy * 1.4, p.z * 1.2)) - .5) * 2.; float k = (w - r * (1. + .22 * sin(a * 3. + p.z))); k += .06 * (ru3(p * 6.) - .5) + .035 * (ru3(p * 17.) - .5); k = max(k, -4. - p.z); une(d, k * .5, 1);
  float su = p.y + .5 - .14 * fbm2(p.xz * 3.); vec3 g = p; float po = su * .7; if (po < .1 && p.z > -1.2) po = max(po, -(length(fract(p.xz * 7.) - .5) - .2) * .1 - .02); une(d, max(po, -1.2 - p.z), 1);
  vec2 t = p.xy * 13.; float ma = (p.z + 2.6 + .8 * (p.y - .3)) * .7 - .035 * sin(t.x) * sin(t.y); une(d, ma * .8, 2); float bo = bolas(p + vec3(sin(p.y * 2. + T) * .1, -T * .3, T * .25), .24, .16, .8); une(d, max(bo, -p.z - 2.3), 3); return d; }
void mat(int id, vec3 p, inout vec3 n, inout Mat m) { if (id == 1) { m.c = mix(vec3(.11, .032, .009), vec3(.36, .125, .035), fbm(p * 5.)); m.ru = .5; m.sss = .3; } else if (id == 2) { m.c = vec3(.75, .6, .4); m.me = 1.; m.ru = .35; m.em = vec3(1., .5, .13) * (.1 + .5 * smoothstep(-.6, 1.1, p.y)); } else { m.c = vec3(1., .7, .3); m.em = vec3(3.2, 2., .8); } }
`
const BOCA = `vec3 cielo(vec3 d) { vec3 c = mix(vec3(.045, .025, .014), vec3(.12, .09, .07), d.y * .5 + .5); c += vec3(3., 2.7, 2.4) * smoothstep(.75, .95, dot(d, normalize(vec3(-.7, .5, .7)))); c += vec3(2.4, 2.1, 1.8) * smoothstep(.8, .95, dot(d, normalize(vec3(.8, .2, .7)))); return c; }
` + COCINA + `
float map(vec3 p) { float d = 1e5; gM = 0; float a = atan(p.y, p.x), r = length(p.xy); float bo = .78 + .1 * sin(a * 3. + .5) + .09 * sin(a * 7. + 2.) + .05 * sin(a * 13.) ; float ho = r - bo * P[0]; float z = .5 * exp(-max(ho, 0.) * 5.) * (.6 + .5 * sin(a * 5.)) + .08 * fbm2(p.xy * 4.); une(d, max(abs(p.z - z) - .008, -ho) * .5, 1); vec3 q = p - vec3(0, -.12, -1.1); q.xy *= gira(.785); une(d, caja(q, vec3(.42, .42, .12), .06), 2); une(d, p.z + 1.6, 3); float t = fract(T * .9); float e = bolas(p - vec3(p.xy * .0, T * 3.), .16, .12, .85); une(d, max(e, r - bo * P[0]), 4); return d; }
void mat(int id, vec3 p, inout vec3 n, inout Mat m) { if (id == 1) { m.c = vec3(.8, .78, .75); m.me = 1.; m.ru = .22; n = normalize(n + (vec3(fbm(p * 9.), fbm(p * 9. + 5.), .5) - .5) * .5); m.em = vec3(.5, .26, .07) * exp(-(length(p.xy) - .7) * 5.); } else if (id == 2) { m.c = vec3(.5, .33, .14); m.me = 1.; m.ru = .3; float e = max(abs(q2(p).x), abs(q2(p).y)); m.em = vec3(1.4, .75, .24) * smoothstep(.36, .42, e) + vec3(.35, .18, .05); } else if (id == 3) { m.c = vec3(.4, .2, .06); m.em = vec3(.8, .4, .1) * (.3 + fbm2(p.xy * 5.)) * exp(-dot(p.xy, p.xy) * .7); } else { m.c = vec3(1, .7, .3); m.em = vec3(5., 3.2, 1.3); } }
`.replace('float map(vec3 p) { float d = 1e5; gM = 0; float a = atan(p.y, p.x)', 'vec2 q2(vec3 p) { return (p - vec3(0, -.12, -1.1)).xy * gira(.785); }\nfloat map(vec3 p) { float d = 1e5; gM = 0; float a = atan(p.y, p.x)')
const BURBUJAS = `vec3 cielo(vec3 d) { vec3 c = mix(vec3(.16, .055, .008), vec3(.75, .33, .055), d.y * .5 + .5); c += vec3(7., 5.4, 3.2) * smoothstep(.9, .97, dot(d, normalize(vec3(-.5, .7, .6)))); c += vec3(3.4, 1.8, .5) * smoothstep(.6, .95, dot(d, normalize(vec3(.3, -.2, -1.)))); return c; }
` + COCINA + `
float map(vec3 p) { float d = 1e5; gM = 0; vec3 q = p + vec3(0, -T * 1.1, 0); float a = bolas(q, .42, 1.25, P[0]), b = bolas(q.zxy + vec3(2.2, 0, 1.1), .24, 1.25, P[0]), c = bolas(q.yzx * 1. + 5.3, .11, 1.1, P[0]); une(d, vid(min(a, min(b, c))) * .85, 1); une(d, p.z + 3., 2); return d; }
void mat(int id, vec3 p, inout vec3 n, inout Mat m) { if (id == 1) { m.tr = 1.; m.fino = .004; m.c = vec3(1., .82, .5); } else { m.c = vec3(.5, .22, .05); m.em = vec3(.95, .42, .07) * (.3 + .9 * fbm2(p.xy * 1.6 + T * .3)); } }
`
// ---------- La cocina: vaso, botella, capsula usada y tapa ----------
const PERFIL = MAQUINA.slice(MAQUINA.indexOf('float perfil('), MAQUINA.indexOf('float dentroR('))
const HOJA = MAQUINA.slice(MAQUINA.indexOf('float hoja('), MAQUINA.indexOf('float tapa('))
const MESA = CIELO + COCINA + PERFIL + HOJA + `
#define VASO P[0]
#define BOTE P[1]
#define USADA P[2]
#define TAPA P[3]
#define MAQ P[4]
#define CHO P[5]
vec3 gobo(vec3 p, vec3 l) { return vec3(ventana(p + vec3(P[11], 0, P[12]), l)); }
vec3 dUsa(vec3 p) { p -= vec3(P[6], P[7], P[8]); p.xy *= gira(P[10]); p.yz *= gira(P[9]); return p; } /* eje de la capsula hacia +y local */
float ondas(vec2 u, out float ag) { vec2 g = u / .285, i = floor(g + .5), f = abs(g - i); float r = length(u), v = smoothstep(.5, .3, max(f.x, f.y)); float en = smoothstep(.86, .7, r + .05 * ru2(u * 9.)); float h = h2(i + 3.); ag = max(f.x, f.y) - .25 - .16 * (ru2(u * 13.) - .5) + (h > .72 ? .5 : 0.) + (1. - en); return (-.085 * v + .045 * (1. - v) + .02 * (fbm2(u * 11.) - .5)) * en; }
float botR(float y) { float b = .56; b = mix(b, .5, smoothstep(.25, 0., y)); b = mix(b, .2, smoothstep(1.5, 2.25, y)); b += .035 * smoothstep(.06, .0, abs(y - 2.72)); return b; }
float map(vec3 p) { float d = 1e5; gM = 0; une(d, p.y, 1); if (p.z < -4.) une(d, p.z + 8., 2);
  if (MAQ > .5) { vec3 q = p - vec3(P[13], 0, -2.9); float bb = caja(q - vec3(0, 2.6, 0), vec3(1.75, 2.8, 1.35), .1); if (bb < .3) { une(d, caja(q - vec3(0, 2.6, -.8), vec3(1.5, 2.7, .3), .1), 3); une(d, caja(q - vec3(0, .32, 0), vec3(1.6, .32, 1.1), .1), 3); une(d, cil(vec3(abs(q.x) - 1.28, q.y - 2.4, q.z), .075, 2.6), 5); une(d, cilr(q - vec3(0, 3.35, .1), .9, .22, .04), 3); une(d, cil(q - vec3(0, 4.4, .1), .52 + .03 * abs(fract(p.y * 6.) * 2. - 1.), .9) * .8, 3); vec3 k = q - vec3(0, 2.35, .1); if (length(k) < 1.3) une(d, cabezal(k), 4); une(d, anillo(q - vec3(0, .95, .1), .95, .1, .05, .02), 5); if (!gS) une(d, vid(max(abs(length(q.xz - vec2(0, .1)) - .98) - .03, abs(q.y - 2.1) - 1.1)), 6); } else une(d, bb, 3); }
  if (VASO > .5) { vec3 q = p - vec3(P[14], 0, P[15]); float r = length(q.xz), k = (q.y) / 1.75, R1 = mix(.68, .84, k); float bb = cil(q - vec3(0, .9, 0), .95, .95); if (bb < .1) { float af = max(r - R1, abs(q.y - .89) - .87), de = max(r - R1 + .055, .2 - q.y); float vi = max(af, -de) * .95; une(d, vid(vi), 6); float li = max(max(r - R1 + .06, .206 - q.y), q.y - 1.28) * .95; if (li < .01) une(d, li, 7); else une(d, li, 7); } else une(d, bb, 6); if (CHO > .5) { float c = length(q.xz - vec2(.03, 0)) - .042 - .008 * sin(p.y * 7. + T * 25.); une(d, max(c * .8, 1.27 - q.y), 8); } }
  if (BOTE > .5) { vec3 q = p - vec3(P[16], 0, P[17]); float r = length(q.xz); float bb = cil(q - vec3(0, 1.4, 0), .62, 1.42); if (bb < .1) { float R1 = botR(q.y), af = max(r - R1, abs(q.y - 1.39) - 1.375), de = max(r - R1 + .045, .12 - q.y); vec3 g = vec3(atan(q.z, q.x) * .56, q.y, 0.); float go = 0.; { vec2 u = g.xy / .1, i = floor(u); vec3 h = h33(vec3(i, 5.)); float k = .3 * h.y * h.y + .1; vec2 v = u - i - .5 - (h.yz - .5) * .5; float c = k * k - dot(v, v); if (h.x < .6 && c > 0.) go = sqrt(c) * .035; } une(d, vid(max(af - go, -de) * .7), 6); float li = max(max(r - R1 + .05, .125 - q.y), q.y - 2.38 - P[18]) * .7; une(d, li, 9); } else une(d, bb, 6); }
  if (USADA > .5) { vec3 q = dUsa(p); float bb = length(q - vec3(0, .8, 0)) - 1.45; if (bb < .1) { float c = perfil(q); float a = atan(q.z, q.x), k = TAU / 3., aa = mod(a - .52 + k * .5, k) - k * .5; float r = length(q.xz); vec2 u = vec2(r * sin(aa), r * cos(aa) - .47); float ho = length(u * vec2(1., 1.75)) - .13 + .25 * u.x * u.x; float bol = .06 * exp(-dot(u, u) * 22.); if (q.y > 1.2) { c = max(c + bol, -max(ho, .9 - q.y)) ; c = max(c, -(length(vec3(q.x, (q.y - 1.72) * 2.5, q.z)) - .14)); } une(d, c * .8, 10); une(d, anillo(q - vec3(0, .012, 0), 1.09, .055, .026, .02), 11); } else une(d, bb, 10); }
  if (TAPA > .5) { vec3 q = p - vec3(P[6], P[7], P[8]); q.xz *= gira(P[9]); q.yz *= gira(P[10]); float r = length(q.xy); if (abs(q.z) < .3 && r < 1.35) { float ag; float h = ondas(q.xy, ag); une(d, max(abs(q.z - h) - .012, r - 1.) * .55, 12); vec3 k = q.xzy; une(d, anillo(k, 1.1, .1, .05, .04), 11); une(d, cil(k + vec3(0, .25, 0), .97, .05), 13); } else une(d, max(max(abs(q.z) - .28, r - 1.3), .02), 11); }
  if (P[19] > .5) { vec2 c = floor(p.xz / .35); vec3 h = h33(vec3(c, 9.)); if (h.x < .16 && p.y < .1) { vec3 q = p - vec3((c.x + .5) * .35 + (h.y - .5) * .2, .012, (c.y + .5) * .35 + (h.z - .5) * .2); une(d, (length(q * vec3(1, 1.6, 1)) - .02 - .03 * h.y + .012 * ru3(p * 50.)) * .5, 13); } }
  return d; }
void mat(int id, vec3 p, inout vec3 n, inout Mat m) { if (id == 1) { piedra(p, m, n); m.ru *= P[20] > 0. ? P[20] : 1.; } else if (id == 2) azulejo(p, m, n); else if (id == 3) { m.c = vec3(.016, .0155, .016); m.ru = .24; } else if (id == 4) { m.c = vec3(.78, .76, .73); m.me = 1.; m.ru = .16; } else if (id == 5) { m.c = vec3(.7, .68, .66); m.me = 1.; m.ru = .16; } else if (id == 6) { m.tr = 1.; m.ior = 1.42; m.c = vec3(.985, .99, .985); }
  else if (id == 7) { float a = atan(p.z - P[15], p.x - P[14]); float b = .8 + .05 * ru2(vec2(a * 16., 1.)) + .04 * ru2(vec2(a * 45., 2.)); float k = smoothstep(b - .015, b + .03, p.y); vec3 cr = mix(vec3(.5, .26, .09), vec3(.78, .52, .25), smoothstep(.8, 1.25, p.y)); cr *= .82 + .3 * ru3(p * 46.); m.c = mix(vec3(.012, .003, .0015), cr, k); m.c = mix(m.c, vec3(.14, .02, .008), smoothstep(.34, .2, p.y) * .8); m.ru = mix(.05, .35, k); m.sss = .2 * k; }
  else if (id == 8) { m.c = vec3(.42, .2, .06); m.ru = .06; }
  else if (id == 9) { float f = smoothstep(1.88, 1.96, p.y + .05 * ru3(p * 9.)); vec3 q = p - vec3(P[16], 0, P[17]); float a = atan(q.z, q.x); vec2 u = vec2(a * 9., (p.y - T * .5) * 15.), i = floor(u); vec3 h = h33(vec3(i, 2.)); float b = smoothstep(.2, .06, length(u - i - .5 - (h.yz - .5) * .6) / (.4 + h.y)); m.c = mix(vec3(.035, .006, .004), vec3(.72, .5, .3), f); m.c = mix(m.c, vec3(.9, .6, .28), b * step(h.x, .5) * (1. - f)); m.em = vec3(.5, .25, .08) * b * step(h.x, .5) * (1. - f) + vec3(.12, .012, .006) * (1. - f) * smoothstep(1., 0., p.y); m.ru = .12; }
  else if (id == 10) { vec3 q = dUsa(p); float a = atan(q.z, q.x), r = length(q.xz); m.c = vec3(.26, .07, .66); m.me = 1.; m.ru = .22; float s = ru2(vec2(a * 34., q.y)) - .5; if (q.y < 1.35) n = normalize(n + vec3(0, 0, 0) + s * .12); n = normalize(n + (vec3(fbm(q * 3.), fbm(q * 3. + 4.), fbm(q * 3. + 8.)) - .47) * .22); if (q.y > 1.2 && perfil(q) < -.03) { m.c = vec3(.006); m.me = 0.; m.ru = .6; } if (r < .3 && q.y > 1.5) n = normalize(n + .2 * sin(r * 90.) * normalize(p - vec3(P[6], P[7], P[8]))); }
  else if (id == 11) { m.c = vec3(.86, .85, .83); m.me = 1.; m.ru = .16; } else if (id == 12) { vec3 q = p - vec3(P[6], P[7], P[8]); q.xz *= gira(P[9]); q.yz *= gira(P[10]); float ag; ondas(q.xy, ag); m.c = vec3(.86, .82, .76); m.me = 1.; m.ru = .27; if (ag < 0.) { m.c = vec3(.018, .009, .006); m.me = 0.; m.ru = .5; } else if (ag < .05) m.c = vec3(.3, .18, .1); }
  else { m.c = vec3(.05, .022, .012); m.ru = .5; } }
`
// ---------- Las piezas de la cocina, ya con su codigo delante ----------
const mesa = { id: 'mesa', glsl: MESA, lejos: 60, luz: SOL, rebotes: 9, revela: { exposicion: .95 }, mas: 1.1 }, mes = o => Object.assign(Array(24).fill(0), { 11: .4, 12: .3 }, o)
const maq = { id: 'maquina', glsl: MAQUINA, lejos: 60, luz: SOL, rebotes: 8, revela: { exposicion: .95 } }

// ---------- Como se dibuja: una linea que gira ----------
const DIBUJO = COCINA + `
vec3 cielo(vec3 d) { vec3 c = mix(vec3(.035, .03, .026), vec3(.075, .066, .058), d.y * .5 + .5); c += vec3(5., 4.5, 3.8) * smoothstep(.88, .97, dot(d, normalize(vec3(-.8, .45, .5)))); c += vec3(3.4, 3., 2.5) * smoothstep(.9, .97, dot(d, normalize(vec3(.85, .3, .45)))); return c; }
` + PERFIL + `
vec2 LIN(int i) { return vec2[6](vec2(.02, 1.7), vec2(.3, 1.72), vec2(.76, 1.42), vec2(.97, .07), vec2(1.02, .02), vec2(1.15, .02))[i]; }
float map(vec3 p) { float d = 1e5; gM = 0; une(d, p.y + .02, 1); if (p.z < -4.) une(d, p.z + 7., 5); float A = P[0], a = atan(p.x, p.z); /* 0 mira a la camara */ float ang = mod(PI * .5 - a, TAU);
  if (A > .02) { float c = perfil(p); if (A < TAU - .02) { float b = ang < A ? -min(ang, A - ang) : min(ang - A, TAU - ang); c = max(abs(c) - .012, b * length(p.xz)); } une(d, c * .8, p.y < .055 && length(p.xz) > .96 ? 4 : 2); }
  if (P[1] > 0.) { float g = P[2]; vec3 q = p; q.xz *= gira(-A); float l = 1e5, pu = 1e5, L = P[1] * 5.; for (int i = 0; i < 5; i++) { if (float(i) > L) break; vec2 u = LIN(i), v = mix(u, LIN(i + 1), clamp(L - float(i), 0., 1.)); l = min(l, cap(q, vec3(u, 0), vec3(v, 0), .012)); pu = min(pu, length(q - vec3(u, 0)) - .026); if (L - float(i) < 1.) { float s = length(q - vec3(v, 0)) - .055; une(d, s, 6); } } une(d, min(l, pu), 3); }
  return d; }
void mat(int id, vec3 p, inout vec3 n, inout Mat m) { float a = atan(p.z, p.x); if (id == 1) { m.c = vec3(.05, .043, .037); m.ru = .11; } else if (id == 2) { bool co = p.x < P[3]; vec3 t = vec3(-sin(a), 0, cos(a)); float s = ru2(vec2(a * 34., p.y * .7)) - .5; if (co) { n = normalize(n + t * (s * .3 + .14 * (ru2(vec2(a * 210., p.y * 2.)) - .5))); m.c = vec3(.2, .045, .66); m.me = 1.; m.ru = .2; } else { m.c = vec3(.42, .37, .3); m.ru = .45; } m.em = vec3(3., 1.5, .7) * exp(-pow((p.x - P[3]) * 22., 2.)) * P[4]; } else if (id == 3) { m.c = vec3(.9, .87, .8); m.em = vec3(1.7, 1.55, 1.3); } else if (id == 4) { m.c = p.x < P[3] ? vec3(.86, .85, .83) : vec3(.42, .37, .3); m.me = p.x < P[3] ? 1. : 0.; m.ru = .2; } else if (id == 6) { m.em = vec3(8., 2.4, .9); } else { m.c = vec3(.05, .043, .037); m.ru = .6; } }
`
// ---------- El final: la tapa con el nombre ----------
const FINALE = CIELO + COCINA + `
vec3 gobo(vec3 p, vec3 l) { return vec3(ventana(p + vec3(P[11], 0, P[12]), l)); }
vec3 loc(vec3 p) { p -= vec3(0, 1.32, 0); p.xz *= gira(P[1]); p.yz *= gira(P[2]); return p; }
float letra(vec2 u) { vec2 k = vec2(u.x / 1.72 + .5, .5 - u.y / .86); return k.x < 0. || k.x > 1. || k.y < 0. || k.y > 1. ? .3 : (texture(tex, k).r - .5) * .5; }
float arru(vec2 u) { float s = 0., a = 1.; vec2 q = u * 3.4; for (int i = 0; i < 3; i++) { vec2 c = floor(q); float b = 9., v = 0.; for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec3 h = h33(vec3(c + vec2(x, y), float(i))); vec2 w = c + vec2(x, y) + h.xy - q; float e = dot(w, w); if (e < b) { b = e; v = dot(w, h.yz - .5) * 1.6 + h.x; } } s += v * a; a *= .45; q = q * 2.1 + 3.; } return s; }
float map(vec3 p) { float d = 1e5; gM = 0; une(d, p.y, 1); if (p.z < -4.) une(d, p.z + 8., 2); { vec3 q = p - vec3(-1.5, 0, -2.6); float v = cil(q - vec3(0, .8, 0), .62, .8); une(d, v, 7); }
  vec3 q = loc(p); float r = length(q.xy); if (abs(q.z) < .32 && r < 1.75) { float co = P[3]; vec2 u = q.xy; float bo = r - 1.; if (co > 0.) { vec2 k = u - vec2(.66, -.66); k *= gira(.0); float t = max(max(k.x - .3 * co, -k.y - .3 * co), -(k.x - k.y) - .1); bo = sun(bo, max(t, -r + .5), .12); }
    float ar = P[4] * .1 * (arru(u) - .7) * smoothstep(-.12, -.22, r - 1.); float tr = .006 * sin(u.x * 75.) * sin(u.y * 75.) * (1. - P[4]) * step(r, .82) + .012 * sin(atan(u.y, u.x) * 110.) * smoothstep(.83, .85, r) * smoothstep(.97, .95, r); une(d, max(abs(q.z - ar - tr) - .02, bo) * .5, 3); une(d, (length(vec2(bo - .01, q.z)) - .045) * .8, 4);
    if (P[5] > 0.) { float l = letra(u); vec2 w = vec2(l, abs(q.z - .1) - .11 * P[5]); float e = min(max(w.x, w.y), 0.) + length(max(w + .02, 0.)) - .02; une(d, e * .7, 5); } } else une(d, max(max(abs(q.z) - .3, r - 1.72), .015), 3);
  if (P[6] > 0.) { vec3 k = p + vec3(0, -T * .25, 0); une(d, max(vid(bolas(k, .8, .16, .5)), 1.1 - r), 6); } return d; }
void mat(int id, vec3 p, inout vec3 n, inout Mat m) { if (id == 1) piedra(p, m, n); else if (id == 2) azulejo(p, m, n); else if (id == 3 || id == 4) { m.c = vec3(.86, .85, .83); m.me = 1.; m.ru = id == 3 ? .25 : .13; } else if (id == 5) { vec3 q = loc(p); float k = clamp(q.x / 2. + .5, 0., 1.); m.c = mix(vec3(.3, .05, .95), vec3(.98, .06, .5), k) * mix(.35, 1., P[7]); m.c = mix(vec3(.2, .19, .18), m.c, P[7]); m.me = 1. - P[7]; m.ru = .16; m.em = m.c * .22 * P[7]; } else if (id == 6) { m.tr = 1.; m.fino = .004; m.c = vec3(1, .95, .85); } else { m.c = p.y > .8 ? vec3(.6, .33, .1) : vec3(.03, .01, .005); m.ru = .1; } }
`
/** Distancia a las letras, para poder darles grueso. */
async function rotulo(gl, texto) { const w = 512, h = 256, c = new OffscreenCanvas(w, h), x = c.getContext('2d'); let z = 190; do { z -= 4; x.font = `900 ${z}px "Arial Black", "Segoe UI Black", sans-serif` } while (x.measureText(texto).width > w * .9); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.fillText(texto, w / 2, h / 2); const A = x.getImageData(0, 0, w, h).data, on = new Uint8Array(w * h), G = 26, o = new Uint8Array(w * h * 4); for (let i = 0; i < w * h; i++) on[i] = A[i * 4 + 3] > 127 ? 1 : 0; const borde = []; for (let y = 1; y < h - 1; y++) for (let q = 1; q < w - 1; q++) { const i = y * w + q; if (on[i] !== on[i + 1] || on[i] !== on[i + w]) borde.push(q, y) } const dd = new Float32Array(w * h).fill(G); for (let k = 0; k < borde.length; k += 2) for (let y = Math.max(0, borde[k + 1] - G); y < Math.min(h, borde[k + 1] + G); y++) for (let q = Math.max(0, borde[k] - G); q < Math.min(w, borde[k] + G); q++) { const e = Math.hypot(q - borde[k], y - borde[k + 1]); if (e < dd[y * w + q]) dd[y * w + q] = e } for (let i = 0; i < w * h; i++) { o[i * 4] = Math.round(127.5 + (on[i] ? -1 : 1) * dd[i] / w * 2.3 / .5 * 255); o[i * 4 + 3] = 255 } const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, o); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR); return t }
export const ESCENAS = [
  { ...maq, hasta: 2.05,
    camara: vuela([[0, [.05, 1.25, 6.9], [.05, 1.42, 0], 1.62, .07], [.45, [.05, 1.35, 5.1], [.05, 1.6, 0], 1.62, .055], [1.0, [.0, 1.72, 3.9], [0, 1.62, 0], 1.62, .045], [2.05, [-.05, 1.8, 3.55], [0, 1.62, 0], 1.62, .04]]),
    datos: t => base({ 0: .55 - .42 * su(.1, .75, t) - .24 * su(.95, 1.2, t) }) },
  { ...maq, hasta: 3.55,
    camara: vuela([[2.05, [.15, -.2, 4.6], [0, 1.72, 0], 1.5, .05], [2.6, [.05, -.05, 4.9], [0, 1.35, 0], 1.45, .05], [3.1, [0, .5, 6.4], [0, .95, 0], 1.5, .06], [3.55, [0, 1.0, 7.4], [0, .95, 0], 1.62, .06]]),
    datos: t => { const u = 1.5 * (1 - su(2.55, 3.2, t)); return base({ 0: u - .1, 10: u, 19: 2 }) } },
  { ...maq, hasta: 5.35, mas: 1.3, rebotes: 12,
    camara: vuela([[3.55, [0, 1.1, 5.4], [0, .92, 0], 1.62, .05], [3.95, [0, 1.25, 4.2], [0, 1.1, 0], 1.62, .04], [4.4, [0, 1.45, 3.5], [0, 1.2, 0], 1.62, .035], [5.35, [0, 1.4, 3.4], [0, 1.12, 0], 1.62, .035]]),
    datos: t => base({ 0: -.1, 1: 1.72 - 1.85 * su(3.5, 3.95, t), 2: t > 3.98 ? 1.06 + .3 * su(4, 5.3, t) : 0, 3: 1.08 - .06 * su(4.4, 5.3, t), 7: su(3.98, 4.05, t) * (1 - su(4.75, 5, t)), 8: 1.1 - .3 * su(4.2, 5.35, t), 14: .25, 15: .9 * (1 - su(4.8, 5.3, t)), 16: 1 - su(3.95, 4.1, t), 18: su(4.2, 5.3, t) * .5 }) },
  { ...maq, hasta: 7.0, mas: 1.3, rebotes: 12,
    camara: vuela([[5.35, [0, 1.2, 3.1], [0, .98, 0], 1.62, .04], [6.2, [0, .95, 2.75], [0, .82, 0], 1.62, .04], [7.0, [.05, .75, 2.6], [0, .68, 0], 1.62, .04]]),
    datos: t => base({ 0: -.1, 1: -.2, 2: 1.4, 3: 1.02 - .22 * su(5.5, 6.7, t), 8: .8 - .75 * su(5.35, 6.6, t), 14: .22, 18: .5 + .5 * su(5.4, 6.4, t), 13: .2 * su(5.5, 6.7, t) }) },
  { ...maq, hasta: 7.95, mas: 1.4, rebotes: 12, obtura: 1.2,
    camara: vuela([[7, [.3, .5, 2.5], [.1, .35, .7], 1.62, .05, 1.6, .1], [7.95, [.2, .3, 2.1], [.05, .1, .7], 1.62, .05, 1.2, .14]]),
    datos: t => base({ 0: -.1, 1: -.2, 2: 1.4, 3: .8, 8: 0, 14: .4, 18: 1, 13: .2 + (t - 7) * 1.6, 12: .085 }) },
  { ...maq, hasta: 9.45, mas: 1.3, rebotes: 12,
    camara: vuela([[7.95, [0, .12, 3.7], [0, -.25, 0], 1.62, .045], [8.7, [0, .02, 3.5], [0, -.22, 0], 1.62, .045], [9.45, [0, .1, 3.3], [0, -.35, 0], 1.62, .045]]),
    datos: t => base({ 0: -.1, 1: -.2, 2: 1.4, 3: .8, 4: .16 * su(8.2, 9.2, t), 5: -.95 + .42 * su(7.95, 8.9, t), 8: 0, 9: 2, 14: .3, 18: 1, 13: .2 + (t - 7.95) * .1, 16: 0 }) },
  { hasta: 11.3, id: 'placa', glsl: PLACA, rebotes: 9, luz: { dir: [-.4, 1, -.2], color: [2.6, 2.2, 1.8], ang: .15 }, revela: { exposicion: 1.05 },
    camara: vuela([[9.45, [0, .45, 4.3], [0, -.05, 0], 1.62, .05], [10.1, [0, 1.6, 4.2], [0, -.1, 0], 1.62, .05], [10.7, [0, 1.75, 3.9], [0, -.12, 0], 1.62, .05], [11.3, [0, .42, 1.75], [0, .08, 0], 1.62, .03]]) },
  { hasta: 13.2, id: 'debajo', glsl: DEBAJO, rebotes: 6, lejos: 16, mas: 1.2, luz: { dir: [.12, -.2, -1], color: [9, 8.2, 7], ang: .08 }, niebla: { densidad: .05, color: [1, .97, .92], g: .6 }, revela: { exposicion: .5 },
    camara: vuela([[11.3, [.62, .42, 2.6], [.3, .6, 0], 1.25, .012, 1.6], [13.2, [.58, .4, 1.9], [.28, .62, -.6], 1.25, .012, 1.3]]),
    datos: t => [.15 * su(12.3, 13.2, t), 0, 0, 0, 0, 0, 0, 1, .55, .3] },
  { hasta: 15.35, id: 'debajo', glsl: DEBAJO, rebotes: 6, lejos: 16, mas: 1.2, luz: { dir: [.35, -.3, .5], color: [6, 5.7, 5.3], ang: .12 }, revela: { exposicion: .5 },
    camara: vuela([[13.2, [.62, .3, 1.75], [.16, .58, .55], 1.35, .009, 1., -.3], [14.8, [.6, .28, 1.55], [.19, .55, .55], 1.45, .009, .92, -.42], [15.35, [.6, .28, 1.5], [.19, .54, .55], 1.45, .009, .88, -.45]]),
    datos: t => [.15 + .75 * su(13, 14.7, t), 1.1 * su(14.88, 15.02, t), 0, 0, 0, .3, .72, 1, .7, .1] },
  { hasta: 16.45, id: 'debajo', glsl: DEBAJO, rebotes: 7, lejos: 16, mas: 1.4, luz: { dir: [.03, .03, -1], color: [.6, .55, .5], ang: .12 }, revela: { exposicion: .6 },
    camara: vuela([[15.35, [.5, .42, 1.9], [.5, .34, 0], 1.3, .02, 1.7], [16.45, [.5, .4, 1.55], [.5, .33, 0], 1.3, .02, 1.4]]),
    datos: t => [.9, 1.2, .75 * su(15.35, 15.55, t), 0, 0, .5, .1, .35, .5, .1] },
  { hasta: 16.88, id: 'crema', glsl: CREMA, rebotes: 6, revela: t => ({ zumo: .55 * (1 - su(16.5, 16.95, t)) + .1, exposicion: 1.1 }), luz: LAMP,
    camara: vuela([[16.45, [0, 6.5, .02], [0, 0, 0], 1.5, .02, null, .6], [16.88, [0, 3.2, .6], [0, 0, -.2], 1.5, .02, null, .15]]), datos: t => [0, 0, 1] },
  { hasta: 17.35, id: 'crema', glsl: CREMA, rebotes: 6, revela: { exposicion: 1.1 }, luz: LAMP,
    camara: vuela([[16.88, [0, 2.3, 3.9], [0, .1, -.6], 1.5, .04], [17.35, [0, .9, 2.4], [0, .1, -.1], 1.5, .03]]), datos: t => [0, 0, 1] },
  { hasta: 18.42, id: 'crema', glsl: CREMA, rebotes: 8, mas: 1.2, revela: { exposicion: 1.1 }, luz: LAMP,
    camara: vuela([[17.35, [-.02, .62, 2.1], [-.02, .22, 0], 1.55, .03, 2.05], [18.42, [-.05, .5, 1.75], [-.04, .2, 0], 1.55, .03, 1.7]]), datos: t => [0, 1, 0] },
  { hasta: 18.8, id: 'celdas', glsl: CELDAS, rebotes: 4, luz: { dir: [-.4, .6, .8], color: [2.2, 1.7, 1.1], ang: .1 },
    camara: vuela([[18.42, [0, 0, 1.7], [0, 0, 0], 1.3, .02], [18.8, [.05, .05, 1.25], [.05, .05, 0], 1.3, .02]]), datos: t => [1.3] },
  { hasta: 20.05, id: 'tueste', glsl: TUESTE, rebotes: 5, luz: { dir: [-.5, .75, .6], color: [4.6, 3.8, 2.8], ang: .1 }, revela: { exposicion: .95 },
    camara: vuela([[18.8, [0, 0, 4.6], [0, 0, 0], 1.75, .11, 4.3], [20.05, [0, .02, 3.9], [0, .05, 0], 1.75, .11, 3.6]]), datos: t => [su(19.32, 19.62, t), 18.8] },
  { hasta: 21.4, id: 'cueva', glsl: CUEVA, rebotes: 5, luz: { dir: [-.05, .35, -1], color: [3.4, 1.9, .65], ang: .15 }, niebla: { densidad: .16, color: [1, .82, .5], g: .5 }, revela: { exposicion: 1.05 },
    camara: vuela([[20.05, [.12, .12, 2.5], [0, .2, 0], 1.45, .03, 2.2, .06], [21.4, [0, .22, .9], [0, .16, -1.4], 1.45, .03, 2.4, 0]]) },
  { hasta: 21.85, id: 'boca', glsl: BOCA, rebotes: 6, luz: { dir: [-.5, .5, .9], color: [2.6, 2.3, 2], ang: .1 }, obtura: 1,
    camara: vuela([[21.4, [0, .1, 3.1], [0, 0, 0], 1.7, .03], [21.85, [0, 0, 1.8], [0, 0, -.3], 1.7, .03]]), datos: t => [.75 + .5 * su(21.4, 21.85, t)] },
  { hasta: 23.0, id: 'burbujas', glsl: BURBUJAS, rebotes: 12, luz: { dir: [-.5, .7, .6], color: [2.4, 1.8, 1.1], ang: .1 }, revela: { exposicion: 1 },
    camara: vuela([[21.85, [0, 0, 1.6], [0, .1, 0], 1.3, .025, 1.5], [23, [0, .3, 1.2], [0, .5, 0], 1.3, .025, 1.3]]), datos: t => [.45 + .5 * su(21.85, 22.5, t)] },
  { ...mesa, hasta: 23.55, camara: vuela([[23, [0, 1.35, 4.9], [.02, 1.12, 0], 1.75, .06], [23.55, [.1, 1.4, 5.0], [.1, 1.15, 0], 1.75, .06]]), datos: () => mes({ 0: 1, 1: 1, 4: 1, 5: 1, 13: -2.3, 16: 2.3, 17: -1.3 }) },
  { ...mesa, hasta: 25.2, camara: vuela([[23.55, [.2, 1.4, 5.0], [.35, 1.2, -.6], 1.75, .06, 5.6], [24.0, [1.9, 1.4, 5.0], [2.25, 1.28, -1.3], 1.75, .06, 6.3], [24.85, [1.9, 1.42, 4.6], [2.25, 1.32, -1.3], 1.75, .06, 5.9], [25.2, [.6, 1.5, 5.2], [.7, 1.3, -1.6], 1.75, .06, 6.4]]), datos: t => mes({ 0: 1, 1: 1, 4: 1, 13: .1, 14: -.7, 16: 2.3, 17: -1.3, 18: .3 * su(23.7, 24.9, t) }) },
  { ...mesa, hasta: 26.05, obtura: .8, camara: vuela([[25.2, [0, 1.25, 5.2], [0, 1.35, 0], 1.75, .05], [26.05, [0, 1.2, 4.7], [0, 1.2, 0], 1.75, .05]]), datos: t => { const u = (t - 25.2) / .85, y = u < .55 ? 2.6 - 1.65 * (u / .55) ** 2 : .95 + .5 * Math.sin((u - .55) / .45 * 3.1416) * .5; return mes({ 1: 1, 2: 1, 4: 1, 6: -1.5 + 1.5 * su(0, 1, u), 7: Math.max(1.0, y), 8: -.3, 9: .4 + 1.02 * su(.3, 1, u), 10: 1.1 * (1 - su(0, 1, u)), 13: .1, 16: 2, 17: -1.6, 19: 1, 20: .6 }) } },
  { ...mesa, hasta: 28.45, camara: vuela([[26.05, [0, 1.2, 4.7], [0, 1.2, 0], 1.75, .05, 3.6], [27.2, [0, 1.25, 4.1], [0, 1.1, 0], 1.75, .05, 3.], [27.7, [0, 1.6, 5.6], [0, 1.75, 0], 1.7, .035, 4.6], [28.45, [0, 1.6, 5.2], [0, 1.7, 0], 1.7, .035, 4.2]]), datos: t => mes({ 1: 1, 2: 1, 4: 1, 6: 0, 7: 1.0, 8: -.3, 9: 1.42 - .05 * Math.sin((t - 26.05) * 3) * Math.exp(-(t - 26.05) * 2), 13: 0, 16: 2.2, 17: -1.7, 19: 1, 20: .6 }) },
  { ...mesa, hasta: 30.1, camara: vuela([[28.45, [.25, 1.25, 4.4], [0, 1.0, 0], 1.7, .04, 4.3], [30.1, [-.05, 1.25, 4.0], [0, 1.02, 0], 1.7, .04, 3.95]]), datos: t => mes({ 0: 1, 3: 1, 4: 1, 6: 0, 7: 1.21, 8: 0, 9: .5 * (1 - su(28.4, 29, t)) + .06, 10: -.12, 13: 2.3, 14: -1.75, 15: -1.6, 20: .6 }) },
  { hasta: 32.6, id: 'dibujo', glsl: DIBUJO, rebotes: 6, luz: { dir: [-.5, .8, .5], color: [2.6, 2.3, 1.9], ang: .1 }, revela: { exposicion: 1.1 },
    camara: vuela([[30.1, [0, 1.0, 5.0], [0, .62, 0], 1.75, .03], [32.6, [0, 1.05, 4.7], [0, .66, 0], 1.75, .03]]),
    datos: t => t < 30.9 ? [Math.max(.001, 6.2832 * (1 - su(30.45, 30.9, t))), t > 30.4 ? 1 : 0, 0, 9, 0] : [t < 31.65 ? 0 : 6.2832 * su(31.65, 32.0, t), t < 32.02 ? (t < 30.95 ? 1 : .02 + .98 * su(30.98, 31.6, t)) : 0, 0, t < 32.0 ? -2 : -1.3 + 2.7 * su(32.0, 32.5, t), t < 32.5 ? 1 : 0] },
  { hasta: 40, id: 'final', glsl: FINALE, textura: gl => rotulo(gl, 'Clipper'), rebotes: 7, lejos: 60, luz: SOL, revela: { exposicion: 1 },
    camara: vuela([[32.6, [0, 1.45, 5.0], [0, 1.2, 0], 1.75, .05], [36.7, [0, 1.42, 4.5], [0, 1.2, 0], 1.75, .05]]),
    datos: t => { const g = 6.2832 * (1 - su(32.6, 33.3, t)); return Object.assign(Array(20).fill(0), { 1: g + .1 * Math.sin(t * 1.4), 2: .04 * Math.sin(t * 1.1), 3: su(33.75, 33.95, t), 4: su(33.72, 33.9, t), 5: su(33.8, 34.0, t), 6: su(34.1, 34.4, t), 7: su(34.15, 34.35, t), 11: .6, 12: 0 }) } },
]
/** La escena de estudio, ya con la luz y la limpieza de ruido de la version final. */
for (const e of ESCENAS) {
  const r = e.revela
  e.revela = t => { const v = typeof r === 'function' ? r(t) : r; return { ...v, exposicion: (v?.exposicion ?? 1) * 1.22, grano: .006 } }
  e.suave ??= 6.5; e.limpia ??= 6
}
export const escena = t => ESCENAS.find(e => t < e.hasta) ?? ESCENAS.at(-1)
