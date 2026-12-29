---
name: Clipper
base: Los negros de la ventana Agents de VS Code (tema del usuario) y su guía de diseño (.github/skills/design-system)
colors:
  hueco: "#0B0D10"
  fondo: "#16191D"
  superficie: "#1B1E23"
  barra: "#1E2227"
  elevada: "#23272E"
  borde: "#2D323A"
  borde-control: "#3D434D"
  texto: "#D7DAE0"
  texto-secundario: "#989FAB"
  acento-morado: "#E342F5"
  acento-naranja: "#FF8A2A"
  acento-verde: "#22C97D"
  sobre-acento: "#0B0C0D"
typography:
  familia: "Segoe WPC, Segoe UI, system-ui, sans-serif"
  titulo: { fontSize: 26px, fontWeight: 600 }
  seccion: { fontSize: 13px, fontWeight: 600 }
  cuerpo: { fontSize: 13px, fontWeight: 400 }
  etiqueta: { fontSize: 11px, fontWeight: 400 }
rounded: { control: 7px, tarjeta: 10px, celda: 12px, ventana: 14px, clip: 4px }
spacing: [2, 4, 6, 8, 12, 16, 24]
stroke: 1px
---

# Diseño de Clipper

La ventana es para mirar: Claude monta y tú ves el vídeo, lees lo que hace y dejas notas.

## Reglas
1. **Manda el vídeo.** El visor es lo más grande. Los paneles se apartan antes que él.
2. **Los neutros ordenan, el acento señala.** El acento marca solo la acción principal, el cursor de tiempo, la selección, el foco y las notas del usuario. No se usa de adorno.
3. **Texto oscuro sobre el acento.** El blanco sobre `#E342F5` no llega al contraste mínimo de 4.5:1; `#0B0C0D` sí, con los tres colores.
4. **El foco se ve siempre** con un borde del acento. Hover, selección y foco son distintos.
5. **Un trazo por borde**, de 1 px. Primero espacio, después línea.
6. **Dos pesos:** 400 y 600. Sin etiquetas en mayúsculas ni texto por debajo de 11 px.
7. **El color nunca va solo:** el estado también se dice con palabras.
8. **Radios por función:** 7 px en controles, 10 px en tarjetas, 14 px en ventanas y 4 px en clips.
9. **Los deslizadores son el Slider de HeroUI v3**, con los colores de Clipper y el tirador blanco (`componentes/`). El resto de controles siguen el estilo de shadcn y HeroUI con CSS propio, al final de `ui/estilo.css`. El foco lleva un halo del acento; los botones ceden un poco al pulsar.
10. **Dos modos, y nada más arriba.** «Mis vídeos» es para quien no quiere editar: temas, estilo y días, sin chat ni línea de tiempo. «Editar» es el editor, con dos vistas del mismo proyecto. Arriba solo hay esas dos pestañas: el interruptor Sencilla/Completa va dentro de Editar, arriba del vídeo, a mano y a un clic. Sencilla enseña chat, vídeo y una tira. Completa añade pistas, capas y ajustes. Nada se pierde al cambiar. Lo nuevo entra en Completa salvo que lo necesite quien nunca ha editado. **Sencilla enseña cada cosa cuando hace falta** (`data-etapa`): vacío, solo la conversación; con material, la biblioteca y el vídeo; con montaje, la línea de tiempo, Texto, Revisar y Exportar. Lo que se usa poco va detrás de un botón (Opciones, Ajustes).
11. **Curvas, colores del plano y medidor de volumen** solo en Editar, vista Completa. El medidor usa verde, ámbar y rojo; el acento queda para la selección.
12. **Revisar propone, el usuario decide.** Cada aviso dice qué pasa, cuándo y qué cambiaría. El acento va solo en el botón que arregla todo.
13. **Editar es un editor completo con diseño propio.** Toma de otros editores lo que se puede hacer, no su aspecto. Cada herramienta manual tiene su camino con la IA.
14. **El chat se lee como un texto, no como globos.** La IA escribe en markdown a todo el ancho; solo lo tuyo va en globo. La caja de escribir es un solo marco: texto arriba, mandos abajo y un botón redondo que envía o para. La calidad del 3D va ahí, en un botón que abre un globo con el deslizador de cuatro puntos y dice cuánto tarda cada una.
15. **Sin barra de Windows:** la cabecera hace de barra de título.
16. **Material ordenado por tipo.** Vídeos y fotos en miniatura, audio en lista con su onda. Con más de 4 archivos, buscador y filtro. Añadir y Referencias siempre a la vista.
17. **El inicio pone primero lo último.** Un solo botón con acento: Continuar, o Crear si aún no hay proyectos.
18. **Cada cual con su avatar**, una vez por turno: la IA, la marca de Clipper con el acento; la persona, una silueta neutra. Los pasos llevan icono y texto discreto.
19. **El texto del vídeo se lee como un documento.** Frases con su segundo a la izquierda, pausas en pequeño. Lo elegido va en acento y el botón dice cuánto se corta antes de cortarlo.
20. **Bento.** Cada zona es una tarjeta (`.celda`) de 12 px de radio, con borde fino, título arriba a la izquierda y su dato a la derecha. Entre tarjetas, 8 px de fondo `#0B0D10`. Una tarjeta, un asunto; nunca tarjetas dentro de tarjetas salvo listas. Vale también en Inicio y en las ventanas.
21. **Sesiones y permisos.** Las sesiones van en una lista a la izquierda, con un + que las crea eligiendo la IA. Cada fila lleva nombre, estado con icono y palabras, y un menú. El color solo avisa: trabajando, pide permiso, ha terminado o ha fallado. Un permiso sale encima del mensaje, con borde de acento: quién quiere hacer qué, el dato exacto y dos botones.
22. **La IA se elige donde se escribe.** Un botón en la caja del mensaje dice con qué IA y modelo hablas. Al abrirlo, tus IA a la izquierda y sus modelos a la derecha. Cambiar no borra lo hablado: una línea fina en el chat dice quién sigue.
23. **Mis vídeos es una semana a la vista.** Arriba los temas con su prioridad, en medio siete tarjetas verticales y abajo las cuentas. El color de cada tema sale de las pistas; el acento va solo en el siguiente paso: hacer o aprobar. Nada sale sin una ventana que enseña título, día y canal.
24. **Clic derecho, el menú de siempre** (el del sistema): deshacer, cortar, copiar, pegar, eliminar y seleccionar todo.
25. **Los estilos se eligen mirando.** Cuadrícula de miniaturas con su nombre debajo, como las LUTs; al pasar el ratón, se mueven. La elegida lleva borde de acento. Pulsar aplica y cierra. «Todo el vídeo» o «Solo esta escena» sale solo si hay una escena elegida.
26. **Una versión nueva no interrumpe.** Se baja en silencio y sale un botón verde arriba, el único verde de la barra. Nunca una ventana encima del trabajo.
27. **Pasar el ratón se nota siempre.** Todo botón cambia de fondo o de borde de forma visible; nunca al mismo color que ya tenía. Se mide con `node prueba/sencillo.mjs raton`.

## Temas
| Tema | Acento | Uso |
| --- | --- | --- |
| Morado | `#E342F5` | Por defecto |
| Naranja | `#FF8A2A` | Opción |
| Verde | `#22C97D` | Opción. Aproximación al verde de *Owari no Seraph*; no hay un código oficial |

El tema cambia solo el acento. Los colores de las pistas son fijos, para reconocerlas siempre: vídeo `#6E4C8F`, gráficos `#8A6428`, sonido `#2F6F73`.
