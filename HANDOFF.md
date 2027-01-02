# Clipper: traspaso

## EMPIEZA AQUÍ: cambio de PC (30 de diciembre de 2026)

**Cómo está**
- Todo el código está en `main` de `Vanila-Hub/claque-tta`, sin nada a medias.
- **0.16.0 publicada y probada en GitHub**: «Reto de dedos» y «Reto de pies».
- **0.17.0 publicada y probada en GitHub** (ejecución `52774232625`). Lleva las carpetas por día y plataforma y el botón «Conectar con YouTube».
- **0.17.1** (etiqueta `v0.17.1`, ejecución `52777127279`; al irse Franky del PC viejo seguía probándose): en el calendario, los estilos de «Con qué estilo» se arrastran a un vídeo y cambian solo ese (pulsarlos sigue cambiando los de todo el canal). Solo en vídeos por hacer o a medias; los ya hechos no lo admiten. Los temas se siguen arrastrando igual.

**0.18.0 (30-12-2026, etiqueta `v0.18.0`)**: **Codex dentro del chat** (cuenta de ChatGPT, `codex exec --json`, en `nucleo/consolas.js`) y el chat con clave de OpenAI dice por qué falla en vez de «ha fallado». Codex probado suelto con el de la extensión de VS Code (0.180): responde, usa herramientas y sigue la conversación, contra un Clipper de mentira. El 0.130 de npm falla con «model is not supported» y Clipper toma ese antes que el de la extensión. En este PC el Electron de desarrollo se cierra al arrancar (hasta `--version`): se prueba con una copia del motor instalado (`%LOCALAPPDATA%\Programs\Clipper` sin `app.asar`, `Clipper.exe` renombrado a `electron.exe`, más el `default_app.asar` de `node_modules`) y `ELECTRON_OVERRIDE_DIST_PATH` apuntando a ella. Así `prueba/consolas.mjs` pasa entero. `prueba/idiomas.mjs` se para en la hoja de revisar (menos de 5 avisos), sin mirar si es cosa de este PC. También **instalar consolas desde Clipper** (Ajustes > IA y «Añadir otra IA o consola» en el chat; `INSTALABLES` en `nucleo/conectar.js`, con winget o npm en una ventana a la vista): los guiones probados con instaladores de mentira; la pantalla vista y la ventana de instalación abierta (con winget de mentira), pero no se ha instalado nada de verdad. Arreglado de paso: el selector del chat daba las consolas sin conectar como sin instalar y no dejaba usarlas.

