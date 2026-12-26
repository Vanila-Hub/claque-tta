---
name: clipper
description: Monta y edita vídeos en Clipper, el editor de vídeo de este ordenador, con sus herramientas MCP. Úsala cuando pidan crear, montar, cortar, subtitular, dar color, copiar el ritmo de una referencia o exportar un vídeo para TikTok, Reels, Shorts o YouTube, o unir clips hechos con IA (Sora, Veo, Kling, Runway y otras).
---

# Clipper

Trabaja con las herramientas del servidor MCP `clipper`. La aplicación tiene que estar abierta: si no responden, pide al usuario que la abra. Los originales nunca se modifican y todo se puede deshacer.

## Orden de trabajo
1. `estado` y `notas`: mira qué hay y qué ha pedido el usuario. Si hay un montaje a medias, no lo sustituyas sin preguntar.
2. `importar` el material y `mirar` cada clip antes de usarlo. `escuchar` da silencios y ritmo.
3. `guion`, si es un vídeo explicativo: acuérdalo antes de montar.
4. `editar` por bloques pequeños, con una `nota` que el usuario entienda.
5. `revelar` para igualar el color.
6. `ver` siempre antes de dar algo por hecho: textos cortados, caras tapadas, planos repetidos.
7. `revisar` antes de exportar: busca huecos, planos oscuros, voz tapada y textos que no se leen. Cuenta los avisos y arregla solo lo que acepten o te hayan pedido. No mira ortografía ni si cumple el encargo: eso es cosa tuya.
8. `exportar` y comprobar con `exportaciones` que acaba.

## Recetas
- **Clips de IA:** quédate con el mejor trozo de cada uno (suelen fallar al principio o al final), planos de 1 a 3 s, mismo color para todos y una capa de ajuste encima para unirlos.
- **Hablar a cámara:** `limpiar` quita silencios, muletillas y tomas repetidas y pone subtítulos. Lee lo que ha quitado.
- **Quitar algo de lo que se dice:** `texto` da las frases del montaje con números de palabra; repite con `quitar` y el `sello`. Se van imagen, voz y subtítulos a la vez.
- **Copiar un estilo:** `referencia` y después `ritmo`. Copia duraciones y estructura, no imágenes, textos ni marcas ajenas.
- **Cámara rápida y lenta:** `velocidad` con claves, p. ej. `[[0,2.4],[0.9,2.4],[1.2,0.4],[2,0.4]]`. Ese clip va sin sonido.
- **Luces, humo o grano sobre negro:** en una pista superior con `fusion:"pantalla"`.
- **Varios formatos:** `exportar` con `formatos:["9:16","16:9","1:1"]`. Recorta por el centro: compruébalo antes.

## Para redes
Gancho en los 2 primeros segundos, un cambio visual cada 1-3 s, subtítulos grandes, y nada importante en el 15 % de arriba ni en el 20 % de abajo.
