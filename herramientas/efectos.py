# Genera los efectos de sonido propios de Claqueta (sin material ajeno)
import numpy as np, wave, os
from scipy.signal import butter, sosfilt
S=48000;R=np.random.default_rng(7);t=lambda d:np.arange(int(d*S))/S
def bp(x,a,b):return sosfilt(butter(2,[a,b],'band',fs=S,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,'low',fs=S,output='sos'),x)
def ruido(d):return R.standard_normal(int(d*S))
def barrido(x,f0,f1,q=.5): # filtro que se mueve
    n=len(x);y=np.zeros(n);l=b=0;f=np.geomspace(f0,f1,n)
    for i in range(n):
        k=2*np.sin(np.pi*min(f[i],S/6)/S);l+=k*b;h=x[i]-l-q*b;b+=k*h;y[i]=b
    return y
def g(n,x,p=.7):
    x=x/np.abs(x).max()*p;k=min(240,len(x)//4);x[-k:]*=np.linspace(1,0,k);w=wave.open(f'efectos/{n}.wav','wb');w.setparams((1,2,S,0,'NONE',''));w.writeframes((x*32767).astype('<i2').tobytes())
u=t(.55);g('barrido',barrido(ruido(.55),300,5200)*np.sin(np.pi*u/.55)**2.2,.6)
u=t(.26);g('barrido-corto',barrido(ruido(.26),700,7000)*np.sin(np.pi*u/.26)**2,.55)
u=t(.13);g('pop',np.sin(2*np.pi*np.cumsum(260+620*np.exp(-u*55))/S)*np.exp(-u*42)*np.minimum(1,u*900),.7)
u=t(.05);g('clic',bp(ruido(.05),1800,6500)*np.exp(-u*170),.5)
u=t(.7);g('golpe',np.sin(2*np.pi*np.cumsum(48+110*np.exp(-u*26))/S)*np.exp(-u*6)+.35*lp(ruido(.7),900)*np.exp(-u*30),.85)
u=t(.4);g('sello',np.sin(2*np.pi*np.cumsum(78+160*np.exp(-u*60))/S)*np.exp(-u*17)+.8*bp(ruido(.4),250,2600)*np.exp(-u*55),.85)
u=t(1.4);g('subida',(barrido(ruido(1.4),200,6500,.35)*.7+.25*np.sin(2*np.pi*np.cumsum(np.geomspace(120,900,len(u)))/S))*(u/1.4)**2.4,.55)
u=t(1.1);g('campana',sum(a*np.sin(2*np.pi*f*u)*np.exp(-u*k) for f,a,k in((1318,1,4),(2637,.5,6),(1976,.6,5),(3951,.2,9)))*np.minimum(1,u*400),.5)
x=np.zeros(int(1.6*S))
for q in np.arange(0,1.5,.082)+R.uniform(-.014,.014,19):
    i=max(0,int(q*S));c=bp(ruido(.035),1500+R.uniform(0,900),6000)*np.exp(-t(.035)*150);x[i:i+len(c)]+=c*R.uniform(.6,1)
g('teclas',x,.4)
u=t(.5);g('muelle',np.sin(2*np.pi*np.cumsum(240+130*np.sin(2*np.pi*17*u)*np.exp(-u*6)+240*u)/S)*np.exp(-u*7),.5)
u=t(1.2);g('motor',(lp(ruido(1.2),260)*3+np.sin(2*np.pi*62*u)*.4*(1+np.sin(2*np.pi*9*u)))*np.sin(np.pi*u/1.2)**.7,.6)
