// El maniqui de cine: toga con sus pliegues, franjas y corona de laurel. Todo sale de las medidas del cuerpo.
import * as T from 'three'
import { mat } from './util.js'
const S = Math.sin, C = Math.cos, PI = Math.PI
export const HUESO = '#d9ccb6'
const pon = (g, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = true; o.position.set(x, y, z); o.userData.hecho = true; return o }
/** Un rollo de tela: grueso en medio, fino en las puntas y con arrugas a lo largo. */
function rollo(puntos, radio, m, fase = 0) {
  const c = new T.CatmullRomCurve3(puntos.map(p => new T.Vector3(...p))), N = 48, R = 12, g = new T.TubeGeometry(c, N, radio, R), a = g.attributes.position, o = new T.Vector3()
  for (let i = 0; i <= N; i++) { const u = i / N, k = .3 + .7 * S(PI * (.1 + .8 * u)); c.getPointAt(u, o); for (let j = 0; j <= R; j++) { const n = i * (R + 1) + j, w = j / R * 2 * PI, r = k * (1 + .2 * S(w * 3 + u * 8 + fase) + .1 * S(w * 7 - u * 14)); a.setXYZ(n, o.x + (a.getX(n) - o.x) * r, o.y + (a.getY(n) - o.y) * r, o.z + (a.getZ(n) - o.z) * r) } }
  g.computeVertexNormals(); return pon(g, m)
}
/** Una tela entre dos bordes, con pliegues que corren de arriba abajo. */
function caida(m, fila, N = 44, F = 20) {
  const p = [], ix = []
  for (let j = 0; j <= F; j++) for (let i = 0; i <= N; i++) p.push(...fila(i / N, j / F))
  for (let j = 0; j < F; j++) for (let i = 0; i < N; i++) { const k = j * (N + 1) + i; ix.push(k, k + N + 1, k + 1, k + 1, k + N + 1, k + N + 2) }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return pon(g, m)
}
/** La toga sobre la tunica: el pano del hombro, los rollos que cruzan el pecho, la falda y las franjas. */
export function toga(q, { K, tr, cad, P, M }) {
  const ez = K.ez ?? .6, m = M(q.toga, { r: .95 }), purpura = M('#4c164e', { r: .8 }); m.side = T.DoubleSide
  const radio = y => { for (let i = 1; i < P.length; i++) if (P[i][1] >= y) { const [r1, y1] = P[i - 1], [r2, y2] = P[i]; return r1 + (r2 - r1) * (y - y1) / Math.max(.001, y2 - y1) } return P.at(-2)?.[0] ?? .2 }
  const frente = (x, y) => Math.sqrt(Math.max(.0004, radio(y) ** 2 - x * x)) * ez + .022
  const alto = K.hy + .04
  // los rollos, del hombro izquierdo a la cadera derecha
  for (let n = 0; n < 6; n++) {
    const b = .05 - n * .028, pts = Array.from({ length: 7 }, (_, i) => { const u = i / 6, x = .15 - .31 * u, y = Math.max(-.04, Math.min(alto, alto - (alto - .03) * u ** 1.15 + b * S(PI * Math.min(1, u * 1.2)))); return [x, y, frente(x, y) + .006 * (n % 3) + .004] })
    tr.add(rollo(pts, .016 + .008 * ((n * 7) % 3) / 2, m, n * 1.7))
  }
  // el pano que cae por delante y por detras del hombro
  for (const lado of [1, -1]) tr.add(caida(m, (u, v) => { const x = .07 + u * (.15 + .03 * v), y = alto + .035 - v * (lado > 0 ? .5 : .6) - .02 * u, r = frente(Math.min(x, radio(y) * .9), y), pliegue = .016 * S(u * PI * 7 + v * 2) * (.3 + v); return [x, y, lado * (r + .008 + pliegue)] }))
  tr.add(rollo([[.16, alto - .03, frente(.1, alto) - .01], [.15, alto + .045, 0], [.16, alto - .03, -frente(.1, alto) + .01]], .048, m))
  for (const x of [-.072, .05]) tr.add(rollo(Array.from({ length: 6 }, (_, i) => { const y = -.02 + i / 5 * alto; return [x, y, frente(x, y) - .012] }), .012, purpura))
  tr.add(rollo(Array.from({ length: 6 }, (_, i) => { const y = .06 + i / 5 * (alto - .06), x = .07; return [x, y, frente(x, y) + .032] }), .009, purpura))
  // abajo: sentado cubre los muslos; de pie llega a los tobillos
  const sentado = ['sentado', 'escribe'].includes(q.hace), r0 = Math.max(P[1]?.[0] ?? .16, .15) * 1.12, ancho = Math.max(K.sp + K.pierna[2] * 1.5, r0)
  if (sentado) {
    const largo = K.pierna[0] * 1.02
    cad.add(caida(m, (u, v) => { const a = (u * 2 - 1) * PI * .62, z = -.02 + v * largo, pl = 1 + .045 * S(u * PI * 9 + v * 3) * (.4 + v); return [S(a) * ancho * 1.08 * pl, C(a) * (K.pierna[2] * 1.55) * pl + .02, z] }))
    cad.add(caida(m, (u, v) => { const a = (u * 2 - 1) * PI * .62, pl = 1 + .09 * S(u * PI * 11) * v; return [S(a) * ancho * 1.08 * pl, C(a) * K.pierna[2] * 1.55 * pl * (1 - v) + .02 - v * K.cad * .6, largo - .07 * v + .075 * S(u * PI * 9) ** 2 * v * .5 + C(a) * .05 * (1 - v) - .02] }))
  } else {
    const L = K.cad * .9, t0 = Math.max(P[2][0], .12) * 1.08, t1 = Math.max(t0 * 1.32, (K.sp + K.pierna[2]) * 1.3)
    cad.add(caida(m, (u, v) => { const a = u * 2 * PI, r = (t0 * 1.12 + (t1 * 1.1 - t0 * 1.12) * Math.min(1, v * 2.2)) * (1.02 + .06 * v * S(u * PI * 28) + .02 * S(u * PI * 14 + v * 5)); return [S(a) * r, .08 - v * L, C(a) * r] }, 112, 16))
  }
}
/** Hojas alrededor de la cabeza, abierta por delante. */
export function laurel({ K, cab, cy }) {
  const [a, b, d] = K.cab, verde = [mat('#2f6b1d', { r: .5 }), mat('#4c8c28', { r: .5 })], y = cy + b * .46, k = .93
  for (const m of verde) m.side = T.DoubleSide
  const v = [], ix = []; for (let i = 0; i <= 8; i++) { const u = i / 8, w = .26 * S(PI * u ** .8), z = .18 * S(PI * u); v.push(u, z + w * .35, -w, u, z, 0, u, z + w * .35, w) }
  for (let i = 0; i < 8; i++) for (const j of [0, 1]) { const n = i * 3 + j; ix.push(n, n + 3, n + 4, n, n + 4, n + 1) }
  const hoja = new T.BufferGeometry(); hoja.setAttribute('position', new T.Float32BufferAttribute(v, 3)); hoja.setIndex(ix); hoja.computeVertexNormals()
  const aro = t => new T.Vector3(S(t) * a * k, y + C(t) * b * .1, C(t) * d * k)
  for (const lado of [-1, 1]) for (let i = 0; i < 20; i++) {
    const t = lado * (PI - .15 - i / 20 * (PI - .55)), p = aro(t), dir = aro(t - lado * .1).sub(p).normalize(), fuera = new T.Vector3(p.x, 0, p.z).normalize()
    for (const s of [-1, 1]) {
      const e = dir.clone().addScaledVector(fuera, .15).add(new T.Vector3(0, s * (.45 + .2 * S(i * 3)), 0)).normalize(), cara = fuera.clone().addScaledVector(e, -fuera.dot(e)).normalize()
      const o = pon(hoja, verde[(i + (s > 0)) % 2]); o.position.copy(p).addScaledVector(fuera, .004); o.scale.setScalar(a * .42); o.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(e, cara, e.clone().cross(cara))); cab.add(o)
    }
  }
}
/** Casco de gladiador: cupula, ala, rejilla delante y cresta. Sin cara, es lo que dice hacia donde mira. */
export function casco({ K, cab, cy }) {
  const [a, b, d] = K.cab, m = mat('#b08a3e', { m: .8, r: .32 }), osc = mat('#1b140c', { r: .6 }), rojo = mat('#8c1f1f', { r: .8 }), g = new T.Group(); g.position.set(0, cy, 0)
  m.side = T.DoubleSide
  const cupula = pon(new T.SphereGeometry(1, 36, 18, 0, 2 * PI, 0, PI * .5), m, 0, b * .12); cupula.scale.set(a * 1.14, b * 1.08, d * 1.14); g.add(cupula)
  const ala = pon(new T.TorusGeometry(1, .09, 10, 44), m, 0, b * .13); ala.rotation.x = PI / 2; ala.scale.set(a * 1.26, d * 1.26, a * 1.1); g.add(ala)
  const nuca = pon(new T.CylinderGeometry(1, 1.12, b * .95, 30, 1, true, PI * .42, PI * 1.16), m, 0, -b * .34); nuca.scale.set(a * 1.1, 1, d * 1.1); g.add(nuca)
  const visor = pon(new T.CylinderGeometry(1, .92, b * .9, 30, 1, true, -PI * .36, PI * .72), osc, 0, -b * .32); visor.scale.set(a * 1.08, 1, d * 1.1); g.add(visor)
  for (const t of [-.3, -.15, 0, .15, .3]) g.add(pon(new T.CylinderGeometry(a * (t ? .04 : .07), a * (t ? .04 : .07), b * .9, 8), m, S(PI * t) * a * 1.09, -b * .32, C(PI * t) * d * 1.11))
  const barra = pon(new T.TorusGeometry(1, .05, 8, 30, PI * .72), m, 0, -b * .26); barra.rotation.set(PI / 2, 0, PI * .14); barra.scale.set(a * 1.11, d * 1.13, a); g.add(barra)
  const cresta = pon(new T.TorusGeometry(1, .14, 10, 30, PI * .9), rojo, 0, b * .2); cresta.rotation.set(0, PI / 2, PI * .05); cresta.scale.set(d * 1.12, b * 1.18, a * .9); g.add(cresta)
  cab.add(g)
}
