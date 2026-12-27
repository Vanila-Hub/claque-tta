---
name: 3d-realista
description: Como hacer escenas 3D que parezcan de verdad en Clipper con escena3d. Leela antes de cualquier escena en 3D.
---
# 3D que parece de verdad

Con una frase suelta sale un juguete de cubos. Lo que hace creible una escena son capas, puestas en orden. No te saltes ninguna.

## Las diez capas
1. **Cual es y como es.** Que version exacta aparece en ese momento de la historia y en que se distingue (sin alas, blanca, con patas...). Busca una imagen o descripcion oficial. Si el objeto existe, busca sus medidas y sus piezas antes de dibujar (web o lo que sepas seguro): largo, ancho, alto, angulo de las alas, cuantos motores. Elige una escala y escribela: "1 unidad = 5 m".
2. **Silueta.** Es lo primero que reconoce el ojo. Saca el contorno en 8 a 20 puntos medidos, no a ojo. Todo lo redondo, con "torno"; lo plano o con alas, con "silueta"; nunca con cajas pegadas.
3. **Volumen.** Las alas y los cuerpos vivos llevan "abomba" 0.6 a 1. Suma las piezas que asoman (cabina, motores, aletas) dentro del mismo "grupo". Que se metan un poco unas en otras: nada flota.
4. **Material.** El que tenga de verdad: "acero", "militar", "cristal", "goma". Dos o tres por objeto. Los colores reales son apagados: gris #4a4e57, no #808080; nada de colores puros.
5. **Lugar.** Un sitio con suelo y horizonte: "escenario". Un fondo liso delata que es falso, menos en el espacio.
6. **Luz.** Un solo sol, bajo y de lado: "sol":[-6,-3,2.4]. La cara iluminada mira en parte a la camara y la otra queda en sombra. Objeto oscuro sobre fondo claro, o al reves.
7. **Aire.** "niebla" 0.6 a 1.5 si hay suelo, para que lo lejano se funda. "nubes" 10 a 20 en vuelo. "vapor" encima de un ala que gira. "luces" en el suelo si hay gente viviendo alli.
8. **Movimiento.** Todo lo que vuela, vuela: "anima" de lado a lado sin parar, inclinado hacia donde gira (giro). "estela" detras.
9. **Camara.** Como una camara de verdad: cerca, algo baja o en tres cuartos, y moviendose despacio ("hasta"). "lente" 28 a 40 para sentir tamano, 60 a 90 para retratar. El objeto ocupa mas de la mitad del cuadro.
10. **Mirar.** "probar":[1] y compara con la foto que tienes en la cabeza. Haz al menos dos rondas y arregla lo que peor quede en cada una.

## Que este viva
Una escena donde solo se mueve la camara parece una foto. En cada plano tienen que moverse tres cosas a la vez, a ritmos distintos:
1. **El protagonista hace algo** que se pueda decir con un verbo: se acopla, aterriza, camina, se abre. "anima", "anda", "motor":[0,3.4].
2. **Algo responde a eso.** Un motor cerca del suelo levanta "polvo"; un pie deja huella y polvo (sale solo); una nave que se coloca suelta "chorro"; un cable lleva "pulso".
3. **El ambiente respira.** La Tierra gira ("gira":0.6), lo que flota deriva (sale solo en "espacio"; "flota":false lo quita), hay particulas, la camara avanza.
**Gente.** Si en la historia hay personas, que se vean: dan escala y emocion. "astronauta" con "accion": camina, salta, saluda, trabaja, flota o quieto. Dale a cada uno una distinta, y otro color de "franja". Al lado de una Starship mide "tam":0.2 (2 metros); para un primer plano, "tam":1.5 y la camara a 4.
**Una sorpresa por plano**, hacia la mitad: el polvo que llega a camara, el soplido justo antes de tocar, la mano que saluda.

Al mirar la prueba, contesta: ¿se reconoce en un segundo sin leer nada? ¿sale entero, grande y separado del fondo? ¿hay piezas flotando o giradas mal? ¿se ve una cara iluminada? ¿parece una foto? Si una respuesta es no, corrige antes de seguir. Si no puedes ver imagenes, usa los ejemplos de abajo cambiando lo justo.

