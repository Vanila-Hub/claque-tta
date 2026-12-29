---
name: por-dentro-3d
description: Explicar como funciona o como se monta un objeto o una maquina en 3D realista con la herramienta "por_dentro". Cerraduras, relojes, motores, ordenadores, cafeteras, herramientas, juguetes. Piezas, materiales, camara, movimientos y un ejemplo entero para copiar.
---

# Por dentro, en 3D

"por_dentro" construye la cosa pieza a pieza, la abre y la pone en marcha. Tu dices que piezas hay, de que son, donde van y que pasa en cada frase. Clipper pone la luz, los reflejos, el desenfoque, los cantos redondeados, la camara, la voz, los subtitulos y los sonidos.

## El orden
1. **investigacion**: como es de verdad por dentro. Cuantas piezas, de que material, que empuja a que. No inventes.
2. **Una frase que lo explica todo** ("la llave no gira nada: solo coloca cinco pernos a la altura justa"). El video va hacia ahi.
3. **La lista de piezas con medidas.** Elige una unidad comoda (que el objeto mida entre 5 y 50) y apunta el centro y el tamano de cada una. Haz las restas: donde acaba una y empieza la otra.
4. por_dentro con "probar":true. MIRA la imagen y lee lo que falta. Corrige. Dos rondas como minimo.
5. Sin "probar". Si dice ESPERA, {"seguir":true}. Despues "ver" y "revisar".

## Que las piezas no se atraviesen
Es lo que mas estropea este estilo. Clipper lo mide a lo largo de todo el video y dice que dos piezas, cuanto, en que escena y en que punto.
- Un eje dentro de un agujero necesita agujero: "hueco" en cilindro, "huecos" en perfil, "agujero" en engranaje, "hueca" en caja.
- Deja holgura: un perno de radio 0.4 va en un hueco de 0.46.
- Al mover algo, piensa por donde pasa. "arco" lo levanta por el camino.
- "encaja":["otra"] solo cuando van unidas de verdad (un tornillo en su rosca, un cable en su enchufe). No lo uses para callar el aviso.
- Dos engranajes engranan si la distancia entre centros es la suma de sus "r" y los dientes van en proporcion (r 2 con 20 dientes, r 1 con 10); "gira" con signo contrario y al reves de proporcion.

## Medidas
x a la derecha, **y hacia arriba**, z hacia quien mira. "en" es el CENTRO de la pieza. La pieza mas baja se apoya sola en la mesa. "giro" son grados en x, y, z.

## Piezas
Todas: "id", "tipo", "en", "giro", "material" o "color":"#rrggbb", "dentro":"id" (se mueve con otra; entonces "en" se cuenta desde su centro), "oculto":true (sale cuando una escena la "muestra"), "transparente":true, "en_marcha":true, "gira": vueltas por segundo sobre "eje", "vaiven":{"mueve":[0,1,0],"giro":[0,0,10],"veces":2} (sube y baja, para pistones), "texto" (letras impresas), "repite":{"n":6,"radio":2} en circulo o {"n":4,"paso":[1,0,0]} en fila. Lo que gira o va y viene no empieza hasta estar en "marcha".

| tipo | que es | campos |
|---|---|---|
| caja | bloque, tapa, carcasa | w,h,d (ancho, alto, fondo), redondo, hueca: grosor de la pared, abierta: delante, arriba, detras, no |
| cilindro | eje, perno, bote, disco | r, h, r2 (el otro extremo, para conos), hueco: radio de dentro, eje: x, y, z, corte |
| esfera | bola, bombilla | r, corte |
| torno | cualquier cosa redonda: copa, capsula, botella, campana | perfil:[[radio,altura]...] dando la vuelta completa a la pared (fuera y luego dentro), suave:true, corte |
| perfil | plancha o pieza con forma: llave, palanca, chapa, leva | puntos:[[x,y]...] o "r" (disco), grosor (en z), huecos:[{x,y,r} o [[x,y]...]], redondo |
| tubo | cable, tuberia, asa | camino:[[x,y,z]...], r, recto:true |
| engranaje | rueda dentada | r, dientes, grosor, agujero |
| muelle | resorte | r, h, vueltas, hilo |
| tornillo | tornillo con cabeza y rosca | r, h |
| ventilador | aspas con su marco | r, palas, marco |
| placa | circuito impreso con chips | w, h |
| letrero | letras de bulto | texto, alto |
| granos | bolas, cafe, piedras, polvo dentro de una caja imaginaria | w,h,d, n, clase, cae:true |
| liquido | lo que llena un vaso o deposito | r y h, o w, d y h |
| flujo | lo que circula y no se toca | camino, clase: luz, electricidad, aire, calor, frio, agua, granos; r, veces (rapidez) |
| grupo | nada: junta piezas para moverlas a la vez | |

