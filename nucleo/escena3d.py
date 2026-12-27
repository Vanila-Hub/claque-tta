# Escena 3D a partir de escena.json: la IA manda solo datos y el codigo es nuestro. Lo lanza "escena3d" en main.js. Probado en Blender 5.3.
# Medidas: 1 unidad = 10 metros en starship; en lo demas, lo que diga "tam".
import bpy, json, math, os, random, time
import numpy as np
from mathutils import Matrix, Vector
from mathutils.geometry import delaunay_2d_cdt
E = json.load(open('escena.json', encoding='utf8')); FPS = E['fps']; N = max(2, round(E['dur'] * FPS)); random.seed(4); T0 = time.time()
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; COL = S.collection; ESC = str(E.get('escenario') or ('espacio' if E.get('estrellas') else 'estudio')).lower()
TAU = math.pi * 2; NOMBRES = {}
def rgb(h, a=1):
    h = str(h).lstrip('#'); h = h if len(h) == 6 else 'cccccc'; f = lambda c: c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4
    try: return tuple(f(int(h[i:i + 2], 16) / 255) for i in (0, 2, 4)) + (a,)
    except ValueError: return (.6, .6, .6, a)
def mezcla(a, b, t): return a * (1 - t) + b * t
def v3(x, d):
    if isinstance(x, (int, float)): return (float(x),) * 3
    return tuple(float(a) for a in x) if x and len(x) == 3 else d

# ---- ambiente: sol, cielo y aire de cada escenario ----
#            sol: desde donde, fuerza, color        cenit, horizonte, luz de relleno   aire: color, densidad
AMB = {
 'espacio':  dict(sol=(-6, -5, 3), f=5.2, c='#fff6ea', cenit='#000000', hor='#000000', rell=.10, aire=None),
 'luna':     dict(sol=(-7, 2, 2.2), f=5.0, c='#fff8ee', cenit='#000000', hor='#000000', rell=.07, aire=None),
 'estudio':  dict(sol=(-5, -6, 7), f=2.6, c='#fff1dc', cenit='#8fa3bd', hor='#dfe6ee', rell=.7, aire=None),
 'atardecer':dict(sol=(-7, 4, 1.7), f=5., c='#ffc492', cenit='#4d6f9e', hor='#dcae8a', rell=.95, aire=('#9a939c', .0026)),
 'desierto': dict(sol=(-6, 3, 2.6), f=5.4, c='#ffcf9c', cenit='#3a6fae', hor='#d9c2a6', rell=.75, aire=('#aaa3a0', .0024)),
 'montanas': dict(sol=(-6, 3, 3), f=4.8, c='#ffe2bd', cenit='#3f78bd', hor='#c9d6e2', rell=.8, aire=('#9fb0c4', .0026)),
 'nieve':    dict(sol=(-6, 3, 3), f=4.4, c='#ffe9d0', cenit='#4a83c4', hor='#d6e2ec', rell=.8, aire=('#aebfd0', .0028)),
 'mar':      dict(sol=(-6, 6, 2.4), f=4.8, c='#ffd9a8', cenit='#3772b5', hor='#cfdbe4', rell=.8, aire=('#aebfcd', .0036)),
 'marte':    dict(sol=(-6, 3, 2.8), f=4.4, c='#ffe0c2', cenit='#8a5b43', hor='#d8a983', rell=.75, aire=('#c29473', .005)),
 'interior': dict(sol=(-5, -2, 5), f=.0, c='#ffdcb0', cenit='#1d1613', hor='#33251c', rell=.35, aire=None),
 'taller':   dict(sol=(-3.2, -3.4, 5), f=3.6, c='#fff0da', cenit='#9fb4bb', hor='#c9cfcc', rell=.5, aire=None),
 'submarino': dict(sol=(-2, 1.5, 6), f=3.4, c='#c6ecff', cenit='#2b86a8', hor='#0b3a52', rell=.6, aire=('#0c4059', .045)),
 'cielo':    dict(sol=(-6, -3, 5), f=4.8, c='#fff0d8', cenit='#2f72c0', hor='#bfd9ee', rell=.9, aire=None),
}
A = dict(AMB.get(ESC, AMB['estudio']))
if E.get('hora') in ('atardecer', 'amanecer') and ESC not in ('espacio', 'luna'): z = AMB['atardecer']; A.update(sol=z['sol'], c=z['c'], cenit=z['cenit'], hor=z['hor'], aire=A['aire'] and (z['aire'][0], A['aire'][1]))
if E.get('sol'): A['sol'] = v3(E['sol'], A['sol'])
if E.get('fondo') and ESC == 'estudio': A.update(cenit=E['fondo'], hor=E['fondo'])
if isinstance(E.get('aire'), dict): A['aire'] = (E['aire'].get('color', '#200406'), float(E['aire'].get('fuerza', .1)))
if E.get('luz_ambiente') is not None: A['f'] *= float(E['luz_ambiente']); A['rell'] *= float(E['luz_ambiente'])

# ---- materiales ----
class Mat:
    """Atajo para montar nodos: m.n('Tipo', entrada=valor o (nodo, salida))."""
    def __init__(s, aire=True):
        s.m = bpy.data.materials.new('m'); s.m.use_nodes = True; s.t = s.m.node_tree; s.t.nodes.clear(); s.o = s.t.nodes.new('ShaderNodeOutputMaterial'); s.aire = aire; s.b = s.n('BsdfPrincipled')
    def n(s, tipo, _p=None, **k):
        x = s.t.nodes.new('ShaderNode' + tipo)
        for a, b in (_p or {}).items(): setattr(x, a, b)
        for a, b in k.items(): s.pon(x, a, b)
        return x
    def pon(s, x, a, b):
        a = int(a[1:]) if a[0] == '_' and a[1:].isdigit() else a.replace('_', ' '); e = x.inputs[a] if isinstance(a, int) else x.inputs.get(a)
        if e is None: return
        if isinstance(b, tuple) and len(b) == 2 and hasattr(b[0], 'outputs'): s.t.links.new(b[0].outputs[b[1]], e)
        elif hasattr(b, 'outputs'): s.t.links.new(b.outputs[0], e)
        else: e.default_value = b
    def p(s, **k):
        for a, b in k.items(): s.pon(s.b, a, b)
        return s
    def op(s, q, a, b=0., c=0.): return s.n('Math', dict(operation=q), _0=a, _1=b, _2=c)
    def rampa(s, f, *P):
        r = s.n('ValToRGB', _0=f); e = r.color_ramp.elements
        while len(e) < len(P): e.new(.5)
        for i, (q, c) in enumerate(P): e[i].position = q; e[i].color = rgb(c) if isinstance(c, str) else (c, c, c, 1)
        return r
    def ruido(s, esc, det=6, coord='Object', escala=None, rug=.55):
        c = (s.n('TexCoord'), coord)
        if escala: c = s.n('Mapping', _0=c); c.inputs['Scale'].default_value = escala
        return s.n('TexNoise', Vector=c, Scale=esc, Detail=det, Roughness=rug)
    def bulto(s, f, fuerza, dist=.02, antes=None):
        b = s.n('Bump', Height=f, Strength=fuerza, Distance=dist)
        if antes: s.pon(b, 'Normal', antes)
        return b
    def fin(s, sale=None):
        x = sale or s.b
        if s.aire and A['aire']: # perspectiva aerea: lo lejano se funde con el cielo. Barata: no es niebla de verdad
            z = s.n('CameraData'); d = s.op('SUBTRACT', 1., s.op('EXPONENT', s.op('MULTIPLY', (z, 'View Distance'), -A['aire'][1] * float(E.get('niebla', 1)))))
            em = s.n('Emission', Color=rgb(A['aire'][0]), Strength=.95); x = s.n('MixShader', _0=d, _1=x, _2=em)
        s.t.links.new(x.outputs[0], s.o.inputs[0]); return s.m
def material(o, d='#c9ced6'):
    """Materiales por nombre: ninguno es liso del todo, porque nada real lo es."""
    q = str(o.get('material', 'metal' if o.get('metal', 0) > .5 else 'pintura')).lower(); c = rgb(o.get('color') or d); m = Mat()
    if o.get('brillo'): return m.p(Base_Color=c, Emission_Color=c, Emission_Strength=float(o['brillo'])).fin()
    f = m.ruido(5, 9); g = m.ruido(60, 3); us = float(o.get('desgaste', .3 if o.get('medida') or q in ('plastico', 'goma') else 1)); osc = tuple(x * (1 - .28 * us) for x in c[:3]) + (1,); mz = m.n('Mix', dict(data_type='RGBA')); mz.inputs[0].default_value = 0; m.t.links.new(m.rampa(f, (.35, 0.), (.75, 1.)).outputs[0], mz.inputs[0]); mz.inputs[6].default_value = c; mz.inputs[7].default_value = osc; col = (mz, 2)
    base = dict(metal=(1, .3), acero=(1, .24), oro=(1, .22), pintura=(0, .38), plastico=(0, .34), goma=(0, .75), mate=(0, .85), militar=(.25, .52), tela=(0, .95), madera=(0, .6), roca=(0, .92), cristal=(0, .03), hormigon=(0, .9), cobre=(1, .28), piel=(0, .42), agua=(0, .02), carton=(0, .9), papel=(0, .8)).get(q, (0, .45))
    rg = m.n('MapRange', Value=(f, 0)); rg.inputs[1].default_value = .3; rg.inputs[2].default_value = .7; rg.inputs[3].default_value = max(.02, base[1] - .07); rg.inputs[4].default_value = min(1, base[1] + .12); m.p(Base_Color=col, Metallic=float(base[0]), Roughness=(rg, 0))
    if q == 'cristal': m.p(Transmission_Weight=1., Roughness=.03, IOR=1.45)
    if q == 'agua': m.p(Transmission_Weight=1., Roughness=.02, IOR=1.33)
    if q == 'piel': m.p(Subsurface_Weight=.3, Subsurface_Radius=(.12, .04, .02), Subsurface_Scale=.6)
    if q in ('pintura', 'plastico'): m.p(Coat_Weight=.35, Coat_Roughness=.12)
    if q == 'madera': v = m.n('TexWave', dict(bands_direction='Y'), Vector=m.n('Mapping', _0=(m.n('TexCoord'), 'Object')), Scale=1.1, Distortion=7., Detail=4., Detail_Scale=.8); m.t.links.new(m.rampa((v, 0), (.1, 0.), (.9, .85)).outputs[0], mz.inputs[0]); mz.inputs[7].default_value = tuple(x * .45 for x in c[:3]) + (1,)
    if q == 'piel': g = m.ruido(38, 8)
    nor = m.bulto((g, 0), .22 if q == 'piel' else .5 if q in ('roca', 'hormigon', 'tela') else .06, .01)
    if o.get('paneles', q == 'militar'): # juntas entre planchas
        p = m.n('TexBrick', Vector=(m.n('TexCoord'), 'Object'), Scale=float(o.get('paneles_escala', 1.3)), Mortar_Size=.006, Mortar_Smooth=.1); p.inputs['Color1'].default_value = p.inputs['Color2'].default_value = (1, 1, 1, 1); p.inputs['Mortar'].default_value = (0, 0, 0, 1); nor = m.bulto((p, 0), .45, .012, nor)
    if q == 'roca': nor = m.bulto((f, 0), 1., .15, nor)
    return m.p(Normal=nor).fin()
def simple(c, r=.5, me=0., **k): return Mat().p(Base_Color=rgb(c), Roughness=r, Metallic=me, **k).fin()
def halo(c, fuerza, dentro=.0, fuera=3., alto=None, veta=0): # luz sin borde: llama, atmosfera, estela
    m = Mat(False); w = m.n('LayerWeight', _0=.5); f = m.op('POWER', m.op('SUBTRACT', 1., (w, 'Facing')), fuera); co = m.n('SeparateXYZ', _0=(m.n('TexCoord'), 'Generated'))
    if alto: f = m.op('MULTIPLY', f, m.op('POWER', (co, 'Z'), alto))
    if veta: f = m.op('MULTIPLY', f, m.n('MapRange', Value=(m.ruido(veta, 4, escala=(1, 1, .15)), 0), From_Min=.35, From_Max=.7, To_Min=.35, To_Max=1.3))
    e = m.n('Emission', Color=rgb(c), Strength=fuerza); return m.fin(m.n('MixShader', _0=m.op('MINIMUM', f, 1.), _1=m.n('BsdfTransparent'), _2=e))

# ---- mallas ----
def vacio(p=None): o = bpy.data.objects.new('e', None); COL.objects.link(o); o.parent = p; return o
def malla(V, F, m, padre=None, liso=True, col=None, ang=.7, mi=None):
    V = np.asarray(V, dtype=np.float32); M = bpy.data.meshes.new('m')
    if isinstance(F, np.ndarray) and F.ndim == 2:
        k = F.shape[1]; M.vertices.add(len(V)); M.vertices.foreach_set('co', V.ravel()); M.loops.add(F.size); M.loops.foreach_set('vertex_index', F.astype(np.int32).ravel()); M.polygons.add(len(F)); M.polygons.foreach_set('loop_start', np.arange(0, F.size, k, dtype=np.int32)); M.update(calc_edges=True); M.validate()
    else: M.from_pydata([tuple(map(float, v)) for v in V], [], [list(map(int, f)) for f in F])
    for x in (m if isinstance(m, (list, tuple)) else [m]): M.materials.append(x)
    if mi is not None: M.polygons.foreach_set('material_index', np.asarray(mi, dtype=np.int32)[:len(M.polygons)])
    if col is not None: a = M.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.column_stack([col, np.ones(len(V))]).astype(np.float32).ravel())
    M.polygons.foreach_set('use_smooth', np.full(len(M.polygons), liso)); M.update()
    if liso and ang:
        try: M.set_sharp_from_angle(angle=ang)
        except Exception: pass
    o = bpy.data.objects.new('m', M); COL.objects.link(o); o.parent = padre; return o
def rejilla(nu, nv, cierra=False): # caras de una rejilla nu x nv
    i, j = np.meshgrid(np.arange(nu if cierra else nu - 1), np.arange(nv - 1), indexing='ij'); a = i * nv + j; b = ((i + 1) % nu) * nv + j; return np.stack([a, b, b + 1, a + 1], -1).reshape(-1, 4)
def torno(P, m, padre=None, seg=96, mi=None, ang=.6): # P: [(radio, z)]
    P = np.asarray(P, float); a = np.arange(seg) * TAU / seg; V = np.stack([np.outer(np.cos(a), P[:, 0]), np.outer(np.sin(a), P[:, 0]), np.tile(P[:, 1], (seg, 1))], -1).reshape(-1, 3); F = rejilla(seg, len(P), True); q = None
    if mi: q = [mi((i + .5) * TAU / seg, (P[j, 1] + P[j + 1, 1]) / 2) for i in range(seg) for j in range(len(P) - 1)]
    M = malla(V, F, m, padre, ang=ang); 
    if q: M.data.polygons.foreach_set('material_index', np.asarray(q, dtype=np.int32)) if len(M.data.polygons) == len(q) else None
    return M
