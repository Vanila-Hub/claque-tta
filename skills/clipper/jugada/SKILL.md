---
name: jugada
description: Recrear un gol o una jugada de futbol en pixel art con la herramienta "jugada". Marcador, pregunta gancho, jugada en directo, repeticion lenta con trayectoria y rotulos, y celebracion. Gol, jugada, partido, final, highlights.
---

# Jugada

## Como es el video
1. Arranque: marcador con el minuto y una pregunta grande, con la jugada ya en marcha.
2. Directo: la camara sigue el balon hasta el gol.
3. Repeticion: mas cerca y lenta, con la trayectoria dibujada y un rotulo corto en cada momento clave.
4. Final: el goleador celebra, con dos frases y su nombre.

De 15 a 30 s. Sin narrador: lo cuentan la imagen y los rotulos.

## Antes de escribir
Comprueba con "investigacion": resultado, minuto, quien dio el ultimo pase, con que remato y por donde entro. Los dorsales y las posiciones que no encuentres son aproximados: diselo a la persona. Dibuja tu la recreacion; no copies el video de nadie ni su marca.

## El campo
x de 0 a 105 (la porteria atacada en x=105), y de 0 a 68 (centro 34; la camara esta del lado de y grande), alturas en metros. Porteria: y de 30.3 a 37.7, larguero a 2.44.
- jugadores: {id, equipo:"local"|"visitante", n, nombre, portero, pelo, piel, ruta:[[segundo,x,y],...], acciones:[{t, tipo: chuta|cabecea|estirada|cae|celebra}]}. Corren 10 m/s como mucho. Pon de 8 a 14.
- balon: [[segundo,x,y,altura,"pie"|"cabeza"|"red"|"mano"],...]. Cada toque, marcado: de ahi salen los golpes. El "red" es el gol.
- directo: cuantos segundos dura la jugada en directo. repeticion: {de, a, velocidad, rotulos:[{t, texto, quien}]}.
- No pongas a nadie entre la camara (y grande) y el remate: lo taparia.

## Ejemplo entero
jugada {"titulo":"¿El gol más importante de 2026?","marcador":{"local":"ESP","visitante":"ARG","goles":[0,0],"torneo":"Final del Mundial","fase":"Prórroga","minuto":"105:38"},"equipos":{"local":{"camiseta":"#c8102e","pantalon":"#1d2a5b","medias":"#1d2a5b"},"visitante":{"camiseta":"#f4f4f4","rayas":"#75aadb","pantalon":"#16161c","medias":"#f4f4f4","portero":"#2fbf71"}},"jugadores":[{"id":"centrador","equipo":"local","n":3,"ruta":[[0,74,55],[1.1,82,54],[1.6,85,53],[4,89,50],[7,93,44]],"acciones":[{"t":1.6,"tipo":"chuta"}]},{"id":"nico","nombre":"Nico Williams","equipo":"local","n":17,"piel":"#7a4a2c","pelo":"#15100c","ruta":[[0,88,22],[1.8,95,25],[3,99,27.5],[4.5,100,28],[6.5,99,33]],"acciones":[{"t":3,"tipo":"cabecea"},{"t":4.7,"tipo":"celebra"}]},{"id":"ferran","nombre":"Ferran Torres","equipo":"local","n":7,"pelo":"#3a2414","ruta":[[0,80,35],[1.6,88,34],[3,93.5,32.5],[3.9,96,32.5],[4.6,97,33],[6.5,95,44]],"acciones":[{"t":3.9,"tipo":"chuta"},{"t":4.6,"tipo":"celebra"}]},{"id":"medio","equipo":"local","n":20,"ruta":[[0,70,38],[4,85,40],[7,91,40]]},{"id":"lejano","equipo":"local","n":19,"piel":"#b9805a","ruta":[[0,82,14],[3,94,19],[6,97,26]]},{"id":"portero","equipo":"visitante","portero":true,"n":23,"ruta":[[0,103.6,35],[1.6,103.4,37],[3,103.6,32.5],[3.9,103.2,33.2],[4.2,103.6,34.6]],"acciones":[{"t":4.05,"tipo":"estirada"}]},{"id":"def1","equipo":"visitante","n":4,"ruta":[[0,91,33],[1.6,96,32],[3,98.5,31.5],[3.9,98.2,33.8],[6.5,98,34]]},{"id":"def2","equipo":"visitante","n":13,"ruta":[[0,89,27],[3,100.5,28.5],[4.5,101.5,30]],"acciones":[{"t":4.8,"tipo":"cae"}]},{"id":"def3","equipo":"visitante","n":26,"ruta":[[0,84,50],[1.6,86.5,51],[4,92,45],[7,94,43]]},{"id":"def4","equipo":"visitante","n":19,"ruta":[[0,87,40],[1.6,93,38],[4,97,37.5],[7,98,37]]},{"id":"def5","equipo":"visitante","n":5,"ruta":[[0,76,24],[4,90,22],[7,93,24]]}],"balon":[[0,72,52,0.11],[0.5,76.5,55.5,0.11,"pie"],[1.1,82.6,54,0.11,"pie"],[1.6,85.5,53,0.11,"pie"],[3,99.2,27.8,2.4,"cabeza"],[3.9,96.6,33,0.5,"pie"],[4.4,105.6,35.6,2.05,"red"],[4.9,106.4,35.4,0.11]],"directo":6.6,"repeticion":{"de":1.9,"a":5.2,"velocidad":0.42,"rotulos":[{"t":3,"texto":"¡La baja Nico!","quien":"nico"},{"t":3.9,"texto":"¡Zurdazo!","quien":"ferran"},{"t":4.4,"texto":"¡A la escuadra!","quien":"ferran"}]},"final":{"quien":"ferran","arriba":"Minuto 106","abajo":"España, campeona del mundo","dur":3.6}}
