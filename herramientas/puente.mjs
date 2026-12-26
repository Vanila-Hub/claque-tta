// Compila el puente MCP y crea dist/clipper.mcpb (extension de un clic para la app de Claude)
import { build } from 'esbuild'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
const v = JSON.parse(fs.readFileSync('package.json')).version, d = 'dist/mcpb'; fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d + '/server', { recursive: true })
await build({ entryPoints: ['puente/mcp.js'], bundle: true, platform: 'node', format: 'esm', target: 'node18', outfile: d + '/server/index.mjs', logLevel: 'error', banner: { js: "import{createRequire}from'node:module';const require=createRequire(import.meta.url);" } })
const { LISTA, GUIA } = await import('../nucleo/herramientas.js'), { z } = await import('zod'), tools = LISTA.map(h => ({ name: h.nombre, description: h.titulo }))
fs.writeFileSync('nucleo/herramientas.json', JSON.stringify({ guia: GUIA, lista: LISTA.map(h => { const { $schema, ...e } = z.toJSONSchema(z.object(h.campos)); return { name: h.nombre, description: h.descripcion, input_schema: e, titulo: h.titulo } }) }, null, 1))
fs.copyFileSync(d + '/server/index.mjs', 'puente/clipper.mjs') // el que usa Claude Code (.mcp.json)
if (fs.existsSync('icono.png')) fs.copyFileSync('icono.png', d + '/icon.png')
fs.writeFileSync(d + '/manifest.json', JSON.stringify({ manifest_version: '0.3', name: 'clipper', display_name: 'Clipper', version: v, description: 'Claude monta videos en la app Clipper de tu ordenador', author: { name: 'Vanila-Hub' }, ...(fs.existsSync('icono.png') && { icon: 'icon.png' }), server: { type: 'node', entry_point: 'server/index.mjs', mcp_config: { command: 'node', args: ['${__dirname}/server/index.mjs'], env: {} } }, tools, compatibility: { platforms: ['win32', 'darwin', 'linux'], runtimes: { node: '>=18' } } }, null, 2))
execFileSync('npx', ['-y', '@anthropic-ai/mcpb@2.1.2', 'pack', d, 'dist/clipper.mcpb'], { stdio: 'inherit', shell: process.platform === 'win32' })
