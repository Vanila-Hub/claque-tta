// Lo que asoma pegado a la camara: con algo cerca, algo en medio y algo al fondo, la imagen deja de ser plana. Va en las esquinas de abajo, nunca encima de la cara ni del subtitulo.
import * as T from 'three'
import { azar, forma, mat } from './util.js'
const PI = Math.PI, VERDE = { campo: '#3f8f35', bosque: '#2c6b3a', pueblo: '#4a8f3c', playa: '#3a9a58', ciudad: '#3c7d45', habitacion: '#3f8a4c', oficina: '#3f8a4c', submarino: '#1f8f72' }, ROCA = { desierto: '#b9793f', luna: '#8d9097', montana: '#7f8ea3' }
const hoja = (l, w) => { const s = new T.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(w, l * .45, 0, l); s.quadraticCurveTo(-w, l * .45, 0, 0); const g = new T.ShapeGeometry(s, 10), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, .35 * p.getY(i) ** 2 / l - Math.abs(p.getX(i)) * .4); g.computeVertexNormals(); return g }
/** Un grupo que sigue a la camara, o nada si ese sitio no lo pide. */
export function cerca(m) {
  if (m.encima || m.gris || m.dibujo === 'barrio' && !['campo', 'bosque'].includes(m.lugar) || m.semilla % 3 === 2) return null
  const r = azar('cerca' + m.lugar + m.semilla), g = new T.Group(), L = [], lado = m.semilla % 2 ? 1 : -1, esquina = (x, y, k = 1) => { const e = new T.Group(); e.userData.en = [x, y, k]; g.add(e); L.push(e); return e }
  if (VERDE[m.lugar]) for (const s of [lado, -lado]) { const e = esquina(s * 1.02, -1.06, s === lado ? 1 : .7), n = 7; for (let i = 0; i < n; i++) { const c = new T.Color(VERDE[m.lugar]).multiplyScalar(.6 + .5 * r()), o = forma(hoja(.5 + .35 * r(), .1 + .05 * r()), mat(c, { dos: true, r: .7 })); o.rotation.set(-.2 + .5 * r(), .6 * (r() - .5), (i / (n - 1) - .5) * 2.1 + s * .25); e.add(o) } }
  else if (ROCA[m.lugar]) for (const s of [lado, -lado]) { const e = esquina(s * 1.05, -1.1, s === lado ? 1 : .6); for (let i = 0; i < 3; i++) { const o = forma(new T.DodecahedronGeometry(.2 + .13 * r(), 0), mat(new T.Color(ROCA[m.lugar]).multiplyScalar(.6 + .3 * r()), { r: 1, plano: true }), (i - 1) * .22, .04 * i, -.1 * i); o.rotation.set(r() * 3, r() * 3, r() * 3); e.add(o) } }
  else if (m.lugar === 'estadio' || m.lugar === 'cancha') for (const s of [-1, 1]) { const e = esquina(s * .82, -1.12), c = mat(['#7a1f2b', '#1f3a7a'][s > 0 ? 1 : 0]), piel = mat(['#8a5a3c', '#d9a077'][s > 0 ? 1 : 0]); const cu = forma(new T.CapsuleGeometry(.2, .2, 6, 16), c, 0, -.1, 0); cu.scale.set(1.25, 1, .8); e.add(cu, forma(new T.SphereGeometry(.13, 20, 16), piel, 0, .24, 0), forma(new T.SphereGeometry(.137, 20, 16, 0, 7, 0, 1.7), mat('#2a1c16'), 0, .255, .005)) }
  else if (m.lugar === 'ring') { const e = esquina(0, -.9), o = forma(new T.CylinderGeometry(.045, .045, 6, 16), mat('#c5252f', { r: .5 })); o.rotation.z = PI / 2 + lado * .035; e.add(o) }
  else return null
  g.traverse(o => { o.castShadow = o.receiveShadow = false; o.frustumCulled = false; o.userData.hecho = true }); const h = new T.Vector3()
  return { g, pon(cam, t) { const d = .8, al = Math.tan(cam.fov * PI / 360) * d, an = al * cam.aspect; cam.updateMatrixWorld(); g.position.copy(cam.position); g.quaternion.copy(cam.quaternion); L.forEach((e, i) => { const [x, y, k] = e.userData.en; h.set(x * an, y * al, -d); e.position.copy(h); e.scale.setScalar(k * al * .95); e.rotation.z = .035 * Math.sin(t * 1.1 + i * 2) }) } }
}
