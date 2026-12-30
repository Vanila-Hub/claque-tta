// Lamina del vestuario en varios estilos, para mirar las siluetas. Uso: npx electron prueba/vestuario.mjs [estilos] [lugar] -> prueba/sal/vestuario.jpg
import { app, BrowserWindow, net, protocol } from 'electron'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { DIBUJO, mundo } from '../nucleo/mundo.js'
const R = path.resolve(import.meta.dirname, '..'), A = process.argv.slice(2).filter(x => !x.startsWith('-') && !x.includes('vestuario')), L = (A[0] ?? 'comic,cine,nocturno,manga').split(','), lugar = A[1] ?? 'castillo', W = 480, H = 440
export const TIPOS = { Rey: { armadura: '#8d949b', mascara: '#a4abb2', capucha: '#2c6b3f', capa: '#2c6b3f', tunica: '#2c6b3f' }, Soldado: { traje: '#26437c', pecho: 'estrella', escudo: '#b93434', pelo: '#c9a25a', peinado: 'corto', piel: '#f2c9a0' }, Sabio: { bata: '#f4f6f8', pelo: '#5a3d2b', peinado: 'corto', barba: true, piel: '#e0a878' }, Reina: { tunica: '#7a3f63', capa: '#c9a25a', corona: true, peinado: 'largo', piel: '#a86b43' }, Nino: { ser: 'nino', ropa: '#c9803a', peinado: 'rizado' } }
app.setPath('userData', R + '/prueba/sal/vestuario'); app.commandLine.appendSwitch('enable-unsafe-swiftshader'); protocol.registerSchemesAsPrivileged([{ scheme: 'estilos', privileges: { standard: true, secure: true, supportFetchAPI: true } }]); process.on('unhandledRejection', e => { console.error(e); app.exit(1) }); setTimeout(() => { console.log('FALLO: tarda'); app.exit(1) }, 110000)
app.whenReady().then(async () => {
  protocol.handle('estilos', r => { const u = new URL(r.url).pathname; return u === '/' ? new Response('<body>', { headers: { 'content-type': 'text/html' } }) : net.fetch(pathToFileURL(R + u)) }); const b = new BrowserWindow({ show: false, webPreferences: { backgroundThrottling: false } }); await b.loadURL('estilos://x/')
  const P = [[['Rey', 0], ['Soldado', 1.1], ['Reina', -1.1]], [['Rey', 0]], [['Sabio', -.6], ['Nino', .6]]], E = L.flatMap(id => P.map((g, i) => mundo({ lugar: i === 2 ? 'laboratorio' : lugar, quien: g.map(([n, x]) => ({ quien: n, hace: i === 2 && n === 'Sabio' ? 'senala' : 'quieto', en: [x, 0] })), cosas: i === 2 ? [{ cosa: 'pizarra', texto: '2,0024', en: [-1.6, -1.6] }, { cosa: 'maquina', en: [1.7, -1.7] }] : [], camara: [i === 1 ? 'primer-plano' : 'medio'] }, 0, TIPOS, { dibujo: id })))
  const u = await b.webContents.executeJavaScript(`(async () => { const { motor } = await import('/ui/mundo.js'), E = ${JSON.stringify(E)}, c = document.createElement('canvas'), g = document.createElement('canvas'); c.width = ${W * 2}; c.height = ${H * 2}; g.width = ${W * 3}; g.height = ${H} * E.length / 3; const x = g.getContext('2d'), m = motor(); for (let i = 0; i < E.length; i++) { m.pinta(E[i], 4, 1.2, c); x.drawImage(c, i % 3 * ${W}, (i / 3 | 0) * ${H}, ${W}, ${H}) } return g.toDataURL('image/jpeg', .9) })()`)
  fs.writeFileSync(R + '/prueba/sal/vestuario.jpg', Buffer.from(u.split(',')[1], 'base64')); console.log('hecho'); app.exit(0)
})
