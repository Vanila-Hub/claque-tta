# Clipper

Editor de vídeo para quien no sabe editar. Pones tus vídeos de referencia y tu material, hablas con la IA que prefieras, acordáis el guion y él lo monta delante de ti.

| Carpeta | Qué hay |
| --- | --- |
| `nucleo/` | Proyecto en texto, color, medios, exportación y servidor local |
| `ui/` | La ventana: biblioteca, charla, guion, visor y línea de tiempo |
| `efectos/` | Efectos de sonido propios |
| `herramientas/` | Empaquetado, icono y pruebas |
| `puente/` | Puente MCP entre la IA y la app |
| `prueba/` | Prueba de punta a punta |
| `DESIGN.md` | Guía de diseño, basada en la de VS Code |

## Usarla
Descarga la versión para Windows, descomprímela y abre `Clipper.exe`. Lleva FFmpeg dentro. Tiene dos modos: **Fácil** (charla, vídeo y una tira de clips) y **Pro** (pistas, capas, color y ajustes). Para conectar una IA, botón "Conectar IA":

- **Dentro de Clipper:** con clave (Claude, OpenAI, Gemini, OpenRouter o cualquier servicio compatible con OpenAI) o con Ollama o LM Studio.
- **Desde su aplicación o consola:** Claude, Claude Code, ChatGPT y Codex, Gemini CLI, OpenCode, Copilot CLI, VS Code, Cursor y LM Studio, con un botón. Para otras, los datos listos para copiar.

## Desarrollo
```
npm install
node herramientas/puente.mjs      # compila el puente
npm start                         # hacen falta ffmpeg y ffprobe en el PATH
node herramientas/empaquetar.mjs win32
```
