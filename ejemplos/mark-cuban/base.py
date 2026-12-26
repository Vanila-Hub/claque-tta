# Base musical propia, muy discreta
import numpy as np,wave
from scipy.signal import butter,sosfilt
S=48000;D=28.8;n=int(S*D);y=np.zeros(n);r=np.random.default_rng(3);bpm=96;b=60/bpm
def add(t,x):
    i=int(t*S);m=min(len(x),n-i)
    if m>0:y[i:i+m]+=x[:m]
f=lambda k:440*2**((k-69)/12)
ac=[(45,57,60,64,67),(41,53,57,60,64),(48,55,60,64,67),(43,55,59,62,66)]
for q in range(int(D/(4*b))+1):
    t=np.arange(int(4*b*S)+4800)/S;env=np.minimum(1,t*3)*np.minimum(1,np.maximum(0,(4*b+.1-t)*8))
    for k in ac[q%4][1:]:add(q*4*b,sum(np.sin(2*np.pi*f(k)*d*t+k)for d in(1,1.003,.997))*.035*env)
    for h in(0,1.5,2.5):u=np.arange(int(.5*S))/S;add((q*4+h)*b,np.tanh(1.6*np.sin(2*np.pi*f(ac[q%4][0]-12)*u))*np.exp(-u*5)*.3)
for i in range(int(D/b)+1):
    u=np.arange(int(.3*S))/S;add(i*b,np.sin(2*np.pi*np.cumsum(46+90*np.exp(-u*32))/S)*np.exp(-u*12)*.55) if i%2==0 else add(i*b,sosfilt(butter(2,[900,5000],'band',fs=S,output='sos'),r.standard_normal(len(u)))*np.exp(-u*26)*.22)
    for j in(0,.5):u=np.arange(int(.05*S))/S;add((i+j)*b,sosfilt(butter(2,7000,'high',fs=S,output='sos'),r.standard_normal(len(u)))*np.exp(-u*90)*.07)
y=np.tanh(y*1.1)*.6;w=wave.open('base.wav','wb');w.setparams((1,2,S,0,'NONE',''));w.writeframes((y*32767).astype('<i2').tobytes())