Materiales: acero, aluminio, laton, cobre, oro, hierro, plastico, goma, madera, ceramica, papel, carton, piedra, tierra, cafe, hueso, carne, cristal, humo (cristal oscuro), cera. "color" encima de un material le cambia el tono y conserva el brillo.

"corte": grados que se quitan a una pieza redonda para ver dentro (120 es lo normal). El corte mira a la camara; "hacia" lo gira.

## Escenas
| campo | que hace |
|---|---|
| voz | la frase; la escena dura lo que ella |
| mira | ids que llenan el encuadre, o un punto [x,y,z]. Sin nada, todo |
| cerca | 1 normal, 1.5 mas cerca, .7 mas lejos |
| lado, alto | desde donde: lado 0 de frente, 90 desde la derecha, -90 izquierda, 180 detras; alto 0 a ras, 80 desde arriba |
| hasta | {mira, cerca, lado, alto}: la camara viaja hasta ahi durante la escena |
| corte_de_plano | true: cambia de golpe en vez de viajar |
| desmonta | {"piezas":["tapa","muelle"],"hacia":[0,1,0]}: se separan en fila sin tocarse. "todo" vale |
| monta | [ids]: vuelven a su sitio |
| corta | {"bote":120}: se abre; {"bote":0}: se cierra |
| transparenta, solida | [ids]: cristal, y vuelta |
| muestra, quita | [ids] |
| mueve | {"id":{"por":[0,2,0],"en":.5,"dura":.6}}. Tambien "a" (sitio exacto), "giro", "largo" (.6 aplasta un muelle), "arco". Una lista son varios pasos seguidos |
| marcha, para | [ids] o [{"id":"motor","en":1}] |
| brilla | [ids]: el canto se enciende |
| golpe | true o el segundo: sacudida y sonido fuerte, en el momento clave |
| notas | [{"texto":"Muelle","en":"muelle1","a":.8}]: nombre con su linea. De una a tres palabras |

## El nivel
Clipper lo examina y no lo hace si se queda corto: 9 piezas o mas (lo normal, de 15 a 35), 6 escenas o mas, 4 materiales o colores, que se vea el interior, un "golpe", nombres, algo que se mueva en TODAS las escenas, nada atravesado y nada tapado cuando se habla de ello.

Lo que hace que parezca de verdad:
- **Los detalles pequenos**: tornillos, juntas de goma, muelles, una placa con letras. Cinco detalles valen mas que una pieza grande.
- **Materiales con contraste**: laton junto a acero, goma negra junto a plastico claro.
- **Empieza con algo ya moviendose** y la cosa entera. Luego abre. Luego cerca. Al final, entera y funcionando.
- **Cambia de lado** entre escenas unos 20 o 40 grados y alterna cerca y lejos.
- Lo que se explica en la frase es lo que se mueve en ese momento: usa "en".
- Para ver dentro de algo largo, como un bombin o un motor, haz la pieza ya cortada: una pared de fondo y un perfil con sus huecos abiertos hacia delante, como el ejemplo.

## Ambiente
taller (mesa, tapete verde, luz de ventana): herramientas, maquinas, montar algo. estudio (oscuro, reflejos): tecnologia, joyas, relojes. cocina (encimera, luz calida): comida, cafe, cosas de casa.

## Ejemplo entero: como sabe una cerradura que llave es la tuya
Copia la forma de trabajar, no el tema.