## Nivel "documental de cerca" (macro)
Asi son los videos de objetos por dentro que se comparten millones de veces. No es otro programa: son un despiece largo y ocho cosas a la vez.

**Primero, el despiece.** Es el verdadero secreto: no se dibuja "un ordenador", se dibuja cada pieza con su nombre y su medida. Antes de llamar a escena3d escribe una lista asi, sacada de fotos o fichas del objeto:
pieza | medida real en mm | donde va | material | que lleva escrito | cuantas hay
tapa del procesador | 38 x 38 x 2, esquina 3 | centro | acero | nombre, modelo, codigo | 1
condensador | 6 de ancho, 8 de alto | fila arriba | acero | 100 / 16V | 9
Pasa los mm a unidades con una sola escala (1 unidad = 15 mm). Minimo 12 clases de pieza en lo que se ve de cerca, 25 o mas si es el protagonista; lo repetido cuenta como una. Pon a cada una "nombre". Las curvas, con su perfil real de 8 a 15 puntos (lomo redondo, tramo recto, otro lomo mas corto), no con una esfera aplastada.
Una pieza se da por buena cuando se reconoce ella sola: prueba con la camara pegada a ella antes de juntar todo.

1. **Muy cerca.** El cuadro lo llena una pieza, no el objeto entero. "lente" 45 a 60 y "desenfoque" 0.4 a 0.6: nitido solo lo que se nombra.
2. **Todo lleva algo escrito.** Letras, numeros de serie, codigos, simbolos, rayas: es lo que mas separa lo real del juguete. Ponlo con "pegatina" (HTML). Usa clases, no reglas para "div". Tamano de letra 60 a 330 px. Sobre metal, "metal":0.7.
3. **Repeticion con sentido.** Contactos, condensadores, tornillos, remaches, aletas: "repetir". Con 5 clases de pieza pequena repetidas ya parece fabricado.
4. **Cantos redondeados.** Cajas con "medida" y "esquina": el brillo del canto es lo que las hace reales.
5. **Sitio de verdad detras.** "taller" para maquinas y electronica, "interior" para casa y cuerpo. La sombra de la ventana sobre el objeto da realismo gratis.
6. **Un solo plano que viaja.** "ruta" con 3 a 6 puntos: de lejos a muy cerca, y de una pieza a la siguiente. En 87 segundos de video casi no hay cortes. Cada punto llega cuando la voz nombra esa pieza (unos 2 a 3 s entre puntos).
7. **Algo pasa en cada frase.** Una pieza baja y encaja ("anima"), una tapa se vuelve cristal ("rayosx"), una luz se enciende ("enciende"), una gota crece (anima "tam"), un liquido o corriente avanza (tubo con "pulso").
8. **Un color por idea.** El resto apagado; solo brilla lo que se explica (verde la luz, naranja el calor). Lo mismo significa siempre el mismo color.

Trucos de narrador: comparar tamanos poniendo al lado algo conocido (una gota como un guisante, y el guisante al lado); entrar en lo invisible atravesando la superficie (camara hacia la luz, fundido corto, y ya estamos en la sangre); terminar volviendo al primer plano. Etiquetas cortas con linea fina: hazlas con "crear_video" o "editar" encima, no dentro del 3D.
Marcas: no pongas logotipos si el usuario no los pide.
Lo que Blender hace mal solo con datos: manos, caras, pelo y organos. Para eso, video real o un modelo de la persona ("modelo"), o ensenalo en corte simplificado.

