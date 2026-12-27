---
name: video-shotcraft
description: Mas de cien planos, entradas de texto, movimientos de camara y transiciones con sus tiempos exactos. Leela para elegir como se mueve cada escena y que no sean todas iguales.
---
# Planos de Video Shotcraft, para usarlos en Clipper

Fichas de Video Shotcraft (Vincentwei1021, licencia Apache 2.0; ver LICENSE). Esta portada y la seleccion son de Clipper; las fichas van sin cambios. Estan en chino: lee la tabla de fases (动作阶段), los parametros (参数表) y los fallos conocidos (已知坑). "f" son fotogramas a 30 por segundo: 12f = 0,4 s.
Las fichas nombran "demos/..." y Remotion: en Clipper no estan. Aqui se hacen con "crear_video", con html y @keyframes ("editar", tipo "html"), con "escena3d" o con las claves de "encaje".

## Como usarlas
1. Con el guion hecho, elige de 3 a 5 planos distintos para todo el video, no uno por frase. El resto, sencillo.
2. Lee solo esas fichas: skills {"nombre":"video-shotcraft","archivo":"planos/typography/flying-words.md"}.
3. Pasa los tiempos a segundos y copia el ritmo (cuanto tarda, cuando frena, cuanto se queda quieto), no el dibujo.
4. Mira el resultado con "ver" en el momento de mas movimiento y en el reposo.

## Que elegir
| Quieres | Ficha | Que se ve |
|---|---|---|
| Abrir con fuerza | opening/fracture | Trozos que se juntan en una imagen y luego estallan |
| | opening/text-as-mask | Una palabra enorme por la que se ve el video; la camara entra por ella |
| | opening/stroke-segment-build | Trazos sueltos que de golpe forman la palabra |
| | opening/icon-field-colorize | Un campo de iconos grises que se enciende en color |
| | opening/crane-rise-reveal | Empieza pegado a un detalle y sube hasta verlo todo |
| | rhythm/trailer-grammar-moves | Tres planos rapidos, un silencio en negro y el titulo |
| Texto con vida | typography/typewriter-moves | Escribe una palabra floja, la borra y pone la buena |
| | typography/type-rhythm-sync | Las palabras se encienden al decirlas |
| | typography/pill-slot-cycle | Cambia solo la ultima palabra, como una tragaperras |
| | typography/flying-words | Palabras que pasan volando junto a la camara |
| | typography/marker-underline-title | Subrayado de rotulador en la palabra clave |
| | typography/title-demote-to-label | El titulo encoge y queda de etiqueta |
| | typography/outline-word-fill | Palabra hueca que se llena de golpe |
| Ensenar datos | data/chart-live-moves | Graficas que se mueven y se salen del marco |
| | data/gauge-readout-moves | Aguja que barre y cae en el valor real |
| | data/timeline-travel | Viaje por una linea del tiempo |
| | data/before-after-slider-scrub | Antes y despues con una barra: latigazo y vuelta lenta |
| Mover la camara | camera/crash-zoom-punch | Acercamiento seco al detalle, con rebote o golpe |
| | camera/space-camera-moves | Pieza que se abre por capas; bajada de dron |
| | camera/tension-camera-moves | Congelar y rodear; alejarse hasta dejarlo solo |
| | camera/depth-layer-moves | Capas a distinta velocidad |
| | camera/overhead-camera-moves | De vista desde arriba a de frente |
| Dar un golpe | effects/impact-feedback | Parada, numero y fogonazo de dibujo animado |
| | effects/slam-entrance-moves | Algo cae y sacude lo de al lado |
| | effects/scan-bracket-sweep | Marco y luz que recorren un documento |
| | effects/spotlight-sweep-moves | Todo a oscuras y un foco que descubre |
| Cambiar de escena | transition/circle-match-iris | De un circulo a otro circulo igual |
| | transition/transition-hidden-cut | Corte escondido tras algo que pasa |
| | transition/transition-travel | Entrar por el hueco de una letra |
| | transition/line-carry-transition | Una linea sale de una escena y dibuja la siguiente |
| | transition/bottom-push-stack-wipe | Bloques de color que empujan desde abajo |
| | transition/shot-transitions | Latigazo, empujon o pasar por una ventana |
| Marcar el ritmo | rhythm/speed-ramp-freeze | Congelar para senalar y seguir |
| | rhythm/rhythm-interrupt-moves | Tres saltos de cerca en cerca |
| | rhythm/panel-grid-moves | Vinetas de comic que se cierran en una |
| | rhythm/beat-cut-moves | Cortes a golpe de musica |
| Hacer aparecer cosas | ui-entrance/deck-deal-flyin | Cartas repartidas cada vez mas rapido |
| | ui-entrance/integration-hub-map | Un centro y sus conexiones que se encienden |
| | ui-entrance/draw-svg-trace | Un trazo que dibuja el contorno |
| | ui-entrance/list-stack-press | Fichas que caen y aplastan el monton |
| Acabar | outro/ui-to-brand-morph | Lo que habia se convierte en el logo |
| | outro/outro-group-photo-launch | Todo lo que ha salido vuelve para la foto |
| | outro/ui-strip-away-outro | Se va quitando todo hasta dejar una cosa |

## Reglas que mas se notan
- La velocidad sale de acelerar y frenar, no de ir deprisa todo el rato. Nada se mueve a velocidad constante.
- Lo que hay que recordar se queda quieto un segundo entero. La primera version casi siempre va demasiado rapida.
- Un gesto fuerte y una pausa. Si todo golpea, nada golpea.
- El sonido cae en el fotograma del golpe, no en el comienzo del movimiento.

Mas a fondo: "aesthetic-rules.md" (lo que delata un video barato), "sound-design.md" (que sonido para cada gesto) y "music-beat-sync.md" (cortar con la musica).
