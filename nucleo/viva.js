// La voz viva: ZONOS3-Mini (Zyphra; motor MIT, voces Apache 2.0). Habla con la tarjeta grafica, en una ventana oculta y sin internet. En nucleo/zonos esta su motor, sin tocar.
import { BrowserWindow } from 'electron'
import fs from 'node:fs'
import path from 'node:path'
import { ANIMO, VIVAS } from './voces.js'
import { bajaPaquete, hayPaquete } from './voz.js'
export const VIVA = { N: 'zonos3-mini-8843977b', de: 'https://huggingface.co/Zyphra/ZONOS3-Mini/resolve/8843977b1f3340c2bd8d7082692809ad5189e33c/web/', que: 'la voz nueva', carpetas: true, archivos: [
  ['backbone/manifest.json', 33646, 'f814bd3f85cf039b99492f1fce92580adee9b879649bb18ee6d9c52411cd6362'],
  ['backbone/shard-000.bin', 101007360, '90a46772c8b081ad5df4ce63a48d2ef16630fab8e96f547093603bc860b1dc30'],
  ['backbone/shard-001.bin', 65155584, 'c0516d4e20f421ee92b4ec87449f48d89ad266f39408e36ba1aca572e64a8c69'],
  ['backbone/shard-002.bin', 54345984, '9eed55b5cf23af6b88c73cd485b6bbf1fdffbbb51212511149717a858bfd35cc'],
  ['backbone/shard-003.bin', 64696832, '36847259c95af1398459616cb27ce51978e1e9993eccb675d253d91124fb98ee'],
  ['backbone/shard-004.bin', 67090688, 'cd3c788c83f4c07e38c6df3958ac743c3be6a38dea50e5109446385fcfe692ff'],
  ['backbone/shard-005.bin', 67090688, '29390aeb6bc52ea192b7d259115922cfe7599d4ca6632f8fcf29e36f6c6adfae'],
  ['backbone/shard-006.bin', 53144320, '49518efa5d4e382b9da5e4c2537589288acff9e191cbf2deabecc31694523423'],
  ['backbone/shard-007.bin', 67090688, 'e26b316ddcdde1a200529502c60359a0016888df91b7a84b5d633b354c263a68'],
  ['backbone/shard-008.bin', 67090688, '193fa3416c553b939282c30bfb0468a882a3b3f20c1177baed6155b3545a7b1a'],
  ['backbone/shard-009.bin', 67090688, 'f98db299230cebb19c3022e13c00565d1f598db00774893b1a6f2674c8b045c7'],
  ['backbone/shard-010.bin', 1184000, '75b3d78bb498e829e4a79255cf21fdf6ec59c1159869557dd887b484d13ba4e0'],
  ['companions/steer.gguf', 204960, '6e8e3f86e89a09801ce083b9286f43263ec696acfaff72e25aca537aa9efa90c'],
  ['laci/index.json', 1593, 'd3a2268d523e6fcf1bfc334a6c42f36eeafe66faf46e8f866c9650e0b508b2b2'],
  ['laci/zonos3_mini_heads.json', 7495, '407e47472224c603b9c3a969e7175f35b637e0c1995eb606d5128ec1b2e88528'],
  ['laci/zonos3_mini_heads_es.json', 7571, '20f0e8fae411ca651ddf6ae7fcab63e6b2d94340aa5497ca541b349feeb2d754'],
  ['voices/Spanish/Rodrigo_es_M_1.codes.npy', 6408, '1d6ff61ab49a2f3cfeb116afa80adcc33290cd5c7d7cb4c50181f4359c52b1c0'],
  ['voices/Spanish/Rodrigo_es_M_1.embedding.npy', 896, '0305b7ab40d5d4a1df07ed7aa1c164f64ede1ac4b6250fa56383b4c3ae03e1e1'],
  ['voices/Spanish/Rodrigo_es_M_1.wav', 923204, '2559c50978b50ad660b82528558047a684b1ff6d3c91dd59691a3c0c13c4eaf5'],
  ['voices/Spanish/Ximena_es_F_1.codes.npy', 7968, 'b571c52d7543867bb2299e0626cea9d6f6c6c9a3bffabc85570baf08897dafb9'],
  ['voices/Spanish/Ximena_es_F_1.embedding.npy', 896, 'b9cc1284c52003705619b37f2c25c59e170d2c70650af39e5692b2fe91782bd6'],
  ['voices/Spanish/Ximena_es_F_1.wav', 1152524, '6b029ff5ef03907d401d92d9fe037d14ea6eb363c0d4e78512fc13c7b6eedfc0'],
  ['zac/manifest.json', 36774, '67e7fcb7a89a216f1866cc96c5a308ef474fc6168862ca856ef51ea59fcab0ff'],
  ['zac/shard-000.bin', 6291456, '10bd894273348c1591287cf452d247d1378a41dade7d343b3daa760d9ed20aae'],
  ['zac/shard-001.bin', 75497472, '0fc3557b110124dc8d9f71900b85c39e758a000b6405134b33a7cc17ac8a03fc'],
  ['zac/shard-002.bin', 66758656, '5c54ccdde348b10fcf36029d55d54d021344b81abbcfcdc5197cba19f97013e4'],
  ['zac/shard-003.bin', 67106816, '234f64c8b089ff2b69a7fb4f2a0b3bc6167b657ea9b54298513c5fb5666c45cf'],
  ['zac/shard-004.bin', 29884152, 'c15a760b8a8164e9922fb59fd798c4295e2a31d308e3853db3d3b63ac6f1fe2e']
] }
const S = 44100, BASE = 'clipper://app/viva/', LACI = { en_us: 'zonos3_mini_heads.json', en_gb: 'zonos3_mini_heads.json', es: 'zonos3_mini_heads_es.json' }
const tope = (p, s, que) => { let t; return Promise.race([p, new Promise((_, mal) => { t = setTimeout(mal, s * 1000, Error(que)) })]).finally(() => clearTimeout(t)) }
export const lenta = dir => path.join(dir, VIVA.N, 'lenta')
export const hayViva = dir => hayPaquete(dir, VIVA) && !fs.existsSync(lenta(dir))
export const bajaViva = (dir, aviso) => bajaPaquete(dir, aviso, VIVA)
/** Lo que pide el motor. Las listas se recortan a lo que se ha bajado. null: no existe. */
export function sirve(dir, r) {
  if (r === 'voices/voices.json') return JSON.stringify(Object.entries(VIVAS).map(([k, [id, f]]) => ({ id, label: k, file: `Spanish/${f}.wav`, codes: `Spanish/${f}.codes.npy`, embedding: `Spanish/${f}.embedding.npy` })))
  if (r === 'laci/index.json') return JSON.stringify(LACI); return VIVA.archivos.some(a => a[0] === r) ? { archivo: path.join(dir, VIVA.N, r) } : null
}
let w = null, lista = null, vale_ = null, reposo
const js = x => w.webContents.executeJavaScript(x, true)
const cierra = () => { clearTimeout(reposo); const v = w; w = lista = null; if (v && !v.isDestroyed()) v.destroy() }
async function abre() { clearTimeout(reposo); if (w && !w.isDestroyed()) return; const v = w = new BrowserWindow({ show: false, width: 200, height: 100, webPreferences: { sandbox: true, contextIsolation: true, backgroundThrottling: false } }); lista = null; v.webContents.setWindowOpenHandler(() => ({ action: 'deny' })); v.webContents.on('will-navigate', e => e.preventDefault()); v.webContents.on('render-process-gone', () => { if (w === v) cierra() }); await v.loadURL('clipper://app/nucleo/zonos/voz.html') }
/** Si la tarjeta grafica de este ordenador puede con ella. Se mira una vez, antes de bajar nada. */
export const valeViva = () => vale_ ??= (async () => {
  try { await abre(); return await tope(js(`(async () => { const a = await navigator.gpu?.requestAdapter({ powerPreference: 'high-performance' }); return !!a && !a.isFallbackAdapter && !a.info?.isFallbackAdapter && !/swiftshader|microsoft/i.test([a.info?.vendor, a.info?.architecture, a.info?.description].join(' ')) && a.features.has('shader-f16') && a.limits.maxStorageBufferBindingSize >= 268435456 })()`), 15, 'La tarjeta no responde') } catch { return false } finally { clearTimeout(reposo); reposo = setTimeout(cierra, 5000) }
})()
const limpia = x => { x = x.replace(/\s*€/g, ' euros').replace(/\$\s?([\d.,]*\d)/g, '$1 dólares').replace(/[\[\]<>{}|*_#]|\p{Extended_Pictographic}|\uFE0F/gu, '').replace(/[“”«»]/g, '"').replace(/\s*[—–]\s*/g, ', ').replace(/\s+/g, ' ').trim(); return /[.!?…]"?$/.test(x) ? x : x.replace(/[,;:\s]+$/, '') + '.' }
/** Fuera el silencio de los lados, y todas al mismo volumen que las otras voces. */
function recorta(x) { let m = 0; for (const v of x) m = Math.max(m, Math.abs(v)); if (m < 300) throw Error('La voz ha salido vacia'); let a = 0, b = x.length - 1; while (a < b && Math.abs(x[a]) < m * .02) a++; while (b > a && Math.abs(x[b]) < m * .02) b--; return Int16Array.from(x.subarray(Math.max(0, a - S * .04), Math.min(x.length, b + S * .12)), v => Math.round(v / m * .84 * 32767)) }
function guarda(f, x) { const b = Buffer.alloc(44); b.write('RIFF'); b.writeUInt32LE(36 + x.byteLength, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(S, 24); b.writeUInt32LE(S * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(x.byteLength, 40); fs.writeFileSync(f, Buffer.concat([b, Buffer.from(x.buffer, x.byteOffset, x.byteLength)])) }
/** Lee frases: [{ texto, archivo }]. Si no puede, da error y habla otra voz. */
export async function leeViva(frases, { dir, voz, animo, alHacer }) {
  const id = (VIVAS[voz] ?? (() => { throw Error('No es una voz viva: ' + voz) })())[0]
  try {
    await abre(); await tope(lista ??= js(`import('clipper://app/nucleo/zonos/engine.js').then(m => (window.M = m).engine.init(() => {}, { base: '${BASE}', cache: false })).then(() => true)`), 90, 'La voz tarda demasiado en prepararse'); let gasta = 0, suena = 0
    for (const [i, { texto, archivo }] of frases.entries()) {
      const t = limpia(texto), mandos = animo === 'animada' && ANIMO[voz]; let x = null, peor = null
      for (const [semilla, vivo] of mandos ? [[42, 1], [7, 1], [99, 1], [42, 0], [7, 0]] : [[42, 0], [7, 0], [99, 0]]) {
        const q = JSON.stringify({ text: t, language: 'es', stream: false, format: 'pcm', seed: semilla, speaker_embedding_id: id, ...(vivo && { speaker_mode: 'embedding', controls: mandos }) }), [s, d] = await tope(js(`(async () => { const t = performance.now(), r = await M.localFetch('/v2/generate', { method: 'POST', headers: { 'content-type': 'application/json' }, body: ${JSON.stringify(q)} }); if (!r.ok) throw Error((await r.text()).slice(0, 200)); const f = new Float32Array(await r.arrayBuffer()), b = new Uint8Array(Int16Array.from(f, v => Math.max(-1, Math.min(1, v)) * 32767).buffer); let q = ''; for (let i = 0; i < b.length; i += 32768) q += String.fromCharCode(...b.subarray(i, i + 32768)); return [(performance.now() - t) / 1000, btoa(q)] })()`), 60, 'La voz tarda demasiado')
        const b = Buffer.from(d, 'base64'), y = recorta(new Int16Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length))), dura = y.length / S; gasta += s; suena += dura
        const n = t.length + (t.match(/\d/g) ?? []).length * 5 + (t.match(/[A-ZÁÉÍÓÚÑ]{2,}/g) ?? []).join('').length * 3
        if (dura > t.length * .03 && dura < (vivo ? 1 + n * .085 : 1.5 + n * .115)) { x = y; break } // si se come el final o se inventa palabras, otra toma
        if (dura > t.length * .03 && dura < 2 + n * .16 && !(peor?.length < y.length)) peor = y
      }
      if (!(x ??= peor)) throw Error('No ha sabido leer: ' + t.slice(0, 40)); guarda(archivo, x); alHacer?.(i + 1)
    }
    if (gasta > 20 && gasta > suena * 2.5) fs.writeFileSync(lenta(dir), '') // esta tarjeta no da: las proximas veces, la otra voz
  } catch (e) { cierra(); throw e } clearTimeout(reposo); reposo = setTimeout(cierra, 90000) // suelta la tarjeta para el resto del montaje
}
