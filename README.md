# Claqueta

Editor de vídeo de escritorio (Electron) que maneja Claude: tú le dices qué vídeo quieres y él lo monta mientras lo ves.

| Carpeta | Qué hay |
| --- | --- |
| `nucleo/` | Proyecto en texto, color, medios, exportación y servidor local |
| `ui/` | La ventana: visor, línea de tiempo y notas |
| `puente/` | Puente MCP entre Claude y la app |
| `prueba/` | Prueba de punta a punta |
| `DESIGN.md` | Guía de diseño, basada en la de VS Code |

## Arrancar
```
npm install
npm start
```
Hacen falta Node 22 y FFmpeg (con `ffprobe`) en el PATH.