**Lo primero**
1. Mira si salió la 0.17.1: `bash herramientas/mira-run.sh 52777127279`, y dale a Franky el enlace de [la última versión](https://github.com/Vanila-Hub/claque-tta/releases/latest). Si falló, lee el motivo en la ejecución. Después pregúntale qué tal.
2. **YouTube de verdad**: solo está probado con un Google de mentira. Franky tiene que registrar Clipper en Google (guía dentro de la app y en `docs/youtube.md`) y elegir él el archivo en Clipper; ese archivo no va ni al chat ni al repositorio. Se le recomendó que el primer vídeo sea Privado.
3. **Retos con una canción de verdad**: el ritmo solo está medido con canciones hechas por Clipper. Falta su opinión.

**Acceso de YouTube**: Franky decidió el 30-12-2026 que, por ahora, cada persona pone en la app sus propias credenciales de Google con la guía de «Conectar con YouTube». Dejarlo así hasta que diga otra cosa. Más adelante, para que el botón vaya directo sin archivo (el código ya lo admite): Franky crea en GitHub los secretos `CLIPPER_GOOGLE_ID` y `CLIPPER_GOOGLE_CLAVE` (los escribe él, nunca en el chat) y se publica una versión nueva. Desde esa, el botón abre Google directamente y nadie ve la guía ni el archivo. Para abrirlo a cualquiera hay que pulsar «Publicar aplicación» en Google; sin verificar, sale un aviso y admite 100 personas en total.

**Preparar el PC nuevo**
1. Git y Node (aquí se usaba el 26). `git clone https://github.com/Vanila-Hub/claque-tta.git claqueta` dentro de `Documentos\GitHub` y `npm ci`.
2. FFmpeg: las pruebas lo buscan en `../Clipper/resources/ff` (`ffmpeg.exe` y `ffprobe.exe`). Instala Clipper y copia ahí `%LOCALAPPDATA%\Programs\Clipper\resources\ff`.
3. `node herramientas/puente.mjs` y `npm start`. No abras a la vez la versión instalada y la de desarrollo: comparten `%APPDATA%\Clipper`.
4. Prueba corta: `node prueba/reto.mjs`, `node prueba/carpetas.mjs`, `bash prueba/tanda.sh idiomas publicar calendario`. No pases `prueba/desinstalar.ps1` ni `prueba/salto.mjs` en un PC de uso: instalan y borran de verdad; son para GitHub.

**Lo que NO viaja con el repositorio** (sigue en el PC viejo)
- `%APPDATA%\Clipper`: calendario (`publicar.json`), conversaciones, ajustes y modelos de voz (3 GB, se vuelven a bajar). Las claves y la cuenta de YouTube van cifradas para ese Windows: en el nuevo se escriben otra vez.
- `Vídeos\Clipper`: proyectos y vídeos (unos 360 MB). Se copian a mano si Franky los quiere. Los proyectos guardan rutas completas: si cambia el usuario de Windows, puede no encontrar el material.
- `prueba/sal`: restos de pruebas. No hace falta.
- `~/.claude/skills` y `~/.claude/tools` (earshot, real-sfx, real-sound): eran para medir sonido desde Claude Code. Clipper lleva lo suyo dentro.

**Publicar una versión**: cambia el número en `package.json` y `package-lock.json`, escribe las novedades en `docs/version.md`, haz el commit y sube la etiqueta `vX.Y.Z`. GitHub crea el `.exe`, lo instala, actualiza, desinstala y publica (unos 25 minutos).

**Lo que ha pedido Franky en esta tanda**
- Lo aprendido se queda **dentro de Clipper** (guías de `skills/`, manual, herramientas), porque lo usan otras IAs.
- En los retos se elige siempre una canción, y sin avisos de derechos.
- YouTube sin límite a Shorts. Instagram y TikTok tendrán el mismo botón, más adelante.
- «Píxel por dentro» va sin narrador.
- La opción «Completa» está desactivada hasta que decida su pantalla.

**Pendiente, sin prisa**
- La actualización automática falló una vez de cuatro en GitHub; en las siguientes fue bien.
- «En este pueblo» tarda de 20 a 60 s en salir la primera vez con datos nuevos. No se le ha contado a Franky.
- Ajustes: fallan `#tab-addskill` y «Añadir desde una carpeta».
- «Por dentro»: botones de ambiente y miniaturas propias. Vestuario en Píxel. Nariz rosa en las máscaras de Ilustrado. Seis subtítulos demasiado rápidos en los cuentos.
- Gemini CLI avisa de que `tools.exclude` desaparecerá en su versión 1.0.

El resto de este documento es la historia por versiones: léelo por el apartado que toque. Para el aspecto, `DESIGN.md`.

## Qué quiere Franky
Un editor de vídeo para gente que no sabe editar. Pones vídeos de referencia y tu material, hablas con Claude, acordáis el guion y él monta. Tiene que ser **abrir y usar**: sin buscar repos ni instalar piezas. Para canales, vídeos explicativos y redes, muy basado en CapCut, y combinado con Blender y DaVinci.

Gustos confirmados: negros `#1e2227` y `#23272e`, morado `#e342f5` por defecto, naranja y verde como opción, interfaz densa con el vídeo grande a la derecha, textos blancos y grandes que no tapen caras.

## Empezar en Claude Code
1. Abre `Clipper.exe` (icono del Escritorio) y déjalo abierto. Así escribe el archivo con el que el puente la encuentra.
2. Abre Claude Code **en esta carpeta** (`Documentos\GitHub\claqueta`). `.mcp.json` ya registra el puente: acepta el servidor `clipper` cuando pregunte. Se comprueba con `/mcp`.
3. Prueba: "Usa clipper: dime el estado y pon un título de 3 segundos".

No hace falta instalar `clipper.mcpb`: Clipper se conecta solo desde "Conectar IA".

Para desarrollar: `npm install`, `node herramientas/puente.mjs`, `npm start`. Hacen falta Node 22 y `ffmpeg`/`ffprobe` en el PATH; sirven los de `Documentos\GitHub\Clipper\resources\ff`. La versión de desarrollo y la empaquetada usan la misma carpeta de datos (`%APPDATA%\Clipper`): no abras las dos a la vez.

## Cargador de vídeos en base y en el inicio (0.12.12)
Franky: «por qué tarda tanto en hacerse los vídeos… metería un loader para que la persona sepa cómo van sin entrar a Pro; saldrá 1-8 y en landing se vería». Hecho:
- Pantalla «Mis vídeos»: el aviso `#pubya` lleva barra de carga. Mientras la IA trabaja es indeterminada («Haciendo el vídeo n de n: tema» + el paso del chat, p. ej. «Grabando la voz: 2 de 5»); cuando Clipper graba el vídeo final o sube, la barra avanza con el porcentaje real (`grabando`/`progreso`, que ya llegaban por el evento `publicar`).
- Panel `#progreso` del inicio: estaba **roto** — `pubEntrarAuto` llamaba a `haz('publicar', { nombre… })` y el IPC `publicar` espera `(accion, args)`: todas las llamadas fallaban en silencio y el intervalo no pintaba nada. Ahora usa `C.publicar('tema'/'ajustes'/'ver')`, se repinta cada 5 s mientras haya algo en marcha, muestra «Haciendo el vídeo i de n» con la cola entera, y trae los botones «Hacer los vídeos» (`pub.empezar()`: abre la semana y los hace uno a uno), «Ver el vídeo actual» y «Parar todo».
- Prueba: `prueba/calendario.mjs` (pantalla Publicar) y `node prueba/todas.mjs`.

## Auto-update from the settings window (0.12.12)
Al pulsar «Buscar ahora» en Ajustes > Versión, la ventana se queda abierta y muestra el resultado de la comprobación (versión nueva disponible o ya está actualizada). Anteriormente, al hacer esto la ventana se cerraba y hacía falta volverla a abrir para aplicar la actualización. Ahora el proceso es más fluido: se comprueba la versión, se informa al usuario y el botón «Actualizar» permanece activo para cuando se reinicie Clipper.
El enlace `puente.json` (puerto y clave del servidor local) solo se escribía al arrancar. Si quedaba obsoleto (apuntaba a un proceso muerto), el puente intentaba relanzar Clipper, la instancia existente rechazaba a la segunda y solo enfocab la ventana: el archivo nunca se actualizaba y el bucle terminaba en «Clipper no se abre. Pide al usuario que la abra». Ahora `servidor.js`expone `renovar()` y el evento `second-instance` de `main.js` reescribe el enlace con los datos vivos: el relanzado del puente encuentra la app que ya estaba abierta. Prueba rápida: `servir()` + `renovar()` conservan puerto y clave y reviven un archivo muerto. **Arreglo inmediato para quien ya lo sufre: cerrar Clipper y volver a abrirla.**

## Fallos de las versiones 0.12.x con el guion y la voz (arreglados en la 0.12.11)
Franky vio a la IA decir «el guion guardado no guarda el campo de voz», «el campo de voz no está entrando» y «la llamada larga no llega». Causas y arreglos:
- `medir()` (nucleo/guionista.js) reventaba si una escena venía sin `voz`/`plano`/`texto` (guiones viejos o editados a mano): la herramienta `guion` fallaba entera y la IA concluía que no guardaba la voz. Ahora normaliza los campos y nada revienta.
- La respuesta de `guion` ahora dice `guardadas`, `con_voz` y, si hay escenas sin voz, `sin_voz` con su motivo: la IA comprueba qué quedó guardado sin adivinar.
- El ESPERA de `crear_video` cuando el guion tiene voz pero no cuadra el número de escenas ahora lo dice con el número de por medio (antes pedía «voz» en cada escena y la IA reintentaba a mano).
- «La llamada larga no llega»: `crear_video` y `esquema` esperaban a la música de fondo después de grabar la voz (40 s + música) y se pasaban del tope de 60 s de los MCP. La música entra con un tope de 25 s y, si tarda, termina detrás y lo dice.
- Las IAs repetían una llamada que se había cortado y duplicaban escenas o voces: `crear_video`, `esquema` y `voz` guardan 3 minutos de resultados por datos idénticos y, si llega la misma llamada otra vez, devuelven el anterior sin aplicar nada (`nota_reintento`).
- `voz` sustituye la voz y los subtítulos que ocupaban el trozo (cambio de narrador sin desmontar) y conserva el ritmo si las frases son las de antes.

## Pendiente desde el 26 de diciembre (lo urgente está arriba del todo)
1. **Nombre.** Montora no vale: ya hay dos editores de vídeo llamados así (App Store y GitHub). Franky quiere uno que suene a IA, edición y generación de vídeo. Sin "Claude", que es marca de Anthropic. Sin uso conocido el 26 de diciembre (dominios `.com`, `.app` y `.ai`, App Store, GitHub y npm; falta el registro de marcas): Promptaje, Claquetia, Videomente, Clipmente y Montaprompt. MotionIA (propuesta de ChatGPT): `.com` ocupado y muy parecido a Mootion, que hace vídeo con IA. Mientras, sigue siendo Clipper.
2. Probar el chat con **claves reales** de Claude, OpenAI y Gemini. Las escribe Franky en la app, nunca en un chat ni en un archivo.
3. Probar **Blender** (aviso de permiso) e importar un FCPXML en **DaVinci**. La app los detecta a los dos.
4. Probar la voz con una grabación real de Franky: con voz sintética en español acierta todas las palabras.

## Versión 0.9.0 (27 de diciembre, publicada)
- **Selector de IA y modelo** en la caja del chat (`#quien`, `#iap`; `cambiaIA` en `ui/app.js`). `Charla.usar` acepta `{ ia, modelo }`. Al cambiar, `relevo` pasa a la nueva lo hablado que se ha perdido (8.000 letras, dentro de `<clipper>`) y `hilos` guarda la conversación de cada una para retomarla. Pruebas: `prueba/ia.mjs` y `prueba/consolas.mjs`.
- **Publicar** (`ui/publicar.js`, `nucleo/publicar.js`, `nucleo/youtube.js`, `PUBLICAR` en `main.js`). Un vídeo al día; `rueda` reparte los temas por prioridad. «Hacer» abre un proyecto por día y se lo encarga a la IA del chat; al acabar queda «Para revisar». Al aprobar se exporta y se sube en privado con fecha, así YouTube lo publica con el PC apagado. **Ninguna IA puede aprobar ni publicar**: la herramienta `publicacion` solo guarda título, descripción y etiquetas. No cambiarlo.
- **Carpetas del calendario** (`nucleo/carpetas.js`, `enCarpetas` en `main.js`): `publicar/<día>/<YouTube|TikTok|Instagram>/<título>.mp4` y su `.txt` para pegar. Las copias son el mismo archivo (enlace duro), no ocupan más. Al cambiar título, día o plataformas se recolocan; solo se borra lo que hizo Clipper (`copias`), nunca un archivo ajeno. Los vídeos de antes se quedan donde estaban. Pruebas: `prueba/carpetas.mjs` y `prueba/calendario.mjs`.
- **Conectar con YouTube**: el botón abre una guía de cinco pasos (`#dg`) si Clipper aún no está registrado en Google; si lo está, va directo a la cuenta. Franky no quiere límite a Shorts: se sube cualquier vídeo. Un vídeo sin YouTube entre sus plataformas no se sube, aunque la cuenta esté conectada. Según Google (30-12-2026) no hace falta revisión para subir en público, con 100 subidas al día por registro. TikTok e Instagram irán igual, después.
- El acceso de Google no va en el repositorio: `docs/youtube.md` explica cómo crearlo. **Falta probarlo con YouTube de verdad**; hasta ahora solo con un Google de mentira (`prueba/publicar.mjs` y `prueba/calendario.mjs`).
- **TikTok e Instagram** (`nucleo/redes.js`, 02-01-2027): cada persona crea su propia app y escribe las claves en Clipper, así no hay clave en el código ni servidor. **Solo probados con servidores de mentira** (`prueba/redes.mjs`, `prueba/calendario.mjs`). TikTok manda un borrador a la bandeja (no está confirmado que el permiso `video.upload` funcione en Sandbox: probarlo). Instagram publica el Reel a su hora con Clipper abierto; lo no público no va a Instagram. Con más de 12 h de retraso no se manda. Publicar directo en TikTok exigiría su auditoría, que no acepta herramientas solo para cuentas propias. Guías: `docs/tiktok.md` y `docs/instagram.md`.
- **La IA no exporta por su cuenta** (`nucleo/entrega.js`). Nemotron exportaba sin montar nada. Ahora `exportar` se le niega si la línea de tiempo está vacía o solo tiene textos quietos, o si la persona no lo ha pedido en su mensaje; el botón Exportar no cambia. Si se despide después de un freno y sigue sin haber vídeo, `repaso()` le pide una vez que lo monte. Prueba: `node prueba/entrega.mjs`.
- **Clic derecho** en cualquier caja de texto: menú del sistema (`context-menu` en `main.js`).

- **Motor 3D propio, sin Blender** (`mundo/`, compilado con `node herramientas/mundo.mjs` a `ui/mundo.js`, que va en git). Las palabras que entiende están en `nucleo/mundo.js` (sitios, acciones, cosas, sucesos, 31 `DIBUJO`). Una escena es un clip `html` con un campo `mundo`: cortar, mover y exportar no saben nada de él. `ui/graficos.js` lo pinta en un `canvas` que solo depende de `t`. La IA describe, nunca escribe código.
- **`crear_video` sale en 3D por defecto**: tipo `plano` (alguien hace algo en un sitio) y las tarjetas de antes encima de un sitio (`anima`). `vivo:false` o un `estilo` antiguo vuelven a lo plano. El reparto se hereda de los clips (`repartoDe`).
- **Ventana de estilos** (`ui/estilos.js`, `#de`). Guarda `p.dibujo`; `crear_video` lo respeta. Miniaturas en `ui/estilos/`: si cambias un estilo, `npx electron herramientas/estilos.mjs <id>`.
- **Ideas** (`nucleo/ideas.js`, herramienta `ideas`, botón «Sorpréndeme»): la IA no pregunta de qué va el vídeo.
- **Skills**: propia `videos-vivos`, `guion-que-engancha` ampliada para que se comparta; dentro, Genjutsu y Design DNA (MIT). Lemo-Opuscar solo se baja a petición: sus guías son CC BY-NC y no se pueden incluir (`piezas` en `skills/lista.json`).
- **Se actualiza solo** (`nucleo/actualizar.js`): mira `releases/latest` al abrir y cada 4 horas, baja el instalador, comprueba el sha256 que da GitHub y lo lanza al pulsar «Actualizar» o al cerrar. El `.exe` tiene que llamarse `Clipper-Instalar-X.Y.Z.exe`. La 0.8.0 no lo tiene: a la 0.9.0 se pasa a mano. **Falta verlo con una versión publicada de verdad.**
- La API de GitHub da 60 consultas por hora y conexión. Si se agotan, la versión se saca de la página de descargas y de `SHA256.txt` (`#ultima`): cada versión tiene que llevar ese archivo.
- **Carpeta de exportación** (`SALIDAS` en `main.js`, `exportar.json` en los datos de la app). Por defecto `Videos/Clipper`; si la elegida desaparece, vuelve a esa y lo dice. `abrir` y `ver` solo aceptan archivos que ha hecho Clipper en esta sesión. Prueba: `salidas`.
- Pruebas nuevas: `vivo`, `estilos`, `actualizar`; `pelicula.mjs` monta y exporta lo que diga un JSON.

## Versiones 0.3 y 0.4 (26 de diciembre)
- **Siempre se entrega un `.exe`** (`npm run instalador`) que funcione en un ordenador recién puesto, con todo dentro. Se instala por usuario en `%LOCALAPPDATA%\Programs\Clipper`. No lleva firma. Lo único que se baja después son los modelos de voz: el de entender (490 MB) y las voces (129 MB la rápida, 963 MB la de estudio).
- **Publicar una versión:** subir una etiqueta `v0.0.0`. `.github/workflows/version.yml` crea el instalador en un Windows limpio, lo instala, pasa `prueba/instalado.mjs` y publica el `.exe` con las notas de `docs/version.md`. Capturas de la página: `node herramientas/capturas.mjs` (solo escenas propias, nunca la entrevista).
- **En el PC de Franky no se puede crear ni instalar (26 de diciembre).** El PC de Franky tiene activo el Control inteligente de aplicaciones, que bloquea los `.exe` sin firma nuevos: el instalador provisional de electron-builder (`spawn UNKNOWN`) y el propio `Clipper.exe` 0.4. La 0.3 sí se llegó a crear. El 27 de diciembre volvió a pasar con la 0.8.0 (visto en el registro de Windows, sucesos 3077 y 3118): el instalador se crea en GitHub, con el flujo «Versión», que además lo instala y lo prueba. No esquivarlo (ni cambiando solo `app.asar` en la carpeta instalada). La solución es firmar la app. En otros PC con ese control también se bloqueará, sin botón para seguir. Sigue instalada la 0.2; copia de datos e icono en `Documentos\GitHub\Clipper-copia-0.4`.
- **Ideas tomadas de Tesseract (Mirage)**, programadas desde cero. Su licencia prohíbe usarlo para hacer un producto que compita: no instalarlo ni copiar sus archivos.
  - `velocidad` con claves (`avance` e `inverso` en `tiempo.js`); ese clip va sin sonido. `rampa()` conserva duración y material.
  - Curvas en las claves (tercer valor): están escritas dos veces, `CURVAS` en `tiempo.js` y `CURVA` en `render.js`.
  - `fusion` y capa de ajuste (`ajuste: true`, sin medio, en una pista de vídeo).
  - Herramienta `ritmo`: tu material con los cortes de una referencia. `exportar` con `formatos`: varias versiones, recortando por el centro.
- **Pro**: curvas con botones, colores del plano y medidor de volumen, a partir de una captura que gustó a Franky.
- **Propuesta "MotionIA"** (texto de ChatGPT que pasó Franky, son sugerencias). Creator es nuestro Fácil y Advanced nuestro Pro, sobre el mismo proyecto. Tomado de ahí: elegir duración, estilo, subtítulos y música antes de empezar (`PLAN` en `ui/app.js`), y la pregunta al pasar un montaje a Pro (completo, o solo el vídeo final con `aplanar`), siempre con copia en `Videos\Clipper\versiones`. Falta de lo propuesto: ruedas de color, scopes, máscaras, seguimiento y generar vídeo dentro de la app.
- **La IA en Pro** recibe el clip elegido y el segundo de la línea (`conClip`). Se ve encima del mensaje y se puede quitar.
- **Revisar y arreglar** (`nucleo/revisar.js`, pestaña "Revisar" y herramienta `revisar`): 18 comprobaciones de imagen, sonido y textos. Aquí solo se decide; `MED` en `main.js` mide y recuerda lo ya medido. Cada arreglo son operaciones de `editar`, en un solo paso de deshacer. Lo que se deja así va en `p.vistos`. No mira ortografía, sincronía de subtítulos ni si cumple el encargo. Prueba: `node prueba/revisar.mjs imagen` y `... sonido`, a la vez.
- **Rumbo de Pro (Franky, 26 de diciembre):** un editor profesional completo, con la IA en todo el flujo, no solo un generador de vídeo. Reproducir lo que hacen los editores, sin copiar su interfaz ni su código. Orden acordado de la propuesta: revisar (hecho), editar desde el texto, guardar estilos, buscar escenas. La firma queda aparcada: no sacarla otra vez hasta que Franky lo pida.
- **HeroUI v3** (`@heroui/react`, React y Tailwind v4) solo se usa al compilar. `componentes/` sale en `ui/componentes.js` y `ui/componentes.css`, que se guardan en git. Tras tocar `componentes/`: `npm run componentes`. Sin preflight, para no cambiar el resto de la ventana. Prueba: `node prueba/deslizadores.mjs`.
- **Chat en markdown** con Streamdown, de Vercel (`componentes/mensaje.jsx`). Se usa `streamdown/core`: el HTML se ve como texto, las imágenes de internet no se cargan y los enlaces preguntan antes de abrir el navegador. Baja solo mientras escribe y se suelta si la persona sube. Prueba: `node prueba/chat.mjs`.
- **Español e inglés** (`nucleo/idioma.js`, `nucleo/ingles.js`). El español va escrito en el código; `tx` traduce lo que escribe la ventana y `tr` lo que llega hecho del motor, que habla siempre en español. Todo texto nuevo lleva `tx` y su línea en `ingles.js`: `node prueba/idiomas.mjs` avisa si falta. La primera vez usa el idioma del ordenador; se cambia arriba a la derecha y se guarda en `idioma.json`. El instalador sigue solo en español.
- **Material** agrupa vídeos, fotos y audio. A partir de 5 archivos salen el buscador y el filtro (por tipo o sin usar). Los botones de añadir y las referencias no se mueven; solo se desplaza la lista. Se pintan 300 por tipo como mucho y las ondas se calculan al asomar. `node prueba/material.mjs`.
- **Pantalla de inicio** (`#inicio`, `INICIO` en `main.js`): seguir el último, abrir o crear con nombre y forma. Los recientes van en `recientes.json`, más lo que haya en `Videos\Clipper`. `asegurar()` guarda el proyecto actual antes de cambiar, también cuando cambia la IA. Si una IA de fuera toca el proyecto, el inicio se cierra solo. Prueba: `node prueba/inicio.mjs`; las demás entran con `prueba.sal()`.
- **En horizontal**, `encajar()` da a la línea de tiempo el alto que le sobra al vídeo.
- **Charla**: avatar una vez por turno y un icono por paso (`PASOS`). Las filas se reutilizan.
- **IAs comprobadas de verdad**: `node prueba/servicios.mjs` (llega a cada servicio y una clave falsa se rechaza) y `node prueba/ollama.mjs` (edición real; el modelo de 4B acierta una de cada dos). Faltan claves reales.
- **Guion y notas** comparten pestaña (`#guion`).
- **Fácil por etapas (0.8.0).** `etapa()` en `ui/app.js` pone `data-etapa` y el CSS del final de `estilo.css` esconde lo que aún no hace falta. El idioma está en Ajustes; duración, estilo, subtítulos y música, tras "Opciones". Prueba: `prueba/sencillo.mjs`. En modo prueba, `main.js` pinta un punto que parpadea: con la pantalla quieta las capturas no acaban nunca.
- **Crear desde cero con cualquier IA (0.8.0).** Nemotron solo ponía textos sobre negro y fallaba con Blender. Ahora:
  - `nucleo/manual.js` (`MANUAL`): la guía larga con recetas y ejemplos que se copian. Va en `SISTEMA` para todas las IAs del chat; las de fuera la leen con la herramienta `guia`.
  - `crear_video` → `nucleo/escenas.js`: diez tipos de escena ya diseñados. `escena3d` → `nucleo/escena3d.py`: 3D sin código, se coloca solo al terminar. Con tarjeta gráfica usa Cycles (1 a 2 s por fotograma a 576 px y 16 muestras; la calidad la elige la persona con el deslizador «3D: Normal» del chat (`CALIDADES` en `main.js`, se guarda en `calidad3d.json`, prueba `prueba/calidad.mjs`). Vida en `nucleo/escena3d.py`: `astronauta` + `vive` (acciones, huellas), `polvo`, `chorro`, `flota`, `motor:[t0,t1]`. La skill `guion-que-engancha` lleva el esqueleto gancho, enganche, bloques, nuevos ganchos y llamada; `nucleo/guionista.js` lo resume. `nucleo/escenas.js`: tipo y estilo `impacto` (palabra enorme con marco, objeto macizo que gira, cifra gigante). Van en cola, de una en una (`colaBlender`): seis a la vez no acababan ninguna); sin ella, EEVEE. `probar:[segundos]` devuelve imágenes sin crear vídeo. No pide permiso porque la IA solo manda datos: **no meter ahí nada que ejecute texto suyo**.
  - Naves fieles: `starship`, `starship-completa`, `starship-lunar`, `starship-deposito`, `orion`. A la Luna va la lunar; el combustible lo suben Starship normales a un depósito en órbita baja; los astronautas van en Orion.
  - Detalle de cerca (referencia: dos vídeos de @viralis.ai): en `escena3d`, `pegatina` (HTML que la app dibuja a imagen con el lienzo y Blender pega: rótulos, circuitos, pantallas), `repetir`, `rayosx`, `enciende`, `luz`, `caja` con `medida` y `esquina`, `modelo` (archivo 3D de la persona), escenario `taller` y cámara con `ruta`. No hay repositorio público de Viralis; al final de sus vídeos enseñan que es Claude Code escribiendo TypeScript y GLSL (web 3D, sin Blender), con cada objeto dividido en listas de piezas. De ahí el paso «despiece» de la skill.
  - Skills propias en `skills/clipper`: `video-explicativo` (comienzos, planos, ritmo, repaso) y `3d-realista` (capas y ejemplos). `crear.mjs 3d` comprueba que todos sus ejemplos valen.
  - De dónde sale el método: la web pública de Viralis (cinco comienzos, guion aprobado antes de dibujar, cada escena para su frase), el reel de las diez capas de @ExpertDev1 y las medidas de `rkstory1/realcast` y `joshpocock/blender-director` (los dos MIT). También se leyeron dos sin licencia libre: solo ideas, nada copiado.
  - `investigacion` guarda `como_funciona` (pasos, quién y cómo se ve) antes de los enfoques, y `crear_video` no deja poner cifras sin investigar salvo `datos_del_usuario`.
  - `buscar_material`: nombres de archivos de las carpetas de siempre. `contexto()` en `main.js` cuenta el estado de la app en cada mensaje (va en `<clipper>`, no se ve en el chat).
  - Pruebas: `prueba/crear.mjs` y `prueba/crear.mjs 3d` (gratis); `prueba/crear-real.mjs ia modelo` (gasta cuenta).
- **Investigar un tema (0.8.0).** Botón en Guion y notas: la IA busca (Claude Code u OpenCode; las demás no pueden aún y la app lo dice), guarda datos con su enlace y 3 enfoques en `p.investigacion`, la persona elige y sale el guion con `fuentes` (ids `d1`, `d2`…) en cada escena. Pulsar el botón vale como permiso para buscar y leer páginas durante esa respuesta (`charla.enviar(…, web)`); si se pide escribiendo, el aviso trae "Permitir todas en esta respuesta".
  - El método está en `nucleo/guionista.js` y llega a cualquier IA por la herramienta `investigacion`, que devuelve solo las instrucciones del paso que toca: `INVESTIGAR`, `ESCRIBIR` y, tras el primer borrador, `REPASAR`, que llega con `compara`: cada frase junto a lo que dice su fuente. `medir()` cuenta duración hablada, escenas de más, muletillas y cifras sin fuente; `guion` lo devuelve en `medida`.
  - Deshacer no toca el guion ni la investigación.
  - La idea sale de OpenMontage, que es AGPL: **no copiar sus textos ni su código**. Aquí está escrito de cero.
  - Lo aprendido comparando: pedir más cosas empeora los guiones; mejor 6 a 8 escenas por minuto, un arranque vivido, un solo giro (el "dato estrella") y un repaso que quita.
  - Pruebas: `prueba/guiones.mjs` (gratis) y `prueba/guiones-real.mjs "tema"` (gasta cuenta).
- **Editar desde el texto** (pestaña Texto, en los dos modos; herramienta `texto` para la IA). Lo que se oye se guarda en `textos/` dentro de los datos de la app, para no escucharlo dos veces. El corte es la operación `recortar`: parte vídeo y voz, y acorta sin partir música, fotos y textos. Probado con voz sintética y el texto dado (`node prueba/texto.mjs`). `node prueba/texto.mjs real` usa el modelo de verdad (lo baja la primera vez): texto exacto y pausas a menos de 0,02 s. El modelo adelanta las palabras tras un silencio; `ajustar()` en `voz.js` las pega al sonido.
- **Interfaz en tarjetas (bento)**, regla 20 de `DESIGN.md`, al final de `ui/estilo.css`. `encajar()` cuenta con los huecos.
- **Más IAs** en `conectar.js`, y la guía `habilidad/SKILL.md` se copia a su carpeta de skills. En el PC de Franky (26-12-2026), con `node prueba/conectadas.mjs` (cambia la configuración real): Claude Code y OpenCode editan de verdad; Claude de escritorio y Codex quedan dadas de alta y su puente responde, falta pedirles una edición. Ollama con `qwen3.5:4b-16k` también edita (217 s). OpenCode va bien con Nemotron (26 s), no con su modelo por defecto en este PC (Ollama de 36 GB). Antigravity y Kiro se detectan también si solo está su ventana (después de la 0.6.0). Las demás, solo con carpetas falsas. Claude guarda ahora sus datos en `%LOCALAPPDATA%\Claude-Data`; Codex puede venir dentro de la extensión de VS Code.
- **Pedido de verdad a las otras tres (26-12-2026)**: Antigravity puso el título (pide permiso en su ventana la primera vez). VS Code arranca el puente, pero la suscripción de Copilot de Franky ha terminado; Warp responde que no le queda uso de IA. Ninguno de los dos llegó a editar, así que siguen sin probar.
- **Piel y heridas** (29-12-2026): el dibujo de la bala es ahora la pieza `tejido` de la herramienta `esquema` (`nucleo/esquema/tejido.js` y `hebras.js`). Cada escena lleva `fase` (sana, entra, sangra, saca, tapa, coagula, defiende, repara, cierra, curada) y `con` dice lo que entra (bala, clavo, aguja, cuchillo, astilla). El estilo se llama **Píxel por dentro** y sale el primero en las galerías (`GALERIA` en `mundo.js`). La sangre tarda unos 12 s en calcularse, una vez por proceso.
- **«Píxel por dentro» va SIEMPRE sin narrador** (Franky, 30-12-2026). `mudo` en `DENTRO` (`main.js`): `esquema` rechaza `voz`, la herramienta `voz` se niega en ese estilo y no se exige `guion`. Lo cuentan un `rotulo` por escena (44 letras, dos líneas, se escribe solo), las `notas`, la música (-9 dB) y los sonidos; el examen pide rótulos. No volver a ponerle voz. `por_dentro` (3D) sí la lleva.
- **Desinstalar** (Franky, 30-12-2026): `herramientas/desinstalar.nsh` pregunta si se borran los datos (`%APPDATA%\Clipper`). «Sí» deja solo la marca `de-cero`, para que la lista no enseñe los proyectos antiguos de `Vídeos\Clipper` (no se borran). Al actualizar o con `/S` no pregunta. Prueba, solo en GitHub: `prueba/desinstalar.ps1`.
- **Actualizar falló una vez de cuatro** (30-12-2026, en GitHub, de la 0.14.0 a la 0.15.0): la versión vieja no se quitó en tres minutos. Causa sin saber; `prueba/salto.mjs` ya apunta qué procesos y ventanas había. Si se repite, empezar por ese aviso.
- **«En este pueblo» tarda en salir la primera vez** (20 s o más con datos nuevos; después, medio segundo). Sin arreglar.
- **Gemini CLI real**: `prueba/gemini.mjs` abre una sesión dentro de Clipper con el programa de verdad y un Google de mentira (sin cuenta ni clave). Corre en GitHub al subir a la rama `instalador`, con el Clipper instalado en un Windows limpio. Falta la respuesta del Gemini de Google: necesita la cuenta de la persona.
- **Proyecto = sesión** (Franky, 29-12-2026). La lista de la izquierda son los proyectos, con un + que lleva a crear otro; cada uno guarda su chat y la IA se cambia desde la caja. `nucleo/sesiones.js` sigue sabiendo llevar varias por proyecto, pero la ventana solo usa la activa (no hay forma de abrir otras ni las conversaciones «de antes»). Con la IA trabajando no se puede cambiar de proyecto. Prueba: `prueba/consolas.mjs`.
- **Cambiar el estilo de un vídeo ya montado**: `editar` devuelve `estilo.sin_cambiar` con las partes que no cambian solas (tarjetas, esquemas, Blender) y la llamada para rehacerlas (`cambioEstilo` en `main.js`); la ventana avisa y deja la petición escrita. Prueba: `prueba/cambio-estilo.mjs`. Las 39 herramientas, una a una: `prueba/todas.mjs`.
- **Estilos**: Franky los revisó uno a uno y se quedan 20. Los retirados (`RETIRADOS` en `nucleo/mundo.js`) ya no salen en las galerías ni se le ofrecen a la IA, pero se siguen dibujando para que los vídeos viejos se vean igual.
- **Interfaz**: Franky la está revisando punto por punto. Hecho el punto 1: se empieza en la página de proyectos, sin pestañas; «Elige tu IA» con Claude Code, OpenCode, Antigravity y OpenRouter; lápiz y papelera en cada proyecto; el calendario no se ofrece (solo se abre si «Hacerlos solos» está activado; el código sigue). Punto 2: un proyecto vacío tiene dos pestañas, «Automatizar vídeos» (el calendario metido dentro) y «Crear un vídeo» (ideas y chat); la caja para hablar con la IA solo en «Crear». Al escribir o meter material desaparecen. «Sencilla/Completa» aparece cuando ya hay línea de tiempo. Prueba: `prueba/proyectos.mjs`.
- **Gemini CLI** se llama `gemini-cli` por dentro (`gemini` es la conexión con clave; antes chocaban). Trabaja en `consolas/gemini` (carpeta de datos), con sus ajustes en `.gemini/settings.json`. Dos cosas que Gemini rechaza a propósito y no hay que esquivar: los ajustes por `GEMINI_CLI_SYSTEM_SETTINGS_PATH` y la variable `ELECTRON_RUN_AS_NODE` (el puente va con Node). `tools.exclude` desaparecerá en su versión 1.0.
- **Consolas dentro del chat** (`nucleo/consolas.js`, idea sacada de Bridge, el otro proyecto de Franky, pero sin depender de él). Claude Code va con `claude -p` y sus permisos llegan por `puente/permiso.mjs`; OpenCode va con `opencode acp`; Antigravity con `agy --print`. Usan la sesión que ya tiene cada una: Clipper no ve ni guarda contraseñas. No tienen terminal ni pueden cambiar archivos; leer fuera o salir a internet pregunta en el chat. Trabajan en la carpeta donde está instalado Clipper y solo se ven las conversaciones de ahí. Cada proyecto tiene la suya (`conversaciones.json`, por archivo del proyecto). En OpenCode, `execute: deny` es lo que hace que vea las herramientas de Clipper directamente.
- **Probado** con `prueba/consolas.mjs` (programas de mentira) y `prueba/consolas-real.mjs` (gasta de la cuenta): Claude Code edita en 7 s; OpenCode con Nemotron, en 70 s. **Antigravity sin probar de verdad**: hace falta su consola `agy`, que no está en el PC de Franky, y no se sabe si pide permiso para las herramientas al ir sin ventana.
- **Normas de Anthropic** (leídas el 26-12-2026, code.claude.com/docs/en/legal-and-compliance): prohíben que otra app ofrezca iniciar sesión con Claude.ai o pase peticiones con esas credenciales; permiten que cada persona use el Claude Code original con su cuenta. Que una app lo arranque no lo dicen: zona gris. No añadir inicio de sesión, no tocar credenciales y no usar su logo.
- **Todo puesto sin pedirlo** (decisión de Franky, 27-12-2026: que el usuario diga "guau" a la primera). Una llamada a `crear_video` con `voz` en cada escena graba la voz, ajusta la duración y pone subtítulos, música, sonidos y estilo. `nucleo/auto.js` elige estilo, fondo y sonido por palabras del tema y compone la música (acordes, notas, bajo y pulso; sin derechos). Si faltan frases devuelve "ESPERA"; lo que aún mejoraría el vídeo va en `falta`. Se apaga con `sin_voz` y `musica:false`. El manual y la charla dicen a la IA que no pregunte. Pruebas: `node prueba/auto.mjs [voz]` y, con una IA real, `node prueba/deverdad.mjs claude-code "frase"` (gasta de tu cuenta).
- **Estilos** (`ESTILOS` en `escenas.js`): documental, papel, neon, retro, comic, lujo, limpio, además de normal e impacto. Son nuestros: de Lemo-Opuscar no se ha copiado nada, porque no permite uso comercial.
- **Matemáticas** (`nucleo/mate.js`): escenas `funcion`, `ecuacion` y `circulos`. Las fórmulas se leen con un analizador propio: **nunca pasarlas a eval**.
- **Música** (`nucleo/musica.js`): escena `musica` (barras o círculo) y, en `escuchar`, `cortes`, `partes`, `subidon` y `golpes`.
- **Física** (`fisica` en `escena3d.py`): Blender calcula los choques con copias sencillas de cada pieza y el resultado queda como movimiento normal. Hasta 600 piezas.
- **Voz de estudio, por defecto en inglés y de reserva en español** (desde el 27-12 manda Rodrigo, abajo) (Franky, 27-12-2026: «prefiero que las de Chatterbox sean las default»). Chatterbox V3 con ONNX Runtime, solo procesador; `nucleo/estudio-obrero.cjs`. Unos 10 s por frase en el PC de Franky.
  - Se baja sola al pedir la primera voz (963 MB, `bajaBuena`, sigue si se corta y comprueba cada archivo). Mientras, si falla, en otros idiomas o con menos de 7 GB de memoria habla la rápida.
  - Los timbres (`nucleo/timbres`) salen de las voces de Supertonic: no se copia a nadie. Se rehacen con `herramientas/timbres.mjs`.
  - Si la voz tarda más de 40 s, `crear_video` y `voz` responden "ESPERA" y se acaban con `{"seguir":true}`. Lo grabado se recuerda en `dichas`.
  - El generador de sonido solo abre rápido con `executionMode: 'parallel'` y dos hilos de reparto. La tarjeta gráfica no funciona con él.
  - Los autores dejaron el proyecto en agosto de 2026. Su marca de agua (Perth) no viene en esta versión.
- **Voz rápida** (herramienta `voz`; `nucleo/voz.js` `hablar`, `habla-obrero.cjs`, `voces.js`). Supertonic 3 con sherpa-onnx, en un proceso aparte; unos 2 s por frase. Guarda un `.wav` por frase en `Vídeos/Clipper/voces`. Los subtítulos reparten las palabras por su longitud, sin escuchar. Los números, mejor escritos con letra.
- **Sonidos** (herramienta `sonidos`, `nucleo/sonidos.js`): Openverse sin cuenta, solo CC0, dominio público y CC BY. **Deja unas 10 búsquedas al día**; por eso hay 25 efectos de Earshot ya hechos en `efectos/`.
- **Efectos de píxeles** (herramienta `pixel`, `nucleo/pixel.js`; copia de PixelFX en `nucleo/pixelfx`): se dibujan en una sola imagen dentro del css del clip. Fuera los `moves/`, que piden un personaje.
- **Reel de brandwithredwan**: entraron PixelFX y Video Shotcraft (`skills/planos`). Fuera: Lemo-Opuscar (sus guías no permiten uso comercial y pide instalar 140 MB aparte), y los programas Manim, Librosa y react-three-rapier (piden Python o React): lo que hacen está hecho dentro de Clipper, en los puntos de arriba.
- Pruebas: `node prueba/pixel.mjs` (los 232 efectos, 70 s) y `node prueba/sonido.mjs [voz] [openverse]`.
- **Skills** (`nucleo/skills.js`, botón Ajustes). Guías de otros que la IA lee con la herramienta `skills`; por eso valen en el chat y en cualquier aplicación conectada, y Clipper no toca las carpetas de skills de nadie. Las que vienen puestas están en `skills/` (con su licencia; `lista.json` dice de qué versión son) y se instalan junto al `.exe`. Las añadidas van en los datos del usuario, porque al actualizar se borra la carpeta del programa. Remotion no da licencia para repartir las suyas: se bajan de su GitHub la primera vez que se abre. Impeccable queda a un clic. Prueba: `prueba/skills.mjs` (`real` baja de GitHub de verdad).
- Los gráficos de Clipper siguen siendo solo CSS: GSAP, HyperFrames y Three.js sirven hoy como guía de estilo, no como motor.
- Si VS Code está abierto en esta carpeta se queda con `dist/…/app.asar` cogido; `empaquetar.mjs` prepara entonces el paquete en una carpeta temporal.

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
| `nucleo/texto.js` | Editar desde el texto: palabras del montaje y qué cortar para quitarlas |
| `nucleo/voz.js`, `voz-obrero.cjs` | Transcripción local (Parakeet v3) y corte limpio |
| `nucleo/charla.js`, `ias.js` | Chat con cualquier IA; claves cifradas con `safeStorage` |
| `nucleo/conectar.js` | Alta de Clipper en aplicaciones y consolas de IA |
| `nucleo/programas.js` | Blender y FCPXML para DaVinci |
| `nucleo/servidor.js` | Puerta local en 127.0.0.1 con clave nueva en cada arranque |
| `nucleo/herramientas.js` | Definición de las 26 herramientas, para el puente y el chat |
| `componentes/` | Piezas de React que se compilan para la ventana |
| `ui/` | `app.js` ventana, `gestos.js` edición con el ratón, `gl.js` vista previa WebGL2, `graficos.js` textos y HTML |
| `puente/mcp.js` | Fuente del puente. `puente/clipper.mjs` es el compilado: no se edita |

**Regla clave:** lo que cambie la imagen se escribe dos veces, en `render.js` (FFmpeg) y en `gl.js`/`app.js` (vista previa), y se compara con `ver`. Los textos solo se escriben una vez, en `graficos.js`, y dependen únicamente del tiempo.

## Probado y sin probar
| Probado | Sin probar |
| --- | --- |
| En Windows: abrir, puente, títulos, vídeo real con transición, exportar, gestos, dos modos | Claves reales de Claude, OpenAI y Gemini |
| Chat con un modelo real de Ollama; alta en CLIs con carpetas de prueba | Una edición desde Claude de escritorio y desde Codex |
| Editar, deshacer, color, exportar | |
| Vídeo de Mark Cuban hecho con la app empaquetada | API real de Claude |
| Transiciones iguales en vista previa y exportación | Importar el FCPXML en DaVinci |
| Subtítulos automáticos en inglés | Subtítulos y muletillas en español con voz real |
| Blender con su motor 5.3.1 (`bpy`) | Blender instalado, y su aviso de permiso |

Pruebas en Windows: `node prueba/gestos.mjs`, `node prueba/motor.mjs` (mide píxeles exportados), `node prueba/instalado.mjs RUTA` (imita un ordenador sin nada instalado), `node prueba/ia.mjs` y `node prueba/fotos.mjs` (abre una copia aparte y deja capturas en `prueba/sal`).

De Linux: `prueba/mcp.mjs`, `pantalla.mjs`, `completa.mjs` y `trans.mjs`, con `herramientas/probar.sh`. Son para Linux y llevan rutas de aquella máquina (`/home/claude/...`): hay que adaptarlas.

## Límites conocidos
- `mejorar` (limpiar la voz) solo se oye al exportar.
- A DaVinci no pasan color, encaje, mezclas, capas de ajuste ni transiciones; los textos van como vídeo con transparencia.
- `limpiar` no quita repeticiones de una palabra ("y y") si van pegadas.
- La herramienta `blender` ejecuta código escrito por la IA: el permiso se pide una vez por sesión. No quitar ese aviso. `escena3d` no lo pide porque la IA solo manda datos (`escena.json`) y el código es nuestro (`nucleo/escena3d.py`): no meter ahí nada que ejecute texto de la IA.
- Vídeo HDR PQ: hay que convertirlo antes.
- Los subtítulos automáticos bajan unos 490 MB la primera vez.

## Ideas pendientes
- **Lo primero: firma digital.** Sin ella no se puede instalar en PC con el Control inteligente de aplicaciones.
- Máscaras con forma y encuadre que siga a la persona al cambiar de formato.
- Imágenes de archivo (B-roll) y generación de vídeo con IA. Higgsfield cobra créditos por cada generación.
- Voz en off para vídeos explicativos.
- Repartirla a otros: cada usuario pone su clave de API, o Franky paga el uso desde un servidor y cobra suscripción. Anthropic no permite que otras apps ofrezcan iniciar sesión con Claude.ai.
- Elegir licencia para el código (ahora no lleva ninguna: se puede ver, no reutilizar). Mirar si el nombre "Clipper" está libre.

## Dónde está todo
- Código: `Documentos\GitHub\claqueta`, publicado como `Vanila-Hub/claque-tta` (público desde el 26-12-2026). La app se llamó Claqueta al principio; carpeta y repositorio conservan ese nombre.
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

## Movimiento de los vídeos 3D
- `crear_video` en un proyecto vacío pasa de 30 a 60 fps. Los que ya tienen clips se quedan como están.
- `mundo/gente.js` `blando()`: cada articulación es la media de varios instantes y antebrazos y cabeza llegan tarde. Una postura nueva no necesita suavizarse aparte.
- `mundo/motor.js` `viaje()`: la cámara va de un plano al siguiente en vez de cortar (corta si hay más de media vuelta o es `espalda`). `enlaza()`: gesto entre escenas vecinas (`ENLACES` en `nucleo/mundo.js`; lo reparte `ui/graficos.js`, no se guarda en el proyecto). `ESTELA`: desenfoque por movimiento de cámara; los trazos de tinta se apagan mientras la cámara va deprisa.
- Ningún estilo va ya a 12 pasos por segundo (`PASOS` está vacío): se veía entrecortado.
- Al exportar, si una escena 3D cubre el cuadro se captura en JPEG (el doble de rápido). ProRes sigue en PNG.

## Diseño propio por estilo (27-12-2026, en la 0.10.0)
- `mundo/cuerpos.js`: `FAMILIA` dice qué cuerpo lleva cada estilo; `CUERPOS`, las medidas; `ELLA`, lo que cambia con el pelo largo; `cara()`, los ojos y la boca de cada familia; `gesto()`, su forma de moverse. El esqueleto es el de `gente.js`, así que toda acción nueva sirve en todos. Bloques y píxeles siguen con el muñeco de `gente.js`.
- Familias planas (`plano`: papel, riso, vidriera, sombras): giran en su plano y siempre miran a la cámara.
- `mundo/cosas.js` `conEstilo()`: árboles y nubes cambian de forma. El desierto lleva mesetas en vez de pirámides.
- `npx electron prueba/muestrario.mjs [accion | seres | luna] [ids]`: lámina con los mismos personajes en todos los estilos. Mirarla siempre que se toque un cuerpo.
- Investigación de estilos y voces: `docs/investigacion-estilos-y-voces.md`. 

## Automático, golpes y Atleta (27-12-2026, en la 0.10.0)
- **Dos niveles** (`data-nivel` en `<html>`, `ponNivel` en `ui/app.js`): `base` es Automático (temas, estilo, días: `ui/publicar.js`) y `pro` el editor de siempre con sus vistas Sencilla y Completa (`data-modo`: `facil` y `pro`). Lo que se le pide a la IA cada día es `encargo` en `nucleo/publicar.js`; obliga a leer las guías.
- **Sin / con, números y bocadillos**: `sello` y `bocadillo` se pintan en `sellado()` (`nucleo/escenas.js`); `sin` pone `gris` en la escena (sin color, cámara y sucesos parados) y `con` usa la semilla de la anterior para que el sitio sea idéntico. `mundo/cerca.js` pone lo que asoma pegado a la cámara (dos de cada tres escenas). Muestra: `prueba/sal/cinco`. Con tarjeta encima, `setViewOffset` recibe el ancho real: con 1000×1000 la gente salía estirada.
- **Imagen negra**: visto una vez en la primera imagen tras grabar la voz, sin poder repetirlo. `lienzo()` en `main.js` detecta la escena 3D negra (`negra()`) y la vuelve a pintar con `repintar`; probado simulando el fallo. Sale `NEGRA arreglada` por consola.
- **Golpes** (`mundo/golpes.js`): sucesos `golpe`, `radiografia`, `ko` y `cristal` en `pasa`, con `a` (quién lo recibe) y `zona`. `golpes()` calcula quién da y el tiempo deformado `tm(t)`, que solo usan los personajes; `sacude()` mueve la cámara; `luces()` da el fotograma de dos tintas al sombreado final; `dibujaGolpes()` pinta estrella, anillo, rayas y grietas en 2D; `esqueleto()` cuelga huesos de las mismas articulaciones. Si dos boxean y no hay golpes, salen solos. En una racha solo el primero lleva fogonazo: demasiados seguidos hacen daño a quien es sensible a la luz.
- Sonido: `ruidos` da varias capas por golpe y `main.js` las reparte en dos pistas.
- Pruebas: `golpes`, `sencillo raton` (que todo botón se note) y `automatico-real` (IA de verdad, gasta de la cuenta, no publica).

## Voz por defecto: Rodrigo (27-12-2026, en la 0.10.0)
- Franky eligió de oído: **Rodrigo** por defecto; de reserva, **Ximena** y **Lucía**. Las dos primeras son de ZONOS3-Mini; Lucía es de Chatterbox y va sin tarjeta gráfica.
- `nucleo/viva.js`: baja el modelo (923 MB, versión fija, cada archivo comprobado), lo sirve en `clipper://app/viva/` y habla en una ventana oculta con WebGPU, que se cierra a los 90 s para soltar la tarjeta. El motor oficial está sin tocar en `nucleo/zonos/`.
- Solo en español. `valeViva()` mira la tarjeta antes de bajar nada. Si falla, `hablar()` pasa a la reserva; si va muy lenta, deja un archivo `lenta` en la carpeta del modelo y no se vuelve a usar.
- Prueba real: `npx electron prueba/viva.mjs <carpeta de modelos>`. Sin probar: un PC sin tarjeta gráfica o con una integrada, y la app instalada.
- Objeto 3D nuevo: `torre` (Torre Eiffel).
- Ideas de un reel de three.js (@solocreator.ai) para los estilos realistas: dispersión de la luz en el aire, nubes con volumen, chispas a miles y desenfoque de movimiento.

## Voz animada, escenas por dentro y nada de tarjetas (27-12-2026)

- **Voz**: `ANIMO` en `nucleo/voces.js`. La animada (la 4 de la comparación, elegida por Franky) es la de siempre; `animoAuto` solo pasa a tranquila en cuentos o temas tristes. Otras voces van a velocidad 1,22.
- **Sin pantallas de texto**: `enEscena` (`nucleo/mundo.js`) convierte cualquier tarjeta en un plano con gente. Se quedan como estaban funcion, ecuacion, circulos y musica, y los vídeos sin 3D (`vivo:false`).
- **Por dentro**: `mundo/dentro.js` (`corte`, `pierna`, `despiece`, `columna`) y `mundo/marcas.js` (etiquetas, foco, contador, barra). `fase`: entra, dentro, sale, tapa, limpia, cura.
- **Estilos** `arcade` y `nocturno`: 33 en total.
- **Sonidos**: 16 de uisfx y 8 grabaciones de Freesound (todo CC0) en `efectos/`. Earshot está en `~/.claude/tools/earshot` de Franky, con su skill. La skill Real SFX (Clipwing) no trae licencia: está en `~/.claude/skills` de Franky, no se reparte con Clipper, y necesita una carpeta de sonidos propia.
- Prueba: `node prueba/dentro.mjs`.

## Tres estilos más (27-12-2026, en la 0.11.0)

- `ilustrado` «Cuento de cine» (cuerpo `lamina`, modo 33), `soleado` «Dibujo soleado» (`vecino`, 34) y `muneco` «Muñeco blanco» (`alambre`, 35). 36 en total. Salen de tres TikTok que pasó Franky (@dathistorico, @construyelowey, @quepasaluilly): se copia el oficio (luz, trazo, proporciones), no sus personajes, textos ni marcas.
- Se puede cambiar de estilo por escena (`dibujo` en cada una); la persona conserva ropa, pelo y piel. Muestra: `prueba/sal/tres/`.
- En estos dibujos el cuerpo se corrige en `mundo/cuerpos.js` con `correa`, `fina` (pelo pegado), `alambre` (peto y miembros negros) y `blanca`.

## Subirlo a mano, sonido y salto de versión (27-12-2026, en la 0.11.0)

- El instalador publicado **no lleva acceso de Google** (`nucleo/google.json` falta: no están los secretos `CLIPPER_GOOGLE_ID` y `CLIPPER_GOOGLE_CLAVE` en GitHub). Sin él, aprobar deja el vídeo en `listo`: a su hora avisa Windows (`avisaListos` en `main.js`) y la ficha copia el texto y abre YouTube, TikTok o Instagram (`subirYo`). Con YouTube conectado sigue subiéndose solo.
- La subida automática a YouTube **sigue sin probarse con Google de verdad**. Las páginas de Google se contradicen sobre si los vídeos de una app sin auditar quedan bloqueados en privado: probar con uno antes de prometerlo.
- `prueba/salto.mjs` (solo en GitHub) instala la versión publicada, la deja actualizarse a la nueva pulsando el botón y mira que se abre y conserva los temas.
- Skills `earshot` (con `real-sound`) y `real-sfx`: textos de sus repositorios, MIT. Sus programas piden Python y no van con Clipper. La guía propia es `skills/clipper/sonido-que-se-siente`.

## Copia de «How in 8-Bit» (28-12-2026)

- `herramientas/pixel/` dibuja por código, sin IA ni 3D, un vídeo de 30 s en píxel art: qué pasa cuando entra una bala. `nucleo/esquema/base.js` (ruido, celdas, letras, cámara, bala en 3D), `nucleo/esquema/tejido.js` (capas, sangre bola a bola, curación) y `bala.mjs` (escenas, cámara y tiempos). `node herramientas/pixel/bala.mjs salida.mp4` u `hoja.png 3.5 8.8` para ver fotogramas sueltos. A 60 imágenes por segundo tarda 1 min en seis trozos. `nucleo/esquema/hebras.js` son las cuerdas con peso (carne que se desgarra, hilos de la bala, fibrina) y los chorros.
- La bala es un programa aparte, fuera del instalador; su estilo sí está dentro, como **«Por dentro»** (ver abajo). El montaje y el sonido sí se hicieron en Clipper.
- Es una copia de estudio de un vídeo de @howin8bit: no publicarla como propia. Para publicar, mismo dibujante con otro tema y otros planos.

## Estilo «Por dentro» (28-12-2026, en la 0.12.0)
- Herramienta `esquema` (`main.js`, `nucleo/esquema/`): la IA da piezas y escenas en JSON y Clipper dibuja cómo funciona algo por dentro, con voz, subtítulos, sonidos y música. `base.js` (dibujo), `materiales.js`, `dibuja.js` (piezas, cámara, golpes, `examen`), `obrero.mjs` (proceso que dibuja un trozo), `crear.js` (reparte y une). Guía: `skills/clipper/por-dentro/SKILL.md`, con dos ejemplos enteros (cafetera y corazón).
- **Franky quiere siempre el nivel de la bala.** Por eso parada, temblor, hebras, polvo y salpicadura salen solos, y `examen` rechaza un esquema pobre diciendo qué falta (a la cuarta lo acepta con aviso). Si se baja ese listón, los vídeos vuelven a salir planos.
- Pruebas: `node prueba/esquema.mjs`. La app empaquetada sin firmar no arranca en el PC de Franky (Control inteligente de aplicaciones); el dibujo dentro del instalador se comprueba en GitHub con `prueba/instalado.mjs`.

## Estudio realista y la cápsula de café (28-12-2026, en la 0.12.0)
- `nucleo/estudio/glsl.js` y `motor.js`: trazador de rayos en WebGL2 (rebotes, cristal, agua, niebla, desenfoque de movimiento y de lente, limpieza de grano y brillo). Cada escena es un archivo con `ESCENAS` y `escena(t)`; el motor solo depende de `t`.
- `herramientas/estudio/hoja.mjs`: pinta fotogramas sueltos (`salida.png ancho muestras t1 t2…`) o un trozo de vídeo (`salida.mp4 ancho muestras desde hasta fps`). `ancho` es el ancho real y el alto sale a 16:9. Necesita tarjeta gráfica.
- `herramientas/estudio/capsula.js`: «La cápsula de café por dentro», 40 s, 25 escenas (máquina, apertura, granos, placa, aluminio que revienta, crema, celdas, tueste, cueva, burbujas, cocina, la tapa con el rótulo Clipper). Es una copia de estudio como la bala: no se publica como propia. No está dentro de la app: el estilo «Realista» de la app sigue siendo el 3D de siempre.
- Arreglado al terminarla: `mesa` y `maq` se usaban antes de declarar `MESA` (rompía al cargar); el alto de `hoja.mjs` era 16:9 al revés (salía en vertical); los granos de café salían negros por un `sun` con `k` negativa y se cortaban con `sre`; el rótulo de la tapa salía cortado (`letra` pasa de 2,3 a 1,72 de ancho).

## 0.13.0 (29-12-2026)
- **Completa** está apagada a petición de Franky (botón `disabled` en `#vistas`; `modo()` no la deja abrir). Las pruebas que la usan la encienden ellas. La UI de montaje queda por pensar.
- **Tres estilos nuevos**: `cubos` (Batalla de cubos, con ejército detrás), `manga` (Manga de acción) y `macro` (ahora «Por dentro», con herramienta propia), modos 36 a 38. Salen de tres TikTok de Franky: se copia el oficio, no sus personajes, texturas ni marcas. Son una primera aproximación: los originales tienen bastante más detalle.
- La semana: una fila por plataforma (cada vídeo va a las tres salvo que se quite) y los temas se arrastran a un día.

## Copias de estudio en vertical (29-12-2026)

- `herramientas/copia/`: tres vídeos de Franky recreados plano a plano con código, guion propio, sin marcas ni sus personajes. **No publicarlos como propios.** Salen en `prueba/sal` (fuera de git).
  - `pelea.js` (66 s, dibujo 2D), `pc.js` + `pc-piezas.js` (83 s, 3D) y `capsula.js` + `capsula-piezas.js` (37 s, 3D).
  - `pasadas.js`: el motor de calidad. Suma 12-14 fotos por fotograma moviendo cámara, sol y techo: de ahí salen desenfoque, movimiento y sombras de contacto. `pc.js` lleva su propia versión, anterior. Sustituye a `herramientas/estudio/capsula-vertical.js`, que tardaba mucho más y salía con grano.
  - Voz: `voz.mjs`. Sonido: `sonidos.js` y `junta.mjs`. Vídeo entero: `bash herramientas/copia/entero.sh <pelea|pc|capsula> <segundos> 2` y luego `node herramientas/copia/junta.mjs <NOMBRE> prueba/sal/<nombre>-mudo.mp4 prueba/sal/<nombre>.mp4`.
  - **Piezas que se atraviesan**: `npx electron herramientas/copia/choques.mjs herramientas/copia/<pc|capsula>.js [desde] [hasta] [paso]` dice qué se mete dentro de qué, cuándo y cuánto (`choques.js`). Pasarlo tras mover cualquier pieza. En el PC lo que queda (menos de 0,45) son piezas encajadas en su sitio; en la cápsula, luz y gas cruzando el café. No mira cristales, chapas perforadas ni efectos de luz: eso, a ojo.
  - Las pasadas de un fotograma no cruzan los cortes (si no, se ven dos planos a la vez).
  - Para comparar, `pinta.mjs video.js hoja.jpg segundos…` saca una hoja; ponerla debajo de los mismos segundos del original.
- Hecho para `macro` (sección siguiente). `cubos` y `manga` siguen siendo más simples que sus copias.

## Estilo «Por dentro» en 3D (0.13.0, 29-12-2026)
- Pedido de Franky: un solo estilo a partir de las copias del PC y de la cápsula, con ambientes. Id `macro`, nombre «Por dentro», herramienta **`por_dentro`**, guía `skills/clipper/por-dentro-3d`. El de píxel (`esquema`) se queda como «Píxel por dentro». La pelea va aparte (`manga`).
- La IA da datos (piezas y escenas), nunca código. `nucleo/taller/ficha.js`: palabras y repaso (`repasa`; si la frase dura menos que los movimientos, se aceleran todos a la vez). `taller/`: `piezas.js`, `materiales.js`, `ambientes.js` (taller, estudio, cocina), `motor.js` (pasadas), `choques.js`, `escena.js` (tiempos, cámara, notas y `examen`). Se compila a `ui/taller.js` con `node herramientas/mundo.mjs`: hacerlo tras tocar `taller/` o `ficha.js`.
- `nucleo/taller/crear.js` pinta con ventanas ocultas: mide lo que tarda y elige 12, 8 o 4 pasadas; si va muy lento, a mitad de tamaño. En el PC de Franky, 32 s de vídeo con voz en unos 80 s. Solo con el procesador, muy lento.
- `porDentro` en `main.js` es el camino común de `esquema` y `por_dentro` (tabla `DENTRO`).
- El examen avisa de choques (qué piezas, escena y punto), piezas tapadas, cosas que flotan, escenas quietas y falta de detalle.
- Mirarlo sin abrir la app: `npx electron herramientas/taller.mjs datos.json salida.jpg` (o `.mp4`). Prueba: `node prueba/por-dentro.mjs` (`--entero`: con voz y exportado). Varias pruebas a la vez: `bash prueba/tanda.sh vivo auto ...`.
- `prueba/mcp.mjs`, `pantalla`, `completa` y `trans` piden `D`: sin ella tocaban la Clipper abierta de Franky.
- **Falta**: que una IA pequeña lo use de principio a fin con un tema suyo; solo se ha probado con la cerradura y una lámina de piezas.

## Guiones que cuentan algo (30-12-2026, sin publicar)
- `nucleo/historia.js`: metodo, moldes, ritmo, ejemplo y `examina` (gancho, hilo, telegrama, poster, despedida, respuesta, vuelta al gancho). Da hilo decir la causa ("pero", "por eso") o repetir la misma cosa de una frase a otra.
- Puerta: `apruebaGuion` en `main.js`. `crear_video`, `esquema`, `por_dentro` y `voz` no graban hasta que `guion` diga AL NIVEL (examen y un repaso). A la cuarta pasa, con aviso. Lo que escribe la persona no se examina.
- Ritmo medido en un reel de referencia: un cambio de plano cada 1,4 s, 2,6 palabras por segundo y tres o cuatro sitios. El motor corta cada 1,7 s (antes 2,3) y, si nadie dice el sitio, lo cambia cada tres escenas.
- Pruebas: `prueba/historia.mjs` y `prueba/guion-paso.mjs` (`--entero` hace el video). En bateria todo tarda unas 3 veces mas.
- Falta: probarlo con una IA de verdad escribiendo un guion (`prueba/guiones-real.mjs`, gasta cuenta) y mirar con calma los cortes a 1,7 s.
- Con Nemotron 30B A3B (OpenCode) salieron y se arreglaron: guion escrito en el chat, fuentes inventadas (`nucleo/fuentes.js` abre cada enlace; solo la app marca "comprobado"), cifras sin fuente (tambien con letra), video montado a trozos, "Listo" con el proyecto vacio, `mundo:null` que dejaba todo en negro, e imagen que no casa con la voz (`imagenFalla` en `nucleo/mundo.js`).
- Molde H, "el porque por piezas", sacado de un TikTok de comentario de cine. Muestra: `prueba/recrea.mjs guion.json carpeta [--sin] [--estilos=a,b]`.
- Los modelos pequenos cometen faltas ("fluta") y la voz las lee: no hay corrector.
- Vestuario (`mundo/ropa.js`, `PRENDAS` en `nucleo/mundo.js`): armadura, mascara, capucha, capa, tunica, traje, bata, escudo, corona y emblema, en todos los estilos con cuerpo propio (no en bloques ni pixel). Antes un emperador salia con camisa. `imagenFalla` rechaza a quien la voz nombra y sale sin aspecto. Lamina: `npx electron prueba/vestuario.mjs [estilos] [lugar]`. Las telas en `LatheGeometry` van de abajo arriba: al reves, el trazo del comic dibuja las piernas.
- Sitio `castillo`; cosas `trono`, `pizarra` (con "texto") y `maquina`; `pantalla` en la escena pone el texto de la pantalla del sitio.
- `numeros` entiende decimales hablados ("dos coma cero cero veinticuatro").
- Las lecciones van en `nucleo/manual.js` ("Que se RECONOZCA..." y "Fallos que ya han pasado"): es lo que lee cualquier IA al empezar. Cada fallo nuevo se apunta ahi y, si se puede, se comprueba en codigo.
- 0.14.0: la ultima prueba con Nemotron hizo 40 s completos en menos de 6 min, con guion limpio y el barco en pantalla. Antes `medir` decia "hay sitio para N palabras" y el modelo inflaba las frases: ahora pide escenas nuevas y `examina` rechaza el relleno. Repetir con otro tema: `node prueba/crear-real.mjs opencode <modelo> <carpeta> "<encargo>"`.

## Narraciones de moda y estilo «En este pueblo» (0.15.0, 30-12-2026)
- Pedido de Franky a partir de tres TikTok (solo la forma: ni su historia, ni sus personajes, ni la marca Roblox). Todo queda en la app para cualquier IA.
- `nucleo/historia.js`: moldes I (el plan imposible), J (en este pueblo), K (construye, falla, arregla) y L (el don inútil). `examina` los reconoce por la primera frase (`REGLA`, `DON`, `OBRA`) y exige: primera persona y un día en que cambia (J y L), y varias vueltas de «pero / así que» (K). Ejemplos enteros en `skills/clipper/guion-que-engancha`.
- Voces: `papelDe` y `narradorDe` en `nucleo/voces.js` eligen entre ximena y rodrigo; `grabaPapeles` en `main.js` graba por personaje (`dice` en la escena). Se probaron voces de nino y gigante cambiando el tono y un «huss, huss» a compas: a Franky no le gustaron y se quitaron (commit 1ada5fe). No volver a ponerlos.
- Estilo `barrio` (modo 39): todo en `mundo/barrio.js`: `muneco` (cajas de tela con arrugas, cara pequeña), `gastado` (manchas y relieve en cualquier material), `aldea` (el pueblo) y `techoDeMar`. La primera versión, cabezona, a Franky le pareció de dibujos: no volver a ella. Vecinos solos en pueblo, ciudad, campo y playa (`vecinos`, `vecinos_hacen`, `vecinos_cara`); no cuentan para la cámara.
- Escena: `cielo` («mar» o un color). Cosas nuevas: `ola`, `charco`, `agujero`. `traje` lleva camisa y corbata en los muñecos de bloques.
- Mirar escenas sueltas sin abrir la app: `npx electron prueba/hoja.mjs datos.json salida.jpg`.
- Reddit no se pudo leer (bloqueado): lo que se sabe de cómo se hacen esos vídeos viene de guías y de dos repos MIT (`playlikemen/roblox-reels-skill`, `laSenu/roblox-in-this-town`), leídos, no copiados.

## Retos de ritmo: estilos «Reto de dedos» y «Reto de pies» (0.16.0, 30-12-2026)

De dos reels que mandó Franky (una mano con cuatro carriles; dos pies de bloques en un concierto). El TikTok del desierto lo descartó: ya es «En este pueblo».

- `nucleo/reto/ficha.js`: datos, examen y `partitura` (siempre igual para el mismo título; respeta lo que un cuerpo puede hacer). `musica.js`: compone la canción encima de las notas. `crear.js`: sigue una canción importada (`escucha`), fotos y vídeo con el sonido DENTRO, para que no se descuadre.
- `reto/`: `mano.js` (la mano se calcula en la tarjeta gráfica, sin modelo), `dedos.js`, `pies.js` (usa el motor de `taller/`). Se compila con `node herramientas/mundo.mjs` a `ui/reto.js`.
- Herramienta `reto`, guía `skills/clipper/reto-de-ritmo`. Sin narrador ni guion. **Siempre pide canción** (`medio`); `aire` es solo para cuando no hay. Franky no quiere avisos de derechos en este estilo. Clipper no descarga canciones.
- Medido: con canción importada las notas caen con 2-11 ms de error. Un vídeo de 35-39 s tarda unos 3 minutos en su PC.
- Pruebas: `prueba/reto.mjs` y el trozo «reto» de `prueba/todas.mjs`. Sin probar: canciones de verdad con cambios de velocidad, y hacerlo en un PC sin tarjeta gráfica (irá lento y más pequeño).
