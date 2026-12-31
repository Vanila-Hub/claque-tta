# Prompts para animar por código (recogidos el 31-12-2026)

Lo que la gente dice que hay que pedirle a la IA. Resumido con nuestras palabras; los textos completos están en cada enlace. Muchas de estas páginas venden algo y nada de esto está medido por nosotros. Lo que se ha pasado a Clipper está en `skills/clipper/animacion-pulida`.

## Vídeos de TikTok

| Vídeo | Lo que dice que hay que pedir |
|---|---|
| [@artofthepossible.ai, la nave](https://vm.tiktok.com/YNvxQujg2/) (el que pasó Franky) | No escribir «hazlo realista»: pedir seis cosas, una a una. Miles de piezas puestas por regla, texturas, reflejos, brillo, rayos de luz y color. Es 3D |
| [La web convertida en reel](https://www.tiktok.com/@artofthepossible.ai/video/7723171711843142920) | Darle el material real (la web, sus colores y letra), decir de qué va, elegir animaciones que peguen con las palabras y **que saque fotos de su propio vídeo y arregle lo que se vea mal** |
| [Vídeos de lanzamiento](https://www.tiktok.com/@artofthepossible.ai/video/7719716703218732340) | Empezar siempre de referencias, darle las piezas reales, que mire y escuche su propio resultado y seguir dando vueltas: no sale a la primera |
| [El pelícano](https://www.tiktok.com/@artofthepossible.ai/video/7722243985724525831) | Una foto del producto y **un solo plano** a cámara lenta descrito, construido por código |
| [@viralex.aii, el rally en la nieve](https://www.tiktok.com/@viralex.aii/video/7724850853206822177) (575.000 visitas) | «Haz que parezca real» no sirve. Nombrar la técnica: ruido, relieve, rugosidad, sombra de contacto, cielo real, sombras suaves, reflejo, brillo interior, partículas, haces de luz, estela de movimiento y color. Prompt que propone: empezar con formas simples, añadir una técnica cada vez, enseñar y esperar el visto bueno |
| [@viralex.aii, el caza](https://www.tiktok.com/@viralex.aii/video/7725004665816927521) | Ocho técnicas, **nunca todas a la vez**. Prompt que propone: añade solo esta técnica, no cambies nada más, enséñame antes y después desde la misma cámara y espera |

Ya estaban apuntados antes: ver `investigacion-pedir-mejores-videos.md`.

## Frases que se repiten en las páginas de prompts

- Dar números, no adjetivos: «palabras cada 6 fotogramas», «aguanta 1,5 s», «acércate un 4 %».
- El primer fotograma ya se está moviendo. Nada quieto más de medio segundo.
- Cada imagen cambia **en la palabra que la nombra**.
- Objetos de verdad dibujados con detalle, nunca iconos.
- Mantener un objeto y entrar en él, en vez de cortar. Un solo tipo de transición.
- «Antes del vídeo, enséñame fotogramas sueltos.»
- «Dime qué se mueve en cada segundo y arregla los que no tengan nada.»
- Arreglar por segundos concretos, tres cambios como mucho, «no cambies nada más».
- Un crítico que no haya visto cómo se hizo, con el vídeo y el encargo.

## Segunda tanda (31-12-2026)

| Fuente | Lo que aporta |
|---|---|
| [@viralex.aii, el sonido](https://www.tiktok.com/@viralex.aii/video/7725051020216175911) | La IA no oye. Que apunte cada momento que pide sonido, con su segundo, y que lo escuche una persona. Nombra Earshot, una herramienta que escucha el efecto y le contesta (sin probar) |
| [@viralex.aii, cortar a la música](https://www.tiktok.com/@viralex.aii/video/7724862932206636321) | Medir el ritmo y el golpe fuerte de la canción, sacar la lista de cortes, enseñarla antes y poner el cambio más grande en el golpe |
| [@morfeoacademy, cien vueltas](https://www.tiktok.com/@morfeoacademy/video/7723635656353664277) | «Mejóralo» sin decir hacia dónde acaba añadiendo trastos. Poner la meta, mirar cómo lo hacen otros y parar |
| [Cómo hago vídeos con Claude](https://dev.to/arqamwd/how-i-make-motion-videos-with-claude-opus-55-the-full-setup-prompts-and-numbers-2g09) | Puntuar de 1 a 10, arreglar las tres peores cosas citando el fotograma, de 2 a 4 vueltas |
| [motion-graphics.org](https://motion-graphics.org/) (leída en parte) | Números de cámara, luz y sonido |
| [apimodels: director](https://apimodels.app/claude-opus-5-5-video-prompts/3d-blender) | Prohibir por su nombre lo que sale por defecto |

Lo nuevo que merece la pena:

- **Prohibir lo de siempre:** texto centrado sobre degradado, todo apareciendo con fundido, lluvias de partículas, brillos de neón, rebotes y destellos de lente.
- **Nota y tope:** enganche, se lee en el móvil, movimiento, variedad, composición, parecido y sonido. Arreglar las tres peores hasta llegar a 8. Parar si la nota no sube.
- **Sonido:** cada golpe un fotograma después de la imagen, de 3 a 6 dB por encima de la música, atado a la palabra y no al segundo. Final a -14 LUFS.
- **Cámara:** plano corto de 32 a 44 grados de ángulo, medio de 46 a 56, abierto de 58 a 70. Empujones pequeños.
- **Lectura:** un título de dos palabras aguanta 1,1 s. Grano casi invisible. Mirar recortes ampliados al 200 %.

## Prompt para copiar

Juntado por nosotros a partir de lo anterior. Sin probar tal cual.

```
Haz un vídeo vertical de [segundos] sobre [tema], dibujado entero por código.

1. Antes de programar, enséñame la lista de planos: segundo de inicio y fin, qué se ve,
   cómo se mueve la cámara y qué suena. Espera mi visto bueno.
2. Cada cosa que se nombre tiene que reconocerse: busca cómo es de verdad y apunta
   sus piezas, medidas y colores antes de dibujarla.
3. Nada de «realista»: di qué técnica usas para cada cosa (forma, material, luz,
   sombra de contacto, reflejo, cielo, niebla, partículas, estela, color).
4. Cada fotograma sale solo del tiempo t, y el azar lleva semilla.
5. Prohibido: texto centrado sobre degradado, todo apareciendo con fundido,
   lluvia de partículas sin motivo, neón, rebotes y destellos de lente.
6. Saca fotogramas sueltos de cada plano y míralos. Puntúa de 1 a 10: enganche,
   se lee en el móvil, movimiento, composición, parecido. Arregla las tres peores
   cosas, una técnica cada vez, sin cambiar lo demás. Repite hasta 8, máximo 4 vueltas.
7. Cada efecto de sonido va atado a lo que se ve. Dame la lista para escucharlos yo.
```

## Fuentes

- [Keyframes: prompts de motion graphics](https://getkeyframes.com/blogs/guides/claude-motion-graphics-prompts)
- [Roo: prompts probados y arreglados](https://roo.beehiiv.com/p/claude-motion-graphics-prompts) y [cómo escribir uno](https://roo.beehiiv.com/p/claude-animation-prompt)
- [Claude Video: 48 prompts](https://claudevideo.io/claude/prompts)
- [createmotion: prompts de vídeos virales](https://createmotion.io/prompts/) (leída en parte)
- [HUVA: de un prompt a un reel](https://huva.io/en/guides/animation-with-claude-from-prompt-to-a-finished-reels-video)

## Sin mirar

Instagram (no se puede buscar sin entrar) y la búsqueda dentro de TikTok.
