---
name: video-explicativo
description: Metodo completo para videos explicativos que enganchan (TikTok, Reels, Shorts), en 3D o animados - comienzo, planos, ritmo, luz, sonido y repaso. Leela antes de crear un video que explique algo.
---
# Videos que explican algo y la gente ve enteros

El secreto no es una frase magica. Es un orden: entender, elegir comienzo, dibujar cada plano para la frase que suena, mirar y corregir. Con una sola peticion suelta sale un video de relleno.

## Antes de dibujar: el despiece
Para cada objeto protagonista haz primero la lista de sus piezas, con medida real, material y lo que llevan escrito (metodo en "3d-realista", nivel documental de cerca). El detalle sale de ahi, no de pedir "muy realista".

## 1. El orden
1. **Investiga** ("investigacion"): como funciona de verdad, paso a paso, con la version exacta de cada cosa y su fuente.
2. **Cinco comienzos.** Escribe cinco primeras frases distintas para el mismo video y elige tu la mejor (ensenaselas solo si te pide opciones). Si pide varias versiones, se cambian solo los primeros 3 segundos y el resto sirve igual.
3. **Guion** ("guion"). Repasalo antes de dibujar: cambiar una frase cuesta nada, cambiar un plano 3D cuesta minutos. No pidas permiso: el usuario espera un video, no un guion.
4. **Lista de planos** (punto 3).
5. **Prueba de cada plano** en imagen fija. Miralas todas juntas, en orden y sin leer el guion: ¿se entiende la historia? Lo que no se entienda, se cambia ahora.
6. **Haz los videos**, montalos con la voz, subtitulos y sonido, "ver" y "revisar".

## 2. El comienzo
- La imagen mas fuerte va en el primer fotograma, con algo que ya se esta moviendo. Nada de fundidos, logos ni saludos.
- Ensena algo a medias, imposible de ver en la vida real (el objeto abierto, lo que hay debajo del suelo) o demasiado cerca para reconocerlo. En 1 a 3 segundos se descubre que es.
- La primera frase habla de algo que hace o tiene quien mira, o dice algo que parece falso y es verdad. Cinco moldes para tus cinco comienzos:
  1. Lo que te pasa a ti: "Si metes la mano en agua diez minutos, se arruga."
  2. Lo que crees y no es: "Tu reloj no nota tu pulso. Lo ve."
  3. La escena ya empezada: "A este cable le queda un segundo."
  4. La consecuencia: "Sin este tornillo de dos centimos, el avion no despega."
  5. La comparacion rara: "Cabe mas gente en un vagon de metro que en..."
  Solo si es verdad y lo tienes con fuente.

## 3. La lista de planos
Un plano nuevo cada 3 a 5 segundos: de 5 a 8 en medio minuto. Para cada uno escribe:
| frase que suena | que se ve | que CAMBIA | palabra en la que cambia | camara |
- **Se ve lo que se dice, en ese mismo segundo.** Si la voz dice "se hincha", se hincha. Si un plano solo acompana, sobra.
- **Alterna fuera y dentro.** Fuera: el objeto real en su sitio. Dentro: cortado por la mitad, transparente o muy de cerca. Vuelve fuera al final para cerrar.
- **Una sola cosa cambia a la vez**, y donde ya se esta mirando.
- **Cada cosa, un color**, y lo conserva todo el video. El protagonista, un color vivo que no tenga el fondo.
- Cosas fisicas: nada flota, atraviesa ni aparece porque si. Lo que cae, empieza despacio. Lo que se posa, toca.
- Cuando algo haya que leerlo o entenderlo, la camara casi se para un segundo.
- El ultimo plano se parece al primero, pero ahora se entiende.

## 4. Diez planos que funcionan
1. **Cortado por la mitad.** Termo, motor, volcan, muela: "torno" con "corte":110. Lo mas util para explicar por dentro.
2. **Muy de cerca** con el fondo desenfocado: "escenario":"interior" y "lente":70.
3. **Zambullida.** La camara pasa de lejos a muy cerca: "hasta" junto al objeto.
4. **Tiron hacia atras.** Empieza pegado y descubre lo grande que es todo.
5. **Viaje por un conducto o cable.** "tubo" de "cristal" con "pulso".
6. **Corte del suelo.** Arriba lo que vemos, abajo lo que hay: cajas de "roca" y el objeto enterrado.
7. **Despiece.** Las piezas de un "grupo" se separan con "anima", cada una un poco mas tarde.
8. **Tamano.** Lo desconocido al lado de algo que todos conocen, a la misma escala.
9. **Antes y despues** en el mismo encuadre exacto.
10. **Seguir al objeto** en marcha: "sigue" y "acompana".

