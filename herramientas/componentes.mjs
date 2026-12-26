// Compila las piezas de React (HeroUI y Streamdown) y sus estilos (Tailwind) para la ventana: ui/componentes.js y ui/componentes.css. Uso: node herramientas/componentes.mjs
import { build } from 'esbuild'
import { execFileSync } from 'node:child_process'
await build({ entryPoints: ['componentes/indice.js'], bundle: true, minify: true, format: 'esm', target: 'chrome140', jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' }, outfile: 'ui/componentes.js', logLevel: 'error', legalComments: 'eof' })
execFileSync(process.execPath, ['node_modules/@tailwindcss/cli/dist/index.mjs', '-i', 'componentes/componentes.css', '-o', 'ui/componentes.css', '--minify'], { stdio: 'inherit' })
