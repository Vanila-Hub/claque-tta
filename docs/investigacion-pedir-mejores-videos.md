# Cómo pedirle mejores vídeos a la IA: lo que se cuenta en TikTok e Instagram

Mirado el 27-12-2026, sin cuenta en ninguna de las dos. TikTok no deja buscar sin entrar, así que los vídeos salen de buscadores; en Instagram solo se vieron los de una cuenta. No es una muestra de todo lo que hay. Las visitas son las que mostraba TikTok ese día. Son consejos de creadores, no pruebas medidas.

| Vídeo | Visitas | Lo que enseña | En Clipper |
|---|---|---|---|
| [@xabatzz](https://www.tiktok.com/@xabatzz/video/7711792301076532519) | 1.100.000 | Mezclar referencias: de cada vídeo, una cosa. Pedir fotogramas antes del vídeo y guardar cada corrección | Lo primero, añadido. Los fotogramas ya se miran con "ver". **Falta guardar tu estilo** |
| [@roydmedia](https://www.tiktok.com/@roydmedia/video/7714414788834675969) | 435.900 | Historias «En esta ciudad, cada vez que…». Usa un generador de vídeo de fuera | Molde añadido, sin generador |
| [@sazporto](https://www.tiktok.com/@sazporto/video/7709111612199800072) | 306.100 | El mismo personaje en diez estilos | Ya hay 30 |
| [@morfeoacademy](https://www.tiktok.com/@morfeoacademy/video/7693332207347289351) | 202.800 | Archivo de marca con colores, letras y tiempos; cortes en los golpes de la música | **Falta el archivo de marca** |
| [@viralex.aii](https://www.tiktok.com/@viralex.aii/video/7717351666462346529) | 98.600 | El molde: regla, número, tres casos con nombre, excepción, giro. Buscar cabezas cortadas | Añadido |
| [@argitendo](https://www.tiktok.com/@argitendo/video/7710156834027490561) | 85.500 | Elegir el estilo viéndolo, no describiéndolo | Ya está: ventana Estilos |
| [@futurepediaio](https://www.tiktok.com/@futurepediaio/video/7710012390397496607) | 53.400 | Describir un mundo (objetos, luz, cámara) en vez de dibujar fotogramas | Es como trabaja Clipper |
| [@solocreator.ai, la lancha](https://www.instagram.com/reel/Dhcr6aHtQ_i/) y [la escoba](https://www.instagram.com/reel/DhcsJD_pSXC/) | — | Deja de escribir «hazlo realista»: pide cada técnica por su nombre, una por ronda | Añadido |

## El repositorio que lo midió
[mromidev/claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts) (MIT) analiza 20 cortos de un canal. Lo que mide, según sus notas:
- La cámara casi nunca está quieta: avanza muy despacio incluso en los planos parados.
- Los movimientos arrancan y frenan suave, unos 23 fotogramas. Los tirones de 3 fotogramas son lo que más delata un vídeo barato.
- Los personajes parpadean cada 0,5 a 2,3 segundos, y también al cambiar de cara.
- Cada reacción cae de 0 a 3 fotogramas antes de su palabra.
- Hablan rápido: 3,7 palabras por segundo, en inglés.

No se ha copiado código ni textos.

## Ideas sin hacer
- Guardar tu estilo o tu marca (colores, letra, ritmo, correcciones) para que cada vídeo lo use.
- Agua y suelo mojado con reflejos, rayos de luz y chispas a miles en los estilos Realista y Cine.
- Medir el parpadeo y los arranques de cámara de Clipper con esas cifras.

## Segunda ronda: canales que hacen muchos vídeos
**Lo importante para el modo Automático.** YouTube aclaró en julio de 2026 que la IA vale, pero que no paga a canales con vídeos en serie, casi iguales y sin aportación propia. Lo mira por canal. Fuentes: [TechCrunch](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/), [Tubefilter](https://www.tubefilter.com/2026/07/13/youtube-inauthentic-content-monetization-policy-update/), [Engadget](https://engadget.com/2226445/youtube-explains-ai-slop-policy-why-some-creators-wont-get-paid/), [vidIQ](https://vidiq.com/blog/post/youtube-ai-monetization/) y la [norma de YouTube](https://support.google.com/youtube/answer/1311392).

Por eso cada encargo del calendario lleva una forma distinta (historia, mito, comparación…), la lista de títulos ya hechos y la orden de aportar algo propio.

| Repositorio | Lo que enseña | En Clipper |
|---|---|---|
| `whaleyxbt/claude-motion` | Cada sonido sale del mismo tiempo que el dibujo, con jerarquía de volumen y una sola subida larga | Guía `videos-vivos` |
| `subhamde25/sound-designer-skill` | Decidir también qué no suena; dos o tres materiales por vídeo; no decir «suena bien» sin medir | Guía `videos-vivos` |
| `kelano86/style-short` (MIT) | Del estilo de un canal se aprenden las reglas (ritmo, cámara, estructura) y se cambia todo lo demás. Mejora por rondas | Falta: va con «guardar tu estilo» |

De deporte no se ha encontrado nada bueno hecho con código. De ahí salen el lugar «estadio» y los balones. No se ha copiado código ni textos.

## Cinco frases y «sin / con» (27-12-2026)

`@martivegara.yt`, Instagram, 46 s, 3.705 me gusta. Visto fotograma a fotograma, sin sonido. Lo que se ha pasado a Clipper es la idea y el formato, no sus personajes ni sus textos.

| Lo que hace | En Clipper |
|---|---|
| Número gigante hinchado, un color por punto | cosa `numero` (cifras, %, +, − y x) |
| Bocadillo con la frase, que se enciende palabra a palabra | `bocadillo`, con la palabra clave entre asteriscos |
| La misma escena «sin» (gris, plana, quieta) y «con» (viva) | `sello`: `sin` y `con` |
| Algo pegado a la cámara, algo en medio y algo al fondo | `mundo/cerca.js`: hojas, rocas, público o cuerda, según el sitio |
| Un faro que barre la noche | cosa `faro` |
| Resumen que se enciende punto a punto | escena `lista` |
| Todos los personajes juntos al final | hasta ocho en `quien` |
| Mascota animal que presenta (huevo, pulpo, tiburón) | Falta: solo hay personas, robot, astronauta, perro y gato |

## Tres vídeos más (27-12-2026)

Vistos fotograma a fotograma, sin sonido.

**Una jugada explicada** (`@lalambretta_`, TikTok, 57 s). Empieza con dos segundos de la imagen real y salta al dibujo. «Imagínate que eres él» y dos salidas en gris: si te quedas, si te tiras. Zonas pintadas en el césped: verde lo tapado, rojo lo libre, vistas a ras y desde arriba, con sus metros en grande. Flecha y círculo sobre el pie que decide. Rayos en el instante de la parada. Al final, diez bolas: nueve goles y una parada.

**Doce palabras en vez de «hazlo épico»** (`@franklymasen` y `@quin_ology`, Instagram; el segundo, 55.000 me gusta en un día). La misma carrera de principio a fin: empieza con cuatro bloques y cada palabra mejora la imagen con una cortinilla de luz. El puesto en la carrera sube de 6.º a 1.º a la vez.

| Palabra | Qué cambia | En Clipper |
|---|---|---|
| Malla esculpida, esqueleto | cuerpos con forma que se mueven de verdad | Sí (personas); falta el caballo |
| Oclusión ambiental, sombras, contorno de tinta | lo pega todo al suelo y lo recorta | Sí |
| Resplandor, mapeo tonal, desenfoque de movimiento | acabado de cine | Sí |
| Terreno con relieve, ruido procedural | el suelo plano pasa a dunas o pradera | Falta |
| Relieve fino, brillo de grano | ondas del viento, arena que brilla | Falta |
| Dispersión en el aire, niebla volumétrica | el horizonte se funde y el valle se llena de luz | Falta (hay niebla simple) |
| Reflejo plano | el agua devuelve la escena | Falta |
| Luz de borde, dispersión interna | el sol dibuja el pelo y atraviesa la tela | Falta (solo hay filo en Atleta) |
| Partículas a miles | polvo que levanta quien pasa | Falta (hay polvo suelto) |

## Seis cosas en vez de «hazlo realista» (30-12-2026)

[@dimitrii_swan](https://vm.tiktok.com/YNvasjjKE/), TikTok, 31 s, 254.400 visitas y 15.500 guardados. El mismo coche y la misma calle, seis peticiones: formas detalladas, texturas, reflejos, resplandor, niebla con volumen, y color con lluvia. La [guía de tododeia](https://www.tododeia.com/community/palabras-juego-3d-claude) (en español, promociona su propio complemento) coincide y da el orden: materiales, luz y al final color.

Pasado al texto de arranque (`GUIA`, en `nucleo/herramientas.js`), traducido a lo que la IA puede tocar en Clipper. Los reflejos de agua y de suelo siguen sin existir. **Sin medir**: falta hacer el mismo vídeo con y sin ese texto y compararlos.

## Método de cinco pasos (31-12-2026)

Vídeo de @yta.automation.us, 91 s: https://vm.tiktok.com/YNvvXyRru/ (cortos estilo Roblox hechos con Claude, sin Blender).

1. **Historia**: un miedo de infancia, un protagonista débil, una regla y un giro. El guionista de Clipper ya cubre gancho y giro.
2. **Voz**: la suya subida de tono (1,36) y de velocidad (1,25). No se ha cambiado nada.
3. **Personajes**: probar 10 segundos; no pedir opinión, pedir una nota medida; las bocas siguen la voz.
4. **Mundo**: una luz clara, calles largas y casas llenas de cosas.
5. **Repaso**: movimiento, espacio y materiales por separado; guardar siempre la última versión buena.

Al texto de arranque se ha pasado: poner nota de 0 a 10 en vez de opinar, arreglar lo más bajo y deshacer si empeora; y sin 3D, que cada frase se vea mientras se oye (esto sale del montaje del propio vídeo). Sin medir todavía.

## Contar una historia real (31-12-2026)

Vídeo de @thatbritishguy10, 139 s: https://vm.tiktok.com/YNcYTemhW/ (cómo capturaron a Maduro, en 3D de noche).

- Abre con una pregunta; cuenta en orden, con frases cortas y sencillas.
- Cada frase tiene un plano que enseña justo eso, a veces como imagen que lo resume (una silueta gigante, un palé de billetes).
- Detalles raros y concretos (qué cenaba, sus mascotas) y una historia secundaria (la apuesta) antes del desenlace.
- El final recoge una frase del principio («que no llegara tarde»).
- Noche oscura con una sola luz cálida; subtítulos de una línea con las palabras clave en rojo.

Al texto de arranque han pasado las cuatro primeras. El aspecto de ese vídeo es de un motor de juego: el 3D de Clipper es bastante más sencillo. Sin medir.
