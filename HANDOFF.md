# Clipper: traspaso

26 de diciembre de 2026, versión 0.2.0. Escrito por Claude al pasar el proyecto a Claude Code.

## Qué quiere Franky
Un editor de vídeo para gente que no sabe editar. Pones vídeos de referencia y tu material, hablas con Claude, acordáis el guion y él monta. Tiene que ser **abrir y usar**: sin buscar repos ni instalar piezas. Para canales, vídeos explicativos y redes, muy basado en CapCut, y combinado con Blender y DaVinci.

Gustos confirmados: negros `#1e2227` y `#23272e`, morado `#e342f5` por defecto, naranja y verde como opción, interfaz densa con el vídeo grande a la derecha, textos blancos y grandes que no tapen caras.

## Empezar en Claude Code
1. Abre `Clipper.exe` (icono del Escritorio) y déjalo abierto. Así escribe el archivo con el que el puente la encuentra.
2. Abre Claude Code **en esta carpeta** (`Documentos\GitHub\claqueta`). `.mcp.json` ya registra el puente: acepta el servidor `clipper` cuando pregunte. Se comprueba con `/mcp`.
3. Prueba: "Usa clipper: dime el estado y pon un título de 3 segundos".

No hace falta instalar `clipper.mcpb`: Clipper se conecta solo desde "Conectar IA".

Para desarrollar: `npm install`, `node herramientas/puente.mjs`, `npm start`. Hacen falta Node 22 y `ffmpeg`/`ffprobe` en el PATH; sirven los de `Documentos\GitHub\Clipper\resources\ff`. La versión de desarrollo y la empaquetada usan la misma carpeta de datos (`%APPDATA%\Clipper`): no abras las dos a la vez.

## Primero que hay que hacer
1. **Nombre.** Franky pidió ideas: Montora, Tomavera, Cortia y Klaket. Falta que elija y mirar si está libre. Mientras, sigue siendo Clipper.
2. Probar el chat con **claves reales** de Claude, OpenAI y Gemini. Las escribe Franky en la app, nunca en un chat ni en un archivo.
3. Probar **Blender** (aviso de permiso) e importar un FCPXML en **DaVinci**. La app los detecta a los dos.
4. Probar los subtítulos en español: hay que bajar el modelo de voz (490 MB).

## Interfaz y conexión (26 de diciembre)
- **Dos modos**, Fácil y Pro (`data-modo` en `<html>`, se recuerda). Se edita con el ratón: mover, recortar por los bordes, cortar (C), quitar (Supr; con Mayús cierra el hueco) y Ctrl + rueda para el zoom. Las cuentas están en `ui/gestos.js`.
- **Cualquier IA** en el chat: `nucleo/ias.js` traduce a tres formas de hablar. OpenAI va por Responses porque sus modelos nuevos no usan herramientas por Chat Completions. Al cambiar de IA empieza una conversación nueva; el proyecto sigue igual. Las claves van cifradas en `ia.json` (hereda `claude.json`).
- **Aplicaciones y CLIs**: `nucleo/conectar.js`. El puente se lanza con el propio `Clipper.exe` haciendo de Node (`ELECTRON_RUN_AS_NODE`), así nadie instala Node. Sustituye a "Instalar extensión".
- No ofrecer "entrar con tu cuenta de Claude" dentro de Clipper: Anthropic no lo permite. Con cuenta, se habla desde su aplicación o consola.

## Cómo está hecho
| Archivo | Qué hace |
| --- | --- |
| `main.js` | Proceso principal: herramientas (`const T`), ventana, protocolo `clipper://`, lienzo oculto |
| `nucleo/proyecto.js` | El proyecto es un JSON. `aplicar(ops)` valida y aplica en bloque, con deshacer |
| `nucleo/tiempo.js` | Qué se ve en cada instante. Lo usan la vista previa y la exportación |
| `nucleo/render.js` | Grafo de FFmpeg, fotogramas, mezcla de sonido y exportación por tramos |
| `nucleo/color.js` | Perfiles log, looks y LUT |
| `nucleo/medios.js` | Importar, copias ligeras, hojas de fotogramas, ritmo y silencios |
| `nucleo/voz.js`, `voz-obrero.cjs` | Transcripción local (Parakeet v3) y corte limpio |
| `nucleo/charla.js`, `ias.js` | Chat con cualquier IA; claves cifradas con `safeStorage` |
| `nucleo/conectar.js` | Alta de Clipper en aplicaciones y consolas de IA |
| `nucleo/programas.js` | Blender y FCPXML para DaVinci |
| `nucleo/servidor.js` | Puerta local en 127.0.0.1 con clave nueva en cada arranque |
| `nucleo/herramientas.js` | Definición de las 24 herramientas, para el puente y el chat |
| `ui/` | `app.js` ventana, `gestos.js` edición con el ratón, `gl.js` vista previa WebGL2, `graficos.js` textos y HTML |
| `puente/mcp.js` | Fuente del puente. `puente/clipper.mjs` es el compilado: no se edita |

