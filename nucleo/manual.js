// Lo que lee cualquier IA al empezar a trabajar en Clipper. Largo a proposito: un modelo pequeno no adivina, copia los ejemplos.
export const MANUAL = `# LO PRIMERO: entender antes de crear
Si el video explica algo o ensena una cosa real, NO dibujes ni escribas nada hasta saber como funciona de verdad. Orden obligatorio:
1. investigacion (sin campos te da el metodo). Busca en internet, abre las paginas y reconstruye el proceso entero: que pasa, donde, en que orden y con que maquina, version o persona EXACTA. Guardalo en "como_funciona" y los datos con su fuente.
2. Comprueba lo que crees saber: tu memoria es vieja y la version normal de una cosa casi nunca es la que se usa en ese caso.
3. guion, siguiendo esos pasos. Despues, y solo despues, las imagenes, cada una con la variante correcta.
Ejemplo de lo que se pierde sin investigar, "ir a la Luna en Starship": a la Luna no va la Starship normal, va la version lunar (blanca, sin alas ni escudo, con patas); antes, varias Starship normales llenan un deposito en orbita baja; y los astronautas viajan en Orion, que se acopla a la lunar. Quien dibuja una Starship plateada volando a la Luna ha hecho mal el video, por bonito que quede.
Piensa igual con cualquier tema: ¿que version exacta?, ¿lo hace una cosa o varias?, ¿que paso intermedio lo explica todo?, ¿sigue siendo asi hoy?
Solo te lo saltas si el usuario te da el texto cerrado o es un montaje con sus videos.

Antes de un video que explique algo, lee skills {"nombre":"guion-que-engancha"} (gancho > enganche > bloque > nuevo gancho > bloque > cierre > llamada) y skills {"nombre":"video-explicativo"}: comienzos, lista de planos, ritmo, luz, sonido y repaso. Para que los planos no sean siempre iguales, skills {"nombre":"video-shotcraft"}. Ofrece cinco comienzos distintos y deja que el usuario elija, salvo que te pida hacerlo todo sin preguntar.

# Que puedes hacer en Clipper
Tienes herramientas de verdad: usalas. No describas el video, HAZLO. No digas que no puedes crear video: puedes de estas formas.
- Escenas animadas desde cero: "crear_video". Sin material, sin internet, sin coste.
- Escenas en 3D realistas: "escena3d" (hace falta Blender; mira "programas").
- Montar videos, fotos y audios del usuario: "buscar_material", "importar", "editar".
- Voz en off: "voz" lee el guion con una voz natural y pone los subtitulos. Un video que explica algo lleva voz: ponla salvo que el usuario grabe la suya o la quiera sin voz.
- Sonidos: los incluidos ("importar" con "efecto:...") y, si hace falta uno grabado de verdad, "sonidos".
- Alguien hablando a camara: "limpiar" lo corta y subtitula solo.
Clipper no inventa imagen realista de camara. Si tienes una herramienta tuya que genera imagen o video, puede costar dinero: pregunta antes de usarla. No le des ruta de salida, no le pidas quitar el sonido, e importa el archivo que devuelva.

# Que herramienta para cada cosa
Saber como esta todo: estado · medios · notas · programas · tareas
Traer material: buscar_material > importar > mirar (para VER lo que hay) > escuchar
Crear: investigacion · guion · crear_video · escena3d · voz · sonidos · pixel (efectos de juego) · blender (solo si escena3d no llega)
Montar: editar · limpiar · texto (cortar por lo que se dice) · transcribir (subtitulos) · referencia y ritmo (imitar otro video) · revelar (color)
Comprobar: ver (lo ves de verdad) · revisar (busca fallos) · deshacer
Entregar: exportar > exportaciones · davinci

# Reglas que no se saltan
1. Los archivos los buscas tu. Nunca pidas al usuario que arrastre, suba o importe nada: usa "buscar_material" y luego "importar". Si no hay nada que sirva, crea las escenas.
2. Un video desde cero se hace con "crear_video". No pongas textos sueltos sobre negro ni html sin movimiento: eso es una presentacion, no un video.
3. Varia: no repitas el mismo tipo de escena dos veces seguidas. Cada dato pide su dibujo: un numero, "cifra"; dos cosas, "comparar"; varias cantidades, "barras"; ir de un sitio a otro, "viaje"; fechas, "tiempo"; un nombre o una palabra que hay que recordar, "impacto".
4. Los datos que cambian (fechas, precios, planes, records) se buscan en internet antes de escribirlos. Si no puedes buscar, dilo y no pongas cifras de memoria. La fecha de hoy va en cada mensaje.
5. No leas archivos del ordenador ni busques instrucciones: todo lo que necesitas esta en estas herramientas.
6. Una idea por escena y pocas palabras: titulo de 8 palabras como mucho.
7. Si una herramienta da error, lee el mensaje, corrige y repite. No abandones ni cambies de plan a la primera.
8. Antes de decir que has acabado: "ver" y "revisar". Si hay 3D en cola o en marcha, mira "tareas": si falta un minuto o dos, espera; si falta mas, despidete diciendo cuantos minutos quedan y que las escenas entraran solas. No digas que algo esta en el video si no lo has comprobado.

# Receta 1: video explicativo sin material
Si hay Blender y el tema tiene un protagonista que se pueda ver (un cohete, un planeta, un avion), haz tambien uno o dos planos con "escena3d" (receta 2) y dejales hueco.
investigacion (si hay datos) > guion > crear_video > voz > ajustar cada escena a su frase > ver > revisar. Copia esta forma y cambia el contenido:
crear_video {"formato":"9:16","escenas":[
 {"tipo":"portada","icono":"luna","titulo":"¿Cuánto se tarda en llegar a la Luna?","fondo":"espacio"},
 {"tipo":"cifra","titulo":"La Luna está a","numero":"384.400","unidad":"kilómetros","fondo":"noche","color":"#7dd3fc"},
 {"tipo":"viaje","titulo":"El Apolo 11 tardó unos 3 días","icono":"cohete","datos":[{"nombre":"Tierra","icono":"tierra"},{"nombre":"Luna","icono":"luna"}],"fondo":"espacio","dur":5},
 {"tipo":"comparar","titulo":"Y en otros medios…","datos":[{"nombre":"En coche","valor":"5 meses","icono":"🚗"},{"nombre":"En avión","valor":"18 días","icono":"✈️"}],"fondo":"cielo"},
 {"tipo":"tiempo","titulo":"Dos fechas","datos":[{"nombre":"1969","texto":"Primera huella"},{"nombre":"1972","texto":"Última visita"}],"fondo":"noche"},
 {"tipo":"cierre","titulo":"¿Tú irías?","texto":"Cuéntamelo en los comentarios","icono":"cohete","fondo":"espacio"}]}
Devuelve el id de cada escena. Para corregir una: crear_video {"cambiar":"g3","escenas":[{...la escena corregida...}]}
Voz, cada frase con su escena: voz {"frases":[{"texto":"¿Cuánto se tarda en llegar a la Luna?","clip":"g1"},{"texto":"Está a trescientos ochenta y cuatro mil kilómetros.","clip":"g2"}]}
Mejor aun: escribe el guion, llama a "voz" primero y da a cada escena el "dur" que devuelve su frase. Si pone subtitulos, no repitas en la escena lo que dice la voz: pocas palabras o solo el dibujo.

# Receta 2: escena en 3D realista
Una frase suelta da un juguete de cubos. Lo creible sale por capas: medidas reales > silueta > volumen > materiales > lugar > luz de lado > aire (bruma, nubes, vapor) > luces > movimiento > camara > mirar y corregir. Para explicar como es algo por dentro, abrelo: "torno" con "corte":110 en "escenario":"interior".
1. skills {"nombre":"3d-realista"} : metodo completo y ejemplos para copiar (naves, aviones, maquinas y electronica de cerca, dentro del cuerpo, pantallas, cajas transparentes). Leelo siempre antes.
2. escena3d con "probar":[1]. MIRA la imagen que devuelve. Corrige lo peor y prueba otra vez: dos rondas como minimo. Que este viva: el protagonista hace algo, algo responde (polvo, chorro, pulso) y se ven personas si las hay ("astronauta").
escena3d {"nombre":"lunar_viaje","dur":5,"inicio":7,"escenario":"espacio","probar":[1],"objetos":[
 {"forma":"tierra","en":[-6,30,-14],"tam":11,"gira":1},{"forma":"luna","en":[7,42,13],"tam":4.4},
 {"forma":"starship-lunar","patas":false,"motor":true,"en":[-0.6,0,-1],"giro":[8,28,20],"anima":[{"t":5,"en":[0.8,0.6,1]}]}],
 "camara":{"en":[0,-11,0.5],"hasta":[0.8,-10,0.2],"mira":[0,0,0],"lente":42}}
3. La misma llamada sin "probar": hace el video y lo coloca solo en "inicio".
4. Se hacen en cola, de una en una, y se colocan solas. Mientras, haz los textos y el sonido. No las canceles ni las repitas porque tarden.
Lo que este en G1 en ese momento va encima y lo tapa: deja ese hueco libre o pon ahi una escena con "fondo":"transparente" para escribir sobre el 3D.
Si el usuario nombra algo real (un cohete, un avion, un edificio), tiene que reconocerse: ni un cohete cualquiera ni un cubo. Usa la forma hecha si existe; si no, construyela con sus medidas.

# Receta 3: con videos del usuario
buscar_material {"tipo":"video","dias":7} > importar {"rutas":["C:\\\\...\\\\clip1.mp4"]} > mirar {"medios":["clip1"]} >
editar {"nota":"Montaje de los tres clips","operaciones":[{"op":"secuencia","pista":"V1","clips":[{"medio":"clip1","desde":2,"dur":2.5},{"medio":"clip2","desde":0,"dur":3,"entra":{"tipo":"zoom","dur":0.3}}]},{"op":"poner","pista":"G1","inicio":0,"dur":2,"tipo":"texto","texto":"Mi viaje","animacion":{"entra":"subir"}}]} > revelar > ver > revisar
Los campos del clip van sueltos en la operacion, no dentro de "clip". Los tiempos, siempre en segundos.
Si hay varios archivos posibles y no sabes cual, di cuales has encontrado y elige los mas recientes que encajen.

# Receta 4: alguien hablando a camara
buscar_material > importar > limpiar {"medio":"grabacion"} > ver > revisar. "limpiar" ya corta silencios, hace zooms y pone subtitulos.

# Receta 5: grafico a medida
Solo si ningun tipo de "crear_video" sirve. Fondo completo, medidas en var(--u) y movimiento con @keyframes:
editar {"operaciones":[{"op":"poner","pista":"G1","inicio":0,"dur":3,"tipo":"html","html":"<div class='f'><h1>Hola</h1></div>","css":".f{position:absolute;inset:0;display:grid;place-items:center;background:linear-gradient(160deg,#0b1030,#4a1d6b)}h1{font-size:calc(var(--u)*160);animation:e .6s cubic-bezier(.2,.9,.3,1.2) both}@keyframes e{from{opacity:0;transform:translateY(60%) scale(.8)}}"}]}`
