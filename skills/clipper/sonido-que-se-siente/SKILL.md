---
name: sonido-que-se-siente
description: Que efecto va en cada momento, a que volumen y en que fotograma, con los sonidos que ya trae Clipper. Leela antes de tocar el sonido de un video o si dicen que suena falso, vacio o cargado.
---
# Sonido que se siente

"crear_video" ya pone voz, musica y un efecto por golpe. Esta guia es para el repaso: quitar lo que sobra, poner lo que falta y dejarlo en su sitio. No hace falta instalar nada.

## En este orden
1. **escuchar** el video: donde hay voz, donde silencios, donde golpes de musica.
2. Apunta los golpes que se VEN: contacto, aparicion, caida, giro de la historia. De tres a seis en 30 segundos. Lo demas, sin efecto.
3. Para cada uno elige por la materia de la cosa, no por el nombre bonito.
4. Colocalo con "editar" ("importar" con "efecto:nombre" y luego "poner" en una pista de audio). El sonido EMPIEZA A OIRSE en el fotograma del contacto. Los que suben ("subida", "tension", "cine-abre") ACABAN en el.
5. "escuchar" otra vez y **revisar**. Si la voz no se entiende, baja el efecto, nunca subas la voz.

## Que va con que
| Se ve | Sonido |
|---|---|
| Punetazo, patada, choque de cuerpos | real-punetazo; en el golpe bueno, real-puno-grave |
| Flecha, clavo, algo que se clava | real-ballesta y, al llegar, real-clavada |
| Cristal que se rompe | real-cristal |
| Agua, salto, gota | real-salpica, gota, gota-suave, burbuja |
| Maquina, tapa, pieza que encaja | mecanico-abre, mecanico-encaja, mecanico-suelta, real-taladro, motor |
| Publico, victoria | real-publico, platillo |
| Algo entra o cruza | aire, aire-grave, roce, barrido-corto |
| Aparece un dato o una etiqueta | pop, toque, clic, sello |
| Acierto, fallo, premio | juego-logro, juego-fallo, juego-premio (solo con estilos de juego) |
| Revelacion | medio segundo de silencio y golpe-grave o cine-encaja |
| Misterio que crece | tension, tension-oscura |

Si no hay ninguno que pegue, "sonidos" busca grabaciones de verdad que se pueden usar. Si tampoco, silencio.

## Volumen ("volumen", en dB: 0 es como viene, negativo es mas bajo)
- Voz: manda siempre. La musica ya baja sola debajo de ella.
- Golpe principal: -7 a -5. Efectos normales: -12. Pequenos: -18 a -15. Ambiente: -28 a -22.
- Dos efectos a la vez: uno grave y otro agudo, y el segundo 6 dB por debajo.
- El mismo efecto dos veces seguidas canta: cambia de variante o baja la segunda.

## Fallos que se notan
- Un barrido en cada corte. Ponlo solo cuando cambia el sitio o el tiempo.
- El sonido llega tarde. Mejor un fotograma antes que uno despues.
- Un efecto encima de la palabra que pesa. Muevelo al hueco de despues.
- Todo al mismo volumen: si todo golpea, nada golpea.

## Para ir mas alla
skills {"nombre":"real-sound"} (hacer la banda sonora de principio a fin) y skills {"nombre":"real-sfx"} (elegir el sonido por momento). Coge su criterio. Sus programas necesitan Python y una carpeta de sonidos de la persona: no los uses dentro de Clipper ni pidas que instale nada.
Di con sinceridad que no oyes: has medido y colocado. Que la persona lo escuche antes de publicar.
