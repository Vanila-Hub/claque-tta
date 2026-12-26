const fs = require('node:fs'), path = require('node:path'), [d, wav] = process.argv.slice(2)
try {
  const s = require('sherpa-onnx-node'), f = x => path.join(d, x), R = new s.OfflineRecognizer({ featConfig: { sampleRate: 16000, featureDim: 80 }, modelConfig: { transducer: { encoder: f('encoder.int8.onnx'), decoder: f('decoder.int8.onnx'), joiner: f('joiner.int8.onnx') }, tokens: f('tokens.txt'), numThreads: Math.max(2, Math.min(6, require('node:os').cpus().length - 1)), provider: 'cpu', modelType: 'nemo_transducer' } })
  const b = fs.readFileSync(wav), x = new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + (b.length & ~3))), S = 16000, P = []
  for (let a = 0; a < x.length;) {
    let e = Math.min(x.length, a + 30 * S); if (e < x.length) { let m = Infinity, k = e; for (let i = e - 6 * S; i < e; i += 800) { let q = 0; for (let j = i; j < i + 3200 && j < x.length; j++) q += Math.abs(x[j]); if (q < m) { m = q; k = i + 1600 } } e = k }
    const st = R.createStream(); st.acceptWaveform({ sampleRate: S, samples: x.slice(a, e) }); R.decode(st); const r = R.getResult(st), W = []
    r.tokens.forEach((t, i) => { const h = a / S + r.timestamps[i]; if (/^[ \u2581]/.test(t) || !W.length) W.push([t.replace(/^[ \u2581]+/, ''), h, h + .2]); else { W.at(-1)[0] += t; if (!/^[.,;:!?…¿¡]+$/.test(t)) W.at(-1)[2] = h + .15 } }); W.forEach((w, i) => { w[2] = Math.min(W[i + 1]?.[1] ?? e / S, Math.max(w[2], w[1] + .25)) }); P.push(...W.filter(w => w[0])); a = e
  }
  process.send({ palabras: P }, () => process.exit(0))
} catch (e) { process.send({ error: e.message }, () => process.exit(1)) }
