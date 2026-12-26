// Otros programas del ordenador: Blender (escenas 3D) y DaVinci Resolve (linea de tiempo FCPXML).
import fs from 'node:fs'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { pathToFileURL } from 'node:url'
import { avance, cola, dePista, duracion } from './tiempo.js'
export function buscar() {
  const r = {}, W = process.platform === 'win32', pf = [process.env.ProgramFiles, process.env['ProgramFiles(x86)']].filter(Boolean), hay = f => fs.existsSync(f) ? f : null
  if (process.env.CLIPPER_BLENDER) r.blender = process.env.CLIPPER_BLENDER
  else if (W) for (const p of pf) { const d = path.join(p, 'Blender Foundation'); if (fs.existsSync(d)) for (const v of fs.readdirSync(d).sort((a, b) => b.localeCompare(a, undefined, { numeric: true }))) r.blender ??= hay(path.join(d, v, 'blender.exe')) ?? undefined }
  else r.blender = ['/usr/bin/blender', '/Applications/Blender.app/Contents/MacOS/Blender'].find(hay)
  if (W) for (const p of pf) { r.davinci ??= hay(path.join(p, 'Blackmagic Design', 'DaVinci Resolve', 'Resolve.exe')) ?? undefined; const a = path.join(p, 'Adobe'); if (fs.existsSync(a)) for (const v of fs.readdirSync(a)) if (/^Adobe After Effects/.test(v)) r.aftereffects = path.join(a, v) }
  if (W && process.env.LOCALAPPDATA) r.capcut = hay(path.join(process.env.LOCALAPPDATA, 'CapCut')) ?? undefined
  return r
}
/** Ejecuta un script de Python en Blender sin abrir su ventana. */
export const blender = (exe, script, { cwd, alLinea, seguir }) => new Promise((ok, mal) => {
  const f = path.join(cwd, 'escena.py'); fs.writeFileSync(f, script); const p = spawn(exe, ['-b', '--factory-startup', '--python-exit-code', '1', '-P', f], { cwd, windowsHide: true }); let s = ''; seguir?.(p); const o = d => { s = (s + d).slice(-20000); alLinea?.(String(d)) }
  p.stdout.on('data', o); p.stderr.on('data', o); p.on('error', e => mal(Error('Blender no se abre: ' + e.message))); p.on('close', c => c === 0 ? ok(s) : mal(Error('Blender: ' + s.split('\n').filter(l => /error|line \d+|Traceback/i.test(l)).slice(-6).join(' | '))))
})
const X = s => String(s).replace(/[<>&"']/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[c])
/** Linea de tiempo para DaVinci Resolve o Final Cut. Los graficos van como un video aparte si se pasa "capa". */
export function fcpxml(p, capa) {
  const F = p.fps, ntsc = Math.abs(F - Math.round(F)) > .001, [n, d] = ntsc ? [1001, Math.round(F) * 1000] : [1, Math.round(F)], T = s => { const k = Math.round(s * F); return k ? `${k * n}/${d}s` : '0s' }, ids = new Map(), R = [`<format id="r0" name="Clipper" frameDuration="${n}/${d}s" width="${p.ancho}" height="${p.alto}" colorSpace="1-1-1 (Rec. 709)"/>`]
  const usados = [...new Set(p.clips.map(c => c.medio).filter(Boolean))]; usados.forEach((id, i) => { const m = p.medios[id], r = `m${i + 1}`; ids.set(id, r); if (m.tipo !== 'audio') R.push(`<format id="f${i + 1}" width="${m.ancho}" height="${m.alto}"${m.fps && m.tipo === 'video' ? ` frameDuration="${Math.abs(m.fps - Math.round(m.fps)) > .001 ? `1001/${Math.round(m.fps) * 1000}` : `1/${Math.round(m.fps)}`}s"` : ''}/>`); R.push(`<asset id="${r}" name="${X(id)}" start="0s" duration="${m.tipo === 'imagen' ? '3600s' : T(m.dur)}"${m.tipo !== 'audio' ? ` hasVideo="1" format="f${i + 1}"` : ''}${m.audio ? ' hasAudio="1" audioSources="1" audioChannels="2" audioRate="48000"' : ''}><media-rep kind="original-media" src="${X(pathToFileURL(m.ruta).href)}"/></asset>`) })
  const D = duracion(p), S = []; if (capa) R.push(`<asset id="cg" name="Graficos" start="0s" duration="${T(D)}" hasVideo="1" format="r0"><media-rep kind="original-media" src="${X(pathToFileURL(capa).href)}"/></asset>`)
  const v = p.pistas.filter(k => k.tipo === 'video' && !k.oculta), a = p.pistas.filter(k => k.tipo === 'audio' && !k.silenciada); let carril = 0
  for (const [L, s] of [[v, 1], [a, -1]]) { carril = 0; for (const k of L) { carril += s; for (const c of dePista(p, k.id)) { if (c.ajuste) continue; const m = p.medios[c.medio], R = Array.isArray(c.velocidad), q = R ? 1 : c.velocidad ?? 1, dur = c.dur + (s > 0 ? cola(p, c) : 0), vol = (c.volumen ?? 0) + (k.volumen ?? 0); S.push(`<asset-clip ref="${ids.get(c.medio)}" lane="${carril}" offset="${T(c.inicio)}" name="${X(c.id + ' ' + c.medio)}" start="${T(R ? 0 : (c.desde ?? 0) / q)}" duration="${T(c.dur)}">${R ? `<timeMap>${[...Array(25)].map((_, i) => `<timept time="${T(c.dur * i / 24)}" value="${T((c.desde ?? 0) + avance(c.velocidad, c.dur * i / 24))}" interp="linear"/>`).join('')}</timeMap>` : q !== 1 ? `<timeMap><timept time="0s" value="0s" interp="linear"/><timept time="${T(m.dur / q)}" value="${T(m.dur)}" interp="linear"/></timeMap>` : ''}${m.audio && vol ? `<adjust-volume amount="${vol}dB"/>` : ''}</asset-clip>`) } } }
  if (capa) S.push(`<asset-clip ref="cg" lane="${v.length + 1}" offset="0s" name="Graficos" start="0s" duration="${T(D)}"/>`)
  return `<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE fcpxml>\n<fcpxml version="1.9"><resources>\n${R.join('\n')}\n</resources><library><event name="${X(p.nombre)}"><project name="${X(p.nombre)}"><sequence format="r0" duration="${T(D)}" tcStart="0s" tcFormat="NDF" audioLayout="stereo" audioRate="48k"><spine><gap name="Base" offset="0s" start="0s" duration="${T(D)}">\n${S.join('\n')}\n</gap></spine></sequence></project></event></library></fcpxml>\n`
}
