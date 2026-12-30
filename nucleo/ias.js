// Las IA que sabe usar el chat. Tres formas de hablar: Claude, OpenAI (Responses) y la compatible que entienden casi todas las demas.
// La conversacion se guarda siempre con los bloques de Claude; aqui se traduce al salir y al volver.
// prefiere: con que modelo se empieza; el mas nuevo de la lista puede ser uno raro o caro
export const IAS = {
  claude: { nombre: 'Claude', tipo: 'claude', url: 'https://api.anthropic.com', web: 'https://platform.claude.com/settings/keys', pista: 'sk-ant-…' },
  openai: { nombre: 'OpenAI', tipo: 'respuestas', url: 'https://api.openai.com/v1', web: 'https://platform.openai.com/api-keys', prefiere: /^gpt-\d+(\.\d+)?$/, pista: 'sk-…' },
  gemini: { nombre: 'Gemini', tipo: 'chat', url: 'https://generativelanguage.googleapis.com/v1beta/openai', web: 'https://aistudio.google.com/apikey', prefiere: /^gemini-flash-latest$|^gemini-[\d.]+-flash$/, pista: 'Clave de Google AI Studio' },
  openrouter: { nombre: 'OpenRouter', tipo: 'chat', url: 'https://openrouter.ai/api/v1', web: 'https://openrouter.ai/keys', comprueba: '/key', prefiere: /^openrouter\/auto$/, pista: 'sk-or-…' },
  local: { nombre: 'En mi ordenador', tipo: 'chat', url: 'http://127.0.0.1:11434/v1', otras: ['http://127.0.0.1:1234/v1'], sinClave: true },
  otra: { nombre: 'Otra', tipo: 'chat', url: '', sinClave: true, pideUrl: true, pista: 'Déjala vacía si no hace falta' }
}
const NO_CHARLA = /embed|whisper|tts|audio|realtime|transcri|dall-e|image|moderation|sora|veo|imagen|lyria|aqa|babbage|davinci|instruct|rerank|guard/i
const espera = s => new Promise(r => setTimeout(r, s * 1000))
export const limpiaUrl = u => {
  let x; try { x = new URL(String(u ?? '').trim()) } catch { throw Error('Escribe la dirección completa, por ejemplo https://servidor.com/v1') }
  if (x.protocol !== 'https:' && !(x.protocol === 'http:' && ['127.0.0.1', 'localhost', '[::1]'].includes(x.hostname))) throw Error('La dirección tiene que empezar por https://, salvo si está en tu ordenador')
  return x.href.replace(/\/+$/, '').replace(/\/chat\/completions$/, '')
}
/** Pregunta que modelos hay; sirve tambien para comprobar la clave. */
export async function modelos(url, clave, nombre, comprueba) { // comprueba: donde mirar la clave si la lista de modelos es publica
  if (comprueba) { const r = await fetch(url + comprueba, { headers: { authorization: 'Bearer ' + clave }, signal: AbortSignal.timeout(20000) }).catch(() => { throw Error(`Sin conexión con ${nombre}`) }); if (!r.ok) throw Error([400, 401, 403].includes(r.status) ? 'Esa clave no es válida' : `${nombre} ha respondido ${r.status}`) }
  const r = await fetch(url + '/models', { headers: clave ? { authorization: 'Bearer ' + clave } : {}, signal: AbortSignal.timeout(20000) }).catch(() => { throw Error(`Sin conexión con ${nombre}`) })
  if (!r.ok) throw Error([400, 401, 403].includes(r.status) ? 'Esa clave no es válida' : `${nombre} ha respondido ${r.status}`)
  const j = await r.json().catch(() => ({})), L = (j.data ?? []).filter(m => m?.id && !NO_CHARLA.test(m.id) && !(m.supported_parameters && !m.supported_parameters.includes('tools')))
  return L.sort((a, b) => (b.created ?? 0) - (a.created ?? 0)).map(m => String(m.id).replace(/^models\//, '')).slice(0, 400)
}
async function pedir({ url, clave, cuerpo, signal, nombre }) {
  for (let i = 0; ; i++) {
    const r = await fetch(url, { method: 'POST', signal, headers: { 'content-type': 'application/json', ...(clave && { authorization: 'Bearer ' + clave }) }, body: JSON.stringify(cuerpo) }).catch(e => { throw signal.aborted ? e : Error(`Sin conexión con ${nombre}`) })
    if (r.ok) return r
    const t = await r.text().catch(() => ''); let m = t.slice(0, 300); try { const j = JSON.parse(t), e = (Array.isArray(j) ? j[0] : j).error; m = e?.message ?? e ?? m } catch {}
    if ([429, 500, 502, 503].includes(r.status) && i < 3 && !/quota|billing|credit/i.test(m)) { await espera(Math.min(30, +r.headers.get('retry-after') || 2 ** (i + 1))); signal.throwIfAborted(); continue }
    const e = Error(r.status === 401 ? `La clave de ${nombre} ya no es válida` : r.status === 402 || /quota|billing|credit/i.test(m) ? `No queda saldo o cuota en tu cuenta de ${nombre}` : `${nombre}: ${m || r.status}`); e.estado = r.status; e.detalle = String(m); throw e
  }
}
async function* eventos(r) {
  const d = new TextDecoder(); let b = ''
  const saca = l => { const x = l.startsWith('data:') ? l.slice(5).trim() : ''; return x && x !== '[DONE]' ? JSON.parse(x) : null }
  for await (const c of r.body) { b += d.decode(c, { stream: true }); let i; while ((i = b.indexOf('\n')) >= 0) { const e = saca(b.slice(0, i).trimEnd()); b = b.slice(i + 1); if (e) yield e } }
  const e = saca(b.trim()); if (e) yield e
}
const entrada = s => { try { return s ? JSON.parse(s) : {} } catch { return {} } }
const foto = b => `data:${b.source.media_type};base64,${b.source.data}`
const textoDe = c => (Array.isArray(c) ? c : [{ type: 'text', text: String(c) }]).filter(x => x.type === 'text').map(x => x.text).join('\n')

// ---- compatible con OpenAI: Gemini, OpenRouter, Ollama, LM Studio y casi todas ----
function aChat(msgs, sistema, sinFotos) {
  const R = [{ role: 'system', content: sistema }]
  for (const m of msgs) {
    if (m.role === 'assistant') { const t = textoDe(m.content), h = m.crudo ?? []; R.push({ role: 'assistant', content: t || (h.length ? null : '…'), ...(h.length && { tool_calls: h }) }); continue }
    const fotos = [], dice = []
    for (const b of m.content) if (b.type === 'tool_result') { R.push({ role: 'tool', tool_call_id: b.tool_use_id, content: (b.is_error ? 'ERROR: ' : '') + (textoDe(b.content) || 'hecho') }); if (Array.isArray(b.content)) fotos.push(...b.content.filter(x => x.type === 'image')) } else if (b.type === 'text') dice.push({ type: 'text', text: b.text })
    if (fotos.length) dice.push({ type: 'text', text: sinFotos ? '(Hay fotogramas, pero este modelo no puede ver imágenes. Dilo al usuario y guíate por los datos.)' : 'Fotogramas pedidos por la herramienta:' }, ...(sinFotos ? [] : fotos.map(b => ({ type: 'image_url', image_url: { url: foto(b) } }))))
    if (dice.length) R.push({ role: 'user', content: dice.every(x => x.type === 'text') ? dice.map(x => x.text).join('\n') : dice })
  }
  return R
}
async function turnoChat(o) {
  const cuerpo = { model: o.modelo, stream: true, messages: aChat(o.msgs, o.sistema, o.sinFotos), tools: o.defs.map(d => ({ type: 'function', function: { name: d.name, description: d.description, parameters: d.input_schema } })) }
  const r = await pedir({ ...o, url: o.url + '/chat/completions', cuerpo }); let texto = '', fin = null; const H = []
  for await (const e of eventos(r)) {
    if (e.error) throw Error(`${o.nombre}: ${e.error.message ?? e.error}`)
    const c = e.choices?.[0]; if (!c) continue; if (c.delta?.content) { texto += c.delta.content; o.alTexto(c.delta.content) }
    for (const h of c.delta?.tool_calls ?? []) { // se conservan los campos de mas: Gemini necesita que vuelva su firma
      let i = h.index ?? (h.id ? H.length : H.length - 1); if (h.id && H[i]?.id && H[i].id !== h.id) i = H.length
      const { index, function: f, ...x } = h; H[i] ??= { type: 'function', function: { name: '', arguments: '' } }; Object.assign(H[i], x); if (f?.name) H[i].function.name = f.name; if (f?.arguments) H[i].function.arguments += typeof f.arguments === 'string' ? f.arguments : JSON.stringify(f.arguments)
    }
    fin = c.finish_reason ?? fin
  }
  const crudo = H.filter(Boolean); crudo.forEach((h, i) => { h.id ||= `h_${Date.now()}_${i}`; h.function.arguments ||= '{}' })
  return { fin: crudo.length ? 'tool_use' : fin === 'length' ? 'max_tokens' : fin === 'content_filter' ? 'refusal' : 'end_turn', crudo, bloques: [...(texto ? [{ type: 'text', text: texto }] : []), ...crudo.map(h => ({ type: 'tool_use', id: h.id, name: h.function.name, input: entrada(h.function.arguments) }))] }
}

// ---- OpenAI: sus modelos nuevos solo usan herramientas por aqui ----
/** El fallo que llega a mitad de respuesta. Segun el caso viene suelto, en "error" o en "response.error". */
function motivo(nombre, e) {
  const x = e.response?.error ?? e.error ?? e, codigo = [x.code, x.type].join(' ')
  return Error(/quota|billing|credit/i.test(codigo + x.message) ? `No queda saldo o cuota en tu cuenta de ${nombre}` : `${nombre}: ${x.message || x.code || 'ha fallado'}`)
}
function aRespuestas(msgs, sinFotos) {
  const R = [], parte = b => b.type === 'image' ? sinFotos ? { type: 'input_text', text: '(imagen no disponible para este modelo)' } : { type: 'input_image', image_url: foto(b) } : { type: 'input_text', text: b.text }
  for (const m of msgs) {
    if (m.role === 'assistant') { if (m.crudo) R.push(...m.crudo); else R.push({ role: 'assistant', content: textoDe(m.content) }); continue }
    const dice = []; for (const b of m.content) if (b.type === 'tool_result') R.push({ type: 'function_call_output', call_id: b.tool_use_id, output: (Array.isArray(b.content) ? b.content : [{ type: 'text', text: String(b.content) }]).map(parte) }); else dice.push(parte(b))
    if (dice.length) R.push({ role: 'user', content: dice })
  }
  return R
}
async function turnoRespuestas(o) {
  const cuerpo = { model: o.modelo, stream: true, store: false, instructions: o.sistema, input: aRespuestas(o.msgs, o.sinFotos), tools: o.defs.map(d => ({ type: 'function', name: d.name, description: d.description, parameters: d.input_schema, strict: false })), ...(!o.sinRazonar && { include: ['reasoning.encrypted_content'] }) }
  const r = await pedir({ ...o, url: o.url + '/responses', cuerpo }); let f = null; const hechos = []
  for await (const e of eventos(r)) {
    if (e.type === 'response.output_text.delta') o.alTexto(e.delta); else if (e.type === 'response.output_item.done') hechos.push(e.item)
    else if (e.type === 'response.completed' || e.type === 'response.incomplete') f = e.response; else if (e.type === 'response.failed' || e.type === 'error') throw motivo(o.nombre, e)
  }
  if (!f) throw Error(`${o.nombre}: la respuesta se ha cortado`)
  const S = f.output?.length ? f.output : hechos, B = []; for (const x of S) if (x.type === 'message') { const t = x.content.map(c => c.text ?? c.refusal ?? '').join(''); if (t) B.push({ type: 'text', text: t }) } else if (x.type === 'function_call') B.push({ type: 'tool_use', id: x.call_id, name: x.name, input: entrada(x.arguments) })
  return { fin: B.some(b => b.type === 'tool_use') ? 'tool_use' : f.status === 'incomplete' ? 'max_tokens' : 'end_turn', crudo: S, bloques: B }
}

/** Un turno. Si el modelo no admite imagenes o razonamiento cifrado, repite sin ellos y lo recuerda en "memoria". */
export async function turno(tipo, o, memoria) {
  for (;;) try { return await (tipo === 'respuestas' ? turnoRespuestas : turnoChat)({ ...o, ...memoria }) } catch (e) {
    const d = e.detalle ?? ''
    if (!memoria.sinFotos && e.estado >= 400 && /image|vision|multimodal|mmproj/i.test(d)) memoria.sinFotos = true
    else if (tipo === 'respuestas' && !memoria.sinRazonar && e.estado === 400 && /encrypted|include/i.test(d)) memoria.sinRazonar = true
    else if (/does not support tools|tool.*not supported|no endpoints found that support tool/i.test(d)) throw Error('Ese modelo no sabe usar herramientas y no puede editar. Elige otro')
    else throw e
  }
}
