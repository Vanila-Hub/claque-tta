import numpy as np,cv2,subprocess
W,H,F,N=1080,1920,30,864;p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','15','-preset','veryfast','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','fondo.mp4'],stdin=subprocess.PIPE)
w,h=135,240;y,x=np.mgrid[0:h,0:w].astype(np.float32);x/=w;y/=h;r=np.random.default_rng(1);ns=[r.normal(0,1.6,(H,W,1)).astype(np.float32) for _ in range(6)]
s=np.zeros((H,W),np.float32)
for (cx,cy,a,b) in ((540,480,760,420),(540,1131,1016,638)): cv2.rectangle(s,(cx-a//2,cy-b//2+24),(cx+a//2,cy+b//2+24),1,-1)
s=cv2.resize(cv2.GaussianBlur(cv2.resize(s,(270,480)),(0,0),9),(W,H))[...,None]*.55
ba=np.array([22,25,29],np.float32);mo=np.array([227,66,245],np.float32);az=np.array([70,52,150],np.float32)
for i in range(N):
    t=i/F;g=lambda cx,cy,q:np.exp(-(((x-cx)/1.0)**2+((y-cy)*1.78)**2)/q)[...,None]
    im=ba+mo*.42*g(.15+.18*np.sin(t*.45),.30+.06*np.cos(t*.5),.16)+az*.75*g(.92+.12*np.cos(t*.37),.80+.05*np.sin(t*.6),.26)+mo*.10*g(.8,.05,.1)
    im=cv2.resize(im.astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)*(1-s)+ns[i%6];p.stdin.write(np.clip(im,0,255).astype(np.uint8).tobytes())
p.stdin.close();p.wait()
