# Investigación: estilos de animación y voces libres (27-12-2026)

Solo se ha leído. No se ha copiado código ni dibujos de nadie: los personajes de `mundo/cuerpos.js` son propios.

## Estilos

| Repositorio | Qué aporta |
|---|---|
| [deenukhan/animation-styles](https://github.com/deenukhan/animation-styles) | 39 estilos por código, la misma escena en todos: tiza, ukiyo-e, vidriera, sombras, cine mudo |
| [doorlessai/explainer-video](https://github.com/doorlessai/explainer-video) | 133 plantillas en Three.js y Canvas, inspiradas en canales grandes de YouTube |
| [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 99 estilos, cada uno con su ficha y una película de muestra |
| [GODGOD126/opus-5-5-86-styles-in-motion](https://github.com/GODGOD126/opus-5-5-86-styles-in-motion) | 86 estilos: eliges entre tres y ves 20 segundos antes de seguir |
| [matinsizen/ai-3d-animator-skill](https://github.com/matinsizen/ai-3d-animator-skill) | 14 fichas completas: formas permitidas, material, luz, movimiento y sonido (MIT) |
| [riponcm/CharAI](https://github.com/riponcm/CharAI) | Personajes 2D que se guardan una vez y actúan en todas las escenas |
| [Hostlife22/art-motion](https://github.com/Hostlife22/art-motion) | 35 estilos; el mismo personaje se adapta a cada mundo |
| [JDhruv14/line-art-animation](https://github.com/JDhruv14/line-art-animation) | Figuras de tinta que caminan |
| [0xS4N4TG/papercut-explainer](https://github.com/0xS4N4TG/papercut-explainer) | Papel recortado: 24 fondos, 17 cámaras, 10 cortes |
| [zhuyansen/awesome-claude-video-skills](https://github.com/zhuyansen/awesome-claude-video-skills) | Lista de 180 repositorios con nota de seguridad |

Lo aprendido: un estilo es cuerpo, forma, cara, material, luz y movimiento a la vez. Si solo cambia el material, parece el mismo muñeco. La goma de los años 30 no tiene codos, lleva guantes y ojos de tarta ([fuente](https://en.wikipedia.org/wiki/Rubber_hose_animation)).

Ideas sin hacer: noticiario, art déco, Memphis, pegatinas, una sola línea, plano de circuito, libro desplegable, nube de puntos.

## Voces

Hoy: Chatterbox (MIT) por defecto y Supertonic 3 como rápida. Datos de las fichas y de los propios autores; solo ZONOS3-Mini está probada aquí (al final).

| Voz | Licencia | Español | Para Clipper |
|---|---|---|---|
| [ZONOS3-Mini](https://huggingface.co/Zyphra/ZONOS3-Mini) | Apache 2.0 | Sí, 43 idiomas | **Primera a probar.** Corre dentro del navegador con WebGPU, y Clipper es Chromium. 27 voces, emoción y ritmo por palabra |
| [Qwen3-TTS](https://github.com/gabriele-mastrapasqua/qwen3-tts) 0.6B y 1.7B | Apache 2.0 | Sí, 10 idiomas | Segunda. Hay versión que va solo con procesador |
| [VoxCPM2](https://huggingface.co/openbmb/VoxCPM2) | Apache 2.0 | Sí | Grande; pide tarjeta gráfica |
| [Ming-3.0-tts-0.5B](https://huggingface.co/inclusionAI/Ming-3.0-tts-0.5B) | MIT | Sí | 3 GB y Python; probada por sus autores en tarjetas de 80 GB |
| [Fish Audio Drama 3](https://huggingface.co/fishaudio/drama-3) | Propia, con límites de uso comercial | Sí | No vale para repartirla dentro de la app sin revisar la licencia |
| Voxtral, F5-TTS, XTTS-v2, OmniVoice | No comercial | — | Descartadas |

ZONOS3-Mini frente a ElevenLabs v4, según [su informe](https://arxiv.org/abs/2611.16525): parecido de voz 83,1 contra 82,9. En [una prueba pequeña de otros](https://www.promptus.ai/blog/clone-your-voice-free-local-ai-zonos3) gana en español, pero ElevenLabs suena más pulido y actúa mejor los susurros y el enfado. Los números los mide el propio fabricante. Chatterbox ya no tiene mantenimiento desde agosto de 2026 según una comparativa; hay que confirmarlo.

Para decidir: grabar las mismas diez frases en español con Chatterbox y ZONOS3-Mini, medir segundos por frase en este PC (tarjeta de 4 GB) y sin tarjeta, y que elija Franky de oído.

### Prueba en este PC (27-12-2026, tarjeta RTX A2000 de 4 GB)

Diez frases en español por voz, de mujer y de hombre. ZONOS3-Mini va en una ventana de Electron aislada, con la página oficial.

| | Chatterbox | ZONOS3-Mini |
|---|---|---|
| Descarga | 963 MB | 920 MB |
| Segundos por frase | 10 a 12 (procesador) | 0,7 a 2 (tarjeta gráfica) |
| Preparar | unos 10 s | sin medir por separado; 32 s con la descarga |
| Se entiende (Parakeet, sin contar números en cifras) | un fallo menor en 238 palabras | ninguno en 238 palabras |
| Memoria de la tarjeta | no usa | alrededor de 1,4 GB |

Sin probar: un PC sin tarjeta gráfica, inglés y clonar una voz. Trae dos voces en español (Ximena y Rodrigo); Clipper ofrece diez. El gusto lo decide Franky con `prueba/sal/voces/comparar-voces.html`, que no dice cuál es cuál hasta el final.