## Cosas que caen, chocan y se derrumban
"fisica" lo calcula de verdad: no lo animes a mano. Todo lo que choca va suelto, nunca dentro de un "grupo". Unidades en metros. La bola que golpea pesa mucho mas que las piezas ("masa":12) y sale con "empuje". Deja un hueco minimo entre piezas para que no salten. Prueba tres segundos: antes, en el golpe y al final.
{"nombre":"muro","dur":3,"escenario":"estudio","fondo":"#efe9dc","suelo":0,"probar":[0,0.7,2.5],
 "objetos":[{"forma":"caja","medida":[1.2,0.6,0.6],"esquina":0.06,"material":"plastico","fisica":{"roce":0.7},"en":[0,0,2.42],"repetir":{"n":[6,1,8],"paso":[1.21,1,0.601],"traba":true,"colores":["#0fb873","#0a6b46","#f4f1ea","#e2452b","#17191c"]}},
 {"forma":"esfera","en":[-1,-4,2],"tam":0.8,"material":"metal","color":"#2a2d33","fisica":{"masa":12,"desde":0.3,"empuje":[3,16,1.5]}}],
 "camara":{"en":[-4,-13,4.5],"mira":[0,0,2.2],"lente":38}}

Domino: cajas finas de pie con "repetir" {"n":[9,1,1],"paso":[0.75,1,1]} y una bola con "empuje":[4,0,0]. Llenar algo: {"azar":60,"separa":0.36} bolas que caen sobre un objeto con "fisica":{"fijo":true}. En la luna caen despacio solas.

## Orientacion
Las siluetas se dibujan vistas desde arriba: +y es el morro, x el ala, el grosor va en z. Para verla de pie, "giro":[90,0,0]. La camara mira hacia +y: en tres cuartos y desde arriba, "camara":{"en":[-4.5,-9,7]}.
Un torno nace de pie, con z hacia arriba.

## Ejemplo: repostaje en orbita baja (una Starship normal llena el deposito)
{"nombre":"repostaje","dur":5,"escenario":"espacio","probar":[1],
 "objetos":[{"forma":"tierra","en":[7,26,-19],"tam":20,"gira":0.6},
  {"forma":"grupo","giro":[14,52,0],"partes":[{"forma":"starship-deposito","en":[-0.52,0,0]},{"forma":"starship","en":[0.52,0,-0.25],"giro":[0,0,-35],"motor":false}]}],
 "camara":{"en":[-2,-13,4],"hasta":[-0.5,-12.5,3],"mira":[0,0,0],"lente":42}}

## Ejemplo: Orion se acopla a la Starship lunar
{"nombre":"acople","dur":5,"escenario":"espacio","probar":[1,5],
 "objetos":[{"forma":"luna","en":[-9,30,-9],"tam":11},{"forma":"grupo","giro":[0,64,18],"partes":[{"forma":"starship-lunar","patas":false,"giro":[0,0,30]},
  {"forma":"orion","giro":[180,0,0],"en":[0,0,4.1],"anima":[{"t":4.6,"en":[0,0,3.11]}]},{"forma":"chorro","en":[0.26,0,3.75],"giro":[0,-90,0],"largo":0.7,"radio":0.16,"pulsos":[[0.6,0.3],[2.4,0.2],[3.6,0.2]]}]}],
 "camara":{"en":[3,-10.5,2.6],"mira":[1.9,0.3,1],"lente":42}}

## Ejemplo: una Starship normal en orbita (la que sube y baja, no la que va a la Luna)
{"nombre":"starship_orbita","dur":5,"escenario":"espacio","probar":[1],
 "objetos":[{"forma":"tierra","en":[-6,30,-14],"tam":11,"gira":1},
  {"forma":"starship","nombre":"nave","en":[-0.6,0,-1],"giro":[8,28,140],"anima":[{"t":5,"en":[0.8,0.6,1]}]}],
 "camara":{"en":[0,-11,0.5],"hasta":[0.8,-10,0.2],"mira":[0,0,0],"lente":42}}
Para ensenar el escudo negro, "giro":[-10,-24,52]. Para verla de acero, el de arriba.

## Ejemplo: despegue del cohete completo
{"nombre":"despegue","dur":5,"escenario":"desierto","hora":"atardecer","nubes":14,"suelo":-9,"probar":[1,4],
 "objetos":[{"forma":"starship-completa","en":[0,0,1],"giro":[0,0,120],"anima":[{"t":5,"en":[0,0,7]}]}],
 "camara":{"en":[5,-22,-5],"mira":[0,0,2],"mira_hasta":[0,0,6],"lente":36,"temblor":1}}

