// Detector de choques: que piezas se meten dentro de otras, y cuanto. Cada pieza se reparte en puntos de su superficie y se mira cuales caen dentro de los solidos de las demas.
// La hondura la da `geometry.userData.sol` si la pieza lo trae (taller/piezas.js); si no, se saca de cajas, cilindros y perfiles extruidos. `flojo` (liquidos, granos, luz) no cuenta.
import * as T from 'three'
const CEL = 1, cache = new WeakMap(), llave = (x, y, z) => x + 512 + (y + 512) * 1024 + (z + 512) * 1048576
/** Puntos repartidos por la superficie, uno cada cuarto de unidad ya a escala. */
function puntos(g, esc) {
  const k = cache.get(g); if (k?.esc === esc) return k.f
  const p = g.attributes.position, ix = g.index, n = ix ? ix.count : p.count, a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), v = new Set(), r = [], q = 4 * esc
  for (let i = 0; i < n; i += 3) { const s = j => ix ? ix.getX(i + j) : i + j; a.fromBufferAttribute(p, s(0)); b.fromBufferAttribute(p, s(1)); c.fromBufferAttribute(p, s(2)); const l = Math.max(a.distanceTo(b), b.distanceTo(c), c.distanceTo(a)) * esc, m = Math.min(24, Math.max(1, Math.ceil(l / .5))); for (let u = 0; u <= m; u++) for (let w = 0; w <= m - u; w++) { const x = a.x + (b.x - a.x) * u / m + (c.x - a.x) * w / m, y = a.y + (b.y - a.y) * u / m + (c.y - a.y) * w / m, z = a.z + (b.z - a.z) * u / m + (c.z - a.z) * w / m, key = (Math.round(x * q) + 4096) * 67108864 + (Math.round(y * q) + 4096) * 8192 + Math.round(z * q) + 4096; if (!v.has(key)) { v.add(key); r.push(x, y, z) } } }
  const f = Float32Array.from(r); cache.set(g, { esc, f }); return f
}
const dPoli = (x, y, P) => { let d = 1e9, den = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if (a.y > y !== b.y > y && x < (b.x - a.x) * (y - a.y) / (b.y - a.y) + a.x) den = !den; const ex = b.x - a.x, ey = b.y - a.y, t = Math.max(0, Math.min(1, ((x - a.x) * ex + (y - a.y) * ey) / (ex * ex + ey * ey || 1))); d = Math.min(d, Math.hypot(x - a.x - ex * t, y - a.y - ey * t)) } return den ? d : -d }
function solido(g) {
  g.boundingBox ?? g.computeBoundingBox(); if (g.userData.sol !== undefined) return g.userData.sol
  const b = g.boundingBox, caja = (x, y, z) => Math.min(x - b.min.x, b.max.x - x, y - b.min.y, b.max.y - y, z - b.min.z, b.max.z - z); let f = null
  if (g.type === 'ExtrudeGeometry' && g.parameters?.shapes) { const L = [].concat(g.parameters.shapes).map(s => ({ c: s.getPoints(24), h: s.holes.map(o => o.getPoints(24)) })); f = (x, y, z) => { const k = caja(x, y, z); if (k <= 0) return k; let m = -1; for (const s of L) { let d = dPoli(x, y, s.c); for (const h of s.h) d = Math.min(d, -dPoli(x, y, h)); m = Math.max(m, d) } return Math.min(k, m) } }
  else if (/Box/.test(g.type) || g.constructor.name.includes('Box')) f = caja
  else if (g.type === 'CylinderGeometry') { const s = b.getSize(new T.Vector3()), e = Math.abs(s.x - s.y) < 1e-3 ? 'z' : Math.abs(s.x - s.z) < 1e-3 ? 'y' : 'x', [p, q] = 'xyz'.replace(e, ''), r = s[p] / 2, m = b.getCenter(new T.Vector3()); f = (x, y, z) => { const v = { x, y, z }; return Math.min(caja(x, y, z), r - Math.hypot(v[p] - m[p], v[q] - m[q])) } }
  g.userData.sol = f; return f
}
/** piezas: {nombre: objeto}. Devuelve [{a, b, hondo, n, donde}] de las que se meten mas de `min`. `valen(a, b)`: parejas que no se miran. */
export function choques(piezas, { min = .15, valen = () => false } = {}) {
  const raices = new Map(Object.entries(piezas).map(([k, o]) => [o, k])), D = {}, M4 = new T.Matrix4(), v = new T.Vector3()
  const seVe = o => { for (; o; o = o.parent) if (!o.visible) return false; return true }
  for (const o of raices.keys()) o.updateWorldMatrix(true, true) // sin pintar, three no las coloca solo
  for (const [o, nom] of raices) {
    if (!seVe(o)) continue; const d = D[nom] = { rej: new Map(), sol: [], caja: new T.Box3() }
    const anda = m => {
      if (!m.visible || m.userData.flojo || m !== o && raices.has(m)) return
      const mt = [].concat(m.material ?? [])[0]
      if (m.isMesh && m.geometry.userData.sol !== null && mt.colorWrite !== false && !mt.isShaderMaterial && !(mt.isMeshBasicMaterial && mt.toneMapped === false) && (!mt.transparent || mt.userData.cristal) && !mt.alphaTest) {
        const g = m.geometry, S_ = solido(g), N = m.isInstancedMesh ? m.count : 1
        for (let i = 0; i < N; i++) {
          if (m.isInstancedMesh) { m.getMatrixAt(i, M4); M4.premultiply(m.matrixWorld) } else M4.copy(m.matrixWorld)
          const e = M4.getMaxScaleOnAxis(), bb = g.boundingBox.clone().applyMatrix4(M4); d.caja.union(bb); if (S_) d.sol.push({ f: S_, inv: M4.clone().invert(), bb, e })
          const p = puntos(g, +e.toPrecision(4)); for (let k = 0; k < p.length; k += 3) { v.set(p[k], p[k + 1], p[k + 2]); if (S_ && g.type === 'LatheGeometry' && S_(v.x, v.y, v.z) === -1) continue; v.applyMatrix4(M4); const key = llave(Math.floor(v.x / CEL), Math.floor(v.y / CEL), Math.floor(v.z / CEL)); let c = d.rej.get(key); if (!c) d.rej.set(key, c = []); c.push(v.x, v.y, v.z) }
        }
      }
      for (const h of m.children) anda(h)
    }
    anda(o)
  }
  const R = [], N = Object.keys(D), q = new T.Vector3()
  for (const a of N) for (const b of N) {
    if (a === b || valen(a, b)) continue; const A = D[a], B = D[b]; if (!A.caja.intersectsBox(B.caja)) continue
    let hondo = 0, n = 0, donde = null
    for (const s of B.sol) {
      if (!s.bb.intersectsBox(A.caja)) continue; const lo = s.bb.min.clone().max(A.caja.min), hi = s.bb.max.clone().min(A.caja.max)
      for (let i = Math.floor(lo.x / CEL); i <= Math.floor(hi.x / CEL); i++) for (let j = Math.floor(lo.y / CEL); j <= Math.floor(hi.y / CEL); j++) for (let k = Math.floor(lo.z / CEL); k <= Math.floor(hi.z / CEL); k++) { const c = A.rej.get(llave(i, j, k)); if (c) for (let w = 0; w < c.length; w += 3) { q.set(c[w], c[w + 1], c[w + 2]).applyMatrix4(s.inv); const h = s.f(q.x, q.y, q.z) * s.e; if (h > min) { n++; if (h > hondo) { hondo = h; donde = [c[w], c[w + 1], c[w + 2]].map(z => +z.toFixed(1)) } } } }
    }
    if (n) R.push({ a, b, hondo: +hondo.toFixed(2), n, donde })
  }
  return R
}
