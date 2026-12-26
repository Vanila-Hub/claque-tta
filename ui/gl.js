// Compositor de la vista previa: cada clip es un rectangulo con su LUT 3D.
const VS = `#version 300 es
in vec2 q;uniform highp vec4 r;uniform vec2 L;uniform int g;uniform vec4 c;out vec2 u;out vec2 w;
void main(){vec2 p=r.xy+(q-.5)*r.zw;gl_Position=vec4(p.x/L.x*2.-1.,1.-p.y/L.y*2.,0,1);vec2 s=q;if(g==90)s=vec2(q.y,1.-q.x);else if(g==180)s=1.-q;else if(g==270)s=vec2(1.-q.y,q.x);u=s*c.zw+c.xy;w=(q-.5)*r.zw;}`
const FS = `#version 300 es
precision highp float;precision highp sampler3D;in vec2 u;in vec2 w;uniform vec4 r;uniform float R;uniform sampler2D v;uniform sampler3D l;uniform bool k;uniform float a;uniform vec4 m;out vec4 o;
void main(){vec3 x=texture(v,u).rgb;if(k)x=texture(l,x*(32./33.)+.5/33.).rgb;x=mix(x,m.rgb,m.a);float A=a;if(R>0.){vec2 d=abs(w)-r.zw*.5+R;float s=length(max(d,0.))+min(max(d.x,d.y),0.)-R;A*=clamp(.5-s/max(fwidth(s),1e-4),0.,1.);}o=vec4(x*A,A);}`
export class Compositor {
  constructor(cv) {
    const g = this.g = cv.getContext('webgl2', { alpha: false, preserveDrawingBuffer: true }); if (!g) throw Error('Sin WebGL2'); this.cv = cv; const s = (t, x) => { const h = g.createShader(t); g.shaderSource(h, x); g.compileShader(h); if (!g.getShaderParameter(h, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(h)); return h }, P = this.P = g.createProgram(); g.attachShader(P, s(g.VERTEX_SHADER, VS)); g.attachShader(P, s(g.FRAGMENT_SHADER, FS)); g.linkProgram(P); g.useProgram(P)
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), g.STATIC_DRAW); const q = g.getAttribLocation(P, 'q'); g.enableVertexAttribArray(q); g.vertexAttribPointer(q, 2, g.FLOAT, false, 0, 0); this.u = n => g.getUniformLocation(P, n); g.uniform1i(this.u('v'), 0); g.uniform1i(this.u('l'), 1); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); this.t = this.tex(g.TEXTURE_2D); this.vacia = this.tabla(new Uint8Array(33 ** 3 * 4))
  }
  tex(T) { const g = this.g, t = g.createTexture(); g.activeTexture(T === g.TEXTURE_3D ? g.TEXTURE1 : g.TEXTURE0); g.bindTexture(T, t); for (const k of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T, g.TEXTURE_WRAP_R]) g.texParameteri(T, k, g.CLAMP_TO_EDGE); g.texParameteri(T, g.TEXTURE_MIN_FILTER, g.LINEAR); g.texParameteri(T, g.TEXTURE_MAG_FILTER, g.LINEAR); return t }
  tabla(b) { const g = this.g, t = this.tex(g.TEXTURE_3D); g.texImage3D(g.TEXTURE_3D, 0, g.RGBA8, 33, 33, 33, 0, g.RGBA, g.UNSIGNED_BYTE, b); return t }
  soltar(t) { this.g.deleteTexture(t) }
  empezar(W, H, fondo) { const g = this.g; if (this.cv.width !== W || this.cv.height !== H) { this.cv.width = W; this.cv.height = H } g.viewport(0, 0, W, H); const n = parseInt(fondo.slice(1), 16); g.clearColor((n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255, 1); g.clear(g.COLOR_BUFFER_BIT) }
  capa(src, lienzo, r, { lut, giro = 0, rec = [0, 0, 0, 0], alfa = 1, mezcla = [0, 0, 0, 0], redondo = 0 }) { const g = this.g; g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, this.t); try { g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, src) } catch { return } g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_3D, lut ?? this.vacia); g.uniform1i(this.u('k'), lut ? 1 : 0); g.uniform4f(this.u('r'), ...r); g.uniform2f(this.u('L'), ...lienzo); g.uniform1i(this.u('g'), giro); g.uniform4f(this.u('c'), 0, 0, 1, 1); if (rec.some(Boolean)) this.recorte(giro, rec); g.uniform1f(this.u('a'), alfa); g.uniform1f(this.u('R'), redondo); g.uniform4f(this.u('m'), ...mezcla); g.drawArrays(g.TRIANGLE_STRIP, 0, 4) }
  recorte(giro, [l, t, r, b]) { const [x, y, z, w] = giro === 90 ? [t, r, b, l] : giro === 180 ? [r, b, l, t] : giro === 270 ? [b, l, t, r] : [l, t, r, b]; this.g.uniform4f(this.u('c'), x, y, 1 - x - z, 1 - y - w) }
}