## Ejemplo: la lunar aluniza y levanta polvo
{"nombre":"alunizaje","dur":5,"escenario":"luna","suelo":-3,"probar":[2.6,4],
 "objetos":[{"forma":"starship-lunar","giro":[0,0,-15],"en":[0,0,4],"motor":[0,3.4],"anima":[{"t":3.4,"en":[0,0,0.05]}]},{"forma":"polvo","en":[0,0,-3],"desde":1.1,"dura":2.3,"radio":4},{"forma":"tierra","en":[60,300,110],"tam":17}],
 "camara":{"en":[-2.6,-10,-1.6],"hasta":[-1.8,-9,-1.7],"mira":[0,0,-0.9],"lente":34,"temblor":0.4}}

## Ejemplo: dos astronautas caminan junto a la nave
{"nombre":"paseo_lunar","dur":5,"escenario":"luna","suelo":-3,"probar":[1,4],
 "objetos":[{"forma":"starship-lunar","en":[0.9,3.4,0.05],"giro":[0,0,-15]},
  {"forma":"astronauta","tam":0.2,"en":[-0.42,-1.7,-3],"anda":{"hasta":[0.2,-2.1,-3],"t":[0,5]}},
  {"forma":"astronauta","tam":0.2,"franja":"#2f6fd0","en":[0.3,-1.2,-3],"accion":"trabaja","giro":[0,0,-30]}],
 "camara":{"en":[-0.25,-3.3,-2.72],"hasta":[-0.1,-3.15,-2.74],"mira":[0,-1.4,-2.6],"lente":30}}

## Ejemplo: un avion que no esta hecho (B-2; 1 unidad = 5 m, 52 m de ala a ala)
{"nombre":"b2","dur":5,"escenario":"montanas","hora":"atardecer","vuelo":true,"suelo":-62,"nubes":14,"nubes_altura":-20,"sol":[-6,-3,2.4],"probar":[1],
 "objetos":[{"forma":"grupo","nombre":"b2","giro":[8,-28,24],"en":[-1,0,0],"anima":[{"t":5,"en":[1,1,0.3],"giro":[8,-22,20]}],"partes":[
  {"forma":"silueta","espejo":true,"puntos":[[0,2.1],[5.2,-1.35],[4.72,-1.85],[3.05,-0.72],[1.75,-1.75],[0.88,-1.12],[0,-1.85]],"grosor":0.42,"abomba":0.8,"material":"militar","color":"#4a4e57"},
  {"forma":"silueta","espejo":true,"puntos":[[0,1.75],[0.45,0.7],[0.4,-0.6],[0,-1.5]],"grosor":0.9,"abomba":1,"material":"militar","color":"#454952"},
  {"forma":"silueta","puntos":[[0.85,0.75],[1.4,0.45],[1.35,-0.6],[0.85,-0.8]],"grosor":0.6,"abomba":1,"material":"militar","color":"#40444c"},
  {"forma":"silueta","puntos":[[-0.85,0.75],[-1.4,0.45],[-1.35,-0.6],[-0.85,-0.8]],"grosor":0.6,"abomba":1,"material":"militar","color":"#40444c"},
  {"forma":"silueta","puntos":[[-0.2,1.3],[0.2,1.3],[0.3,0.95],[-0.3,0.95]],"en":[0,0,0.16],"grosor":0.34,"abomba":1,"material":"cristal","color":"#141820"},
  {"forma":"vapor","en":[0,0.2,0.2],"zona":[4.6,2.6],"alto":0.25}]},
  {"forma":"luces","en":[0,60,0],"zona":[160,120],"n":1200,"pueblos":7}],
 "camara":{"en":[-4.5,-9,7],"hasta":[-3.5,-8.5,6],"mira":[0,0,0],"sigue":"b2","acompana":true,"lente":38}}