def corte(P, m, dentro, padre, quita, seg=128): # torno abierto como una tarta: se ve lo que hay dentro. El hueco mira a -Y
    P = np.asarray(P, float); q = math.radians(min(300, max(20, quita))); a = -math.pi / 2 + q / 2 + np.linspace(0, TAU - q, seg); V = np.stack([np.outer(np.cos(a), P[:, 0]), np.outer(np.sin(a), P[:, 0]), np.tile(P[:, 1], (seg, 1))], -1).reshape(-1, 3); malla(V, rejilla(seg, len(P)), m, padre, ang=.6)
    for i in (0, seg - 1): # las dos caras cortadas
        L = [tuple(v) for v in V[i * len(P):(i + 1) * len(P)]]
        if P[-1, 0] > 1e-4 and P[0, 0] > 1e-4 and np.hypot(*(P[-1] - P[0])) > 1e-3 and not np.any(P[:, 0] < 1e-4) and P[-1, 1] > P[0, 1]: L += [(0, 0, P[-1, 1]), (0, 0, P[0, 1])]
        malla(L, [list(range(len(L)))], dentro, padre, liso=False, ang=0)
def suaviza(P, n=6): # curva que pasa por los puntos
    P = [np.array(p, float) for p in P]; Q = []
    for i in range(len(P) - 1):
        a, b, c, d = P[max(0, i - 1)], P[i], P[i + 1], P[min(len(P) - 1, i + 2)]
        for t in np.linspace(0, 1, n, endpoint=False): Q.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return Q + [P[-1]]
def silueta(P, grosor, m, padre=None, abomba=0., bisel=.01, det=34):
    """Un contorno [(x,y)] con grosor. "abomba" 0-1: 0 es una plancha; 1 engorda hacia el centro, como un ala o un pez."""
    P = [Vector(p[:2]) for p in P]; n = len(P)
    if not abomba:
        M = malla([(p.x, p.y, z) for z in (-grosor / 2, grosor / 2) for p in P], [list(range(n))[::-1], list(range(n, 2 * n))] + [[i, (i + 1) % n, n + (i + 1) % n, n + i] for i in range(n)], m, padre, False)
        if bisel: b = M.modifiers.new('b', 'BEVEL'); b.width = min(bisel, grosor * .4); b.segments = 2; b.limit_method = 'ANGLE'
        bpy.context.view_layer.objects.active = M; return M
    x0, x1 = min(p.x for p in P), max(p.x for p in P); y0, y1 = min(p.y for p in P), max(p.y for p in P); h = max(x1 - x0, y1 - y0) / det; B = []
    for i in range(n):
        a, b = P[i], P[(i + 1) % n]; k = max(1, int((b - a).length / h)); B += [a.lerp(b, j / k) for j in range(k)]
    nb = len(B); G = [Vector((x, y)) for x in np.arange(x0 + h / 2, x1, h) for y in np.arange(y0 + h / 2, y1, h)]
    V, _, F, *_ = delaunay_2d_cdt(B + G, [(i, (i + 1) % nb) for i in range(nb)], [], 1, 1e-5, False); Q = np.array([tuple(v) for v in V]); d = np.full(len(Q), 9e9)
    for i in range(n):
        a, b = np.array(P[i]), np.array(P[(i + 1) % n]); u = b - a; t = np.clip(((Q - a) @ u) / max(1e-9, u @ u), 0, 1); d = np.minimum(d, np.linalg.norm(Q - a - t[:, None] * u, axis=1))
    k = d / max(1e-9, d.max()); z = grosor / 2 * (mezcla(np.minimum(1, k * 6), np.sqrt(np.clip(1 - (1 - k) ** 2, 0, 1)), abomba)); nv = len(Q); C = [tuple(f) for f in F]
    caras = np.array([f for f in C if len(f) == 3]); borde = d < 1e-6; aba = np.where(borde, np.arange(nv), np.arange(nv) + nv); cen = Q[caras].mean(1); s = np.sign(np.cross(Q[caras[:, 1]] - Q[caras[:, 0]], Q[caras[:, 2]] - Q[caras[:, 0]])); arr = np.where(s[:, None] > 0, caras, caras[:, ::-1])
    return malla(np.vstack([np.column_stack([Q, z]), np.column_stack([Q, -z * .7])]), np.vstack([arr, aba[arr[:, ::-1]]]), m, padre, ang=.5)
