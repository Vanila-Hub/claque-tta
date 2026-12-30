---
name: por-dentro
description: Explicar como funciona algo por dentro (maquinas, motores, organos, plantas, volcanes, instalaciones) con la herramienta "esquema", en pixel art que se mueve. Piezas, medidas, escenas y un ejemplo entero para copiar.
---

# Por dentro

Para un objeto o una maquina en 3D realista (cerradura, reloj, motor, ordenador), usa mejor "por_dentro" (skills {"nombre":"por-dentro-3d"}). Esta guia es la del pixel art: cuerpo, heridas, volcanes, instalaciones con tubos.

"esquema" dibuja un corte de la cosa y la pone en marcha: liquidos que corren por tubos, fuego, rotores que giran, pistones, capas. Tu dices que piezas hay y donde; Clipper pone la luz, el grano, el peso, la musica y los sonidos.

**Va SIEMPRE sin narrador.** Ni "guion", ni "voz", ni subtitulos. Lo cuenta la animacion: se tiene que entender con el movil en silencio. El "rotulo" de arriba dice que pasa, las "notas" ponen nombre a las piezas y el resto lo hacen la camara y lo que se mueve.

## El orden
1. **investigacion**: reconstruye el camino completo de lo que circula. Entra por aqui, pasa por alli, sale por alla. Si no sabes el siguiente paso, busca; no lo inventes.
2. **Una frase que lo explica todo** ("cada gota pasa por una turbina antes de empujar"). El video termina ahi.
3. **El plano entero** en un papel: ancho y alto del mundo, y cada pieza con su centro. Deja aire: 20 o mas entre piezas, 25 hasta el borde.
4. esquema con "probar":true. MIRA la imagen. Corrige. Otra vez. Dos rondas como minimo.
5. Sin "probar". Si dice ESPERA, {"seguir":true}. Despues "ver" y "revisar".

## El nivel
Clipper examina el esquema y no lo hace si se queda corto. Pide: 8 piezas o mas (lo normal, de 12 a 30), 6 escenas o mas, materiales distintos, empezar con todo en marcha, al menos un "golpe", nombres en las piezas, tubos que llegan a su sitio, y que en cada escena se vea lleno y se mueva algo. Lo que falte te lo dice "probar".
Sale solo, no lo pidas: la parada y el temblor de gelatina en cada golpe, lo que salta, las hebras de la carne, el polvo del aire, las sombras y la camara continua.
Para un tema del cuerpo: materiales epidermis, dermis, grasa, musculo, organo y hueso; piezas celulas, red y capas con "circula":"sangre".

## Medidas
En pixeles gordos. La pantalla vertical entera son 270x480; en horizontal, 480x270. "mundo" es el dibujo completo: [270,480] para algo sencillo, [440,900] para una maquina con muchas piezas. Maximo [1200,1600]. x crece a la derecha, y hacia ABAJO. "x" e "y" son siempre el CENTRO de la pieza (en "tobera", el centro de su borde de arriba).

## Piezas (en orden: lo de atras primero, lo de delante al final)
Todas llevan "id" corto y "tipo". Con "en_marcha":true ya estan funcionando al empezar; con "oculto":true no se ven hasta que una escena las "muestra".

| tipo | que es | campos |
|---|---|---|
| hueco | deposito, camara, organo hueco | x,y,w,h,redondo (o "puntos":[[x,y]...]), pared, material, contiene: liquido, gas o fuego, sustancia, nivel 0-1, entran:[{sustancia,parte}] (solo fuego: lo que llega y arde), sopla: grados (90 abajo, -90 arriba), fuego: normal, azul, violeta, verde, sube:true (burbujas o vapor que suben), escarcha:true (muy frio), late: latidos por minuto (se encoge y se suelta: corazon 70, pulmon 15), desfase 0-1 (el ventriculo late despues de la auricula: 0.7) |
| tubo | lo que lleva algo de un sitio a otro | camino:[[x,y]...] en el sentido en que circula, ancho (6 fino, 14 normal, 24 gordo), sustancia, velocidad (90 normal), mezcla:{con,parte}, material, escarcha, late (la corriente va a golpes, como la sangre) |
| rotor | lo que gira alrededor de un eje | clase: bomba, turbina, helice, tornillo; x,y,r,h,aspas,sustancia (lo que mueve),hueco (radio de su caja),tumbado:true (eje horizontal),vueltas |
| eje | une dos rotores | de:[x,y], a:[x,y], r |
| piston | sube y baja | x,y,w,h,carrera,vueltas,giro (desfase en grados),biela:[x,y] (centro del cigueñal) |
| engranaje | rueda con dientes | x,y,r,dientes,sentido,vueltas |
| tobera | camara de cohete con su llama | x,y,h,camara,garganta,salida (radios),fuego,entran,enfria:{id,sustancia} |
| capas | suelo, piel, pared | y, capas:[{material,grosor,circula: sustancia que corre por esa capa}] |
| serpentin | tubo que va y viene: radiador, nevera, caldera, resistencia, intestino | x,y,w,h (lo que ocupa), ancho, vueltas, de_pie:true (de arriba abajo), entra:[[x,y]] y sale:[[x,y]] (puntos de antes y despues, para unirlo a otras piezas); lo demas como tubo |
| celulas | bichos vivos que se pasean | x,y,w,h (por donde andan), clase: globulo, blanca, macrofago, plaqueta, bacteria; cuantas,r |
| red | hilos que se lanzan de lado a lado y quedan colgando (coagulo, telarana, fibras) | x,y,w,h,cuantas,material |
| tejido | piel, grasa, musculo y venas de verdad: algo entra, sangra, coagula y se cura | con: bala, clavo, aguja, cuchillo o astilla. Ella pone la camara y el dibujo entero; mira "La herida" |
| forma | cualquier solido | x,y,w,h,redondo, o x,y,r (bola), o "puntos"; material |
| cable | cuelga y se mueve | de,a,cuelga,sustancia:"electricidad" si lleva corriente |
| chorro | sale al aire y cae | x,y,hacia (grados),sustancia,velocidad,cantidad,abre,peso (230 agua, -25 humo),suelo |

