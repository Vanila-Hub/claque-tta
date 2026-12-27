import { app, BrowserWindow, dialog, safeStorage, ipcMain, Menu, nativeImage, protocol, shell } from 'electron'
import crypto from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { Readable } from 'node:stream'
import { fileURLToPath } from 'node:url'
import { Editor, FORMATOS, medida, nuevo, resumen } from './nucleo/proyecto.js'
import { analizarAudio, bin, callados, ff, Copias, hoja, idDe, leer, matarTodo, nivel, pixeles, recorrer } from './nucleo/medios.js'
import { DESTINOS, exportar, hayGraficos, lut, muestra, soloGraficos, sonido, ver } from './nucleo/render.js'
import { resolver, revisar } from './nucleo/revisar.js'
import { leerCube, LOOKS, medir, PERFILES } from './nucleo/color.js'
import { avance, duracion, fin } from './nucleo/tiempo.js'
import { servir } from './nucleo/servidor.js'
import { blender, buscar, fcpxml } from './nucleo/programas.js'
import { limpiar, lineas, transcribir } from './nucleo/voz.js'
import { cortes, frases, palabras, pausas, usado } from './nucleo/texto.js'
import { Charla } from './nucleo/charla.js'
import { cerrarTodas } from './nucleo/consolas.js'
import { cual, ponIdioma, tx } from './nucleo/idioma.js'
import { IAS } from './nucleo/ias.js'
import { compara, investiga, medir as medirGuion, REPASAR, siguiente } from './nucleo/guionista.js'
import { Skills } from './nucleo/skills.js'
import { duraEscena, escena } from './nucleo/escenas.js'
import { MANUAL } from './nucleo/manual.js'
import * as conexion from './nucleo/conectar.js'
import { tocados } from './nucleo/tiempo.js'
const AQUI = path.dirname(fileURLToPath(import.meta.url)), PRUEBA = process.env.CLIPPER_PRUEBA
if (PRUEBA) { app.setPath('userData', PRUEBA); app.setPath('videos', PRUEBA) } // las pruebas no escriben en los Videos del usuario
if (!PRUEBA && !app.requestSingleInstanceLock()) app.quit()
app.commandLine.appendSwitch('enable-unsafe-swiftshader') // ordenadores sin tarjeta grafica valida
protocol.registerSchemesAsPrivileged([{ scheme: 'clipper', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }])
const ext = process.platform === 'win32' ? '.exe' : '', propios = path.join(process.resourcesPath ?? '', 'ff'); for (const k of ['ffmpeg', 'ffprobe']) { const f = path.join(propios, k + ext); if (fs.existsSync(f)) bin[k] = f }
const ed = new Editor(), EFECTOS = path.join(AQUI, 'efectos').replace('app.asar' + path.sep, 'app.asar.unpacked' + path.sep), nombreArchivo = () => ed.p.nombre.replace(/[^\p{L}\d ._-]/gu, '').trim() || 'proyecto', libre = (f, e) => { let r = f + e; for (let i = 2; fs.existsSync(r); i++) r = `${f} (${i})${e}`; return r }; let permisoBlender = false, tareas = []; let win, copias, puente, lz, trabajos = []
const falla = m => { throw Error(m) }, emitir = (ev, d) => win && !win.isDestroyed() && win.webContents.send(ev, d), auto = () => path.join(app.getPath('userData'), 'autoguardado.json')
let tGuardar; ed.alCambiar = () => { emitir('estado', vista()); for (const c of ed.p.clips) if (ed.p.medios[c.medio]) copias?.pedir(c.medio, ed.p.medios[c.medio]); clearTimeout(tGuardar); tGuardar = setTimeout(guardarAuto, 600) }
const escribir = (f, o) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f + '.tmp', JSON.stringify(o, null, 1)); fs.renameSync(f + '.tmp', f) }
const guardarAuto = () => { try { escribir(auto(), { p: ed.p, ruta: ed.ruta }); if (ed.ruta) { escribir(ed.ruta, ed.p); anotar(ed.ruta, ed.p) } } catch (e) { emitir('aviso', 'No se pudo guardar: ' + e.message) } }
// ---- proyectos recientes, para la pantalla de inicio ----
const RECIENTES = () => path.join(app.getPath('userData'), 'recientes.json'), carpetaMia = () => path.join(app.getPath('videos'), 'Clipper'), leeJson = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')) } catch { return null } }, claveR = f => crypto.createHash('sha1').update(path.resolve(f).toLowerCase()).digest('hex').slice(0, 16)
const conAlgo = p => !!(p.clips.length || Object.keys(p.medios).length || p.guion?.length || p.notas.length), resumido = (f, p, fecha = Date.now()) => { const c = p.clips.filter(c => c.medio && p.medios[c.medio] && p.medios[c.medio].tipo !== 'audio').sort((a, b) => a.inicio - b.inicio)[0], m = c ? p.medios[c.medio] : Object.values(p.medios).find(m => m.tipo !== 'audio'); return { ruta: f, nombre: p.nombre, fecha, dur: +duracion(p).toFixed(2), medios: Object.keys(p.medios).length, vertical: p.alto > p.ancho, ...(m && { medio: { ruta: m.ruta, tipo: m.tipo, dur: m.dur }, t: Math.floor((c?.desde ?? 0) + Math.min(1, m.dur / 3)) }) } }
const anotar = (f, p) => escribir(RECIENTES(), [resumido(f, p), ...(leeJson(RECIENTES()) ?? []).filter(x => x.ruta.toLowerCase() !== f.toLowerCase())].slice(0, 40))
/** Los apuntados mas los que haya en Videos\Clipper de versiones anteriores. Solo los que siguen en su sitio. */
let portadas = new Map(); function proyectos() {
  const L = (leeJson(RECIENTES()) ?? []).filter(x => fs.existsSync(x.ruta)), ya = new Set(L.map(x => x.ruta.toLowerCase())); let otros = []; try { otros = fs.readdirSync(carpetaMia()).filter(f => /\.clipper$/i.test(f)).map(f => path.join(carpetaMia(), f)).filter(f => !ya.has(f.toLowerCase())).map(f => ({ f, t: fs.statSync(f).mtimeMs })).sort((a, b) => b.t - a.t).slice(0, 20) } catch {}
  for (const { f, t } of otros) { const p = leeJson(f); try { if (p?.version === 1) L.push(resumido(f, p, t)) } catch {} } L.sort((a, b) => b.fecha - a.fecha); const act = conAlgo(ed.p) || ed.ruta ? { ...resumido(ed.ruta, ed.p, L.find(x => x.ruta === ed.ruta)?.fecha), abierto: true } : null
  const R = [...(act ? [act] : []), ...L.filter(x => x.ruta !== ed.ruta)].slice(0, 24); portadas = new Map(R.filter(x => x.medio).map(x => [claveR(x.ruta ?? 'actual'), x])); return R.map(({ medio, t, ...x }) => ({ ...x, portada: medio ? claveR(x.ruta ?? 'actual') : null }))
}
/** Antes de cambiar de proyecto se guarda el actual, aunque nunca se le diera archivo. */
const repasa = i => i.repasado ? null : (i.repasado = true, { ahora: REPASAR, compara: compara(ed.p.guion, i) }) // solo tras el primer borrador
let skills; const claveP = () => ed.ruta ? claveR(ed.ruta) : 'actual'; let ch // ch: el chat
function ponRuta(f) { const de = claveP(); ed.ruta = f; ch?.mudar(de, claveP()) }
function asegurar() { clearTimeout(tGuardar); if (!ed.ruta && conAlgo(ed.p)) ponRuta(libre(path.join(carpetaMia(), nombreArchivo()), '.clipper')); if (!ed.ruta) ch?.olvidarProyecto('actual'); if (ed.ruta) { escribir(ed.ruta, ed.p); anotar(ed.ruta, ed.p) } }
const INICIO = {
  lista: () => proyectos(),
  async crear({ nombre, formato }) { nombre = String(nombre ?? '').trim().slice(0, 80) || 'Sin título'; const p = nuevo(nombre, formato ?? '9:16', 30); asegurar(); const limpio = nombre.replace(/[^\p{L}\d ._-]/gu, '').replace(/[ .]+$/, '').trim() || 'proyecto', f = libre(path.join(carpetaMia(), limpio), '.clipper'); escribir(f, p); ed.actividad.length = 0; ed.cargar(p, f); ed.registrar(`Proyecto nuevo: ${nombre}`, 'usuario'); return vista() },
  async abrir(f) { const antes = ed.actividad.splice(0); try { await T.proyecto({ accion: 'abrir', ruta: f }, 'usuario') } catch (e) { ed.actividad.push(...antes); throw e } return vista() },
  nombrar(n) { n = String(n ?? '').trim().slice(0, 80); if (n && n !== ed.p.nombre) { ed.p.nombre = n; ed.registrar(`Nombre: ${n}`, 'usuario') } return vista() }
}
const sello = p => crypto.createHash('sha1').update(JSON.stringify([p.clips, p.pistas, p.ancho, p.alto, p.fps])).digest('hex')
const vista = () => ({ p: ed.p, sello: sello(ed.p), ruta: ed.ruta, actividad: ed.actividad.slice(-80), dur: duracion(ed.p), listas: Object.fromEntries(Object.entries(ed.p.medios).map(([k, m]) => [k, copias?.lista(m) ? 1 : copias?.estado.get(m.ruta) ?? 0])), deshacer: ed.atras.length, rehacer: ed.adelante.length, conectado: Date.now() - (puente?.ultimo ?? 0) < 180000, cliente: puente?.cliente ?? '' })

