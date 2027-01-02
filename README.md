<div align="center">

<img src="icono.png" width="88" alt="">

# Clipper

**Monta vídeos hablando con la IA que prefieras.**

[Descargar para Windows](https://github.com/Vanila-Hub/claque-tta/releases/latest) · [English](README.en.md)

</div>

![Modo Automático: temas, estilo y la semana de vídeos](docs/automatico.png)

En **Automático** eliges temas, estilo y días, y Clipper hace los vídeos: tú los apruebas. En **Pro** pones tus vídeos, cuentas qué quieres y la IA lo monta delante de ti, o lo ajustas todo a mano.

## Instalar

1. Baja `Clipper-Instalar-….exe` de la [última versión](https://github.com/Vanila-Hub/claque-tta/releases/latest).
2. Ábrelo. Se instala solo, sin permisos de administrador, y deja un icono en el Escritorio.
3. Pulsa **Conectar IA** y elige la tuya.

Hace falta Windows 10 u 11 de 64 bits. No hay que instalar nada más.

> **Windows puede avisar.** Clipper aún no lleva firma digital. Si sale "Windows protegió su PC", pulsa *Más información* y luego *Ejecutar de todas formas*. En un ordenador con el *Control inteligente de aplicaciones* activado, Windows no deja abrirlo. En cada versión está su `SHA256.txt` para comprobar que el archivo es el original.

## Qué hace

- **Vídeos desde cero.** Personajes, sitios y cámara en 3D, con 23 estilos para elegir, cada uno con su propio diseño de personajes. Sin Blender. Si no tienes idea, la piensa la IA.
- **Montar hablando.** Cortes, ritmo, color, música, textos y subtítulos.
- **Editar desde el texto.** Borras una frase de lo que se dice y se corta del vídeo.
- **Limpiar grabaciones.** Quita silencios, muletillas y tomas repetidas.
- **Subtítulos automáticos.** Se hacen en tu ordenador. La primera vez se bajan 490 MB.
- **Copiar el ritmo** de un vídeo de referencia con tu material.
- **Revisar y arreglar.** Busca huecos en negro, voz tapada, textos que no se leen… y tú decides qué se arregla.
- **Exportar** para TikTok, Reels, Shorts, YouTube y más, o llevarlo a DaVinci Resolve.
- **Publicar solo.** Eliges temas y prioridades, Clipper hace un vídeo para cada día tú lo apruebas. A su hora te avisa, copia el texto y abre YouTube, TikTok o Instagram para que lo subas. Si conectas YouTube, lo publica solo (hace falta [crear antes un acceso de Google](docs/youtube.md)). Con [Instagram](docs/instagram.md) conectado sale solo a su hora, y con [TikTok](docs/tiktok.md) te llega como borrador al móvil.
- **En español y en inglés.**

Tus vídeos originales nunca se modifican.

| Pro, con pistas, capas y ajustes | Sigue donde lo dejaste |
| --- | --- |
| ![Modo Pro con pistas, capas y ajustes](docs/pro.png) | ![Pantalla de inicio con los proyectos recientes](docs/inicio.png) |

## Con qué IA funciona

| Cómo | Cuáles |
| --- | --- |
| **Dentro de Clipper, con tu clave** | Claude, OpenAI, Gemini, OpenRouter y cualquier servicio compatible con OpenAI (Mistral, DeepSeek, Groq, xAI…) |
| **Dentro de Clipper, gratis en tu ordenador** | Ollama y LM Studio, con un modelo que use herramientas. Los muy pequeños se equivocan más |
| **Desde la aplicación que ya usas** | Claude, Claude Code, ChatGPT y Codex, Gemini CLI, OpenCode, Copilot CLI, VS Code, Cursor, LM Studio, Warp, Antigravity, Qwen Code, Kimi, Factory Droid, Kiro, Devin y Cline |
| **Cualquier otra** | Si admite servidores MCP locales, Clipper te da los datos para pegar |

Con clave, pagas a esa empresa lo que uses. La clave se guarda cifrada en tu ordenador. Para trabajar, la IA que elijas recibe lo que escribes y los fotogramas que necesita ver; con Ollama o LM Studio no sale nada de tu equipo.

## Desarrollo

Hacen falta Node 22 y `ffmpeg` y `ffprobe` en el PATH.

```
npm install
npm start
npm run prueba        # todas las pruebas
npm run instalador    # crea dist/Clipper-Instalar-<versión>.exe
```

| Carpeta | Qué hay |
| --- | --- |
| `nucleo/` | Proyecto, color, medios, exportación, IAs e idiomas |
| `ui/` | La ventana |
| `componentes/` | Piezas de React que se compilan para la ventana |
| `puente/` | Puente MCP entre la IA y la app |
| `habilidad/` | Guía de uso que Clipper deja a cada IA al conectarla |
| `prueba/` | Pruebas con la app de verdad |

Para publicar una versión: sube el número en `package.json`, escribe `docs/version.md` y sube una etiqueta `v0.0.0`. GitHub crea el instalador, lo instala en un Windows limpio, lo prueba y lo publica.

## Créditos

El 3D propio usa [three.js](https://github.com/mrdoob/three.js) (MIT). También van dentro las skills de [Genjutsu](https://github.com/AThevon/genjutsu) y [Design DNA](https://github.com/zanwei/design-dna) (MIT). [Lemo-Opuscar by Lemomo (LemoLab)](https://github.com/lemomo-ai/lemo-opuscar) (CC BY-NC) y [Claude Animated Shorts](https://github.com/mromidev/claude-animated-shorts) (MIT) solo se bajan si las pides.


[FFmpeg](https://ffmpeg.org) va incluido como programa aparte, con licencia GPL ([binarios](https://github.com/eugeneware/ffmpeg-static), [código](https://github.com/FFmpeg/FFmpeg)). Las skills de [LottieFiles](https://github.com/LottieFiles/motion-design-skill), [GreenSock](https://github.com/greensock/gsap-skills) y [CloudAI-X](https://github.com/CloudAI-X/threejs-skills) (MIT) y de [HyperFrames](https://github.com/heygen-com/hyperframes) y [Video Shotcraft](https://github.com/Vincentwei1021/video-shotcraft) (Apache 2.0) van en `skills/` con su licencia. Efectos de [PixelFX](https://github.com/patch-gg/pixelfx) (MIT) y sonidos hechos con [Earshot](https://github.com/Leonxlnx/earshot) (MIT) y de [uisfx](https://github.com/romainsimon/uisfx) (dominio público, CC0), más ocho grabaciones CC0 de [Freesound](https://freesound.org). [Electron](https://electronjs.org) (MIT), [HeroUI](https://heroui.com) y [Streamdown](https://streamdown.ai) (Apache 2.0), [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) (Apache 2.0), modelo de voz NVIDIA Parakeet (CC-BY-4.0), voces [Supertonic 3](https://huggingface.co/Supertone/supertonic-3) (OpenRAIL-M, se bajan aparte), voz natural en español [ZONOS3-Mini](https://github.com/Zyphra/ZONOS3-Mini) de Zyphra (motor MIT; modelo y voces Apache 2.0, se bajan aparte), voz de estudio [Chatterbox V3](https://github.com/resemble-ai/chatterbox) de Resemble AI [convertida por Masterx](https://huggingface.co/Masterx/chatterbox-multilingual-v3-ONNX) (MIT, se baja aparte) con [ONNX Runtime](https://onnxruntime.ai) (MIT) y sonidos de [Openverse](https://openverse.org) y fuentes con licencia OFL.

Clipper no está asociado a las empresas de IA ni a los programas que se nombran aquí.