**Regla clave:** lo que cambie la imagen se escribe dos veces, en `render.js` (FFmpeg) y en `gl.js`/`app.js` (vista previa), y se compara con `ver`. Los textos solo se escriben una vez, en `graficos.js`, y dependen únicamente del tiempo.

## Probado y sin probar
| Probado | Sin probar |
| --- | --- |
| En Windows: abrir, puente, títulos, vídeo real con transición, exportar, gestos, dos modos | Claves reales de Claude, OpenAI y Gemini |
| Chat con un modelo real de Ollama; alta en CLIs con carpetas de prueba | Pulsar "Conectar" en cada aplicación real |
| Editar, deshacer, color, exportar | |
| Vídeo de Mark Cuban hecho con la app empaquetada | API real de Claude |
| Transiciones iguales en vista previa y exportación | Importar el FCPXML en DaVinci |
| Subtítulos automáticos en inglés | Subtítulos y muletillas en español con voz real |
| Blender con su motor 5.3.1 (`bpy`) | Blender instalado, y su aviso de permiso |

Pruebas en Windows: `node prueba/gestos.mjs`, `node prueba/ia.mjs` y `node prueba/fotos.mjs` (abre una copia aparte y deja capturas en `prueba/sal`).

De Linux: `prueba/mcp.mjs`, `pantalla.mjs`, `completa.mjs` y `trans.mjs`, con `herramientas/probar.sh`. Son para Linux y llevan rutas de aquella máquina (`/home/claude/...`): hay que adaptarlas.

## Límites conocidos
- `mejorar` (limpiar la voz) solo se oye al exportar.
- A DaVinci no pasan color, encaje ni transiciones; los textos van como vídeo con transparencia.
- `limpiar` no quita repeticiones de una palabra ("y y") si van pegadas.
- Blender ejecuta código escrito por Claude: el permiso se pide una vez por sesión. No quitar ese aviso.
- Vídeo HDR PQ: hay que convertirlo antes.
- Los subtítulos automáticos bajan unos 490 MB la primera vez.

## Ideas pendientes
- Instalador de verdad y firma digital, para que Windows no avise.
- Plantillas de estilo reutilizables a partir de una referencia.
- Imágenes de archivo (B-roll) y generación de vídeo con IA. Higgsfield cobra créditos por cada generación.
- Voz en off para vídeos explicativos.
- Repartirla a otros: cada usuario pone su clave de API, o Franky paga el uso desde un servidor y cobra suscripción. Anthropic no permite que otras apps ofrezcan iniciar sesión con Claude.ai.
- Antes de distribuir: revisar la licencia GPL del FFmpeg incluido y si el nombre "Clipper" está libre.

## Dónde está todo
- Código: `Documentos\GitHub\claqueta`, publicado como `Vanila-Hub/claque-tta` (privado). La app se llamó Claqueta al principio; carpeta y repositorio conservan ese nombre.
- App lista: `Documentos\GitHub\Clipper`. El icono del Escritorio apunta ahí: no moverla.
- Material del vídeo: `Documentos\GitHub\Clipper-material-mark-cuban`. Guion del montaje: `ejemplos/mark-cuban/montar.mjs`. Escenas 3D: `ejemplos/mark-cuban/blender/`.
- Skill `montaje-vlog`: otra vía, sin la app, para los vlogs de Italia.

Para repetir el vídeo, con Clipper abierto (PowerShell):
```
npm install
$env:MATERIAL="..\Clipper-material-mark-cuban"; $env:IDIOMA="es"; $env:SALIDA="$HOME\Videos\mark-cuban.mp4"
node ejemplos/mark-cuban/montar.mjs
```
La imagen original sale de un TikTok y es pequeña. Para publicarlo hacen falta derechos sobre la entrevista.
