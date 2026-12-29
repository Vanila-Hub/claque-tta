// El enlace puente.json (puerto y clave del servidor local) nunca debe quedarse muerto:
// renovar() lo reescribe a mano y la vigilia lo revive solo, pase lo que pase con el archivo.
// Uso: node prueba/enlace.mjs
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { servir } from '../nucleo/servidor.js'
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'enlace-')), f = path.join(dir, 'puente.json')
const S = await servir(dir, () => ({}), { exe: 'x', args: [] }, undefined, 150)
const uno = JSON.parse(fs.readFileSync(f, 'utf8'))
assert.equal(uno.pid, process.pid); assert.ok(uno.clave && uno.puerto, JSON.stringify(uno))
fs.writeFileSync(f, '{"puerto":1,"clave":"muerto","pid":999999}')
S.renovar()
const dos = JSON.parse(fs.readFileSync(f, 'utf8'))
assert.deepEqual([dos.clave, dos.puerto, dos.pid], [uno.clave, uno.puerto, process.pid], 'renovar no revivió el enlace')
// la vigilia lo revive sola, sin que nadie llame a renovar(): así se cura un enlace obsoleto de una app que sí vive
fs.writeFileSync(f, '{"puerto":2,"clave":"muerto2","pid":888888}')
await new Promise(r => setTimeout(r, 500))
const tres = JSON.parse(fs.readFileSync(f, 'utf8'))
assert.deepEqual([tres.clave, tres.pid], [uno.clave, process.pid], 'la vigilia no revivió el enlace')
S.cerrar()
assert.ok(!fs.existsSync(f), 'cerrar no borró el enlace')
console.log('enlace: bien')