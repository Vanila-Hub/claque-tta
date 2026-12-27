// Textos, subtitulos y graficos HTML. Todo depende solo de t, para que vista previa y exportacion coincidan.
import { enlaces } from '../nucleo/mundo.js'
import { fin, suave } from '../nucleo/tiempo.js'
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sal = p => 1 - (1 - cl(p)) ** 3
let Motor, trae // el motor 3D pesa: solo se carga si el video tiene escenas en 3D
export const cargaMundo = () => trae ??= import('./mundo.js').then(m => { Motor = m.motor })
/** Palabras de una en una, sin dejar sola a "a", "un" o "se": esas van con la siguiente. */
export const sueltas = w => { const L = []; for (let i = 0; i < w.length; i++) { const u = L.at(-1); if (u && u.x.length <= 3 && u.n < 3 && (u.x + w[i]).length <= 13 && !/[.,;:!?…]$/.test(u.x)) { u.x += ' ' + w[i]; u.n++ } else L.push({ i, x: w[i], n: 1 }) } return L }
export class Graficos {
  constructor(raiz) { this.raiz = raiz; this.mapa = new Map() }
  proyecto(p) {
    this.p = p; this.u = Math.sqrt(p.ancho * p.alto / 2073600); Object.assign(this.raiz.style, { width: p.ancho + 'px', height: p.alto + 'px' })
    const vis = new Set(), orden = p.pistas.filter(k => k.tipo === 'grafico' && !k.oculta).map(k => k.id)
    const W = p.clips.filter(c => c.mundo).sort((a, b) => a.pista < b.pista ? -1 : a.pista > b.pista ? 1 : a.inicio - b.inicio), G = []; for (const c of W) { const u = G.at(-1)?.at(-1); u && u.pista === c.pista && Math.abs(u.inicio + u.dur - c.inicio) < .02 ? G.at(-1).push(c) : G.push([c]) } this.paso = new Map(G.flatMap(L => { const e = enlaces(L.map(c => c.mundo)); return L.map((c, i) => [c.id, { ...c.mundo, enlace: e[i] }]) })) // el gesto con el que se pasa de una escena a la que la toca
    for (const c of p.clips) { const z = orden.indexOf(c.pista); if (z < 0) continue; vis.add(c.id); if (c.mundo && !Motor) cargaMundo().then(() => this.alCargar?.()).catch(e => console.error('Motor 3D:', e)); const clave = JSON.stringify([c, z, p.ancho, p.alto, c.mundo && this.k]); let m = this.mapa.get(c.id); if (m?.clave !== clave) { m?.host.remove(); m = this.montar(c, z); m.clave = clave; this.mapa.set(c.id, m) } }
    for (const [id, m] of this.mapa) if (!vis.has(id)) { m.host.remove(); this.mapa.delete(id) }
  }
  montar(c, z) {
    const host = document.createElement('div'); host.style.cssText = `position:absolute;inset:0;z-index:${z};visibility:hidden;contain:strict`; const r = host.attachShadow({ mode: 'open' }); this.raiz.append(host); const m = { c, host, r }
    if (c.tipo === 'html') { r.innerHTML = `<style>:host{--ancho:${this.p.ancho}px;--alto:${this.p.alto}px;--u:${this.u}px;--dur:${c.dur}s;font-family:Montserrat,sans-serif;color:#fff}*{box-sizing:border-box}${c.css ?? ''}</style>${c.mundo ? '<canvas style="position:absolute;inset:0;width:100%;height:100%"></canvas>' : ''}<div style="position:absolute;inset:0">${c.html}</div>`; if (c.mundo) { const k = this.k ?? Math.min(1, 660 / Math.min(this.p.ancho, this.p.alto)); m.cv = r.querySelector('canvas'); m.cv.width = Math.round(this.p.ancho * k); m.cv.height = Math.round(this.p.alto * k) } r.querySelectorAll('script,iframe,object,embed,link').forEach(e => e.remove()); return m }
    const V = this.p.alto > this.p.ancho, sub = c.tipo === 'subtitulos', e = { fuente: 'Montserrat', tam: sub ? (V ? 68 : 54) : 96, color: '#ffffff', peso: sub ? 600 : 800, alinear: 'centro', x: .5, y: sub ? (V ? .74 : .9) : .5, ancho: .86, sombra: true, separacion: 0, interlinea: 1.12, destacado: '#ffd54a', ...c.estilo }; m.e = e
    const al = { izquierda: 'left', centro: 'center', derecha: 'right' }[e.alinear] ?? 'center', d = document.createElement('div'), tx = al === 'left' ? 0 : al === 'right' ? -100 : -50
    d.style.cssText = `position:absolute;left:${e.x * 100}%;top:${e.y * 100}%;transform:translate(${tx}%,-50%);width:max-content;max-width:${e.ancho * 100}%;text-align:${al};white-space:pre-line;text-wrap:balance`; d.style.fontFamily = `"${e.fuente}",Montserrat,sans-serif`; Object.assign(d.style, { fontWeight: e.peso, color: e.color, lineHeight: e.caja ? Math.max(1.46, e.interlinea) : e.interlinea, letterSpacing: e.separacion + 'em', textTransform: e.mayusculas ? 'uppercase' : 'none' })
    if (e.sombra && !e.caja) d.style.textShadow = `0 ${2 * this.u}px ${18 * this.u}px rgba(0,0,0,.55),0 0 ${3 * this.u}px rgba(0,0,0,.35)`; if (e.borde) { d.style.webkitTextStroke = `${e.borde * 2 * this.u}px #000`; d.style.paintOrder = 'stroke fill' }
    const st = document.createElement('style'); st.textContent = '.p{display:inline-block;white-space:pre;line-height:1.12;position:relative;z-index:1}.caja{border-radius:.16em;padding:.1em .34em .14em;-webkit-box-decoration-break:clone;box-decoration-break:clone}.ante{display:block;font-size:.36em;font-weight:600;letter-spacing:.2em;margin-bottom:.5em}'; r.append(st, d); m.d = d; m.ajustar = () => { let t = e.tam; const mx = this.p.ancho * e.ancho; do { d.style.fontSize = t * this.u + 'px'; t *= .94 } while (d.scrollWidth > mx + 1 && t > 10) }
    m.palabras = (txt, on) => { d.replaceChildren(); if (c.antetitulo && !sub) { const a = document.createElement('span'); a.className = 'ante'; a.textContent = c.antetitulo; d.append(a) } const w = document.createElement('span'); if (e.caja) { w.className = 'caja'; w.style.background = e.caja } d.append(w); m.w = txt.split(/(\s+)/).filter(Boolean).map(s => { if (/^\s+$/.test(s)) { w.append(s); return null } const p = document.createElement('span'); p.className = 'p'; p.textContent = s; w.append(p); return p }).filter(Boolean); if (on != null) m.w.forEach((p, i) => p.style.color = i === on ? e.destacado : ''); m.ajustar() }
    if (!sub) m.palabras(c.texto); return m
  }
  /** Caja que ocupa cada texto, de 0 a 1 del cuadro. En subtitulos, la de todas sus lineas juntas y el segundo de la que mas sobresale. */
  medidas() {
    const R = this.raiz.getBoundingClientRect(), r = []
    for (const m of this.mapa.values()) {
      if (!m.d) continue; const c = m.c, sub = c.tipo === 'subtitulos', L = sub ? c.lineas.flatMap(l => { const w = l[2].split(/\s+/); return c.modo === 'una' ? sueltas(w).map(g => [l[0], g.x]) : c.modo === 'palabra' ? w.map((_, i) => i % 3 ? null : [l[0], w.slice(i, i + 3).join(' ')]).filter(Boolean) : [[l[0], l[2]]] }) : [[0, null]], b = { x0: 9, y0: 9, x1: -9, y1: -9 }; let peor = -9, l0 = 0
      const tf = m.d.style.transform; m.d.style.transform = tf.match(/translate\([^)]*\)/)[0]
      for (const [l, x] of L) { if (sub) m.palabras(x); const q = m.d.getBoundingClientRect(), k = { x0: (q.left - R.left) / R.width, y0: (q.top - R.top) / R.height, x1: (q.right - R.left) / R.width, y1: (q.bottom - R.top) / R.height }, s = Math.max(-k.x0, -k.y0, k.x1 - 1, k.y1 - 1); if (s > peor) { peor = s; l0 = l } b.x0 = Math.min(b.x0, k.x0); b.y0 = Math.min(b.y0, k.y0); b.x1 = Math.max(b.x1, k.x1); b.y1 = Math.max(b.y1, k.y1) }
      m.d.style.transform = tf; m.q = m.t0 = null; if (L.length) r.push({ id: c.id, l: l0, x: m.e.x, y: m.e.y, tam: m.e.tam, ...b })
    }
    return r
  }
  /** Pinta el instante t. Devuelve una clave: si no cambia, la imagen tampoco. */
  pintar(t) {
    let k = ''
    for (const m of this.mapa.values()) {
      const c = m.c, l = t - c.inicio, on = l >= -1e-6 && t < fin(c) - 1e-6; m.host.style.visibility = on ? 'visible' : 'hidden'; if (!on) continue
      if (m.cv) { const q = l.toFixed(4); if (Motor && m.q !== q + this.paso.get(c.id)?.enlace) { m.q = q + this.paso.get(c.id)?.enlace; try { Motor().pinta(this.paso.get(c.id) ?? c.mundo, c.dur, l, m.cv) } catch (e) { if (!m.mal) console.error('Escena 3D:', e); m.mal = true; const g = m.cv.getContext('2d'), d = g.createLinearGradient(0, 0, 0, m.cv.height); d.addColorStop(0, '#1b2a55'); d.addColorStop(1, '#5a3b7a'); g.fillStyle = d; g.fillRect(0, 0, m.cv.width, m.cv.height) } } k += `|${!!Motor}${q}${this.paso.get(c.id)?.enlace}` }
      if (c.tipo === 'html') { const A = m.r.getAnimations(); for (const a of A) { a.pause(); a.currentTime = l * 1000 } k += `|${c.id}:${A.length && !c.estatico ? l.toFixed(4) : 0}`; continue }
      if (c.tipo === 'subtitulos') {
        const L = c.lineas.find(([a, b]) => l >= a && l < b); let s = '', on = null, ini = null
        if (L) { s = L[2]; if (c.modo && c.modo !== 'normal') { const w = s.split(/\s+/); let i = 0; if (L[3]) while (i < w.length - 1 && l >= L[3][i + 1]) i++; else { const tot = w.reduce((a, x) => a + x.length + 2, 0); let q = (l - L[0]) / (L[1] - L[0]) * tot; while (i < w.length - 1 && q > w[i].length + 2) q -= w[i++].length + 2 } if (c.modo === 'palabra') { const g = Math.floor(i / 3) * 3; s = w.slice(g, g + 3).join(' '); on = i - g } else if (c.modo === 'una') { const g = sueltas(w).findLast(g => g.i <= i); i = g.i; s = g.x.replace(/^[¿¡"«(]+|[.,;:"»)…]+$/g, '') || g.x; on = 0 } else on = i; ini = L[3]?.[i] ?? null } }
        const q = s + '#' + on; if (m.q !== q) { m.q = q; m.palabras(s, on) } m.d.style.visibility = s ? 'inherit' : 'hidden'; let z = 1
        if (s && (['pop', 'caja', 'una'].includes(c.modo))) { if (m.t0 !== q) { m.t0 = q; m.ini = ini } const e = cl((l - (c.modo !== 'caja' ? ini ?? L[0] : L[0])) / (c.modo === 'una' ? .11 : .16)); z = c.modo === 'una' ? .8 + .2 * sal(e) : c.modo === 'pop' ? 1 + .16 * Math.sin(e * Math.PI) * (1 - e * .3) : .86 + .14 * sal(e); if (c.modo === 'pop') m.w.forEach((p, i) => p.style.transform = i === on ? `scale(${z})` : ''); else { m.d.style.transform = m.d.style.transform.replace(/ scale.*$/, '') + ` scale(${z})`; if (c.modo === 'caja') m.w.forEach((p, i) => { p.style.background = i === on ? m.e.destacado : ''; p.style.color = i === on ? '#0b0c0d' : ''; p.style.boxShadow = i === on ? `0 0 0 .1em ${m.e.destacado}` : ''; p.style.borderRadius = '.08em'; p.style.textShadow = i === on ? 'none' : '' }) } }
        k += `|${c.id}:${q}:${z.toFixed(3)}`; continue
      }
      const a = { entra: 'fundido', sale: 'fundido', dur: .4, ...c.animacion }, D = Math.min(a.dur, c.dur / 2), pe = a.entra === 'ninguna' ? 1 : cl(l / D), ps = a.sale === 'ninguna' ? 1 : cl((c.dur - l) / D), d = m.d, tx = d.style.transform.match(/translate\((-?\d+)%/)[1]; let op = 1, y = 0, z = 1, clip = 'none'
      const fx = (tipo, p, sg) => { if (tipo === 'fundido') op *= suave(p); else if (tipo === 'subir') { op *= suave(p); y += (1 - sal(p)) * 60 * this.u * sg } else if (tipo === 'zoom') { op *= suave(p); z *= .82 + .18 * sal(p) } else if (tipo === 'barrido') clip = sg > 0 ? `inset(-20% ${(1 - sal(p)) * 100}% -20% -5%)` : `inset(-20% -5% -20% ${(1 - sal(p)) * 100}%)`; else if (tipo === 'maquina') { const n = Math.round(p * m.w.reduce((a, w) => a + w.textContent.length, 0)); let q = 0; for (const w of m.w) { const L = w.textContent.length, v = cl((n - q) / L); w.style.clipPath = `inset(-20% ${(1 - v) * 100}% -20% 0)`; q += L } } else if (tipo === 'palabras') m.w.forEach((w, i) => { const v = sal(cl(p * (1 + m.w.length * .35) - i * .35)); w.style.opacity = v; w.style.transform = `translateY(${(1 - v) * .5}em)` }) }
      if (['maquina', 'palabras'].includes(a.entra) && pe < 1 && a.entra !== a.sale) ps < 1 && 0; fx(a.entra, pe, 1); if (ps < 1) fx(a.sale, ps, -1)
      d.style.opacity = op; d.style.clipPath = clip; d.style.transform = `translate(${tx}%,-50%) translateY(${y}px) scale(${z})`; k += `|${c.id}:${pe < 1 || ps < 1 ? l.toFixed(4) : 'fijo'}`
    }
    return k
  }
}
