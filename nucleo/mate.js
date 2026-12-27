// Matematicas para las escenas: lee formulas sin ejecutar codigo, las dibuja como en un libro y calcula curvas y circulos.
const F1 = { sin: Math.sin, cos: Math.cos, tan: Math.tan, sqrt: Math.sqrt, abs: Math.abs, exp: Math.exp, ln: Math.log, log: Math.log10, asin: Math.asin, acos: Math.acos, atan: Math.atan }, ALIAS = { sen: 'sin', seno: 'sin', coseno: 'cos', tg: 'tan', raiz: 'sqrt', '√': 'sqrt', arctan: 'atan' }, CTE = { pi: Math.PI, 'π': Math.PI, e: Math.E }
const X = s => String(s).replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' })[c])
/** Arbol de una formula: numeros, letras, + - * / ^, parentesis y funciones. "2x" y "3sin(x)" se entienden. */
export function arbol(s) {
  const t = String(s).slice(0, 300).replace(/\*\*/g, '^').replace(/[·×]/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/²/g, '^2').replace(/³/g, '^3').match(/\d+(?:[.,]\d+)?|√|[\p{L}]+|[-+*/^()]|\S/gu) ?? []; let i = 0, hondo = 0
  const mal = m => { throw Error(`No entiendo la formula "${s}": ${m}`) }, come = c => t[i] === c && ++i
  const suma = () => { if (++hondo > 60) mal('demasiados parentesis'); let a = prod(); while (t[i] === '+' || t[i] === '-') a = [t[i++], a, prod()]; hondo--; return a }
  const prod = () => { let a = signo(); for (;;) { if (t[i] === '*' || t[i] === '/') a = [t[i++], a, signo()]; else if (i < t.length && /^[\p{L}√(]/u.test(t[i])) a = ['.', a, pot()]; else return a } }
  const signo = () => come('-') ? ['neg', signo()] : (come('+'), pot()), pot = () => { const a = atomo(); return come('^') ? ['^', a, signo()] : a }
  const atomo = () => {
    const c = t[i++]; if (c === undefined) mal('falta algo al final'); if (c === '(') { const a = suma(); if (!come(')')) mal('falta un parentesis'); return ['()', a] } if (/^\d/.test(c)) return ['n', c]
    if (/^[\p{L}√]/u.test(c)) { const k = c.toLowerCase(), f = ALIAS[k] ?? k; if (Object.hasOwn(F1, f)) { let ex = null; if (come('^')) ex = signo(); const a = atomo(); const r = ['f', f, a[0] === '()' ? a[1] : a]; return ex ? ['^', r, ex] : r } if (Object.hasOwn(CTE, k)) return ['c', k]; if (c.length === 1) return ['v', c]; if (c.length <= 3) { t.splice(i - 1, 1, ...c); i--; return atomo() } mal(`no conozco "${c}"`) } mal(`sobra "${c}"`)
  }
  if (!t.length) mal('esta vacia'); const a = suma(); if (i < t.length) mal(`sobra "${t[i]}"`); return a
}
/** Funcion de x a partir del arbol. */
export function funcion(s) {
  const c = a => { switch (a[0]) { case 'n': { const v = +a[1].replace(',', '.'); return () => v } case 'c': return () => CTE[a[1]]; case 'v': if (a[1].toLowerCase() !== 'x') throw Error(`En "${s}" solo puede haber una letra: x`); return x => x; case '()': return c(a[1]); case 'neg': { const f = c(a[1]); return x => -f(x) } case 'f': { const f = F1[a[1]], g = c(a[2]); return x => f(g(x)) } }
    const f = c(a[1]), g = c(a[2]); return { '+': x => f(x) + g(x), '-': x => f(x) - g(x), '*': x => f(x) * g(x), '.': x => f(x) * g(x), '/': x => f(x) / g(x), '^': x => { const b = f(x), e = g(x), r = Math.pow(b, e); return Number.isNaN(r) && b < 0 && Math.abs(1 / e % 2) === 1 ? -Math.pow(-b, e) : r } }[a[0]] }
  return c(arbol(String(s).replace(/^\s*(y|f\s*\(\s*x\s*\))\s*=/i, '')))
}
/** La formula como en un libro: potencias arriba, fracciones y raices. Si no se entiende, el texto tal cual. */
export function bonita(s) {
  const p = a => { switch (a[0]) { case 'n': return X(a[1]); case 'c': return a[1] === 'e' ? '<i>e</i>' : 'π'; case 'v': return `<i>${X(a[1])}</i>`; case '()': return `<span class="pa">(</span>${p(a[1])}<span class="pa">)</span>`; case 'neg': return '−' + p(a[1]); case 'f': return a[1] === 'sqrt' ? `<span class="rz"><svg viewBox="0 0 10 20" preserveAspectRatio="none"><path d="M0 12L3 11 6 19 10 .8" fill="none" stroke="currentColor" stroke-width="1.600" vector-effect="none"/></svg><span>${p(a[2])}</span></span>` : a[1] === 'abs' ? `|${p(a[2])}|` : `${{ sin: 'sen', tan: 'tan', asin: 'arcsen', acos: 'arccos', atan: 'arctan' }[a[1]] ?? a[1]}(${p(a[2])})`; case '/': { const q = b => p(b[0] === '()' ? b[1] : b); return `<span class="fc"><span>${q(a[1])}</span><span>${q(a[2])}</span></span>` } case '^': return `${a[1][0] === 'f' && a[1][1] !== 'sqrt' ? `(${p(a[1])})` : p(a[1])}<sup>${p(a[2][0] === '()' ? a[2][1] : a[2])}</sup>`; case '.': return p(a[1]) + p(a[2]); case '*': return `${p(a[1])} · ${p(a[2])}` } return `${p(a[1])} ${a[0] === '-' ? '−' : '+'} ${p(a[2])}` }
  return String(s).split(/(<=|>=|[=<>≈≤≥→])/).map(q => /^(<=|>=|[=<>≈≤≥→])$/.test(q) ? ` ${X({ '<=': '≤', '>=': '≥' }[q] ?? q)} ` : (() => { try { return p(arbol(q)) } catch { return X(q.trim()) } })()).join('')
}
export const CSS_MATE = '.fo{font-family:"Playfair Display",Georgia,serif;font-weight:400;font-variant-numeric:lining-nums;white-space:nowrap;line-height:1.2}.fo i{font-style:italic}.fo sup{font-size:.62em;vertical-align:.62em;line-height:0}.fc{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;font-size:.8em;margin:0 .12em}.fc>span:first-child{border-bottom:.06em solid;padding:0 .2em .06em}.fc>span:last-child{padding:.06em .2em 0}.rz{display:inline-flex;align-items:stretch;vertical-align:middle}.rz svg{width:.5em;height:auto;flex:none}.rz>span{border-top:.065em solid;padding:.04em .1em 0}'
/** Puntos de una curva y ventana en la que se ve bien. Corta donde la funcion salta. */
export function curvas(L, [a, b] = [-5, 5], ventana) {
  a = Number(a); b = Number(b); if (!(b > a) || !Number.isFinite(b - a)) throw Error('"x" tiene que ser [menor, mayor]'); const N = 480, P = L.map(s => { const f = funcion(s); return [...Array(N + 1)].map((_, i) => { const x = a + (b - a) * i / N, y = f(x); return [x, Number.isFinite(y) ? y : null] }) })
  const Y = P.flat().map(p => p[1]).filter(y => y != null).sort((p, q) => p - q); if (!Y.length) throw Error('Esa formula no da ningun valor entre esos limites'); let [c, d] = ventana ?? [Y[Math.floor(Y.length * .01)], Y[Math.ceil(Y.length * .99) - 1]]; if (!ventana) { if (d - c < 1e-6) { c -= 1; d += 1 } const m = (d - c) * .12; c -= m; d += m; if (c > 0 && c < (d - c) * .4) c = -(d * .06); if (d < 0 && -d < (d - c) * .4) d = -(c * .06) } if (!(d > c)) throw Error('"y" tiene que ser [menor, mayor]')
  const T = P.map(Q => { const R = [[]]; Q.forEach(([x, y], i) => { const v = y == null || y > d + (d - c) || y < c - (d - c), z = i && Q[i - 1][1] != null && y != null && Math.abs(y - Q[i - 1][1]) > (d - c) * .8; if (v || z) { if (R.at(-1).length) R.push([]) } if (!v) R.at(-1).push([x, y]) }); return R.filter(r => r.length > 1) }); return { x: [a, b], y: [c, d], trazos: T }
}
export const paso = l => { const e = 10 ** Math.floor(Math.log10(l / 5)), m = l / 5 / e; return e * (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) }
/** Un contorno svg (M L H V C Q A Z, en absoluto) hecho puntos separados por igual. */
export function contorno(d, n = 256) {
  const t = d.match(/[a-z]|-?\d*\.?\d+/gi), P = []; let i = 0, c = '', x = 0, y = 0, x0 = 0, y0 = 0; const v = () => +t[i++]
  while (i < t.length) {
    if (/[a-z]/i.test(t[i])) c = t[i++]; if (c === 'Z' || c === 'z') { P.push([x = x0, y = y0]); continue }
    if (c === 'M' || c === 'L') { x = v(); y = v(); if (c === 'M') { x0 = x; y0 = y; c = 'L' } P.push([x, y]) } else if (c === 'H') P.push([x = v(), y]); else if (c === 'V') P.push([x, y = v()])
    else if (c === 'C' || c === 'Q') { const q = c === 'C' ? [v(), v(), v(), v(), v(), v()] : (() => { const [p, r, s, u] = [v(), v(), v(), v()]; return [x + (p - x) * 2 / 3, y + (r - y) * 2 / 3, s + (p - s) * 2 / 3, u + (r - u) * 2 / 3, s, u] })(); for (let k = 1; k <= 30; k++) { const s = k / 30, m = 1 - s; P.push([0, 1].map(j => m ** 3 * [x, y][j] + 3 * m * m * s * q[j] + 3 * m * s * s * q[j + 2] + s ** 3 * q[j + 4])) } x = q[4]; y = q[5] }
    else throw Error('contorno: orden ' + c)
  }
  const D = [0]; for (let k = 1; k < P.length; k++) D.push(D[k - 1] + Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1])); let k = 1
  return [...Array(n)].map((_, j) => { const l = D.at(-1) * j / n; while (k < P.length - 1 && D[k] < l) k++; const u = (l - D[k - 1]) / (D[k] - D[k - 1] || 1); return [P[k - 1][0] + (P[k][0] - P[k - 1][0]) * u, P[k - 1][1] + (P[k][1] - P[k - 1][1]) * u] })
}
/** Serie de Fourier: los circulos que, girando a la vez, dibujan ese contorno. */
export function circulos(P, n = 40) {
  const N = P.length, C = []; for (let k = -n; k <= n; k++) { let a = 0, b = 0; P.forEach(([x, y], j) => { const g = -2 * Math.PI * k * j / N, c = Math.cos(g), s = Math.sin(g); a += x * c - y * s; b += x * s + y * c }); C.push({ k, r: Math.hypot(a, b) / N, g: Math.atan2(b, a), a: a / N, b: b / N }) }
  const cen = C.find(c => !c.k), R = C.filter(c => c.k).sort((a, b) => b.r - a.r).slice(0, n); return { centro: [cen.a, cen.b], C: R, en: t => R.reduce(([x, y], c) => [x + c.r * Math.cos(c.g + 2 * Math.PI * c.k * t), y + c.r * Math.sin(c.g + 2 * Math.PI * c.k * t)], [cen.a, cen.b]) }
}
