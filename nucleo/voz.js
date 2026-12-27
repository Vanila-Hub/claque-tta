// Subtitulos automaticos en el propio ordenador (Parakeet v3, 25 idiomas europeos). El modelo se baja la primera vez.
import fs from 'node:fs'
import path from 'node:path'
import { pipeline } from 'node:stream/promises'
import { Readable, Transform } from 'node:stream'
import { fork, spawn } from 'node:child_process'
import { ff } from './medios.js'
import { VOCES } from './voces.js'
const OIR = { N: 'sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8', de: 'asr-models', que: 'el modelo de voz' }, HABLAR = { N: 'sherpa-onnx-supertonic-3-tts-int8-2026-05-11', de: 'tts-models', que: 'las voces' }, bajando = {}
async function modelo(dir, aviso, { N, de, que } = OIR) {
  const URL_ = `https://github.com/k2-fsa/sherpa-onnx/releases/download/${de}/${N}.tar.bz2`, d = path.join(dir, N); if (fs.existsSync(path.join(d, 'listo'))) return d
  await (bajando[N] ??= (async () => {
    fs.mkdirSync(dir, { recursive: true }); const z = path.join(dir, de === OIR.de ? 'modelo.tar.bz2' : de + '.tar.bz2'), r = await fetch(URL_); if (!r.ok) throw Error(`No se pudieron bajar ${que}: ` + r.status); const T = +r.headers.get('content-length'); let n = 0, u = -1
    if (fs.existsSync(z) && fs.statSync(z).size === T) await r.body.cancel() // ya estaba bajado entero
    else await pipeline(Readable.fromWeb(r.body), new Transform({ transform(c, _, f) { n += c.length; const p = Math.floor(n / T * 20) * 5; if (p !== u) aviso(`Bajando ${que}: ${u = p} % de ${Math.round(T / 1e6)} MB`); f(null, c) } }), fs.createWriteStream(z)); aviso(`Preparando ${que}`)
    await new Promise((ok, mal) => { const p = spawn(process.platform === 'win32' ? path.join(process.env.SystemRoot ?? 'C:\\Windows', 'System32', 'tar.exe') : 'tar', /* el de Git no entiende C: */ ['-xjf', z, '-C', dir], { windowsHide: true }); p.on('error', mal); p.on('close', c => c ? mal(Error(`No se pudieron abrir ${que}`)) : ok()) }); fs.writeFileSync(path.join(d, 'listo'), ''); fs.rmSync(z, { force: true })
  })().finally(() => { bajando[N] = null })); return d
}
/** Empieza a bajar las voces si faltan. true: ya se pueden usar. Espera un poco por si acaban enseguida. */
export async function vocesListas(dir, aviso, espera = 40000) { if (fs.existsSync(path.join(dir, HABLAR.N, 'listo'))) return true; const m = modelo(dir, aviso, HABLAR).then(() => true); m.catch(() => {}); return Promise.race([m, new Promise(r => setTimeout(r, espera, false))]) }
/** El modelo adelanta las palabras que siguen a un silencio y alarga las de antes. Aqui se pegan al sonido de verdad. x: muestras a 16 kHz. */
export function ajustar(P, x, S = 16000) {
  const F = S / 100, E = []; for (let i = 0; i + F <= x.length; i += F) { let q = 0; for (let j = i; j < i + F; j++) q += x[j] * x[j]; E.push(Math.sqrt(q / F)) }
  const O = [...E].sort((a, b) => a - b), bajo = O[Math.floor(O.length * .1)] ?? 0, alto = O[Math.floor(O.length * .9)] ?? 0; if (alto < .002 || bajo > alto * .15) return P // musica o ruido de fondo: no hay silencios de los que fiarse
  const u = Math.max(.001, bajo + (alto - bajo) * .04), Z = []; for (let i = 0, k = -1; i <= E.length; i++) if (i < E.length && E[i] < u) { if (k < 0) k = i } else { if (k >= 0 && i - k >= 20) Z.push([k / 100, i / 100]); k = -1 }
  const R = P.map(([w, a, b]) => { for (const [s, e] of Z) { if (a >= s - .04 && a < e && e - a <= .6) { a = e; b = Math.max(b, e + .1) } else if (a < s - .04 && b > s) { b = Math.max(s, a + .08); break } } return [w, a, b] })
  R.forEach((r, i) => { r[1] = Math.max(r[1], R[i - 1]?.[1] ?? 0); if (R[i - 1]) R[i - 1][2] = Math.min(R[i - 1][2], r[1]); r[2] = Math.max(r[2], r[1] + .04) }); return R
}
/** Lee frases en voz alta, en el propio ordenador. frases: [{ texto, archivo }]. */
export async function hablar(frases, { dir, aviso, obrero, voz = 'lucia', lengua = 'es', velocidad = 1.05 }) {
  const sid = VOCES[voz] ?? (() => { throw Error(`No existe la voz ${voz}. Hay: ${Object.keys(VOCES).join(', ')}`) })(), d = await modelo(dir, aviso, HABLAR), orden = path.join(dir, `h${Date.now()}.json`); fs.writeFileSync(orden, JSON.stringify({ frases, sid, lengua, velocidad: Math.min(1.6, Math.max(.7, Number(velocidad) || 1.05)) })); aviso('Grabando la voz')
  try { await new Promise((ok, mal) => { const p = fork(obrero, [d, orden], { env: { ...process.env, ELECTRON_RUN_AS_NODE: '1' }, windowsHide: true }); let r; p.on('message', x => { r = x }); p.on('error', mal); p.on('close', () => r?.listo ? ok() : mal(Error(r?.error ?? 'Ha fallado la voz'))) }) } finally { fs.rmSync(orden, { force: true }) }
}
/** Palabras con su segundo de inicio: [[texto, inicio, fin], ...] en segundos del archivo. */
export async function transcribir(m, { desde = 0, hasta = m.dur, dir, aviso, obrero }) {
  const d = await modelo(dir, aviso), wav = path.join(dir, `v${Date.now()}.f32`); await ff(['-ss', String(desde), '-t', String(hasta - desde), '-i', m.ruta, '-vn', '-ac', '1', '-ar', '16000', '-f', 'f32le', wav]); aviso('Escuchando la voz')
  try { const P = await new Promise((ok, mal) => { const p = fork(obrero, [d, wav], { env: { ...process.env, ELECTRON_RUN_AS_NODE: '1' }, windowsHide: true }); let r; p.on('message', x => { r = x }); p.on('error', mal); p.on('close', () => r?.palabras ? ok(r.palabras) : mal(Error(r?.error ?? 'Fallo al transcribir'))) }), z = fs.readFileSync(wav); return ajustar(P, new Float32Array(z.buffer.slice(z.byteOffset, z.byteOffset + (z.length & ~3)))).map(([w, a, b]) => [w, +(a + desde).toFixed(2), +(b + desde).toFixed(2)]) } finally { fs.rmSync(wav, { force: true }) }
}
const MUL = new Set(['eh', 'ehm', 'em', 'mm', 'mmm', 'hmm', 'um', 'uh', 'uhm', 'erm', 'ah', 'euh']), n_ = w => w.toLowerCase().normalize('NFD').replace(/[^a-z0-9ñ]/g, '')
/** Decide que se queda: fuera muletillas, pausas y frases repetidas (se queda la ultima toma). */
export function limpiar(P, { pausa = .45, muletillas = true, repetidas = true, dur = Infinity } = {}) {
  let W = P.map(([w, a, b]) => ({ w, a, b, k: n_(w) })); const fuera = [], saca = (x, por) => { fuera.push({ de: x[0].a, a: x.at(-1).b, texto: x.map(y => y.w).join(' '), por }) }
  if (muletillas) W = W.filter(x => { const f = MUL.has(x.k); if (f) saca([x], 'muletilla'); return !f })
  if (repetidas) for (let i = 0; i < W.length; i++) for (let n = Math.min(14, W.length - i - 3); n >= 1; n--) { // "voy a hablar de... voy a hablar de la IA"
    const L = Math.min(n, 4); if (n < 3 && !(W[i].k === W[i + n]?.k && (n === 1 ? W[i].k.length > 1 : W[i + 1].k === W[i + n + 1]?.k) && W[i + n].a - W[i + n - 1].b > .12)) continue; let ok = true; for (let j = 0; j < L && ok; j++) ok = W[i + j].k === W[i + n + j]?.k; if (ok) { saca(W.splice(i, n), 'toma repetida'); n = Math.min(14, W.length - i - 3) + 1 } }
  const T = []; for (const x of W) { const t = T.at(-1); if (t && x.a - t.b <= pausa && !fuera.some(f => f.de >= t.b - .05 && f.a <= x.a + .05)) { t.b = Math.max(t.b, x.b); t.p.push(x) } else T.push({ a: x.a, b: x.b, p: [x] }) }
  T.forEach((t, i) => { t.a = Math.max(T[i - 1]?.b ?? 0, t.a - .07); t.b = Math.min(dur, t.b + .13, T[i + 1] ? T[i + 1].a - .02 : Infinity) }); return { tramos: T.filter(t => t.b - t.a > .12), fuera }
}
/** Agrupa palabras en lineas cortas de subtitulo. t0: segundo del medio que cae en 0 del clip. */
export function lineas(P, { max = 3, letras = 18, t0 = 0, v = 1 } = {}) {
  const L = []; let g = []; const cerrar = () => { if (g.length) L.push(g); g = [] }
  for (const w of P) { if (g.length && (g.length >= max || (g.map(x => x[0]).join(' ') + ' ' + w[0]).length > letras || w[1] - g.at(-1)[2] > .6)) cerrar(); g.push(w); if (/[.?!]$/.test(w[0])) cerrar() } cerrar()
  const f = x => +((x - t0) / v).toFixed(2); return L.map((g, i) => { const s = L[i + 1]?.[0][1] ?? Infinity, b = Math.min(g.at(-1)[2] + .35, s); return [f(g[0][1]), Math.max(f(b), f(g[0][1]) + .1), g.map(w => w[0]).join(' '), g.map(w => f(w[1]))] })
}
