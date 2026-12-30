// Subtitulos automaticos en el propio ordenador (Parakeet v3, 25 idiomas europeos). El modelo se baja la primera vez.
import fs from 'node:fs'
import path from 'node:path'
import { pipeline } from 'node:stream/promises'
import { Readable, Transform } from 'node:stream'
import { fork, spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import os from 'node:os'
import { ff } from './medios.js'
import { SUPLENTE, VIVAS, VOCES } from './voces.js'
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
// La voz buena: Chatterbox V3 (Resemble AI, MIT), en la version sin Python de Masterx. Se baja una vez, archivo a archivo, y sigue donde se quedo
const BUENA = { N: 'chatterbox-v3-19b94afe', que: 'la voz de estudio', de: 'https://huggingface.co/Masterx/chatterbox-multilingual-v3-ONNX/resolve/19b94afe41de738624b2f3afc75b4cd56221fbeb/', archivos: [
  ['tokenizer.json', 72765, '8763bb615f5e0ad49fbb53b65d371e37961f64bb0a55b96c0205f4a59ba5be13'], ['onnx/embed_tokens.onnx', 17616, 'c8dd692ee8dfc9099baf39c8074e9bcc0a760e8c25ae1cac4a8c62c7cf4536bc'], ['onnx/embed_tokens.onnx_data', 68808704, 'd263116bec8ae582953c99bdffa9ecd53914d1ae2732da8455e361ed5baa2a9a'],
  ['onnx/language_model_q4.onnx', 228633, '91846c24706116f87b39aac5b13aa1a67243b6f973bc433327d143b8eff9fde6'], ['onnx/language_model_q4.onnx_data', 353621248, '621a963492f871ccc841592c6ca117bf88dbea4c0c25d61be4391197c8b878b0'],
  ['onnx/conditional_decoder.onnx', 6371670, 'f494d8fed14f269e969a58ccbd627cdfb5eb889d0816c7fde09621fdcb160128'], ['onnx/conditional_decoder.onnx_data', 533970816, 'f41f149c1a30c273133739e873294e28dbc3c4ae6376b0a501e9cd21de286835']] }
/** Si este ordenador puede con la voz buena, y si la sabe en ese idioma. */
export const puedeBuena = lengua => /^(es|en)\b/.test(lengua) && os.totalmem() > 7e9 && os.cpus().length >= 4 && ['x64', 'arm64'].includes(process.arch)
export const hayPaquete = (dir, Q) => fs.existsSync(path.join(dir, Q.N, 'listo')), hayBuena = dir => hayPaquete(dir, BUENA), bajaBuena = (dir, aviso) => bajaPaquete(dir, aviso, BUENA)
const huella = async f => { const h = createHash('sha256'); await pipeline(fs.createReadStream(f), h); return h.digest('hex') }
/** Baja un modelo archivo a archivo y comprueba cada uno. Se puede cortar: la proxima vez sigue. */
export function bajaPaquete(dir, aviso, Q) {
  return bajando[Q.N] ??= (async () => {
    const d = path.join(dir, Q.N), total = Q.archivos.reduce((s, a) => s + a[1], 0); if (hayPaquete(dir, Q)) return; fs.mkdirSync(d, { recursive: true })
    const D = fs.statfsSync(dir); if (D.bavail * D.bsize < total * 1.5) throw Error(`No queda sitio en el disco para ${Q.que} (1 GB)`)
    let hecho = 0, u = -1; for (const [n, tam, sha] of Q.archivos) {
      const f = path.join(d, Q.carpetas ? n : path.basename(n)); fs.mkdirSync(path.dirname(f), { recursive: true }); const z = f + '.parte'; if (!fs.existsSync(f)) {
        let lleva = fs.existsSync(z) ? fs.statSync(z).size : 0; if (lleva > tam) { fs.rmSync(z); lleva = 0 }
        if (lleva < tam) { const r = await fetch(Q.de + n, { headers: lleva ? { range: `bytes=${lleva}-` } : {} }); if (!r.ok) throw Error(`No se pudo bajar ${Q.que}: ` + r.status); if (r.status !== 206) lleva = 0; let k = hecho + lleva
          await pipeline(Readable.fromWeb(r.body), new Transform({ transform(c, _, ok) { k += c.length; const p = Math.floor(k / total * 20) * 5; if (p > u) aviso(`Bajando ${Q.que}: ${u = p} % de ${Math.round(total / 1e6)} MB`); ok(null, c) } }), fs.createWriteStream(z, { flags: lleva ? 'a' : 'w' })) }
        if (await huella(z) !== sha) { fs.rmSync(z, { force: true }); throw Error(`Ha llegado mal ${Q.que}. Se bajara otra vez`) } fs.renameSync(z, f) } hecho += tam
    } fs.writeFileSync(path.join(d, 'listo'), ''); aviso(`Ya esta lista ${Q.que}`)
  })().finally(() => { bajando[Q.N] = null })
}
const lanza = (obrero, d, orden, alHacer) => new Promise((ok, mal) => { const p = fork(obrero, [d, orden], { env: { ...process.env, ELECTRON_RUN_AS_NODE: '1' }, windowsHide: true }); let r; p.on('message', x => { if (x.hecha) alHacer?.(x.hecha); else { r = x; setTimeout(() => p.kill(), 4000).unref() } }); p.on('error', mal); p.on('close', () => r?.listo ? ok() : mal(Error(r?.error ?? 'Ha fallado la voz'))) })
/** Lee frases en voz alta con la voz buena si esta lista, y si no con la rapida. Devuelve cual ha sido. */
export async function hablar(frases, q) {
  const r = await lee(frases, q), tono = 2 ** ((Number(q.tono) || 0) / 12); if (tono !== 1) for (const { archivo } of frases) { const t = archivo + '.t.wav'; await ff(['-i', archivo, '-af', `aresample=44100,asetrate=${Math.round(44100 * tono)},aresample=44100,atempo=${(1 / tono).toFixed(4)}`, t]); fs.renameSync(t, archivo) } return r // un nino, una abuela, un gigante: la misma voz, mas aguda o mas grave
}
async function lee(frases, q) {
  let { dir, aviso, estudio, timbres, voz = 'lucia', lengua = 'es', velocidad = 1.05, animo, alHacer, viva } = q; if (!(voz in VOCES)) return rapida(frases, q) // da el error
  const alPaso = async () => { const v = Math.min(1.6, Math.max(.7, Number(velocidad) || 1.05)) / 1.05; if (Math.abs(v - 1) > .01) for (const { archivo } of frases) { const t = archivo + '.v.wav'; await ff(['-i', archivo, '-af', `atempo=${v.toFixed(3)}`, t]); fs.renameSync(t, archivo) } }
  if (voz in VIVAS) { if (viva) try { aviso('Grabando la voz'); await viva(frases, { dir, voz, animo, alHacer }); await alPaso(); return 'viva' } catch (e) { console.error('Voz viva:', e.message); aviso('La voz nueva ha fallado: lee otra') } voz = q.suplente ?? SUPLENTE[voz]; q = { ...q, voz } }
  if (/^(animada|euforica)$/.test(animo) && q.velocidad == null) { velocidad = animo === 'animada' ? 1.22 : 1.12; q = { ...q, velocidad } } // las otras voces no tienen energia: al menos, ritmo
  if (puedeBuena(lengua) && hayBuena(dir)) {
    const orden = path.join(dir, `h${Date.now()}.json`), L = lengua.slice(0, 2); fs.writeFileSync(orden, JSON.stringify({ frases, lengua: L, timbre: path.join(timbres, `${voz}.${L}.bin`) })); aviso('Grabando la voz')
    try { await lanza(estudio, path.join(dir, BUENA.N), orden, alHacer); await alPaso(); return 'estudio' } catch (e) { console.error('Voz de estudio:', e.message); aviso('La voz de estudio ha fallado: se usa la rapida') } finally { fs.rmSync(orden, { force: true }) }
  }
  await rapida(frases, q); return 'rapida'
}
/** La voz rapida (Supertonic 3): pesa poco, sabe mas idiomas y sirve mientras se baja la buena. frases: [{ texto, archivo }]. */
export async function rapida(frases, { dir, aviso, obrero, voz = 'lucia', lengua = 'es', velocidad = 1.05, alHacer }) {
  const sid = VOCES[voz] ?? (() => { throw Error(`No existe la voz ${voz}. Hay: ${Object.keys(VOCES).join(', ')}`) })(), d = await modelo(dir, aviso, HABLAR), orden = path.join(dir, `h${Date.now()}.json`); fs.writeFileSync(orden, JSON.stringify({ frases, sid, lengua, velocidad: Math.min(1.6, Math.max(.7, Number(velocidad) || 1.05)) })); aviso('Grabando la voz')
  try { await lanza(obrero, d, orden, alHacer) } finally { fs.rmSync(orden, { force: true }) }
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
