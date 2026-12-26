import sys,math;sys.path.insert(0,'.')
from lib import *
import lib
F=os.environ.get('FUENTE','Anton.ttf') # Anton en TTF
sv=lambda x:max(0,min(1,x))**2*(3-2*max(0,min(1,x)))
def fabrica(solo=None): # 5.20-9.95 : maquina que fabrica robots
    T=5.2;nuevo(fondo='#F0A92B');cam,obj=camara((0,-9.2,3.1),(0.1,0,1.0),46);R=mat('#D8432B',.35);N=mat('#1B1D22',.4);C=mat('#F4EFE4',.4)
    caja((0,0,.3),(16,1.3,.22),N,None,.08);[cil((x,-.68,.3),.09,.05,mat('#9aa0a6',.3,.9),None,(math.pi/2,0,0)) for x in [i*.55-6 for i in range(23)]]
    m=vacio((-2.6,0,0));caja((0,.1,1.62),(2.3,2,2.4),R,m,.16);caja((.0,-.93,1.95),(1.5,.08,.9),N,m,.05);caja((1.16,0,1.05),(.1,1.1,1.25),N,m,.03);t=texto('PLAN',(0,-1.0,1.95),.5,mat('#FFE9B8',.5,0,.7),m,grosor=.01,fuente=F)
    cil((-.6,.3,3.0),.2,.8,C,m);cil((.1,.3,2.95),.15,.6,C,m);L=bola((.75,0,2.95),.17,mat('#7DF9E9',.3,0,2.5),m)
    hs=[6.0,6.32,6.64,7.28,7.76,7.92,8.4,8.8,9.04,9.36];col=['#E4573D','#2E8C87','#3B5BA5','#E4573D','#2E8C87']
    rs=[robot((0,0,.42),col[i%5]) for i in range(len(hs))]
    def fn(t):
        t+=T;pul=sum(math.exp(-((t-h)/.09)**2) for h in hs);m.scale=(1+.05*pul,1,1-.05*pul);L.scale=(1+pul*.5,)*3
        for i,(h,r) in enumerate(zip(hs,rs)):
            q=t-h+.12;e=r['e'];av=sum(.86*sv((t-g+.05)/.22) for g in hs[i+1:]) if q>0 else 0
            x=-1.55+1.05*sv(q/.25)+av;e.location=(x,0,.42+.28*math.sin(math.pi*sv(q/.25))*(q<.25));s=elast(q/.55) if q>0 else 0.001;e.scale=(.92*max(.001,2-s if s>1 else s),)*2+(.92*max(.001,s),);e.hide_render=q<=0
            for o in e.children_recursive:o.hide_render=q<=0
            e.rotation_euler[2]=.0;r['h'].rotation_euler=(0,0,.35*math.sin(t*5+i*1.7));w=math.sin(t*9+i)
            r['b'][0].rotation_euler=(0,-(2.4+.35*w)*sv((q-.25)/.2)*(i%3==0),0);r['b'][1].rotation_euler=(0,(2.4+.35*w)*sv((q-.25)/.2)*(i%3!=0 and i%2==0),0)
        cam.location=(-1.7+2.5*sv((t-5.6)/3.6),-8.6+.5*sv((t-5.2)/4),3.0);obj.location=(-1.3+2.0*sv((t-5.6)/3.6),0,1.35)
    render('fabrica',144,fn,solo)
