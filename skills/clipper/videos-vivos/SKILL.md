---
name: videos-vivos
description: Como hacer videos que parecen una pelicula corta y no un PowerPoint. Une idea, guion, planos en 3D, 20 estilos, voz, sonido y repaso. Leela antes de cualquier video desde cero.
---
# Videos vivos: el metodo entero

Un video parece un PowerPoint cuando su esqueleto es el de una presentacion: titulo, lista, dato, cierre. No se arregla con transiciones ni con otra plantilla. Se arregla cambiando la pregunta: no "¿que pone aqui?" sino **"¿quien hace que, donde, y que se tuerce?"**.

## Las seis leyes
1. **Alguien quiere algo.** Un protagonista con nombre, siempre con la misma ropa y el mismo pelo, metido en un problema desde la primera frase.
2. **Se ve, no se explica.** Si la voz dice "se arruino", la imagen es la explosion, no la palabra "ruina". Prueba: quita el sonido. ¿Se sigue entendiendo la historia?
3. **Ninguna pantalla de texto, nunca.** Ni lista, ni titulo, ni cierre con letras: es el segundo en que la gente se va. Si el video empieza con personajes, sigue con personajes hasta el ultimo fotograma. El dato va DENTRO de la escena (abajo, "Un dato sin parar la pelicula").
4. **Cada escena cambia tres cosas**: el sitio, la accion y el tamano del plano. Clipper ya corta y mueve la camara cada dos segundos; tu pones sitio y accion.
5. **Una cosa cruza todo el video.** Un objeto (una moneda, un cohete, un perro) sale en casi todas las escenas y al final significa otra cosa. Es lo que cose las escenas entre si.
6. **Un solo estilo.** Mezclar estilos es lo que mas delata a un aficionado.

## Cinco frases que se cumplen en cada escena
Repasalas al escribir la lista de planos y otra vez al mirar "ver":
1. **La accion ya ha empezado.** Nadie "esta" en un sitio: ya corre, ya cae, ya discute. Quita el segundo en que alguien se prepara.
2. **Algo cerca, algo en medio y algo al fondo.** Clipper asoma solo hojas, rocas o publico pegados a la camara; tu pon a quien actua en medio y una cosa grande con "donde":"fondo".
3. **Que se note el material.** Elige el estilo por como se tocaria (plastilina con huellas, papel, madera) y dale "material" a la cosa importante.
4. **La camara nunca se queda quieta.** Lo hace Clipper. No pongas "camara" salvo que quieras un plano concreto.
5. **La luz cuenta la hora.** Pon siempre "hora" y que cambie cuando cambia la historia: de noche con un "faro", una "farola" o "fuego" que alumbre.

## Lista de trucos, pasos o errores
Un formato que se guarda y se comparte. Por cada punto:
1. **El numero gigante**: {"cosas":[{"cosa":"numero","texto":"1","color":"#2f9bf0"}],"bocadillo":"Empieza con la *accion*"}. Cada numero, en otro sitio y con otro color. En el bocadillo, hasta 12 palabras y solo una o dos entre asteriscos.
2. **"sello":"sin"**: como sale mal. Escena gris, parada y muda. Corta: menos de 2 s.
3. **"sello":"con"**: justo despues, el mismo sitio, la misma gente y la misma "camara", cambiando solo lo que explica el truco. Vuelve el color de golpe.

El cambio tiene que verse sin sonido. No hace falta en todos los puntos: en dos o tres, y los demas con una escena normal. Con "rotulo" cambias la palabra del sello ("Antes", "Con sal"). No acabes con una lista de repaso: acaba con todos los personajes juntos haciendo a la vez lo que han aprendido, y una pregunta en la voz.

## Un dato sin parar la pelicula
| Hay que ensenar | Se hace asi, con alguien al lado |
|---|---|
| Una cifra | {"cosa":"numero","texto":"200.000"} sobre su cabeza, y la unidad en "rotulo" |
| Dos cosas enfrentadas | dos cosas a los lados, cada una con "etiqueta":"Tigre: 260 kg", y alguien en medio |
| Varias cantidades | varias {"cosa":"columna","alto":0.4,"etiqueta":"Paris: 330 m"} (la mayor, "alto":1) |
| Una fecha | un "cartel" con el ano, y la ropa y el sitio de esa epoca |
| Algo que avanza | "contador":{"de":0,"a":4000,"unidad":"m"} arriba del todo: corre durante TODO el video, y en cada escena "contador" dice por donde va |
| Las fases de un proceso | "progreso":true y, en cada fase, una pregunta de 2 a 4 palabras en "rotulo" ("¿Que lo mueve?") |
| Que hay dentro | "corte" (capas) o "despiece" (piezas): mira "Como es por dentro" |

