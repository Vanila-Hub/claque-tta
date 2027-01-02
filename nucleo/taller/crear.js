// Pinta "Por dentro" en 3D con ventanas ocultas (ui/taller.html) y FFmpeg. Lo usa la herramienta "por_dentro".
import { BrowserWindow } from 'electron'
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { bin, ff } from '../medios.js'
import { repasa } from './ficha.js'
const vivas = new Set(), limpia = E => ({ ...E, escenas: E.escenas.map(e => ({ ...e, dur: cuanto(e) })) })
process.on('exit', () => { for (const p of vivas) p.kill() })
export const cuanto = e => Math.max(1.5, Number(e.dur) || String(e.voz ?? '').length / 14 + .3)
/** Una ventana oculta con la escena ya montada. Si el sistema corta el dibujo al arrancar (pasa sin tarjeta grafica), se abre otra. */
export async function abre(E) { for (let i = 0; ; i++) { const v = await ventana(E); try { await v.pide('X.cuadro(.1, 1).width'); return v } catch (e) { v.w.destroy(); if (i > 1 || !/SIN IMAGEN/.test(e.message)) throw e; await new Promise(r => setTimeout(r, 1500)) } } }
async function ventana(E) {
  const w = new BrowserWindow({ show: false, width: 200, height: 100, webPreferences: { sandbox: true, contextIsolation: true, backgroundThrottling: false } }); w.webContents.setWindowOpenHandler(() => ({ action: 'deny' })); w.webContents.on('will-navigate', e => e.preventDefault())
  let cae; const caida = new Promise((_, mal) => { cae = mal }); caida.catch(() => {}); w.webContents.on('render-process-gone', () => cae(Error('La ventana que dibuja se ha cerrado sola: puede que falte memoria grafica. Cierra otros programas y repite')))
  const pide = async c => { const r = await Promise.race([caida, w.webContents.executeJavaScript(`(async()=>{try{return{ok:await(${c})}}catch(e){return{mal:e.message}}})()`)]); if (r.mal !== undefined) throw Error(r.mal); return r.ok }
  try { await w.loadURL(`clipper://app/ui/${E.reto ? 'reto' : E.jugada ? 'jugada' : 'taller'}.html`); if (E.reto || E.jugada) await pide('new Promise(r => { const f = () => window.LISTO ? r(1) : setTimeout(f, 20); f() })'); await pide(`(window.X = V.prepara(${JSON.stringify(E).replace(/[\u2028\u2029]/g, ' ')}), 1)`) } catch (e) { w.destroy(); throw e } return { w, pide }
}
const bytes = u => Buffer.from(u.slice(u.indexOf(',') + 1), 'base64')
/** Cambios sueltos sobre unos datos guardados: piezas por su id, escenas por su numero (desde 1). */
export function cambia(B, { piezas, escenas, ambiente, acento }) { const E = structuredClone(B); if (ambiente) E.ambiente = ambiente; if (acento) E.acento = acento; for (const [id, v] of Array.isArray(piezas) ? piezas.map(p => [p.id, p]) : Object.entries(piezas ?? {})) { const i = E.piezas.findIndex(p => p.id === id); if (v === null) { if (i >= 0) E.piezas.splice(i, 1) } else if (i >= 0) E.piezas[i] = { ...E.piezas[i], ...v }; else E.piezas.push({ ...v, id }) } for (const [n, v] of Array.isArray(escenas) ? escenas.map((e, i) => [i + 1, e]) : Object.entries(escenas ?? {})) { const e = E.escenas[n - 1]; if (!e) throw Error(`No hay escena ${n}: hay ${E.escenas.length}`); E.escenas[n - 1] = { ...e, ...v, voz: e.voz, dur: e.dur } } return E }
/** Una foto por escena y lo que falta para llegar al nivel. */
export async function prueba(E0, cuales) {
  const E = limpia(E0); repasa(E); const [w, h] = E.pantalla ?? [1080, 1920], k = 540 / Math.min(w, h), v = await abre({ ...E, pantalla: [w, h].map(x => 2 * Math.round(x * k / 2)) })
  try { let t = 0; const T = E.escenas.map(e => { const a = t; t += e.dur; return a + e.dur * .75 }), L = (cuales?.length ? cuales.map(n => T[n - 1]).filter(x => x != null) : T).slice(0, 12); return { faltan: await v.pide('V.examen(X)'), foto: bytes(await v.pide(`V.hoja(X, ${JSON.stringify(L.length ? L : [T[0]])}, 6)`)) } } finally { v.w.destroy() }
}
/** El video entero, repartido entre dos ventanas. Sin buena tarjeta grafica baja el tamano y las pasadas para no eternizarse. */
export async function pinta(E, archivo, alHacer, fps = 30) {
  const n = Math.ceil(E.escenas.reduce((s, e) => s + e.dur, 0) * fps - 1e-6), d = fs.mkdtempSync(path.join(os.tmpdir(), 'clipper-taller-')), V = []
  try {
    let S = E, v = await abre(S); V.push(v); await v.pide('X.cuadro(.1, 2).width'); const t0 = Date.now(); for (const t of [.2, .4]) await v.pide(`X.cuadro(${t}, 6).toDataURL('image/jpeg', .5).length`)
    let ms = (Date.now() - t0) / 2; const N = E.reto ? ms < 500 ? 5 : 4 : ms < 260 ? 12 : ms < 700 ? 8 : 4; if (ms > 700) { v.w.destroy(); S = { ...E, pantalla: E.pantalla.map(x => 4 * Math.round(x / 8)) }; v = V[0] = await abre(S) } const K = n < 90 || ms > 700 || os.totalmem() < 7e9 ? 1 : 2; if (K > 1) V.push(await abre(S)); const H = V.map(() => 0)
    const esp = V.map(async ({ pide }, k) => { const a = Math.floor(n * k / K), z = Math.floor(n * (k + 1) / K), p = spawn(bin.ffmpeg, ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-vf', `scale=${E.pantalla.join(':')}:flags=lanczos,format=yuv420p`, '-c:v', 'libx264', '-crf', '17', '-preset', 'veryfast', `${d}/p${k}.mp4`], { stdio: ['pipe', 'ignore', 'pipe'], windowsHide: true }); vivas.add(p); let e = ''; p.stderr.on('data', x => { e = (e + x).slice(-2000) }); p.stdin.on('error', () => {}); const fin = new Promise((ok, mal) => { p.on('error', mal); p.on('close', c => { vivas.delete(p); c ? mal(Error('FFmpeg: ' + e.trim().slice(-300))) : ok() }) }); fin.catch(() => {})
      try { for (let i = a; i < z; i++) { const b = bytes(await pide(`X.cuadro(${i / fps}, ${N}).toDataURL('image/jpeg', .95)`)); if (p.exitCode !== null) break; if (!p.stdin.write(b)) await Promise.race([new Promise(r => p.stdin.once('drain', r)), fin]); H[k] = i - a + 1; if (i % 10 === 0) alHacer?.(H.reduce((x, y) => x + y, 0) / n) } } catch (x) { p.kill(); throw x } p.stdin.end(); await fin })
    try { await Promise.all(esp) } finally { await Promise.allSettled(esp) }
    fs.writeFileSync(d + '/l.txt', V.map((_, k) => `file 'p${k}.mp4'`).join('\n')); await ff(['-y', '-f', 'concat', '-safe', '0', '-i', d + '/l.txt', '-c', 'copy', '-movflags', '+faststart', archivo]); fs.writeFileSync(archivo.replace(/\.mp4$/, '.json'), JSON.stringify(E)); return archivo
  } finally { for (const v of V) if (!v.w.isDestroyed()) v.w.destroy(); await fs.promises.rm(d, { recursive: true, force: true, maxRetries: 8, retryDelay: 150 }).catch(() => {}) }
}
/** Que suena en cada momento: [segundo, efecto, dB]. */
export function suena(E0) {
  const E = repasa(E0), P = Object.fromEntries(E.piezas.map(p => [p.id, p])), R = []; let t = 0
  for (const e of E.escenas) { const L = []; if (e.golpe) { const g = t + (e.golpe === true ? .12 : e.golpe); L.push([g, 'golpe-grave', -6], [g + .02, 'mecanico-encaja', -9]) } if (e.desmonta || e.quita.length || e.muestra.length) L.push([t + .15, 'mecanico-suelta', -10], [t + .2, 'aire', -15]); if (e.monta.length) L.push([t + .5, 'mecanico-encaja', -9]); if (e.corta.length || e.transparenta.length) L.push([t + .2, 'aire', -12]); for (const m of e.mueve) L.push(m.dura > .9 ? [t + m.en, 'aire', -15] : [t + m.en + m.dura * .8, 'mecanico-encaja', -14]); for (const m of e.marcha) { const p = P[m.id]; L.push([t + m.en, ...(p.clase === 'agua' ? ['burbuja', -12] : p.tipo === 'flujo' ? ['aire', -13] : ['mecanico-abre', -13])]) } for (const n of e.notas) L.push([t + n.a, 'toque', -15]); L.sort((a, b) => a[0] - b[0]); let u = -9; for (const x of L) if (x[0] - u > .22 || x[2] > -9.5) { R.push(x); u = x[0] } t += e.dur }
  return R.filter(x => x[0] < t - .1)
}
