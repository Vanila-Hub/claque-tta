// Calcula los timbres de Chatterbox (nucleo/timbres/*.bin) a partir de las voces artificiales de Supertonic: no se copia a ninguna persona.
// Uso: node herramientas/timbres.mjs <carpeta con speech_encoder.onnx de Masterx/chatterbox-multilingual-v3-ONNX>
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import o from 'onnxruntime-node'
import { rapida } from '../nucleo/voz.js'
import { VOCES } from '../nucleo/voces.js'
const DICE = { es: 'Hoy vamos a descubrir algo que casi nadie sabe. ¿Y si te dijera que todo empezó por casualidad? Fue así, de verdad.', en: 'Today we are going to find out something almost nobody knows. What if I told you it all began by chance? It really did.' }
const SEG = 3 // de la muestra, para el sonido: con mas, tarda mas en cada frase
const enc = await o.InferenceSession.create(path.join(process.argv[2], 'speech_encoder.onnx'), { logSeverityLevel: 3 }), t = fs.mkdtempSync(path.join(os.tmpdir(), 'timbres-')), dir = path.join(process.env.APPDATA, 'Clipper', 'modelos'); fs.mkdirSync('nucleo/timbres', { recursive: true })
for (const lengua of Object.keys(DICE)) for (const voz of Object.keys(VOCES)) {
  const a = path.join(t, `${voz}.wav`); await rapida([{ texto: DICE[lengua], archivo: a }], { dir, aviso() {}, obrero: 'nucleo/habla-obrero.cjs', voz, lengua, velocidad: 1 })
  const b = fs.readFileSync(a), sr = b.readUInt32LE(24), x = new Float32Array((b.length - 44) / 2); for (let i = 0; i < x.length; i++) x[i] = b.readInt16LE(44 + i * 2) / 32768
  const y = Float32Array.from({ length: Math.min(6 * 24000, Math.floor(x.length * 24000 / sr)) }, (_, i) => { const q = i * sr / 24000, j = Math.floor(q); return x[j] + ((x[j + 1] ?? x[j]) - x[j]) * (q - j) })
  const r = await enc.run({ audio_values: new o.Tensor('float32', y, [1, y.length]) }), [c, p, v, f] = enc.outputNames.map(n => r[n]), np = Math.min(SEG * 25, p.dims[1]), nf = np * 2
  fs.writeFileSync(`nucleo/timbres/${voz}.${lengua}.bin`, Buffer.from(Float32Array.from([c.dims[1], np, nf, ...c.data, ...Array.from(p.data, Number).slice(0, np), ...v.data, ...f.data.slice(0, nf * 80)]).buffer)); console.log(lengua, voz, sr, (y.length / 24000).toFixed(1) + ' s', c.dims, p.dims, f.dims)
}
fs.rmSync(t, { recursive: true, force: true })
