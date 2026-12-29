// Materiales del estilo "Por dentro". El detalle (cepillado, vetas, poros) sale de la posicion de cada punto, asi que vale para cualquier forma sin preparar nada.
import * as T from 'three'
export const az = n => { const x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x) }
export const lona = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c }
export const textura = (w, h, f, rep) => { const t = new T.CanvasTexture(lona(w, h, f)); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(...rep) } return t }
/** color, aspereza, metal, dibujo (0 liso, 1 cepillado, 2 vetas, 3 grano, 4 poros, 5 fibras) y cuanto */
const M = {
  acero: ['#c2c4c5', .3, .92, 1, .5], aluminio: ['#c9cdd0', .4, .9, 1, .8], laton: ['#c99a3e', .3, 1, 1, .45], cobre: ['#c46a3a', .3, 1, 1, .45], oro: ['#d8a23a', .24, 1, 1, .2], hierro: ['#4c5055', .55, .7, 3, .5],
  plastico: ['#e4e4e0', .46, .04, 3, .16], goma: ['#232427', .86, 0, 3, .5], madera: ['#9a6a42', .55, 0, 2, 1], ceramica: ['#efebe2', .18, 0, 3, .08], papel: ['#eee9dc', .85, 0, 5, .25], carton: ['#b08a5e', .9, 0, 5, .5], piedra: ['#8c8a86', .85, 0, 4, .8], tierra: ['#6d4a30', .95, 0, 4, 1], cafe: ['#4a2614', .6, 0, 4, .8], hueso: ['#e9dcc0', .6, 0, 4, .35], carne: ['#a83a36', .42, 0, 5, .8], cera: ['#f0dfae', .4, 0, 3, .1]
}
const RUIDO = `varying vec3 vPt; varying vec3 vNt; uniform float uBri; uniform vec3 uAce; uniform float uEsc;
float h3(vec3 p) { p = fract(p * vec3(.1031, .103, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float n3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
float f3(vec3 p) { return n3(p) * .55 + n3(p * 2.1 + 7.) * .28 + n3(p * 4.3 + 3.) * .17; }
`
const DIB = [ 'float dA = 0., dB = 0.;',
  'float dB = n3(vPt * vec3(2.2, 46., 2.2)) * .6 + n3(vPt * vec3(1.1, 120., 1.1) + 9.) * .4 - .5; float dA = dB * .3 + (f3(vPt * 1.7) - .5) * .35;',
  'float an = length(vPt.yz * vec2(1., .35) + (f3(vPt * vec3(.12, .5, .5)) - .5) * 2.4); float dA = (sin(an * 7. + f3(vPt * vec3(.3, 3., 3.)) * 5.) * .5) * .42 + (n3(vPt * vec3(.6, 22., 22.)) - .5) * .5, dB = dA;',
  'float dB = n3(vPt * 17.) * .6 + n3(vPt * 41.) * .4 - .5; float dA = dB * .5 + (f3(vPt * .9) - .5) * .5;',
  'float dA = (f3(vPt * 2.6) - .5) * 1.1 + (n3(vPt * 19.) - .5) * .6; float dB = dA;',
  'float dA = (n3(vPt * vec3(3., 30., 9.)) - .5) * .7 + (f3(vPt * 1.6) - .5) * .7; float dB = dA;' ]
/** Un material propio de una pieza: `uBri` lo hace brillar por el borde y `opacity` lo vuelve de rayos X. */
export function material(nombre, color, esc = 1) {
  const cr = nombre === 'cristal' || nombre === 'humo', [c0, r, me, d, k] = M[nombre] ?? M.plastico, m = cr ? new T.MeshPhysicalMaterial({ color: color ?? (nombre === 'humo' ? '#2c3238' : '#a9c4be'), roughness: .04, transparent: true, opacity: nombre === 'humo' ? .32 : .09, depthWrite: false, side: T.DoubleSide, envMapIntensity: .9 }) : new T.MeshStandardMaterial({ color: color ?? c0, roughness: r, metalness: me })
  const u = m.userData.u = { uBri: { value: 0 }, uAce: { value: new T.Color('#b4ff2a') }, uEsc: { value: esc } }; m.userData.cristal = cr; m.userData.op = m.opacity
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u)
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vPt; varying vec3 vNt; uniform float uEsc;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPt = position * uEsc; vNt = normal;\n#ifdef USE_INSTANCING\nvPt += instanceMatrix[3].xyz * uEsc;\n#endif')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + RUIDO)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${cr ? DIB[0] : DIB[d]}\n${cr ? '' : `diffuseColor.rgb *= 1. + dA * ${(k * (d === 1 ? .35 : .9)).toFixed(3)};`}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\nroughnessFactor = clamp(roughnessFactor + dB * ${(k * (d === 1 ? .34 : .22)).toFixed(3)} + (f3(vPt * 1.3 + 5.) - .5) * .1, .03, 1.);`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ float bo = pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.2); totalEmissiveRadiance += uAce * uBri * (.045 + 2.4 * bo); }')
      .replace('#include <opaque_fragment>', `${cr ? 'diffuseColor.a = mix(diffuseColor.a, .8, pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 3.));' : 'if (opacity < .99) diffuseColor.a = mix(diffuseColor.a, .75, pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.4));'}\n#include <opaque_fragment>`)
  }
  m.customProgramCacheKey = () => 'taller' + (cr ? 'c' : nombre in M ? nombre : 'plastico'); return m
}
export const luz = (c, k = 2.5) => new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), toneMapped: false })
/** Lo que corre por un camino: rayas de luz que avanzan, con la punta que crece. */
export const corre = (c, c2, clase, largo) => new T.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, side: T.DoubleSide, uniforms: { t: { value: 0 }, u: { value: 1 }, c: { value: new T.Color(c) }, c2: { value: new T.Color(c2) }, L: { value: largo } }, vertexShader: 'varying vec2 v; varying vec3 n, e; void main() { v = uv; vec4 p = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); e = normalize(-p.xyz); gl_Position = projectionMatrix * p; }',
  fragmentShader: `varying vec2 v; varying vec3 n, e; uniform float t, u, L; uniform vec3 c, c2; void main() { if (v.x > u) discard; float d = abs(dot(normalize(n), normalize(e))), q = fract(v.x * L - t); ${clase === 'electricidad' ? 'float p = smoothstep(.0, .06, q) * smoothstep(.34, .2, q); vec3 k = mix(c * .5, c2 * 3.2, p); float a = mix(.55, 1., p);' : clase === 'luz' ? 'float p = smoothstep(.0, .1, q) * smoothstep(.72, .6, q); vec3 k = c * (1. + 1.1 * p); float a = .28 + .72 * p;' : 'float p = smoothstep(.0, .75, q) * smoothstep(1., .85, q); vec3 k = mix(c, c2, v.x) * 1.7; float a = (.12 + .75 * p) * smoothstep(.0, .55, d);'} a *= smoothstep(0., .04, v.x) * smoothstep(1., .96, v.x) * smoothstep(u + .001, u - .03, v.x) ; gl_FragColor = vec4(k, a); }` })