por_dentro {"ambiente":"taller","piezas":[
{"id":"cuerpo","tipo":"perfil","puntos":[[-5.4,1.56],[-4.06,1.56],[-4.06,4.9],[-3.14,4.9],[-3.14,1.56],[-2.26,1.56],[-2.26,4.9],[-1.34,4.9],[-1.34,1.56],[-0.46,1.56],[-0.46,4.9],[0.46,4.9],[0.46,1.56],[1.34,1.56],[1.34,4.9],[2.26,4.9],[2.26,1.56],[3.14,1.56],[3.14,4.9],[4.06,4.9],[4.06,1.56],[5.4,1.56],[5.4,5.6],[-5.4,5.6]],"grosor":2.2,"material":"laton"},
{"id":"base","tipo":"caja","w":10.8,"h":1.6,"d":2.2,"en":[0,-2.36,0],"material":"laton","texto":"5 PERNOS"},
{"id":"fondo","tipo":"caja","w":10.8,"h":8.76,"d":0.5,"en":[0,1.22,-1.37],"material":"laton"},
{"id":"tambor","tipo":"grupo"},
{"id":"t-base","tipo":"caja","w":10.6,"h":0.5,"d":2,"en":[0,-1.25,0],"material":"acero","dentro":"tambor"},
{"id":"t-atras","tipo":"caja","w":10.6,"h":2.5,"d":0.5,"en":[0,0.25,-0.74],"material":"acero","dentro":"tambor"},
{"id":"t0","tipo":"caja","w":1.2,"h":1.1,"d":1.46,"en":[-4.75,0.95,0.27],"material":"acero","dentro":"tambor"},
{"id":"t1","tipo":"caja","w":0.84,"h":1.1,"d":1.46,"en":[-2.7,0.95,0.27],"material":"acero","dentro":"tambor"},
{"id":"t2","tipo":"caja","w":0.84,"h":1.1,"d":1.46,"en":[-0.9,0.95,0.27],"material":"acero","dentro":"tambor"},
{"id":"t3","tipo":"caja","w":0.84,"h":1.1,"d":1.46,"en":[0.9,0.95,0.27],"material":"acero","dentro":"tambor"},
{"id":"t4","tipo":"caja","w":0.84,"h":1.1,"d":1.46,"en":[2.7,0.95,0.27],"material":"acero","dentro":"tambor"},
{"id":"t5","tipo":"caja","w":1.2,"h":1.1,"d":1.46,"en":[4.75,0.95,0.27],"material":"acero","dentro":"tambor"},
{"id":"perno1","tipo":"cilindro","r":0.4,"h":1.85,"en":[-3.6,0.31,0],"material":"laton","color":"#e0843a"},
{"id":"contra1","tipo":"cilindro","r":0.4,"h":0.9,"en":[-3.6,1.7,0],"material":"acero"},
{"id":"muelle1","tipo":"muelle","r":0.36,"h":2.71,"vueltas":8,"hilo":0.05,"en":[-3.6,3.52,0]},
{"id":"perno2","tipo":"cilindro","r":0.4,"h":1.55,"en":[-1.8,0.16,0],"material":"laton","color":"#e0843a"},
{"id":"contra2","tipo":"cilindro","r":0.4,"h":0.9,"en":[-1.8,1.4,0],"material":"acero"},
{"id":"muelle2","tipo":"muelle","r":0.36,"h":3.01,"vueltas":8,"hilo":0.05,"en":[-1.8,3.38,0]},
{"id":"perno3","tipo":"cilindro","r":0.4,"h":2,"en":[0,0.38,0],"material":"laton","color":"#e0843a"},
{"id":"contra3","tipo":"cilindro","r":0.4,"h":0.9,"en":[0,1.85,0],"material":"acero"},
{"id":"muelle3","tipo":"muelle","r":0.36,"h":2.56,"vueltas":8,"hilo":0.05,"en":[0,3.6,0]},
{"id":"perno4","tipo":"cilindro","r":0.4,"h":1.45,"en":[1.8,0.1,0],"material":"laton","color":"#e0843a"},
{"id":"contra4","tipo":"cilindro","r":0.4,"h":0.9,"en":[1.8,1.3,0],"material":"acero"},
{"id":"muelle4","tipo":"muelle","r":0.36,"h":3.11,"vueltas":8,"hilo":0.05,"en":[1.8,3.33,0]},
{"id":"perno5","tipo":"cilindro","r":0.4,"h":1.75,"en":[3.6,0.26,0],"material":"laton","color":"#e0843a"},
{"id":"contra5","tipo":"cilindro","r":0.4,"h":0.9,"en":[3.6,1.6,0],"material":"acero"},
{"id":"muelle5","tipo":"muelle","r":0.36,"h":2.81,"vueltas":8,"hilo":0.05,"en":[3.6,3.47,0]},
{"id":"llave","tipo":"perfil","puntos":[[-4.9,-0.95],[5.6,-0.95],[5.6,0.3],[4.22,0.3],[3.86,-0.25],[3.34,-0.25],[2.98,0.3],[2.42,0.3],[2.06,0.05],[1.54,0.05],[1.18,0.3],[0.62,0.3],[0.26,-0.5],[-0.26,-0.5],[-0.62,0.3],[-1.18,0.3],[-1.54,-0.05],[-2.06,-0.05],[-2.42,0.3],[-2.98,0.3],[-3.34,-0.35],[-3.86,-0.35],[-4.22,0.3],[-4.5,0.3]],"grosor":0.36,"en":[13,0,0.2],"material":"aluminio"},
{"id":"cabeza","tipo":"cilindro","r":2.3,"h":0.6,"hueco":0.8,"eje":"z","en":[7.6,-0.3,0],"material":"plastico","color":"#2f6fd8","dentro":"llave"},
{"id":"bombin","tipo":"perfil","oculto":true,"puntos":[[-2.6,0],[-2.4,1],[-1.84,1.84],[-1,2.4],[0,2.6],[1,2.4],[1.84,1.84],[2.4,1],[2.6,0],[2.4,-1],[1.84,-1.84],[1.3,-2.4],[1.3,-6],[-1.3,-6],[-1.3,-2.4],[-1.84,-1.84],[-2.4,-1]],"redondo":0.6,"huecos":[{"x":0,"y":0,"r":1.56}],"grosor":7,"material":"laton","en":[0,2.84,0]},
{"id":"giro","tipo":"grupo","oculto":true,"en":[0,2.84,0]},
{"id":"rotor","tipo":"perfil","r":1.5,"grosor":7.3,"huecos":[[[-0.26,-1.08],[0.26,-1.08],[0.26,0.42],[-0.26,0.42]]],"material":"acero","dentro":"giro"},
{"id":"llave2","tipo":"perfil","puntos":[[-3,-0.95],[5.4,-0.95],[5.4,0.3],[-2.6,0.3]],"grosor":0.36,"giro":[0,-90,0],"en":[0,0,1.2],"material":"aluminio","dentro":"giro"},
{"id":"cabeza2","tipo":"cilindro","r":2.3,"h":0.6,"hueco":0.8,"eje":"z","en":[7.4,-0.3,0],"material":"plastico","color":"#2f6fd8","dentro":"llave2"},
{"id":"leva","tipo":"perfil","puntos":[[-0.9,-0.9],[0.9,-0.9],[0.9,0.4],[0.45,3.3],[-0.45,3.3],[-0.9,0.4]],"redondo":0.35,"grosor":0.7,"en":[0,0,-4.2],"material":"cobre","dentro":"giro"},
{"id":"pestillo","tipo":"caja","oculto":true,"w":4,"h":1.5,"d":1.3,"en":[3.2,5.94,-4.2],"material":"hierro"},
{"id":"chapa","tipo":"perfil","oculto":true,"puntos":[[-5,-6],[8,-6],[8,6.4],[-5,6.4]],"redondo":0.6,"huecos":[{"x":-3.8,"y":5.2,"r":0.35},{"x":6.8,"y":5.2,"r":0.35},{"x":-3.8,"y":-4.8,"r":0.35},{"x":6.8,"y":-4.8,"r":0.35}],"grosor":0.5,"en":[0,2.84,-5.4],"material":"aluminio"},
{"id":"linea","tipo":"flujo","clase":"luz","camino":[[-5.6,1.53,1.25],[5.6,1.53,1.25]],"r":0.07}
],"escenas":[
{"voz":"Tu cerradura guarda un secreto: cinco pernos que solo una llave sabe levantar.","mira":["cuerpo","base"],"golpe":0.3,"mueve":{"perno1":[{"por":[0,0.5,0],"en":0.3,"dura":0.3},{"por":[0,-0.5,0],"en":1.2,"dura":0.3}],"contra1":[{"por":[0,0.5,0],"en":0.3,"dura":0.3},{"por":[0,-0.5,0],"en":1.2,"dura":0.3}],"muelle1":[{"por":[0,0.25,0],"largo":0.815,"en":0.3,"dura":0.3},{"por":[0,-0.25,0],"largo":1,"en":1.2,"dura":0.3}],"perno3":[{"por":[0,0.5,0],"en":0.55,"dura":0.3},{"por":[0,-0.5,0],"en":1.45,"dura":0.3}],"contra3":[{"por":[0,0.5,0],"en":0.55,"dura":0.3},{"por":[0,-0.5,0],"en":1.45,"dura":0.3}],"muelle3":[{"por":[0,0.25,0],"largo":0.805,"en":0.55,"dura":0.3},{"por":[0,-0.25,0],"largo":1,"en":1.45,"dura":0.3}],"perno5":[{"por":[0,0.5,0],"en":0.8,"dura":0.3},{"por":[0,-0.5,0],"en":1.7,"dura":0.3}],"contra5":[{"por":[0,0.5,0],"en":0.8,"dura":0.3},{"por":[0,-0.5,0],"en":1.7,"dura":0.3}],"muelle5":[{"por":[0,0.25,0],"largo":0.822,"en":0.8,"dura":0.3},{"por":[0,-0.25,0],"largo":1,"en":1.7,"dura":0.3}],"perno2":[{"por":[0,0.5,0],"en":1.05,"dura":0.3},{"por":[0,-0.5,0],"en":1.95,"dura":0.3}],"contra2":[{"por":[0,0.5,0],"en":1.05,"dura":0.3},{"por":[0,-0.5,0],"en":1.95,"dura":0.3}],"muelle2":[{"por":[0,0.25,0],"largo":0.834,"en":1.05,"dura":0.3},{"por":[0,-0.25,0],"largo":1,"en":1.95,"dura":0.3}],"perno4":[{"por":[0,0.5,0],"en":1.3,"dura":0.3},{"por":[0,-0.5,0],"en":2.2,"dura":0.3}],"contra4":[{"por":[0,0.5,0],"en":1.3,"dura":0.3},{"por":[0,-0.5,0],"en":2.2,"dura":0.3}],"muelle4":[{"por":[0,0.25,0],"largo":0.839,"en":1.3,"dura":0.3},{"por":[0,-0.25,0],"largo":1,"en":2.2,"dura":0.3}]}},
{"voz":"Aquí está cortada por la mitad. Cada perno son dos piezas, y un muelle las empuja hacia abajo.","mira":["muelle2","contra3","perno4"],"cerca":1.1,"lado":18,"notas":[{"texto":"Muelle","en":"muelle2"},{"texto":"Perno","en":"perno4","a":1.6}],"brilla":["muelle2","muelle3","muelle4"],"mueve":{"perno3":[{"por":[0,0.6,0],"en":0.8,"dura":0.5},{"por":[0,-0.6,0],"en":1.7,"dura":0.4}],"contra3":[{"por":[0,0.6,0],"en":0.8,"dura":0.5},{"por":[0,-0.6,0],"en":1.7,"dura":0.4}],"muelle3":[{"por":[0,0.3,0],"largo":0.766,"en":0.8,"dura":0.5},{"por":[0,-0.3,0],"largo":1,"en":1.7,"dura":0.4}]}},
{"voz":"Sin llave, los pernos de acero cruzan la línea y el cilindro no puede girar.","mira":["contra2","contra3","contra4"],"cerca":0.8,"lado":-12,"alto":8,"brilla":["contra1","contra2","contra3","contra4","contra5"],"notas":[{"texto":"Bloqueado","en":"contra3"}],"mueve":{"tambor":[{"giro":[2.5,0,0],"en":1,"dura":0.12},{"giro":[-2.5,0,0],"en":1.15,"dura":0.12},{"giro":[2.5,0,0],"en":1.6,"dura":0.12},{"giro":[-2.5,0,0],"en":1.75,"dura":0.12}]}},
{"voz":"Ahora entra la llave, y sus dientes van levantando los pernos uno a uno.","mira":["cuerpo","llave"],"hasta":{"mira":["cuerpo"],"cerca":1.05},"lado":20,"alto":14,"notas":[{"texto":"Llave","en":"cabeza","a":0.3}],"mueve":{"llave":{"por":[-13,0,0],"en":0.3,"dura":3.4},"perno5":[{"por":[0,0.95,0],"en":0.85,"dura":0.35}],"contra5":[{"por":[0,0.95,0],"en":0.85,"dura":0.35}],"muelle5":[{"por":[0,0.475,0],"largo":0.662,"en":0.85,"dura":0.35}],"perno4":[{"por":[0,0.95,0],"en":1.03,"dura":0.35}],"contra4":[{"por":[0,0.95,0],"en":1.03,"dura":0.35}],"muelle4":[{"por":[0,0.475,0],"largo":0.695,"en":1.03,"dura":0.35}],"perno3":[{"por":[0,0.95,0],"en":1.21,"dura":0.35}],"contra3":[{"por":[0,0.95,0],"en":1.21,"dura":0.35}],"muelle3":[{"por":[0,0.475,0],"largo":0.629,"en":1.21,"dura":0.35}],"perno2":[{"por":[0,0.95,0],"en":1.39,"dura":0.35}],"contra2":[{"por":[0,0.95,0],"en":1.39,"dura":0.35}],"muelle2":[{"por":[0,0.475,0],"largo":0.684,"en":1.39,"dura":0.35}],"perno1":[{"por":[0,0.95,0],"en":1.57,"dura":0.35}],"contra1":[{"por":[0,0.95,0],"en":1.57,"dura":0.35}],"muelle1":[{"por":[0,0.475,0],"largo":0.649,"en":1.57,"dura":0.35}]}},
{"voz":"Cada corte tiene la altura exacta de su perno.","mira":["perno2","perno3","perno4"],"cerca":0.9,"lado":-16,"alto":10,"golpe":1.5,"brilla":["perno1","perno2","perno3","perno4","perno5"],"notas":[{"texto":"Corte exacto","en":"perno3","a":1.4}],"mueve":{"perno5":[{"por":[0,-0.58,0],"en":0.3,"dura":0.5}],"contra5":[{"por":[0,-0.58,0],"en":0.3,"dura":0.5}],"muelle5":[{"por":[0,-0.29,0],"largo":0.868,"en":0.3,"dura":0.5}],"perno4":[{"por":[0,-0.28,0],"en":0.45,"dura":0.5}],"contra4":[{"por":[0,-0.28,0],"en":0.45,"dura":0.5}],"muelle4":[{"por":[0,-0.14,0],"largo":0.785,"en":0.45,"dura":0.5}],"perno3":[{"por":[0,-0.83,0],"en":0.6,"dura":0.5}],"contra3":[{"por":[0,-0.83,0],"en":0.6,"dura":0.5}],"muelle3":[{"por":[0,-0.415,0],"largo":0.953,"en":0.6,"dura":0.5}],"perno2":[{"por":[0,-0.38,0],"en":0.75,"dura":0.5}],"contra2":[{"por":[0,-0.38,0],"en":0.75,"dura":0.5}],"muelle2":[{"por":[0,-0.19,0],"largo":0.811,"en":0.75,"dura":0.5}],"perno1":[{"por":[0,-0.68,0],"en":0.9,"dura":0.5}],"contra1":[{"por":[0,-0.68,0],"en":0.9,"dura":0.5}],"muelle1":[{"por":[0,-0.34,0],"largo":0.9,"en":0.9,"dura":0.5}]}},
{"voz":"Todas las uniones quedan en una sola línea, y el camino está libre.","mira":["t2","t3","perno3"],"cerca":0.6,"lado":6,"alto":6,"hasta":{"cerca":0.9},"marcha":["linea"],"notas":[{"texto":"Línea de corte","en":"perno3","a":0.8}]},
{"voz":"Giras la llave, el cilindro gira con ella, y la leva recoge el pestillo.","quita":["cuerpo","base","fondo","tambor","llave","perno1","contra1","muelle1","perno2","contra2","muelle2","perno3","contra3","muelle3","perno4","contra4","muelle4","perno5","contra5","muelle5"],"para":["linea"],"corte_de_plano":true,"muestra":["bombin","giro","pestillo","chapa"],"mira":["bombin","cabeza2"],"lado":-38,"alto":20,"golpe":2.4,"mueve":{"giro":{"giro":[0,0,-90],"en":1.1,"dura":1.4},"pestillo":{"por":[2.6,0,0],"en":1.25,"dura":0.6}},"notas":[{"texto":"Pestillo","en":"pestillo","a":2.6}]},
{"voz":"Un diente mal cortado, y no se mueve nada. Por eso solo abre la tuya.","mira":["bombin","cabeza2"],"lado":30,"alto":16,"hasta":{"lado":-20,"cerca":1.15},"mueve":{"giro":{"giro":[0,0,90],"en":0.4,"dura":1.3},"pestillo":{"por":[-2.6,0,0],"en":2,"dura":0.6}}}
]}

## Corregir
por_dentro {"cambiar":"id-del-clip","piezas":{"muelle2":{"color":"#d04030"}},"escenas":{"3":{"lado":30}}}. La voz no cambia. Una pieza con null se borra.