## Como es por dentro
Lo que mas se comparte de los videos que explican: ensenar lo que nadie puede ver.
- **Corte.** Algo cortado por la mitad, con sus capas, y una cosa que entra: {"cosa":"corte","capas":["piel","grasa","musculo","hueso"],"entra":"flecha","hasta":"musculo"}. Vale para la piel, el suelo, una carretera, un cable o una hamburguesa. Entran: flecha, aguja, clavo, taladro, raiz, gota, rayo. Con "fase" cuentas la historia entera en el mismo sitio, una escena por fase: "entra" (se clava), "dentro" (ya esta, llegan las celulas), "sale", "tapa" (las plaquetas lo cierran), "limpia" (globulos blancos) y "cura" (el hueco se cierra con fibras). Por fuera, {"cosa":"pierna","entra":"flecha","fase":"dentro"} y, al final, {"cosa":"pierna","fase":"cura"} (vendada).
- **Despiece.** La maquina se abre, cada pieza sale con su nombre y se vuelve a montar: {"cosa":"despiece","piezas":[{"pieza":"carcasa","etiqueta":"Carcasa"},{"pieza":"iman","etiqueta":"Iman"},{"pieza":"engranaje","etiqueta":"Engranajes"}]}. De 3 a 6 piezas, en su orden real. En "estudio" y sin nadie; pide 4 s o mas.

El orden que funciona:
1. **Empieza cuando ya ha pasado.** La flecha ya esta clavada, el taladro ya gira. Primer plano, sin presentar nada.
2. **Entra.** Corte o despiece en el segundo 3 o 4.
3. **Una pregunta corta por fase** en "rotulo", y la respuesta se VE. Una pieza cada vez.
4. **Todo junto otra vez**, ya entendido, funcionando mas rapido.
5. **Vuelve al primer plano**: el ultimo fotograma encaja con el primero y el video se repite solo.

**Sigue a una sola cosa.** Otra forma de explicar algo enorme (internet, un paquete, la sangre): elige una cosa pequena (una foto, una gota, una moneda) y no la sueltes en todo el viaje. Sale en todas las escenas, cambia el sitio, y un "contador" dice cuanto lleva. Empieza por el dato que no cuadra y termina en quien la recibe.

## El orden
1. **Idea.** Si no te la dan, "ideas". Tiene que caber en una frase que sorprenda.
2. **Datos.** "investigacion", con su fuente. La mejor historia es la que ademas es verdad.
3. **Guion.** skills {"nombre":"guion-que-engancha"}. La herramienta "guion" lo examina: hasta que diga AL NIVEL no se graba la voz. Una frase acabada por escena, de 8 a 20 palabras.
4. **Lista de planos.** Antes de llamar a "crear_video", escribela entera (abajo).
5. **crear_video**, todo de una vez.
6. **ver** todas las escenas y **revisar**. Cambia las dos mas flojas con "cambiar". Siempre hay dos.

## La lista de planos
Una linea por escena, con las palabras exactas de la voz. Si no puedes rellenar "que cambia", la escena sobra.

| s | Voz (exacta) | Sitio y luz | Quien hace que | Objeto que cruza | Que cambia |
|---|---|---|---|---|---|
| 0-3 | "Este hombre compro dos pizzas por seiscientos millones." | habitacion, noche | Leo escribe | 🍕 delante | nos enteramos de la locura |
| 3-6 | "Y ese dia le parecio un chollo." | cocina | Leo celebra, confeti | 🍕 en la mano | el no lo sabe todavia |
| 6-9 | "Pago con una moneda que no valia nada." | datos | Leo senala | monedas, crecen | aparece el culpable |