Los tubos se dibujan DESPUES de los huecos que unen y su camino entra 5 pixeles dentro de cada uno: asi la pared queda abierta. Las formas que van dentro de un hueco (el cafe, un filtro) van despues de el.

## Escenas
Una cosa que pasa, y se ve pasar. Dura lo que se tarda en leerla y verla (de 3 a 6 s); con "dur" mandas tu.
- **rotulo**: lo que esta pasando, de 2 a 7 palabras y 44 letras como mucho. Uno distinto por escena; se escribe solo, letra a letra. Seguidos se leen como una historia. No describe el dibujo ("Tubo con agua"): dice lo que ocurre ("El vapor queda encerrado").
- **marcha**: lo que arranca en esa escena, en el orden en que le llega. {"id":"tubo-1","en":1.5} para decir el segundo. Un tubo se llena poco a poco: pon lo siguiente uno o dos segundos despues.
- **mira** y **zoom**: 1 es pantalla llena; 1.5, de cerca; sin "mira", todo el dibujo. "hasta":{"mira","zoom"} viaja durante la escena.
- **notas**: el nombre de la pieza, de 1 a 3 palabras, la primera vez que sale. Dos por escena como mucho. "a": el segundo en que aparece.
- **golpe**: true en el momento clave (se enciende, explota, encaja). Dos o tres en todo el video.
- **muestra**/**quita** para comparar: ensena la forma mala, quitala y pon la buena.
- **mueve**: {"valvula":[0,-12]} la desplaza con rebote.

## Que enganche
- Empieza con TODO funcionando a la vez, lo mas espectacular, y un rotulo con intriga. En la segunda escena, "para":["todo"], y se monta desde cero.
- Sigue lo que circula: la camara va con el. No saltes de pieza en pieza sin que algo las una.
- Cada paso contesta "¿y para que?". Pregunta en un rotulo, respuesta en el siguiente: que se vea antes de leerse.
- Un color por sustancia y siempre el mismo.
- Acaba con todo en marcha y el rotulo que lo explica: enlaza con el principio.
- De 25 a 60 segundos; de 8 a 13 escenas.

## Ejemplo entero: la cafetera italiana
esquema {"mundo":[270,480],"fondo":"taller","piezas":[
 {"id":"llama","tipo":"hueco","x":135,"y":452,"w":104,"h":34,"material":"hierro","contiene":"fuego","fuego":"azul","sopla":-90,"en_marcha":true},
 {"id":"abajo","tipo":"hueco","x":135,"y":372,"w":136,"h":104,"redondo":18,"contiene":"liquido","sustancia":"agua","nivel":0.7,"en_marcha":true},
 {"id":"arriba","tipo":"hueco","x":135,"y":196,"w":136,"h":132,"redondo":18,"contiene":"liquido","sustancia":"#7a4420","nivel":0.45,"en_marcha":true},
 {"id":"cafe","tipo":"forma","x":135,"y":292,"w":104,"h":34,"material":"tierra"},
 {"id":"tubo","tipo":"tubo","camino":[[135,412],[135,306]],"ancho":16,"sustancia":"agua-caliente","velocidad":60,"bridas":false,"en_marcha":true},
 {"id":"sale","tipo":"tubo","camino":[[135,280],[135,166]],"ancho":14,"sustancia":"#8a4c22","velocidad":60,"bridas":false,"en_marcha":true},
 {"id":"fuente","tipo":"chorro","x":135,"y":164,"hacia":-90,"sustancia":"#8a4c22","velocidad":75,"abre":26,"suelo":212,"cantidad":0.7,"en_marcha":true},
 {"id":"vapor","tipo":"chorro","x":135,"y":126,"hacia":-90,"sustancia":"vapor","velocidad":60,"cantidad":0.5,"en_marcha":true}],
"escenas":[
 {"rotulo":"Sin motor. ¿Cómo sube el agua?","golpe":true},
 {"rotulo":"Empieza con agua fría","para":["todo"],"marcha":[{"id":"abajo","en":0.6}],"mira":"abajo","notas":[{"texto":"Agua","en":"abajo"}]},
 {"rotulo":"El vapor queda encerrado","marcha":["llama"],"mira":[135,400],"zoom":1.4,"notas":[{"texto":"Vapor","en":[92,336],"a":1.6}]},
 {"rotulo":"Aprieta. ¿Por dónde escapa?","marcha":[{"id":"tubo","en":2.2}],"mira":[135,360],"zoom":1.5,"notas":[{"texto":"Tubo","en":"tubo","a":2.4}]},
 {"rotulo":"Atraviesa el café molido","mira":"cafe","zoom":1.8,"golpe":0.8,"marcha":[{"id":"sale","en":1.4}],"notas":[{"texto":"Café molido","en":"cafe"}]},
 {"rotulo":"Y arriba sale el café","marcha":[{"id":"fuente","en":0.5},{"id":"arriba","en":0.9},{"id":"vapor","en":1.4}],"mira":"arriba"},
 {"rotulo":"No la mueve un motor: el vapor"}]}

## Fallos tipicos
- Contarlo en vez de ensenarlo: si al quitar los rotulos no se entiende nada, falta animacion. Que arranque, que se llene, que explote, que la camara lo siga.
- Un ciclo cerrado (nevera, aire acondicionado, caldera): las piezas en CORRO, no en fila, y los tubos por fuera uniendo una con la siguiente, sin cruzarse. El radiador y el evaporador son serpentines, y la bomba o el compresor va dentro de su hueco.
- "color":"#e0443a" en cualquier pieza tine su material y conserva la textura: un tomate rojo, una nevera azul.
- Una caja vacia con un nombre no explica nada: ensena lo que lleva dentro.
- Un organo hecho de cajas rectas: dale "puntos" con su forma, material musculo u organo (ya trae hebras que cuelgan), "fondo":"cuerpo" y "late".
- Un tubo que acaba antes de llegar: su ultimo punto tiene que caer DENTRO del deposito.
- Todo a la vez desde el principio y sin parar: no se entiende que hace cada cosa.
- Rotulos largos: "Prequemador", no "Aqui se quema una parte del combustible".
- Demasiado cerca: que se vea de donde viene y a donde va.
- Poner una maquina cualquiera: busca la disposicion real de ESA maquina.

## La herida: piel, sangre y curacion
Para cortes, pinchazos, golpes, vacunas, cicatrices o "que hace tu cuerpo cuando...", NO dibujes la piel con capas y formas: usa la pieza "tejido". Trae epidermis celula a celula, arteria con globulos, nervio, grasa y musculo, y la sangre bola a bola con su peso. Va sola: no hacen falta mas piezas ni "mundo".
En cada escena, "fase" (en este orden, puedes saltar alguna): sana, entra, sangra, saca, tapa, coagula, defiende, repara, cierra, curada. Sin "mira", la camara ya sabe adonde ir; "zoom":1.2 la acerca.
Las notas senalan con "en" uno de: piel, epidermis, dermis, arteria, nervio, grasa, musculo, herida, objeto, sangre, plaquetas, fibrina, defensas. El golpe de "entra" cae solo.
Minimo 5 escenas y 4 fases, de 3 a 6 segundos cada una. Explica lo que hace el cuerpo; sin recrearse en el dolor y sin ensenar a hacer dano.
```json
{"piezas":[{"id":"piel","tipo":"tejido","con":"clavo"}],"escenas":[
{"fase":"entra","rotulo":"Pisas un clavo. ¿Y ahora?","notas":[{"texto":"Clavo","en":"objeto","a":1.6}]},
{"fase":"sangra","rotulo":"Se rompe una arteria","notas":[{"texto":"Glóbulos rojos","en":"sangre"}]},
{"fase":"saca","rotulo":"Queda un túnel. ¿Quién lo tapa?"},
{"fase":"coagula","rotulo":"Las plaquetas tejen una red","notas":[{"texto":"Plaquetas","en":"plaquetas"},{"texto":"Fibrina","en":"fibrina"}]},
{"fase":"defiende","rotulo":"Se comen lo que no es tuyo","notas":[{"texto":"Macrófagos","en":"defensas"}]},
{"fase":"repara","rotulo":"El músculo se teje de nuevo","notas":[{"texto":"Músculo","en":"musculo"}]},
{"fase":"cierra","rotulo":"La piel cierra la puerta","notas":[{"texto":"Piel nueva","en":"herida"}]},
{"fase":"curada","rotulo":"Solo queda la cicatriz"}]}
```

## Ejemplo del cuerpo: el corazon
Fijate en las formas con "puntos", el musculo detras, las paredes de organo y todo latiendo.
```json
{"mundo":[270,480],"fondo":"cuerpo","piezas":[
{"id":"carne","tipo":"forma","puntos":[[62,150],[100,128],[135,140],[172,128],[214,152],[232,210],[222,280],[190,345],[150,392],[128,392],[84,340],[48,275],[42,205]],"material":"musculo"},
{"id":"AD","tipo":"hueco","puntos":[[66,166],[96,154],[122,166],[124,206],[98,220],[66,208]],"material":"organo","pared":6,"contiene":"liquido","sustancia":"sangre-azul","late":70,"en_marcha":true},
{"id":"AI","tipo":"hueco","puntos":[[150,166],[180,154],[210,168],[212,206],[180,220],[150,208]],"material":"organo","pared":6,"contiene":"liquido","sustancia":"sangre","late":70,"en_marcha":true},
{"id":"VD","tipo":"hueco","puntos":[[62,244],[122,240],[126,310],[118,352],[84,318]],"material":"organo","pared":7,"contiene":"liquido","sustancia":"sangre-azul","late":70,"desfase":0.7,"en_marcha":true},
{"id":"VI","tipo":"hueco","puntos":[[150,240],[214,244],[204,300],[170,346],[146,356]],"material":"organo","pared":7,"contiene":"liquido","sustancia":"sangre","late":70,"desfase":0.7,"en_marcha":true},
{"id":"cava","tipo":"tubo","camino":[[60,-8],[60,130],[88,176]],"ancho":18,"material":"organo","sustancia":"sangre-azul","late":70,"en_marcha":true},
{"id":"tricuspide","tipo":"tubo","camino":[[96,204],[96,256]],"ancho":18,"pared":3,"material":"grasa","sustancia":"sangre-azul","late":70,"en_marcha":true},
{"id":"pulmonar","tipo":"tubo","camino":[[112,262],[134,200],[134,110],[40,70],[-8,70]],"ancho":15,"material":"organo","sustancia":"sangre-azul","late":70,"en_marcha":true},
{"id":"vuelve","tipo":"tubo","camino":[[278,130],[226,130],[190,178]],"ancho":15,"material":"organo","sustancia":"sangre","late":70,"en_marcha":true},
{"id":"mitral","tipo":"tubo","camino":[[182,204],[182,256]],"ancho":18,"pared":3,"material":"grasa","sustancia":"sangre","late":70,"en_marcha":true},
{"id":"aorta","tipo":"tubo","camino":[[162,262],[160,90],[196,46],[240,60],[278,60]],"ancho":20,"material":"organo","sustancia":"sangre","velocidad":130,"late":70,"en_marcha":true},
{"id":"nervio","tipo":"cable","de":[104,150],"a":[136,300],"cuelga":10,"material":"nervio","sustancia":"electricidad","en_marcha":true}],
"escenas":[
{"rotulo":"No es una bomba. ¡Son dos!","golpe":true},
{"rotulo":"Llega sin oxígeno","para":["todo"],"marcha":["cava","AD"],"mira":[95,150],"zoom":1.4,"notas":[{"texto":"Aurícula","en":"AD"}]},
{"rotulo":"Se abre una puerta","marcha":["tricuspide","VD"],"mira":[96,250],"zoom":1.6,"notas":[{"texto":"Ventrículo","en":"VD"}]},
{"golpe":0.6,"rotulo":"¡Pum! A los pulmones","marcha":["pulmonar"],"mira":[96,150],"zoom":1.2},
{"rotulo":"Vuelve con oxígeno","marcha":["vuelve","AI","mitral","VI"],"mira":[190,200],"zoom":1.4,"notas":[{"texto":"Vuelve roja","en":[230,132]}]},
{"golpe":0.5,"rotulo":"Y sale a todo el cuerpo","marcha":["aorta","nervio"],"mira":"VI","zoom":1.3,"notas":[{"texto":"Aorta","en":[160,150]}]},
{"rotulo":"Cien mil veces al día","marcha":["todo"]}]}
```