## 5. Las palabras que convierten cubos en una foto
"Haz un avion sobre una montana" da cubos. Estas capas, pedidas por su nombre, dan realismo. Valen para "escena3d" y tambien para escribirle a un generador de video (Veo, Kling, Sora, Runway).
| Capa | En un generador de video | En escena3d |
|---|---|---|
| Forma con medidas reales | real proportions, exact model name | "silueta" o "torno" medidos |
| Terreno de verdad | eroded terrain, snow in the gullies | "escenario" |
| Materiales fisicos | PBR materials, worn painted metal, panel lines | "material" |
| Hora dorada | golden hour, low side sun, long shadows | "hora":"atardecer", "sol" bajo |
| Bruma con la distancia | atmospheric haze, distant hills fade to sky colour | "niebla" 0.6 a 1.5 |
| Nubes con cuerpo | volumetric clouds, light through them | "nubes" 10 a 20 |
| Vapor | condensation over the wing, wispy vapor | "vapor" |
| Luces que brillan | emissive lights, small town lights below | "luces", "brillo", "pulso" |
| Muchas copias distintas | instancing: hundreds of varied houses, trees, bricks | "repetir" con "varia" |
| Reflejos en suelo o agua | planar reflections, wet ground | "escenario":"mar" |
| Rayos de luz en el aire | volumetric light, god rays through dust | "aire", "particulas" |
| Chispas y polvo | GPU particles, sparks, embers | "particulas", "polvo" |
| Desenfoque de movimiento | motion blur, 180 degree shutter | sale solo si algo se mueve |
| Color de cine | teal shadows, warm highlights, soft contrast, film grain | sale solo |
| Fondo desenfocado | shallow depth of field, 85mm macro | "camara":{"desenfoque":0.5} |
Orden de una buena peticion a un generador: que es exactamente > que hace > donde > luz > camara y lente > acabado > lo que NO quieres. Una accion por plano. No pidas texto dentro de la imagen: se pone en Clipper.
"Hazlo realista" no sirve en ningun sitio: no dice que falta. Mira la imagen, di que capa de la tabla falta y pide esa por su nombre.
Cambia UNA cosa cada vez que repitas; si cambias cinco, no sabras cual lo arreglo.

## 6. Luz y camara
- Los explicativos que mas se ven son claros: se entienden en un movil al sol. Oscuro solo si la historia es oscura, y aun asi con el protagonista iluminado.
- Fondo tranquilo y frio, protagonista calido, o al reves. Solo lo que la frase necesita.
- La camara nunca esta muerta: siempre un avance lento. Los movimientos rapidos, para los giros del guion.
- El protagonista ocupa del 50 al 70 % del ancho y va algo por encima del centro. Los subtitulos, debajo o arriba, nunca encima de el.
- El acero delante de un cielo liso parece plastico: dale un sitio que reflejar.

## 7. Voz, texto y sonido
- De 2,5 a 3 palabras por segundo; con voz animada, cerca de 4. Frases cortas, presente, numeros como se dicen.
- Subtitulos de 1 a 4 palabras, cambian con la voz. Una palabra destacada por frase como mucho.
- Cada accion suena: un clic, un roce, un golpe sordo. Un "aire" unas 3 decimas antes de cada corte.
- La musica casi no se nota: unos 18 a 20 dB por debajo de la voz. Los efectos, unos 12 por debajo.

## 8. El repaso, plano a plano
Mira las imagenes y busca justo esto:
| Se ve | Arreglo |
|---|---|
| Parece un juguete | formas con curva, "abomba", material con uso, un sitio alrededor |
| Todo gris o turbio | mas luz antes que tocar los colores; sol de lado |
| El objeto esta abajo o es pequeno | camara mas cerca y mas baja |
| Fondo tan nitido como el objeto | "desenfoque" 0.4 a 0.7, o "niebla" |
| Algo flota o atraviesa otra cosa | bajalo hasta que toque |
| No se sabe que es sin leer | empieza el plano mas lejos, o ponlo entero |
| Dos cosas piden atencion | quita una o retrasala |
| El plano no cambia en 2 segundos | falta la accion: vuelve a la lista |
Dos rondas como minimo. Si la imagen no demuestra la frase, cambia el plano, no el texto.

## 9. Que tarda
Una imagen de prueba, segundos. Cada segundo de 3D, alrededor de un minuto o mas segun el ordenador. Por eso se aprueba el guion antes y no se hace el video entero en 3D: tres o cuatro planos en 3D donde hay que ver algo por dentro y "crear_video" para lo demas, tambien los datos: siempre con alguien o algo en marcha, nunca una pantalla de texto. Sin Blender, "crear_video" tiene "corte" y "despiece" (guia "videos-vivos", "Como es por dentro").

## Ejemplo: por dentro (un termo cortado, sobre una mesa)
{"nombre":"termo","dur":4,"escenario":"interior","suelo":-2.2,"probar":[1],
 "objetos":[{"forma":"torno","corte":110,"suave":false,"material":"acero","color":"#b9c2c9","color_corte":"#d9dde2","perfil":[[0.02,-2.2],[0.95,-2.2],[1,-2.1],[1,1.2],[0.6,1.7],[0.6,2.2],[0.5,2.2],[0.5,1.65],[0.78,1.1],[0.78,-1.95],[0.02,-1.95]]},
  {"forma":"torno","corte":110,"suave":false,"material":"agua","color":"#6b3a1c","color_corte":"#4a230f","perfil":[[0,-1.9],[0.74,-1.9],[0.74,0.9],[0,0.9]]}],
 "camara":{"en":[2.2,-9,2.2],"hasta":[1.4,-8,1.8],"mira":[0,0,0.1],"lente":50}}

## Ejemplo: luz que viaja por un cable en el fondo del mar
{"nombre":"cable","dur":4,"escenario":"submarino","suelo":-1,"probar":[1],
 "objetos":[{"forma":"tubo","puntos":[[-6,3,-0.1],[-2,0.6,0],[1,-0.4,0],[5,-3,-0.1]],"radio":0.22,"material":"cristal","color":"#dfe8f0","pulso":{"n":6,"color":"#ff3d6e"}},
  {"forma":"particulas","en":[0,-2,1.5],"zona":[9,7,4],"n":200,"radio":0.012,"brillo":0.6}],
 "camara":{"en":[-3.5,-8,2.6],"hasta":[-2.5,-7.5,2.2],"mira":[0.5,1,0],"lente":35,"desenfoque":0.2}}
