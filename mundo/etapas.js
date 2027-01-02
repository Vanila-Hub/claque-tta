// "De esto a esto": el mismo plano ganando calidad en ocho pasos. Aqui se le quita a la escena lo que aun no ha llegado, y se pinta el rotulo de cada paso.
import * as T from 'three'
const PASOS_ = [['Modelado', 'Las formas, sin nada más'], ['Color', 'Un color liso en cada pieza'], ['Texturas', 'Piedra, arena y madera'], ['Materiales', 'Metal, brillo y relieve'], ['Luz', 'Sombras, fuego y niebla'], ['Vida', 'La gente entra en escena'], ['Ambiente', 'Polvo, humo y clima'], ['Acabado', 'Resplandor y desenfoque']]
const FU = 'Montserrat, sans-serif'
/** Deja la escena e como estaria en el paso k (1 a 8). La camara no cambia: es la misma en los ocho. */
export function quita(e, k) {
  const sc = e.sc, cu = e.cu.material.uniforms
  if (k < 8) {
    const gris = new T.MeshStandardMaterial({ color: '#b9bbbf', roughness: 1, flatShading: true }), ya = new Map(), cambia = m => {
      if (k >= 5 || !m?.isMeshStandardMaterial) return m
      if (!ya.has(m)) { const n = m.clone(); n.onBeforeCompile = m.onBeforeCompile; if (k < 3) { n.map = null; n.flatShading = true } if (k < 4) { n.bumpMap = null; n.roughness = 1; n.metalness = 0; n.emissive.set('#000000') } ya.set(m, n) }
      return ya.get(m)
    }
    sc.traverse(o => { if (o === e.cu || !o.isMesh) return; if (k === 1) { if ([o.material].flat().some(m => m.transparent)) { o.visible = false; return } o.material = gris; if (o.isInstancedMesh) o.instanceColor = null } else o.material = Array.isArray(o.material) ? o.material.map(cambia) : cambia(o.material) })
  }
  if (k === 1) { cu.a.value.set('#d5d8dd'); cu.b.value.set('#eceef0') }
  if (k < 5) { cu.k.value = cu.q.value = 0; sc.fog = null; sc.environmentIntensity = .15; const luces = []; sc.traverse(o => { if (o.isPointLight) luces.push(o); if (o.isDirectionalLight) { o.castShadow = false; o.color.set('#ffffff'); o.intensity = o === e.sol ? 1.1 : .25 } if (o.isHemisphereLight) { o.color.set('#ffffff'); o.groundColor.set('#a8a8a8'); o.intensity = 1.7 } }); luces.forEach(l => { l.visible = false }) }
  const st = e.st; if (k < 5 && st.faroles) st.faroles.visible = false; if (k < 6 && st.trafico) st.trafico.visible = false; if (k < 7 && st.ambiente) st.ambiente.visible = false
  if (k > 1 && k < 5 && st.dia) { cu.a.value.set(st.dia[0]); cu.b.value.set(st.dia[1]) }
  if (k < 6) { for (const g of [...e.gente, ...(e.vecinos ?? [])]) g.w.visible = false; for (const c of e.st.coches ?? []) c.visible = false }
  if (k < 7) for (const x of e.e) x.o.visible = false
}
const caja = (cx, x, y, w, h, r, c) => { cx.fillStyle = c; cx.beginPath(); cx.roundRect(x, y, w, h, r); cx.fill() }
const escribe = (cx, t, x, y, tam, peso, c) => { cx.font = `${peso} ${tam}px ${FU}`; cx.fillStyle = c; cx.fillText(t, x, y) }
/** La tarjeta de cristal del paso, con sus ocho puntos arriba. */
export function tarjeta(cx, W, H, k, t, pasos = PASOS_, alto) {
  const U = Math.min(W, H) / 1080, f = 1 - (1 - Math.min(1, t / .3)) ** 3, [nombre, que] = pasos[k - 1]
  cx.save(); cx.textAlign = 'center'; cx.textBaseline = 'middle'
  const paso = 30 * U, ancho = paso * 7 + 34 * U, y = H * (W < H ? .14 : .08)
  caja(cx, W / 2 - ancho / 2 - 24 * U, y - 24 * U, ancho + 48 * U, 48 * U, 24 * U, 'rgba(15,18,28,.6)')
  for (let i = 0, x = W / 2 - ancho / 2; i < 8; i++) { const w = i === k - 1 ? 40 * U : 10 * U; caja(cx, x, y - 5 * U, w, 10 * U, 5 * U, i < k ? '#fff' : 'rgba(255,255,255,.4)'); x += w + (paso - 10 * U) }
  cx.globalAlpha = f; cx.translate(W / 2, H * (alto || (W < H ? .6 : .74)) + (1 - f) * 30 * U)
  cx.font = `800 ${76 * U}px ${FU}`; const a = Math.max(cx.measureText(nombre).width, 600 * U) + 90 * U
  caja(cx, -a / 2, -105 * U, a, 210 * U, 40 * U, 'rgba(255,255,255,.82)')
  escribe(cx, `Paso ${k} de 8`, 0, -66 * U, 28 * U, 600, '#5a6070'); escribe(cx, nombre, 0, -4 * U, 76 * U, 800, '#14171f'); escribe(cx, que, 0, 64 * U, 32 * U, 600, '#3a404e')
  cx.restore()
}
/** Antes a la izquierda y despues a la derecha, con la barra que va y viene. */
export function compara(cx, W, H, antes, t, mudo) {
  const U = Math.min(W, H) / 1080, x = W * (mudo ? .5 : .5 + .34 * Math.sin(t * 1.7)), y = H * .6
  cx.save(); cx.drawImage(antes, 0, 0, x, H, 0, 0, x, H)
  cx.fillStyle = '#fff'; cx.fillRect(x - 3 * U, 0, 6 * U, H); cx.beginPath(); cx.arc(x, H * .48, 34 * U, 0, 7); cx.fill()
  cx.textBaseline = 'middle'; cx.textAlign = 'center'; escribe(cx, '‹ ›', x, H * .48, 40 * U, 800, '#14171f')
  cx.shadowColor = 'rgba(0,0,0,.75)'; cx.shadowBlur = 24 * U
  if (!mudo) { escribe(cx, 'De esto', W * .26, y, 72 * U, 800, '#fff'); escribe(cx, 'a esto', W * .76, y, 72 * U, 800, '#ffd23f') }
  cx.restore()
}
/** Con que esta hecho, arriba, al empezar. */
export function firma(cx, W, H) {
  const U = Math.min(W, H) / 1080, y = H * .12
  cx.save(); cx.textAlign = 'center'; cx.textBaseline = 'middle'
  caja(cx, W / 2 - 260 * U, y - 40 * U, 520 * U, 80 * U, 40 * U, 'rgba(15,18,28,.72)'); escribe(cx, 'Claude  +  Clipper', W / 2, y, 40 * U, 800, '#fff')
  caja(cx, W / 2 - 220 * U, y + 56 * U, 440 * U, 56 * U, 28 * U, 'rgba(15,18,28,.55)'); escribe(cx, 'Todo dibujado por código', W / 2, y + 84 * U, 28 * U, 600, '#fff')
  cx.restore()
}
/** El final: la pregunta y los ocho pasos en dos columnas. */
export function repaso(cx, W, H, pasos = PASOS_, t) {
  const U = Math.min(W, H) / 1080, f = 1 - (1 - Math.min(1, t / .35)) ** 3
  cx.save(); cx.globalAlpha = f; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.shadowColor = 'rgba(0,0,0,.8)'; cx.shadowBlur = 24 * U
  escribe(cx, '¿Qué paso lo ha', W / 2, H * .17, 76 * U, 800, '#fff'); escribe(cx, 'cambiado más?', W / 2, H * .17 + 90 * U, 76 * U, 800, '#fff'); cx.shadowBlur = 0
  pasos.forEach(([n], i) => { const x = W * (i < 4 ? .27 : .73), y = H * .58 + (i % 4) * 88 * U, w = W * .41; caja(cx, x - w / 2, y - 36 * U, w, 72 * U, 36 * U, 'rgba(255,255,255,.85)'); escribe(cx, `${i + 1}  ${n}`, x, y, 31 * U, 800, '#14171f') })
  cx.restore()
}