def tubo(P, r, m, padre=None, res=10):
    c = bpy.data.curves.new('t', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 4; c.resolution_u = res; s = c.splines.new('NURBS' if len(P) > 2 else 'POLY'); s.points.add(len(P) - 1)
    for i, p in enumerate(P): s.points[i].co = (*map(float, p), 1)
    s.use_endpoint_u = True; s.order_u = min(3, len(P)); c.use_fill_caps = True; c.materials.append(m); o = bpy.data.objects.new('t', c); COL.objects.link(o); o.parent = padre; return o
def prim(f, m, padre, en=(0, 0, 0), giro=(0, 0, 0), esc=(1, 1, 1), bisel=0, **k):
    getattr(bpy.ops.mesh, f)(**k); o = bpy.context.object; o.location = en; o.rotation_euler = giro; o.scale = esc; o.data.materials.append(m); o.parent = padre
    if bisel: b = o.modifiers.new('b', 'BEVEL'); b.width = bisel; b.segments = 3; b.limit_method = 'ANGLE'
    o.data.polygons.foreach_set('use_smooth', np.full(len(o.data.polygons), True))
    try: o.data.set_sharp_from_angle(angle=.7)
    except Exception: pass
    return o

# ---- relieve ----
_R = np.random.RandomState(7).rand(64, 64, 64).astype(np.float32)
def ruido(P, s=0):
    P = P + s * 17.31; i = np.floor(P).astype(int); f = (P - i).astype(np.float32); f = f * f * (3 - 2 * f); r = 0
    for a in (0, 1):
        for b in (0, 1):
            for c in (0, 1): r = r + _R[(i[:, 0] + a) % 64, (i[:, 1] + b) % 64, (i[:, 2] + c) % 64] * (f[:, 0] if a else 1 - f[:, 0]) * (f[:, 1] if b else 1 - f[:, 1]) * (f[:, 2] if c else 1 - f[:, 2])
    return r
def fbm(P, oct=6, s=0, cresta=False, g=.5):
    r = 0; a = 1; t = 0
    for k in range(oct): x = ruido(P * 2 ** k, s + k); r = r + a * ((1 - np.abs(2 * x - 1)) ** 2 if cresta else x); t += a; a *= g
    return r / t
def crater(d): # d: distancia al centro, 1 = borde
    return np.where(d < 1, np.maximum(-1, 1.35 * d ** 2.4 - 1.1), .25 * np.exp(-np.clip(d - 1, 0, 9) * 4.5))
def esfera_dir(nu, nv):
    u = np.arange(nu) * TAU / nu; v = np.linspace(0, math.pi, nv); return np.stack([np.outer(np.cos(u), np.sin(v)), np.outer(np.sin(u), np.sin(v)), np.tile(-np.cos(v), (nu, 1))], -1).reshape(-1, 3)
def con_color(rug=.95, fino=60, fuerza=.5, det=9, dist=.02, mancha=.45): m = Mat(); c = m.n('VertexColor'); c.layer_name = 'Col'; r = m.ruido(fino, det); k = m.n('Mix', dict(data_type='RGBA', blend_type='OVERLAY')); k.inputs[0].default_value = mancha; m.t.links.new(c.outputs[0], k.inputs[6]); m.t.links.new(r.outputs[0], k.inputs[7]); return m.p(Base_Color=(k, 2), Roughness=rug, Specular_IOR_Level=.15, Normal=m.bulto((r, 0), fuerza, dist)).fin()
def luna(e, o):
    D = esfera_dir(900, 450); R = np.random.RandomState(3); h = (fbm(D * 5, 6, 2) - .5) * .012; mar = np.clip((fbm(D * 1.3 + 3, 5, 9) - .52) * 9, 0, 1); alb = mezcla(.56, .27, mar) * (0.9 + .25 * (fbm(D * 9, 5, 4) - .5))
    for k in range(900):
        a = .010 / max(.004, R.rand()) ** .62; a = min(a, .17); c = R.normal(size=3); c /= np.linalg.norm(c); dt = D @ c; m = dt > math.cos(min(3, a * (6 if k % 31 == 0 else 2.2)))
        if not m.any(): continue
        d = np.arccos(np.clip(dt[m], -1, 1)) / a; h[m] += crater(d) * a * .11 * (1 - .5 * mar[m] * (R.rand() > .4)); alb[m] += np.where(d < 1, .02, .05 * np.exp(-(d - 1) * 2)) * (1 if a > .02 else .4)
        if k % 31 == 0 and a < .08: t = np.cross(c, [.3, .5, .8]); t /= np.linalg.norm(t); w = np.cross(c, t); an = np.arctan2(D[m] @ w, D[m] @ t); alb[m] += .22 * np.clip(np.sin(an * 7 + k) * np.sin(an * 11 + 2 * k), 0, 1) * np.exp(-d * .55) + .12 * (d < 1.1)
    alb = np.clip(alb, .08, .95)[:, None]; malla(D * (1 + h[:, None]), rejilla(900, 450, True), con_color(.97, 45, .35, 10, .012), e, col=alb * np.array([1, .975, .93]), ang=0)
def tierra(e, o):
    D = esfera_dir(720, 360); q = fbm(D * 1.25 + .5 * fbm(D * 3, 4, 3)[:, None] + 1.7, 8, 5, g=.56); t = np.clip((q - .53) * 40, 0, 1); lat = np.abs(D[:, 2]); arido = np.clip((fbm(D * 2.5, 6, 21) - .45) * 6 + (1 - np.abs(lat - .38) * 6) * .7, 0, 1); hielo = np.clip((lat - .86 + (fbm(D * 6, 5, 8) - .5) * .12) * 25, 0, 1)
    mar = np.array([.006, .028, .085]) + np.clip((q - .47) * 12, 0, 1)[:, None] * np.array([.0, .03, .045]); verde = np.array([.035, .075, .022]); seco = np.array([.30, .20, .10]); tie = mezcla(verde, seco, arido[:, None]) * (.7 + .6 * fbm(D * 14, 5, 6))[:, None]; col = mezcla(mezcla(mar, tie, t[:, None]), np.array([.8, .84, .88]), hielo[:, None])
    m = Mat(); c = m.n('VertexColor'); c.layer_name = 'Col'; r = m.n('SeparateColor', _0=c); m.p(Base_Color=c, Roughness=m.n('MapRange', Value=(r, 0), From_Min=.006, From_Max=.03, To_Min=.5, To_Max=.95), Specular_IOR_Level=.08); malla(D, rejilla(720, 360, True), m.fin(), e, col=col, ang=0)
    n = Mat(); w = n.ruido(1.6, 4); mz = n.n('VectorMath', dict(operation='MULTIPLY_ADD'), _0=(w, 1), _1=(.9, .9, .5), _2=(n.n('TexCoord'), 'Object')); f = n.n('TexNoise', Vector=mz, Scale=2.3, Detail=13, Roughness=.62); g = n.rampa((f, 0), (.50, 0.), (.68, 1.)); n.p(Base_Color=(1, 1, 1, 1), Roughness=1., Alpha=g, Specular_IOR_Level=0.); malla(D * 1.008, rejilla(720, 360, True), n.fin(), e, ang=0)
    for r, fu, st, cc in ((1.035, 3.2, 1.1, '#4f9dff'), (1.012, 5., .5, '#9fd0ff')): # aire: brilla en el borde y solo de dia
        a = Mat(False); lw = a.n('LayerWeight', _0=.5); gm = a.n('NewGeometry'); dia = a.n('VectorMath', dict(operation='DOT_PRODUCT'), _0=(gm, 'Normal')); dia.inputs[1].default_value = Vector(A['sol']).normalized(); bo = a.op('MULTIPLY', a.op('POWER', (lw, 'Facing'), 2.2), a.op('SMOOTH_MIN', 1., a.op('MULTIPLY', a.op('SUBTRACT', 1., (lw, 'Facing')), fu), .3)); a_ = a.op('MULTIPLY', bo, a.n('MapRange', Value=(dia, 1), From_Min=-.25, From_Max=.5)); malla(D * r, rejilla(720, 360, True), a.fin(a.n('AddShader', _0=a.n('BsdfTransparent'), _1=a.n('Emission', Color=rgb(cc), Strength=a.op('MULTIPLY', a_, st * 2)))), e, ang=0)
def planeta(e, o):
    D = esfera_dir(480, 240); c1 = np.array(rgb(o.get('color') or '#c9713a')[:3]); w = fbm(D * 2, 5, 3); k = (.5 + .5 * np.sin(D[:, 2] * 16 + w * 5)) if o.get('gas') else fbm(D * 3, 8, 2); malla(D * (1 if o.get('gas') else (1 + (fbm(D * 6, 7, 5) - .5) * .02)[:, None]), rejilla(480, 240, True), con_color(.95, 40, .3), e, col=mezcla(c1 * .55, np.minimum(1, c1 * 1.25), k[:, None]), ang=0)
def suelo(q):
    """Terreno hasta el horizonte, con mas detalle cerca de la camara."""
    L = float(E.get('extension', 420)); n = 620; u = np.linspace(-1, 1, n); s = np.sign(u) * np.abs(u) ** 1.7 * L; X, Y = np.meshgrid(s, s, indexing='ij'); X = X.ravel(); Y = Y.ravel() + L * .25; P = np.column_stack([X, Y, X * 0]); z0 = float(E.get('suelo', 0))
    if q == 'mar':
        m = Mat(); r = m.ruido(.35, 10, escala=(1, .55, 1)); r2 = m.ruido(2.2, 6); m.p(Base_Color=rgb('#04202e'), Roughness=.12, IOR=1.33, Normal=m.bulto((r2, 0), .35, .12, m.bulto((r, 0), .8, 1.1))); return malla(np.column_stack([X, Y, z0 + (fbm(P / 30, 4, 1) - .5) * 1.2]), rejilla(n, n), m.fin(), ang=0)
    if q == 'luna':
        R = np.random.RandomState(int(E.get('semilla', 5))); h = (fbm(P / 60, 6, 3) - .5) * 9 + (fbm(P / 5, 5, 8) - .5) * .5; al = np.full(len(X), .30)
        for k in range(2200):
            a = .35 / max(.003, R.rand()) ** .75; a = min(a, 34); c = np.array([R.uniform(-1, 1), R.uniform(-1, 1)]); c = np.sign(c) * np.abs(c) ** 1.7 * L + [0, L * .25]; m = np.abs(X - c[0]) < a * 2.6; i = np.nonzero(m)[0]; i = i[np.abs(Y[i] - c[1]) < a * 2.6]
            if len(i): d = np.hypot(X[i] - c[0], Y[i] - c[1]) / a; h[i] += crater(d) * a * .3 * R.uniform(.4, 1); al[i] += np.where(d < 1, 0, .04 * np.exp(-(d - 1) * 2))
        for k in range(70): # crateres cerca de la camara, sin tocar donde se posa la nave
            a = .5 + 2.6 * R.rand() ** 3; g = R.uniform(0, TAU); d0 = 4 + a * 1.6 + 26 * R.rand(); c = (d0 * math.cos(g), d0 * math.sin(g)); i = np.nonzero((np.abs(X - c[0]) < a * 2.6) & (np.abs(Y - c[1]) < a * 2.6))[0]; d = np.hypot(X[i] - c[0], Y[i] - c[1]) / a; h[i] += crater(d) * a * .34; al[i] += np.where(d < 1, 0, .05 * np.exp(-(d - 1) * 2))
        base = np.hypot(X, Y); h = mezcla(h * .03, h, np.clip((base - 5) / 16, 0, 1) ** 1.4); lej = np.clip((np.hypot(X, Y) - L * .55) / (L * .5), 0, 1); h += lej * 60 * (fbm(P / 130, 6, 14) ** 2); return malla(np.column_stack([X, Y, h + z0]), rejilla(n, n), con_color(.98, 1.6, .35, 10, .05, .2), col=np.clip(al, .1, .6)[:, None] * np.array([1, .985, .95]), ang=0)
    if q == 'cielo': return
    h = fbm(P / 85 + 3 + .35 * fbm(P / 40, 3, 5)[:, None], 9, 2, True, .5); lla = np.clip((np.hypot(X, Y + 4) - 12) / 70, .10, 1) if not E.get('vuelo') else 1; alt = float(E.get('relieve', 46 if q in ('montanas', 'nieve') else 5 if q == 'submarino' else 26)); H = (h ** 1.7) * alt * lla + (fbm(P / 4, 5, 9) - .5) * .8; G = H.reshape(n, n); gx = np.gradient(G, s, axis=0); gy = np.gradient(G, s, axis=1); pen = np.clip(np.hypot(gx, gy), 0, 1.6).ravel() / 1.6; r = fbm(P / 13, 7, 11); k = np.clip(H / alt, 0, 1)
    C = dict(submarino=('#a89d7c', '#5c5a4c', '#c9bd98'), desierto=('#a8794a', '#5e3d28', '#c79a68'), atardecer=('#a8794a', '#5e3d28', '#c79a68'), marte=('#a4532c', '#5a2a18', '#c4794c'), montanas=('#4d5a34', '#5b5148', '#8a8175'), nieve=('#dfe6ee', '#4b4a4c', '#f4f7fa'))[q]; a, b, c = [np.array(rgb(x)[:3]) for x in C]; col = mezcla(a * (.6 + .8 * r[:, None]), b, np.clip(pen * 2.1 - .25 + (r - .5), 0, 1)[:, None]); col = mezcla(col, c, (np.clip((k - .35) * 3, 0, 1) * (1 - pen))[:, None])
    if q == 'montanas': col = mezcla(col, np.array([.82, .86, .9]), (np.clip((k - .52 + (r - .5) * .3) * 9, 0, 1) * np.clip(1.4 - pen * 1.6, 0, 1))[:, None])
    malla(np.column_stack([X, Y, H + z0]), rejilla(n, n), con_color(.96, 1.1, .9, 12, .35), col=np.clip(col, 0, 1), ang=0)
def nubes(n):
    """Bancos de nubes: laminas blandas de cara a la camara."""
    m = Mat(False); co = m.n('TexCoord'); r = m.n('VectorMath', dict(operation='LENGTH'), _0=(m.n('VectorMath', dict(operation='SUBTRACT'), _0=(co, 'UV'), _1=(.5, .5, 0)), 0)); oi = m.n('ObjectInfo'); f = m.n('TexNoise', dict(noise_dimensions='4D'), Vector=(co, 'UV'), Scale=3.2, Detail=10, Roughness=.6); m.pon(f, 'W', m.op('MULTIPLY', (oi, 'Random'), 50.)); a = m.op('MULTIPLY', m.n('MapRange', Value=(f, 0), From_Min=.42, From_Max=.78), m.n('MapRange', Value=(r, 1), From_Min=.5, From_Max=.12)); c = m.n('Mix', dict(data_type='RGBA')); m.t.links.new(f.outputs[0], c.inputs[0]); c.inputs[6].default_value = rgb(A['hor']); c.inputs[7].default_value = (1, .97, .93, 1); M = m.fin(m.n('MixShader', _0=m.op('MULTIPLY', a, .85), _1=m.n('BsdfTransparent'), _2=m.n('Emission', Color=(c, 2), Strength=.9)))
    R = random.Random(8); alt = float(E.get('nubes_altura', 16))
    for i in range(n):
        o = prim('primitive_plane_add', M, None, (R.uniform(-140, 140), R.uniform(30, 300), alt + R.uniform(-5, 9)), size=1); o.scale = (R.uniform(35, 90), R.uniform(12, 26), 1); k = o.constraints.new('TRACK_TO'); k.target = cam; k.track_axis = 'TRACK_Z'; k.up_axis = 'UP_Y'

# ---- Starship: medidas reales / 10 (9 m de diametro; nave 52 m, propulsor 71 m) ----
def acero_nave(): # acero en anillos de 1,8 m, con soldaduras y tono algo distinto en cada chapa
    m = Mat(); z = m.n('SeparateXYZ', _0=(m.n('TexCoord'), 'Object')); an = m.op('DIVIDE', (z, 'Z'), .183); fr = m.op('FRACT', an); jun = m.op('LESS_THAN', m.op('ABSOLUTE', m.op('SUBTRACT', fr, .5)), .47); w = m.n('TexWhiteNoise', dict(noise_dimensions='1D')); m.pon(w, 'W', m.op('FLOOR', an)); g = m.ruido(7, 8, escala=(1, 1, .12)); on = m.ruido(5, 3, escala=(1, 1, 3))
    v = m.op('ADD', m.op('MULTIPLY', (w, 0), .12), m.op('MULTIPLY', (g, 0), .22)); col = m.rampa(v, (.05, '#a9a9a8'), (.3, '#dcdad6')); m.p(Base_Color=col, Metallic=1., Roughness=m.op('ADD', .17, m.op('MULTIPLY', v, .5)), Normal=m.bulto((on, 0), .22, .03, m.bulto(jun, .35, .006))); return m.fin()
def losetas(): # escudo negro: teselas hexagonales, alguna algo mas clara
    m = Mat(); c = m.n('SeparateXYZ', _0=(m.n('TexCoord'), 'Object')); an = m.op('MULTIPLY', m.op('ARCTAN2', (c, 'Y'), (c, 'X')), .45); v = m.n('CombineXYZ', _0=an, _1=(c, 'Z')); b = m.n('TexBrick', Vector=v, Scale=1., Mortar_Size=.0022, Mortar_Smooth=.2, Brick_Width=.034, Row_Height=.029); b.inputs['Color1'].default_value = rgb('#1b1c1f'); b.inputs['Color2'].default_value = rgb('#0c0d0f'); b.inputs['Mortar'].default_value = rgb('#34363a'); g = m.ruido(3, 7)
    m.p(Base_Color=b, Roughness=m.op('ADD', .5, m.op('MULTIPLY', (g, 0), .3)), Specular_IOR_Level=.45, Normal=m.bulto((b, 1), -.5, .004)); return m.fin()
def ojiva(R, L, z0, n=30, punta=.03): ro = (R * R + L * L) / (2 * R); return [(max(0, math.sqrt(max(0, ro * ro - (t * L) ** 2)) - (ro - R)), z0 + t * L) for t in np.linspace(0, 1 - punta, n) ** .92] + [(0, z0 + L * (1 - punta * .35))]
def tobera(e, r, h, en, m): P = [(r * .28, 0), (r * .42, -h * .18), (r * .68, -h * .45), (r * .88, -h * .74), (r, -h), (r * .95, -h), (r * .82, -h * .72), (r * .6, -h * .42), (0, -h * .12)]; o = torno(P, m, e, 28); o.location = en; return o
def llama(e, r, L, z, vacio_=True, on=None): # el metano arde azulado; en el vacio el chorro se abre y casi no se ve
    G = []
    for k, (ra, la, c, f, fu, al) in enumerate((((r * 2.7, L, '#4f74ff', .32, 2.6, 3.4), (r * 1.6, L * .8, '#7f9bff', .8, 2.2, 3.4), (r * .8, L * .5, '#dfe4ff', 5., 1.6, 3.6)) if vacio_ else ((r * 1.35, L * 1.5, '#ff7a2c', 1.8, 1.8, 2.2), (r * 1.0, L * 1.05, '#ffb765', 5., 1.6, 2.2), (r * .7, L * .55, '#f3eeff', 12., 1.4, 2.4)))):
        P = [(ra * a, -la * b) for a, b in (((.30, 0), (.52, .12), (.72, .3), (.9, .6), (1, 1)) if vacio_ else ((.6, 0), (.95, .1), (1, .35), (.75, .7), (.2, 1)))][::-1]; o = torno(P, halo(c, f, fuera=fu, alto=al, veta=0 if vacio_ else 4), e, 48, ang=0); o.location = (0, 0, z); o.visible_shadow = False; G.append(o)
    for o in G:
        for k in range(0, N + 2, 2): h = 1 if not on else min(1, max(0, (k / FPS - on[0]) / .3), max(0, (on[1] - k / FPS) / .3)); o.scale = (h, h, h * random.uniform(.93, 1.07)); o.keyframe_insert('scale', frame=k)
    l = bpy.data.lights.new('f', 'POINT'); l.energy = 60 * r if vacio_ else 900 * r; w0 = l.energy
    for t, k in ((on[0], 0), (on[0] + .3, 1), (on[1] - .3, 1), (on[1], 0)) if on else (): l.energy = w0 * k; l.keyframe_insert('energy', frame=1 + t * FPS)
    l.color = (.7, .8, 1) if vacio_ else (1, .62, .3); l.shadow_soft_size = r; x = bpy.data.objects.new('f', l); COL.objects.link(x); x.parent = e; x.location = (0, 0, z - r * 1.5)
def starship(e, o, z0=0): # el escudo negro mira a -Y; el acero, a +Y
    R = .45; AC, LO = acero_nave(), losetas(); G = simple('#26282c', .5, .7); TB = Mat(); TB.p(Base_Color=TB.rampa((TB.ruido(9, 5, escala=(1, 1, .3)), 0), (.3, '#4b3f3a'), (.7, '#8d8a88')), Metallic=1., Roughness=.34); TB = TB.fin(); cu = vacio(e); cu.location = (0, 0, z0)
    zs = [(R, z) for z in np.arange(-2.6, 1.24, .0915)]; P = zs + ojiva(R, 1.42, 1.25)
    torno(P, [AC, LO], cu, 192, lambda a, z: 1 if (z > 2.35 or math.sin(a) < (.10 if z < 1.2 else .10 + .55 * ((z - 1.2) / 1.2) ** 2) and z > -2.52) else 0)
    # alas: las de atras, grandes y bajas; las de delante, en la base de la ojiva y algo giradas hacia el acero
    at = [(.0, -2.56), (.50, -2.56), (.56, -2.50), (.56, -1.86), (.0, -1.18)]; de = [(.0, .98), (.40, 1.02), (.44, 1.07), (.40, 1.50), (.0, 2.02)]
    for lado in (1, -1):
        for F, an, rx in ((at, .0, R - .03), (de, .42, None)):
            g = vacio(cu); x0 = rx if rx else R - .035; g.rotation_euler = (0, 0, an if lado > 0 else math.pi - an); K = [(x0 + x - (0 if rx else .17 * max(0, (z - 1.2)) ** 1.25 / .8), z) for x, z in F]
            for cara, mt, y in ((1, AC, .0), (-1, LO, -.022)): f = silueta(K, .024, mt, g, bisel=.006); f.rotation_euler = (math.pi / 2, 0, 0); f.location = (0, (y + .011) * lado, 0)
            b = silueta([(x0 - .02, F[0][1] + .05), (x0 + .05, F[0][1] + .05), (x0 + .05, F[-1][1] - .22), (x0 - .02, F[-1][1] - .16)], .10, LO, g, bisel=.03); b.rotation_euler = (math.pi / 2, 0, 0)
    torno([(R, -2.6), (R * .97, -2.605), (R * .96, -2.4), (0, -2.38)], G, cu, 64)
    for k in range(3): a = k * TAU / 3 + .5; tobera(cu, .115, .31, (.255 * math.cos(a), .255 * math.sin(a), -2.42), TB); a += TAU / 6; tobera(cu, .062, .17, (.085 * math.cos(a), .085 * math.sin(a), -2.42), TB)
    for y, z in ((1, .55), (1, -.4)): b = prim('primitive_cube_add', G, cu, (0, R * .995, z), esc=(.09, .012, .012), size=1) # compuerta y anclajes
    if o.get('motor', True) and not z0: llama(cu, .3, 3.4 if ESC in ('espacio', 'luna') else 2.6, -2.62, ESC in ('espacio', 'luna'))
def blanco(): # aislante blanco, con juntas suaves y algo de uso
    m = Mat(); g = m.ruido(4, 8, escala=(1, 1, .4)); b = m.n('TexBrick', Vector=m.n('CombineXYZ', _0=m.op('MULTIPLY', m.op('ARCTAN2', (m.n('SeparateXYZ', _0=(m.n('TexCoord'), 'Object')), 'Y'), (m.n('SeparateXYZ', _0=(m.n('TexCoord'), 'Object')), 'X')), .45), _1=(m.n('SeparateXYZ', _0=(m.n('TexCoord'), 'Object')), 'Z')), Scale=1., Mortar_Size=.0022, Mortar_Smooth=.3, Brick_Width=.35, Row_Height=.183); b.inputs['Color1'].default_value = b.inputs['Color2'].default_value = (0, 0, 0, 1); b.inputs['Mortar'].default_value = (1, 1, 1, 1)
    return m.p(Base_Color=m.rampa((g, 0), (.3, '#d9d9d6'), (.65, '#f1f1ee')), Roughness=.42, Normal=m.bulto((b, 0), -.25, .004)).fin()
def lunar(e, o): # Starship HLS: sin alas ni escudo, porque no vuelve a la Tierra. Ventanas, franja de motores de alunizaje, patas y ascensor. Mira a -Y
    R = .45; BL = blanco(); NE = simple('#17181b', .5, .2); G = simple('#2b2d31', .5, .7); LU = Mat().p(Base_Color=rgb('#fff0cf'), Emission_Color=rgb('#ffe9bd'), Emission_Strength=5.).fin(); TB = simple('#7d7671', .32, 1.); an = lambda f, n, a0=0: [a0 + k * TAU * f / n for k in range(n)]
    torno([(R, z) for z in np.arange(-2.6, 1.24, .0915)] + ojiva(R, 1.42, 1.25), BL, e, 192); torno([(R, -2.6), (R * .97, -2.605), (R * .96, -2.4), (0, -2.38)], G, e, 64)
    for k in range(9): a = -math.pi / 2 + (k - 4) * .105; r = R - .02; prim('primitive_cube_add', LU, e, (r * math.cos(a), r * math.sin(a), 1.62), (0, .0, a), (.03, .026, .075), .008, size=1) # ventanas de la cabina
    torno([(R + .001, .86), (R + .006, .865), (R + .006, 1.0), (R + .001, 1.005)], NE, e, 128)
    for a in an(1, 12): prim('primitive_cylinder_add', TB, e, ((R + .006) * math.cos(a), (R + .006) * math.sin(a), .932), (0, math.pi / 2, a), radius=.035, depth=.02, vertices=24)
    for a in an(1, 12, .26): prim('primitive_cube_add', simple('#3a3d44', .4, .6), e, ((R + .004) * math.cos(a), (R + .004) * math.sin(a), .932), (0, 0, a), (.012, .012, .13), size=1)
    P = [(math.sin(a) * (R + .006), math.cos(a)) for a in (0,)]; q = -math.pi / 2; w = np.linspace(-.42, .42, 15); V = [((R + .005) * math.cos(q + x), (R + .005) * math.sin(q + x), z) for x in w for z in (-2.59, -1.95 - .28 * max(0, abs(x) - .28) / .14)]; malla(V, [[2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1] for i in range(14)], NE, e) # hueco oscuro de abajo
    prim('primitive_cube_add', BL, e, (0, -R - .012, 1.25), esc=(.17, .05, .26), bisel=.03, size=1); prim('primitive_cube_add', G, e, (0, -R - .008, -.35), esc=(.035, .012, 2.95), size=1); prim('primitive_cube_add', BL, e, (0, -R - .06, float(o.get('ascensor', -1.7))), esc=(.20, .11, .27), bisel=.02, size=1) # puerta, guia y ascensor
    for k in range(6): # patas
        a = k * TAU / 6 + TAU / 12; c, s_ = math.cos(a), math.sin(a); p = (c * .95, s_ * .95, -3.0)
        if not o.get('patas', True): continue
        tubo([(c * R, s_ * R, -2.02), p], .022, G, e); tubo([(c * R * .98, s_ * R * .98, -2.52), p], .016, G, e); tubo([(c * R, s_ * R, -2.02), (c * (R + .02), s_ * (R + .02), -2.55)], .02, G, e); torno([(0, .03), (.05, .03), (.105, .0), (.105, -.02), (0, -.02)], G, e, 32).location = p
    for k in range(3): a = k * TAU / 3 + .5; tobera(e, .115, .31, (.255 * math.cos(a), .255 * math.sin(a), -2.42), TB); a += TAU / 6; tobera(e, .062, .17, (.085 * math.cos(a), .085 * math.sin(a), -2.42), TB)
    torno([(.075, 2.60), (.10, 2.62), (.10, 2.70), (.07, 2.71), (.07, 2.6)], G, e, 48) # puerto de acople
    if o.get('motor'): llama(e, .3, 3.4, -2.62, True, o['motor'] if isinstance(o['motor'], list) else None)
def deposito(e, o): # Starship deposito: se queda en orbita baja y guarda el combustible
    R = .45; BL = blanco(); NE = simple('#1b1c1f', .5, .2); torno([(0, -2.62), (R * .55, -2.6), (R * .88, -2.5), (R, -2.32)] + [(R, z) for z in np.arange(-2.25, 1.24, .0915)] + ojiva(R, 1.42, 1.25), BL, e, 192)
    for k in range(4): a = k * TAU / 4 + .4; w = np.linspace(-.3, .3, 9); malla([((R + .004) * math.cos(a + x), (R + .004) * math.sin(a + x), z) for x in w for z in (-2.33, -1.98 - .25 * abs(x))], [[2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1] for i in range(8)], NE, e)
def orion(e, o): # capsula de 5 m, modulo de servicio europeo y cuatro alas solares (19 m de punta a punta). El morro, hacia +z
    PL = simple('#c3c6cb', .28, .9); NE = simple('#20242b', .55, .1); BL = simple('#e4e4e0', .5); OR = simple('#c79a4a', .3, .9); G = simple('#4a4e55', .4, .8); so = Mat(); b = so.n('TexBrick', Vector=(so.n('TexCoord'), 'Object'), Scale=1., Mortar_Size=.0018, Brick_Width=.055, Row_Height=.055); b.offset = 0; b.inputs['Color1'].default_value = rgb('#10214d'); b.inputs['Color2'].default_value = rgb('#0b1838'); b.inputs['Mortar'].default_value = rgb('#a9b3c4'); so.p(Base_Color=b, Roughness=.18, Metallic=.3, Coat_Weight=.6); so = so.fin()
    torno([(0, .33), (.075, .33), (.085, .30), (.105, .28), (.245, .02), (.252, -.01), (.235, -.035), (0, -.04)], PL, e, 96); torno([(.07, .33), (.095, .335), (.095, .385), (.065, .39), (.065, .33)], G, e, 48); torno([(.253, -.01), (.257, -.03), (.24, -.05), (0, -.055)], NE, e, 96)
    for k in range(4): a = k * TAU / 4 + .5; r = .195; prim('primitive_cube_add', NE, e, (r * math.cos(a), r * math.sin(a), .125), (0, -.50, a), (.012, .05, .04), .008, size=1)
    torno([(0, -.055), (.225, -.055), (.225, -.13), (.205, -.14), (.205, -.44), (.19, -.45), (0, -.45)], BL, e, 96); torno([(.207, -.18), (.207, -.24)], OR, e, 96); tobera(e, .06, .13, (0, 0, -.43), G)
    for k in range(8): a = k * TAU / 8 + .2; tobera(e, .018, .04, (.13 * math.cos(a), .13 * math.sin(a), -.445), G)
    for k in range(4):
        a = k * TAU / 4 + TAU / 8; g = vacio(e); g.rotation_euler = (0, 0, a); g.location = (0, 0, -.36); tubo([(.2, 0, 0), (.27, 0, 0)], .008, G, g)
        for j in range(3): x = .27 + j * .232 + .113; f = prim('primitive_cube_add', so, g, (x, 0, 0), (.25, 0, 0), size=1); f.scale = (.222, .2, .006); bpy.context.view_layer.update()
def pila(e, o): # nave sobre propulsor, con el origen en el centro
    R = .45; AC = acero_nave(); G = simple('#2b2d31', .5, .7); TB = simple('#6f6a67', .32, 1.); b = vacio(e); z1 = 1.0; z0 = z1 - 7.1; torno([(R, z) for z in np.arange(z0, z1 - .17, .0915)] + [(R, z1 - .17)], AC, b, 160); torno([(R * .9, z1 - .17), (R * .9, z1)], G, b, 64)
    for k in range(36): a = k * TAU / 36; prim('primitive_cube_add', AC, b, (R * .98 * math.cos(a), R * .98 * math.sin(a), z1 - .085), (0, 0, a), (.02, .028, .17), size=1)
    torno([(R * 1.005, z1 - .02), (R * 1.005, z1)], AC, b, 96)
    for k in range(4): # rejillas para frenar
        a = k * math.pi / 2 + .62; g = vacio(b); g.location = (R * math.cos(a), R * math.sin(a), z1 - .62); g.rotation_euler = (0, 0, a); W, H = .40, .34
        for i in range(7): prim('primitive_cube_add', G, g, (.05 + W * i / 6, 0, 0), esc=(.012, H, .10), size=1); prim('primitive_cube_add', G, g, (.05 + W / 2, -H / 2 + H * i / 6, 0), esc=(W, .012, .10), size=1)
        c = prim('primitive_cube_add', AC, b, (R * 1.02 * math.cos(a + .6), R * 1.02 * math.sin(a + .6), z0 + 1.35), (0, 0, a + .6), (.10, .16, 2.6), .02, size=1)
    torno([(R, z0), (R * .97, z0 - .01), (R * .96, z0 + .1), (0, z0 + .12)], G, b, 64)
    for n_, r, gi in ((3, .06, 0), (10, .19, .2), (20, .37, .1)):
        for k in range(n_): a = k * TAU / n_ + gi; tobera(b, .062, .17, (r * math.cos(a), r * math.sin(a), z0 + .05), TB)
    if o.get('motor', True): llama(b, .42, 5.5, z0 - .12, ESC in ('espacio', 'luna'))
    starship(e, {'motor': False}, z1 + 2.6)

# ---- objetos ----
LUCES = []
def pulso(o, e): # destellos que recorren el tubo: luz por una fibra, corriente por un cable, sangre por una vena
    u = o['pulso'] if isinstance(o['pulso'], dict) else {}; P = np.array(suaviza([v3(p, (0, 0, 0)) for p in o['puntos']], 24)) if len(o['puntos']) > 2 else np.array([v3(p, (0, 0, 0)) for p in o['puntos']]); d = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]); n = min(40, int(u.get('n', 5))); r = float(o.get('radio', .05)); vel = float(u.get('velocidad', .35)); m = Mat(False).p(Base_Color=(0, 0, 0, 1), Emission_Color=rgb(u.get('color', '#ff3d6e')), Emission_Strength=float(u.get('brillo', 3))).fin()
    for k in range(n):
        b = prim('primitive_uv_sphere_add', m, e, radius=r * float(u.get('tam', .45)), segments=24, ring_count=12); antes = None
        for f in range(1, N + 2, 2):
            t = (k / n + vel * (f - 1) / FPS) % 1; x = t * d[-1]; b.location = [np.interp(x, d, P[:, i]) for i in range(3)]; b.keyframe_insert('location', frame=f); z = 0 if antes is not None and t < antes else 1; w = [np.interp(min(d[-1], x + .05 * d[-1]), d, P[:, i]) - np.interp(max(0, x - .05 * d[-1]), d, P[:, i]) for i in range(3)]; b.rotation_euler = Vector(w).to_track_quat('Z', 'Y').to_euler(); b.keyframe_insert('rotation_euler', frame=f); b.scale = (z, z, z * 3.5); b.keyframe_insert('scale', frame=f); antes = t
        lineal(b)
