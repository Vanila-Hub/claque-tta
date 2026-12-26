// Puente MCP: traduce las herramientas de Claude a llamadas a la app Claqueta de este ordenador.
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { z } from 'zod'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { spawn } from 'node:child_process'
const DIR = process.env.CLAQUETA_DATOS || path.join(process.platform === 'win32' ? process.env.APPDATA ?? path.join(os.homedir(), 'AppData', 'Roaming') : process.platform === 'darwin' ? path.join(os.homedir(), 'Library', 'Application Support') : path.join(os.homedir(), '.config'), 'Claqueta')
const leer = f => { try { return JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')) } catch { return null } }
const pedir = (c, n, a) => new Promise((ok, mal) => { const b = JSON.stringify(a ?? {}), q = http.request({ host: '127.0.0.1', port: c.puerto, path: '/' + n, method: 'POST', headers: { Authorization: 'Bearer ' + c.clave, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(b) } }, r => { const o = []; r.on('data', d => o.push(d)); r.on('end', () => { try { const j = JSON.parse(Buffer.concat(o)); j.error ? mal(Error(j.error)) : ok(j.ok) } catch (e) { mal(e) } }) }); q.on('error', mal); q.end(b) })
const caida = e => ['ECONNREFUSED', 'ECONNRESET'].includes(e.code)
async function llamar(n, a) {
  let c = leer('puente.json'); if (c) try { return await pedir(c, n, a) } catch (e) { if (e.code !== 'ECONNREFUSED') throw caida(e) ? Error('La app se cerro a mitad. Mira "estado" antes de repetir') : e }
  const q = leer('arranque.json'); if (!q || !fs.existsSync(q.exe)) throw Error('Claqueta no se ha abierto nunca en este ordenador. Pide al usuario que la abra una vez')
  const env = { ...process.env }; delete env.ELECTRON_RUN_AS_NODE; const p = spawn(q.exe, q.args, { detached: true, stdio: 'ignore', env }); p.on('error', () => {}); p.unref()
  for (let i = 0; i < 80; i++) { await new Promise(r => setTimeout(r, 500)); const d = leer('puente.json'); if (d && d.clave !== c?.clave) try { return await pedir(d, n, a) } catch (e) { if (!caida(e)) throw e } } throw Error('Claqueta no se abre. Pide al usuario que la abra')
}
const s = new McpServer({ name: 'claqueta', version: '0.1.0' }, { instructions: `Claqueta es el editor de video de este ordenador. El usuario ve en directo lo que haces y deja notas. Los originales nunca se modifican.
Orden: estado > proyecto nuevo > importar > mirar (MIRA los clips) > escuchar (silencios, ritmo) > editar > revelar (color) > ver (COMPRUEBA) > exportar. Tiempos en segundos. Para redes (9:16), estilo CapCut: gancho en los 2 primeros segundos, un cambio visual cada 1-3 s, subtitulos "caja" o "pop" con las palabras de "transcribir", zooms cortos con claves de escala, efectos de sonido en los cortes, y nada importante en el 15 % de arriba ni en el 20 % de abajo. Lee "notas" al empezar cada turno y marcalas hechas al resolverlas.` })
const salida = r => { const u = x => [{ type: 'image', data: x.imagen, mimeType: 'image/jpeg' }, { type: 'text', text: x.texto }]; return { content: r?.varias ? r.varias.flatMap(u) : r?.imagen ? u(r) : [{ type: 'text', text: JSON.stringify(r) }] } }
const t = (n, title, description, inputSchema, lee) => s.registerTool(n, { title, description, inputSchema, annotations: { title, readOnlyHint: !!lee, destructiveHint: false, openWorldHint: false } }, async a => { try { return salida(await llamar(n, a)) } catch (e) { return { isError: true, content: [{ type: 'text', text: e.message }] } } })
const S = z.string(), N = z.number(), o = x => x.optional()
t('estado', 'Ver el proyecto', 'Proyecto completo en texto: formato, pistas, clips con sus id, huecos, avisos, notas pendientes y exportaciones.', {}, 1)
t('opciones', 'Ver opciones', 'Formatos, destinos de exportacion, perfiles log y looks disponibles.', {}, 1)
t('proyecto', 'Crear, abrir o guardar proyecto', 'accion: nuevo, abrir, guardar, o duplicar (copia para adaptarla a otro formato). El trabajo se autoguarda; "nuevo" y "abrir" sustituyen lo que haya, asi que guarda antes.', { accion: z.enum(['nuevo', 'abrir', 'guardar', 'duplicar']), nombre: o(S), formato: o(S.describe('p. ej. 16:9, 9:16, 1:1, 4:5 o 1920x800')), fps: o(N), ruta: o(S.describe('ruta absoluta .claqueta')) })
t('importar', 'Añadir archivos', 'Anade videos, fotos o audio por ruta absoluta de archivo o carpeta. Detecta el log de Sony y otros. No copia ni cambia los originales. Efectos de sonido incluidos: "efecto:pop", barrido, barrido-corto, clic, golpe, sello, subida, campana, teclas, muelle, motor.', { rutas: z.array(S) })
t('medios', 'Buscar medios', 'Lista los medios importados, con filtro opcional por nombre o ruta.', { filtro: o(S) }, 1)
t('mirar', 'Mirar clips', 'Fotogramas del material original. Un medio: hoja con n fotogramas (hasta 24) del tramo desde-hasta. Varios (hasta 12): 3 de cada uno.', { medios: z.array(S), n: o(N), desde: o(N), hasta: o(N) }, 1)
t('escuchar', 'Analizar sonido', 'Silencios, volumen (LUFS) y ritmo (bpm, primer_pulso y pulso en segundos, para cortar a tempo). claridad menor de 2: ritmo poco fiable.', { medio: S, umbral: o(N), minimo: o(N) }, 1)
t('editar', 'Editar el montaje', `Aplica operaciones en orden; si una falla no se aplica ninguna. "nota" es la frase que lee el usuario.
{op:"secuencia",pista:"V1",inicio?,comun?,clips:[{medio,desde,dur,...}]} coloca seguidos (comun: campos para todos).
{op:"poner",pista,inicio,dur,...} uno solo. {op:"cambiar",id|ids,...campos} (null borra un campo). {op:"quitar",ids,cerrar?} cerrar junta el hueco. {op:"cortar",id,en}. {op:"desplazar",desde,por,pistas?}. {op:"pista",id,tipo?,volumen?,silenciada?,oculta?}. {op:"formato",formato,fps?,fondo?}.
Pistas: V1,V2 video/foto; G1 graficos; A1 audio; crea mas con op pista (tipo video|grafico|audio).
Video/foto: medio, desde, dur, velocidad, volumen(dB, -90 mudo), voz(true si alguien habla: baja la musica), opacidad, encaje{modo:"cubrir"|"contener",x,y,escala,rotar,recorte:[izq,arr,der,ab],redondeo(px),acercar(zoom por dentro, admite claves),foco:[x,y]} con x,y desplazamiento en fraccion del cuadro; x,y,escala admiten claves [[t,valor],...]. entra{tipo:"fundido"|"deslizar"|"subir"|"negro"|"blanco",dur} (los tres primeros solapan con el anterior), sale{tipo:"fundido"|"negro"|"blanco",dur}. color{perfil,look,...}: mejor con "revelar".
Audio: medio, desde, dur, volumen, entra{dur}, sale{dur}, bajar{db:-14} (baja bajo los clips con voz).
Texto (G1): tipo:"texto", texto, antetitulo?, estilo{fuente:Montserrat|Anton|Playfair Display|Caveat|Bebas Neue|Archivo,tam(96, sobre 1080p),color,peso,alinear,x,y(0-1, centro),ancho,caja,borde,sombra,mayusculas,separacion,interlinea}, animacion{entra,sale:fundido|subir|zoom|barrido|maquina|palabras|ninguna,dur}.
Subtitulos: tipo:"subtitulos", lineas:[[ini,fin,texto]] relativas al clip, modo:"normal"|"karaoke" (cambia color)|"palabra" (de 3 en 3)|"caja" (recuadro en la palabra, el clasico de CapCut)|"pop" (la palabra salta), estilo.destacado. Cuarto valor opcional de cada linea: segundos de inicio de cada palabra (lo da "transcribir").
HTML: tipo:"html", html, css. Lienzo a tamano del proyecto con var(--ancho),--alto,--u,--dur; anima solo con CSS @keyframes; sin script ni red.`, { operaciones: z.array(z.object({ op: S }).passthrough()), nota: o(S) })
t('revelar', 'Aplicar color', 'Pasa el log a color normal, iguala exposicion y blancos de cada clip y aplica un look. Sin "clips": todos. perfil y look tambien aceptan la ruta de una LUT .cube.', { clips: o(z.array(S)), perfil: o(S), look: o(S), noche: o(z.boolean()) })
t('ver', 'Ver el montaje', 'Fotogramas del montaje terminado (color, textos y transiciones), identicos a los exportados. Sin tiempos: 9 repartidos.', { tiempos: o(z.array(N)), ancho: o(N) }, 1)
t('mostrar', 'Llevar la vista a un punto', 'Mueve la ventana del usuario a ese segundo.', { tiempo: N })
t('exportar', 'Exportar video', 'Exporta en segundo plano; nunca sobreescribe. Por defecto en Videos/Claqueta.', { destino: z.enum(['youtube', 'youtube4k', 'tiktok', 'reels', 'shorts', 'instagram', 'x', 'whatsapp', 'borrador', 'original', 'prores']), salida: o(S), lufs: o(N) })
t('exportaciones', 'Ver exportaciones', 'Progreso de las exportaciones. "cancelar" detiene una por id.', { cancelar: o(S) })
t('notas', 'Leer notas del usuario', 'Notas que el usuario dejo sobre el video: segundo, punto de la imagen y clips afectados. "hechas" marca como resueltas.', { hechas: o(z.array(S)) })
t('programas', 'Ver programas instalados', 'Que programas de video hay en el ordenador: Blender, DaVinci Resolve, After Effects, CapCut.', {}, 1)
t('transcribir', 'Subtitulos automaticos', 'Escucha la voz de un medio (desde-hasta) o de un clip y devuelve cada palabra con su segundo, y "lineas_para_subtitulos" listas para un clip de subtitulos que empiece a la vez que ese clip. En el propio ordenador, 25 idiomas europeos. La primera vez baja un modelo de 490 MB.', { medio: o(S), clip: o(S), desde: o(N), hasta: o(N), palabras_por_linea: o(N) }, 1)
t('blender', 'Crear escena en Blender', 'Ejecuta un script de Python (bpy) en el Blender del usuario, sin ventana, y anade el resultado a los medios. El usuario da permiso una vez por sesion. El script renderiza en la carpeta actual: secuencia en fotogramas/ (se convierte en video a "fps") o una imagen suelta. Escena vacia: bpy.ops.wm.read_factory_settings(use_empty=True). En segundo plano: consulta "tareas". No lo uses para nada que no sea crear la escena.', { script: S, nombre: o(S), fps: o(N) })
t('tareas', 'Ver tareas', 'Estado de las escenas de Blender. "cancelar" detiene una.', { cancelar: o(S) })
t('davinci', 'Llevar a DaVinci', 'Guarda la linea de tiempo como FCPXML para abrirla en DaVinci Resolve (tambien la version gratuita), con los textos en un video con transparencia.', { salida: o(S) })
t('deshacer', 'Deshacer', 'Deshace el ultimo cambio.', {}); t('rehacer', 'Rehacer', 'Rehace el ultimo cambio deshecho.', {})
await s.connect(new StdioServerTransport())