## Con que cuentas
- **Sitios:** pueblo, ciudad, campo, bosque, playa, mar, submarino, montana, desierto, habitacion, oficina, aula, laboratorio, cocina, luna, espacio, datos (dentro de un ordenador), estadio, cancha (baloncesto), senado y coliseo (Roma), ring y estudio (fondo limpio, para objetos).
- **Luz y tiempo:** dia (alegre), atardecer (final, nostalgia), noche (misterio, peligro), gris (tristeza). Lluvia para la caida, nieve para el silencio, niebla para lo desconocido, chispas para la tension.
- **Acciones que cuentan:** corre (prisa), asustado, empuja (esfuerzo), trepa (superacion), cae (fracaso), mira-arriba (asombro), celebra, piensa, baila, duerme, flota. "habla" y "explica" son lo ultimo que se elige: no cuentan nada.
- **Que pase algo:** temblor, explosion, destello, confeti, humo, rayo. De uno a tres por video, justo en la palabra que golpea ("cuando", en segundos dentro de la escena). Si los pones en todas, no golpea ninguno.
- **Cosas:** las de la lista o cualquier emoji. "mueve" les da vida: cae, crece, tiembla, pasa, sube, se-abre. "texto" escribe en carteles, moviles y pantallas. Un objeto raro se hace con "torno" (perfil) o "tubo" (puntos).
- **Algo sobre la cabeza** (nube, bombilla, corazon): "en":[0,0.1,2.15] con "tam" 0.5 y "camara":["general"]. Mas alto se sale del cuadro. **Algo pequeno al lado** (una taza): "tam" 0.35; con "donde":"delante" tapa a la persona.
- **Escala:** "tam" cambia el sentido. Una moneda de tam 4 junto a una persona es un problema enorme.
- **Que se vea de lo que hablas.** Si la frase va de una cosa (un agujero, un cartel, un zapato), pon "camara":["general"] o ["dron"]: sin decirlo, con una persona en la escena la camara se va a su cara y la cosa no sale. Lo enorme se ensena primero desde arriba, de dia y con gente alrededor. Con "clima":"niebla" lo que esta lejos desaparece. La cosa "torre" es la Torre Eiffel; el pueblo ya trae su torre con reloj.
- **Dos personajes** dan drama gratis: uno corre y otro duerme; uno celebra y otro mira asustado.

## Que estilo
Si la persona lo dice o lo eligio en la ventana Estilos (sale en "estado" como dibujo_elegido), ese. Si no, no lo pongas, o elige por lo que se cuenta:

| Para | Estilo |
|---|---|
| Historias, curiosidades, humor | dibujos, goma, plastilina, inflado, bloques |
| Drama, dinero, crimen real, tecnologia | cine, nocturno |
| Accion, retos, deporte | comic, atleta |
| Objetos y maquinas por dentro, montar algo | macro (herramienta "por_dentro", guia "por-dentro-3d") |
| Cuerpo, piel, heridas, volcanes, tuberias | esquema (herramienta "esquema", guia "por-dentro") |
| Datos curiosos con personajes | pixel |
| "En este pueblo...", cuentos inquietantes, superpoderes, inventos por piezas | barrio (munecos de cajas en un pueblo gastado, luz de pelicula, vecinos) |
| Internet, espacio, dinero, viajes de algo pequeno | nocturno (azul noche y dorado) |
| Una vida, una hazana, un heroe pequeno, emocion | ilustrado (cuento de cine) |
| Como funciona una maquina, pruebas a lo bestia, humor | soleado (dibujo plano a pleno sol) |
| Anecdotas de trabajo, jefes, inventos, enredos | muneco (cara blanca sobre mundo de verdad) |
| Ciencia, "como funciona" por dentro | la herramienta "esquema" (skill "por-dentro") |
| Historia antigua, leyendas | grabado, ukiyo, vidriera, acuarela, oleo |
| Nostalgia, anos 80, 90 y 2000 | vhs, retro, pixel, archivo |
| Noche, musica, futuro | boceto (neon), sombras, termica |
| Deporte, combates, records, cuerpo humano | atleta |
| Negocios, marca, explicacion limpia | linea, riso, maqueta |

Cada estilo trae su propio personaje: no cambia solo la pintura, tambien el cuerpo, la cara y como se mueve. Elige por el personaje que pide la historia:

- **barrio** ("En este pueblo"): munecos de cajas (cuerpo cuadrado, brazos y piernas gruesos, cara pequena y sosa) con tela, pelo y casas que parecen de verdad, y luz de pelicula. Un color fuerte por personaje ("ropa") y siempre el mismo; "peinado":"revuelto" para el protagonista. En la calle salen 4 vecinos solos: cambialos con "vecinos" (0 a 8), "vecinos_hacen" ("quieto", "mira-arriba", "corre") y "vecinos_cara"; todos quietos a la vez da mucho miedo. Para volar: "hace":"flota" y la altura como tercer numero, "en":[0,-1,2.5]; el lugar "nubes" es estar encima de ellas. Para un gigante: "talla":5 en el reparto y ponlo lejos, "en":[0,-13], con vecinos delante que den la medida. "cielo":"mar" pone el oceano arriba, con una ballena; "cielo":"#6b3a1c" tine el cielo y la luz: guardalo para el momento en que todo cambia. Quien manda, grande antes de segundo y medio; 3 o 4 sitios y se vuelve a ellos; la cara normal casi siempre, que de ahi sale la gracia; de susto, dos en todo el video. Una luz por sitio: noche azul fuera, naranja dentro. Las cosas de mano, pequenas ("tam" 0.3 a 0.6): un reloj o una taza de "tam" 1 mide como una persona.
- **goma**: anos 30, brazos de manguera, guantes, ojos de tarta. Humor y musica. **dibujos**: cabezon de ojos grandes. **plastilina**: rechoncho con ojos saltones. **inflado**: globo brillante, tierno.
- **comic**: heroe musculoso. **atleta**: cuerpo de deportista con el musculo marcado, contorno oscuro con filo dorado y publico detras; quien boxea sale en calzon y guantes. **cine**: proporciones humanas.
- **papel, riso, vidriera, sombras**: figuras planas articuladas, siempre de cara a la camara. No uses "espalda" ni "orbita".
- **linea, pizarra, plano**: monigote de palitos. **boceto**: tubos de neon. **holograma**: cuerpo de facetas.
- **ukiyo**: kimono y mono. **grabado, archivo, oleo**: ropa de epoca. **acuarela**: abrigo y bufanda de cuento.
- **nocturno**: todo azul noche y lo importante dorado: pon la cosa que se sigue en amarillo o con "material":"luz"; de noche salvo que pongas "hora".
- **ilustrado**: cabezon de piernas cortas, mofletes y cinturon, atardecer calido, vineta y motas de luz. Pon algo enorme delante o al lado ("tam" 3 o 4) para que se vea pequeno, y acaba en el mismo sitio donde empezo. **soleado**: vecino de nariz gorda, contorno negro y colores lisos; sigue el mismo objeto todo el video y abrelo con "corte" o "despiece". **muneco**: cabeza blanca enorme, brazos y piernas de alambre y peto; el mundo lleva luz de verdad. Dale a cada uno un gorro o una ropa distinta y que reaccionen: susto, enfado, celebracion.
- **ladrillos**: figura de piezas, rigida. **maqueta**: peon de juego que va a saltitos. **retro**: heroe anguloso.

Para que se note, cambia de estilo entre partes de la historia (el pasado en grabado, el sueno en acuarela), no en cada escena.

Con estilos de linea (pizarra, linea, plano, holograma, grabado) usa menos cosas por plano: todo son contornos y se amontonan.

**De cada referencia, una cosa.** Quien copia un solo video acaba con el mismo video que todos. Si te dan varios, pregunta o decide que coges de cada uno ("de este el ritmo, de este los rotulos, de este el color") y escribelo en una frase antes de empezar.

**Copiar un estilo que gusta:** con "referencia" mira el ritmo y los colores; skills {"nombre":"design-dna"} para describirlo con palabras. Pasa los colores a la ropa del reparto, a las cosas y a "color". Se copia la forma de contar, nunca los personajes ni las marcas.

## Cuando piden "mas realista", "mas pro", "mas vivo"
Esas palabras no dicen que cambiar, y si las repites sale lo mismo con mas cosas. Traducelas a UN cambio con nombre, hazlo, mira con "ver" y sigue con el siguiente. Uno por ronda: asi sabes cual ha servido.

| Dicen | Cambia, en este orden |
|---|---|
| "Mas realista" | "dibujo" cine > "hora":"atardecer" o "noche" > "clima":"niebla" (lo lejano se pierde) > menos cosas y mas grandes > el protagonista, en "escena3d" si hay Blender |
| "Mas de cine" | un plano general y luego un primer plano > luz de lado ("atardecer") > "clima":"chispas" > algo delante de la camara ("donde":"delante") |
| "Mas vivo" | otro verbo en "hace" > algo que responda en "pasa" > "mueve" en las cosas > "clima":"viento" |
| "Parece barato" | quita tarjetas > un solo estilo > menos cosas por plano > menos sucesos |
| "Mas ritmo" | tacha frases > otro plano o accion nueva, en el mismo sitio > el golpe en la palabra que pesa |
| "Mas divertido" | ensena la frase al pie de la letra, exagerada: si "le llueve encima", le llueve dentro de casa |