def sello(solo=None): # 11.55-14.15
    T=11.55;nuevo(fondo='#CDB98F');cam,obj=camara((0,-5.2,5.4),(0,.1,0),42);P=mat('#FFFFFF',.8);N=mat('#1B1D22',.5)
    hs=[12.32,12.96,13.60];K=[]
    for i,x in enumerate((-2.15,0,2.15)):
        h=vacio((x,0,.03));caja((0,0,0),(1.75,2.3,.05),P,h,.01)
        for j in range(4):caja((-.1-.12*(j%2),.8-.18*j,.03),(1.2-.24*(j%2),.05,.01),mat('#C9C3B4',.9),h,0)
        ok=i!=1;c='#1F9D63' if ok else '#DB3A2C';g=vacio((0,-.35,.035));g.parent=h;g.rotation_euler=(0,0,.12 if i!=1 else -.1);M=mat(c,.7)
        bpy.ops.mesh.primitive_torus_add(major_radius=.6,minor_radius=.045,major_segments=60);o=bpy.context.object;o.scale=(1,1,.3);lib._fin(o,M,g)
        for nq,(px,py,l,a) in enumerate(((-.17,-.09,.34,-.8),(.1,.04,.66,.95)) if ok else ((0,0,.75,.785),(0,0,.75,-.785))):
            q=caja((px,py,.006*nq),(l,.13,.03),M,g,.01);q.rotation_euler=(0,0,a)
        K.append((h,g))
    s=vacio();W=mat('#B5662E',.35);cil((0,0,.14),.72,.22,N,s,bisel=.04);cil((0,0,.55),.2,.75,W,s,bisel=.05);bola((0,0,1.05),.36,W,s);cil((0,0,.28),.6,.1,mat('#E0A03A',.3,.9),s)
    def fn(t):
        t+=T;i=sum(t>=h+.16 for h in hs);i=min(i,2);h=hs[i];ant=hs[i-1]+.16 if i else 11.3;xs=(-2.15,0,2.15);q=sv((t-ant)/(h-.1-ant))
        x=(xs[i-1] if i else -4)+(xs[i]-(xs[i-1] if i else -4))*q;up=1.75
        z=up if t<h-.1 else up*(1-sv((t-h+.1)/.1)**.8) if t<h else up*sv((t-h-.05)/.11)
        if t>=hs[2]+.16:z=up+3*sv((t-hs[2]-.16)/.3)
        s.location=(x,-.35,z+.06);s.rotation_euler=(.25*sv(z/up),.12*math.sin(t*7)*sv(z/up),0);sac=0
        for (o,g),k,x0 in zip(K,hs,xs):
            v=t>=k-.005;[setattr(c,'hide_render',not v) for c in g.children];d=t-k;sac+=math.exp(-d*14)*math.sin(d*70)*.09 if d>0 else 0
            o.scale=(1,1,1);o.rotation_euler=(0,0,(x0*.02));e=elast((t-11.5-abs(x0)*.03)/.6);o.location=(x0,-6+6*e,.03)
        cam.location=(.25*math.sin(t),-5.2+sac,5.4+sac)
    render('sello',78,fn,solo)
def clase(solo=None): # 16.4-19.45 : robots mirando una pantalla
    T=16.4;nuevo(fondo='#1F6F6C');cam,obj=camara((0,-9,2.35),(0,0,2.35),45);N=mat('#14161A',.4)
    caja((0,2.2,3.0),(5.1,.14,2.95),N,None,.08);caja((0,2.11,3.0),(4.8,.02,2.7),mat('#050608',.8),None,0);caja((0,2.2,.8),(.3,.14,1.6),N,None,.03)
    r=[];c=['#E4573D','#F0A92B','#F4EFE4']
    for f,(y,z,xs) in enumerate(((-.2,0,(-2.7,-1.35,0,1.35,2.7)),(-2.0,0,(-2.05,-.7,.7,2.05)))):
        for i,x in enumerate(xs):r.append((robot((x,y,z),c[(i+f)%3],math.pi),f,i))
    def fn(t):
        t+=T
        for (q,f,i) in r:
            n=f*5+i;e=elast((t-T-n*.025)/.5);q['e'].scale=(max(.001,e),)*3;q['h'].rotation_euler=(-.18,0,.18*math.sin(t*2.3+n*2.1));a=sv((t-17.6-.06*n)/.2)
            k=n%2;q['b'][k].rotation_euler=(0,(1 if k else -1)*2.7*a+.15*math.sin(t*10+n)*a,0);q['e'].location[2]=.12*abs(math.sin((t-17.68)*7+n))*a
        cam.location=(.0,-9,2.35)
    render('clase',92,fn,solo)