def vapor(o, e): # humedad que se condensa sobre un ala: manto fino, roto en hebras, que corre hacia atras (-y)
    w, l = (list(o.get('zona') or [3, 2]) + [2])[:2]; h = float(o.get('alto', .18)); n = 24; X, Y = np.meshgrid(np.linspace(-1, 1, n), np.linspace(0, 1, n), indexing='ij'); F = rejilla(n, n)
    for k in range(3):
        m = Mat(False); co = (m.n('TexCoord'), 'Object'); g = m.n('Mapping', _0=co); g.inputs['Scale'].default_value = (4.2 / w * 3, .42 / l * 2, 1); a = g.inputs['Location']; vel = float(o.get('velocidad', 2.2)); a.default_value = (k * 7.3, 0, k); a.keyframe_insert('default_value', frame=1); a.default_value = (k * 7.3, vel * E['dur'], k); a.keyframe_insert('default_value', frame=N + 1)
        f = m.n('TexNoise', Vector=g, Scale=1.6, Detail=5, Roughness=.5); s = m.n('SeparateXYZ', _0=(m.n('TexCoord'), 'Generated')); by = m.op('MULTIPLY', m.n('MapRange', Value=(s, 'Y'), From_Min=1., From_Max=.86), m.n('MapRange', Value=(s, 'Y'), From_Min=0., From_Max=.55)); bx = m.op('MULTIPLY', m.n('MapRange', Value=(s, 'X'), From_Min=0., From_Max=.2), m.n('MapRange', Value=(s, 'X'), From_Min=1., From_Max=.8)); q = m.op('MULTIPLY', m.op('MULTIPLY', by, bx), m.n('MapRange', Value=(f, 0), From_Min=.40, From_Max=.92)); q = m.op('MULTIPLY', q, float(o.get('fuerza', .75)))
        x = malla(np.stack([X * w / 2, -Y * l, h * (k + 1) / 3 * np.sin(math.pi * np.clip(Y * 1.1, 0, 1)) ** .6 + .02 * k], -1).reshape(-1, 3), F, m.fin(m.n('MixShader', _0=q, _1=m.n('BsdfTransparent'), _2=m.n('Emission', Color=(.93, .90, .90, 1), Strength=.62))), e, ang=0); x.visible_shadow = False
def particulas(o, e): # polvo, burbujas, gotas, chispas o pienso: muchas cosas pequenas que derivan
    R = np.random.RandomState(4); z = v3(o.get('zona'), (3, 3, 3)); n = min(1500, int(o.get('n', 120))); r0 = float(o.get('radio', .03)); m = material(o, '#ffffff')
    for g in range(4): # cuatro grupos a distinta velocidad: no se mueven en bloque
        k = n // 4 + 1; bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=1); b = bpy.context.object; v = np.array([tuple(q.co) for q in b.data.vertices]); f = np.array([tuple(q.vertices) for q in b.data.polygons]); bpy.data.objects.remove(b); p = (R.rand(k, 3) - .5) * z; r = r0 * (.4 + 1.2 * R.rand(k) ** 2); x = malla((p[:, None] + r[:, None, None] * v[None]).reshape(-1, 3), (np.arange(k)[:, None, None] * len(v) + f[None]).reshape(-1, 3), m, e, ang=0); d = v3(o.get('deriva'), (0, 0, .12)); x.keyframe_insert('location', frame=1); x.location = [a * E['dur'] * (.6 + .3 * g) for a in d]; x.keyframe_insert('location', frame=N + 1); lineal(x)
def luces(o): # pueblos vistos desde el aire: puntos calidos sobre el terreno, en racimos
    R = np.random.RandomState(int(o.get('semilla', 3))); n = min(4000, int(o.get('n', 700))); w, l = (list(o.get('zona') or [120, 120]) + [120])[:2]; c0 = v3(o.get('en'), (0, 40, 0)); g = max(1, int(o.get('pueblos', 5))); C0 = (R.rand(g, 2) - .5) * [w, l]; i = R.randint(0, g, n); q = C0[i] + R.normal(size=(n, 2)) * [w, l] * .07 * (.4 + 1.3 * R.rand(g)[i])[:, None]; dg = bpy.context.evaluated_depsgraph_get(); V = []; r = float(o.get('radio', .1)); T = r * np.array([(1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1)])
    for x, y in q:
        h = S.ray_cast(dg, Vector((c0[0] + x, c0[1] + y, float(E.get('suelo', 0)) + 90)), Vector((0, 0, -1)))
        if h[0]: V.append(np.array(h[1]) + [0, 0, r] + T * (.5 + R.rand()))
    if not V: return
    k = len(V); F = (np.arange(k) * 6)[:, None, None] + np.array([(0, 2, 4), (2, 1, 4), (1, 3, 4), (3, 0, 4), (2, 0, 5), (1, 2, 5), (3, 1, 5), (0, 3, 5)]); x = malla(np.array(V).reshape(-1, 3), F.reshape(-1, 3), Mat(False).p(Base_Color=(0, 0, 0, 1), Emission_Color=rgb(o.get('color', '#ffc77a')), Emission_Strength=float(o.get('brillo', 4))).fin(), ang=0); x.visible_diffuse = False; x.visible_shadow = False
def interior(): # mesa de madera, habitacion en penumbra desenfocada y una lampara de lado
    z = float(E.get('suelo', -1.2)); T = str(E.get('mesa', 'madera')); m = material({'material': T, 'color': E.get('color_mesa') or {'madera': '#8a5a34'}.get(T, '#c9c4bb')}); prim('primitive_cube_add', m, None, (0, 3, z - .15), bisel=.03, esc=(9, 6, .15), size=2)
    pa = simple('#3b2f28', .9); prim('primitive_cube_add', pa, None, (0, 17, 4), esc=(40, .2, 24), size=1); R = random.Random(5); co = ['#7a3b2a', '#c9b48a', '#2f4a55', '#8a8478', '#40302a', '#a5672f']
    for f in (0, 3.4):
        prim('primitive_cube_add', simple('#5b3d28', .6), None, (0, 15.6, z + 2.2 + f), esc=(26, 2, .18), size=1); x = -12
        while x < 12: g = R.uniform(.25, .6); h = R.uniform(1.2, 2.3); prim('primitive_cube_add', simple(R.choice(co), .8), None, (x, 15.4, z + 2.3 + f + h / 2), esc=(g, 1.4, h), size=1) if R.random() < .8 else None; x += g + .06
    for p, r in (((-7, 13.8, z + 5.2), .5), ((6.5, 13.5, z + 3.1), .32), ((9, 14, z + 6.6), .4)): prim('primitive_uv_sphere_add', Mat(False).p(Base_Color=(0, 0, 0, 1), Emission_Color=rgb('#ffb35c'), Emission_Strength=5.).fin(), None, p, radius=r)
    for p, f, t, c in (((-4.5, -2.5, 5.2), 620, 2.6, '#ffdcb0'), ((5, 4.5, 3.6), 420, 1.6, '#ffb878'), ((3.5, -6, 2.5), 90, 4, '#a9c4ff')): l = bpy.data.lights.new('l', 'AREA'); l.energy = f; l.size = t; l.color = rgb(c)[:3]; o = bpy.data.objects.new('l', l); COL.objects.link(o); o.location = p; o.rotation_euler = (Vector((0, 0, 0)) - Vector(p)).to_track_quat('-Z', 'Y').to_euler()
