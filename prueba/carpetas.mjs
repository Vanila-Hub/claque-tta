// Las carpetas del calendario: dia, plataforma, video y texto. Sin ventana.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { ordena } from '../nucleo/carpetas.js'
const B = fs.mkdtempSync(path.join(os.tmpdir(), 'carpetas-')), P = path.join(B, 'publicar'), arbol = () => fs.existsSync(P) ? fs.readdirSync(P, { recursive: true }).filter(f => /\./.test(path.basename(f))).map(f => f.replaceAll('\\', '/')).sort() : []
try {
  const T = ['youtube', 'tiktok', 'instagram'], viejo = path.join(B, 'viejo.mp4'); fs.writeFileSync(viejo, 'video uno'); let v = { titulo: '¿Por qué? NFL: 10/10', descripcion: 'Hola', etiquetas: ['nfl', 'dos tres'], archivo: viejo }; const va = (dia, x = {}, sitios = T, ocupado = []) => { v = { ...v, ...x }; Object.assign(v, ordena({ base: B, dia, v, sitios, ocupado })) }
  va('2026-12-30'); assert.deepEqual(arbol(), ['Instagram', 'TikTok', 'YouTube'].flatMap(s => [`2026-12-30/${s}/Por qué NFL 1010.mp4`, `2026-12-30/${s}/Por qué NFL 1010.txt`])); assert.ok(fs.existsSync(viejo), 'el de antes no se toca'); assert.equal(v.archivo, viejo)
  const lee = s => fs.readFileSync(path.join(P, '2026-12-30', s, 'Por qué NFL 1010.txt'), 'utf8'); assert.match(lee('YouTube'), /TÍTULO\r\n¿Por qué\?[\s\S]*ETIQUETAS\r\nnfl, dos tres/); assert.match(lee('TikTok'), /#nfl #dostres/)
  assert.equal(fs.statSync(viejo).nlink, 4, 'no ocupa cuatro veces')
  va('2026-12-30', {}, ['tiktok']); assert.equal(arbol().length, 2); assert.ok(!fs.existsSync(path.join(P, '2026-12-30', 'YouTube')), 'la carpeta vacia se va')
  va('2026-12-31.1', { titulo: 'Otro' }, ['tiktok', 'youtube']); assert.deepEqual(arbol(), ['TikTok', 'YouTube'].flatMap(s => [`2026-12-31/${s}/Otro.mp4`, `2026-12-31/${s}/Otro.txt`])); assert.ok(!fs.existsSync(path.join(P, '2026-12-30')))
  const nuevo = path.join(P, '2026-12-31', 'TikTok', 'Otro (2).mp4'); fs.writeFileSync(nuevo, 'video retocado'); va('2026-12-31', { archivo: nuevo, copias: [...v.copias, nuevo] }, ['tiktok', 'youtube']); assert.equal(arbol().length, 4); assert.equal(fs.readFileSync(path.join(P, '2026-12-31/YouTube/Otro.mp4'), 'utf8'), 'video retocado'); assert.match(v.archivo, /TikTok.Otro\.mp4$/)
  const suyo = path.join(P, '2026-12-31', 'TikTok', 'Mio.mp4'); fs.writeFileSync(suyo, 'de la persona'); va('2026-12-31', { titulo: 'Mio' }, ['tiktok']); assert.equal(fs.readFileSync(suyo, 'utf8'), 'de la persona'); assert.match(v.archivo, /Mio \(2\)\.mp4$/); assert.equal(fs.readFileSync(v.archivo, 'utf8'), 'video retocado')
  va('2026-12-31', { titulo: 'Par' }, ['tiktok'], [path.join(P, '2026-12-31/TikTok/Par.mp4')]); assert.match(v.archivo, /Par \(2\)\.mp4$/); console.log('BIEN  carpetas por dia y plataforma')
} finally { fs.rmSync(B, { recursive: true, force: true }) }
