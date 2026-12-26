// Compila el puente MCP y crea dist/claqueta.mcpb (extension de un clic para la app de Claude)
import { build } from 'esbuild'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
const v = JSON.parse(fs.readFileSync('package.json')).version, d = 'dist/mcpb'; fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d + '/server', { recursive: true })
await build({ entryPoints: ['puente/mcp.js'], bundle: true, platform: 'node', format: 'esm', target: 'node18', outfile: d + '/server/index.mjs', logLevel: 'error', banner: { js: "import{createRequire}from'node:module';const require=createRequire(import.meta.url);" } })
const src = fs.readFileSync('puente/mcp.js', 'utf8'), tools = [...src.matchAll(/^(?:t\('.*?; )?t\('(\w+)', '([^']+)'/gm)].map(m => ({ name: m[1], description: m[2] }))
if (fs.existsSync('icono.png')) fs.copyFileSync('icono.png', d + '/icon.png')
fs.writeFileSync(d + '/manifest.json', JSON.stringify({ manifest_version: '0.3', name: 'claqueta', display_name: 'Claqueta', version: v, description: 'Claude monta videos en la app Claqueta de tu ordenador', author: { name: 'Vanila-Hub' }, ...(fs.existsSync('icono.png') && { icon: 'icon.png' }), server: { type: 'node', entry_point: 'server/index.mjs', mcp_config: { command: 'node', args: ['${__dirname}/server/index.mjs'], env: {} } }, tools, compatibility: { platforms: ['win32', 'darwin', 'linux'], runtimes: { node: '>=18' } } }, null, 2))
execFileSync('npx', ['-y', '@anthropic-ai/mcpb@2.1.2', 'pack', d, 'dist/claqueta.mcpb'], { stdio: 'inherit', shell: process.platform === 'win32' })
