// Compila el motor 3D propio (mundo/ y three.js) en ui/mundo.js. Uso: node herramientas/mundo.mjs
import { build } from 'esbuild'
await build({ entryPoints: ['mundo/motor.js'], bundle: true, minify: true, format: 'esm', target: 'chrome140', outfile: 'ui/mundo.js', legalComments: 'eof', logLevel: 'error' })
await build({ entryPoints: ['taller/pagina.js'], bundle: true, minify: true, format: 'esm', target: 'chrome140', outfile: 'ui/taller.js', legalComments: 'eof', logLevel: 'error' }) // el estilo "Por dentro"
await build({ entryPoints: ['reto/pagina.js'], bundle: true, minify: true, format: 'esm', target: 'chrome140', outfile: 'ui/reto.js', legalComments: 'eof', logLevel: 'error' }) // el estilo "Reto de ritmo"
