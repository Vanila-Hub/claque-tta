// Lee frases en voz alta con Chatterbox V3 (Resemble AI, MIT) y las guarda en .wav. En un proceso aparte, solo con el procesador.
const fs = require('node:fs'), os = require('node:os'), path = require('node:path'), [d, orden] = process.argv.slice(2)
const INI = 6561, FIN = 6562, S = 24000
;(async () => {
  const o = require('onnxruntime-node'), { frases, timbre, lengua } = JSON.parse(fs.readFileSync(orden, 'utf8')), nucleos = os.cpus().length
  const T = (k, a, s) => new o.Tensor(k, a, s), I = a => T('int64', BigInt64Array.from(a, BigInt), [1, a.length]), abre = (n, q) => o.InferenceSession.create(path.join(d, n + '.onnx'), { executionProviders: ['cpu'], logSeverityLevel: 3, intraOpNumThreads: Math.max(2, Math.min(6, nucleos >> 1)), ...q })
  // sin "parallel" y dos hilos de reparto, el generador de sonido tarda casi 4 minutos en abrirse
  const [emb, L, dec] = await Promise.all([abre('embed_tokens'), abre('language_model_q4'), abre('conditional_decoder', { executionMode: 'parallel', interOpNumThreads: 2, enableMemPattern: false, graphOptimizationLevel: 'basic', intraOpNumThreads: Math.max(2, Math.min(8, nucleos >> 1)) })])
  // el timbre: lo que saca "speech_encoder" de una muestra de voz, ya calculado (herramientas/timbres.mjs)
  const z = fs.readFileSync(timbre), f = new Float32Array(z.buffer.slice(z.byteOffset, z.byteOffset + z.length)), [nc, np, nf] = f; let p = 3; const toma = n => f.slice(p, p += n), cond = toma(nc * 1024), muestra = Array.from(toma(np)), xv = toma(192), pf = toma(nf * 80)
  // el texto, en trozos del vocabulario del modelo
  const t = JSON.parse(fs.readFileSync(path.join(d, 'tokenizer.json'), 'utf8')), V = t.model.vocab, R = new Map(t.model.merges.map((m, i) => [Array.isArray(m) ? m.join(' ') : m, i])), E = new Map(t.added_tokens.map(a => [a.content, a.id]))
  const une = x => { let s = [...x]; for (;;) { let b = -1, r = Infinity; for (let i = 0; i < s.length - 1; i++) { const q = R.get(s[i] + ' ' + s[i + 1]); if (q < r) { r = q; b = i } } if (b < 0) return s.map(c => V[c] ?? 1); const A = s[b], B = s[b + 1], n = []; for (let i = 0; i < s.length; i++) if (s[i] === A && s[i + 1] === B) { n.push(A + B); i++ } else n.push(s[i]); s = n } }
  const ids = x => [E.get(`[${lengua}]`), ...x.normalize('NFKD').split(' ').flatMap((w, i) => [...(i ? [E.get('[SPACE]')] : []), ...(w.match(/[\p{L}\p{M}\p{N}_]+|[^\p{L}\p{M}\p{N}_\s]+/gu) ?? []).flatMap(une)])]
  const limpia = x => { x = x.replace(/[\[\]<>*_#]|\p{Extended_Pictographic}|\uFE0F/gu, '').replace(/[“”«»]/g, '"').replace(/…|\.\.\./g, ',').replace(/\s*[—–]\s*/g, ', ').replace(/\s+/g, ' ').trim(); return /[.!?]"?$/.test(x) ? x : x.replace(/[,;:\s]+$/, '') + '.' }
  const parte = x => { const T = []; for (const s of x.match(/[^.!?]+[.!?]+["']?\s*|[^.!?]+$/g) ?? [x]) for (const c of s.length > 240 ? s.match(/.{1,220}(?:[,;:]\s|\s|$)/g) : [s]) if (T.length && (T.at(-1) + c).length <= 200) T.at(-1).length && (T[T.length - 1] += c); else T.push(c); return T.map(limpia).filter(c => /[\p{L}\p{N}]/u.test(c)) }
  /** De texto a "piezas de voz" (25 por segundo). null: no ha sabido acabar. */
  async function dice(txt, semilla) {
    let s = semilla * 7919 + txt.length; const azar = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }
    const mete = (a, q) => emb.run({ input_ids: I(a), position_ids: I(q), exaggeration: T('float32', [.5], [1]) }).then(r => r[emb.outputNames[0]]), id = [6563, 255, ...ids(txt), 0, INI, INI]; let e = await mete(id, id.map((v, i) => v >= INI ? 0 : i - 1)), n = nc + id.length; { const j = new Float32Array(n * 1024); j.set(cond); j.set(e.data, cond.length); e = T('float32', j, [1, n, 1024]) }
    const antes = {}, G = [], ya = new Set([INI]), tope = Math.round(60 + txt.length * 3); for (const k of L.inputNames) if (k.startsWith('past')) antes[k] = T('float32', new Float32Array(0), [1, 16, 0, 64])
    for (let i = 0; i < tope; i++) {
      const r = await L.run({ inputs_embeds: e, attention_mask: I(Array(n).fill(1)), ...antes }), lo = r[L.outputNames[0]], a = lo.data.slice(-lo.dims[2]); for (const g of ya) a[g] = a[g] < 0 ? a[g] * 1.2 : a[g] / 1.2
      // con un poco de azar: eligiendo siempre lo mas probable se queda callado sin acabar
      let m = 0; for (let k = 1; k < a.length; k++) if (a[k] > a[m]) m = k; const M = a[m], P = []; let suma = 0; for (let k = 0; k < a.length; k++) { const v = Math.exp((a[k] - M) / .7); if (v >= .05) { P.push([k, v]); suma += v } } let u = azar() * suma; for (const [k, v] of P) if ((u -= v) <= 0) { m = k; break }
      if (m === FIN) return G.length > txt.length * .6 ? G : null; G.push(m); ya.add(m); for (const k in antes) antes[k] = r[k.replace('past_key_values', 'present')]; n++; e = await mete([m], [i + 1])
    } return null
  }
  const suena = async G => { const g = [...muestra, ...G.filter(v => v < INI)]; return (await dec.run({ speech_tokens: I(g), speaker_embeddings: T('float32', xv, [1, 192]), speaker_features: T('float32', pf, [1, nf, 80]) }))[dec.outputNames[0]].data.slice(0, -960) }
  /** Fuera el silencio de los lados, y todas al mismo volumen. */
  const recorta = x => { let m = 0; for (const v of x) m = Math.max(m, Math.abs(v)); if (!(m > .01)) throw Error('La voz ha salido vacia'); let a = 0, b = x.length - 1; while (a < b && Math.abs(x[a]) < m * .02) a++; while (b > a && Math.abs(x[b]) < m * .02) b--; return Float32Array.from(x.subarray(Math.max(0, a - S * .04), Math.min(x.length, b + S * .12)), v => v / m * .84) }
  const guarda = (archivo, X) => { const n = X.reduce((s, x) => s + x.length, 0), b = Buffer.alloc(44 + n * 2); b.write('RIFF'); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(S, 24); b.writeUInt32LE(S * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40); let i = 44; for (const x of X) for (const v of x) { b.writeInt16LE(Math.round(v * 32767), i); i += 2 } fs.writeFileSync(archivo, b) }
  let sonido = Promise.resolve() // mientras una frase se convierte en sonido, se va pensando la siguiente
  for (const [i, { texto, archivo }] of frases.entries()) {
    const P = []; for (const c of parte(texto)) { let G = null; for (let s = 1; s <= 4 && !G; s++) G = await dice(c, s); if (!G) throw Error('Chatterbox no ha sabido leer: ' + c.slice(0, 40)); P.push(G) } if (!P.length) throw Error('No hay nada que leer')
    await sonido; sonido = (async () => { const X = []; for (const G of P) { if (X.length) X.push(new Float32Array(S * .1)); X.push(recorta(await suena(G))) } guarda(archivo, X); process.send?.({ hecha: i + 1 }) })(); sonido.catch(() => {})
  }
  await sonido; process.send({ listo: true }, () => process.exit(0))
})().catch(e => process.send({ error: e.message }, () => process.exit(1)))
