// Un estadio en mitad de una ciudad, visto desde el aire: miles de edificios, autopista con coches, focos, lluvia, humo y fuegos. Todo inventado.
import * as T from 'three'
import { azar, mat, tex, muchos } from './util.js'
const PI = Math.PI, C = Math.cos, S = Math.sin, CZ = -8
const CUBO = () => new T.BoxGeometry(1, 1, 1), brillo = (c, k = 1) => new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), toneMapped: false })
const plano = (w, d, m, x, y, z, ry = 0) => { const o = new T.Mesh(new T.PlaneGeometry(w, d), m); o.rotation.set(-PI / 2, 0, ry); o.position.set(x, y, z); o.receiveShadow = true; return o }
const lista = (g, geo, m, L, sombra = false) => { const o = muchos(geo, m, L, sombra); o.frustumCulled = false; g.add(o); return o }

export function metropoli(semilla) {
  const r = azar('metropoli' + semilla), g = new T.Group(), trafico = new T.Group(), ambiente = new T.Group(), luces = new T.Group(); g.add(trafico, ambiente, luces)
  const elige = L => L[r() * L.length | 0]
  g.add(plano(420, 420, mat('#6f6a64', { mapa: tex('asfalto'), rep: [90, 90], r: .22, m: .35 }), 0, 0, -60))
  /* la autopista cruza en diagonal por delante */
  const A = .3, via = (u, v) => [u * C(A) + v * S(A), 18 - u * S(A) + v * C(A)], enVia = (x, z) => Math.abs((x * S(A) + (z - 18) * C(A))) < 7.5
  g.add(plano(260, 11, mat('#45464c', { mapa: tex('asfalto'), rep: [60, 3], r: .18, m: .4 }), 0, .03, 18, A))
  const rayas = []; for (let u = -120; u < 120; u += 2.6) for (const v of [-2.4, 2.4]) { const [x, z] = via(u, v); rayas.push({ p: [x, .06, z], r: [0, A, 0], s: [1.2, .01, .12] }) } for (const v of [-5.2, -.18, .18, 5.2]) { const [x, z] = via(0, v); rayas.push({ p: [x, .06, z], r: [0, A, 0], s: [240, .012, .09] }) }
  lista(g, CUBO(), mat('#e9e6da', { r: .6 }), rayas)
  /* la ciudad */
  const edificios = [], tejados = [], ventanas = [], farolas = [], arboles = []
  for (let i = -34; i <= 34; i++) for (let j = -46; j <= 14; j++) {
    const x = i * 3.1 + (r() - .5) * .7, z = j * 3.1 + (r() - .5) * .7
    if (Math.hypot(x / 1.18, z - CZ) < 17.5 || enVia(x, z)) continue
    if (i % 5 === 0 || j % 6 === 0) { if (r() < .35) arboles.push([x, z]); if (r() < .16) farolas.push([x, z]); continue }
    const cerca = z > 4, w = 1.5 + r() * 1.1, d = 1.5 + r() * 1.1, h = cerca ? .6 + r() * 1.1 : r() < .05 ? 5 + r() * 6 : .8 + r() * r() * 3.4
    edificios.push({ p: [x, h / 2, z], s: [w, h, d], c: elige(['#e8ddc8', '#d9c3a0', '#f2efe8', '#c9ced6', '#d8a27c', '#b9b3a8', '#e6c9a8']) })
    if (cerca || h < 1.8) tejados.push({ p: [x, h + .28, z], r: [0, PI / 4, 0], s: [w * .74, .56, d * .74], c: elige(['#c2452f', '#a8392a', '#d2693c', '#8f3a30']) })
    else tejados.push({ p: [x, h + .06, z], s: [w * .55, .14, d * .55], c: '#6f737c' })
    if (r() < .75 && z > -95) for (let k = 0; k < Math.min(4, h * 1.6); k++) if (r() < .55) ventanas.push({ p: [x + (r() - .5) * w * .7, .3 + r() * (h - .35), z + d / 2 + .02], s: [.2, .17, .03], c: elige(['#ffd98a', '#ffc067', '#fff0c8', '#bfe0ff']) })
  }
  lista(g, CUBO(), mat('#ffffff', { mapa: tex('ladrillo'), rep: [2, 2], r: .75 }), edificios, true)
  const pico = new T.ConeGeometry(1, 1, 4); lista(g, pico, mat('#ffffff', { r: .7, plano: true }), tejados.filter(t => t.s[1] > .3))
  lista(g, CUBO(), mat('#ffffff', { r: .8 }), tejados.filter(t => t.s[1] <= .3))
  for (let u = -110; u < 110; u += 1.5) for (const v of [-6.6, 6.6]) { if (r() < .25) continue; arboles.push(via(u + r(), v + (r() - .5) * .7)) }
  for (let u = -110; u < 110; u += 6) for (const v of [-5.9, 5.9]) farolas.push(via(u, v))
  for (let k = 0; k < 520; k++) { const a = r() * 2 * PI, d = 14.6 + r() * 2.6, x = C(a) * d * 1.18, z = CZ + S(a) * d; if (!enVia(x, z)) arboles.push([x, z]) }
  lista(g, new T.CylinderGeometry(.06, .09, .6, 6), mat('#5a3d28', { r: 1 }), arboles.map(([x, z]) => ({ p: [x, .3, z] })))
  lista(g, new T.IcosahedronGeometry(1, 1), mat('#ffffff', { r: .95, plano: true }), arboles.map(([x, z]) => { const s = .34 + r() * .32; return { p: [x, .6 + s * .6, z], s: [s, s * 1.15, s], c: elige(['#3f7a34', '#55903c', '#2f6a30', '#6a9a3a']) } }), true)
  lista(g, new T.CylinderGeometry(.035, .05, 1.5, 6), mat('#3c3f46', { m: .6, r: .4 }), farolas.map(([x, z]) => ({ p: [x, .75, z] })))
  lista(luces, new T.SphereGeometry(.14, 8, 6), brillo('#ffb458', 3), farolas.map(([x, z]) => ({ p: [x, 1.55, z] })))
  lista(luces, CUBO(), brillo('#ffffff', 1.25), ventanas)
  /* el estadio */
  const E = new T.Group(); E.position.set(0, 0, CZ); E.scale.set(1.18, .8, 1); g.add(E)
  const plaza = new T.Mesh(new T.CircleGeometry(14.2, 96), mat('#cdc6b8', { mapa: tex('baldosa'), rep: [14, 14], r: .35 })); plaza.rotation.x = -PI / 2; plaza.position.y = .05; plaza.receiveShadow = true; E.add(plaza)
  E.add(plano(11.6, 8, mat('#3f9c3c', { mapa: tex('hierba'), rep: [6, 4], r: .6 }), 0, .12, 0))
  for (let i = -5; i <= 5; i += 2) E.add(plano(1.05, 7.6, mat('#57b94b', { mapa: tex('hierba'), rep: [1, 4], r: .6 }), i * 1.05, .13, 0))
  const L = [[0, -3.6, 11, .07], [0, 3.6, 11, .07], [-5.5, 0, .07, 7.2], [5.5, 0, .07, 7.2], [0, 0, .07, 7.2], [-4.4, 0, .07, 3.2], [4.4, 0, .07, 3.2], [-4.95, 1.6, 1.1, .07], [-4.95, -1.6, 1.1, .07], [4.95, 1.6, 1.1, .07], [4.95, -1.6, 1.1, .07]]
  lista(E, CUBO(), mat('#f6f8f4', { r: .7 }), L.map(([x, z, w, d]) => ({ p: [x, .15, z], s: [w, .02, d] })))
  const ci = new T.Mesh(new T.RingGeometry(1.15, 1.23, 64), mat('#f6f8f4', { r: .7 })); ci.rotation.x = -PI / 2; ci.position.y = .16; E.add(ci)
  const anillo = (a, b, y, n, alto, fondo, col) => [...Array(n)].map((_, i) => { const t = i / n * 2 * PI, x = C(t) * a, z = S(t) * b, tx = -S(t) * a, tz = C(t) * b; return { p: [x, y, z], r: [0, Math.atan2(-tz, tx), 0], s: [Math.hypot(tx, tz) * 2 * PI / n * 1.04, alto, fondo], c: typeof col === 'function' ? col(i, n) : col } })
  const gradas = [], publico = []
  for (let f = 0; f < 11; f++) {
    const a = 7.1 + f * .47, b = 5.1 + f * .47, y = .25 + f * .33 + (f > 5 ? .35 : 0); gradas.push(...anillo(a, b, y / 2 + .02, 96, y, .5, f === 5 ? '#8d93a0' : '#b9b6ae'))
    for (const s of anillo(a, b, y + .12, Math.round((a + b) * 11), .2, .2, (i, n) => { const sec = i / n * 12 % 1 < .07; return sec ? '#d9d6ce' : f < 6 ? elige(['#c92a2f', '#b8242c', '#c92a2f', '#f1efe9']) : elige(['#f1efe9', '#c92a2f', '#2456a8', '#f1efe9']) })) { s.s = [.17, .17 + r() * .1, .18]; publico.push(s) }
  }
  lista(E, CUBO(), mat('#ffffff', { r: .85 }), gradas, true); lista(E, CUBO(), mat('#ffffff', { r: .7 }), publico)
  /* fachada y cubierta */
  lista(E, CUBO(), mat('#ffffff', { r: .8 }), anillo(12.25, 10.25, 2.2, 110, 4.4, .16, '#3a3d46'), true)
  lista(E, CUBO(), mat('#ffffff', { mapa: tex('ladrillo'), rep: [1, 4], r: .4, m: .3 }), anillo(12.75, 10.75, 2.4, 72, 4.8, .5, '#d5d2c9').map(s => ({ ...s, s: [.3, 4.8, .55] })), true)
  for (const y of [1.5, 3.1, 4.75]) lista(E, CUBO(), mat('#ffffff', { r: .3, m: .5 }), anillo(12.85, 10.85, y, 110, .22, .42, '#e9e6de'))
  lista(E, CUBO(), mat('#ffffff', { r: .25, m: .55 }), anillo(12.2, 10.2, 5.25, 110, .14, 2.3, i => i % 5 ? '#eef0f4' : '#aeb4c0'), true)
  lista(E, CUBO(), mat('#ffffff', { r: .4, m: .6 }), anillo(11.05, 9.05, 5.4, 110, .16, .16, '#8b909c'))
  lista(E, CUBO(), mat('#ffffff', { r: .4, m: .6 }), anillo(13.1, 11.1, 2.6, 24, 5.6, .18, '#c8ccd6').map(s => ({ ...s, s: [.16, 5.6, .16] })), true)
  lista(luces, CUBO(), brillo('#fff6dc', 3.2), anillo(11.05, 9.05, 4.22, 64, .14, .2, '#ffffff').map(s => ({ ...s, p: [s.p[0] * 1.18, s.p[1], s.p[2] + CZ], s: [.34, .14, .2] })))
  const cesped = new T.PointLight('#f4fbe8', 55, 20, 1.6); cesped.position.set(0, 5, CZ); luces.add(cesped)
  const calle = new T.PointLight('#ffb870', 120, 34, 1.6); calle.position.set(0, 4, 20); luces.add(calle)
  /* coches: en la autopista y dando la vuelta al estadio */
  const N = 210, coches = [...Array(N)].map((_, i) => { const ronda = i >= 170, v = i % 4, lado = [-3.7, -1.35, 1.35, 3.7][v]; return { ronda, lado, u: ronda ? i / 40 * 2 * PI : r() * 200 - 100, v: (lado < 0 ? 1 : -1) * (5 + r() * 3), c: elige(['#e0452f', '#f4f6fa', '#2d3340', '#f0b429', '#3b7dd9', '#9aa1ad']) } })
  const q = new T.Object3D(), pieza = (geo, m, n = N) => { const o = new T.InstancedMesh(geo, m, n); o.frustumCulled = false; trafico.add(o); return o }, caja = pieza(CUBO(), mat('#ffffff', { r: .25, m: .45 })), techo = pieza(CUBO(), mat('#2a303c', { r: .15, m: .6 })), faros = pieza(CUBO(), brillo('#fff1c8', 3)), pilotos = pieza(CUBO(), brillo('#ff3424', 2.6))
  coches.forEach((c, i) => caja.setColorAt(i, new T.Color(c.c)))
  const ponCoches = t => {
    coches.forEach((c, i) => {
      let x, z, a
      if (c.ronda) { const u = c.u + t * .16; x = C(u) * 15.4 * 1.18; z = CZ + S(u) * 15.4; a = Math.atan2(-C(u) * 15.4, -S(u) * 15.4 * 1.18) } else { const u = ((c.u + c.v * t + 100) % 200 + 200) % 200 - 100;[x, z] = via(u, c.lado); a = c.v > 0 ? A : A + PI }
      const dx = C(a), dz = -S(a), pon = (o, ad, y, sx, sy, sz) => { q.position.set(x + dx * ad, y, z + dz * ad); q.rotation.set(0, a, 0); q.scale.set(sx, sy, sz); q.updateMatrix(); o.setMatrixAt(i, q.matrix) }
      pon(caja, 0, .32, 1.15, .3, .6); pon(techo, -.08, .56, .6, .22, .54); pon(faros, .6, .32, .06, .12, .5); pon(pilotos, -.6, .34, .06, .1, .5)
    })
    for (const o of [caja, techo, faros, pilotos]) o.instanceMatrix.needsUpdate = true
  }
  /* lluvia, humo rojo y fuegos artificiales */
  const enjambre = (n, geo, m, f) => { const o = new T.InstancedMesh(geo, m, n); o.frustumCulled = false; ambiente.add(o); const q = new T.Object3D(); return t => { for (let i = 0; i < n; i++) { q.position.set(0, -50, 0); q.rotation.set(0, 0, 0); q.scale.setScalar(1); f(q, i, t, o); q.updateMatrix(); o.setMatrixAt(i, q.matrix) } o.instanceMatrix.needsUpdate = true; if (o.instanceColor) o.instanceColor.needsUpdate = true } }
  const z = (i, k) => { const x = S(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x) }
  const lluvia = enjambre(2600, CUBO(), new T.MeshBasicMaterial({ color: '#cfe2ff', transparent: true, opacity: .34, depthWrite: false }), (q, i, t) => { q.position.set((z(i, 1) - .5) * 60, 30 - (z(i, 2) * 30 + t * 26) % 30, -15 + z(i, 3) * 60); q.scale.set(.018, .95, .018); q.rotation.z = .09 })
  const humo = enjambre(110, new T.IcosahedronGeometry(1, 2), new T.MeshBasicMaterial({ color: '#ff4a5c', transparent: true, opacity: .11, depthWrite: false }), (q, i, t) => { const f = (z(i, 1) + t * .09) % 1, a = z(i, 2) * 2 * PI, d = z(i, 3) * 5; q.position.set(C(a) * d * 1.3 + f * f * 3, .8 + f * 9, CZ + S(a) * d); q.scale.setScalar(.45 + f * 1.9) })
  const COL = ['#ffd27a', '#ffffff', '#ff5a6a', '#ffb347', '#a8d4ff'], B = 9, P = 90, color = new T.Color()
  const fuegos = enjambre(B * P, new T.SphereGeometry(.21, 6, 4), brillo('#ffffff', 2.8), (q, i, t, o) => {
    const b = i / P | 0, k = i % P, per = 1.9 + z(b, 9) * .8, vuelta = Math.floor((t + z(b, 8) * per) / per), e = (t + z(b, 8) * per) % per; if (e > 1.5) return
    const a = z(k, b) * 2 * PI, u = z(k, b + 20) * 2 - 1, h = Math.sqrt(1 - u * u), R = (1 - Math.exp(-e * 3.2)) * (3.2 + z(b, vuelta) * 2.4)
    q.position.set((z(b, vuelta + 1) - .5) * 34 + C(a) * h * R, 10 + z(b, vuelta + 2) * 8 + u * R - e * e * 1.1, CZ - 8 - z(b, vuelta + 3) * 12 + S(a) * h * R); q.scale.setScalar(Math.max(.01, 1 - e / 1.5) * (z(k, 5) < .5 ? 1 : .6)); o.setColorAt(i, color.set(COL[(b + vuelta) % COL.length]))
  })
  const anima = t => { ponCoches(t); lluvia(t); humo(t); fuegos(t) }
  anima(0)
  return {
    g, trafico, ambiente, faroles: luces, anima, sombra: 40, niebla: .42, cielo: ['#14131c', '#7a5c4c'], dia: ['#8fb8e6', '#e4eef8'], luces: [],
    pasos: [['Modelado', 'Estadio, autopista y miles de edificios'], ['Color', 'Un color liso en cada pieza'], ['Texturas', 'Césped, fachadas y asfalto'], ['Materiales', 'Relieve y suelo mojado'], ['Luz', 'Focos, farolas y ventanas'], ['Tráfico', 'Doscientos coches en marcha'], ['Lluvia y fuegos', 'Y humo rojo en el estadio'], ['Acabado', 'Resplandor y contraste']],
    /** Siempre la misma vista desde el aire, que se acerca muy despacio. */
    camara: s => { const d = 64 - 7 * s, giro = -.16 + .2 * s, a = new T.Vector3(0, .5, -6); return { a, p: new T.Vector3(S(giro) * d, 33 - 3.5 * s, -6 + C(giro) * d), baja: .15 } }
  }
}
