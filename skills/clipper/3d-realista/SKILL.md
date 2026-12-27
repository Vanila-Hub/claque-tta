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

Al mirar la prueba, contesta: ¿se reconoce en un segundo sin leer nada? ¿sale entero, grande y separado del fondo? ¿hay piezas flotando o giradas mal? ¿se ve una cara iluminada? ¿parece una foto? Si una respuesta es no, corrige antes de seguir. Si no puedes ver imagenes, usa los ejemplos de abajo cambiando lo justo.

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
  {"forma":"orion","giro":[180,0,0],"en":[0,0,4.1],"anima":[{"t":5,"en":[0,0,3.11]}]}]}],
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

## Ejemplo: la lunar, posada en la Luna
{"nombre":"alunizaje","dur":5,"escenario":"luna","suelo":-3,"probar":[1],
 "objetos":[{"forma":"starship-lunar","en":[0,0,0.05],"giro":[0,0,-15]},{"forma":"tierra","en":[60,300,100],"tam":17}],
 "camara":{"en":[-4,-13,-1.6],"hasta":[-2,-12,-1.6],"mira":[0,0,0.6],"lente":32}}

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

## Como se construyen otras cosas
- Algo por dentro: "torno" con "corte":110 y "color_corte". El hueco mira a la camara (-y). Si es hueco, el perfil sube por fuera y baja por dentro.
- Objeto de casa: "escenario":"interior" (mesa de madera, estanteria desenfocada y lampara). "suelo" es la altura de la mesa: que el objeto la toque.
- Luz por una fibra, corriente, sangre: "tubo" con "pulso":{"n":6,"color":"#ff3d6e"}.
- Polvo, burbujas, gotas: "particulas" con "zona", "n", "radio" y "deriva".
- Piel, agua, cobre, madera, papel: son materiales.
- Botella, vaso, planeta con anillo, torre, rueda, bala, jarron: "torno" con el perfil real de abajo arriba, 8 a 15 puntos.
- Pez, hoja, ala, tabla, cuchillo, moneda, letra: "silueta" con "abomba".
- Coche: silueta del perfil lateral puesta de pie (giro [90,0,0]) con "grosor" el ancho del coche y "bisel" 0.15, otra mas estrecha de cristal para el techo, y ruedas con "torno" o "toro" y "goma".
- Cables, antenas, patas, barandillas: "tubo".
- Muchos iguales (edificios, arboles): el mismo grupo con otra medida, giro y sitio; nunca en fila perfecta.

## Fallos de siempre
- Objeto pequeno en medio de la nada: acerca la camara o sube "tam".
- Todo gris y plano: el sol viene de detras de la camara. Ponlo de lado.
- Metal negro: esta en "espacio" mirando al lado sin sol. Gira el objeto unos 40 grados.
- Parece maqueta: sobra desenfoque, falta aire, o la camara esta muy alta.
