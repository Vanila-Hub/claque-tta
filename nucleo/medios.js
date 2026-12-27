import { execFile, spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { partes } from './musica.js'
export const VID = /\.(mp4|mov|m4v|mts|m2ts|mkv|webm|avi|mxf)$/i, IMG = /\.(jpe?g|png|webp|bmp|gif)$/i, AUD = /\.(mp3|wav|m4a|aac|flac|ogg|opus)$/i
export const bin = { ffmpeg: 'ffmpeg', ffprobe: 'ffprobe' }
const vivos = new Set(); export const matarTodo = () => vivos.forEach(p => p.kill('SIGKILL'))
export function ff(args, { cwd, entrada, alProgreso, max = 1 << 28, seguir } = {}) {
  return new Promise((ok, mal) => {
    const p = spawn(bin.ffmpeg, ['-hide_banner', ...(entrada ? [] : ['-nostdin']), '-y', ...args], { cwd, windowsHide: true, stdio: [entrada ? 'pipe' : 'ignore', 'pipe', 'pipe'] }), o = []; let e = '', n = 0; vivos.add(p); seguir?.(p)
    p.stdout.on('data', d => { n += d.length; if (n <= max) o.push(d) }); p.stderr.on('data', d => { e = (e + d).slice(-60000); const m = /frame=\s*(\d+)/.exec(String(d)); if (m) alProgreso?.(+m[1]) })
    p.on('error', x => { vivos.delete(p); mal(Error('No se pudo abrir FFmpeg: ' + x.message)) }); p.on('close', c => { vivos.delete(p); c === 0 ? ok({ out: Buffer.concat(o), err: e }) : mal(Error('FFmpeg: ' + (e.split('\n').filter(l => l.trim() && !/^\s*(Stream|Metadata|Duration|frame=|\[out|Input|Output)/.test(l)).slice(-4).join(' | ') || 'cancelado'))) })
    if (entrada) { p.stdin.on('error', () => {}); entrada(p.stdin).catch(x => { p.kill(); mal(x) }) }
  })
}
const sondeo = f => new Promise((ok, mal) => execFile(bin.ffprobe, ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', f], { windowsHide: true, maxBuffer: 1 << 24 }, (e, o) => e ? mal(Error('No se puede leer ' + path.basename(f))) : ok(JSON.parse(o))))
const LOGS = /\b(s-?log ?[23]|canon ?log ?[23]?|c-?log ?[23]?|v-?log|f-?log ?2?|n-?log|d-?log ?m?|apple ?log)\b/i
const aPerfil = g => { const k = g.toLowerCase().replace(/[\s_-]/g, ''); return { canonlog: 'clog', canonlog2: 'clog2', canonlog3: 'clog3', dlogm: 'generico' }[k] ?? (/^(slog[23]|clog[23]?|vlog|flog2?|nlog|dlog|applelog|hlg)$/.test(k) ? k : null) }
export async function leer(ruta) {
  const st = fs.statSync(ruta), j = await sondeo(ruta), v = j.streams.find(s => s.codec_type === 'video' && !s.disposition?.attached_pic), a = j.streams.some(s => s.codec_type === 'audio'), tipo = IMG.test(ruta) ? 'imagen' : v && !AUD.test(ruta) ? 'video' : a ? 'audio' : null
  if (!tipo) throw Error('Sin video ni sonido: ' + path.basename(ruta)); const m = { ruta, tipo, dur: tipo === 'imagen' ? 0 : +(j.format.duration ?? 0), audio: a, bytes: st.size, fecha: j.format.tags?.creation_time ?? st.mtime.toISOString() }
  if (v) {
    const giro = Math.abs(+(v.side_data_list?.find(d => d.rotation != null)?.rotation ?? v.tags?.rotate ?? 0)) % 180 === 90, [n, d] = (v.r_frame_rate ?? '0/1').split('/'); let g = null; const x = ruta.replace(/\.[^.]+$/, 'M01.XML')
    try { g = /CaptureGammaEquation" value="([^"]*)/.exec(fs.readFileSync(x, 'utf8'))?.[1] } catch {}
    g ??= LOGS.exec([j.format, ...j.streams].flatMap(o => Object.values(o.tags ?? {})).join(' '))?.[1] ?? { 'arib-std-b67': 'hlg' }[v.color_transfer]
    Object.assign(m, { ancho: giro ? v.height : v.width, alto: giro ? v.width : v.height, fps: +(n / d).toFixed(3), completo: v.color_range === 'pc' || /yuvj/.test(v.pix_fmt ?? '') || tipo === 'imagen', matriz: v.color_space && v.color_space !== 'unknown' && v.color_space !== 'gbr' ? v.color_space : null, codec: v.codec_name, log: g ? aPerfil(g) : null }); if (v.color_transfer === 'smpte2084') m.aviso = 'HDR PQ: convierte antes a HLG o SDR'
  }
  return m
}
export function recorrer(ruta, hondo = 5) {
  const s = fs.statSync(ruta, { throwIfNoEntry: false }); if (!s) throw Error('No existe: ' + ruta); if (s.isFile()) return [ruta]
  return fs.readdirSync(ruta, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true })).flatMap(d => { const f = path.join(ruta, d.name); return d.isDirectory() ? (hondo > 0 && d.name[0] !== '.' ? recorrer(f, hondo - 1) : []) : (VID.test(f) || AUD.test(f) || (IMG.test(f) && !/^c\d+t\d+\.jpe?g$/i.test(d.name))) ? [f] : [] })
}
export const idDe = (ruta, usados) => { const b = path.basename(ruta).replace(/\.[^.]+$/, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w-]+/g, '_').slice(0, 40) || 'medio'; let i = b, n = 2; while (usados[i]) i = `${b}_${n++}`; return i }
// --- copias ligeras para la vista previa ---
export class Copias {
  constructor(dir, alListo) { this.dir = dir; fs.mkdirSync(dir, { recursive: true }); this.alListo = alListo; this.cola = []; this.activas = 0; this.estado = new Map() }
  ruta(m) { return path.join(this.dir, crypto.createHash('sha1').update(m.ruta + m.bytes).digest('hex').slice(0, 20) + (m.tipo === 'imagen' ? '.jpg' : m.tipo === 'audio' ? '.m4a' : '.mp4')) }
  lista(m) { const f = this.ruta(m); return fs.existsSync(f) ? f : null }
  pedir(id, m) { if (this.lista(m)) return true; if (!this.estado.has(m.ruta)) { this.estado.set(m.ruta, 'cola'); this.cola.push([id, m]); this.#andar() } return false }
  async #andar() {
    while (this.activas < 2 && this.cola.length) {
      const [id, m] = this.cola.shift(), f = this.ruta(m), t = f.replace(/(\.\w+)$/, '.p$1'); this.activas++
      const v = `scale=w='min(960,iw)':h=-2:in_color_matrix=${m.matriz ?? 'bt709'}:out_color_matrix=bt709:out_range=${m.tipo === 'imagen' ? 'pc' : 'tv'},format=${m.tipo === 'imagen' ? 'yuvj420p' : 'yuv420p'}`
      ff(m.tipo === 'imagen' ? ['-i', m.ruta, '-frames:v', '1', '-vf', v, '-q:v', '3', t] : m.tipo === 'audio' ? ['-i', m.ruta, '-vn', '-c:a', 'aac', '-b:a', '160k', t] : ['-i', m.ruta, '-map', '0:v:0', '-map', '0:a:0?', '-vf', v, '-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '24', '-g', '12', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-ac', '2', '-ar', '48000', '-b:a', '128k', '-movflags', '+faststart', t])
        .then(() => { fs.renameSync(t, f); this.estado.set(m.ruta, 'lista'); this.alListo(id) }, e => { this.estado.set(m.ruta, 'error: ' + e.message); this.alListo(id) }).finally(() => { this.activas--; this.#andar() })
    }
  }
}
/** Hoja de contacto de un medio. */
export async function hoja(m, { n = 9, desde = 0, hasta } = {}) {
  if (m.tipo === 'imagen') return (await ff(['-i', m.ruta, '-frames:v', '1', '-vf', "scale='min(1280,iw)':-2", '-q:v', '4', '-f', 'mjpeg', '-'])).out
  hasta = Math.min(hasta ?? m.dur, m.dur); n = Math.min(24, Math.max(1, n)); const c = n <= 3 ? n : m.alto > m.ancho ? Math.min(6, n) : Math.ceil(Math.sqrt(n)), an = Math.floor(1500 / c / 2) * 2, d = hasta - desde, ts = [...Array(n)].map((_, i) => desde + d * (i + .5) / n)
  const ent = ts.flatMap(t => ['-ss', Math.max(0, Math.min(t, m.dur - .1)).toFixed(3), '-t', '0.2', '-i', m.ruta]), al = Math.round(an * m.alto / m.ancho / 2) * 2
  const g = ts.map((t, i) => `[${i}:v:0]select=eq(n\\,0),scale=${an}:${al}:in_color_matrix=${m.matriz ?? 'bt709'},setsar=1,setpts=0[f${i}]`).join(';') + ';' + ts.map((_, i) => `[f${i}]`).join('') + (n > 1 ? `xstack=inputs=${n}:fill=black:layout=${ts.map((_, i) => `${(i % c) * an}_${Math.floor(i / c) * al}`).join('|')}` : 'null') + '[o]'
  return { img: (await ff([...ent, '-filter_complex', g, '-map', '[o]', '-frames:v', '1', '-q:v', '4', '-f', 'mjpeg', '-'])).out, tiempos: ts.map(t => +t.toFixed(2)), columnas: c }
}
export const pixeles = async (m, t) => (await ff([...(m.tipo === 'imagen' ? [] : ['-ss', Math.max(0, t).toFixed(3)]), '-i', m.ruta, '-frames:v', '1', '-vf', `scale=160:90:in_color_matrix=${m.matriz ?? 'bt709'}`, '-pix_fmt', 'rgb24', '-f', 'rawvideo', '-'])).out
/** Volumen medio (LUFS) de un tramo. */
export async function nivel(m, desde, dur) { const { err } = await ff(['-ss', String(desde), '-t', String(dur), '-i', m.ruta, '-vn', '-af', 'ebur128', '-f', 'null', '-']); return +(/I:\s+(-?[\d.]+) LUFS\s+Threshold/.exec(err.slice(err.lastIndexOf('Summary')))?.[1] ?? -70) }
/** Tramos en los que no suena nada: [[desde, hasta], ...]. */
export async function callados(f, D, { umbral = -50, minimo = 1 } = {}) { const { err } = await ff(['-i', f, '-af', `silencedetect=n=${umbral}dB:d=${minimo}`, '-f', 'null', '-']), b = [...err.matchAll(/silence_end: ([\d.]+)/g)].map(x => +x[1]); return [...err.matchAll(/silence_start: (-?[\d.]+)/g)].map((x, i) => [Math.max(0, +x[1]), b[i] ?? D]) }
/** Silencios, volumen y pulso. */
export async function analizarAudio(m, { umbral = -35, minimo = .4 } = {}) {
  const { out, err } = await ff(['-i', m.ruta, '-vn', '-ac', '1', '-ar', '11025', '-af', `silencedetect=n=${umbral}dB:d=${minimo},ebur128`, '-f', 'f32le', '-'], { max: 1 << 29 }), sil = [], a = [...err.matchAll(/silence_start: (-?[\d.]+)/g)].map(x => Math.max(0, +x[1])), b = [...err.matchAll(/silence_end: ([\d.]+)/g)].map(x => +x[1]); a.forEach((x, i) => sil.push([+x.toFixed(2), +(b[i] ?? m.dur).toFixed(2)]))
  const x = new Float32Array(out.buffer.slice(out.byteOffset, out.byteOffset + (out.length & ~3))), H = 128, sr = 11025 / H, N = Math.floor(x.length / H), flujo = new Float32Array(N), fuerza = new Float32Array(N); let p = 0
  for (let i = 0; i < N; i++) { let e = 0; for (let k = 0; k < H; k++) e += x[i * H + k] ** 2; fuerza[i] = e / H; const l = Math.log1p(e * 40); flujo[i] = Math.max(0, l - p); p = l }
  const M = Math.min(N, Math.floor(sr * 90)), o0 = Math.floor((N - M) / 2), ac = L => { let s = 0; const i0 = Math.floor(L), f = L - i0; for (let i = o0; i < o0 + M - i0 - 1; i++) s += flujo[i] * (flujo[i + i0] * (1 - f) + flujo[i + i0 + 1] * f); return s }
  let mejor = [0, 0]; for (let bpm = 65; bpm <= 180; bpm += .25) { const L = sr * 60 / bpm, s = (ac(L) + .5 * ac(2 * L)) * Math.exp(-.5 * (Math.log2(bpm / 115) / .9) ** 2); if (s > mejor[0]) mejor = [s, bpm] }
  let ritmo = null
  if (mejor[0] > 0 && m.dur > 8) { // afina el pulso y la fase con toda la pieza
    let r = [0, 0, 0]; for (let q = 60 / mejor[1] * .985; q < 60 / mejor[1] * 1.015; q += .0002) for (let f = 0; f < 24; f++) { let s = 0; for (let t = f / 24 * q; t < m.dur; t += q) { const i = Math.round(t * sr); s += Math.max(flujo[i] ?? 0, flujo[i + 1] ?? 0) } if (s * q > r[0]) r = [s * q, q, f / 24 * q] }
    const media = flujo.reduce((a, b) => a + b, 0) / N; ritmo = { bpm: +(60 / r[1]).toFixed(2), pulso: +r[1].toFixed(4), primer_pulso: +r[2].toFixed(3), claridad: +(r[0] / m.dur / (media || 1)).toFixed(1) }
  }
  return { dur: +m.dur.toFixed(2), lufs: +(/I:\s+(-?[\d.]+) LUFS\s+Threshold/.exec(err.slice(err.lastIndexOf('Summary')))?.[1] ?? NaN), silencios: sil, ritmo, ...(ritmo && { cortes: [...Array(40)].map((_, i) => +(ritmo.primer_pulso + i * 4 * ritmo.pulso).toFixed(2)).filter(t => t < m.dur) }), ...(m.dur > 8 && partes(fuerza, flujo, sr, m.dur)) }
}