## Ejemplo: montar un procesador (macro, camara que viaja, rotulos impresos)
{"nombre":"procesador","dur":5,"escenario":"taller","suelo":-0.6,"probar":[4.6],"exposicion":0.4,
 "objetos":[
  {"forma":"caja","medida":[10,10,0.16],"en":[0,0,-0.18],"material":"plastico","color":"#0e1413","pegatina":{"medida":[10,10],"rugoso":0.45,"html":"<svg viewBox=\"0 0 1400 1400\"><defs><pattern id=\"a\" width=\"16\" height=\"16\" patternUnits=\"userSpaceOnUse\"><path d=\"M8 0V16\"/></pattern></defs><path fill=\"url(#a)\" stroke=\"none\" d=\"M60 0H420V420L560 560V1400H200V700L60 560Z M1340 1400H980V980L840 840V0H1200V700L1340 840Z\"/></svg><i style=\"left:560px;top:1010px\">R412 C88 U7</i><i style=\"left:480px;top:250px\">C102 C103 C104</i><b>DDR5_A1</b>","css":"svg{position:absolute;inset:0;width:100%;height:100%;fill:none;stroke:#4a6d63;stroke-width:5}i{position:absolute;font:600 26px monospace;color:#e2e6e2}b{position:absolute;left:560px;top:940px;font:700 46px monospace;color:#eeeee8}","en":[0,0,0.082]}},
  {"forma":"caja","medida":[3.7,3.9,0.22],"esquina":0.12,"en":[0,0,-0.02],"material":"acero","color":"#b4b3ab"},
  {"forma":"caja","medida":[3.0,3.0,0.16],"esquina":0.06,"en":[0,0,0.12],"material":"plastico","color":"#17464f"},
  {"forma":"caja","medida":[0.1,0.05,0.02],"en":[-1.41,0,0.21],"material":"oro","color":"#d9b45a","repetir":{"n":[1,16,1],"paso":[1,0.15,1]}},
  {"forma":"caja","medida":[0.1,0.05,0.02],"en":[1.41,0,0.21],"material":"oro","color":"#d9b45a","repetir":{"n":[1,16,1],"paso":[1,0.15,1]}},
  {"forma":"caja","medida":[2.6,2.6,0.2],"esquina":0.22,"bisel":0.04,"en":[0,0,0.28],"material":"acero","color":"#c4c5c2","pegatina":{"medida":[2.5,2.5],"en":[0,0,0.105],"metal":0.7,"rugoso":0.35,"html":"<h1>CPU</h1><h2>8 núcleos · 5,0 GHz</h2><p>100-000000910<br>BS 2305PGY<br>F402014N30200</p><em></em>","css":"h1{position:absolute;left:160px;top:180px;margin:0;font:800 330px Inter,sans-serif;letter-spacing:-8px;color:#25272a}h2{position:absolute;left:180px;top:560px;margin:0;white-space:nowrap;font:600 82px Inter,sans-serif;color:#25272a}p{position:absolute;left:560px;top:780px;margin:0;font:500 66px/1.25 monospace;color:#33363a}em{position:absolute;left:180px;top:790px;width:300px;height:300px;background:conic-gradient(#25272a 25%,transparent 0 50%,#25272a 0 75%,transparent 0) 0 0/50px 50px}"}},
  {"forma":"grupo","en":[0,2.75,-0.08],"repetir":{"n":[9,1,1],"paso":[0.62,1,1]},"partes":[{"forma":"cilindro","tam":[0.24,0.24,0.32],"en":[0,0,0.32],"material":"acero","color":"#c9ccd0"},{"forma":"pegatina","medida":[0.4,0.4],"en":[0,0,0.645],"html":"<b>100<br>16V</b>","css":"b{position:absolute;inset:0;display:grid;place-content:center;text-align:center;font:700 380px/1 monospace;color:#26282b}"}]},
  {"forma":"caja","medida":[0.16,0.09,0.06],"en":[-3.2,-1,-0.06],"material":"plastico","color":"#b08a55","repetir":{"n":[4,12,1],"paso":[0.34,0.3,1]}},
  {"forma":"caja","medida":[0.5,6,0.6],"en":[3.1,0,0.2],"material":"plastico","color":"#15171a","repetir":{"n":[2,1,1],"paso":[0.8,1,1]}},
  {"forma":"grupo","en":[-1.55,-1.6,0.12],"partes":[{"forma":"cilindro","tam":[0.2,0.2,0.05],"material":"acero","color":"#d2d2d0"},{"forma":"caja","medida":[0.26,0.05,0.03],"en":[0,0,0.045],"material":"mate","color":"#101010"},{"forma":"caja","medida":[0.05,0.26,0.03],"en":[0,0,0.045],"material":"mate","color":"#101010"}]},
  {"forma":"esfera","en":[0.05,-0.05,0.4],"tam":[0.01,0.01,0.01],"material":"plastico","color":"#a9adad","anima":[{"t":2.8,"tam":[0.01,0.01,0.01]},{"t":3.6,"tam":[0.27,0.27,0.17]}]},
  {"nombre":"bobinas","forma":"caja","medida":[0.62,0.62,0.42],"esquina":0.08,"en":[-1.2,-3.1,0.1],"material":"mate","color":"#4b4e50","pegatina":{"medida":[0.5,0.5],"en":[0,0,0.212],"html":"<b>R22</b>","css":"b{position:absolute;inset:0;display:grid;place-content:center;font:700 480px monospace;color:#c9cccb}"},"repetir":{"n":[5,1,1],"paso":[0.78,1,1]}},
  {"nombre":"chip","forma":"caja","medida":[1.1,0.8,0.14],"bisel":0.02,"en":[-2.6,-4,-0.03],"material":"plastico","color":"#1a1c1e","pegatina":{"medida":[1,0.7],"en":[0,0,0.072],"html":"<b>PWM<br>4C10N</b>","css":"b{position:absolute;left:120px;top:120px;font:700 260px/1.2 monospace;color:#a9adac}"}},
  {"nombre":"patillas","forma":"caja","medida":[0.05,0.2,0.04],"en":[-2.6,-4,-0.08],"material":"acero","color":"#cfd2d4","repetir":{"n":[8,2,1],"paso":[0.13,0.9,1]}},
  {"nombre":"resistencias","forma":"caja","medida":[0.17,0.09,0.07],"en":[0.9,-4,-0.06],"material":"plastico","color":"#26282a","repetir":{"n":[9,3,1],"paso":[0.36,0.34,1]}},
  {"nombre":"puntas","forma":"caja","medida":[0.04,0.095,0.074],"en":[0.9,-4,-0.06],"material":"acero","color":"#d5d7d8","repetir":{"n":[18,3,1],"paso":[0.18,0.34,1]}},
  {"nombre":"conector","forma":"grupo","en":[-3.6,2.2,0.02],"partes":[{"forma":"cilindro","tam":[0.05,0.05,0.16],"material":"oro","color":"#d9b45a"}],"repetir":{"n":[2,8,1],"paso":[0.3,0.3,1]}},
  {"nombre":"disipador","forma":"caja","medida":[0.07,4.2,0.8],"en":[-4.4,-0.4,0.3],"material":"metal","color":"#8c9094","repetir":{"n":[8,1,1],"paso":[0.13,1,1]}}],
 "camara":{"desenfoque":0.55,"lente":50,"ruta":[{"t":0,"en":[4.5,-9,6.5],"mira":[0,0,0]},{"t":2.4,"en":[1.6,-4.4,3.2],"mira":[0,-0.1,0.2]},{"t":5,"en":[-0.7,-2.9,2.1],"mira":[0,-0.1,0.35]}]}}

