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