def bloque(o, m, e): # caja a medida real: el borde redondeado sale igual por los tres lados
    w, l, h = v3(o['medida'], (1, 1, 1)); r = min(float(o.get('esquina', 0)), min(w, l) * .49); q = 10 if r else 1; P = [(sx * (w / 2 - r) + r * math.cos(a + k * math.pi / 2 / max(1, q - 1)), sy * (l / 2 - r) + r * math.sin(a + k * math.pi / 2 / max(1, q - 1))) for sx, sy, a in ((1, 1, 0), (-1, 1, math.pi / 2), (-1, -1, math.pi), (1, -1, math.pi * 1.5)) for k in range(q)]
    x = silueta(P if r else [(w / 2, l / 2), (-w / 2, l / 2), (-w / 2, -l / 2), (w / 2, -l / 2)], h, m, e, 0, float(o.get('bisel', min(w, l, h) * .08))); x.data.polygons.foreach_set('use_smooth', np.full(len(x.data.polygons), True)); x.data.set_sharp_from_angle(angle=.7)
def foco(o, e): # una luz mas: de color, para contraluz o para lo que brilla
    l = bpy.data.lights.new('l', 'POINT'); l.energy = float(o.get('fuerza', 300)); l.color = rgb(o.get('color') or '#ffffff')[:3]; l.shadow_soft_size = float(o.get('radio', .3)); x = bpy.data.objects.new('l', l); COL.objects.link(x); x.parent = e
    if o.get('enciende') is not None: t = 1 + float(o['enciende']) * FPS; f = l.energy; l.energy = 0; l.keyframe_insert('energy', frame=t); l.energy = f; l.keyframe_insert('energy', frame=t + 4)
def pegatina(o, e): # lo impreso: letras, codigos, etiquetas, pantallas. La imagen la dibuja la app a partir de html
    w, h = (list(o.get('medida') or [1, 1]) + [1])[:2]; m = Mat(); t = m.n('TexImage'); t.image = bpy.data.images.load(os.path.abspath(o['imagen'])); t.extension = 'CLIP'; b = float(o.get('brillo', 0)); m.p(Base_Color=(t, 0), Roughness=float(o.get('rugoso', .38)), Metallic=float(o.get('metal', 0)), Coat_Weight=.6 if b else 0.)
    if b: m.p(Emission_Color=(t, 0), Emission_Strength=b)
    m.p(Alpha=(t, 1)); x = prim('primitive_plane_add', m.fin(), e, size=1); x.scale = (w, h, 1); x.visible_shadow = False
def modelo(o, e): # un archivo 3D de la persona: se centra, se apoya en z=0 y se escala a "medida"
    f = o['archivo']; q = f.lower().rsplit('.', 1)[-1]; antes = set(bpy.data.objects); k = dict(filepath=f)
    if q in ('glb', 'gltf'): bpy.ops.import_scene.gltf(**k)
    elif q == 'fbx': bpy.ops.import_scene.fbx(**k)
    elif q == 'obj': bpy.ops.wm.obj_import(**k)
    elif q == 'stl': bpy.ops.wm.stl_import(**k)
    else: bpy.ops.wm.ply_import(**k)
    L = [x for x in bpy.data.objects if x not in antes]; g = vacio(e); bpy.context.view_layer.update(); P = [x.matrix_world @ Vector(c) for x in L if x.type == 'MESH' for c in x.bound_box]
    if not P: raise ValueError('El modelo no tiene ninguna pieza')
    a = [min(p[i] for p in P) for i in range(3)]; b = [max(p[i] for p in P) for i in range(3)]; s = float(o.get('medida', 2)) / max(1e-6, max(b[i] - a[i] for i in range(3)))
    for x in L:
        if x.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(x); continue
        if x.type == 'MESH' and (o.get('material') or not x.data.materials): x.data.materials.clear(); x.data.materials.append(material(o))
        if x.parent is None or x.parent not in L: x.parent = g
    g.scale = (s, s, s); g.location = (-s * (a[0] + b[0]) / 2, -s * (a[1] + b[1]) / 2, -s * a[2])
def copia(o, padre): # misma malla, otro sitio: mil copias pesan casi como una
    n = o.copy(); COL.objects.link(n); n.parent = padre; n.matrix_parent_inverse = o.matrix_parent_inverse
    for h in list(o.children): copia(h, n)
    return n
def repite(o, e, k0): # rejilla, circulo o al azar
    r = o['repetir']; R = random.Random(int(r.get('semilla', 6))); g = vacio(e); va = float(r.get('varia', 0)); P = []
    for h in [h for h in e.children if h is not g]: h.parent = g
    if r.get('azar'):
        z = v3(r.get('zona'), (6, 6, 6)); li = r.get('libre'); de = v3(r.get('deriva'), (0, 0, 0)); d0 = float(r.get('separa', 0)); k = 0
        while len(P) < min(1500, int(r['azar'])) and k < 40000:
            k += 1; p = tuple((R.random() - .5) * a for a in z)
            if li and math.dist(p, li[:3]) < li[3]: continue
            if d0 and any(math.dist(p, q[0]) < d0 for q in P): continue
            P.append((p, tuple(R.uniform(0, TAU) for _ in range(3)) if r.get('giro', True) else (0, 0, 0)))
    elif r.get('circulo'): n = min(720, int(r['circulo'])); q = float(r.get('radio', 1)); P = [((q * math.cos(i * TAU / n), q * math.sin(i * TAU / n), 0), (0, 0, i * TAU / n)) for i in range(n)]; de = (0, 0, 0)
    else:
        n = [max(1, int(x)) for x in (list(r.get('n') or [1]) + [1, 1])[:3]]; s = v3(r.get('paso'), (1, 1, 1)); de = (0, 0, 0)
        if n[0] * n[1] * n[2] > 6000: raise ValueError('repetir: como mucho 6000 copias')
        P = [(tuple((i[j] - (n[j] - 1) / 2) * s[j] + (s[0] / 2 if j == 0 and r.get('traba') and i[2] % 2 else 0) for j in range(3)), (0, 0, 0)) for i in np.ndindex(*n)]
    COLS = [material({**o, 'color': k}) for k in (r.get('colores') or [])[:8]]
    for i, (p, a) in enumerate(P):
        c = g if i == len(P) - 1 else copia(g, e); c.location = [x / max(1e-6, k) for x, k in zip(p, k0)]; c.rotation_euler = a; q = 1 + R.uniform(-va, va); c.scale = (q, q, q)
        if COLS: tinte(c, R.choice(COLS))
        if any(de) and i < 400: c.keyframe_insert('location', frame=1); c.keyframe_insert('rotation_euler', frame=1); u = R.uniform(.5, 1.4) * E['dur']; c.location = [x / max(1e-6, k) + d * u for x, d, k in zip(p, de, k0)]; c.rotation_euler = [x + R.uniform(-.35, .35) * E['dur'] for x in a]; c.keyframe_insert('location', frame=N + 1); c.keyframe_insert('rotation_euler', frame=N + 1); lineal(c)
def tinte(c, m): # otro color para una copia, sin duplicar la malla
    for x in familia(c):
        for s in x.material_slots if x.type in ('MESH', 'CURVE', 'FONT') else []: s.link = 'OBJECT'; s.material = m
def familia(e): return [e] + [y for h in e.children for y in familia(h)]
def cambia(o, e): # "rayosx": se vuelve transparente. "enciende": su luz pasa de apagada a encendida
    M = {s.material for x in familia(e) if x.type in ('MESH', 'CURVE', 'FONT') for s in x.material_slots if s.material}; clave = lambda q, L: [(setattr(q, 'default_value', v), q.keyframe_insert('default_value', frame=max(1, 1 + t * FPS))) for t, v in L]
    for m in M:
        t = m.node_tree; sal = next(n for n in t.nodes if n.type == 'OUTPUT_MATERIAL')
        if o.get('rayosx') and sal.inputs[0].links:
            r = o['rayosx'] if isinstance(o['rayosx'], dict) else {}; t0 = float(r.get('t', 0)); d = float(r.get('dur', .6)); y = sal.inputs[0].links[0].from_socket; n = lambda k: t.nodes.new('ShaderNode' + k); a = n('MixShader'); b = n('MixShader'); w = n('LayerWeight'); w.inputs[0].default_value = .35; em = n('Emission'); em.inputs[0].default_value = rgb(r.get('color', '#9fe0d8')); em.inputs[1].default_value = .55; pw = n('Math'); pw.operation = 'MULTIPLY_ADD'; pw.inputs[1].default_value = .75; pw.inputs[2].default_value = .06; t.links.new(w.outputs['Facing'], pw.inputs[0]); t.links.new(pw.outputs[0], b.inputs[0]); t.links.new(n('BsdfTransparent').outputs[0], b.inputs[1]); t.links.new(em.outputs[0], b.inputs[2]); t.links.new(y, a.inputs[1]); t.links.new(b.outputs[0], a.inputs[2]); t.links.new(a.outputs[0], sal.inputs[0]); v = n('Value'); t.links.new(v.outputs[0], a.inputs[0]); clave(v.outputs[0], [(t0, 0.), (t0 + d, 1.)] + ([(float(r['vuelve']), 1.), (float(r['vuelve']) + d, 0.)] if r.get('vuelve') else []))
        if o.get('enciende') is not None:
            t0 = float(o['enciende'])
            for n in t.nodes:
                q = n.inputs.get('Emission Strength') if n.type == 'BSDF_PRINCIPLED' else None
                if q and not q.links and q.default_value > 0: f = q.default_value; clave(q, [(t0, 0.), (t0 + .12, f * 1.5), (t0 + .3, f)])
def taller(): # banco de trabajo: madera, tapete verde de corte, pared de color y sombra de ventana
    z = float(E.get('suelo', -1.2)); prim('primitive_cube_add', material({'material': 'madera', 'color': E.get('color_mesa') or '#c99a62'}), None, (0, 3, z - .25), bisel=.03, esc=(12, 7, .15), size=2)
    m = Mat(); c = (m.n('TexCoord'), 'Object'); L = []
    for paso, g in ((1.25, .012), (.25, .004)): b = m.n('TexBrick', Vector=c, Scale=1., Mortar_Size=g, Mortar_Smooth=.2, Brick_Width=paso, Row_Height=paso); b.offset = 0; b.inputs['Color1'].default_value = b.inputs['Color2'].default_value = (0, 0, 0, 1); b.inputs['Mortar'].default_value = (1, 1, 1, 1); L.append(b)
    f = m.op('MAXIMUM', (L[0], 0), m.op('MULTIPLY', (L[1], 0), .35)); x = m.n('Mix', dict(data_type='RGBA')); m.t.links.new(m.op('MULTIPLY', f, .6).outputs[0], x.inputs[0]); x.inputs[6].default_value = rgb(E.get('color_tapete') or '#1c6b45'); x.inputs[7].default_value = rgb('#cfe6d6'); g = m.ruido(90, 3); w, l = (list(E.get('tapete') or [7, 5]) + [5])[:2]; q = prim('primitive_cube_add', m.p(Base_Color=(x, 2), Roughness=.62, Normal=m.bulto((g, 0), .12, .004)).fin(), None, (0, .4, z - .05), bisel=.02, size=1); q.scale = (w, l, .1); bpy.ops.object.select_all(action='DESELECT'); q.select_set(True); bpy.context.view_layer.objects.active = q; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    pa = Mat(); r = pa.ruido(26, 6); pr = prim('primitive_plane_add', pa.p(Base_Color=rgb(E.get('pared') or '#1f6f69'), Roughness=.85, Normal=pa.bulto((r, 0), .15, .02)).fin(), None, (0, 9.5, z + 8), (math.pi / 2, 0, 0), size=50); pr.visible_glossy = False # si no, todo el metal sale del color de la pared
    for p, g, s in (((-7, 5, z + 9), (-.9, -.5, 0), (3, 5, 1)), ((8, 3, z + 7), (-.7, .9, 0), (1.2, 6, 1))): b = prim('primitive_plane_add', simple('#000000', Emission_Color=rgb('#fff6ea'), Emission_Strength=1.6), None, p, (0, 0, 0), s, size=1); b.rotation_euler = (Vector((0, 0, z)) - Vector(p)).to_track_quat('-Z', 'Y').to_euler(); b.visible_camera = False; b.visible_diffuse = False; b.visible_shadow = False # pantallas de luz: lo que da brillo a los cantos
    d = Vector(A['sol']).normalized(); u = d.cross(Vector((0, 0, 1))).normalized(); v = u.cross(d); ne = simple('#000000'); ro = (-d).to_track_quat('-Z', 'Y').to_euler()
    for i in range(-2, 3): # el marco de la ventana, fuera de cuadro
        for o in ([(u * (i * 3.1), (.32, 30, .05))] + ([(v * (i * 4.2), (30, .26, .05))] if abs(i) < 2 else [])): b = prim('primitive_cube_add', ne, None, tuple(d * 16 + o[0]), ro, o[1], size=1); b.visible_camera = False; b.visible_glossy = False
# ---- vida: astronautas, polvo, chorros y lo que flota ----
CAEN = []; ANDAN = []; POSAN = []; SUELOS = ('luna', 'marte', 'desierto', 'montanas', 'nieve', 'atardecer'); POLVO = dict(luna='#a9a59c', marte='#b8683c', desierto='#c79a68', nieve='#eef3f8', atardecer='#c79a68', montanas='#a59a86').get(ESC, '#cfcac0')
def traje(c='#e9e8e3', sucio=0.): # tela gruesa, con arrugas; las botas y las espinillas se manchan
    m = Mat(); a = m.ruido(7, 6); b = m.ruido(45, 5); col = m.n('Mix', dict(data_type='RGBA')); m.t.links.new(m.rampa((a, 0), (.35, 0.), (.7, 1.)).outputs[0], col.inputs[0]); col.inputs[6].default_value = tuple(mezcla(np.array(rgb(c)[:3]), np.array(rgb(POLVO)[:3]) * .7, sucio)) + (1,); col.inputs[7].default_value = tuple(mezcla(np.array(rgb(c)[:3]) * .8, np.array(rgb(POLVO)[:3]) * .5, min(1, sucio * 1.4))) + (1,)
    return m.p(Base_Color=(col, 2), Roughness=.88, Normal=m.bulto((b, 0), .3, .004, m.bulto((a, 0), .55, .02))).fin()