La imagen no espera a la voz: lo que pasa cae justo en su palabra o un pelo antes, nunca despues.

## Sonido
- **La voz tiene que sonar a lo que se cuenta.** La de siempre es "animada": rapida y con subidas. "euforica", para los cuentos de "En este pueblo" y el humor. "intriga", para un misterio que se va abriendo. Solo para algo triste o muy serio, "animo":"tranquila". Y cambia de voz: "voz" es quien narra (que pegue con quien cuenta: "ximena", "rodrigo"), y "dice":"Ana" en una escena hace que esa frase la diga Ana. Una voz apagada sobre una pelea hace que la gente se vaya.
- Con voz animada escribe para ella: exclamaciones donde pega el golpe, y una frase corta despues de una larga ("Y cae."). Nunca varias cortas sueltas seguidas: suena a telegrama y no se entiende. Que no haya dos frases seguidas igual de largas.
- La voz sale sola. Escribe como se habla: frases cortas, numeros con letra si suenan raro, una coma donde quieras una pausa.
- Los efectos salen solos segun lo que pasa (tambien en cortes y despieces). No anadas mas de uno por escena. Con estilo pixel, los "efecto:juego-..."; con maquinas, "efecto:mecanico-...".
- Un efecto se coloca por donde EMPIEZA A OIRSE, en el fotograma del golpe, y cuenta de que esta hecha la cosa: metal, madera, tela, agua. Si ninguno pega, silencio. Para una grabacion de verdad, "sonidos". El repaso entero del sonido: skills {"nombre":"sonido-que-se-siente"}.
- La musica entra sola y baja con la voz. En una caida o revelacion, medio segundo sin nada pesa mas que un golpe.

## Cuando ir mas alla
- **Blender puesto y un objeto real de cerca** (producto, nave, maquina): uno o dos planos con "escena3d" (skills "3d-realista"). El resto, "plano".
- **Formulas y curvas:** tipos "funcion", "ecuacion", "circulos".
- **Ideas de planos y transiciones:** skills "video-shotcraft". **Curvas y tiempos:** "motion-design" y "motion-principles".
- **Una animacion de texto o de datos a medida:** clip html solo con CSS (skills "css-native").
- **La persona quiere un video hecho con codigo** y tiene Remotion: su skill. **Una web real como material:** si tu programa tiene navegador (Playwright), haz la captura e "importar".

## Repaso, mirando las imagenes de "ver"
1. ¿El primer fotograma, sin sonido, hace que pares? Si es alguien de pie hablando, cambialo.
2. ¿Hay dos escenas seguidas con el mismo sitio o la misma accion? Cambia una. Pero el sitio nuevo tiene que tener sentido en la historia: un entrenador habla en el ring, en casa o en la calle, no en la playa ni en la montana. Si no se te ocurre un sitio logico, repite y cambia la camara.
3. ¿Alguna escena es solo texto, o el final son letras? Conviertela en plano: alguien haciendo algo.
4. ¿El objeto que cruza esta en el primer y en el ultimo plano?
5. ¿Algo tapa la cara, el subtitulo o el dato?
6. ¿La ultima imagen responde a la primera?
7. ¿Se puede entender mal? Mira cada objeto como si no supieras que es: una cuerda sola colgando, una bandera que es de otro pais, un arbusto cortado que parece una bola. Si hay que explicarlo, cambialo o quitalo.
8. ¿Alguna cabeza, cara o cartel cortado por el borde? ¿Algo tan cerca de la camara que solo es una mancha?

## Deporte y anime

**Combate (boxeo, artes marciales).** Lugar "ring", dos personas con "hace":"boxea" (se colocan solas frente a frente y golpean por turnos) y dibujo "atleta". Molde que engancha: una pregunta que se contesta mirando ("¿de que pais es? mira como se planta"), tres a cinco casos cortos, cada uno con su rasgo y su numero, y el mas raro al final. El dato va en grande en pantalla y cada golpe suena. Cambia de camara en cada caso: general, bajo, orbita. Golpes con impacto, en "pasa", en el segundo justo de la palabra que lo cuenta:

