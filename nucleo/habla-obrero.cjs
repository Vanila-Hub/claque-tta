// Lee frases en voz alta con el modelo local (Supertonic 3) y las guarda en .wav. Va en un proceso aparte para no parar la ventana.
const fs = require('node:fs'), path = require('node:path'), [d, orden] = process.argv.slice(2)
try {
  const s = require('sherpa-onnx-node'), f = x => path.join(d, x), { frases, sid, lengua, velocidad } = JSON.parse(fs.readFileSync(orden, 'utf8'))
  const V = new s.OfflineTts({ model: { supertonic: { durationPredictor: f('duration_predictor.int8.onnx'), textEncoder: f('text_encoder.int8.onnx'), vectorEstimator: f('vector_estimator.int8.onnx'), vocoder: f('vocoder.int8.onnx'), ttsJson: f('tts.json'), unicodeIndexer: f('unicode_indexer.bin'), voiceStyle: f('voice.bin') }, numThreads: Math.max(2, Math.min(6, require('node:os').cpus().length - 1)), provider: 'cpu' }, maxNumSentences: 1 })
  if (sid >= V.numSpeakers) throw Error(`Solo hay ${V.numSpeakers} voces`)
  frases.forEach(({ texto, archivo }, i) => {
    const a = V.generate({ text: texto, enableExternalBuffer: false, generationConfig: new s.GenerationConfig({ sid, speed: velocidad, numSteps: 10, extra: { lang: lengua } }) }), x = a.samples, S = a.sampleRate; let m = 0; for (const v of x) m = Math.max(m, Math.abs(v)); if (!(m > .001)) throw Error('La voz ha salido vacia')
    // fuera el silencio de los lados, y todas al mismo volumen
    let p = 0, u = x.length - 1; while (p < u && Math.abs(x[p]) < m * .02) p++; while (u > p && Math.abs(x[u]) < m * .02) u--; p = Math.max(0, p - Math.round(S * .04)); u = Math.min(x.length, u + Math.round(S * .12)); s.writeWave(archivo, { samples: Float32Array.from(x.subarray(p, u), v => v / m * .84), sampleRate: S }); process.send?.({ hecha: i + 1 })
  })
  process.send({ listo: true }, () => process.exit(0))
} catch (e) { process.send({ error: e.message }, () => process.exit(1)) }