def astronauta(o, e): # mide 1 de alto, los pies en z=0, mira a -Y. Cada articulacion gira sola: la mueve "vive"
    T, TS = traje(o.get('color') or '#e9e8e3'), traje(o.get('color') or '#e9e8e3', .55); G = simple('#4a4d52', .5, .5); NE = simple('#26282b', .7); FR = simple(o.get('franja') or '#c23b2c', .7); CA = simple('#f2f2ef', .3, Coat_Weight=.5); VI = simple('#d99a35', .06, 1.); LU = simple('#ffffff', Emission_Color=rgb('#eaf3ff'), Emission_Strength=9.)
    hu = {k: None for k in ()}; v = lambda p, l: (lambda x: (setattr(x, 'location', l), x)[1])(vacio(p)); bola = lambda m, p, en, r: prim('primitive_uv_sphere_add', m, p, en, esc=r if isinstance(r, tuple) else (r,) * 3, radius=1, segments=40, ring_count=20)
    def tramo(p, L, r0, r1, m, arrugas=4): # manga o pernera: cuelga hacia -z, con pliegues marcados en las puntas
        z = np.linspace(0, 1, 46); r = mezcla(r0, r1, z) * (1 + .055 * np.sin(z * TAU * arrugas) * (.35 + .65 * np.abs(2 * z - 1)) + .05 * np.sin(z * math.pi)); torno([(0, r0 * .55)] + [(r0 * .75, r0 * .4)] + [(a, -L * b) for a, b in zip(r, z)] + [(r1 * .7, -L - r1 * .4), (0, -L - r1 * .55)], m, p, 32, ang=1.4)
    cu = v(e, (0, 0, .47)); to = v(cu, (0, 0, .0)); H = {'cuerpo': cu, 'torso': to}
    bola(T, cu, (0, 0, -.005), (.108, .088, .075)); torno([(.0, -.02), (.098, 0), (.103, .05), (.112, .12), (.124, .20), (.118, .27), (.09, .315), (.06, .33), (0, .33)], T, to, 48, ang=1.4).scale = (1, .82, 1); torno([(.103, .035), (.112, .038), (.112, .058), (.103, .062)], G, to, 48).scale = (1, .84, 1)
    prim('primitive_cube_add', CA, to, (0, .135, .205), esc=(.215, .115, .315), bisel=.022, size=1); prim('primitive_cube_add', CA, to, (0, .128, .385), esc=(.15, .075, .06), bisel=.012, size=1); prim('primitive_cube_add', G, to, (0, .194, .18), esc=(.13, .012, .16), bisel=.004, size=1) # mochila
    prim('primitive_cube_add', CA, to, (0, -.112, .175), esc=(.115, .05, .075), bisel=.01, size=1); [prim('primitive_cylinder_add', (FR, G, NE)[k], to, (-.034 + .034 * k, -.142, .185), (math.pi / 2, 0, 0), radius=.0095, depth=.012, vertices=20) for k in range(3)]; prim('primitive_cube_add', NE, to, (0, -.138, .157), esc=(.075, .006, .02), size=1) # mandos del pecho
    for x in (-1, 1): tubo([(x * .045, -.13, .15), (x * .115, -.12, .12), (x * .135, .02, .13), (x * .10, .11, .14)], .0085, G, to)
    ca = v(to, (0, -.005, .335)); H['cabeza'] = ca; torno([(.075, -.012), (.088, -.008), (.088, .012), (.075, .016)], G, ca, 48); bola(CA, ca, (0, .012, .083), (.104, .104, .108)); bola(VI, ca, (0, -.018, .085), (.092, .098, .084))
    for x in (-1, 1): prim('primitive_cube_add', CA, ca, (x * .104, -.02, .12), esc=(.026, .05, .032), bisel=.006, size=1); prim('primitive_cube_add', LU, ca, (x * .104, -.047, .12), esc=(.017, .005, .02), bisel=.002, size=1)
    for x, l in ((-1, 'd'), (1, 'i')): # mira a -Y: su derecha es -x
        h = v(to, (x * .122, 0, .262)); bola(T, h, (0, 0, 0), .054); tramo(h, .145, .049, .042, T); torno([(.0475, -.085), (.0505, -.087), (.0495, -.105), (.046, -.107)], FR, h, 32); c = v(h, (0, 0, -.15)); bola(T, c, (0, 0, 0), .042); tramo(c, .115, .041, .034, T, 3); torno([(.033, -.112), (.039, -.113), (.039, -.128), (.033, -.13)], G, c, 32)
        bola(TS, c, (0, -.004, -.153), (.021, .031, .032)); [bola(TS, c, (x * -.004, -.022 + .0145 * k, -.186 + .003 * abs(k - 1.5)), (.0085, .0078, .024)) for k in range(4)]; bola(TS, c, (-x * .012, -.036, -.158), (.009, .011, .022)); H['hombro_' + l] = h; H['codo_' + l] = c
        q = v(cu, (x * .056, 0, -.02)); tramo(q, .195, .064, .052, T, 4); r = v(q, (0, 0, -.2)); bola(T, r, (0, 0, 0), .053); prim('primitive_uv_sphere_add', CA, r, (0, -.026, -.004), esc=(.036, .03, .042), radius=1, segments=24, ring_count=12); tramo(r, .15, .051, .046, TS, 4); H['cadera_' + l] = q; H['rodilla_' + l] = r
        b = v(r, (0, 0, -.185)); H['pie_' + l] = b; bola(TS, b, (0, .0, .012), (.044, .05, .042)); bola(TS, b, (0, -.05, -.012), (.043, .064, .036)); prim('primitive_cube_add', NE, b, (0, -.028, -.049), esc=(.088, .172, .026), bisel=.011, size=1)
    ANDAN.append((o, e, H))
def polvo(o, e, t0=None): # lo que levanta un motor, un pie o un golpe: velos blandos y granos que caen segun la gravedad
    q = o.get('tipo', 'aterrizaje'); t0 = float(o.get('desde', 0) if t0 is None else t0); humo = q == 'humo'; paso = q == 'pisada'; D = float(o.get('dura', .1 if paso else 3)); r = float(o.get('radio', .1 if paso else 3)); n = min(90, int(o.get('n', 3 if paso else 44))); vida = float(o.get('vida', .9 if paso else 3.2 if humo else 1.5)); fu = min(1, float(o.get('fuerza', .8))); R = np.random.RandomState(int(t0 * 97) % 9999 + 3); g = {'luna': 1.62, 'marte': 3.7, 'espacio': 0}.get(ESC, 9.8); c = rgb(o.get('color') or ('#d9d6d2' if humo else POLVO))
    m = MAT_POLVO.get(c)
    if not m:
        w = Mat(False); co = w.n('TexCoord'); oi = w.n('ObjectInfo'); d = w.n('VectorMath', dict(operation='LENGTH'), _0=(w.n('VectorMath', dict(operation='SUBTRACT'), _0=(co, 'UV'), _1=(.5, .5, 0)), 0)); f = w.n('TexNoise', dict(noise_dimensions='4D'), Vector=(co, 'UV'), Scale=2.6, Detail=7, Roughness=.6); w.pon(f, 'W', w.op('MULTIPLY', (oi, 'Random'), 50.)); a = w.op('MULTIPLY', w.op('MULTIPLY', w.n('MapRange', Value=(f, 0), From_Min=.25, From_Max=.62), w.op('POWER', w.n('MapRange', Value=(d, 1), From_Min=.49, From_Max=.05), 1.3)), (oi, 'Alpha')); tn = w.n('Mix', dict(data_type='RGBA')); w.t.links.new(f.outputs[0], tn.inputs[0]); tn.inputs[6].default_value = tuple(x * .45 for x in c[:3]) + (1,); tn.inputs[7].default_value = c; m = MAT_POLVO[c] = w.fin(w.n('MixShader', _0=a, _1=w.n('BsdfTransparent'), _2=w.n('Emission', Color=(tn, 2), Strength=1.75)))
    for k in range(n):
        s = prim('primitive_plane_add', m, e, size=1); s.visible_shadow = False; s.visible_diffuse = False; s.visible_glossy = False; tr = s.constraints.new('TRACK_TO'); tr.target = cam; tr.track_axis = 'TRACK_Z'; tr.up_axis = 'UP_Y'; b = t0 + D * (k + R.rand()) / n - (0 if t0 > 0 or paso else vida * .5); a = R.uniform(0, TAU); al = r * R.uniform(.55, 1.15); hz = R.rand() ** 1.5; s0 = r * R.uniform(.12, .2); s1 = r * (R.uniform(.5, .9) if humo else R.uniform(.35, .6) if not paso else R.uniform(.9, 1.5)); f0 = b * FPS + 1
        for i in range(9):
            u = i / 8; z = 1 - math.exp(-2.6 * u); al2 = fu * min(1, u * 7) * (1 - u) ** 1.3
            s.location = (math.cos(a) * al * z * (.55 if humo else 1), math.sin(a) * al * z * (.55 if humo else 1), r * (.1 + 1.5 * u if humo else .06 + (.2 if not paso else .3) * z * (.5 + 1.1 * hz))); s.scale = (mezcla(s0, s1, z) * (1 if humo or paso else 1.7), mezcla(s0, s1, z) * (1 if humo or paso else .72), 1); s.color = (1, 1, 1, al2)
            for w in ('location', 'scale', 'color'): s.keyframe_insert(w, frame=f0 + u * vida * FPS)
    if humo: return
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=1); b = bpy.context.object; ma = b.data; ma.materials.append(simple(o.get('color') or POLVO, .95)); COL.objects.unlink(b) if b.name in COL.objects else None
    es = max(.02, float(o.get('escala', .1))) # unidades por metro: la gravedad se nota igual a cualquier tamano
    for k in range(10 if paso else min(420, n * 7)): # granos: cada uno hace su parabola
        x = bpy.data.objects.new('g', ma); COL.objects.link(x); x.parent = e; b0 = t0 + D * R.rand(); a = R.uniform(0, TAU); vh = r * R.uniform(.5, 1.6) / (.8 if paso else 1.); vz = r * R.uniform(.25, 1.1) * (1.4 if paso else .32); ra = r * (R.uniform(.012, .035) if paso else .0016 + .0036 * R.rand() ** 3); L = max(.12, min(2.6, 2 * vz / max(.02, g * es))); f0 = b0 * FPS + 1; x.scale = (0, 0, 0); x.keyframe_insert('scale', frame=f0 - 1); x.scale = (ra,) * 3; x.keyframe_insert('scale', frame=f0)
        for i in range(9): t = L * i / 8; x.location = (math.cos(a) * (r * .06 + vh * t), math.sin(a) * (r * .06 + vh * t), max(0, vz * t - g * es * t * t / 2)); x.keyframe_insert('location', frame=f0 + t * FPS)
        lineal(x)
        x.scale = (0, 0, 0); x.keyframe_insert('scale', frame=f0 + L * FPS + (2 if paso else 1))
MAT_POLVO = {}
def chorro(o, e): # propulsor pequeno: soplidos cortos hacia -z. "pulsos": [[segundo, cuanto dura]...]
    L = float(o.get('largo', 1)); r = float(o.get('radio', .22)); G = []
    for a, l, f, fu in ((1, 1, .7, 2.4), (.5, .7, 1.8, 1.8)): x = torno([(r * a * k, -L * l * z) for k, z in ((.16, 0), (.4, .2), (.7, .5), (.92, .8), (1, 1))][::-1], halo(o.get('color') or '#dfe9ff', f * float(o.get('fuerza', 1)), fuera=fu, alto=3.), e, 40, ang=0); x.visible_shadow = False; G.append(x)
    for t, d in o.get('pulsos') or [[k * 1.3 + .4, .35] for k in range(int(E['dur'] / 1.3) + 1)]:
        for x in G:
            for f, s in ((t - .04, (0, 0, 0)), (t, (.8, .8, .7)), (t + d * .6, (1, 1, 1)), (t + d, (1.25, 1.25, 1.1)), (t + d + .08, (0, 0, 0))): x.scale = s; x.keyframe_insert('scale', frame=1 + f * FPS)
    for x in G:
        for c in curvas(x): c.extrapolation = 'CONSTANT'
def flota(o, e): # nada esta quieto en el espacio: deriva lenta que se suma a "anima"
    d = o['flota'] if isinstance(o.get('flota'), dict) else {}; k = float(o['flota']) if isinstance(o.get('flota'), (int, float)) and not isinstance(o.get('flota'), bool) else 1.; g = float(d.get('giro', 1.6)) * k; s = float(d.get('sube', .025)) * k; T = float(d.get('segundos', 7)); R = random.Random(str(o.get('en')) + str(o.get('forma'))); F = [R.uniform(0, TAU) for _ in range(6)]
    for f in range(1, N + 7, 6):
        t = TAU * (f - 1) / FPS / T; e.delta_location = [s * math.sin(t * w + F[i]) for i, w in enumerate((.7, .6, 1))]; e.delta_rotation_euler = [math.radians(g) * math.sin(t * w + F[i + 3]) for i, w in enumerate((.8, 1, .55))]; e.keyframe_insert('delta_location', frame=f); e.keyframe_insert('delta_rotation_euler', frame=f)
