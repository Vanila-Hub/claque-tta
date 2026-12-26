// Subtitulos automaticos en el propio ordenador (Parakeet v3, 25 idiomas europeos). El modelo se baja la primera vez.
import fs from 'node:fs'
import path from 'node:path'
import { pipeline } from 'node:stream/promises'
import { Readable, Transform } from 'node:stream'
import { fork, spawn } from 'node:child_process'
import { ff } from './medios.js'
const N = 'sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8', URL_ = `https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/${N}.tar.bz2`
let bajando = null
async function modelo(dir, aviso) {
  const d = path.join(dir, N); if (fs.existsSync(path.join(d, 'listo'))) return d
  await (bajando ??= (async () => {
    fs.mkdirSync(dir, { recursive: true }); const z = path.join(dir, 'modelo.tar.bz2'), r = await fetch(URL_); if (!r.ok) throw Error('No se pudo bajar el modelo de voz: ' + r.status); const T = +r.headers.get('content-length'); let n = 0, u = -1
    await pipeline(Readable.fromWeb(r.body), new Transform({ transform(c, _, f) { n += c.length; const p = Math.floor(n / T * 20) * 5; if (p !== u) aviso(`Bajando el modelo de voz: ${u = p} % de ${Math.round(T / 1e6)} MB`); f(null, c) } }), fs.createWriteStream(z)); aviso('Preparando el modelo de voz')
    await new Promise((ok, mal) => { const p = spawn('tar', ['-xjf', z, '-C', dir], { windowsHide: true }); p.on('error', mal); p.on('close', c => c ? mal(Error('No se pudo abrir el modelo de voz')) : ok()) }); fs.writeFileSync(path.join(d, 'listo'), ''); fs.rmSync(z, { force: true })
  })().finally(() => { bajando = null })); return d
}
/** Palabras con su segundo de inicio: [[texto, inicio, fin], ...] en segundos del archivo. */
export async function transcribir(m, { desde = 0, hasta = m.dur, dir, aviso, obrero }) {
  const d = await modelo(dir, aviso), wav = path.join(dir, `v${Date.now()}.f32`); await ff(['-ss', String(desde), '-t', String(hasta - desde), '-i', m.ruta, '-vn', '-ac', '1', '-ar', '16000', '-f', 'f32le', wav]); aviso('Escuchando la voz')
  try { return await new Promise((ok, mal) => { const p = fork(obrero, [d, wav], { env: { ...process.env, ELECTRON_RUN_AS_NODE: '1' }, windowsHide: true }); let r; p.on('message', x => { r = x }); p.on('error', mal); p.on('close', () => r?.palabras ? ok(r.palabras.map(([w, a, b]) => [w, +(a + desde).toFixed(2), +(b + desde).toFixed(2)])) : mal(Error(r?.error ?? 'Fallo al transcribir'))) }) } finally { fs.rmSync(wav, { force: true }) }
}
/** Agrupa palabras en lineas cortas de subtitulo. t0: segundo del medio que cae en 0 del clip. */
export function lineas(P, { max = 3, letras = 18, t0 = 0, v = 1 } = {}) {
  const L = []; let g = []; const cerrar = () => { if (g.length) L.push(g); g = [] }
  for (const w of P) { if (g.length && (g.length >= max || (g.map(x => x[0]).join(' ') + ' ' + w[0]).length > letras || w[1] - g.at(-1)[2] > .6)) cerrar(); g.push(w); if (/[.?!]$/.test(w[0])) cerrar() } cerrar()
  const f = x => +((x - t0) / v).toFixed(2); return L.map((g, i) => { const s = L[i + 1]?.[0][1] ?? Infinity, b = Math.min(g.at(-1)[2] + .35, s); return [f(g[0][1]), Math.max(f(b), f(g[0][1]) + .1), g.map(w => w[0]).join(' '), g.map(w => f(w[1]))] })
}