// ---- lienzo de graficos: ventana oculta que pinta un instante exacto ----
let turno = Promise.resolve()
async function abrirLienzo() {
  lz = new BrowserWindow({ show: false, width: 640, height: 360, frame: false, transparent: true, webPreferences: { offscreen: true, sandbox: true, backgroundThrottling: false } }); await lz.loadURL('clipper://app/ui/lienzo.html')
  for (let i = 0; i < 100 && !await lz.webContents.executeJavaScript('!!window.lista'); i++) await new Promise(r => setTimeout(r, 50)); const d = lz.webContents.debugger; d.attach('1.3'); await d.sendCommand('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } }); lz.ult = {}
}
const lienzo = (p, t, W, H) => (turno = turno.catch(() => {}).then(async () => {
  if (!lz || lz.isDestroyed()) await abrirLienzo(); const u = lz.ult, w = lz.webContents, d = w.debugger
  if (u.p !== p || u.W !== W || u.H !== H) { if (u.W !== W || u.H !== H) await d.sendCommand('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false }); const q = { ...p, medios: {}, clips: p.clips.filter(c => !c.medio), notas: [] }; await w.executeJavaScript(`poner(${JSON.stringify(q).replace(/</g, '\\u003c')},${W / p.ancho})`); Object.assign(u, { p, W, H, k: null }) }
  const k = await w.executeJavaScript(`pintar(${t})`); if (k === u.k) return u.b
  const { data } = await d.sendCommand('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true, clip: { x: 0, y: 0, width: W, height: H, scale: 1 } }); const im = nativeImage.createFromBuffer(Buffer.from(data, 'base64'), { scaleFactor: 1 }), s = im.getSize(); if (s.width !== W || s.height !== H) throw Error(`Lienzo de ${s.width}x${s.height}, esperaba ${W}x${H}`); u.b = im.toBitmap(); u.k = k; return u.b
}))

// ---- medidas para "revisar": con las copias ligeras si estan, y sin repetir lo ya medido ----
const hecho = new Map(), recuerda = (k, f) => { if (!hecho.has(k)) { if (hecho.size > 4000) hecho.clear(); const x = f(); hecho.set(k, x); x.catch(() => hecho.delete(k)) } return hecho.get(k) }
const enFila = async (L, n, f) => { const r = []; let i = 0; await Promise.all([...Array(n)].map(async () => { while (i < L.length) { const k = i++; r[k] = await f(L[k]) } })); return r }
const existe = m => !!m && fs.existsSync(m.ruta), ligero = p => ({ ...p, medios: Object.fromEntries(Object.entries(p.medios).map(([k, m]) => { const f = copias?.lista(m); return [k, f ? { ...m, ruta: f, matriz: 'bt709' } : m] })), clips: p.clips.filter(c => !c.medio || existe(p.medios[c.medio])) })
const oir = (m, a, b) => transcribir(m, { desde: a, hasta: b, dir: path.join(app.getPath('userData'), 'modelos'), aviso: x => emitir('aviso', x), obrero: path.join(AQUI, 'nucleo', 'voz-obrero.cjs').replace('app.asar' + path.sep, 'app.asar.unpacked' + path.sep) })
/** Palabras de un archivo, guardadas para no escucharlo dos veces. Los largos, solo el trozo que se usa. */
const oyendo = new Map(); async function dicho(m, [a, b], escuchar) {
  let q; try { const e = fs.statSync(m.ruta); q = crypto.createHash('sha1').update([m.ruta, e.size, e.mtimeMs].join('|')).digest('hex') } catch { falla(`No existe: ${m.ruta}`) }
  const f = path.join(app.getPath('userData'), 'textos', q + '.json'), lee = () => { try { const j = JSON.parse(fs.readFileSync(f, 'utf8')); return j.a <= a + .05 && j.b >= b - .05 ? j.P : null } catch { return null } }
  await oyendo.get(q)?.catch(() => {}); const ya = lee(); if (ya || !escuchar) return ya
  const [x, y] = m.dur <= 900 ? [0, m.dur] : [Math.max(0, a - 30), Math.min(m.dur, b + 30)], t = oir(m, x, y).then(P => { escribir(f, { a: x, b: y, P }); return P }); oyendo.set(q, t); try { return await t } finally { oyendo.delete(q) }
}
const MED = {
  existe,
  async luz(p, ts) {
    const q = ligero(p), r = new Map(); await enFila(ts, 4, async t => {
      const C = q.clips.filter(c => (c.medio || c.ajuste) && c.inicio < t + 1 && fin(c) > t - 1 && q.pistas.find(k => k.id === c.pista)?.tipo === 'video')
      try { r.set(t, await recuerda('luz' + JSON.stringify([C, t, p.ancho, p.alto, C.map(c => p.medios[c.medio]?.ruta), q.pistas]), async () => { const b = await muestra(q, t), Y = []; for (let i = 0; i + 2 < b.length; i += 3) Y.push((b[i] * .2126 + b[i + 1] * .7152 + b[i + 2] * .0722) / 255); if (!Y.length) throw Error('sin imagen'); const o = [...Y].sort((a, b) => a - b); return { media: Y.reduce((a, y) => a + y, 0) / Y.length, lineal: Y.reduce((a, y) => a + y ** 2.2, 0) / Y.length, alto: o[Math.floor(o.length * .95)] } })) } catch {}
    }); return r
  },
  niveles: (L, p) => enFila(L, 4, c => { const m = ligero(p).medios[c.medio], a = [c.desde ?? 0, c.dur * (c.velocidad ?? 1)]; return recuerda('nivel' + JSON.stringify([p.medios[c.medio].ruta, ...a]), () => nivel(m, ...a)).catch(() => -70) }),
  callados: p => { const q = ligero(p); return recuerda('mudo' + JSON.stringify([q.clips.filter(c => p.medios[c.medio]?.audio), q.pistas, duracion(p)]), async () => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'clipper-')), f = path.join(dir, 's.wav'); try { await sonido(q, f, { lufs: null, codec: ['-c:a', 'pcm_s16le'] }); return await callados(f, duracion(p)) } finally { fs.rmSync(dir, { recursive: true, force: true }) } }) },
  textos: p => p.clips.some(c => c.tipo === 'texto' || c.tipo === 'subtitulos') ? turno = turno.catch(() => {}).then(async () => { if (!lz || lz.isDestroyed()) await abrirLienzo(); lz.ult = {}; const q = { ...p, medios: {}, clips: p.clips.filter(c => !c.medio && !c.ajuste), notas: [] }; return lz.webContents.executeJavaScript(`poner(${JSON.stringify(q).replace(/</g, '\\u003c')},1).then(()=>medir())`) }) : Promise.resolve([])
}

// ---- herramientas: las mismas para el agente (MCP) y para la ventana ----
const medioDe = id => ed.p.medios[id] ?? falla(`No existe el medio "${id}"`), imagen = (b, texto) => ({ imagen: b.toString('base64'), texto })
/** Blender en segundo plano: el resultado entra solo en los medios. */
/** Calidad del 3D: la elige la persona con el deslizador del chat. [lado corto, muestras]. El coste es lo que tarda respecto a la normal. */
const CALIDADES = { rapida: [432, 10], normal: [576, 16], alta: [864, 24], maxima: [1080, 32] }, coste3d = q => (.1 + CALIDADES[q][0] ** 2 * CALIDADES[q][1] * 16 / 9 * 1.63e-7) / 1.64, fCalidad = () => path.join(app.getPath('userData'), 'calidad3d.json')
const calidad3d = () => { try { const q = JSON.parse(fs.readFileSync(fCalidad(), 'utf8')); return Object.hasOwn(CALIDADES, q) ? q : 'normal' } catch { return 'normal' } }
INICIO.calidad = q => { if (q !== undefined) { if (!Object.hasOwn(CALIDADES, q)) falla('Calidad desconocida'); fs.writeFileSync(fCalidad(), JSON.stringify(q)) } return { calidad: calidad3d(), segundos: Object.fromEntries(Object.keys(CALIDADES).map(k => [k, Math.round(30 * ritmo3d * coste3d(k))])), blender: !!buscar().blender } }
let colaBlender = Promise.resolve(), ritmo3d = 1.6 // una escena detras de otra: varias a la vez se ahogan en la tarjeta y no sale ninguna
const pendiente = t => t.estado === 'en marcha' || t.estado === 'en cola', falta3d = () => Math.round(tareas.filter(pendiente).reduce((s, t) => s + (t.faltan_segundos ?? ((t.de ?? 150) - t.fotogramas) * ritmo3d * (t.coste ?? 1) + 15), 0))
const AVISO3D = () => { const n = tareas.filter(pendiente).length; return n ? `Blender hace las escenas de una en una: ${n} por hacer, unos ${Math.max(1, Math.round(falta3d() / 60))} min en total. Al terminar entran solas en la linea de tiempo. NO las canceles ni las repitas. Haz lo demas (textos, sonido) y despidete diciendo cuanto falta: no hace falta esperar` : 'Nada pendiente' }
function lanza3d({ script, nombre = 'escena', fps, datos, coste, archivos = {}, total, alFin, cine }) {
    const exe = buscar().blender ?? falla('Blender no esta instalado en este ordenador. Usa "crear_video": no lo necesita')
    const n = nombre.replace(/[^\w-]+/g, '_').slice(0, 40) || 'escena', cwd = libre(path.join(app.getPath('videos'), 'Clipper', 'escenas', n), ''); fs.mkdirSync(path.join(cwd, 'fotogramas'), { recursive: true }); let t0 = Date.now(); const t = { id: 'b' + (tareas.length + 1), tipo: 'blender', nombre: n, estado: 'en cola', fotogramas: 0, ...(total && { de: total }), ...(coste && { coste }) }; if (datos) fs.writeFileSync(path.join(cwd, 'escena.json'), JSON.stringify(datos)); for (const [f, b] of Object.entries(archivos)) fs.writeFileSync(path.join(cwd, f), b); tareas.push(t); const turno3d = colaBlender.then(() => { if (t.estado === 'cancelada') throw Error('cancelada'); t0 = Date.now(); t.estado = 'en marcha'; ed.registrar(`Blender: creando ${n}`) })
    const hecho3d = turno3d.then(() => blender(exe, script, { cwd, seguir: p => Object.defineProperty(t, 'proc', { value: p, enumerable: false }), alLinea: () => { try { t.fotogramas = fs.readdirSync(path.join(cwd, 'fotogramas')).length; if (total && t.fotogramas > 3) t.faltan_segundos = Math.round((Date.now() - t0) / 1000 / t.fotogramas * (total - t.fotogramas)); const q = Math.floor(t.fotogramas / total * 5); if (total && t.fotogramas > 3 && q !== t.quinto) { t.quinto = q; emitir('aviso', `Escenas 3D: faltan unos ${Math.max(1, Math.round(falta3d() / 60))} min`) } } catch {} } })); colaBlender = hecho3d.catch(() => {}); hecho3d.then(async () => {
      if (total) ritmo3d = Math.min(30, (Date.now() - t0) / 1000 / total / (t.coste ?? 1))
      const F = fs.readdirSync(path.join(cwd, 'fotogramas')).filter(f => /\.(png|jpe?g)$/i.test(f)).sort(); if (F.length > 1) { const e = path.extname(F[0]); F.forEach((f, i) => fs.renameSync(path.join(cwd, 'fotogramas', f), path.join(cwd, 'fotogramas', `z${String(i).padStart(5, '0')}${e}`))); await ff(['-framerate', String(fps ?? ed.p.fps), '-i', `fotogramas/z%05d${e}`, '-vf', (cine ? 'format=gbrp,split[a][b];[b]curves=all=0/0 0.72/0 1/1,gblur=sigma=16[c];[a][c]blend=all_mode=screen:all_opacity=0.45,vignette=PI/9,' : '') + 'scale=out_color_matrix=bt709:out_range=tv,' + (cine ? 'noise=alls=4:allf=t,' : '') + 'format=yuv420p', '-c:v', 'libx264', '-crf', '14', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', `${n}.mp4`], { cwd }) }
      const r = await T.importar({ rutas: fs.readdirSync(cwd).filter(f => /\.(mp4|mov|png|jpe?g|wav)$/i.test(f) && !archivos[f]).map(f => path.join(cwd, f)).concat(F.length === 1 ? [path.join(cwd, 'fotogramas', F[0])] : []) }); Object.assign(t, { estado: 'lista', medios: r.medios.map(m => m.id) }); if (!r.medios.length) throw Error('No ha salido ninguna imagen'); alFin?.(r.medios[0], t)
    }).catch(e => { Object.assign(t, { estado: t.estado === 'cancelada' ? 'cancelada' : 'error', error: e.message }); ed.registrar(`Blender: ${n} ${t.estado === 'cancelada' ? 'cancelada' : 'ha fallado'}`) }); return { ...t, nota: AVISO3D() }
}
/** Lo que se le cuenta a la IA con cada mensaje. */
function contexto() {
  const p = ed.p, M = Object.entries(p.medios), n = k => p.clips.filter(c => p.pistas.find(x => x.id === c.pista)?.tipo === k).length, va = tareas.filter(pendiente).length, no = p.notas.filter(n => !n.hecha).length
  return `(Como esta Clipper ahora mismo, lo escribe la app: hoy es ${new Date().toLocaleDateString('sv-SE')}; proyecto "${p.nombre}", ${p.ancho}x${p.alto}, ${duracion(p).toFixed(1)} s; en la linea de tiempo hay ${n('video')} clips de video o foto, ${n('grafico')} graficos o textos y ${n('audio')} audios. Material importado: ${M.length ? M.slice(0, 30).map(([k, m]) => `${k} (${m.tipo}${m.dur ? ', ' + m.dur.toFixed(1) + ' s' : ''})`).join('; ') + (M.length > 30 ? `; y ${M.length - 30} mas, con "medios"` : '') : 'ninguno; busca en el ordenador con "buscar_material" o crea escenas con "crear_video"'}. Blender: ${buscar().blender ? 'instalado, usa "escena3d"' : 'no instalado'}.${va ? ` ${va} escenas 3D haciendose.` : ''}${no ? ` ${no} notas del usuario sin leer.` : ''})`
}
const ficha = (id, m) => ({ id, tipo: m.tipo, dur: +m.dur.toFixed(2), medida: m.ancho ? `${m.ancho}x${m.alto}` : undefined, fps: m.fps || undefined, sonido: m.audio, log: m.log ?? undefined, fecha: m.fecha?.slice(0, 16), archivo: path.basename(m.ruta), aviso: m.aviso })
const T = {
  estado: () => ({ ...resumen(ed), tareas: tareas.slice(-5).map(t => ({ ...t })), exportaciones: trabajos.slice(-5).map(({ proc, ...t }) => t) }),
  async proyecto({ accion, nombre, formato, fps, ruta }, quien) {
    if (accion === 'nuevo') { formato ??= '9:16'; const p = nuevo(nombre, formato, fps); asegurar(); ed.cargar(p); ed.registrar(`Proyecto nuevo: ${ed.p.nombre}`, quien) }
    else if (accion === 'abrir') { const f = path.resolve(ruta ?? falla('Falta "ruta"')); asegurar(); ed.cargar(JSON.parse(fs.readFileSync(f, 'utf8')), f); anotar(f, ed.p); const faltan = Object.values(ed.p.medios).filter(m => !fs.existsSync(m.ruta)).map(m => m.ruta); ed.registrar(`Abierto ${path.basename(f)}`, quien); if (faltan.length) return { ...T.estado(), faltan } }
    else if (accion === 'guardar') { let f = path.resolve(ruta ?? ed.ruta ?? libre(path.join(carpetaMia(), nombreArchivo()), '.clipper')); if (!/\.clipper$/i.test(f)) f += '.clipper'; if (f !== ed.ruta && fs.existsSync(f)) falla(`Ya existe ${f}. Usa otra ruta`); escribir(f, ed.p); if (ed.ruta) ed.ruta = f; else ponRuta(f); ed.registrar(`Guardado en ${f}`, quien); return { guardado: f } }
    else if (accion === 'duplicar') { const p = structuredClone(ed.p); asegurar(); p.nombre = nombre ?? p.nombre + ' (copia)'; ed.cargar(p); if (formato || fps) ed.aplicar([{ op: 'formato', formato, fps }], `Version nueva: ${p.nombre}`); else ed.registrar(`Copia: ${p.nombre}`, quien) }
    else if (accion === 'copia') return { copia: guardarCopia() }
    else falla('accion: nuevo, abrir, guardar, duplicar o copia'); return T.estado()
  },
  /** Proyecto nuevo con el montaje ya hecho en un solo clip. El original queda en "versiones". Solo lo usa la ventana. */
  async aplanar() {
    if (!duracion(ed.p)) falla('El proyecto esta vacio'); const copia = guardarCopia(), p0 = ed.p, t = encargar(structuredClone(p0), { destino: 'original' }), { id } = t; await colaX; const r = trabajos.find(x => x.id === id); if (r.estado !== 'lista') falla('No se ha podido hacer el vídeo: ' + (r.error ?? r.estado)); if (ed.p !== p0) falla('El proyecto ha cambiado mientras tanto. Vuelve a intentarlo')
    const m = await leer(r.salida), p = nuevo(p0.nombre + ' (vídeo final)', [p0.ancho, p0.alto], p0.fps); p.medios.final = m; asegurar(); ed.cargar(p); ed.aplicar([{ op: 'poner', pista: 'V1', medio: 'final', inicio: 0 }], 'Vídeo final en un solo clip'); return { copia, video: r.salida }
  },
  skills: a => skills.leer(a),
  async importar({ rutas }, quien) {
    const fs_ = (Array.isArray(rutas) ? rutas : [rutas ?? falla('Faltan "rutas"')]).flatMap(r => /^efecto:/.test(r) ? recorrer(path.join(EFECTOS, path.basename(r.slice(7)) + '.wav')) : recorrer(r)); if (fs_.length > 3000) falla(`Hay ${fs_.length} archivos: indica una carpeta mas concreta`)
    const ya = new Map(Object.entries(ed.p.medios).map(([k, m]) => [m.ruta, k])), r = [], mal = [], q = [...fs_]; let n = 0; const res = new Map()
    await Promise.all([...Array(6)].map(async () => { while (q.length) { const f = q.shift(); if (ya.has(f)) { res.set(f, null); continue } try { res.set(f, await leer(f)) } catch (e) { mal.push(e.message) } if (++n % 20 === 0) emitir('aviso', `Leyendo ${n} de ${fs_.length}`) } }))
    for (const f of fs_) { if (!res.has(f)) continue; const m = res.get(f), id = m ? idDe(f.startsWith(EFECTOS) ? 'efecto_' + path.basename(f) : f, ed.p.medios) : ya.get(f); if (m) ed.p.medios[id] = m; r.push(ficha(id, ed.p.medios[id])) }
    ed.registrar(`Importados ${r.length} archivos`, quien); return { importados: r.length, medios: r.slice(0, 400), ...(r.length > 400 && { nota: 'Lista cortada: usa "medios" con filtro' }), errores: mal.length ? mal.slice(0, 20) : undefined }
  },
  medios: ({ filtro } = {}) => Object.entries(ed.p.medios).filter(([k, m]) => !filtro || (k + m.ruta).toLowerCase().includes(filtro.toLowerCase())).slice(0, 400).map(([k, m]) => ficha(k, m)),
  async mirar({ medios, n, desde, hasta }) {
    const L = Array.isArray(medios) ? medios : [medios]; if (L.length === 1) { const m = medioDe(L[0]); if (m.tipo === 'audio') falla('Es solo sonido: usa "escuchar"'); const h = await hoja(m, { n, desde, hasta }); return Buffer.isBuffer(h) ? imagen(h, L[0]) : imagen(h.img, `${L[0]}: ${h.tiempos.length} fotogramas en ${h.columnas} columnas, segundos ${h.tiempos.join(', ')}`) }
    if (L.length > 12) falla('Como mucho 12 medios por llamada'); const r = []; for (const id of L) r.push(await T.mirar({ medios: [id], n: Math.min(n ?? 3, 3), desde, hasta })); return { varias: r }
  },
  async escuchar({ medio, umbral, minimo }) { const m = medioDe(medio); if (!m.audio) falla(`${medio} no tiene sonido`); return analizarAudio(m, { umbral, minimo }) },
  editar({ operaciones, nota }, quien) { if (!Array.isArray(operaciones) || !operaciones.length) falla('Falta "operaciones": [{op, ...}]'); operaciones = operaciones.map(o => o?.op === 'poner' && o.clip && typeof o.clip === 'object' ? (({ clip, ...x }) => ({ ...clip, ...x }))(o) : o); const creados = ed.aplicar(operaciones, nota, quien); emitir('toca', { quien: quien ?? 'agente', clips: [...new Set([...creados, ...tocados(operaciones)])].slice(0, 400) }); const quietas = creados.filter(id => { const c = ed.p.clips.find(c => c.id === id); return c?.tipo === 'html' && !c.estatico && !/@keyframes/.test(c.css ?? '') && !/@keyframes/.test(c.html) }); return { ok: true, creados, duracion: +duracion(ed.p).toFixed(2), ...(quietas.length && { aviso: `${quietas.join(', ')} no se mueve: parece una presentacion. Usa "crear_video" o anima con @keyframes` }) } },
  async revelar({ clips, perfil, look, noche }) {
    const cs = (clips ?? ed.p.clips.filter(c => ed.p.pistas.find(k => k.id === c.pista)?.tipo === 'video' && !c.ajuste).map(c => c.id)).map(id => ed.p.clips.find(c => c.id === id) ?? falla(`No existe el clip ${id}`)), ops = [], r = {}
    for (const c of cs) { const m = medioDe(c.medio), pf = perfil ?? c.color?.perfil ?? m.log ?? 'rec709', a = medir(await pixeles(m, (c.desde ?? 0) + avance(c.velocidad, c.dur / 2)), pf, m.completo, /\.cube$/i.test(pf) ? leerCube(fs.readFileSync(pf, 'utf8')) : null, noche); ops.push({ op: 'cambiar', id: c.id, color: { perfil: pf, ...(look && { look }), ...a } }); r[c.id] = { perfil: pf, ...a } }
    if (!ops.length) falla('No hay clips de video'); emitir('toca', { quien: 'agente', tipo: 'color', clips: ops.map(o => o.id) }); ed.aplicar(ops, `Color en ${ops.length} clips${look ? ': ' + look : ''}`); return r
  },
  async revisar({ arreglar, dejar, olvidar } = {}, quien) {
    if (!duracion(ed.p)) falla('El proyecto esta vacio'); let extra = {}; if (olvidar) ed.p.vistos = []
    if (dejar?.length) { ed.p.vistos = [...new Set([...(ed.p.vistos ?? []), ...dejar.map(String)])].slice(-500); ed.registrar(`Revisión: ${dejar.length} ${dejar.length > 1 ? 'avisos se quedan' : 'aviso se queda'} así`, quien) }
    if (arreglar?.length) { const p0 = ed.p, x = await resolver(p0, arreglar.map(String), MED); if (ed.p !== p0) falla('El montaje ha cambiado mientras revisaba. Vuelve a revisar'); if (x.ops.length) T.editar({ operaciones: x.ops, nota: `Arreglado: ${[...new Set(x.hechos)].join(', ').toLowerCase()}` }, quien); extra = { arreglados: x.hechos.length, sin_arreglo: x.no.length ? x.no : undefined } }
    const p = ed.p, L = await revisar(p, MED), no = new Set(p.vistos ?? []), r = { avisos: L.filter(x => !no.has(x.id)).map(({ ops, ...x }) => ({ ...x, arreglo: x.arreglo ?? null })), dejados: L.filter(x => no.has(x.id)).length, sello: sello(p), ...extra }; emitir('revision', r); return r
  },
  async ver({ tiempos, ancho }) { const D = duracion(ed.p); if (!D) falla('El proyecto esta vacio'); const t = (Array.isArray(tiempos) && tiempos.length ? tiempos : !Array.isArray(tiempos) && tiempos != null ? [tiempos] : [...Array(9)].map((_, i) => D * (i + .5) / 9)).slice(0, 24).map(Number); if (t.some(Number.isNaN)) falla('tiempos: segundos'); return imagen(await ver(ed.p, t, lienzo, { ancho: ancho && Math.min(1920, ancho) }), `Montaje en ${t.map(x => x.toFixed(2)).join(', ')} s (de ${D.toFixed(2)})`) },
  exportar({ destino = 'youtube', salida, lufs, formatos }) {
    if (formatos?.length) { const L = [...new Map(formatos.map(f => [medida(f).join('x'), f])).values()]; if (!DESTINOS[destino] || !duracion(ed.p)) return T.exportar({ destino }); return { versiones: L.map(f => { const [ancho, alto] = medida(f); return encargar({ ...structuredClone(ed.p), ancho, alto }, { destino, lufs, salida: salida && salida.replace(/\.(mp4|mov)$/i, '') + ` ${ancho}x${alto}`, cola: ` ${ancho}x${alto}` }) }), nota: 'Van en segundo plano: consulta "exportaciones"' } }
    return encargar(structuredClone(ed.p), { destino, salida, lufs })
  },
  exportaciones: ({ cancelar } = {}) => { if (cancelar) { const t = trabajos.find(x => x.id === cancelar) ?? falla('No existe'); if (['cola', 'en marcha'].includes(t.estado)) { t.estado = 'cancelada'; t.proc?.kill('SIGKILL'); emitir('exportacion', { ...t }) } } return trabajos.map(t => ({ ...t })) },
  deshacer: (_, q) => (ed.deshacer(q), T.estado()), rehacer: (_, q) => (ed.rehacer(q), T.estado()),
  programas: () => ({ ...buscar(), nota: 'Los que no salen no estan instalados en este ordenador' }),
  async transcribir({ medio, desde, hasta, palabras_por_linea, clip }) {
    const c = clip ? ed.p.clips.find(x => x.id === clip) ?? falla(`No existe el clip ${clip}`) : null, m = medioDe(c?.medio ?? medio); if (!m.audio) falla('No tiene sonido'); if (Array.isArray(c?.velocidad)) falla('Ese clip cambia de velocidad y va sin sonido: usa "medio"'); const v = c?.velocidad ?? 1, a = c ? c.desde ?? 0 : desde ?? 0, b = Math.min(m.dur, c ? a + c.dur * v : hasta ?? m.dur)
    const P = await oir(m, a, b); ed.registrar(`Voz de ${c?.id ?? medio}: ${P.length} palabras`)
    return { texto: P.map(w => w[0]).join(' '), palabras: P, lineas_para_subtitulos: lineas(P, { max: palabras_por_linea, t0: a, v }), nota: 'Repasa nombres propios antes de usarlo' }
  },
  /** Lo que se dice en el montaje. Con "quitar" o "pausas" corta el video por esas palabras. */
  async texto({ quitar, pausas: calla, sello: s, escuchar = true, detalle } = {}, quien) {
    if (!duracion(ed.p)) falla('El proyecto esta vacio'); const corta = !!(quitar?.length || calla?.length); if (corta && s !== sello(ed.p)) falla('El montaje ha cambiado. Vuelve a leer el texto y repite')
    const lee = async () => { const voz = {}, falta = []; for (const [id, r] of Object.entries(usado(ed.p))) { const P = await dicho(medioDe(id), r, escuchar); if (P) voz[id] = P; else falta.push(id) } return { voz, falta } }; let { voz, falta } = await lee(), P = palabras(ed.p, voz), quitado
    if (corta) {
      if (s !== sello(ed.p)) falla('El montaje ha cambiado. Vuelve a leer el texto y repite'); const n = P.length, entero = x => Number.isInteger(x) && x >= 0 && x < n
      const Q = quitar ?? [], K = calla ?? []; if (!Array.isArray(Q) || Q.some(r => !(Array.isArray(r) && r.length === 2 && r.every(entero) && r[1] >= r[0]))) falla(`quitar: [[primera, ultima], ...] con numeros de palabra de 0 a ${n - 1}`); if (!Array.isArray(K) || !K.every(entero)) falla('pausas: numeros de la palabra anterior a cada pausa')
      const tramos = cortes(ed.p, P, Q, K); if (!tramos.length) falla('No hay nada que cortar ahi'); const antes = duracion(ed.p), T0 = Q.map(([i, j]) => P.slice(i, j + 1).map(x => x.w).join(' ')).join(' … '), corto = T0.length > 60 ? T0.slice(0, 57).trimEnd() + '…' : T0
      T.editar({ operaciones: [{ op: 'recortar', tramos }], nota: T0 ? `Cortado del texto: ${corto}` : `Pausas cortadas: ${K.length}` }, quien); quitado = { texto: T0, segundos: +(antes - duracion(ed.p)).toFixed(2) }; ({ voz, falta } = await lee()); P = palabras(ed.p, voz)
    }
    const r2 = x => +x.toFixed(2); return { sello: sello(ed.p), duracion: r2(duracion(ed.p)), ...(quitado && { quitado }), falta: falta.length ? falta : undefined, hay_voz: Object.keys(usado(ed.p)).length > 0, frases: frases(P).map(([i, j]) => ({ palabras: [i, j], desde: r2(P[i].a), hasta: r2(P[j].b), texto: P.slice(i, j + 1).map(x => x.w).join(' ') })), pausas: pausas(P), ...(detalle && { palabras: P.map(x => [x.w, r2(x.a), r2(x.b)]) }) }
  },
  async limpiar({ medio, pausa, muletillas, repetidas, zooms = true, subtitulos = true, desde = 0, hasta, pista = 'V1' }, quien) {
    const m = medioDe(medio); if (!m.audio) falla('No tiene sonido'); const { palabras: P } = await T.transcribir({ medio, desde, hasta }); if (!P.length) falla('No se oye a nadie hablar'); const { tramos, fuera } = limpiar(P, { pausa, muletillas, repetidas, dur: m.dur }), F = ed.p.fps, q = x => Math.round(x * F) / F, k = ed.p.pistas.find(k => k.id === pista) ?? falla(`No existe la pista ${pista}`)
    let t = q(ed.p.clips.filter(c => c.pista === pista).reduce((a, c) => Math.max(a, fin(c)), 0)); const t0 = t, C = [], S = []; tramos.forEach((x, i) => { const d = Math.max(1 / F, q(Math.min(x.b, m.dur - 1 / F) - x.a)); C.push({ medio, desde: +x.a.toFixed(3), dur: d, voz: true, ...(zooms && k.tipo === 'video' && i % 2 && { encaje: { acercar: 1.12, foco: [.5, .35] } }) }); for (const w of x.p) S.push([w.w, t + w.a - x.a, t + Math.min(w.b, x.b) - x.a]); t = q(t + d) })
    const ops = [{ op: 'secuencia', pista, inicio: t0, clips: C }]; if (subtitulos) { let g = ed.p.pistas.find(k => k.tipo === 'grafico' && !ed.p.clips.some(c => c.pista === k.id && fin(c) > t0))?.id; if (!g) { let n = 1; while (ed.p.pistas.some(k => k.id === 'G' + n)) n++; ops.push({ op: 'pista', id: g = 'G' + n, tipo: 'grafico' }) } ops.push({ op: 'poner', pista: g, tipo: 'subtitulos', inicio: t0, dur: t - t0, modo: 'caja', lineas: lineas(S, { t0 }).filter(l => l[0] < t - t0).map(l => [l[0], Math.min(l[1], t - t0), l[2], l[3]]) }) }
    const r = await T.editar({ operaciones: ops, nota: `Corte limpio de ${medio}: ${fuera.length} fallos y ${(((hasta ?? m.dur) - desde) - (t - t0)).toFixed(1)} s fuera` }, quien ?? 'agente'); return { ...r, antes: +((hasta ?? m.dur) - desde).toFixed(2), despues: +(t - t0).toFixed(2), quitado: fuera.map(f => ({ ...f, de: +f.de.toFixed(2), a: +f.a.toFixed(2) })), texto: S.map(w => w[0]).join(' '), nota: 'Revisa lo quitado: una repeticion puede ser a proposito' }
  },
  guia: () => MANUAL,
  /** Escenas animadas ya disenadas (nucleo/escenas.js), una detras de otra. */
  async crear_video({ escenas: L, formato, inicio, sonido = true, cambiar, datos_del_usuario }, quien) {
    if (!Array.isArray(L) || !L.length) falla('Falta "escenas": [{tipo, titulo, ...}, ...]'); if (L.length > 60) falla('Como mucho 60 escenas por llamada')
    const dicho = L.flatMap(e => [e.titulo, e.texto, e.numero, ...(e.datos ?? []).flatMap(d => typeof d === 'object' && d ? [d.nombre, d.valor, d.texto] : [d])]).join(' '); if (/\d{2}|\d\s*%/.test(dicho) && !ed.p.investigacion?.datos?.length && !datos_del_usuario) falla('ESPERA: estas escenas llevan cifras o fechas y no hay nada investigado. Primero llama a "investigacion" sin campos, sigue sus instrucciones y guarda los datos con su fuente. Despues escribe el "guion" y vuelve aqui. Solo si TODAS las cifras te las ha dado el usuario, repite con "datos_del_usuario":true')
    if (cambiar) { const c = ed.p.clips.find(c => c.id === cambiar && c.tipo === 'html') ?? falla(`No existe la escena ${cambiar}`); return T.editar({ operaciones: [{ op: 'cambiar', id: cambiar, ...escena(L[0], ed.p), ...(L[0].dur && { dur: L[0].dur }) }], nota: `Escena cambiada: ${L[0].titulo ?? L[0].texto ?? c.id}` }, quien) }
    const vacio = !duracion(ed.p), [ancho, alto] = formato && vacio ? medida(formato) : [ed.p.ancho, ed.p.alto], P = { ...ed.p, ancho, alto }, F = ed.p.fps, q = x => Math.round(x * F) / F, t0 = q(inicio ?? duracion(ed.p)), ops = formato && vacio ? [{ op: 'formato', formato }] : []; let t = t0
    const C = L.map((e, i) => { const dur = q(Math.min(30, Math.max(1, Number(e.dur) || duraEscena(e)))), c = { op: 'poner', inicio: t, dur, tipo: 'html', ...escena(e, P, i) }; t = q(t + dur); return c })
    const libreEn = (tipo, a, b) => ed.p.pistas.find(k => k.tipo === tipo && !ed.p.clips.some(c => c.pista === k.id && c.inicio < b - 1e-3 && fin(c) > a + 1e-3))?.id, otra = (tipo, x) => { let n = 1; while (ed.p.pistas.some(k => k.id === x + n)) n++; ops.push({ op: 'pista', id: x + n, tipo }); return x + n }
    const g = libreEn('grafico', t0, t) ?? otra('grafico', 'G'); for (const c of C) ops.push({ ...c, pista: g })
    if (sonido) { const r = await T.importar({ rutas: ['efecto:barrido-corto', 'efecto:pop'] }, quien), [cambio, pop] = r.medios, a = libreEn('audio', t0, t + 1) ?? otra('audio', 'A'); let hasta = 0; C.forEach((c, i) => { const m = i ? cambio : pop; if (c.inicio < hasta) return; ops.push({ op: 'poner', pista: a, medio: m.id, inicio: c.inicio, dur: Math.min(m.dur, c.dur), volumen: -12 }); hasta = c.inicio + m.dur }) }
    const r = T.editar({ operaciones: ops, nota: `${L.length} ${L.length > 1 ? 'escenas animadas' : 'escena animada'}` }, quien), rep = L.some((e, i) => i && e.tipo === L[i - 1].tipo), H = ed.p.clips.filter(c => c.pista === g && c.inicio >= t0 - 1e-3 && c.inicio < t).sort((a, b) => a.inicio - b.inicio)
    return { ok: true, escenas: H.map((c, i) => ({ id: c.id, tipo: L[i]?.tipo, inicio: +c.inicio.toFixed(2), dur: +c.dur.toFixed(2) })), duracion: r.duracion, ...(rep && { aviso: 'Hay dos escenas seguidas del mismo tipo: queda mejor si varian' }), ahora: 'Mira como queda con "ver" y corrige con "cambiar"' }
  },
  /** Lo que hay en las carpetas de siempre, lo mas nuevo primero. Solo lee nombres: no abre ni copia nada. */
  buscar_material({ texto, tipo, dias, carpeta } = {}) {
    const CL = { video: /\.(mp4|mov|mkv|webm|avi|m4v|mts|m2ts)$/i, foto: /\.(jpe?g|png|webp|heic|gif)$/i, audio: /\.(mp3|wav|m4a|aac|flac|ogg)$/i }, llano = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), T0 = dias ? Date.now() - dias * 864e5 : 0, tope = Date.now() + 6000, ya = new Set(Object.values(ed.p.medios).map(m => m.ruta)), R = []
    if (carpeta && !fs.existsSync(carpeta)) falla(`No existe la carpeta ${carpeta}`); const raices = carpeta ? [path.resolve(carpeta)] : PRUEBA ? [path.resolve(PRUEBA, 'material')] : [...new Set(['videos', 'downloads', 'desktop', 'pictures', 'music'].map(k => { try { return app.getPath(k) } catch { return null } }).filter(Boolean))], propia = path.join(app.getPath('videos'), 'Clipper'), Q = raices.map(d => [d, 0])
    while (Q.length && Date.now() < tope && R.length < 20000) { const [d, n] = Q.shift(); let L; try { L = fs.readdirSync(d, { withFileTypes: true }) } catch { continue } for (const e of L) { const f = path.join(d, e.name); if (/^[.$]|^(node_modules|AppData)$/.test(e.name)) continue; if (e.isDirectory()) { if (n < 4 && f !== propia) Q.push([f, n + 1]) } else if (e.isFile()) { const k = Object.keys(CL).find(k => CL[k].test(e.name)); if (!k || (tipo && tipo !== k) || (texto && !llano(texto).split(/\s+/).every(w => llano(f).includes(w)))) continue; try { const s = fs.statSync(f); if (s.mtimeMs >= T0) R.push({ ruta: f, tipo: k, fecha: s.mtimeMs, mb: +(s.size / 1e6).toFixed(1), ...(ya.has(f) && { importado: true }) }) } catch {} } } }
    R.sort((a, b) => b.fecha - a.fecha); return { encontrados: R.length, archivos: R.slice(0, 40).map(x => ({ ...x, fecha: new Date(x.fecha).toISOString().slice(0, 16) })), nota: R.length ? 'Importa los que sirvan con "importar" y miralos con "mirar" antes de montar' : 'No hay nada asi. Crea las escenas con "crear_video"' }
  },
  /** 3D sin codigo de la IA: solo datos, que lee nucleo/escena3d.py. Por eso no pide el permiso de "blender". */
  async escena3d({ objetos, dur = 5, nombre = 'escena3d', inicio, colocar = true, probar, ...mas }, quien) {
    const FO = ['starship', 'starship-completa', 'starship-lunar', 'starship-deposito', 'orion', 'astronauta', 'polvo', 'chorro', 'cohete', 'luna', 'tierra', 'planeta', 'silueta', 'torno', 'tubo', 'grupo', 'esfera', 'caja', 'cilindro', 'cono', 'toro', 'plano', 'texto', 'estela', 'vapor', 'luces', 'particulas', 'pegatina', 'modelo', 'luz'], ES = ['interior', 'taller', 'submarino', 'espacio', 'luna', 'estudio', 'desierto', 'montanas', 'nieve', 'mar', 'marte', 'cielo', 'atardecer']; let total = 0
    const mira = (L, d) => { if (!Array.isArray(L) || !L.length) falla('Falta "objetos": [{forma, en, tam, ...}]'); for (const o of L) { if (++total > 200) falla('Como mucho 200 objetos'); const f = String(o?.forma).toLowerCase(); if (!FO.includes(f)) falla(`forma ${JSON.stringify(o?.forma ?? null)} no existe. Hay: ${FO.join(', ')}. Lo que no este se construye con silueta, torno, tubo y grupo`); if (f === 'silueta' && !(o.puntos?.length > 1)) falla('silueta: falta "puntos": [[x,y], ...] con el contorno'); if (f === 'torno' && !(o.perfil?.length > 1)) falla('torno: falta "perfil": [[radio,z], ...]'); if (f === 'tubo' && !(o.puntos?.length > 1)) falla('tubo: falta "puntos": [[x,y,z], ...]'); if (f === 'grupo') { if (d > 4) falla('Demasiados grupos dentro de grupos'); mira(o.partes, d + 1) } if (f === 'modelo') { if (!/\.(glb|gltf|obj|fbx|stl|ply)$/i.test(o.archivo ?? '') || !path.isAbsolute(o.archivo) || !fs.existsSync(o.archivo)) falla('modelo: "archivo" tiene que ser la ruta completa de un .glb, .gltf, .obj, .fbx, .stl o .ply que exista. Buscalo con buscar_material') } for (const x of [f === 'pegatina' && o, o.pegatina]) if (x) { const m = x.medio && medioDe(x.medio); if (m && m.tipo !== 'imagen') falla(`pegatina: ${x.medio} no es una imagen`); if (!m && !x.html) falla('pegatina: falta "html" (y "css") o "medio"'); if (!(x.medida?.[0] > 0 && x.medida?.[1] > 0)) falla('pegatina: falta "medida":[ancho,alto]'); if (pegas.push([x, m]) > 40) falla('Como mucho 40 pegatinas') } } }; const pegas = []; mira(objetos, 0)
    const es = String(mas.escenario ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); if (es && !ES.includes(es)) falla(`escenario no existe. Hay: ${ES.join(', ')}`); if (es) mas.escenario = es
    const P = Array.isArray(probar) && probar.length ? probar.slice(0, 4).map(Number) : null, q3 = Object.hasOwn(CALIDADES, mas.calidad) ? mas.calidad : calidad3d(), k = (P ? 480 : CALIDADES[q3][0]) / Math.min(ed.p.ancho, ed.p.alto), par = x => 2 * Math.round(x * k / 2), fps = Math.min(30, ed.p.fps), D = Math.min(20, Math.max(1, Number(dur) || 5)), datos = { muestras: P ? 16 : CALIDADES[q3][1], ...mas, fps, dur: D, ancho: par(ed.p.ancho), alto: par(ed.p.alto), objetos, ...(P && { probar: P }) }, script = fs.readFileSync(path.join(AQUI, 'nucleo', 'escena3d.py'), 'utf8')
    const archivos = {}; for (const [i, [x, m]] of pegas.entries()) { if (m) { x.imagen = m.ruta; continue } const [a, b] = x.medida, k = 1400 / Math.max(a, b), W = Math.max(32, Math.round(a * k)), H = Math.max(32, Math.round(b * k)); archivos[x.imagen = `pega${i}.png`] = nativeImage.createFromBitmap(await lienzo({ nombre: 'pega', fps: 30, ancho: W, alto: H, fondo: '#000000', medios: {}, pistas: [{ id: 'G1', tipo: 'grafico' }], clips: [{ id: 'g1', pista: 'G1', inicio: 0, dur: 60, tipo: 'html', html: String(x.html), css: String(x.css ?? '') }], notas: [] }, 20, W, H), { width: W, height: H }).toPNG() }
    if (P) { // fotogramas sueltos para mirar y corregir antes de hacer el video entero
      const exe = buscar().blender ?? falla('Blender no esta instalado en este ordenador. Usa "crear_video": no lo necesita'), cwd = fs.mkdtempSync(path.join(app.getPath('temp'), 'clipper-3d-')); let proc; const t = setTimeout(() => proc?.kill('SIGKILL'), 170000)
      try { fs.mkdirSync(path.join(cwd, 'fotogramas')); fs.writeFileSync(path.join(cwd, 'escena.json'), JSON.stringify(datos)); for (const [f, b] of Object.entries(archivos)) fs.writeFileSync(path.join(cwd, f), b); await blender(exe, script, { cwd, seguir: p => { proc = p } }); return { varias: P.map((s, i) => imagen(fs.readFileSync(path.join(cwd, 'fotogramas', `p${i}.jpg`)), `Prueba en ${s} s. Mira: ¿se reconoce la silueta? ¿sale entero y grande? ¿la luz lo separa del fondo? Corrige y vuelve a probar; cuando este bien, repite sin "probar"`)) } } finally { clearTimeout(t); fs.rm(cwd, { recursive: true, force: true }, () => {}) }
    }
    const t0 = inicio ?? Math.max(duracion(ed.p), ...tareas.filter(t => pendiente(t) && t.proyecto === ed.p.nombre + ed.ruta).map(t => t.acaba)), proy = ed.p.nombre + ed.ruta, tapan = colocar ? ed.p.clips.filter(c => c.tipo === 'html' && c.inicio < t0 + D && fin(c) > t0 && /background:linear-gradient/.test(c.css ?? '')).map(c => c.id) : []
    const alFin = (m, t) => { if (!colocar || ed.p.nombre + ed.ruta !== proy) return; const d = Math.min(m.dur, D), v = ed.p.pistas.find(x => x.tipo === 'video' && !ed.p.clips.some(c => c.pista === x.id && c.inicio < t0 + d - 1e-3 && fin(c) > t0 + 1e-3))?.id, ops = []; let n = 1; while (ed.p.pistas.some(x => x.id === 'V' + n)) n++; if (!v) ops.push({ op: 'pista', id: 'V' + n, tipo: 'video' }); const r = T.editar({ operaciones: [...ops, { op: 'poner', pista: v ?? 'V' + n, medio: m.id, inicio: t0, desde: 0, dur: d }], nota: 'Escena 3D colocada' }, quien); t.clip = r.creados.at(-1) }
    const r = lanza3d({ script, nombre, fps, total: Math.max(2, Math.round(D * fps)), alFin, cine: true, datos, coste: coste3d(q3), archivos })
    if (colocar) Object.assign(tareas.at(-1), { proyecto: proy, acaba: +(t0 + D).toFixed(2) })
    return { ...r, calidad: q3, ...(colocar && { se_colocara_en: +t0.toFixed(2) }), ...(tapan.length && { aviso: `Las escenas ${tapan.join(', ')} la taparan: mueve el 3D a un hueco libre o cambialas a "fondo":"transparente"` }) }
  },
  async blender({ script, nombre = 'escena', fps }) {
    const exe = buscar().blender ?? falla('Blender no esta instalado en este ordenador')
    if (!permisoBlender) { if (PRUEBA) permisoBlender = true; else { const r = await dialog.showMessageBox(win, { type: 'question', buttons: [tx('No permitir'), tx('Permitir en esta sesión')], defaultId: 0, cancelId: 0, title: tx('Usar Blender'), message: tx('La IA quiere crear una escena en Blender'), detail: tx('Se ejecutará en Blender un script escrito por la IA. Un script puede leer y escribir archivos de tu ordenador. El permiso vale hasta que cierres Clipper.') }); if (r.response !== 1) falla('El usuario no ha dado permiso para usar Blender'); permisoBlender = true } }
return lanza3d({ script, nombre, fps })
  },
  tareas: async ({ cancelar, esperar } = {}) => { const tope = Date.now() + Math.min(50, Number(esperar) || 0) * 1000; if (!cancelar) while (Date.now() < tope && tareas.some(pendiente)) await new Promise(r => setTimeout(r, 400)); if (cancelar) { const t = tareas.find(x => x.id === cancelar) ?? falla('No existe'); if (pendiente(t)) { t.estado = 'cancelada'; t.proc?.kill('SIGKILL') } } return tareas.map((t, i) => ({ ...t, ...(i === tareas.length - 1 && { nota: AVISO3D() }) })) },
  async davinci({ salida } = {}, quien) {
    if (!duracion(ed.p)) falla('El proyecto esta vacio'); const p = structuredClone(ed.p), b = salida ? path.resolve(salida).replace(/\.fcpxml$/i, '') : path.join(app.getPath('videos'), 'Clipper', nombreArchivo() + ' - DaVinci'), f = libre(b, '.fcpxml'); fs.mkdirSync(path.dirname(f), { recursive: true }); let g = null
    if (hayGraficos(p, 0, duracion(p))) { emitir('aviso', 'Preparando los textos para DaVinci'); g = f.replace(/\.fcpxml$/, ' - graficos.mov'); await soloGraficos(p, g, lienzo) } fs.writeFileSync(f, fcpxml(p, g)); ed.registrar(`Para DaVinci: ${path.basename(f)}`, quien)
    return { archivo: f, graficos: g ?? undefined, nota: 'En DaVinci: File > Import > Timeline. Van los cortes, pistas, velocidades, volumen y textos (como video con transparencia). El color, el encaje y las transiciones se rehacen alli' }
  },
  async referencia({ medio, voz }, quien) {
    const m = medioDe(medio), c = await cortesDe(m), d = [0, ...c, m.dur].map((x, i, a) => i ? +(x - a[i - 1]).toFixed(2) : 0).slice(1), o = [...d].sort((a, b) => a - b); m.referencia = true; ed.registrar(`Referencia estudiada: ${medio}`, quien)
    const h = await hoja(m, { n: Math.min(24, Math.max(9, Math.round(m.dur))) }), so = m.audio ? await analizarAudio(m) : null, P = voz && m.audio ? await T.transcribir({ medio }) : null
    return imagen(h.img, JSON.stringify({ medio, formato: `${m.ancho}x${m.alto}`, dur: +m.dur.toFixed(2), cortes: c, planos: d.length, duracion_media_plano: +(m.dur / d.length).toFixed(2), plano_tipico: o[Math.floor(o.length / 2)], sonido: so && { lufs: so.lufs, ritmo: so.ritmo, silencios: so.silencios.length }, dice: P?.texto, fotogramas_en: h.tiempos, columnas: h.columnas }))
  },
  /** Mismo numero de planos y misma duracion que la referencia, con el material propio. */
  async ritmo({ referencia, medios, inicio, pista = 'V1' }, quien) {
    const r = medioDe(referencia), F = ed.p.fps, q = x => Math.round(x * F) / F, L = (medios ?? Object.keys(ed.p.medios).filter(k => k !== referencia && !ed.p.medios[k].referencia && ed.p.medios[k].tipo !== 'audio')).map(k => ({ k, m: medioDe(k), x: 0 })).filter(o => o.m.tipo !== 'audio'); if (!L.length) falla('Falta material propio: importa vídeos o fotos'); const corto = Math.max(.2, 2 / F), B = [0]
    for (const c of await cortesDe(r)) if (c - B.at(-1) >= corto && r.dur - c >= corto) B.push(c); B.push(r.dur); const C = [], libre = (o, d) => o.m.tipo === 'imagen' || o.m.dur - o.x >= d + 1 / F; let i = 0
    for (let j = 1; j < B.length; j++) { let d = q(B[j]) - q(B[j - 1]); const gira = f => { for (let n = 0; n < L.length; n++) { const o = L[(i + n) % L.length]; if (f(o)) { i = (i + n + 1) % L.length; return o } } }
      while (d > 1e-6) { let o = gira(o => libre(o, d)); if (!o) { for (const y of L) y.x = 0; o = gira(o => libre(o, d)) ?? L.reduce((a, b) => b.m.dur > a.m.dur ? b : a) } const z = o.m.tipo === 'imagen' ? d : Math.min(d, Math.floor((o.m.dur - o.x) * F - 1) / F); if (!(z > 0)) falla(`${o.k} es demasiado corto`); C.push({ medio: o.k, dur: q(z), ...(o.m.tipo !== 'imagen' && { desde: +o.x.toFixed(3) }) }); o.x += z; d = q(d - z) } }
    const t0 = inicio ?? ed.p.clips.filter(c => c.pista === pista).reduce((a, c) => Math.max(a, fin(c)), 0), e = T.editar({ operaciones: [{ op: 'secuencia', pista, inicio: t0, clips: C }], nota: `Ritmo de ${referencia}: ${C.length} planos` }, quien); return { ...e, planos: C.length, desde: t0, nota: 'Los planos van en orden, sin mirar que sale. Miralos y cambia "medio" o "desde" para que cada uno cuente algo' }
  },
  guion({ escenas } = {}, quien) { if (escenas) { ed.p.guion = escenas.slice(0, 200).map(e => ({ voz: String(e.voz ?? ''), plano: String(e.plano ?? ''), texto: String(e.texto ?? ''), dur: +e.dur || null, ...(e.fuentes?.length && { fuentes: e.fuentes.slice(0, 6).map(f => String(f).slice(0, 12)) }) })); ed.registrar(`Guion: ${escenas.length} escenas`, quien) } return { escenas: ed.p.guion ?? [], duracion: (ed.p.guion ?? []).reduce((a, e) => a + (e.dur ?? 0), 0), ...(escenas && ed.p.investigacion?.datos?.length && repasa(ed.p.investigacion)), medida: medirGuion(ed.p.guion ?? [], { objetivo: ed.p.investigacion?.duracion, lengua: cual(), hayDatos: !!ed.p.investigacion?.datos?.length }) } },
  investigacion(x = {}, quien) { if (Object.keys(x).length) { ed.p.investigacion = investiga(ed.p.investigacion, x); ed.registrar(x.elegido ? `Enfoque elegido: ${ed.p.investigacion.enfoques[ed.p.investigacion.elegido - 1].titulo}` : `Investigado: ${ed.p.investigacion.tema ?? ''}`, quien) } return { ...ed.p.investigacion, ahora: siguiente(ed.p.investigacion) } },
  notas({ hechas } = {}) { if (hechas) { for (const id of hechas) (ed.p.notas.find(n => n.id === id) ?? falla(`No existe la nota ${id}`)).hecha = true; ed.registrar(`Resueltas ${hechas.length} notas`) } return ed.p.notas.filter(n => !n.hecha) },
  mostrar({ tiempo }) { emitir('ir', +tiempo || 0); return { ok: true } },
  opciones: () => ({ formatos: FORMATOS, destinos: Object.keys(DESTINOS), perfiles: Object.keys(PERFILES), looks: Object.keys(LOOKS), efectos: fs.readdirSync(EFECTOS).map(f => 'efecto:' + path.basename(f, '.wav')) })
}
let colaX = Promise.resolve()
function guardarCopia() { const f = new Date(), z = n => String(n).padStart(2, '0'), r = libre(path.join(app.getPath('videos'), 'Clipper', 'versiones', `${nombreArchivo()} ${f.getFullYear()}-${z(f.getMonth() + 1)}-${z(f.getDate())} ${z(f.getHours())}.${z(f.getMinutes())}`), '.clipper'); escribir(r, ed.p); return r }
async function cortesDe(m) { if (m.tipo !== 'video') falla('Tiene que ser un video'); if (m.cortes) return m.cortes; const { err } = await ff(['-i', m.ruta, '-an', '-vf', "scale=320:-2,select='gt(scene,0.14)',showinfo", '-f', 'null', '-']); return m.cortes = [...err.matchAll(/pts_time:([\d.]+)/g)].map(x => +(+x[1]).toFixed(2)) }
function encargar(p, { destino, salida, lufs, cola = '' }) {
  if (!DESTINOS[destino]) falla(`destino: ${Object.keys(DESTINOS).join(', ')}`); if (!duracion(ed.p)) falla('El proyecto esta vacio'); const e = destino === 'prores' ? '.mov' : '.mp4'; let f = path.resolve(salida ?? path.join(app.getPath('videos'), 'Clipper', `${ed.p.nombre.replace(/[^\p{L}\d ._-]/gu, '')} - ${destino}${cola}`)); if (path.extname(f).toLowerCase() !== e) f += e
  const b = f.slice(0, -e.length); for (let i = 2; fs.existsSync(f) || trabajos.some(t => t.salida === f && ['cola', 'en marcha'].includes(t.estado)); i++) f = `${b} (${i})${e}`
  const t = { id: 'x' + (trabajos.length + 1), destino, salida: f, estado: 'cola', progreso: 0 }; trabajos.push(t); colaX = colaX.then(async () => {
    if (t.estado === 'cancelada') return; t.estado = 'en marcha'; emitir('exportacion', t); try { const r = await exportar(p, f, destino, lienzo, { lufs, seguir: q => Object.defineProperty(t, 'proc', { value: q, configurable: true, enumerable: false }), vivo: () => { if (t.estado === 'cancelada') throw Error('cancelada') }, alProgreso: x => { t.progreso = +x.toFixed(3); emitir('exportacion', { ...t }) } }); Object.assign(t, r, { estado: 'lista', progreso: 1 }); ed.registrar(`Exportado: ${path.basename(f)}`) } catch (x) { if (t.estado !== 'cancelada') Object.assign(t, { estado: 'error', error: x.message }) } emitir('exportacion', { ...t })
  }); return { ...t, nota: 'Va en segundo plano: consulta "estado" o "exportaciones"' }
}
const llamar = async (n, a, quien) => { if (!Object.hasOwn(T, n)) falla('Herramienta desconocida: ' + n); if (!PRUEBA) return T[n](a ?? {}, quien); const t = Date.now(), apunta = x => fs.appendFileSync(path.join(app.getPath('userData'), 'uso-herramientas.log'), `${n} ${((Date.now() - t) / 1000).toFixed(1)}s ${x} << ${JSON.stringify(a ?? {}).slice(0, 6000)}\n`); try { const r = await T[n](a ?? {}, quien); apunta('bien'); return r } catch (e) { apunta('MAL ' + e.message.slice(0, 500)); throw e } } // en las pruebas queda escrito que se pidio y que fallo

// ---- miniaturas y ondas para la linea de tiempo ----
const fila = []; let libres = 3; const turnoMini = async f => { if (!libres) await new Promise(r => fila.push(r)); libres--; try { return await f() } finally { libres++; fila.shift()?.() } }, haciendo = new Map(), una = (k, f) => { if (!haciendo.has(k)) haciendo.set(k, f().finally(() => haciendo.delete(k))); return haciendo.get(k) }
const mini = (id, t, req) => miniDe(ed.p.medios[id], t, req); async function miniDe(m, t, req, px = 96) {
  if (!m || m.tipo === 'audio') return new Response('', { status: 404 }); const f = copias.ruta(m).replace(/\.\w+$/, `-${t}${px === 96 ? '' : '-' + px}.jpg`)
  if (!fs.existsSync(f)) try { await una(f, () => turnoMini(() => ff([...(m.tipo === 'imagen' ? [] : ['-ss', String(Math.min(t, Math.max(0, m.dur - .2)))]), '-i', copias.lista(m) ?? m.ruta, '-frames:v', '1', '-vf', `scale=-2:${px}`, '-q:v', '5', '-f', 'mjpeg', f]))) } catch { return new Response('', { status: 404 }) } return archivo(f, req)
}
async function onda(id) {
  const m = ed.p.medios[id]; if (!m?.audio) return new Response('', { status: 404 }); const f = copias.ruta(m).replace(/\.\w+$/, '.onda')
  if (!fs.existsSync(f)) await una(f, async () => { const { out } = await ff(['-i', m.ruta, '-vn', '-ac', '1', '-ar', '5000', '-f', 's16le', '-']), n = Math.floor(out.length / 200), o = Buffer.alloc(n); for (let i = 0; i < n; i++) { let x = 0; for (let k = 0; k < 100; k++) x = Math.max(x, Math.abs(out.readInt16LE((i * 100 + k) * 2))); o[i] = x >> 7 } fs.writeFileSync(f, o) }); return new Response(fs.readFileSync(f))
}
// ---- ventana ----
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.m4a': 'audio/mp4', '.svg': 'image/svg+xml' }
function archivo(f, req) {
  const s = fs.statSync(f, { throwIfNoEntry: false }); if (!s?.isFile()) return new Response('', { status: 404 }); const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') ?? ''), a = m?.[1] ? +m[1] : 0, b = m?.[2] ? Math.min(+m[2], s.size - 1) : s.size - 1; if (a > b) return new Response('', { status: 416 })
  return new Response(Readable.toWeb(fs.createReadStream(f, { start: a, end: b })), { status: m ? 206 : 200, headers: { 'Content-Type': TIPOS[path.extname(f).toLowerCase()] ?? 'application/octet-stream', 'Content-Length': String(b - a + 1), 'Accept-Ranges': 'bytes', ...(m && { 'Content-Range': `bytes ${a}-${b}/${s.size}` }), 'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self'; font-src 'self'; connect-src 'self'" } })
}
app.whenReady().then(async () => {
  protocol.handle('clipper', req => {
    const u = new URL(req.url), r = decodeURIComponent(u.pathname); let m
    if ((m = /^\/medio\/(.+)$/.exec(r))) { const x = ed.p.medios[m[1]], f = x && copias.lista(x); return f ? archivo(f, req) : new Response('', { status: 404 }) }
    if ((m = /^\/lut\/(.+)$/.exec(r))) { const c = ed.p.clips.find(c => c.id === m[1]); if (!c) return new Response('', { status: 404 }); try { const t = lut(c.color ?? {}, ed.p.medios[c.medio] ?? { completo: true }), o = new Uint8Array(t.length / 3 * 4); for (let i = 0, j = 0; i < t.length; i += 3) { for (let k = 0; k < 3; k++) o[j++] = Math.round(t[i + k] * 255); o[j++] = 255 } return new Response(o) } catch (e) { return new Response(e.message, { status: 500 }) } }
    if ((m = /^\/mini\/(.+)\/(\d+)$/.exec(r))) return mini(m[1], +m[2], req)
    if ((m = /^\/portada\/(\w+)\/?/.exec(r))) { const x = portadas.get(m[1]); return x ? miniDe(x.medio, x.t, req, 432) : new Response('', { status: 404 }) }
    if ((m = /^\/onda\/(.+)$/.exec(r))) return onda(m[1])
    const f = path.normalize(path.join(AQUI, r)); return ['ui', 'nucleo', 'fuentes'].some(d => f.startsWith(path.join(AQUI, d) + path.sep)) ? archivo(f, req) : new Response('', { status: 404 })
  })
  copias = new Copias(path.join(app.getPath('userData'), 'copias'), id => { const e = copias.estado.get(ed.p.medios[id]?.ruta); if (e?.startsWith('error')) emitir('aviso', `${id}: ${e}`); emitir('estado', vista()) })
  try { const a = JSON.parse(fs.readFileSync(auto(), 'utf8')); ed.cargar(a.p, a.ruta) } catch {}
  Menu.setApplicationMenu(process.platform === 'darwin' ? Menu.buildFromTemplate([{ role: 'appMenu' }, { role: 'editMenu' }]) : null)
  const fIdioma = path.join(app.getPath('userData'), 'idioma.json'), carga = () => win.loadURL('clipper://app/ui/index.html?idioma=' + cual()); let suyo; try { suyo = JSON.parse(fs.readFileSync(fIdioma, 'utf8')) } catch {} ponIdioma(suyo ?? (PRUEBA || app.getLocale().startsWith('es') ? 'es' : 'en')) // la primera vez, el del ordenador
  win = new BrowserWindow({ width: 1440, height: 900, minWidth: 1100, minHeight: 620, backgroundColor: '#0b0d10', title: 'Clipper', titleBarStyle: 'hidden', titleBarOverlay: { color: '#0b0d10', symbolColor: '#d7dae0', height: 37 }, show: !PRUEBA || !!process.env.CLIPPER_VER, icon: path.join(AQUI, 'icono.png'), webPreferences: { preload: path.join(AQUI, 'preload.cjs'), sandbox: true, contextIsolation: true, backgroundThrottling: false } })
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' })); win.webContents.on('will-navigate', e => e.preventDefault()); win.on('closed', () => { win = null; app.quit() }); if (PRUEBA) win.webContents.on('dom-ready', () => win.webContents.insertCSS('@keyframes latido{to{background:#222}}html::after{content:"";position:fixed;left:0;bottom:0;width:1px;height:1px;background:#000;animation:latido .3s steps(2) infinite}')) // con la pantalla quieta no hay fotograma y las capturas de las pruebas no acaban
  const deVentana = f => (e, ...a) => e.senderFrame?.url.startsWith('clipper://app/ui/index.html') ? f(...a) : falla('origen no valido')
  ipcMain.handle('llamar', deVentana(async (n, a) => { try { return { ok: await llamar(n, a, 'usuario') } } catch (e) { return { error: e.message } } })); ipcMain.handle('vista', deVentana(() => vista()))
  ipcMain.handle('inicio', deVentana(async (q, a) => { try { return { ok: await (Object.hasOwn(INICIO, q) ? INICIO[q] : falla)(a) } } catch (e) { return { error: e.message } } }))
  ipcMain.handle('nota', deVentana(n => { let i = 1; while (ed.p.notas.some(x => x.id === 'n' + i)) i++; ed.p.notas.push({ id: 'n' + i, t: +(+n.t).toFixed(2), texto: String(n.texto).slice(0, 1000), ...(n.x != null && { punto: [+(+n.x).toFixed(3), +(+n.y).toFixed(3)] }), clips: n.clip ? [n.clip] : ed.p.clips.filter(c => n.t >= c.inicio && n.t < fin(c)).map(c => c.id) }); ed.registrar(`Nota en ${(+n.t).toFixed(1)} s: ${n.texto}`, 'usuario') }))
  ipcMain.handle('elegir', deVentana(async q => { const r = q === 'abrir' ? await dialog.showOpenDialog(win, { filters: [{ name: tx('Proyecto'), extensions: ['clipper', 'claqueta'] }], properties: ['openFile'] }) : await dialog.showOpenDialog(win, { properties: [q === 'carpeta' ? 'openDirectory' : 'openFile', 'multiSelections'] }); return r.canceled ? [] : r.filePaths }))
  const enlace = { exe: process.execPath, guia: path.join(AQUI, 'habilidad', 'SKILL.md'), puente: path.join(AQUI, 'puente', 'clipper.mjs').replace('app.asar' + path.sep, 'app.asar.unpacked' + path.sep) }
  const suCarpeta = PRUEBA ? path.resolve(PRUEBA) : process.env.PORTABLE_EXECUTABLE_DIR ?? (app.isPackaged ? path.dirname(process.execPath) : AQUI) // donde esta instalado: de ahi son las conversaciones de las consolas
  const cifra = safeStorage.isEncryptionAvailable(); ch = new Charla({ contexto, proyecto: claveP, enlace: { ...enlace, conectar: async id => { if (!conexion.apps().find(a => a.id === id)?.conectada) await conexion.conectar(id, enlace) } }, cwd: suCarpeta, dir: app.getPath('userData'), cifrar: x => { if (!cifra) return null; return safeStorage.encryptString(x).toString('base64') }, descifrar: x => safeStorage.decryptString(Buffer.from(x, 'base64')), llamar: (n, a) => llamar(n, a, 'agente'), emitir: x => emitir('charla', x), defs: JSON.parse(fs.readFileSync(path.join(AQUI, 'nucleo', 'herramientas.json'), 'utf8')) })
  ipcMain.handle('charla', deVentana(async (q, a, b) => { try { return { ok: await ({ estado: () => ch.estado(), conectar: () => ch.conectar(a), usar: () => ch.usar(a), olvidar: () => ch.olvidar(a), modelo: () => ch.poner(a), enviar: () => ch.enviar(a, b), investigar: () => ch.enviar(a, b, true), sesiones: () => ch.sesiones(), sesion: () => ch.sesion(a), permiso: () => ch.responder(a), parar: () => ch.parar(), nueva: () => ch.nueva(), otra: () => ch.otra(), proyecto: () => ch.delProyecto() }[q] ?? falla)() } } catch (e) { return { error: e.message } } }))
  skills = new Skills({ dir: app.getPath('userData'), base: app.isPackaged ? [path.dirname(process.execPath), process.resourcesPath].map(d => path.join(d, 'skills')).find(d => fs.existsSync(d)) : path.join(AQUI, 'skills'), ...(PRUEBA && { baja: async () => { throw Error() } }) })
  ipcMain.handle('skills', deVentana(async (q, a) => { try { return { ok: await ({ lista: () => skills.lista(), poner: () => skills.poner(a), agregar: () => skills.agregar(a), carpeta: () => skills.agregarCarpeta(String(a)), quitar: () => skills.quitar(a) }[q] ?? falla)() } } catch (e) { return { error: e.message } } }))
  ipcMain.handle('idioma', deVentana(q => { ponIdioma(q); fs.writeFileSync(fIdioma, JSON.stringify(cual())); carga() }))
  ipcMain.handle('enlace', deVentana(async u => { u = new URL(String(u)); if (!/^https?:$/.test(u.protocol)) return; const r = await dialog.showMessageBox(win, { type: 'question', buttons: [tx('Cancelar'), tx('Abrir')], defaultId: 1, cancelId: 0, noLink: true, message: tx('¿Abrir este enlace en tu navegador?'), detail: u.href.slice(0, 600) }); if (r.response === 1) return shell.openExternal(u.href) }))
  ipcMain.handle('fuera', deVentana(q => { const u = Object.hasOwn(IAS, q) && IAS[q].web; if (u) return shell.openExternal(u) }))
  ipcMain.handle('conexion', deVentana(async (q, a) => { try { return { ok: await ({ apps: () => conexion.apps(), conectar: () => conexion.conectar(a, enlace), abrir: () => conexion.abrir(a, path.join(app.getPath('videos'), 'Clipper')), manual: () => conexion.manual(enlace) }[q] ?? falla)() } } catch (e) { return { error: e.message } } }))
  ipcMain.handle('ensenar', deVentana(f => { if (trabajos.some(t => t.salida === f)) shell.showItemInFolder(f) }))
  puente = await servir(app.getPath('userData'), (n, a) => n === '_permiso' ? ch.permisoDe(a) : llamar(n, a, 'agente'), { exe: process.env.PORTABLE_EXECUTABLE_FILE ?? process.execPath, args: app.isPackaged ? [] : [AQUI] }, quien => emitir('conectado', quien)); await carga(); skills.primera(); if (PRUEBA) console.log('LISTA')
})
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus() } }); app.on('window-all-closed', () => app.quit())
app.on('before-quit', () => { clearTimeout(tGuardar); if (copias) guardarAuto(); puente?.cerrar(); cerrarTodas(); matarTodo(); lz && !lz.isDestroyed() && lz.destroy() })