| "que" | Que se ve | Cuando usarlo |
|---|---|---|
| golpe | fotograma de dos tintas, estrella, anillo, camara lenta y cabeza hacia atras | uno o dos por escena; en racha (cada 0,3 s) para una cuenta que sube |
| radiografia | todo eso, y el rival se vuelve azul con el esqueleto y el hueso golpeado en rojo | una vez por video, en el dato que duele ("al higado"); "zona":"cuerpo" o "cabeza"; pide 2 s |
| cristal | el puno viene hacia la camara y la rompe | gancho o cambio de caso; una sola persona, "hacia":"camara" |
| ko | cae al suelo despacio | el final; pide 2 s |

"a" es quien lo recibe. Ejemplo: {"lugar":"ring","dibujo":"atleta","quien":[{"quien":"Rayo","hace":"boxea"},{"quien":"Toro","hace":"boxea"}],"pasa":[{"que":"radiografia","cuando":1.2,"a":"Toro","zona":"cuerpo"}],"voz":"..."}. Valen en cualquier estilo y tambien para un balon, una caida o un choque. No mas de tres fogonazos por segundo: molesta y puede hacer dano. Gente inventada: ni nombres, ni caras, ni marcas de boxeadores reales salvo que el usuario los pida.

**Deporte (futbol, NFL, baloncesto).** Futbol y NFL: lugar "estadio" y las cosas "balon", "balon-americano", "porteria" y "trofeo". Baloncesto: lugar "cancha" (ya trae canasta y gradas) y la cosa "balon-baloncesto". A cada jugador ponle en "reparto" su "dorsal" y el color de su equipo en "ropa" y "pantalon". Cuenta una jugada, una regla rara o una cuenta (velocidad, distancia, tiempo de reaccion), no un resumen. Nunca escudos, camisetas ni caras de jugadores reales: colores inventados. Orden de una jugada: plano general del campo, primer plano de la cara, balon en "detalle", golpe, y un plano entero para ver el resultado.

**Una jugada por dentro.** Molde que engancha: di el final raro en la primera frase ("se tiro al lado equivocado y la paro"), "imaginate que eres el" con dos salidas y lo que pasa en cada una, los metros o las decimas en grande, la decision, el "golpe" en el instante clave, y cierra con una cuenta que se ve ("de diez veces, nueve entran").

**Antes y despues.** Para contar una mejora, la misma escena y la misma camara de principio a fin, y que cambie una sola cosa cada vez, con su palabra en pantalla. Algo que suba a la vez (un puesto, un contador) hace que se queden hasta el final.

**Anime.** Diseno propio, jamas un personaje conocido. La fuerza sale del tiempo, no del dibujo: preparar despacio, golpear en un instante y aguantar la pose. En el golpe, "golpe" (lleva el fotograma de impacto y la camara lenta) y despues medio segundo quieto. Un golpe grande por video: si todo es golpe, nada lo es.

## El sonido se ata al dibujo

- Cada sonido sale del mismo segundo que lo que se ve. Si mueves la escena, mueves su sonido.
- **Jerarquia**: voz, luego el golpe principal, luego lo que se mueve, y al fondo la musica. Lo pequeno, casi inaudible.
- Una sola subida larga por video, y acaba justo en el golpe. Antes del golpe, un hueco de silencio.
- Dos o tres materiales por video (madera y papel, metal y agua) y nada mas. Elige que NO va a sonar.
- No digas que algo "suena bien": di lo que has medido.

## Lo que no esta en la lista, se inventa
"inventos" (arriba en "crear_video"): {"guitarra":[{"forma":"cilindro","tam":[0.9,0.2,0.9],"en":[0,0.5,0],"giro":[90,0,0],"color":"#b5651d"},{"forma":"cilindro","tam":[0.68,0.2,0.68],"en":[0,1.05,0],"giro":[90,0,0],"color":"#b5651d"},{"forma":"caja","tam":[0.14,1,0.08],"en":[0,1.75,0.06],"color":"#3a2415"}]} y en la escena "cosas":[{"cosa":"guitarra"}]. Primero la silueta, despues dos o tres detalles que la delatan. Miralo con "ver": si no sabrias decir que es, le faltan detalles o le sobran piezas.