## Ejemplo: dentro de la sangre
{"nombre":"sangre","dur":4,"escenario":"estudio","fondo":"#2a0204","sin_suelo":true,"aire":{"color":"#4a0508","fuerza":0.09},"probar":[1],"exposicion":0.4,
 "objetos":[
  {"forma":"torno","suave":true,"perfil":[[0,-0.13],[0.3,-0.16],[0.62,-0.27],[0.88,-0.24],[1,0],[0.88,0.24],[0.62,0.27],[0.3,0.16],[0,0.13]],"material":"piel","color":"#d30a12","en":[0,0,0],"giro":[62,18,0],"gira":14},
  {"forma":"torno","suave":true,"perfil":[[0,-0.13],[0.3,-0.16],[0.62,-0.27],[0.88,-0.24],[1,0],[0.88,0.24],[0.62,0.27],[0.3,0.16],[0,0.13]],"material":"piel","color":"#d30a12","en":[0,5.5,0],"repetir":{"azar":420,"zona":[15,16,24],"separa":1.3,"libre":[-1.5,-5,1.5,5],"varia":0.12,"deriva":[0,-0.5,0.25]}},
  {"forma":"esfera","en":[2.4,2.6,1.6],"tam":0.95,"material":"roca","color":"#d9cfc4"},
  {"forma":"luz","en":[-1.6,4.4,4.6],"color":"#39ff6a","fuerza":5200,"radio":0.9},
  {"forma":"luz","en":[-4,-5,4],"color":"#ffd2c4","fuerza":1500,"radio":1.5},
  {"forma":"luz","en":[4,1,-3],"color":"#ff5a4a","fuerza":900,"radio":1},
  {"forma":"particulas","zona":[8,8,14],"n":80,"radio":0.05,"color":"#e8d2c8","deriva":[0,-0.3,0.2]},
  {"forma":"luz","en":[2.8,3.4,-4.4],"color":"#39ff6a","fuerza":2600,"radio":0.9}],
 "camara":{"en":[0,-6.2,0.6],"hasta":[0.4,-5.2,0.2],"mira":[0,0,0],"lente":38,"desenfoque":0.55}}

