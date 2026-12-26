import bpy, math, sys, os
from mathutils import Vector
FPS=30
def hexc(h,a=1):
    h=h.lstrip('#');f=lambda c:(c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4);return tuple(f(int(h[i:i+2],16)/255) for i in (0,2,4))+(a,)
_m={}
def mat(col,rough=.45,metal=0,emit=0):
    k=(col,rough,metal,emit)
    if k in _m: return _m[k]
    m=bpy.data.materials.new('m');m.use_nodes=True;b=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value=hexc(col);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
    if emit: b.inputs['Emission Color'].default_value=hexc(col);b.inputs['Emission Strength'].default_value=emit
    _m[k]=m;return m
def nuevo(W=720,H=452,fondo='#F2B233',muestras=5):
    bpy.ops.wm.read_factory_settings(use_empty=True);_m.clear();s=bpy.context.scene;s.render.resolution_x=W;s.render.resolution_y=H;s.render.fps=FPS;s.render.engine='CYCLES';c=s.cycles;c.samples=muestras;c.use_adaptive_sampling=False;c.use_denoising=True;c.max_bounces=4;c.diffuse_bounces=2;c.glossy_bounces=2;c.transmission_bounces=0;s.render.use_persistent_data=True;s.view_settings.view_transform='Standard';s.render.threads_mode='AUTO'
    w=bpy.data.worlds.new('w');s.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=hexc(fondo);w.node_tree.nodes['Background'].inputs[1].default_value=.55
    bpy.ops.mesh.primitive_plane_add(size=80);bpy.context.object.data.materials.append(mat(fondo,.9))
    def luz(p,e,t,col='#ffffff'):
        d=bpy.data.lights.new('l','AREA');d.energy=e;d.size=t;d.color=hexc(col)[:3];o=bpy.data.objects.new('l',d);s.collection.objects.link(o);o.location=p;o.rotation_euler=(-Vector(p)).to_track_quat('-Z','Y').to_euler()
    luz((-5,-5,8),900,3,'#fff1dc');luz((7,-3,5),260,5,'#dfeaff');luz((0,7,6),350,4)
    return s
def camara(p,m,lente=50):
    s=bpy.context.scene;d=bpy.data.cameras.new('c');d.lens=lente;o=bpy.data.objects.new('c',d);s.collection.objects.link(o);t=bpy.data.objects.new('t',None);s.collection.objects.link(t);t.location=m;o.location=p;k=o.constraints.new('TRACK_TO');k.target=t;s.camera=o;return o,t
def _fin(o,m,padre,bisel=0,seg=3):
    o.data.materials.clear();o.data.materials.append(m)
    if bisel: b=o.modifiers.new('b','BEVEL');b.width=bisel;b.segments=seg
    for p in o.data.polygons:p.use_smooth=True
    if bisel or 1:
        try: o.data.set_sharp_from_angle(angle=.7)
        except Exception: pass
    if padre:o.parent=padre
    return o
def caja(p,d,m,padre=None,bisel=.04):
    bpy.ops.mesh.primitive_cube_add(size=1);o=bpy.context.object;o.scale=d;bpy.ops.object.transform_apply(scale=True,location=False,rotation=False);o.location=p;return _fin(o,m,padre,bisel)
def cil(p,r,h,m,padre=None,rot=(0,0,0),bisel=.02,v=40):
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=h,vertices=v);o=bpy.context.object;o.location=p;o.rotation_euler=rot;return _fin(o,m,padre,bisel)
def bola(p,r,m,padre=None):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,segments=28,ring_count=16);o=bpy.context.object;o.location=p;return _fin(o,m,padre)
def vacio(p=(0,0,0)):
    o=bpy.data.objects.new('e',None);bpy.context.scene.collection.objects.link(o);o.location=p;return o
def texto(t,p,tam,m,padre=None,rot=(math.pi/2,0,0),grosor=.05,fuente=None):
    c=bpy.data.curves.new('t','FONT');c.body=t;c.size=tam;c.extrude=grosor;c.align_x='CENTER';c.align_y='CENTER';c.bevel_depth=.006
    if fuente:c.font=bpy.data.fonts.load(fuente)
    o=bpy.data.objects.new('t',c);bpy.context.scene.collection.objects.link(o);o.location=p;o.rotation_euler=rot;c.materials.append(m)
    if padre:o.parent=padre
    return o
def robot(p=(0,0,0),acento='#E4573D',rot=0,ojos='#7DF9E9'):
    e=vacio(p);e.rotation_euler=(0,0,rot);B=mat('#F4EFE4',.35);N=mat('#15171C',.2);A=mat(acento,.4);G=mat('#8b9096',.35,.8)
    caja((0,0,.42),(.52,.4,.44),B,e,.09);caja((0,-.205,.46),(.2,.03,.12),A,e,.012)
    h=vacio((0,0,.7));h.parent=e;caja((0,0,.24),(.68,.52,.46),B,h,.12);caja((0,-.255,.25),(.54,.04,.3),N,h,.06)
    for x in(-.13,.13):
        o=cil((x,-.28,.26),.045,.02,mat(ojos,.4,0,2.2),h,(math.pi/2,0,0),0,20);o.scale=(1,1.35,1)
    cil((0,0,.55),.018,.18,G,h);bola((0,0,.67),.06,A,h)
    for x in(-.36,.36): cil((x,0,.24),.09,.06,A,h,(0,math.pi/2,0))
    br=[]
    for x in(-1,1):
        a=vacio((x*.3,0,.56));a.parent=e;caja((x*.04,0,-.13),(.1,.13,.32),B,a,.04);bola((x*.04,0,-.31),.075,A,a);br.append(a)
    pi=[]
    for x in(-.14,.14):
        l=vacio((x,0,.22));l.parent=e;caja((0,-.03,-.13),(.17,.26,.18),N,l,.04);pi.append(l)
    e['x']=0;return dict(e=e,h=h,b=br,p=pi)
def bez(o,campo,ks,idx=-1,interp='BEZIER'):
    for f,v in ks:
        a=getattr(o,campo)
        if idx<0:
            setattr(o,campo,v)
        else: a[idx]=v
        o.keyframe_insert(campo,index=idx,frame=f)
def elast(x):
    if x<=0:return 0
    if x>=1:return 1
    return 1-math.exp(-6*x)*math.cos(11*x)
def animar(fn):
    bpy.app.handlers.frame_change_pre.clear();bpy.app.handlers.frame_change_pre.append(lambda s,*a:fn(s.frame_current/FPS))
def render(nombre,n,fn,solo=None):
    s=bpy.context.scene;s.frame_start=0;s.frame_end=n-1;d=f'out/{nombre}';os.makedirs(d,exist_ok=True);s.render.image_settings.file_format='JPEG';s.render.image_settings.quality=94
    import time;t=time.time()
    for f in (solo if solo is not None else range(0,n,2)):
        q=f'{d}/{f:04d}.jpg'
        if solo is None and os.path.exists(q):continue
        s.frame_set(f);fn(f/FPS);bpy.context.view_layer.update();s.render.filepath=os.path.abspath(q);bpy.ops.render.render(write_still=True)
    print(nombre,'s/fotograma',(time.time()-t)/max(1,len(solo) if solo else n),flush=True)
