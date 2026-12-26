// Compila los componentes de HeroUI (React) y sus estilos (Tailwind) para la ventana: ui/heroui.js y ui/heroui.css. Uso: node herramientas/componentes.mjs
import { build } from 'esbuild'
import { execFileSync } from 'node:child_process'
await build({ entryPoints: ['componentes/deslizador.jsx'], bundle: true, minify: true, format: 'esm', target: 'chrome140', jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' }, outfile: 'ui/heroui.js', logLevel: 'error', legalComments: 'eof' })
execFileSync(process.execPath, ['node_modules/@tailwindcss/cli/dist/index.mjs', '-i', 'componentes/heroui.css', '-o', 'ui/heroui.css', '--minify'], { stdio: 'inherit' })
