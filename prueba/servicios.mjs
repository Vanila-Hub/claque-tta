// Llega de verdad a cada servicio de IA? Con una clave falsa tienen que contestar "clave no valida", no otra cosa. Uso: node prueba/servicios.mjs
import assert from 'node:assert/strict'
import { IAS, modelos } from '../nucleo/ias.js'
const F = 'clave-falsa-de-prueba', mal = []
const mira = async (n, url, comprueba) => { let r; try { r = 'ha aceptado una clave falsa: ' + (await modelos(url, F, n, comprueba)).length + ' modelos' } catch (e) { r = e.message } const ok = r === 'Esa clave no es válida'; console.log(ok ? 'bien ' : 'MAL  ', n, ok ? '' : r); if (!ok) mal.push(n) }
await Promise.all([...['openai', 'gemini', 'openrouter'].map(k => mira(IAS[k].nombre, IAS[k].url, IAS[k].comprueba)), ...Object.entries({ Mistral: 'https://api.mistral.ai/v1', DeepSeek: 'https://api.deepseek.com/v1', Groq: 'https://api.groq.com/openai/v1', xAI: 'https://api.x.ai/v1', Together: 'https://api.together.xyz/v1' }).map(([n, u]) => mira(n + ' (Otra)', u))])
const c = await fetch('https://api.anthropic.com/v1/models', { headers: { 'x-api-key': F, 'anthropic-version': '2023-06-01' } }); console.log(c.status === 401 ? 'bien ' : 'MAL  ', 'Claude', c.status); if (c.status !== 401) mal.push('Claude')
assert.deepEqual(mal, []); console.log('servicios: bien')