def vive(o, e, H, suelo_=None):
    """Mueve al astronauta: camina, salta, saluda, trabaja, flota o quieto. Los pies tocan siempre el terreno."""
    tam = float(np.mean(v3(o.get('tam'), (1, 1, 1)))); an = o.get('anda') or None; q = str(o.get('accion') or ('camina' if an else 'flota' if ESC == 'espacio' else 'quieto')).lower(); p0 = np.array(v3(o.get('en'), (0, 0, 0))); R = random.Random(int(o.get('semilla', 0)) + int(abs(p0[0] * 100 + p0[1] * 37))); ph = R.uniform(0, TAU); ritmo = 1.; ti = (0, E['dur']); p1 = p0; fz = float(o.get('fase', 0))
    if an: an = an if isinstance(an, dict) else {'hasta': an}; p1 = np.array(v3(an.get('hasta'), tuple(p0))); ti = tuple(map(float, an.get('t') or ti)); di = np.hypot(*(p1 - p0)[:2]); ritmo = min(1.25, max(.45, di / tam / 1.05 / max(.2, ti[1] - ti[0]))); th = math.atan2(p1[0] - p0[0], -(p1[1] - p0[1])); e.rotation_euler = (0, 0, th)
    def alto(x, y):
        if not suelo_: return None
        ok, l, *_ = suelo_.ray_cast(Vector((x, y, 400)), Vector((0, 0, -1))); return l.z if ok else None
    pisa = e.parent is None and suelo_ is not None and q != 'flota' and o.get('posa', True); rad = math.radians; antes = {}; s = math.sin; huellas = []
    for f in range(1, N + 3, 2):
        t = (f - 1) / FPS; u = min(1, max(0, (t - ti[0]) / max(.01, ti[1] - ti[0]))); r = {k: [0, 0, 0] for k in H}; hop = 0; w = 0; b = s(t * 1.9 + ph); a = t * .8 + ph
        r['hombro_d'] = [-8 + 2 * b, 13, 0]; r['hombro_i'] = [-8 - 2 * b, -13, 0]; r['codo_d'] = r['codo_i'] = [-28, 0, 0]; r['cabeza'] = [3 * s(a * 1.3), 0, 22 * s(a * .7)]; r['torso'] = [3 + b, 1.5 * s(a), 0]; r['rodilla_d'] = r['rodilla_i'] = [7, 0, 0]; r['cadera_d'] = [-4, 2, 0]; r['cadera_i'] = [-4, -2, 0]
        if q == 'camina' or an:
            w = min(1, max(0, (t - ti[0]) / .35), max(0, (ti[1] - t) / .35)); w = w * w * (3 - 2 * w); p = TAU * ritmo * (t - ti[0]) + fz * TAU; sp, cp = s(p), math.cos(p); m = lambda A, B: [mezcla(x, y, w) for x, y in zip(A, B)]
            for l, d in (('d', 1), ('i', -1)): r['cadera_' + l] = m(r['cadera_' + l], [-11 - 25 * sp * d, 0, 0]); r['rodilla_' + l] = m(r['rodilla_' + l], [15 + 40 * max(0, cp * d) ** 1.3, 0, 0]); r['hombro_' + l] = m(r['hombro_' + l], [-14 + 27 * sp * d, 17 * d, 0]); r['codo_' + l] = m(r['codo_' + l], [-52 - 10 * sp * d, 0, 0])
            r['torso'] = m(r['torso'], [11 + 2 * math.cos(2 * p), 0, 7 * sp]); r['cabeza'] = m(r['cabeza'], [-7, 0, -5 * sp]); hop = (.045 if ESC == 'luna' else .03 if ESC == 'marte' else .012) * w * abs(sp) ** 1.4
        elif q == 'salta':
            c = (t * .5 + fz + ph / TAU) % 1; v = min(1, max(0, (c - .2) / .62)); air = 0 < v < 1; hop = 4 * .26 * v * (1 - v); k = max(0, 1 - abs(c - .12) / .1) + max(0, 1 - abs(c - .88) / .1); k = min(1, k); fl = 1 if air else 0; z = 4 * v * (1 - v) * fl
            for l, d in (('d', 1), ('i', -1)): r['cadera_' + l] = [-4 - 38 * k - 16 * z, 4 * d, 0]; r['rodilla_' + l] = [7 + 66 * k + 28 * z, 0, 0]; r['hombro_' + l] = [-8 + 24 * k - 45 * z, (14 + 34 * z) * d, 0]; r['codo_' + l] = [-28 - 14 * z, 0, 0]
            r['torso'] = [3 + 20 * k, 0, 0]
        elif q == 'saluda': r['hombro_d'] = [-8, 146 + 3 * b, 0]; r['codo_d'] = [0, 24 + 24 * s(t * 5.2), 0]; r['cabeza'] = [-4, 3 * s(a), 5 * s(a)]; r['torso'] = [0, -3, 3 * s(a)]
        elif q == 'trabaja':
            for l, d, h in (('d', 1, 0), ('i', -1, 1.9)): r['hombro_' + l] = [-52 + 9 * s(t * 2.1 + h), 4 * d, -10 * d]; r['codo_' + l] = [-42 + 16 * s(t * 3.1 + h), 0, 8 * s(t * 2.3 + h)]
            r['torso'] = [13 + 3 * s(t * 1.1), 0, 7 * s(t * .9 + ph)]; r['cabeza'] = [13 + 4 * s(t * 1.3), 0, 9 * s(t * .8)]; r['cadera_d'] = [-14, 3, 0]; r['cadera_i'] = [6, -3, 0]; r['rodilla_d'] = [18, 0, 0]
        elif q == 'flota':
            for l, d in (('d', 1), ('i', -1)): h = ph + d; r['cadera_' + l] = [-30 + 9 * s(t * .9 + h), 6 * d, 0]; r['rodilla_' + l] = [46 + 12 * s(t * .8 + h), 0, 0]; r['hombro_' + l] = [-42 + 14 * s(t * .8 + h), (32 + 8 * s(t * .6 + h)) * d, 0]; r['codo_' + l] = [-46 + 14 * s(t * 1.1 + h), 0, 0]
            r['cuerpo'] = [5 * s(t * .5 + ph), 6 * s(t * .4), 5 * s(t * .35 + ph)]; r['cabeza'] = [-6, 0, 18 * s(t * .6)]
        fondo = {l: (.2 * math.cos(rad(r['cadera_' + l][0])) + .185 * math.cos(rad(r['cadera_' + l][0] + r['rodilla_' + l][0]))) for l in 'di'} # hasta donde llega cada pie
        for l in 'di': r['pie_' + l] = [-(r['cadera_' + l][0] + r['rodilla_' + l][0]) * (.75 if q != 'flota' else 0) + (22 if q == 'flota' else 0), 0, 0]
        for k, x in H.items(): x.rotation_euler = [rad(z) for z in r[k]]; x.keyframe_insert('rotation_euler', frame=f)
        if q != 'flota': H['cuerpo'].location = (0, 0, max(fondo.values()) + .082 + hop); H['cuerpo'].keyframe_insert('location', frame=f)
        if pisa:
            P = mezcla(p0, p1, u); z = alto(P[0], P[1]); e.location = (P[0], P[1], P[2] if z is None else z); e.keyframe_insert('location', frame=f)
            if w > .5:
                for l, d in (('d', 1), ('i', -1)):
                    x = sp * d
                    if antes.get(l, 0) < .8 <= x: huellas.append((t, P + np.array([math.sin(th) * .15 * tam - d * math.cos(th) * .056 * tam, -math.cos(th) * .15 * tam - d * math.sin(th) * .056 * tam, 0]), th))
                    antes[l] = x
        elif an: e.location = tuple(mezcla(p0, p1, u)); e.keyframe_insert('location', frame=f)
        if pisa and q == 'salta' and antes.get('v') and not air: huellas.append((t, p0, None))
        antes['v'] = q == 'salta' and air
    if ESC in SUELOS and ESC != 'montanas':
        hu = simple('#%02x%02x%02x' % tuple(int(int(POLVO[i:i + 2], 16) * .66) for i in (1, 3, 5)), 1.)
        for t, P, g in huellas[:30]:
            z = alto(P[0], P[1]); z = P[2] if z is None else z; x = vacio(); x.location = (P[0], P[1], z); polvo({'tipo': 'pisada', 'radio': .17 * tam, 'fuerza': .34, 'escala': tam / 1.9}, x, t)
            if g is not None: y = prim('primitive_cylinder_add', hu, None, (P[0], P[1], z + .001 * tam), (0, 0, g), radius=1, depth=.002 * tam, vertices=24); y.scale = (0, 0, 0); y.keyframe_insert('scale', frame=t * FPS); y.scale = (.04 * tam, .085 * tam, 1); y.keyframe_insert('scale', frame=t * FPS + 1)
def crea(o, padre=None):
    e = vacio(padre); q = str(o.get('forma', 'caja')).lower(); M = lambda d='#c9ced6': material(o, d); esp = lambda P: P + [(-x, y) for x, y in P[::-1] if abs(x) > 1e-6]
    if q == 'grupo':
        for h in o.get('partes', []): crea(h, e)
    elif q in ('starship', 'cohete'): starship(e, o)
    elif q in ('starship-completa', 'starship_completa', 'pila'): pila(e, o)
    elif q in ('starship-lunar', 'hls'): lunar(e, o)
    elif q == 'starship-deposito': deposito(e, o)
    elif q == 'orion': orion(e, o)
    elif q == 'astronauta': astronauta(o, e)
    elif q == 'polvo': polvo(o, e); POSAN.append(e) if not padre else None
    elif q == 'chorro': chorro(o, e)
    elif q == 'luna': luna(e, o)
    elif q == 'tierra': tierra(e, o)
    elif q == 'planeta': planeta(e, o)
    elif q == 'silueta': P = [tuple(map(float, p[:2])) for p in o['puntos']]; silueta(esp(P) if o.get('espejo') else P, float(o.get('grosor', .2)), M(), e, float(o.get('abomba', 0)), float(o.get('bisel', .015)))
    elif q == 'torno': P = o['perfil']; P = suaviza(P) if o.get('suave', True) and len(P) > 2 else P; corte(P, M(), material({'material': o.get('material_corte', 'mate')}, o.get('color_corte') or '#e8842a'), e, float(o['corte'])) if o.get('corte') else torno(P, M(), e, 96)
    elif q == 'tubo': tubo(suaviza([v3(p, (0, 0, 0)) for p in o['puntos']], 12) if o.get('pulso') and len(o['puntos']) > 2 else o['puntos'], float(o.get('radio', .05)), M(), e); pulso(o, e) if o.get('pulso') else None
    elif q == 'vapor': vapor(o, e)
    elif q == 'pegatina': pegatina(o, e)
    elif q == 'modelo': modelo(o, e)
    elif q == 'luz': foco(o, e)
    elif q == 'caja' and o.get('medida'): bloque(o, M(), e)
    elif q == 'particulas': particulas(o, e)
    elif q == 'luces': LUCES.append(o)
    elif q == 'esfera': prim('primitive_uv_sphere_add', M(), e, radius=1, segments=96, ring_count=48)
    elif q == 'cilindro': prim('primitive_cylinder_add', M(), e, bisel=.04, radius=1, depth=2, vertices=96)
    elif q == 'cono': prim('primitive_cone_add', M(), e, bisel=.02, radius1=1, radius2=float(o.get('punta', 0)), depth=2, vertices=96)
    elif q == 'toro': prim('primitive_torus_add', M(), e, major_radius=1, minor_radius=float(o.get('radio', .3)), major_segments=96, minor_segments=32)
    elif q == 'plano': prim('primitive_plane_add', M('#3a4150'), e, size=2)
    elif q == 'estela': m = halo(o.get('color') or '#ffffff', float(o.get('brillo', 1.2)), fuera=1.6); t = tubo(o.get('puntos') or [(0, 0, 0), (0, -14, 0)], float(o.get('radio', .06)), m, e); t.visible_shadow = False
    elif q == 'texto': t = bpy.data.curves.new('t', 'FONT'); t.body = str(o.get('texto', 'Texto')); t.size = 1; t.extrude = .08; t.bevel_depth = .012; t.align_x = 'CENTER'; t.align_y = 'CENTER'; x = bpy.data.objects.new('t', t); COL.objects.link(x); x.rotation_euler = (math.pi / 2, 0, 0); t.materials.append(M('#ffffff')); x.parent = e
    else: prim('primitive_cube_add', M(), e, bisel=float(o.get('bisel', .05)), size=2)
    if o.get('pegatina') and o.get('pegatina').get('imagen'): d = o['pegatina']; h = vacio(e); pegatina(d, h); h.location = v3(d.get('en'), (0, 0, 1.003)); h.rotation_euler = [math.radians(x) for x in v3(d.get('giro'), (0, 0, 0))]
    if o.get('rayosx') or o.get('enciende') is not None: cambia(o, e)
    if o.get('repetir'): repite(o, e, v3(o.get('tam'), (1, 1, 1)))
    p0 = v3(o.get('en'), (0, 0, 0)); g0 = v3(o.get('giro'), (0, 0, 0)); t0 = v3(o.get('tam'), (1, 1, 1)); K = sorted(o.get('anima') or [], key=lambda k: k.get('t', 0)); rad = lambda g: tuple(math.radians(a) for a in g); e.location = p0; e.rotation_euler = rad(g0); e.scale = t0
    if K and K[0].get('t', 0) > 0: K.insert(0, {'t': 0, 'en': p0, 'giro': g0, 'tam': t0})
    for k in K:
        f = 1 + k.get('t', 0) * FPS
        if 'en' in k: e.location = v3(k['en'], p0); e.keyframe_insert('location', frame=f)
        if 'giro' in k: e.rotation_euler = rad(v3(k['giro'], g0)); e.keyframe_insert('rotation_euler', frame=f)
        if 'tam' in k: e.scale = v3(k['tam'], t0); e.keyframe_insert('scale', frame=f)
    lineal(e, len(K) == 2)
    if o.get('gira'):
        c = vacio(e)
        for h in [h for h in e.children if h is not c]: h.parent = c
        c.keyframe_insert('rotation_euler', frame=1); c.rotation_euler = (0, 0, math.radians(o['gira'] * E['dur'])); c.keyframe_insert('rotation_euler', frame=N + 1); lineal(c)
    if o.get('flota') or (o.get('flota') is None and ESC == 'espacio' and not padre and q in ('grupo', 'starship', 'starship-lunar', 'hls', 'starship-deposito', 'orion', 'astronauta', 'modelo')): flota(o, e)
    if o.get('fisica'): CAEN.append((o, e))
    if o.get('nombre'): NOMBRES[str(o['nombre'])] = e
    return e
def cuerpo(e, forma, fijo): # copia invisible y sencilla de una pieza, con la que se calculan los choques
    G = bpy.context.evaluated_depsgraph_get(); V = []; F = []; W = e.matrix_world.copy(); D = Matrix.LocRotScale(W.translation, W.to_quaternion(), None); I = D.inverted()
    for x in familia(e):
        if x.type not in ('MESH', 'CURVE', 'FONT'): continue
        v = x.evaluated_get(G); h = v.to_mesh(); a = np.empty(len(h.vertices) * 3, np.float32); h.vertices.foreach_get('co', a); k = np.array(I @ x.matrix_world); n = sum(map(len, V)); V.append(a.reshape(-1, 3) @ k[:3, :3].T + k[:3, 3]); F += [[n + j for j in p.vertices] for p in h.polygons] if fijo else []; v.to_mesh_clear()
    if not V: raise ValueError('fisica: ese objeto no tiene nada solido')
    V = np.concatenate(V); centro = (V.min(0) + V.max(0)) / 2; V = V - centro; m = bpy.data.meshes.new('f')
    if not fijo and len(V) > 400 and forma != 'CONVEX_HULL': V = np.array([(x, y, z) for x in (V[:, 0].min(), V[:, 0].max()) for y in (V[:, 1].min(), V[:, 1].max()) for z in (V[:, 2].min(), V[:, 2].max())])
    m.from_pydata(V.tolist(), [], F); f = bpy.data.objects.new('f', m); COL.objects.link(f); f.hide_render = True; f.matrix_world = D @ Matrix.Translation(centro.tolist()); return f