## Ejemplo: un reloj con la pantalla encendida
{"nombre":"reloj","dur":4,"escenario":"interior","suelo":-1.9,"probar":[1],
 "objetos":[
  {"forma":"grupo","giro":[24,0,-14],"partes":[{"forma":"caja","medida":[3.7,4.4,0.95],"esquina":1.05,"bisel":0.3,"material":"metal","color":"#6d7074","en":[0,0,-0.22]},{"forma":"caja","medida":[3.4,4.1,0.2],"esquina":0.95,"bisel":0.09,"material":"plastico","color":"#050506","en":[0,0,0.2],"pegatina":{"medida":[2.9,3.5],"en":[0,0,0.102],"brillo":1.6,"html":"<div class=n>72</div><small>LPM</small><s>♥</s><svg viewBox=\"0 0 1160 400\"><path d=\"M60 300 L180 300 L230 120 L300 330 L360 250 L480 290 L530 90 L600 320 L660 240 L780 280 L830 70 L900 300 L960 220 L1080 260\"/></svg>","css":".n{position:absolute;left:140px;top:360px;font:700 520px/1 Inter,sans-serif;color:#fff}small{position:absolute;left:840px;top:700px;font:600 110px Inter,sans-serif;color:#cfd3d6}s{position:absolute;left:150px;top:170px;font-size:190px;line-height:1;color:#ff375f;text-decoration:none}svg{position:absolute;left:0;top:930px;width:100%;fill:none;stroke:#63f58a;stroke-width:22;stroke-linejoin:round;stroke-linecap:round}"}},{"forma":"cilindro","giro":[0,90,0],"en":[1.98,0.9,-0.2],"tam":[0.36,0.36,0.16],"material":"metal","color":"#7b7e82"},{"forma":"caja","medida":[0.4,0.035,0.05],"en":[1.98,0.9,-0.2],"material":"mate","color":"#222326","repetir":{"n":[1,1,1]}},{"forma":"caja","medida":[2.9,5,0.35],"esquina":0.5,"bisel":0.14,"en":[0,4.1,-0.5],"giro":[-16,0,0],"material":"goma","color":"#17181a"},{"forma":"caja","medida":[2.9,5,0.35],"esquina":0.5,"bisel":0.14,"en":[0,-4.1,-0.5],"giro":[16,0,0],"material":"goma","color":"#17181a"},{"forma":"luz","en":[0,-1.2,-1],"color":"#3dff6e","fuerza":700,"radio":0.5}]},
  {"forma":"luz","en":[-5,-6,5],"color":"#ffe6cc","fuerza":700,"radio":1.5},
  {"forma":"cilindro","en":[0,0,-3.15],"giro":[0,82,0],"tam":[2.2,2.2,8],"material":"piel","color":"#b98363"}],
 "camara":{"en":[3.6,-8.6,6],"hasta":[2.2,-7.6,5.6],"mira":[0,0,0],"lente":52,"desenfoque":0.6}}

