# Clipper

Editor de vídeo para quien no sabe editar. Pones tus vídeos de referencia y tu material, hablas con Claude, acordáis el guion y él lo monta delante de ti.

| Carpeta | Qué hay |
| --- | --- |
| `nucleo/` | Proyecto en texto, color, medios, exportación y servidor local |
| `ui/` | La ventana: biblioteca, charla, guion, visor y línea de tiempo |
| `efectos/` | Efectos de sonido propios |
| `herramientas/` | Empaquetado, icono y pruebas |
| `puente/` | Puente MCP entre Claude y la app |
| `prueba/` | Prueba de punta a punta |
| `DESIGN.md` | Guía de diseño, basada en la de VS Code |

## Usarla
Descarga la versión para Windows, descomprímela y abre `Clipper.exe`. Lleva FFmpeg dentro. Para conectar Claude hay dos caminos:

- **Clave de la API:** hablas con Claude dentro de Clipper y pagas a Anthropic por uso.
- **App de Claude:** instalas la extensión `clipper.mcpb` y hablas con Claude desde su app, con tu plan.

## Desarrollo
```
npm install
node herramientas/puente.mjs      # compila el puente
npm start                         # hacen falta ffmpeg y ffprobe en el PATH
node herramientas/empaquetar.mjs win32
```
