// Exporta y saca fotogramas con el mismo grafo: lo que ve el agente es lo que sale.
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { ff } from './medios.js'
import { tabla, aCube, leerCube, sinColor } from './color.js'
import { avance, base, cola, dePista, duracion, fin, pistas, valor } from './tiempo.js'
export const DESTINOS = {
  youtube: { alto: 1080, crf: 18, max: '20M' }, youtube4k: { alto: 2160, crf: 18, max: '60M' }, tiktok: { alto: 1920, crf: 20, max: '12M' }, reels: { alto: 1920, crf: 20, max: '10M' }, shorts: { alto: 1920, crf: 20, max: '12M' },
  instagram: { crf: 20, max: '8M' }, x: { crf: 21, max: '10M' }, whatsapp: { corto: 1, alto: 720, crf: 27, max: '2M' }, borrador: { corto: 1, alto: 480, crf: 28, max: '3M' }, original: { crf: 16, max: '60M' }, prores: { prores: true }
}
const esc = (v, d, k = 1, o = 0) => { // fotogramas clave -> expresion de ffmpeg en t (tiempo del clip = t + o)
  if (!Array.isArray(v)) return String((v ?? d) * k); let e = String(v.at(-1)[1] * k)
  for (let i = v.length - 1; i > 0; i--) { const [a, x] = v[i - 1], [b, y] = v[i], p = `clip((t+${o}-(${a}))/${b - a},0,1)`; e = `if(lt(t+${o},${b}),${x * k}+(${(y - x) * k})*${(CURVA[v[i][2]] ?? CURVA.suave)(p)},${e})` } return e
}
const CURVA = { suave: p => `${p}*${p}*(3-2*${p})`, lineal: p => p, entrar: p => `pow(${p},3)`, salir: p => `(1-pow(1-${p},3))`, rebote: p => `(1+2.7*pow(${p}-1,3)+1.7*pow(${p}-1,2))`, fija: () => '0' } // las mismas de tiempo.js
/** Velocidad con claves: de segundo de material a segundo de salida, por tramos rectos en arbol. */
function curvaTiempo(v, o, D) {
  const n = Math.min(240, Math.max(12, Math.ceil(D * 24))), a0 = avance(v, o), P = [...Array(n + 1)].map((_, i) => [avance(v, o + D * i / n) - a0, D * i / n]), X = '((PTS-STARTPTS)*TB)'
  const rama = (i, j) => { if (j - i === 1) { const [a, x] = P[i], [b, y] = P[j]; return `${x.toFixed(6)}+(${X}-${a.toFixed(6)})*${((y - x) / (b - a)).toFixed(6)}` } const m = i + j >> 1; return `if(lt(${X},${P[m][0].toFixed(6)}),${rama(i, m)},${rama(m, j)})` }
  return `setpts='(${rama(0, n)})/TB'`
}
export function lut(c, m) { const cu = {}; for (const k of ['perfil', 'look']) if (/\.cube$/i.test(c[k] ?? '')) cu[k] = leerCube(fs.readFileSync(c[k], 'utf8')); return tabla(c, m.completo, cu) }
const FUSION = { pantalla: ['screen', 'black'], multiplicar: ['multiply', 'white'], sumar: ['addition', 'black'] } // sobre un fondo que no altera lo de debajo
const visibles = (p, a, b, tipo) => pistas(p, tipo).flatMap(k => dePista(p, k.id).filter(c => c.inicio < b - 1e-6 && fin(c) + (tipo === 'video' ? cola(p, c) : 0) > a + 1e-6))
function mascara(dir, w, h, R) { // rectangulo redondeado con borde suave
  const f = `m${w}x${h}r${Math.round(R)}.pgm`, q = path.join(dir, f); if (fs.existsSync(q)) return f; R = Math.min(R, w / 2, h / 2); const b = Buffer.alloc(w * h, 255), n = Math.ceil(R)
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const a = Math.round(255 * Math.min(1, Math.max(0, R + .5 - Math.hypot(R - x - .5, R - y - .5)))); for (const [i, j] of [[x, y], [w - 1 - x, y], [x, h - 1 - y], [w - 1 - x, h - 1 - y]]) b[j * w + i] = a }
  fs.writeFileSync(q, Buffer.concat([Buffer.from(`P5\n${w} ${h}\n255\n`), b])); return f
}
function grafo(p, a, n, W, H, dir) {
  const fps = p.fps, b = a + n / fps, ent = [], g = [`color=c=${p.fondo.replace('#', '0x')}:s=${W}x${H}:r=${fps},trim=end_frame=${n},format=gbrp[z0]`], E = W / p.ancho; let z = 0
  for (const c of visibles(p, a, b, 'video')) {
    if (c.ajuste) { // tine todo lo que tiene debajo
      const F = x => Math.round(x * fps), s = F(c.inicio) - F(a), u = Math.min(n, F(fin(c) + cola(p, c)) - F(a)); if (sinColor(c.color) || u <= Math.max(0, s)) continue; const f = `${c.id}.cube`; if (!fs.existsSync(path.join(dir, f))) fs.writeFileSync(path.join(dir, f), aCube(lut(c.color, { completo: true })))
      const q = [`lut3d=${f}:interp=tetrahedral`, 'format=gbrap'], K = Math.max(0, -s / fps), S0 = Math.max(0, s / fps); if (K) q.push(`setpts=PTS+${K}/TB`); if (c.entra) q.push(`fade=in:st=${S0}:d=${c.entra.dur}:alpha=1`); if (c.sale) q.push(`fade=out:st=${S0 + c.dur - c.sale.dur}:d=${c.sale.dur}:alpha=1`); if ((c.opacidad ?? 1) < 1) q.push(`colorchannelmixer=aa=${c.opacidad}`); if (K) q.push(`setpts=PTS-${K}/TB`)
      g.push(`[z${z}]split[p${z}][q${z}]`, `[q${z}]${q.join(',')}[j${z}]`, `[p${z}][j${z}]overlay=0:0:format=gbrp:enable='between(t,${(s - .5) / fps},${(u - .5) / fps})'[z${++z}]`); continue
    }
    const m = p.medios[c.medio], v = c.velocidad ?? 1, ramp = Array.isArray(v) && m.tipo !== 'imagen', F = x => Math.round(x * fps), i0 = Math.max(F(a), F(c.inicio)), i1 = Math.min(F(a) + n, F(fin(c) + cola(p, c))), N = i1 - i0; if (N <= 0) continue
    const o = (i0 - F(c.inicio)) / fps, e = c.encaje ?? {}, B = base(p, m, e), S = e.escala, sm = Array.isArray(S) ? Math.max(...S.map(k => k[1])) : S ?? 1, w = Math.max(2, Math.round(B.w * E * sm)), h = Math.max(2, Math.round(B.h * E * sm)), k = ent.filter(x => x === '-i').length, q = [], T = i0 / fps - a - o, L0 = ent.length
    m.tipo === 'imagen' ? ent.push('-loop', '1', '-framerate', String(fps), '-t', String(N / fps + .1), '-i', m.ruta) : ent.push('-ss', ((c.desde ?? 0) + avance(v, o)).toFixed(4), '-t', (avance(v, o + N / fps) - avance(v, o) + .5).toFixed(3), '-i', m.ruta)
    q.push(ramp ? curvaTiempo(v, o, N / fps) : `setpts=(PTS-STARTPTS)/${Array.isArray(v) ? 1 : v}`, `fps=${fps}`, 'tpad=stop_mode=clone:stop_duration=2', `trim=end_frame=${N}`, `setpts=N/${fps}/TB+${o}/TB`)
    const R = ((e.rotar ?? 0) + 360) % 360; if (R) q.push({ 90: 'transpose=1', 180: 'hflip,vflip', 270: 'transpose=2' }[R])
    if (e.recorte) { const [l, t, r, d] = e.recorte; q.push(`crop=iw*${1 - l - r}:ih*${1 - t - d}:iw*${l}:ih*${t}`) }
    const entra = c.entra && o < c.entra.dur ? c.entra.tipo : '', dirz = ['deslizar', 'subir', 'izquierda', 'bajar'].includes(entra), acerca = entra === 'zoom', corte = entra === 'barrido' || entra === 'circulo', x = Array.isArray(e.x), y = Array.isArray(e.y), quieto = !Array.isArray(S) && !x && !y && !dirz && !acerca, px = (.5 + (x ? 0 : e.x ?? 0)) * W - w / 2, py = (.5 + (y ? 0 : e.y ?? 0)) * H - h / 2
    const A = e.acercar; if (A) { const f = e.foco ?? [.5, .5], ex = esc(A, 1).replaceAll('(t+', '(it+'); q.push(`scale=${w * 2}:${h * 2}:flags=bicubic:in_color_matrix=${m.matriz ?? 'bt709'}`, `zoompan=z='${ex}':x='(iw-iw/zoom)*${f[0]}':y='(ih-ih/zoom)*${f[1]}':d=1:s=${w}x${h}:fps=${fps}`, `setpts=N/${fps}/TB+${o}/TB`, 'setsar=1') } else q.push(`scale=${w}:${h}:flags=bicubic:in_color_matrix=${m.matriz ?? 'bt709'}`); q.push( 'setsar=1', e.redondeo || corte ? 'format=gbrap' : 'format=gbrp')
    const MR = `[${k + 1}:v:0]format=gray`; if (corte) { const mw = Math.ceil(w / 4), mh = Math.ceil(h / 4), pr = `clip(T/${c.entra.dur},0,1)`, ps = `(${pr}*${pr}*(3-2*${pr}))`, di = entra === 'barrido' ? 'X/W' : 'hypot(X-W/2,Y-H/2)/(hypot(W,H)/2)'; g.push(`nullsrc=s=${mw}x${mh}:r=${fps}:d=${N / fps + .1},setpts=PTS+${o}/TB,format=gray,geq=lum='255*clip((${ps}*1.06-${di})/.06,0,1)',scale=${w}:${h}:flags=bilinear${e.redondeo ? `[t${k}]` : `[m${k}]`}`) }
    if (e.redondeo || corte) { if (e.redondeo) { ent.push('-i', mascara(dir, w, h, e.redondeo * E * sm)); g.push(corte ? `${MR}[r${k}];[t${k}][r${k}]blend=all_mode=multiply[m${k}]` : `${MR}[m${k}]`) } q.push(`null[n${k}];[n${k}][m${k}]alphamerge`) }
    let ox = Math.round(px), oy = Math.round(py)
    if (quieto && (w > W || h > H)) { const cx = Math.max(0, -ox), cy = Math.max(0, -oy), cw = Math.min(w - cx, W - Math.max(0, ox)), ch = Math.min(h - cy, H - Math.max(0, oy)); if (cw < 1 || ch < 1) { ent.length = L0; continue } q.push(`crop=${cw}:${ch}:${cx}:${cy}`); ox = Math.max(0, ox); oy = Math.max(0, oy) }
    if (!sinColor(c.color)) { const f = `${c.id}.cube`; if (!fs.existsSync(path.join(dir, f))) fs.writeFileSync(path.join(dir, f), aCube(lut(c.color, m))); q.push(`lut3d=${f}:interp=tetrahedral`) }
    let al = !!e.redondeo || corte; const alfa = () => { if (!al) { q.push('format=gbrap'); al = true } }
    if (['fundido', 'zoom'].includes(c.entra?.tipo) && o < c.entra.dur) { alfa(); q.push(`fade=in:st=0:d=${c.entra.dur}:alpha=1`) } else if (['negro', 'blanco'].includes(c.entra?.tipo) && o < c.entra.dur) q.push(`fade=in:st=0:d=${c.entra.dur}:color=${c.entra.tipo === 'negro' ? 'black' : 'white'}`)
    if (c.sale) { if (c.sale.tipo === 'fundido') alfa(); q.push(`fade=out:st=${c.dur - c.sale.dur}:d=${c.sale.dur}` + (c.sale.tipo === 'fundido' ? ':alpha=1' : `:color=${c.sale.tipo === 'negro' ? 'black' : 'white'}`)) }
    if ((c.opacidad ?? 1) < 1) { alfa(); q.push(`colorchannelmixer=aa=${c.opacidad}`) }
    if (Array.isArray(S) || acerca) { const pz = acerca ? `clip(t/${c.entra.dur},0,1)` : '', z = `(${Array.isArray(S) ? esc(S, 1, 1 / sm) : 1})` + (acerca ? `*(1.5-.5*${pz}*${pz}*(3-2*${pz}))` : ''); q.push(`scale=w='max(2,round(${w}*(${z})))':h='max(2,round(${h}*(${z})))':eval=frame:flags=bicubic`) }
    q.push(`setpts=PTS+${T}/TB`); const d = c.entra?.dur, pr = dirz ? `(1-clip((t-${T})/${d},0,1))` : '', s3 = dirz ? `*(${pr}*${pr}*(3-2*${pr}))` : ''
    const X = quieto ? ox : `${W}*(.5+${x ? esc(e.x, 0, 1, -T) : e.x ?? 0})-w/2` + (entra === 'deslizar' ? `+${W}${s3}` : entra === 'izquierda' ? `-${W}${s3}` : ''), Y = quieto ? oy : `${H}*(.5+${y ? esc(e.y, 0, 1, -T) : e.y ?? 0})-h/2` + (entra === 'subir' ? `+${H}${s3}` : entra === 'bajar' ? `-${H}${s3}` : '')
    const pega = `overlay=x='${X}':y='${Y}':eval=${quieto ? 'init' : 'frame'}:eof_action=pass:repeatlast=0:format=gbrp`, fu = FUSION[c.fusion]; g.push(`[${k}:v:0]${q.join(',')}[c${k}]`)
    if (fu) g.push(`color=c=${fu[1]}:s=${W}x${H}:r=${fps},trim=end_frame=${n},format=gbrp[f${k}]`, `[f${k}][c${k}]${pega}[h${k}]`, `[z${z}][h${k}]blend=all_mode=${fu[0]}[z${++z}]`); else g.push(`[z${z}][c${k}]${pega}[z${++z}]`)
  }
  return { ent, g, z, k: ent.filter(x => x === '-i').length }
}
export const hayGraficos = (p, a, b) => visibles(p, a, b, 'grafico').length > 0
const SAL = `scale=out_color_matrix=bt709:out_range=tv,format=yuv420p`, BT = ['-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709']
async function tramo(p, a, n, W, H, dir, lienzo, fuera, salida, op = {}) {
  const G = hayGraficos(p, a, a + n / p.fps), { ent, g, z, k } = grafo(p, a, n, W, H, dir), txt = path.join(dir, `g${Math.random().toString(36).slice(2)}.txt`)
  if (G) { ent.push('-f', 'rawvideo', '-pix_fmt', 'bgra', '-s', `${W}x${H}`, '-r', String(p.fps), '-i', 'pipe:0'); g.push(`[${k}:v]format=gbrap[gr]`, `[z${z}][gr]overlay=0:0:format=gbrp:alpha=straight:eof_action=pass[zf]`) } else g.push(`[z${z}]null[zf]`)
  g.push(`[zf]${fuera}[v]`); fs.writeFileSync(txt, g.join(';\n'))
  const entrada = G && (async s => { for (let i = 0; i < n; i++) { op.vivo?.(); const b = await lienzo(p, a + i / p.fps, W, H, op.fino); if (!s.write(b)) await new Promise(r => { const f = () => { s.off('drain', f); s.off('close', f); r() }; s.on('drain', f); s.on('close', f) }); if (s.destroyed) return } s.end() })
  try { return await ff([...ent, '-filter_complex_script', path.basename(txt), '-map', '[v]', ...salida], { cwd: dir, entrada: entrada || undefined, alProgreso: op.alProgreso, seguir: op.seguir }) } finally { fs.rmSync(txt, { force: true }) }
}
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'clipper-'))
/** Fotogramas ya compuestos. Devuelve JPEG. */
export async function ver(p, ts, lienzo, { ancho } = {}) {
  const dir = tmp(), n = ts.length, vert = p.alto > p.ancho, c = n === 1 ? 1 : vert ? Math.min(5, n) : Math.min(n <= 4 ? 2 : 3, n), W = Math.round((ancho ?? (n === 1 ? (vert ? 720 : 1280) : 1500 / c)) / 2) * 2, H = Math.round(W * p.alto / p.ancho / 2) * 2, F = []
  try {
    for (const [i, t] of ts.entries()) { const f = `f${i}.png`; await tramo(p, Math.max(0, Math.min(Math.round(t * p.fps), Math.round(duracion(p) * p.fps) - 1)) / p.fps, 1, W, H, dir, lienzo, 'format=rgb24', ['-frames:v', '1', f]); F.push(f) }
    if (n === 1) return (await ff(['-i', F[0], '-q:v', '3', '-f', 'mjpeg', '-'], { cwd: dir })).out
    return (await ff([...F.flatMap(f => ['-i', f]), '-filter_complex', `${F.map((_, i) => `[${i}]`).join('')}xstack=inputs=${n}:fill=0x202020:layout=${F.map((_, i) => `${(i % c) * W}_${Math.floor(i / c) * H}`).join('|')}`, '-frames:v', '1', '-q:v', '4', '-f', 'mjpeg', '-'], { cwd: dir })).out
  } finally { fs.rmSync(dir, { recursive: true, force: true }) }
}
/** Un fotograma del montaje sin textos, pequeño y en RGB, para medir su luz. */
export async function muestra(p, t) { const dir = tmp(), q = { ...p, clips: p.clips.filter(c => c.medio || c.ajuste) }, W = 160, H = Math.max(2, Math.round(W * p.alto / p.ancho / 2) * 2); try { return (await tramo(q, Math.round(t * p.fps) / p.fps, 1, W, H, dir, null, 'format=rgb24', ['-frames:v', '1', '-f', 'rawvideo', '-'])).out } finally { fs.rmSync(dir, { recursive: true, force: true }) } }
/** Solo textos y graficos, en ProRes 4444 con transparencia. */
export async function soloGraficos(p, salida, lienzo) {
  const n = Math.round(duracion(p) * p.fps), entrada = async s => { for (let i = 0; i < n; i++) { const b = await lienzo(p, i / p.fps, p.ancho, p.alto, true); if (!s.write(b)) await new Promise(r => s.once('drain', r)) } s.end() }
  return ff(['-f', 'rawvideo', '-pix_fmt', 'bgra', '-s', `${p.ancho}x${p.alto}`, '-r', String(p.fps), '-i', 'pipe:0', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuva444p10le', '-c:v', 'prores_ks', '-profile:v', '4444', ...BT, salida], { entrada })
}
/** Mezcla de sonido completa. */
export async function sonido(p, salida, { lufs = -14, codec = ['-c:a', 'aac', '-b:a', '256k'], cwd } = {}) {
  const D = duracion(p), ent = [], g = [], voz = p.clips.filter(c => c.voz && p.medios[c.medio]).map(c => [c.inicio, fin(c)]).sort((a, b) => a[0] - b[0]).reduce((r, [a, b]) => { if (r.length && a - r.at(-1)[1] < .5) r.at(-1)[1] = Math.max(b, r.at(-1)[1]); else r.push([a, b]); return r }, [])
  for (const k of p.pistas) if (k.tipo !== 'grafico' && !k.silenciada && !k.oculta) for (const c of dePista(p, k.id)) {
    const m = p.medios[c.medio]; if (!m?.audio || Array.isArray(c.velocidad) || (c.volumen ?? 0) <= -90) continue; const v = c.velocidad ?? 1, i = ent.filter(x => x === '-i').length, q = [], a = c.entra?.dur ?? .02, s = c.sale?.dur ?? .02
    ent.push('-ss', String(c.desde ?? 0), '-t', String(c.dur * v + .05), '-i', m.ruta); q.push('asetpts=PTS-STARTPTS', 'aresample=48000', 'aformat=channel_layouts=stereo'); let r = v; while (r > 2) { q.push('atempo=2'); r /= 2 } while (r < .5) { q.push('atempo=0.5'); r /= .5 } if (r !== 1) q.push(`atempo=${r}`)
    if (c.mejorar) q.push('highpass=f=85', 'afftdn=nr=20:nf=-38:tn=1', 'equalizer=f=250:t=q:w=1:g=-2', 'equalizer=f=3800:t=q:w=1.1:g=2.5', 'acompressor=threshold=-22dB:ratio=3:attack=6:release=130:makeup=2')
    q.push(`atrim=end=${c.dur}`, `volume=${(c.volumen ?? 0) + (k.volumen ?? 0)}dB`, `afade=in:d=${a}`, `afade=out:st=${Math.max(0, c.dur - s)}:d=${s}`)
    if (c.bajar) { const f = 10 ** ((c.bajar.db ?? -14) / 20), e = voz.filter(([x, y]) => y > c.inicio && x < fin(c)).map(([x, y]) => `clip((t-${x - c.inicio - .25})/.25,0,1)*clip((${y - c.inicio + .35}-t)/.35,0,1)`); if (e.length) q.push(`volume='1-${1 - f}*min(1,${e.join('+')})':eval=frame`) }
    q.push(`adelay=${Math.round(c.inicio * 1000)}:all=1`); g.push(`[${i}:a:0]${q.join(',')}[a${i}]`)
  }
  const n = g.length; if (!n) return ff(['-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-t', String(D), ...codec, salida], { cwd })
  const dir = tmp(); try { fs.writeFileSync(path.join(dir, 'a.txt'), [...g, `${g.map((_, i) => `[a${i}]`).join('')}amix=inputs=${n}:normalize=0:dropout_transition=0,apad,atrim=end=${D}${lufs == null ? '' : `,loudnorm=I=${lufs}:TP=-1.5:LRA=11`},aresample=48000[o]`].join(';\n')); return await ff([...ent, '-filter_complex_script', 'a.txt', '-map', '[o]', ...codec, salida], { cwd: dir }) } finally { fs.rmSync(dir, { recursive: true, force: true }) }
}
export async function exportar(p, salida, destino, lienzo, { alProgreso = () => {}, seguir, vivo, lufs } = {}) {
  const d = DESTINOS[destino] ?? (() => { throw Error(`Destino desconocido. Validos: ${Object.keys(DESTINOS).join(', ')}`) })(), T = Math.round(duracion(p) * p.fps); if (!T) throw Error('El proyecto esta vacio')
  let W = p.ancho, H = p.alto; if (d.alto) { const k = Math.min(1, d.corto ? d.alto / Math.min(W, H) : d.alto === 1920 || H <= W ? d.alto / H : d.alto / W); W = Math.round(W * k / 2) * 2; H = Math.round(H * k / 2) * 2 }
  const dir = tmp(), C = [0]; let nv = 0; for (const c of p.clips.filter(c => p.medios[c.medio] && p.pistas.find(k => k.id === c.pista).tipo === 'video').sort((a, b) => a.inicio - b.inicio)) { const f = Math.round(c.inicio * p.fps); if (++nv > 6 && f - C.at(-1) > p.fps) { C.push(f); nv = 1 } }
  const cortes = C.flatMap((a, i) => { const b = C[i + 1] ?? T, r = [], paso = Math.round(20 * p.fps); for (let x = a; x < b; x += paso) r.push([x, Math.min(paso, b - x)]); return r }), ext = d.prores ? 'mov' : 'mp4'
  try {
    const cod = d.prores ? ['-c:v', 'prores_ks', '-profile:v', '3', '-pix_fmt', 'yuv422p10le', ...BT] : ['-c:v', 'libx264', '-preset', 'medium', '-crf', String(d.crf), '-maxrate', d.max, '-bufsize', parseInt(d.max) * 2 + 'M', '-pix_fmt', 'yuv420p', ...BT, '-video_track_timescale', '90000']; let h = 0; const L = []
    for (const [i, [a, n]] of cortes.entries()) { vivo?.(); await tramo(p, a / p.fps, n, W, H, dir, lienzo, d.prores ? 'scale=out_color_matrix=bt709:out_range=tv,format=yuv422p10le' : SAL, ['-frames:v', String(n), '-r', String(p.fps), ...cod, `t${i}.${ext}`], { alProgreso: f => alProgreso((h + Math.min(f, n)) / T * .95), seguir, vivo, fino: d.prores }); h += n; L.push(`file 't${i}.${ext}'`) }
    vivo?.(); await sonido(p, path.join(dir, d.prores ? 's.wav' : 's.m4a'), { lufs, codec: d.prores ? ['-c:a', 'pcm_s16le'] : undefined }); fs.writeFileSync(path.join(dir, 'l.txt'), L.join('\n')); fs.mkdirSync(path.dirname(salida), { recursive: true })
    await ff(['-f', 'concat', '-safe', '0', '-i', 'l.txt', '-i', d.prores ? 's.wav' : 's.m4a', '-map', '0:v', '-map', '1:a', '-c', 'copy', '-movflags', '+faststart', path.resolve(salida)], { cwd: dir }); alProgreso(1); return { salida, ancho: W, alto: H, fotogramas: T, dur: T / p.fps, mb: +(fs.statSync(salida).size / 1e6).toFixed(1) }
  } finally { fs.rmSync(dir, { recursive: true, force: true }) }
}