## Ejemplo: una caja que se vuelve transparente y ensena lo de dentro
{"nombre":"rayosx","dur":4,"escenario":"taller","suelo":-1.25,"probar":[1],
 "objetos":[
  {"forma":"caja","medida":[5,3.4,1.1],"esquina":0.25,"bisel":0.1,"material":"plastico","color":"#2a2d31","en":[0,0,-0.5],"rayosx":{"t":0.8}},
  {"forma":"caja","medida":[4.4,2.9,0.08],"en":[0,0,-0.75],"material":"plastico","color":"#12573a"},
  {"forma":"cilindro","tam":[0.2,0.2,0.3],"en":[-0.9,0.4,-0.4],"material":"cobre","color":"#c8743a","repetir":{"circulo":8,"radio":0.8}},
  {"forma":"caja","medida":[0.9,0.9,0.16],"en":[1.1,0,-0.62],"material":"plastico","color":"#17181a"},
  {"forma":"caja","medida":[0.12,0.12,0.06],"en":[1.1,-1,-0.68],"color":"#7dff9c","brillo":9,"enciende":1.8,"repetir":{"n":[6,1,1],"paso":[0.26,1,1]}}],
 "camara":{"en":[4.5,-7.5,5.5],"hasta":[3.4,-6.6,4.8],"mira":[0,0,-0.4],"lente":48,"desenfoque":0.4}}

## Como se construyen otras cosas
- Algo por dentro: "torno" con "corte":110 y "color_corte". El hueco mira a la camara (-y). Si es hueco, el perfil sube por fuera y baja por dentro.
- Objeto de casa: "escenario":"interior" (mesa de madera, estanteria desenfocada y lampara). "suelo" es la altura de la mesa: que el objeto la toque.
- Luz por una fibra, corriente, sangre: "tubo" con "pulso":{"n":6,"color":"#ff3d6e"}.
- Polvo, burbujas, gotas: "particulas" con "zona", "n", "radio" y "deriva".
- Polvo que levanta un motor, un golpe o una rueda: "polvo" con "radio", "desde" y "dura". Humo que sube: "tipo":"humo".
- Piel, agua, cobre, madera, papel: son materiales.
- Botella, vaso, planeta con anillo, torre, rueda, bala, jarron: "torno" con el perfil real de abajo arriba, 8 a 15 puntos.
- Pez, hoja, ala, tabla, cuchillo, moneda, letra: "silueta" con "abomba".
- Coche: silueta del perfil lateral puesta de pie (giro [90,0,0]) con "grosor" el ancho del coche y "bisel" 0.15, otra mas estrecha de cristal para el techo, y ruedas con "torno" o "toro" y "goma".
- Cables, antenas, patas, barandillas: "tubo".
- Muchos iguales (edificios, arboles): el mismo grupo con otra medida, giro y sitio; nunca en fila perfecta.

## Fallos de siempre
- Objeto pequeno en medio de la nada: acerca la camara o sube "tam".
- Letras al reves o acostadas: la pegatina se lee desde arriba; en una cara de frente, "giro":[90,0,0] y "en" por delante de la cara.
- Sucio como una piedra: "desgaste":0.1.
- Todo gris y plano: el sol viene de detras de la camara. Ponlo de lado.
- Metal negro: esta en "espacio" mirando al lado sin sol. Gira el objeto unos 40 grados.
- Parece maqueta: sobra desenfoque, falta aire, o la camara esta muy alta.