def fisica(): # caidas, choques y derrumbes de verdad: se calculan una vez y quedan como movimiento normal
    S.frame_set(1); bpy.context.view_layer.update(); bpy.ops.rigidbody.world_add(); w = S.rigidbody_world; w.collection = bpy.data.collections.new('cuerpos'); PRE = 8; w.point_cache.frame_start = 1 - PRE; w.point_cache.frame_end = N + 1; w.substeps_per_frame = 20; w.solver_iterations = 30
    g = E.get('gravedad'); S.use_gravity = True; S.gravity = (0, 0, -float(g if g is not None else {'espacio': 0, 'luna': 1.62, 'marte': 3.7, 'submarino': 1.2}.get(ESC, 9.81))); L = []
    def alta(f, tipo, forma, d, masa=1.):
        w.collection.objects.link(f); r = f.rigid_body
        if not r:
            with bpy.context.temp_override(object=f, active_object=f, selected_objects=[f]): bpy.ops.rigidbody.object_add()
            r = f.rigid_body
        r.type = tipo; r.collision_shape = forma; r.mass = max(.001, masa); r.friction = float(d.get('roce', .6)); r.restitution = min(1., max(0., float(d.get('rebote', .15)))); r.use_margin = True; r.collision_margin = .0 if forma != 'MESH' else .005; r.linear_damping = .02; r.angular_damping = .08; return r
    for o, e in CAEN:
        d = o['fisica'] if isinstance(o['fisica'], dict) else {}; fijo = bool(d.get('fijo')); q = str(o.get('forma', 'caja')).lower(); forma = 'MESH' if fijo else {'esfera': 'SPHERE', 'caja': 'BOX', 'plano': 'BOX'}.get(q, 'CONVEX_HULL'); P = list(e.children) if o.get('repetir') else [e]
        if len(L) + len(P) > 600: raise ValueError('fisica: como mucho 600 piezas que caen')
        for b in P:
            f = cuerpo(b, forma, fijo); dim = f.dimensions; vol = max(1e-6, dim.x * dim.y * dim.z); r = alta(f, 'PASSIVE' if fijo else 'ACTIVE', forma, d, float(d.get('masa') or vol))
            if fijo: M = f.matrix_world.copy(); f.parent = b; f.matrix_parent_inverse = b.matrix_world.inverted(); f.matrix_basis = M; r.kinematic = True; continue
            t0 = max(0., float(d.get('desde', 0))); v = Vector(v3(d.get('empuje'), (0, 0, 0))); gi = v3(d.get('giro'), (0, 0, 0)); L.append((b, f, f.matrix_world.copy(), t0))
            if t0 or v.length or any(gi): # sujeta hasta su momento; el empujon es la velocidad que ya lleva al soltarse
                k = 1 + round(t0 * FPS); p = f.location.copy(); a = f.rotation_euler.copy(); f.rotation_mode = 'XYZ'; r.kinematic = True; f.keyframe_insert('rigid_body.kinematic', frame=1 - PRE); f.keyframe_insert('rigid_body.kinematic', frame=k); r.kinematic = False; f.keyframe_insert('rigid_body.kinematic', frame=k + 1)
                for j in (4, 0): f.location = p - v * (j / FPS); f.rotation_euler = [x - math.radians(y) * j / FPS for x, y in zip(a, gi)]; f.keyframe_insert('location', frame=k - j); f.keyframe_insert('rotation_euler', frame=k - j)
                lineal(f)
    z = E.get('suelo', {'estudio': -2, 'taller': -1.2, 'interior': 0}.get(ESC))
    if TERRENO: alta(TERRENO, 'PASSIVE', 'MESH', {'roce': .8})
    elif z is not None and ESC not in ('espacio', 'cielo') and not E.get('sin_suelo'): z = float(z) - (.1 if ESC == 'taller' else 0); f = prim('primitive_cube_add', None, None, (0, 0, z - 1), size=2, esc=(200, 200, 1)); f.hide_render = True; alta(f, 'PASSIVE', 'BOX', {'roce': .7, 'rebote': .4})
    R = [[] for _ in L]
    for f in range(1 - PRE, N + 2):
        S.frame_set(f)
        if f > 0:
            for i, (b, k, M, t0) in enumerate(L): R[i].append(k.matrix_world.copy() if f > 1 + t0 * FPS else M.copy())
    S.frame_set(1); bpy.ops.rigidbody.world_remove()
    for (b, k, M, t0), Q in zip(L, R):
        h = vacio(); h.rotation_mode = 'QUATERNION'; W = b.matrix_world.copy(); D = np.zeros((7, len(Q))); ant = None
        for i, m in enumerate(Q): c = m.to_quaternion(); c = -c if ant is not None and c.dot(ant) < 0 else c; ant = c; D[:, i] = (*m.translation, *c)
        for ruta, n, de in (('location', 3, 0), ('rotation_quaternion', 4, 3)):
            h.keyframe_insert(ruta, frame=1)
            for u in [u for u in curvas(h) if u.data_path == ruta]: u.keyframe_points.clear(); u.keyframe_points.add(len(Q)); u.keyframe_points.foreach_set('co', np.stack([np.arange(1, len(Q) + 1), D[de + u.array_index]], 1).astype(np.float32).ravel()); [setattr(p, 'interpolation', 'LINEAR') for p in u.keyframe_points]; u.update()
        b.animation_data_clear(); b.parent = h; b.matrix_parent_inverse = Matrix(); b.matrix_basis = M.inverted() @ W; bpy.data.objects.remove(k)
    S.frame_set(1); print('CLIPPER fisica', len(L), flush=True)
def curvas(o):
    a = o.animation_data and o.animation_data.action
    if not a: return []
    try: return list(a.fcurves)
    except AttributeError: return [f for l in a.layers for s in l.strips for b in s.channelbags for f in b.fcurves]
def lineal(o, si=True): # de un punto a otro sin frenar: lo que vuela no para al final del plano
    for f in curvas(o) if si else []:
        for k in f.keyframe_points: k.interpolation = 'LINEAR'

C = E.get('camara') or {}; c = bpy.data.cameras.new('c'); c.lens = float(C.get('lente', 40)); c.clip_end = 3000; c.clip_start = .02; cam = bpy.data.objects.new('c', c); COL.objects.link(cam); S.camera = cam; mira = vacio(); mira.location = v3(C.get('mira'), (0, 0, 0)); cam.location = v3(C.get('en'), (0, -9, 2.5)); q = cam.constraints.new('TRACK_TO'); q.target = mira; q.track_axis = 'TRACK_NEGATIVE_Z'; q.up_axis = 'UP_Y'
for o in E['objetos']: crea(o)
if C.get('sigue') in NOMBRES: s = NOMBRES[C['sigue']]; k = mira.constraints.new('COPY_LOCATION'); k.target = s; k.use_offset = True; mira.location = v3(C.get('mira'), (0, 0, 0)); k2 = cam.constraints.new('COPY_LOCATION') if C.get('acompana') else None
if C.get('sigue') in NOMBRES and k2: k2.target = s; k2.use_offset = True; cam.constraints.move(1, 0)
if C.get('hasta') or C.get('mira_hasta'):
    cam.keyframe_insert('location', frame=1); mira.keyframe_insert('location', frame=1); cam.location = v3(C.get('hasta'), tuple(cam.location)); mira.location = v3(C.get('mira_hasta'), tuple(mira.location)); cam.keyframe_insert('location', frame=N + 1); mira.keyframe_insert('location', frame=N + 1); lineal(cam); lineal(mira)
if not (C.get('hasta') or C.get('mira_hasta') or C.get('ruta') or C.get('sigue') or C.get('quieta')): # un plano fijo parece una foto: se acerca despacio
    a = cam.location.copy(); b = mira.location - a; cam.keyframe_insert('location', frame=1); cam.location = a + b * min(.12, .02 * E['dur']) + b.cross(Vector((0, 0, 1))) * .02; cam.keyframe_insert('location', frame=N + 1); lineal(cam)
if C.get('ruta'): # un solo plano que viaja: la camara pasa por todos los puntos sin cortar
    for k in sorted(C['ruta'], key=lambda k: k.get('t', 0)):
        f = 1 + float(k.get('t', 0)) * FPS
        if 'en' in k: cam.location = v3(k['en'], tuple(cam.location))
        if 'mira' in k: mira.location = v3(k['mira'], tuple(mira.location))
        if 'lente' in k: c.lens = float(k['lente'])
        cam.keyframe_insert('location', frame=f); mira.keyframe_insert('location', frame=f); c.keyframe_insert('lens', frame=f)
if C.get('temblor'):
    for f in range(1, N + 2, 2): mira.delta_location = [random.gauss(0, .02 * float(C['temblor'])) for _ in range(3)]; mira.keyframe_insert('delta_location', frame=f)
if C.get('enfoque'): c.dof.use_dof = True; c.dof.aperture_fstop = float(C['enfoque']); c.dof.focus_object = mira
if C.get('desenfoque', .5 if ESC in ('interior', 'taller') else 0): # 0 a 1. Se mide sobre la distancia: igual para una hormiga que para un avion
    bpy.context.view_layer.update(); D0 = max(.05, (cam.matrix_world.translation - mira.matrix_world.translation).length); c.dof.use_dof = True; c.dof.focus_object = mira; c.dof.aperture_fstop = c.lens / 1000 / (.05 * D0 * float(C.get('desenfoque', .5)))
    for k in C.get('ruta') or []:
        f = int(1 + float(k.get('t', 0)) * FPS); S.frame_set(f); bpy.context.view_layer.update(); D0 = max(.05, (cam.matrix_world.translation - mira.matrix_world.translation).length); c.dof.aperture_fstop = c.lens / 1000 / (.05 * D0 * float(C.get('desenfoque', .5))); c.dof.keyframe_insert('aperture_fstop', frame=f)
    S.frame_set(1)
if ESC in ('luna', 'submarino', 'desierto', 'montanas', 'nieve', 'mar', 'marte', 'atardecer'): suelo('luna' if ESC == 'luna' else ESC)
TERRENO = max((x for x in COL.objects if x.type == 'MESH' and len(x.data.vertices) > 300000), key=lambda x: len(x.data.vertices), default=None) if ESC in SUELOS else None
bpy.context.view_layer.update()
for o, e, H in ANDAN: vive(o, e, H, TERRENO)
if TERRENO: # la camara nunca queda bajo tierra
    fa = 0
    for f in np.linspace(1, N, 9): S.frame_set(int(f)); q = cam.matrix_world.translation; k, l, *_ = TERRENO.ray_cast(Vector((q.x, q.y, 400)), Vector((0, 0, -1))); fa = max(fa, l.z + .1 - q.z if k else 0)
    cam.delta_location.z += fa; S.frame_set(1)
for e in POSAN if TERRENO else []: # el polvo sale del suelo, no de debajo
    k, l, *_ = TERRENO.ray_cast(Vector((e.location.x, e.location.y, 400)), Vector((0, 0, -1)))
    if k: e.location.z = max(e.location.z, l.z)
for o in LUCES: bpy.context.view_layer.update(); luces(o)
if CAEN: fisica()
if ESC == 'interior': interior()
if ESC == 'taller': taller()
if ESC == 'estudio' and not E.get('fondo') and not E.get('sin_suelo'): m = simple('#c9d0d8', .55); x = prim('primitive_plane_add', m, None, (0, 0, float(E.get('suelo', -2))), size=400)
if E.get('nubes'): nubes(min(40, int(E['nubes'] if not isinstance(E['nubes'], bool) else 16)))
if (E.get('estrellas') or ESC in ('espacio', 'luna')) and not E.get('sin_estrellas'):
    R = np.random.RandomState(2); n = 2600; d = R.normal(size=(n, 3)); d /= np.linalg.norm(d, axis=1)[:, None]; r = (.35 + 1.5 * R.rand(n) ** 9) * 1.15; V = (d * 1500)[:, None] + r[:, None, None] * np.array([(1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1)]); F = (np.arange(n) * 6)[:, None, None] + np.array([(0, 2, 4), (2, 1, 4), (1, 3, 4), (3, 0, 4), (2, 0, 5), (1, 2, 5), (3, 1, 5), (0, 3, 5)]); m = Mat(False); m.p(Base_Color=(0, 0, 0, 1), Emission_Color=(1, .97, .92, 1), Emission_Strength=1.6); x = malla(V.reshape(-1, 3), F.reshape(-1, 3), m.fin(), ang=0); x.visible_shadow = False; x.visible_diffuse = False
W = bpy.data.worlds.new('w'); S.world = W; W.use_nodes = True; t = W.node_tree; t.nodes.clear(); L = t.links.new; n = lambda k: t.nodes.new('ShaderNode' + k); tc = n('TexCoord'); sp = n('SeparateXYZ'); L(tc.outputs['Generated'], sp.inputs[0]); r = n('ValToRGB'); L(sp.outputs[2], r.inputs[0]); e = r.color_ramp.elements; e[0].position = 0; e[0].color = rgb(A['hor']); e[1].position = .45; e[1].color = rgb(A['cenit']); x = e.new(.1); x.color = tuple(.45 * a + .55 * b for a, b in zip(rgb(A['hor']), rgb(A['cenit'])))
ve = n('Background'); L(r.outputs[0], ve.inputs[0]); ve.inputs[1].default_value = 1.; il = n('Background'); lp = n('LightPath'); mx = n('MixShader'); L(lp.outputs['Is Camera Ray'], mx.inputs[0]); L(il.outputs[0], mx.inputs[1]); L(ve.outputs[0], mx.inputs[2]); L(mx.outputs[0], n('OutputWorld').inputs[0])
if ESC in ('espacio', 'luna'): # un metal en lo negro sale gris: se le da algo que reflejar, que la camara no ve
    rr = n('ValToRGB'); L(sp.outputs[0], rr.inputs[0]); e = rr.color_ramp.elements; mp = n('MapRange'); L(sp.outputs[0], mp.inputs[0]); mp.inputs[1].default_value = -1; L(mp.outputs[0], rr.inputs[0]); e[0].position = .0; e[0].color = (.9, .86, .8, 1); e[1].position = 1; e[1].color = (.10, .16, .30, 1); x = e.new(.32); x.color = (.05, .055, .07, 1); x = e.new(.8); x.color = (.02, .025, .04, 1); L(rr.outputs[0], il.inputs[0]); gl = n('MixShader'); i2 = n('Background'); i2.inputs[0].default_value = (.35, .5, .9, 1); i2.inputs[1].default_value = A['rell']; il.inputs[1].default_value = .9; L(lp.outputs['Is Glossy Ray'], gl.inputs[0]); L(i2.outputs[0], gl.inputs[1]); L(il.outputs[0], gl.inputs[2]); L(gl.outputs[0], mx.inputs[1])
else: L(r.outputs[0], il.inputs[0]); il.inputs[1].default_value = A['rell']
def sol(p, f, c, ang=.009, s=True): l = bpy.data.lights.new('l', 'SUN'); l.energy = f; l.angle = ang; l.color = rgb(c)[:3]; l.use_shadow = s; o = bpy.data.objects.new('l', l); COL.objects.link(o); o.rotation_euler = (-Vector(p)).to_track_quat('-Z', 'Y').to_euler()
if A['f']: sol(A['sol'], A['f'], A['c'], {'estudio': .25, 'taller': .035}.get(ESC, .009))
R = S.render; R.resolution_x = E['ancho']; R.resolution_y = E['alto']; R.resolution_percentage = 100; R.fps = FPS; S.frame_start = 1; S.frame_end = N; S.view_settings.view_transform = 'AgX'; S.view_settings.exposure = float(E.get('exposicion', .15))
for k in ('AgX - Medium High Contrast', 'Medium High Contrast'):
    try: S.view_settings.look = k; break
    except TypeError: pass
gpu = None
try:
    P = bpy.context.preferences.addons['cycles'].preferences
    for d in ('OPTIX', 'CUDA', 'HIP', 'METAL', 'ONEAPI'):
        try: P.compute_device_type = d; P.get_devices()
        except Exception: continue
        if any(x.type == d for x in P.devices):
            for x in P.devices: x.use = x.type == d
            gpu = d; break
except Exception: pass
if gpu: # luz y reflejos de verdad; la estela de movimiento sale gratis
    R.engine = 'CYCLES'; k = S.cycles; k.device = 'GPU'; k.samples = int(E.get('muestras', 30)); k.use_adaptive_sampling = True; k.adaptive_threshold = .05; k.use_denoising = True; k.max_bounces = 5; k.diffuse_bounces = 2; k.glossy_bounces = 3; k.transparent_max_bounces = 96 if MAT_POLVO else 24; k.transmission_bounces = 4; R.use_persistent_data = True; R.use_motion_blur = True; R.motion_blur_shutter = .5; k.sample_clamp_indirect = 6
    try: k.denoiser = 'OPTIX' if gpu == 'OPTIX' else 'OPENIMAGEDENOISE'
    except TypeError: pass
else: # sin tarjeta grafica valida: motor rapido
    for m in ('BLENDER_EEVEE', 'BLENDER_EEVEE_NEXT'):
        try: R.engine = m; break
        except TypeError: pass
    try: S.eevee.taa_render_samples = 16
    except Exception: pass
    R.use_motion_blur = False
R.image_settings.file_format = 'JPEG'; R.image_settings.quality = 95; D = os.path.abspath('fotogramas') + os.sep; print('CLIPPER motor', gpu or 'eevee', 'montar', round(time.time() - T0, 1), flush=True)
if E.get('probar'):
    for i, t in enumerate(E['probar']): t1 = time.time(); f = 1 + float(t) * FPS; S.frame_set(int(f), subframe=f % 1); R.filepath = D + f'p{i}.jpg'; bpy.ops.render.render(write_still=True); print('CLIPPER prueba', i, round(time.time() - t1, 1), flush=True)
else: R.filepath = D; bpy.ops.render.render(animation=True)
