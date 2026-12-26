from PIL import Image,ImageDraw
S=1024;K=2;im=Image.new('RGBA',(S*K,S*K));d=ImageDraw.Draw(im);q=lambda *a:[x*K for x in a]
d.rounded_rectangle(q(40,40,984,984),200*K,fill='#16191d',outline='#3d434d',width=8*K)
d.rounded_rectangle(q(210,470,814,800),44*K,fill='#e342f5');d.polygon(q(450,555,450,715,592,635),fill='#16191d')
b=Image.new('RGBA',(S*K,S*K));e=ImageDraw.Draw(b);e.rounded_rectangle(q(210,330,814,440),30*K,fill='#e342f5')
for x in(300,470,640):e.polygon(q(x,330,x+76,330,x+16,440,x-60,440),fill='#16191d')
im.alpha_composite(b.rotate(13,center=(230*K,430*K),resample=Image.BICUBIC));im=im.resize((512,512),Image.LANCZOS);im.save('icono.png');im.save('icono.ico',sizes=[(16,16),(32,32),(48,48),(64,64),(128,128),(256,256)])
