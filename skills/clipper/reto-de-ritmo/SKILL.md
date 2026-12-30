---
name: reto-de-ritmo
description: Videos que son un juego para seguir desde casa con la herramienta "reto". Notas que caen al compas y hay que tocar con los dedos (mano y pulgar) o pisar con los pies (concierto de bloques), por niveles cada vez mas dificiles. Reto de dedos, reto de pies, finger challenge, foot tap challenge, coordinacion, baile, sigue el ritmo.
---

# Reto de ritmo

La persona no mira el video: JUEGA. Lo repite para pasar de nivel, se lo manda a un amigo y dice en comentarios hasta donde llego. Por eso funciona. No hay narrador, ni historia, ni "guion": cualquier voz encima estropea el compas.

"reto" hace el video entero: escribe las notas encima de la cancion, dibuja y lo junta. Tu decides la cancion, el cuerpo, el titulo y los niveles.

## Que elegir
| Piden | cuerpo | Como es |
|---|---|---|
| Dedos, mano, coordinacion, algo para hacer sentado | "dedos" | Una mano grande. Cada carril es un dedo y el pulgar lo toca. Limpio y facil de entender |
| Pies, baile, fiesta, algo mas loco | "pies" | Un concierto de bloques con publico, pantalla gigante, trampas y modo turbo |

Sin cancion, "aire": "dembow" (latino, 104), "electro" (discoteca, 126), "funk" (brasileno, duro, 130).

## Lo que hace que enganche
1. **Se juega desde el primer segundo.** Las notas ya caen con el titulo puesto. Nunca una portada, una cuenta atras ni una explicacion antes. Clipper ya lo hace asi: no le pongas nada delante.
2. **El titulo reta** en 2 o 3 palabras: "Reto de dedos", "¿Aguantas?", "Nadie llega al 4". La instruccion dice QUE HACER, no de que va: "Toca cada dedo con el pulgar".
3. **El nivel 1 lo pasa todo el mundo.** Si falla al principio, se va. Dificultad 1 siempre primero.
4. **Cada nivel anade UNA cosa** y su frase la nombra: "Suma el anular", "Mas rapido", "Cruza los pies".
5. **El susto, hacia la mitad o dos tercios.** Con pies, un nivel "turbo" de 2 compases: es el trozo que se comparte.
6. **Trampas repartidas** (solo pies), de una a tres por nivel desde el 2: "salta" (los dos pies), "dorada" (la nota cambia de carril), "cruza" (un pie al carril del otro), "quieto" (no pisar). La pantalla avisa antes de cada una.
7. **Acaba en alto y preguntando**: "¿Hasta que nivel llegaste?". Los comentarios son la respuesta.

Largo: de 30 a 60 s. Con 4 niveles de 4 compases salen 35-40 s. Para 60 s, sube los ultimos a 8 compases.

## La cancion: siempre hay que elegir una
Es la mitad del video: la gente entra porque la conoce.
1. Si la persona no la dice, proponle TRES (titulo y artista) que esten sonando y peguen con el reto. Buenas para esto: ritmo marcado de 85 a 135 pulsos, estribillo que se canta, golpes claros. Malas: baladas y todo lo que cambie de velocidad.
2. "buscar_material" en su ordenador. Si no esta, pidele el archivo. Clipper no descarga canciones.
3. "importar" y "medio":"id". Clipper le busca el compas, empieza cerca del subidon ("desde":segundo lo cambia; elige el trozo que todo el mundo canta) y pone las notas donde pega. El nombre sale arriba ("cancion").
4. Al acabar te dice en que segundo empieza. Cuentaselo: si al subirlo prefiere poner la cancion desde TikTok o Instagram, tiene que empezar ahi.

Solo si no quiere ninguna, o si es un video automatico y no hay canciones en el ordenador: "aire" (musica hecha por Clipper).

## Orden
1. reto con "probar":true. Mira las fotos: titulo entero, cada nivel con su frase.
2. Igual, sin "probar". Si dice ESPERA, {"seguir":true}: dibujar tarda unos minutos.
3. "ver" en un momento de cada nivel. No lo cortes, no cambies su velocidad y no le pongas otra musica ni efectos encima: se descuadra.
4. "publicacion": en la descripcion, las reglas en una linea cada una, "Etiqueta a quien no aguanta" y la pregunta del final.

## Fallos que ya se han visto
- Poner voz o subtitulos: no se puede seguir el ritmo leyendo.
- Frases largas en los niveles: mientras se juega solo se leen 2 o 4 palabras.
- Bajar la dificultad en un nivel posterior, o empezar por la 3.
- Usar nombres o personajes de un juego o marca conocidos en el titulo. El mundo de bloques es de Clipper.
- Repetir siempre lo mismo: cambia la cancion, "color", titulo y trampas entre un video y otro. El titulo tambien cambia las notas.

## Ejemplos enteros
Con cancion, que es lo normal, cambia "aire" por "medio":"id" (y "desde" si quieres otro trozo).

reto {"cuerpo":"dedos","titulo":"Reto de dedos","instruccion":"Toca cada dedo con el pulgar","aire":"dembow","color":"noche","niveles":[{"nombre":"Nivel 1","frase":"Índice y medio","dificultad":1,"compases":4},{"nombre":"Nivel 2","frase":"Suma el anular","dificultad":2,"compases":4},{"nombre":"Nivel 3","frase":"Ahora entra el meñique","dificultad":3,"compases":4},{"nombre":"Recta final","frase":"Hasta la última nota","dificultad":4,"compases":4}],"final":"¿Hasta qué nivel llegaste?"}

reto {"cuerpo":"pies","titulo":"¿Tus pies aguantan?","instruccion":"Pisa cuando llegue la nota","aire":"funk","niveles":[{"nombre":"Nivel 1","frase":"Sigue el ritmo","dificultad":1,"compases":4},{"nombre":"Nivel 2","frase":"Más rápido","dificultad":2,"compases":6,"trampas":["dorada","salta"]},{"nombre":"Modo turbo","frase":"No pares","dificultad":3,"compases":2,"turbo":true},{"nombre":"Nivel final","frase":"¡Corre!","dificultad":4,"compases":6,"trampas":["cruza","quieto","salta"]}],"final":"¿Hasta qué nivel llegaste?"}
