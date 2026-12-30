// Lo que un video lleva aunque nadie lo pida: aspecto segun el tema, un sonido para cada escena y musica de fondo hecha aqui (sin derechos de nadie).
import fs from 'node:fs'
const llano = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), T = [
  ['documental', /\b(historia|guerra|imperio|roman[oa]s?|antigu[oa]|siglo|rey|reina|faraon(es)?|egipto|piramides?|misterios?|crimen|asesin(o|ato)s?|titanic|vikingos?|medieval|biografia|history|war|ancient|empire|mystery|century)\b/g],
  ['neon', /\b(videojuegos?|gaming|hacker|ciberseguridad|cyber|futuro|robots?|inteligencia artificial|\bia\b|\bai\b|cripto|bitcoin|programa(r|cion)|chips?|procesador(es)?|internet|algoritmos?|future|code|coding)\b/g],
  ['papel', /\b(recetas?|cocina|trucos?|consejos?|habitos?|estudiar|ninos?|colegio|manualidades|jardin|viajar|plantas?|recipes?|tips|kids|school|habits?|study)\b/g],
  ['lujo', /\b(lujo|relojes?|joyas?|diamantes?|perfumes?|ferrari|rolex|millonarios?|moda|vino|luxury|jewel|diamonds?|fashion|watches)\b/g],
  ['retro', /\b(musica|disco|vinilo|anos (50|60|70|80|90)|radio|cine|coches? clasicos?|surf|cafe|music|vinyl|cinema|coffee)\b/g],
  ['comic', /\b(superheroes?|comics?|curiosidades|chistes?|humor|animales|perros?|gatos?|futbol|record|funny|jokes?|animals?|dogs?|cats?|football|soccer)\b/g],
  ['limpio', /\b(matematicas?|ecuacion(es)?|formulas?|funcion(es)?|empresas?|negocios?|ventas?|economia|inflacion|impuestos?|hipotecas?|ahorr(o|ar)|dinero|app|productividad|salud|math|business|money|sales|productivity|health)\b/g]
]
/** Estilo que pega con el tema. Si nada destaca, el normal. */
export const estiloAuto = texto => { const s = llano(texto), P = T.map(([n, r]) => [n, (s.match(r) ?? []).length]).sort((a, b) => b[1] - a[1]); return P[0][1] ? P[0][0] : 'normal' }
const F = [['espacio', /\b(espacio|lunas?|planetas?|cohetes?|estrellas?|astronautas?|marte|sol|galaxias?|space|moon|rocket|stars?|mars)\b/g], ['mar', /\b(mar|olas?|oceanos?|agua|peces|pez|barcos?|submarinos?|ballenas?|sea|ocean|water|waves?|fish|ships?)\b/g], ['bosque', /\b(bosques?|naturaleza|arbol(es)?|selva|animales|ecologia|clima|tierra|insectos?|forest|nature|trees?|climate|earth)\b/g], ['fuego', /\b(fuego|volcan(es)?|calor|lava|incendios?|motor(es)?|energia|sangre|corazon|fire|volcano|heat|engine|blood|heart)\b/g], ['cielo', /\b(cielo|avion(es)?|volar|nubes?|lluvia|viento|sky|planes?|clouds?|rain|wind)\b/g]]
/** Fondo y color de las escenas cuando nadie los elige. */
export const fondoAuto = texto => { const s = llano(texto), P = F.map(([n, r]) => [n, (s.match(r) ?? []).length]).sort((a, b) => b[1] - a[1]); return P[0][1] ? P[0][0] : 'noche' }
export const TINTE = { espacio: ['#ffd54a', '#7dd3fc'], mar: ['#ffd166', '#7ff0e0'], bosque: ['#c6f25c', '#ffd166'], fuego: ['#ffc53d', '#ffe9c9'], cielo: ['#ffe14a', '#ffffff'], noche: ['#ffb84d', '#a78bfa'] }
export const SONIDO = { portada: 'golpe-aire', impacto: 'golpe', cifra: 'campanilla', lista: 'pop', comparar: 'barrido-corto', barras: 'notas-suben', viaje: 'barrido', tiempo: 'toque', ilustracion: 'burbuja', frase: 'barrido-corto', funcion: 'roce-claro', ecuacion: 'toque', circulos: 'roce-claro', cierre: 'nota' }
// ---- musica de fondo: acordes suaves, notas sueltas, bajo y un pulso discreto ----
const AIRES = {
  normal: { bpm: 92, raiz: 57, A: [[0, 3, 7, 10], [-4, 0, 3, 7], [3, 7, 10, 14], [-2, 2, 5, 9]], bombo: .5, brillo: .5 },
  documental: { bpm: 72, raiz: 50, A: [[0, 3, 7, 12], [-4, 0, 3, 8], [-7, 0, 5, 8], [-5, 2, 7, 11]], bombo: 0, brillo: .25 },
  neon: { bpm: 104, raiz: 52, A: [[0, 3, 7, 14], [-4, 3, 8, 12], [3, 7, 10, 15], [-2, 2, 10, 14]], bombo: .8, brillo: .8, seguido: true },
  papel: { bpm: 100, raiz: 60, A: [[0, 4, 7, 11], [-3, 0, 4, 7], [-7, 0, 5, 9], [-5, 2, 7, 11]], bombo: .3, brillo: .5 },
  lujo: { bpm: 76, raiz: 53, A: [[0, 3, 7, 10], [5, 8, 12, 15], [-2, 5, 8, 12], [-4, 3, 7, 12]], bombo: .3, brillo: .35 },
  retro: { bpm: 96, raiz: 55, A: [[0, 4, 7, 11], [-3, 0, 4, 9], [2, 5, 9, 12], [-5, 2, 5, 11]], bombo: .6, brillo: .6 },
  comic: { bpm: 112, raiz: 60, A: [[0, 4, 7, 12], [-3, 4, 9, 12], [-7, 0, 5, 9], [-5, 2, 7, 14]], bombo: .7, brillo: .7 },
  cuento: { bpm: 176, raiz: 52, A: [[0, 3, 7, 12], [0, 3, 7, 10], [-4, 0, 3, 8], [-2, 2, 5, 10]], bombo: 1, brillo: .75 },
  misterio: { bpm: 112, raiz: 50, A: [[0, 3, 7, 12], [0, 3, 8, 12], [-2, 3, 7, 10], [-4, 0, 3, 11]], bombo: .55, brillo: .45, seguido: true }
}; AIRES.limpio = { ...AIRES.papel, raiz: 57, bpm: 96 }; AIRES.impacto = { ...AIRES.neon, bpm: 98, raiz: 50 }
/** Escribe un .wav con "dur" segundos de musica. Devuelve lo que dura de verdad (nunca mas de dos minutos). */
export async function musica(archivo, estilo, dur, semilla = 1) {
  const a = AIRES[estilo] ?? AIRES.normal, S = 44100, D = Math.min(120, Math.max(4, dur)), N = Math.round(D * S), I = new Float32Array(N), R = new Float32Array(N), eco = new Float32Array(N), neg = 60 / a.bpm, comp = neg * 4, hz = n => 440 * 2 ** ((n - 69) / 12); let z = semilla * 7919 + 13; const azar = () => (z = z * 16807 % 2147483647) / 2147483647
  const nota = (t0, l, f, v, pan, ata, cae, arm, ec = 0) => { const i0 = Math.round(t0 * S), n = Math.min(N - i0, Math.round((l + cae * 4) * S)); if (i0 < 0) return; const gi = v * Math.sqrt(1 - pan), gd = v * Math.sqrt(pan), w = 2 * Math.PI * f / S; for (let i = 0; i < n; i++) { const t = i / S, e = Math.min(1, t / ata) * (t > l ? Math.exp(-(t - l) / cae) : 1); let y = 0; for (let k = 0; k < arm.length; k++) if (arm[k]) y += arm[k] * Math.sin(w * (k + 1) * i) * (k ? Math.exp(-t * k * .8) : 1); y *= e; I[i0 + i] += y * gi; R[i0 + i] += y * gd; if (ec) eco[i0 + i] += y * v * ec } }
  for (let c = 0; c * comp < D; c++) { await new Promise(r => setImmediate(r)) // que la app no se pare
    const t = c * comp, A = a.A[c % a.A.length], lleno = c >= 1; A.forEach((n, k) => { for (const [d, p] of [[.9985, .25], [1.0015, .75]]) nota(t, comp * .92, hz(a.raiz + n) * d, .045, Math.min(1, Math.max(0, p + (k - 1.5) * .06)), .5, .35, [1, .35, .16 * a.brillo, .1 * a.brillo]) }); nota(t, neg * 1.6, hz(a.raiz + A[0] - 24 + (a.raiz + A[0] < 50 ? 12 : 0)), .17, .5, .02, .25, [1, .3, .08])
    if (lleno) for (let k = 0; k < 8; k++) if (a.seguido || azar() < (a.bombo ? .72 : .42)) nota(t + k * neg / 2 + azar() * .008, .03, hz(a.raiz + 12 + A[(k * 3 + c) % 4] + (azar() < .2 ? 12 : 0)), .075 * (.7 + azar() * .5), .3 + azar() * .4, .004, .22, [1, .5 * a.brillo, .22 * a.brillo, .1 * a.brillo], .5)
    if (lleno && a.bombo) for (let k = 0; k < 4; k++) { const i0 = Math.round((t + k * neg) * S); if (k % 2 === 0 || a.seguido) for (let i = 0, f = 0; i < .28 * S && i0 + i < N; i++) { const s = i / S; f += 2 * Math.PI * (46 + 90 * Math.exp(-s * 38)) / S; const y = Math.sin(f) * Math.exp(-s * 13) * .3 * a.bombo; I[i0 + i] += y; R[i0 + i] += y } const h = i0 + Math.round(neg / 2 * S); let u = 0; for (let i = 0; i < .06 * S && h + i < N; i++) { const r = azar() * 2 - 1, y = (r - u) * Math.exp(-i / S * 75) * .035 * a.bombo; u = r; I[h + i] += y * .7; R[h + i] += y } }
  }
  const e1 = Math.round(neg * .75 * S), e2 = Math.round(neg * S); for (let i = 0; i < N; i++) { if (i >= e1) eco[i] += eco[i - e1] * .42; if (i >= e1) I[i] += eco[i - e1] * .5; if (i >= e2) R[i] += eco[i - e2] * .4 }
  let m = 1e-6; for (let i = 0; i < N; i++) m = Math.max(m, Math.abs(I[i]), Math.abs(R[i])); const g = .7 / m, sale = Math.min(2.5, D / 4) * S, b = Buffer.alloc(44 + N * 4); b.write('RIFF', 0); b.writeUInt32LE(36 + N * 4, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(S, 24); b.writeUInt32LE(S * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(N * 4, 40)
  for (let i = 0; i < N; i++) { const f = g * Math.min(1, i / (S * .15), (N - i) / sale) * 32767; b.writeInt16LE(Math.round(Math.tanh(I[i] * 1) * f), 44 + i * 4); b.writeInt16LE(Math.round(Math.tanh(R[i]) * f), 46 + i * 4) } fs.writeFileSync(archivo, b); return N / S
}
