// Un plano: rascacielos al atardecer reflejados en el agua. Con el motor de rayos (nucleo/estudio).
const glsl = `
const float CELDA = 5.2;
vec2 idc; float alto;
float h11(vec2 c, float k) { return h2(c * 17.31 + k * 5.7); }
/* la torre de la celda c: cuerpo, retranqueo arriba y antena */
float torre(vec3 p, vec2 c) {
  vec3 q = p - vec3((c.x + .5) * CELDA, 0., -(c.y + .5) * CELDA);
  float lejos = smoothstep(9., 2., abs(c.x + .5));
  alto = 2.5 + h11(c, 1.) * h11(c, 1.) * 9. + lejos * h11(c, 2.) * 13. * step(2.5, c.y);
  float w = 1.05 + h11(c, 3.) * .9, d = 1.05 + h11(c, 4.) * .9, r;
  if (h11(c, 5.) > .82) r = cil(q - vec3(0, alto * .5, 0), w, alto * .5);
  else r = caja(q - vec3(0, alto * .5, 0), vec3(w, alto * .5, d), .06);
  if (alto > 9.) { r = min(r, caja(q - vec3(0, alto + 1., 0), vec3(w * .68, 1., d * .68), .05)); r = min(r, caja(q - vec3(0, alto + 2.5, 0), vec3(w * .34, .6, d * .34), .04)); r = min(r, cap(q, vec3(0, alto + 2.5, 0), vec3(0, alto + 5., 0), .035)); }
  return r;
}
float map(vec3 p) {
  float d = p.y + .02; gM = 1;                                  // agua
  une(d, caja(p - vec3(0, .18, -46.), vec3(90., .2, 38.), .02), 2);   // la otra orilla
  vec2 c = floor(vec2(p.x, -p.z) / CELDA);
  float fuera = caja(p - vec3(0, 16., -45.), vec3(47., 17., 36.), 0.);
  if (fuera > .6) une(d, fuera, 2);
  else if (c.y >= 2.) {
    vec2 f = vec2(p.x, -p.z) - (c + .5) * CELDA;
    float pared = CELDA * .5 - max(abs(f.x), abs(f.y)) + .6;   // no saltar de celda sin mirar la vecina
    float t = torre(p, c); idc = c;
    if (t < pared) une(d, t, 3); else d = min(d, pared);
  } else d = min(d, p.z + 11.);                               // delante de la primera fila: no pasarse de largo
  // arboles y farolas del paseo
  vec3 a = p; a.x = mod(p.x + .8, 1.6) - .8; a.z += 9.4;
  if (abs(p.x) < 60.) { float k = h1(floor((p.x + .8) / 1.6)); float copa = sfe(a - vec3(0, .74, 0), .34 + .14 * k); if (copa < .3) copa += (ru3(p * 9.) - .5) * .22 + (ru3(p * 21.) - .5) * .1; une(d, copa * .8, 4); une(d, cap(a, vec3(0, .15, 0), vec3(0, .6, 0), .045), 2); vec3 b = p; b.x = mod(p.x, 3.2) - 1.6; b.z += 8.5; une(d, sfe(b - vec3(0, .78, 0), .055), 5); }
  return d;
}
vec3 bruma(vec3 rd) { return mix(vec3(1.05, .52, .34), vec3(.62, .36, .55), clamp(rd.y * 5., 0., 1.)); }
vec3 cielo(vec3 rd) {
  float y = max(rd.y, 0.);
  vec3 c = mix(vec3(1.25, .6, .28), vec3(.72, .38, .55), smoothstep(0., .16, y));
  c = mix(c, vec3(.13, .17, .42), smoothstep(.12, .55, y));
  vec2 u = rd.xz / (y + .12);
  float n = fbm2(u * vec2(.55, 1.7) + vec2(T * .02, 0.));
  c = mix(c, mix(vec3(1.5, .62, .42), vec3(.55, .3, .5), smoothstep(.05, .4, y)), smoothstep(.5, .82, n) * smoothstep(.01, .08, y) * .85);
  c += vec3(2.2, 1.0, .4) * pow(max(dot(rd, lD), 0.), 24.) * .6;
  return c;
}
void mat(int id, vec3 p, inout vec3 n, inout Mat m) {
  if (id == 1) {                                                // agua: espejo con ondas
    vec2 u = p.xz * vec2(.9, 2.4) + vec2(T * .25, T * .6); float e = .15;
    float h0 = fbm2(u), hx = fbm2(u + vec2(e, 0)), hz = fbm2(u + vec2(0, e));
    n = normalize(vec3((h0 - hx) * .16, 1., (h0 - hz) * .22));
    m.c = vec3(.5, .52, .62); m.me = 1.; m.ru = .025; return;
  }
  if (id == 2) { m.c = vec3(.09, .08, .09); m.ru = .8; }
  else if (id == 4) { m.c = vec3(.07, .13, .04) * (.5 + 1.3 * fbm(p * 14.)); m.ru = .9; }
  else if (id == 5) { m.c = vec3(0); m.em = vec3(9., 5., 2.); }
  else {
    vec2 c = floor(vec2(p.x, -p.z) / CELDA); float tipo = c.y < 3. ? h11(c, 7.) * .3 : h11(c, 7.);   // la primera fila, de piedra
    float u = abs(n.x) > abs(n.z) ? p.z : p.x;
    vec2 g = vec2(u / .34, p.y / .42), f = fract(g), q = floor(g) + c * 31.;
    float piedra = step(tipo, .3);
    float marco = max(step(f.x, mix(.1, .38, piedra)), step(f.y, mix(.16, .42, piedra)));
    float luz = step(.8 - .22 * piedra, h2(q)) * (1. - marco) * (1. - step(.6, abs(n.y)));
    if (tipo > .3) { vec3 vidrio = mix(vec3(.24, .36, .55), vec3(.62, .45, .3), step(.72, tipo)); m.c = mix(vidrio, vec3(.16, .15, .17), marco); m.me = 1. - marco * .6; m.ru = mix(.03, .35, marco); }
    else { m.c = mix(vec3(.05, .05, .07), vec3(.66, .47, .33), marco); m.ru = .6; }
    m.em = luz * mix(vec3(2.4, 1.25, .45), vec3(1.6, 1.5, 1.2), step(.8, h2(q + 7.))) * (.5 + h2(q + 3.));
    if (abs(n.y) > .6) { m.c = vec3(.12); m.me = 0.; m.ru = .7; m.em = vec3(0); }
    if (p.y > alto && h2(c) > .5 && fract(p.y * 2.) < .12) m.em += vec3(3., .4, .2);
  }
  float lejos = 1. - exp(-max(-p.z - 14., 0.) * .012);          // el aire: lo lejano se va al color del horizonte
  m.c *= 1. - lejos; m.em = m.em * (1. - lejos) + bruma(gRD) * lejos * (id == 5 ? 0. : .85);
}
`
const E = {
  id: 'rascacielos', glsl, pasos: 150, eps: .0016, freno: .92, rebotes: 4, lejos: 220, trozos: 8, limpia: 4, suave: 3.5,
  camara: t => { const s = t / 4; return { de: [-3.2 + 2.4 * s, 4.2 + .5 * s, 19 - 2.5 * s], a: [0, 8.4, -30], lente: 1.18, abre: .05, foco: 44 } },
  luz: { dir: [-.85, .2, .22], color: [5.6, 2.7, 1.15], ang: .035 },
  revela: { exposicion: 1.05, grano: .012, vineta: .45 }
}
export const escena = () => E