def tienda(solo=None): # 19.5-21.95
    T=19.5;s=nuevo(fondo='#3553A0');cam,obj=camara((3.2,-8.2,3.0),(0,0,1.35),48);C=mat('#F4EFE4',.5);R=mat('#E4573D',.45);N=mat('#1B1D22',.4)
    p=[];b=vacio();p.append((b,19.55));caja((0,0,.1),(5,3,.2),mat('#C9C3B4',.8),b,.05);w=vacio((0,0,.2));p.append((w,19.75));caja((0,.3,1.15),(4,1.9,2.3),C,w,.05)
    v=vacio((0,-.68,.2));p.append((v,20.0));vid=mat('#FFD98A',.3,0,.02);vb=next(n for n in vid.node_tree.nodes if n.type=='BSDF_PRINCIPLED').inputs['Emission Strength'];caja((-.75,0,1.0),(1.9,.08,1.25),vid,v,.02);caja((1.1,0,.85),(.95,.08,1.65),R,v,.03);caja((1.1,-.04,1.05),(.62,.06,.85),vid,v,.02);bola((1.45,-.1,.75),.05,mat('#E0A03A',.3,.9),v)
    a=vacio((0,-.65,1.95));p.append((a,20.24))
    for i in range(8):q=caja((-1.79+i*.51,-.36,0),(.51,.95,.09),R if i%2 else C,a,.03);q.rotation_euler=(.42,0,0)
    g=vacio((0,-.6,2.85));p.append((g,20.8));caja((0,0,0),(3.3,.2,.75),N,g,.08);tx=mat('#FFE9B8',.4,0,.05);tb=next(n for n in tx.node_tree.nodes if n.type=='BSDF_PRINCIPLED').inputs['Emission Strength'];texto('OPEN',(0,-.12,0),.62,tx,g,grosor=.03,fuente=F)
    r1=robot((-1.7,-1.75,.0),'#F0A92B',.25);r2=robot((2.15,-1.9,.0),'#2E8C87',-.3)
    def fn(t):
        t+=T
        for o,h in p:
            e=elast((t-h)/.6);o.scale=(max(.001,.6+.4*e) if t>h else .001,)*2+(max(.001,e),)
        on=sv((t-21.4)/.06);par=1 if t>21.52 or t<21.46 else .3;vb.default_value=.02+2.4*on*par;tb.default_value=.05+3.2*on*par
        for i,(q,h) in enumerate(((r1,20.45),(r2,20.65))):
            e=elast((t-h)/.5);q['e'].scale=(max(.001,e),)*3;q['e'].location[2]=.35*abs(math.sin((t-21.44)*8))*on;[setattr(x,'rotation_euler',(0,k*2.6*on,0)) for x,k in zip(q['b'],(-1,1))]
        a_=.35-.3*sv((t-T)/2.4);cam.location=(9*math.sin(a_),-9*math.cos(a_),2.7);
    render('tienda',74,fn,solo)
def molino(solo=None): # 24.8-28.75 : robots empujando el molino
    T=24.8;nuevo(fondo='#C93A28');cam,obj=camara((0,-8,5.2),(0,0,.75),44);P=mat('#A9A195',.9);Q=mat('#7E776C',.95);W=mat('#8A4E24',.6)
    cil((0,0,.25),1.75,.5,Q,bisel=.08,v=64);m=vacio((0,0,.5));cil((0,0,.35),1.3,.62,P,m,bisel=.1,v=64);cil((0,0,1.0),.22,1.0,W,m,bisel=.04)
    for k in range(8):
        a=k*math.pi/4;q=caja((math.cos(a)*.8,math.sin(a)*.8,.665),(.9,.07,.03),Q,m,.01);q.rotation_euler=(0,0,a)
    R=[];c=['#F0A92B','#2E8C87','#3B5BA5'];H=[24.8,26.7,26.78,27.42,27.5,27.58]
    for i,k in enumerate((0,3,1.5,.75,2.25,3.75)):
        a=k*math.pi*2/4.5;pv=vacio();pv.parent=m;pv.rotation_euler=(0,0,a);b=caja((1.55,0,.55),(2.9,.12,.12),W,pv,.03);r=robot((2.5,-.42,-.5),c[i%3],math.pi);r['e'].parent=pv;R.append((r,H[i],pv,b))
    gr=[bola((0,0,0),.07,mat('#FFD66B',.3,.6)) for _ in range(46)]
    def ang(t):
        x=0;v=0;n=60
        for h,d in((25.84,1.1),(26.8,1.4),(27.6,1.9)):x+=d*(sv((t-h+.12)/.65))
        return x+.55*(t-T)
    def fn(t):
        t+=T;m.rotation_euler=(0,0,ang(t));v=(ang(t+.02)-ang(t-.02))/.04
        for i,(r,h,pv,b) in enumerate(R):
            e=1 if i==0 else elast((t-h)/.45) if t>h else 0;pv.scale=(1,1,1);z=max(.001,e);b.scale=(z,)*3;r['e'].scale=(z*1.05,)*3
            f=ang(t)*5.5+i;r['p'][0].rotation_euler=(.55*math.sin(f),0,0);r['p'][1].rotation_euler=(-.55*math.sin(f),0,0);r['e'].location[2]=-.5+.05*abs(math.sin(f));r['e'].rotation_euler=(.13,0,math.pi);[setattr(x,'rotation_euler',(-1.45,0,0)) for x in r['b']];r['h'].rotation_euler=(.1+.06*math.sin(f),0,0)
        for i,o in enumerate(gr):
            a=i*2.4;ph=(ang(t)*1.3+i*.37)%1;rr=1.32+.95*ph;o.location=(math.cos(a+ang(t)*.3)*rr,math.sin(a+ang(t)*.3)*rr,.62+.5*ph-1.15*ph*ph+.05);o.scale=(min(1,ph*6),)*3
        cam.location=(1.1*math.sin((t-T)*.25),-8.6+.5*sv((t-T)/3.9),5.5)
    render('molino',119,fn,solo)
if __name__=='__main__':
    q=sys.argv[1];s=[int(x) for x in sys.argv[2].split(',')] if len(sys.argv)>2 else None;globals()[q](s)
