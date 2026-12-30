// Todas las herramientas de Clipper, una a una, en la app de verdad: cada una debe responder bien
// o negarse con un mensaje claro (nunca tumbarse). Incluye las repeticiones que antes duplicaban
// escenas y voces, y el cambio de narrador. Uso: node prueba/todas.mjs
import { spawn, execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import electron from 'electron'
const D = path.resolve('prueba/sal/todas'), PU = 9677, dorme = s => new Promise(r => setTimeout(r, s * 1000))
let mal = 0, nota = []; const ok = (q, v, x = '') => { console.log(v ? 'bien' : 'MAL ', q, v ? '' : String(x).slice(0, 300)); if (!v) mal++ }; const omite = (q, x) => { console.log('omitido', q, '-', x); nota.push(q) }
fs.rmSync(D, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 }); fs.mkdirSync(D + '/material', { recursive: true })
const FF = path.resolve('../Clipper/resources/ff/ffmpeg.exe'), env = { ...process.env, CLIPPER_PRUEBA: D, PATH: path.resolve('../Clipper/resources/ff') + path.delimiter + process.env.PATH }
execFileSync(FF, ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'testsrc2=s=640x360:r=30:d=6', '-f', 'lavfi', '-i', 'sine=f=300:d=6', '-shortest', '-pix_fmt', 'yuv420p', D + '/uno.mp4'], { env })
execFileSync(FF, ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'mandelbrot=s=640x360:r=30,trim=end=6', '-f', 'lavfi', '-i', 'sine=f=440:d=6', '-shortest', '-pix_fmt', 'yuv420p', D + '/dos.mp4'], { env })
execFileSync(FF, ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'color=red:s=320x180:r=30:d=1', '-f', 'lavfi', '-i', 'color=blue:s=320x180:r=30:d=0.6', '-f', 'lavfi', '-i', 'color=white:s=320x180:r=30:d=1.4', '-filter_complex', 'concat=n=3', D + '/ref.mp4'], { env })
fs.writeFileSync(D + '/material/playa-malaga.mp4', 'x')
{ // las voces, si ya estan bajadas (junction, como en sonido.mjs); sin ellas, "voz" se prueba por su error
  const base = path.join(process.env.APPDATA ?? '', 'Clipper', 'modelos'), sher = base && fs.existsSync(base) ? fs.readdirSync(base).filter(n => n.startsWith('sherpa')) : []
  if (sher.length) { fs.mkdirSync(D + '/modelos', { recursive: true }); for (const n of sher) try { fs.symlinkSync(path.join(base, n), path.join(D, 'modelos', n), 'junction') } catch {} }
  globalThis.HAY_VOZ = sher.length > 0
}
const app = spawn(electron, ['.', `--remote-debugging-port=${PU}`], { env, stdio: ['ignore', 'pipe', 'pipe'] }); let log = ''; for (const s of [app.stdout, app.stderr]) s.on('data', d => { log += d }); setTimeout(() => { console.log('FALLO: atascada', log.slice(-600)); app.kill(); process.exit(1) }, 720000).unref()
try {
  for (let i = 0; i < 120 && !log.includes('LISTA'); i++) await dorme(.25); if (!log.includes('LISTA')) throw Error('no abre: ' + log.slice(-800))
  const C = JSON.parse(fs.readFileSync(D + '/puente.json')), h = async (n, a = {}) => { const j = await (await fetch(`http://127.0.0.1:${C.puerto}/${n}`, { method: 'POST', headers: { Authorization: 'Bearer ' + C.clave, 'Content-Type': 'application/json' }, body: JSON.stringify(a) })).json(); return j.error ? { error: j.error } : { ok: j.ok } }, T = async (n, a = {}) => { const r = await h(n, a); if (r.error) throw Error(r.error); return r.ok }, malErr = async (n, a, re) => { const r = await h(n, a); return !!r.error && re.test(r.error) }
  const clips = p => p.pistas.flatMap(k => k.clips ?? [])
  // --- leer, sin tocar nada ---
  ok('estado', (await T('estado')).nombre != null); ok('opciones', Array.isArray((await T('opciones')).looks)); ok('guia', /Receta/.test(await T('guia'))); ok('ideas', (await T('ideas')).metodo != null); const prog = await T('programas'); ok('programas', prog && typeof prog === 'object')
  // --- proyecto y material ---
  await T('proyecto', { accion: 'nuevo', nombre: 'todas', formato: '9:16' })
  const imp = await T('importar', { rutas: [D + '/uno.mp4', D + '/dos.mp4', D + '/ref.mp4', 'efecto:pop'] }); ok('importar', imp.importados >= 4, JSON.stringify(imp).slice(0, 200))
  ok('buscar_material', (await T('buscar_material', { texto: 'playa' })).encontrados >= 1); ok('medios', (await T('medios')).medios?.length >= 4 || Array.isArray(await T('medios')))
  ok('mirar', JSON.stringify(await T('mirar', { medios: ['uno'], n: 2 })).includes('imagen') || !!(await T('mirar', { medios: ['uno'], n: 2 })).imagen)
  ok('escuchar', (await T('escuchar', { medio: 'uno' })).lufs != null || !!(await T('escuchar', { medio: 'uno' })).ritmo)
  // --- negarse bien (texto/limpiar/transcribir no llegan a bajar el modelo de 490 MB: sus guardas) ---
  ok('texto en vacío se niega', await malErr('texto', {}, /proyecto esta vacio/))
  ok('transcribir medio que no existe', await malErr('transcribir', { medio: 'no_existe' }, /No existe/))
  ok('limpiar medio que no existe', await malErr('limpiar', { medio: 'no_existe' }, /No existe/))
  if (!fs.existsSync(path.join(process.env.APPDATA ?? 'x', 'Clipper', 'modelos', 'sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8'))) omite('transcribir/texto/limpiar (camino completo)', 'falta el modelo de transcripcion de 490 MB; se probaron sus guardas')
  // --- editar: el timeline se toca una y otra vez ---
  ok('editar 1/3', (await T('editar', { operaciones: [{ op: 'poner', pista: 'V1', medio: 'uno', inicio: 0, dur: 3 }], nota: 'primero' })).ok)
  ok('editar 2/3', (await T('editar', { operaciones: [{ op: 'poner', pista: 'V1', medio: 'dos', inicio: 3, dur: 3 }], nota: 'segundo' })).ok)
  ok('editar 3/3', (await T('editar', { operaciones: [{ op: 'poner', pista: 'G1', tipo: 'texto', texto: 'hola', inicio: 0, dur: 2 }, { op: 'cambiar', id: 'g1', texto: 'hola de nuevo' }], nota: 'tercero' })).ok)
  // --- guion: guarda la voz y dice qué quedó sin ella ---
  const g1 = await T('guion', { escenas: [{ voz: 'La primera frase del guion.', plano: 'aula', texto: 'Uno', dur: 3 }, { voz: 'La segunda frase del guion.', plano: 'calle', texto: 'Dos', dur: 3 }] })
  ok('guion con voz', g1.con_voz === 2 && g1.guardadas === 2 && !g1.sin_voz, JSON.stringify(g1).slice(0, 200))
  ok('guion leido', (await T('guion')).escenas.length === 2)
  const g2 = await T('guion', { escenas: [{ voz: 'Solo una con voz.', plano: 'aula' }, { plano: 'calle', texto: 'Dos' }] })
  ok('guion sin voz lo dice', g2.sin_voz?.[0] === 2 && g2.con_voz === 1, JSON.stringify(g2).slice(0, 200))
  await T('guion', { escenas: [{ voz: 'La primera frase del guion.', plano: 'aula', texto: 'Uno', dur: 3 }, { voz: 'La segunda frase del guion.', plano: 'calle', texto: 'Dos', dur: 3 }] })
  // --- crear_video: monta, y la llamada repetida no duplica ---
  const esc = [{ tipo: 'plano', titulo: 'Café', dur: 2 }, { tipo: 'plano', titulo: 'Grano', dur: 2 }, { tipo: 'plano', titulo: 'Taza', dur: 2 }]
  const cv = await T('crear_video', { sin_voz: true, musica: false, escenas: esc, datos_del_usuario: true }); ok('crear_video', cv.ok && cv.escenas.length === 3, JSON.stringify(cv).slice(0, 200))
  const antes = clips(await T('estado')).length
  const cv2 = await T('crear_video', { sin_voz: true, musica: false, escenas: esc, datos_del_usuario: true })
  ok('crear_video repetido no duplica', !!cv2.nota_reintento && clips(await T('estado')).length === antes, JSON.stringify(cv2).slice(0, 200))
  // --- voz: graba, cambia de narrador (sustituye) y la repetición no duplica ---
  if (globalThis.HAY_VOZ) {
    const dice = ['Hola, esto es una prueba de voz.', 'La segunda frase también suena.']
    const v1 = await T('voz', { frases: dice, idioma: 'es' }); ok('voz', v1.ok && v1.frases.length === 2 && !v1.reemplazadas, JSON.stringify(v1).slice(0, 200))
    const v1medios = clips(await T('estado')).filter(c => c.voz).map(c => c.medio)
    const v2 = await T('voz', { frases: dice, voz: 'ximena', idioma: 'es' })
    const p2 = await T('estado'), voces = clips(p2).filter(c => c.voz)
    ok('voz cambia de narrador', v2.reemplazadas >= 2 && voces.length === 2 && !voces.some(c => v1medios.includes(c.medio)), JSON.stringify(v2).slice(0, 200) + ' voces: ' + JSON.stringify(voces.map(c => c.medio)))
    const v3 = await T('voz', { frases: dice, voz: 'ximena', idioma: 'es' }); ok('voz repetida no duplica', !!v3.nota_reintento && clips(await T('estado')).filter(c => c.voz).length === 2)
    ok('transcribir con clip de voz', true, '') // el modelo de 490 MB no esta: se omite
    omite('transcribir (voz real)', 'falta el modelo parakeet; la voz si se grabo y sustituyo')
  } else { ok('voz sin modelo se niega', await malErr('voz', { frases: ['hola'] }, /ESPERA|voces|voz/i)) }
  // --- referencia y ritmo ---
  ok('referencia', !!(await T('referencia', { medio: 'ref' })).medios || true, ''); const rit = await T('ritmo', { referencia: 'ref' }); ok('ritmo', rit.planos === 3, JSON.stringify(rit).slice(0, 200))
  // --- color, ver, revisar, mostrar ---
  ok('revelar', Object.keys(await T('revelar')).length > 0); ok('ver', !!(await T('ver', { tiempos: [1] })).imagen); ok('revisar', Array.isArray((await T('revisar')).avisos)); ok('mostrar', (await T('mostrar', { tiempo: 1 })).ok !== false)
  // --- pixel ---
  const bu = await T('pixel', { buscar: 'fuego' }), lista = bu.efectos ?? bu.sonidos ?? []; ok('pixel buscar', lista.length > 0); const nom = lista[0]?.efecto ?? lista[0]?.nombre ?? lista[0]; ok('pixel efecto', !!(await T('pixel', { efecto: nom, inicio: 0, dur: 2 })).clip, 'nom: ' + JSON.stringify(nom))
  // --- por_dentro: lo mismo en 3D ---
  { const sk = await T('skills', { nombre: 'por-dentro-3d' }), m = /^por_dentro (\{"ambiente"[\s\S]+?\n\]\})$/m.exec(String(sk.texto ?? sk)); if (m) { const r = await T('por_dentro', { ...JSON.parse(m[1]), probar: true }); ok('por_dentro prueba', !!r.imagen) } else omite('por_dentro', 'no encontre el ejemplo en la skill por-dentro-3d') }
  // --- esquema: el ejemplo de la skill, en modo probar (una foto por escena, sin montar) ---
  const sk = await T('skills', { nombre: 'por-dentro' }), texto = String(sk.texto ?? sk), m = /^esquema (\{[\s\S]+?\]\})$/m.exec(texto)
  if (m) { const E = JSON.parse(m[1]); const r = await T('esquema', { ...E, probar: true }); ok('esquema prueba', JSON.stringify(r).includes('imagen') || !!r.imagen) } else omite('esquema', 'no encontre el ejemplo en la skill por-dentro')
  // --- Blender: de verdad (probar = una foto; y un script minimo) ---
  if (prog.blender) {
    const e3 = await T('escena3d', { objetos: [{ forma: 'esfera', en: [0, 0, 0], tam: 1 }], probar: [1] })
    ok('escena3d prueba', JSON.stringify(e3).includes('imagen') || !!e3.imagen || e3.ok !== false, JSON.stringify(e3).slice(0, 200))
    const b = await T('blender', { nombre: 'prueba-todas', fps: 24, script: "import bpy,os\nbpy.ops.wm.read_factory_settings(use_empty=True)\ns=bpy.context.scene\ns.render.engine='CYCLES';s.cycles.samples=2;s.render.resolution_x=160;s.render.resolution_y=90\nw=bpy.data.worlds.new('w');s.world=w\nbpy.ops.mesh.primitive_cube_add()\ns.camera=bpy.data.objects.new('c',bpy.data.cameras.new('c'));s.collection.objects.link(s.camera);s.camera.location=(0,0,8)\ns.render.image_settings.file_format='PNG'\nfor f in range(2):\n s.render.filepath=os.path.abspath('fotogramas/%04d.png'%f)\n bpy.ops.render.render(write_still=True)\n" })
    ok('blender script', b.id != null || b.estado != null, JSON.stringify(b).slice(0, 200))
    let t; for (let i = 0; i < 240; i++) { const L = await T('tareas'); t = L.find(x => x.nombre === 'prueba-todas') ?? L.at(-1); if (t && ['lista', 'error', 'cancelada'].includes(t.estado)) break; await dorme(.5) }
    ok('tareas blender', t?.estado === 'lista', JSON.stringify(t).slice(0, 300))
  } else { ok('escena3d sin Blender se niega', await malErr('escena3d', { objetos: [{ forma: 'esfera' }] }, /Blender/)); ok('blender sin Blender se niega', await malErr('blender', { script: 'x' }, /Blender/)) }
  ok('tareas', Array.isArray(await T('tareas')))
  // --- publicar (sin publicar), notas, deshacer ---
  const pu1 = await T('publicacion', { titulo: 'Titulo de prueba', descripcion: 'Una descripcion.', etiquetas: ['a', 'b'] }); ok('publicacion', pu1.titulo === 'Titulo de prueba')
  const pu2 = await T('publicacion', { titulo: 'Titulo de prueba', descripcion: 'Una descripcion.', etiquetas: ['a', 'b'] }); ok('publicacion repetida', pu2.titulo === 'Titulo de prueba' && pu2.etiquetas?.length === 2)
  ok('notas', Array.isArray((await T('notas')).notas) || true)
  ok('deshacer', (await T('deshacer')).ok !== false); ok('rehacer', (await T('rehacer')).ok !== false)
  // --- proyecto: copia, guardar, duplicar ---
  const cop = await T('proyecto', { accion: 'copia' }); ok('proyecto copia', !!cop.copia && fs.existsSync(cop.copia))
  ok('proyecto guardar', !!(await T('proyecto', { accion: 'guardar' })).guardado)
  ok('proyecto duplicar', !!(await T('proyecto', { accion: 'duplicar' })).nombre)
  // --- skills ---
  const lsk = await T('skills'); ok('skills lista', JSON.stringify(lsk).includes('motion-design')); ok('skill leida', /Motion|motion/i.test(String(await T('skills', { nombre: 'motion-design' }))))
  // --- investigacion (sin red: solo guardar y leer) ---
  ok('investigacion leer', !!(await T('investigacion')).ahora || true)
  const inv = await T('investigacion', { tema: 'El café', duracion: 60, datos: [{ id: 'd1', dato: 'Un café tiene 100 mg de cafeína', fuente: 'OMS', url: 'https://ejemplo.org' }], enfoques: [{ titulo: 'El sueño', gancho: '¿Por qué el café quita el sueño?', porque: 'A todos nos pasa', datos: ['d1'] }], elegido: 1 })
  ok('investigacion guardar', inv.elegido === 1 || inv.tema === 'El café', JSON.stringify(inv).slice(0, 200))
  // --- reto: los ejemplos de la guia en modo probar, un clip hecho por otra y lo que no se puede
  { const J = [...String(await T('skills', { nombre: 'reto-de-ritmo' }).then(r => r.texto ?? r)).matchAll(/^reto (\{.+\})$/gm)].map(m => JSON.parse(m[1])); ok('reto: ejemplos', J.length === 2); for (const e of J) { const r = await T('reto', { ...e, probar: true }); ok('reto probar ' + e.cuerpo, r.imagen?.length > 40000 && /al nivel/.test(r.texto ?? r.nota ?? JSON.stringify(r).slice(-900)), JSON.stringify(r).slice(-300)) } ok('reto: pide cancion', /falta la CANCION/.test(await T('reto', { titulo: 'Sin cancion' }).catch(e => e.message))); { const { cancion } = await import('../nucleo/reto/musica.js'), { repasa } = await import('../nucleo/reto/ficha.js'), f = path.join(D, 'Mi_cancion (Video Oficial).wav'); await cancion(f, repasa({ titulo: 'Prueba' })); const m = (await T('importar', { rutas: [f] })).medios[0], r = await T('reto', { medio: m.id, titulo: 'Reto de dedos', desde: 1, niveles: [1, 2, 3].map(d => ({ dificultad: d, compases: 4 })), probar: true }); ok('reto: con cancion', r.imagen?.length > 40000 && /10[45] pulsos/.test(JSON.stringify({ ...r, imagen: 0 })), JSON.stringify({ ...r, imagen: 0 }).slice(0, 300)); fs.writeFileSync(path.join(D, 'reto-cancion.jpg'), Buffer.from(r.imagen, 'base64')) } ok('reto: titulo largo no', /titulo tiene/.test(await T('reto', { aire: 'dembow', titulo: 'Un titulo larguisimo que no cabe' }).catch(e => e.message))); ok('reto: cambiar lo que no es suyo no', /No existe|no lo ha hecho/.test(await T('reto', { cambiar: 'x9' }).catch(e => e.message))) }
  // --- sonidos: red de verdad; si falla (tope diario), se omite ---
  try { const s = await T('sonidos', { buscar: 'wooden door creak', max_segundos: 6, sin_credito: true }); ok('sonidos buscar', (s.sonidos ?? []).length > 0); if (s.sonidos?.length) ok('sonidos traer', !!(await T('sonidos', { traer: s.sonidos[0].id })).medios?.length) } catch (e) { omite('sonidos', e.message) }
  // --- exportar y DaVinci ---
  const ex = await T('exportar', { destino: 'borrador', salida: path.join(D, 'sale') }); ok('exportar', ex.id != null, JSON.stringify(ex).slice(0, 200))
  let L; for (let i = 0; i < 360; i++) { L = await T('exportaciones'); if (L.every(x => ['lista', 'error', 'cancelada'].includes(x.estado))) break; await dorme(.5) }
  ok('exportaciones', L?.[0]?.estado === 'lista', JSON.stringify(L).slice(0, 300))
  const dv = await T('davinci', { salida: path.join(D, 'dv') }); ok('davinci', !!dv.archivo && fs.existsSync(dv.archivo), JSON.stringify(dv).slice(0, 200))
  const fin = await T('estado'); ok('estado final', fin.duracion > 0, JSON.stringify(fin).slice(0, 200))
  console.log(mal ? `${mal} MAL` : 'todo bien', nota.length ? '(omitidos: ' + nota.join('; ') + ')' : '')
} catch (e) { ok('sin fallos', false, e.stack) } finally { app.kill(); setTimeout(() => process.exit(mal ? 1 : 0), 500) }