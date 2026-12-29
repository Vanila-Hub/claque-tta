// El chat de la app real con una IA de mentira que escribe markdown a trozos. Uso: node prueba/chat.mjs
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import electron from 'electron'
const D = path.resolve('prueba/sal/chat'), PU = 9345, dorme = s => new Promise(r => setTimeout(r, s * 1000)); fs.rmSync(D, { recursive: true, force: true, maxRetries: 20, retryDelay: 500 }); fs.mkdirSync(D, { recursive: true })
const TXT = `Ya tengo **la idea**. Te propongo un vídeo de *30 segundos*:

1. **Gancho** en los 2 primeros segundos
2. Tres planos con \`zoom\` corto
   - uno de cerca
   - otro de lejos
3. Cierre con tu nombre

### Qué cambia

| Opción | Ritmo | Para |
| --- | --- | --- |
| Dinámico | Rápido | TikTok |
| Cine | Lento | YouTube |

> Si no dices nada, voy con la primera.

- [x] Música elegida
- [ ] Subtítulos

\`\`\`
0:00 gancho
0:02 plano 1
\`\`\`

Más ideas en [la guía](https://example.com/guia?a=1). [malo](javascript:alert(1)) <img src=x onerror="window.colado=1"><script>window.colado=1</script> ![foto](http://127.0.0.1:1/espia.png)

`, LARGO = Array.from({ length: 70 }, (_, i) => `Línea **${i + 1}** de una respuesta larga.`).join('\n\n'); let vez = 0
const srv = http.createServer((q, r) => { q.resume(); q.on('end', async () => { if (q.url.endsWith('/models')) return r.end(JSON.stringify({ data: [{ id: 'uno', created: 1 }] })); r.writeHead(200, { 'content-type': 'text/event-stream' }); const s = vez++ ? LARGO : TXT; for (let i = 0; i < s.length; i += 12) { r.write(`data: ${JSON.stringify({ choices: [{ delta: { content: s.slice(i, i + 12) } }] })}\n\n`); await dorme(.02) } r.end(`data: ${JSON.stringify({ choices: [{ delta: {}, finish_reason: 'stop' }] })}\n\ndata: [DONE]\n\n`) }) }); await new Promise(r => srv.listen(0, '127.0.0.1', r))
const app = spawn(electron, ['.', `--remote-debugging-port=${PU}`], { env: { ...process.env, CLIPPER_PRUEBA: D, PATH: path.resolve('../Clipper/resources/ff') + path.delimiter + process.env.PATH }, stdio: ['ignore', 'pipe', 'pipe'] }); let log = ''; for (const s of [app.stdout, app.stderr]) s.on('data', d => { log += d })
const tope = setTimeout(() => { console.log('FALLO: atascada'); app.kill(); process.exit(1) }, 90000); tope.unref()
try {
  for (let i = 0; i < 80 && !log.includes('LISTA'); i++) await dorme(.25); assert.ok(log.includes('LISTA'), 'no abre: ' + log.slice(-800))
  const pg = (await (await fetch(`http://127.0.0.1:${PU}/json`)).json()).find(p => p.url.includes('index.html')), ws = new WebSocket(pg.webSocketDebuggerUrl); await new Promise(r => { ws.onopen = r }); let n = 0; const esp = new Map(), malos = [], red = []; ws.onmessage = m => { const j = JSON.parse(m.data); if (j.id) esp.get(j.id)(j.result ?? j); else if (j.method === 'Runtime.exceptionThrown') malos.push(j.params.exceptionDetails.exception?.description); else if (j.method === 'Network.requestWillBeSent') red.push(j.params.request.url) }
  const cdp = (m, p = {}) => new Promise(r => { esp.set(++n, r); ws.send(JSON.stringify({ id: n, method: m, params: p })) }), js = async e => { const r = await cdp('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description ?? 'js'); return r.result?.value }, foto = async f => { await dorme(.4); fs.writeFileSync(path.resolve('prueba/sal', f + '.png'), Buffer.from((await cdp('Page.captureScreenshot')).data, 'base64')) }, escribe = async x => js(`document.getElementById('tc').value=${JSON.stringify(x)};document.getElementById('fc').requestSubmit()`), acaba = async () => { for (let i = 0; i < 100 && !await js(`document.getElementById('parar').hidden`); i++) await dorme(.1) }
  await cdp('Runtime.enable'); await cdp('Network.enable'); await cdp('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false }); while (!await js('!!window.prueba')) await dorme(.1); await js('prueba.sal()')
  await js(`clipper.charla('conectar',{ia:'otra',clave:'x',url:'http://127.0.0.1:${srv.address().port}/v1'}).then(()=>1)`); await cdp('Page.reload'); await dorme(2.5)
  await escribe('Hazme un vídeo **literal**'); await dorme(.35); const medio = await js(`document.querySelector('#feed .el')?.innerText`), vivas = await js(`document.querySelectorAll('.md [data-sd-animate]').length`); assert.ok(medio && !medio.includes('**'), 'a medias se ven asteriscos: ' + medio); assert.ok(vivas > 0, 'no entra suave'); const nodo = await js(`(window.n0=document.querySelector('#feed .el'),1)`); await acaba(); await dorme(.4)
  const q = await js(`(()=>{const m=document.querySelector('#feed .el'),c=s=>m.querySelectorAll(s).length;return{mismo:m===window.n0,ol:c('ol'),li:c('li'),tr:c('tr'),bq:c('blockquote'),pre:c('pre'),h:c('h3'),marcas:c('input[type=checkbox]'),enl:[...m.querySelectorAll('[data-enlace]')].map(b=>b.dataset.enlace),img:c('img'),scr:c('script'),a:c('a'),texto:m.innerText,yo:document.querySelector('#feed .yo').textContent,colado:!!window.colado}})()`)
  assert.ok(q.mismo); assert.deepEqual([q.ol, q.tr, q.bq, q.pre, q.h, q.marcas], [1, 3, 1, 1, 1, 2]); assert.equal(q.li, 7); assert.deepEqual(q.enl, ['https://example.com/guia?a=1']); assert.deepEqual([q.img, q.scr, q.a, q.colado], [0, 0, 0, false]); assert.equal(q.yo, 'Hazme un vídeo **literal**'); assert.ok(!red.some(u => u.includes('espia'))); assert.equal(await js('innerWidth-document.documentElement.scrollWidth'), 0); console.log('markdown, a medias y sin colar nada: bien')
  await js(`document.getElementById('feed').scrollTop=0`); await foto('12-chat'); await js(`document.getElementById('tc').value='Un encargo largo '.repeat(30);document.getElementById('tc').focus()`); assert.ok(await js(`document.getElementById('tc').clientHeight`) > 90, 'la caja no crece'); await foto('12c-caja'); await js(`document.getElementById('tc').value=''`); await js(`document.querySelector('#vistas [data-modo=pro]').disabled=false;prueba.modo('pro');document.getElementById('feed').scrollTop=1e9`); await foto('12b-chat-pro'); await js(`prueba.modo('facil')`)
  // baja solo mientras escribe; si subes a leer, no te mueve
  const fondo = () => js(`(f=>f.scrollHeight-f.scrollTop-f.clientHeight)(document.getElementById('feed'))`); await escribe('otra'); await dorme(.5); assert.ok(await js(`!document.getElementById('parar').hidden && document.getElementById('enviar').hidden`)); await foto('12d-parar'); for (let i = 0; i < 6; i++) { await dorme(.2); const x = await js(`new Promise(r=>requestAnimationFrame(()=>setTimeout(()=>r((f=>f.scrollHeight-f.scrollTop-f.clientHeight)(document.getElementById('feed'))))))`); assert.ok(x < 60, 'no baja solo: ' + x) } const p = await js(`(r=>({x:r.x+90,y:r.y+90}))(document.getElementById('feed').getBoundingClientRect())`), sube = () => js(`document.getElementById('feed').scrollTop`); await cdp('Input.dispatchMouseEvent', { type: 'mouseWheel', ...p, deltaX: 0, deltaY: -300 }); for (let i = 0; i < 30 && await fondo() < 200; i++) await dorme(.1); await dorme(.3); const y0 = await sube(); await dorme(.6); assert.ok(Math.abs(await sube() - y0) < 5, 'te mueve al leer: ' + y0 + ' a ' + await sube() + ' pegado, fondo ' + await fondo()); for (let i = 0; i < 3; i++) await cdp('Input.dispatchMouseEvent', { type: 'mouseWheel', ...p, deltaX: 0, deltaY: 3000 }); await dorme(1); assert.ok(await fondo() < 60, 'al bajar no se engancha'); await cdp('Input.dispatchMouseEvent', { type: 'mouseWheel', ...p, deltaX: 0, deltaY: -300 }); for (let i = 0; i < 30 && await fondo() < 200; i++) await dorme(.1); const f0 = await fondo(), y1 = await sube(); await acaba(); assert.ok(await fondo() > 60, `se vuelve a enganchar sola: fondo ${f0} a ${await fondo()}, sitio ${y1} a ${await sube()}`); console.log('desplazamiento: bien')
  assert.equal(await js(`[...document.querySelectorAll('#feed .el')].at(-1).querySelectorAll('p').length+[...document.querySelectorAll('#feed .el')].at(-1).querySelector('p:last-child').innerText`), '70Línea 70 de una respuesta larga.')
  assert.deepEqual(malos, []); ws.close(); console.log('chat: bien')
} catch (e) { console.log('FALLO', e.message.slice(0, 1500)); process.exitCode = 1 } finally { app.kill(); srv.close(); srv.closeAllConnections(); setTimeout(() => process.exit(), 400) }
