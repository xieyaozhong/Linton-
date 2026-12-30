"""Carved-wood panels and the embroidered altar cloth, drawn as height fields and shaded."""
import numpy as np, cv2, os
from PIL import Image, ImageDraw, ImageFont
HERE=os.path.dirname(os.path.abspath(__file__)); OUT=os.path.join(HERE,'work','tex')
def grid(w,h): 
    y,x=np.mgrid[0:h,0:w].astype(np.float32); return x,y
class Relief:
    def __init__(s,w,h): s.w,s.h=w,h; s.H=np.zeros((h,w),np.float32); s.x,s.y=grid(w,h)
    def petal(s,cx,cy,ang,L,W,h=1.,p=.75,base=0.,vein=True,curl=0.):
        a=np.deg2rad(ang); dx=s.x-cx; dy=s.y-cy
        u=(dx*np.cos(a)+dy*np.sin(a))/L; v=(-dx*np.sin(a)+dy*np.cos(a)); v=v-curl*L*np.clip(u,0,1)**2
        t=np.clip(u,0,1); sn=np.clip(np.sin(np.pi*t**p),0,1); hw=W*sn**.9+1e-3; q=np.abs(v)/hw
        m=(u>0)&(u<1)&(q<1); d=np.sqrt(np.clip(1-q**2,0,1))*sn**.35
        if vein: d=d*(1-.22*np.exp(-(v/(W*.10))**2)*(t<.9))
        s.H[m]=(base+h*d)[m]
    def stroke(s,pts,w0,w1=None,h=1.,base=0.,mode='max'):
        w1=w0 if w1 is None else w1; pts=np.asarray(pts,np.float32); n=len(pts)
        for i in range(n):
            r=w0+(w1-w0)*i/max(1,n-1); cx,cy=pts[i]
            x0,x1=int(max(0,cx-r-1)),int(min(s.w,cx+r+2)); y0,y1=int(max(0,cy-r-1)),int(min(s.h,cy+r+2))
            if x1<=x0 or y1<=y0: continue
            d=((s.x[y0:y1,x0:x1]-cx)**2+(s.y[y0:y1,x0:x1]-cy)**2)/r**2
            z=np.where(d<1,base+h*np.sqrt(np.clip(1-d,0,1)),0); s.H[y0:y1,x0:x1]=np.maximum(s.H[y0:y1,x0:x1],z)
    def disc(s,cx,cy,r,h=1.,base=0.):
        d=((s.x-cx)**2+(s.y-cy)**2)/r**2; m=d<1; s.H[m]=(base+h*np.sqrt(np.clip(1-d,0,1)))[m]
    def mirror(s,axis=1): s.H=np.maximum(s.H,np.flip(s.H,axis))
def spiral(cx,cy,r0,r1,a0,turns,n=160):
    t=np.linspace(0,1,n); r=r0+(r1-r0)*t; a=np.deg2rad(a0)+t*turns*2*np.pi
    return np.stack([cx+r*np.cos(a),cy+r*np.sin(a)],1)
def bez(p0,p1,p2,p3,n=90):
    t=np.linspace(0,1,n)[:,None]; p0,p1,p2,p3=map(np.array,(p0,p1,p2,p3))
    return (1-t)**3*p0+3*(1-t)**2*t*p1+3*(1-t)*t**2*p2+t**3*p3
def shade(H,scale,wood,light=(-.15,-.75,.65),ao=14,amb=.42):
    H=cv2.GaussianBlur(H,(0,0),1.1); gx=cv2.Sobel(H,cv2.CV_32F,1,0,ksize=3)/8*scale; gy=cv2.Sobel(H,cv2.CV_32F,0,1,ksize=3)/8*scale
    n=np.stack([-gx,-gy,np.ones_like(H)],-1); n/=np.linalg.norm(n,axis=-1,keepdims=True)
    l=np.array(light); l=l/np.linalg.norm(l); d=np.clip((n*l).sum(-1),0,1)/l[2]
    occ=np.clip(1-(cv2.GaussianBlur(H,(0,0),ao)-H)*1.15,.25,1.15)
    hi=np.clip(H,0,1)*.16
    s=(amb+(1-amb)*d)*occ+hi
    return np.clip(wood*s[...,None],0,255)
def tile(name,w,h,sc=1.):
    im=cv2.cvtColor(cv2.imread(f'{OUT}/{name}.png'),cv2.COLOR_BGR2RGB); im=cv2.resize(im,None,fx=sc,fy=sc,interpolation=cv2.INTER_AREA if sc<1 else cv2.INTER_CUBIC)
    ry,rx=h//im.shape[0]+1,w//im.shape[1]+1; return np.tile(im,(ry,rx,1))[:h,:w].astype(np.float32)
def save(n,a): cv2.imwrite(f'{OUT}/{n}.png',cv2.cvtColor(np.clip(a,0,255).astype(np.uint8),cv2.COLOR_RGB2BGR))

def scroll(R,x,y,s,flip=1,h=.8,w=9):
    """one S-shaped vine with two curls and leaves"""
    f=flip
    R.stroke(spiral(x,y,s*.06,s*.44,200 if f>0 else -20,1.55*f),w*.55,w,h)
    R.disc(x,y,s*.085,h)
    for a,l in ((35,.42),(80,.36),(130,.30)):
        ang=(-a if f>0 else 180+a); R.petal(x+np.cos(np.deg2rad(ang))*s*.42,y+np.sin(np.deg2rad(ang))*s*.42,ang+22*f,s*l,s*.085,h*.9,curl=.12*f)

def lotus(R,cx,cy,s,h=1.):
    for a in (-168,-12): R.petal(cx,cy+s*.10,a,s*1.02,s*.17,h*.55,p=.62,curl=.10 if a<-90 else -.10)
    for a in (-150,-30): R.petal(cx,cy+s*.05,a,s*.98,s*.20,h*.65,p=.66)
    for a in (-128,-52): R.petal(cx,cy+s*.03,a,s*1.0,s*.22,h*.78,p=.70)
    R.petal(cx,cy,-90,s*1.02,s*.22,h*.72,p=.72)
    for a in (-109,-71): R.petal(cx,cy+s*.02,a,s*.92,s*.21,h*.9,p=.72)
    R.petal(cx,cy+s*.05,-90,s*.74,s*.21,h*1.0,p=.74)
    for a in (-140,-40): R.petal(cx,cy+s*.10,a,s*.62,s*.16,h*.95,p=.70)
    for a in (150,30): R.petal(cx,cy+s*.10,a,s*.55,s*.12,h*.7,p=.7)

def frame(R,m,w,h=.7):
    W,H=R.w,R.h
    for k,(a,b) in enumerate(((m,w),(m+w*2.0,w*.45))):
        d=np.minimum(np.minimum(R.x-a,W-1-a-R.x),np.minimum(R.y-a,H-1-a-R.y)); q=np.abs(d)/b
        z=np.where(q<1,h*np.sqrt(np.clip(1-q**2,0,1)),0); R.H=np.maximum(R.H,z)

# lower door panel (裙板) 512 x 640 : lotus rising out of scrolls inside a cusped frame
R=Relief(512,640); cx=256
lotus(R,cx,372,128)
R.stroke(bez((cx,392),(cx-8,440),(cx+6,480),(cx,528)),9,7,.7)
for f in (1,-1):
    R.stroke(bez((cx,520),(cx+f*60,540),(cx+f*120,520),(cx+f*150,470)),8,6,.7)
    scroll(R,cx+f*148,452,78,f); R.petal(cx+f*30,505,-20 if f>0 else 200,96,22,.7,curl=.15*f)
    scroll(R,cx+f*142,176,84,-f); R.stroke(bez((cx+f*110,150),(cx+f*70,112),(cx+f*30,120),(cx,140)),7,6,.65)
R.petal(cx,150,-90,56,20,.8); R.petal(cx,144,-150,60,17,.7); R.petal(cx,144,-30,60,17,.7); R.disc(cx,150,13,.95)
frame(R,24,9)
save('carve_skirt',shade(R.H,62,tile('wood_door',512,640,.62)))
save('carve_skirt_dark',shade(R.H,62,tile('wood_dark',512,640,.62)*1.15))

# narrow band (絛環板) 768 x 176
R=Relief(768,176)
for f in (1,-1):
    scroll(R,384+f*112,92,96,f,w=8); scroll(R,384+f*262,86,92,-f,w=8)
    R.stroke(bez((384+f*150,120),(384+f*180,150),(384+f*215,150),(384+f*232,110)),7,6,.7)
R.petal(384,122,-90,84,20,1.); R.petal(384,124,-130,76,18,.85); R.petal(384,124,-50,76,18,.85); R.disc(384,126,12,.9)
frame(R,12,6)
save('carve_band',shade(R.H,58,tile('wood_door',768,176,.62)))
save('carve_band_dark',shade(R.H,58,tile('wood_table',768,176,.62)*1.05))

# meander strip (回紋), tileable along x : 512 x 96
def meander(w,h,n):
    m=np.zeros((h,w),np.uint8); p=w/n; t=max(3,int(h*.085))
    for i in range(n+1):
        x=i*p; a=h*.17; b=h*.83; pts=[(0,b),(0,a),(.80,a),(.80,.64*h),(.30,.64*h),(.30,.40*h),(.52,.40*h)]
        q=np.array([[x+u*p*.92,v] for u,v in pts],np.int32); cv2.polylines(m,[q],False,255,t); cv2.line(m,(int(x),int(b)),(int(x+p),int(b)),255,t)
    d=cv2.distanceTransform(m,cv2.DIST_L2,5); return np.clip(d/(t*.5),0,1)
H=meander(512,96,6).astype(np.float32)
save('carve_meander',shade(H,30,tile('wood_table',512,96,.5)*1.1))

# --- altar cloth, 1024 x 768: ivory silk, indigo and old-gold thread
W,Hh=1024,768; base=tile('cloth',W,Hh)*np.array([.985,.965,.93])
INK=np.array([46,62,88.]); BLU=np.array([104,126,150.]); GLD=np.array([158,128,74.]); PAL=np.array([170,184,192.])
img=base.copy(); x,y=grid(W,Hh)
def thread(mask,col,ang):
    """satin stitch: fine directional threads, slightly raised"""
    global img
    a=np.deg2rad(ang); st=.5+.5*np.sin((x*np.cos(a)+y*np.sin(a))*2.1); m=np.clip(mask,0,1)[...,None]
    sh=cv2.GaussianBlur(np.clip(mask,0,1).astype(np.float32),(0,0),3); img=img*(1-.22*np.clip(np.roll(sh,(3,2),(0,1))-mask,0,1)[...,None])
    img=img*(1-m)+col*(.80+.34*st)[...,None]*m
def reliefmask(fn,w=W,h=Hh):
    R=Relief(w,h); fn(R); return R.H
def layer(fn,col,ang,rim=None):
    H=reliefmask(fn); m=(H>.02).astype(np.float32); m=cv2.GaussianBlur(m,(0,0),.8); c=col[None,None]*(0.72+.42*np.clip(H,0,1))[...,None]
    global img
    a=np.deg2rad(ang); st=.5+.5*np.sin((x*np.cos(a)+y*np.sin(a))*2.1); sh=cv2.GaussianBlur(m,(0,0),3); img=img*(1-.25*np.clip(np.roll(sh,(3,2),(0,1))-m,0,1)[...,None])
    img=img*(1-m[...,None])+c*(.84+.28*st)[...,None]*m[...,None]
# waves (海水) at the hem
for r in range(7):
    yy=Hh-22-(6-r)*19; rad=27
    for i in range(-1,W//44+2):
        cx=i*44+(22 if r%2 else 0)
        d=np.sqrt((x-cx)**2+(y-(yy+rad))**2)
        for k,(rr,col) in enumerate(((rad,INK),(rad-7,PAL),(rad-13,BLU),(rad-19,PAL))):
            m=(d<rr)&(y>0); img[m]=(col*(.86+.24*(.5+.5*np.sin((d[m])*2.0)))[...,None]) if m.any() else img[m]
# keep the hem straight and add the binding
bd=np.clip((y-(Hh-20))/2,0,1); thread(bd,INK*1.05,90)
# lotus + scrolls on both sides
for f in (1,-1):
    cx=W/2+f*318
    layer(lambda R:[scroll(R,cx+g*92,470,96,g*1,w=7) for g in (1,-1)],INK*1.15,20)
    layer(lambda R:R.stroke(bez((cx,430),(cx-4,470),(cx+6,520),(cx,572)),6,5,.8),INK*1.2,90)
    layer(lambda R:[R.stroke(bez((cx,560),(cx+g*40,556),(cx+g*96,556),(cx+g*118,498)),4.5,3.5,.8) for g in (1,-1)],INK*1.15,30)
    layer(lambda R:lotus(R,cx,400,112),PAL*1.08,70)
    layer(lambda R:[R.petal(cx,416,-90,72,20,1.),R.petal(cx,420,-128,64,17,.9),R.petal(cx,420,-52,64,17,.9)],BLU*1.06,80)
# roundel with 奠
cx,cy,r=W/2,352,172; d=np.sqrt((x-cx)**2+(y-cy)**2)
for a,b,c in ((r,6,INK),(r-15,3,GLD),(r-26,2,INK)): thread(np.clip((b-np.abs(d-a))/1.2,0,1),c,45)
for i in range(16):
    a=i/16*2*np.pi; layer(lambda R:R.petal(cx+np.cos(a)*(r+10),cy+np.sin(a)*(r+10),np.rad2deg(a),34,11,.9),(BLU if i%2 else INK*1.1),np.rad2deg(a)+90)
font=ImageFont.truetype(os.path.join(HERE,'work','fonts','YujiSyuku-Regular.ttf'),214)
im=Image.new('L',(W,Hh)); dr=ImageDraw.Draw(im); bb=dr.textbbox((0,0),'奠',font=font); dr.text((cx-(bb[0]+bb[2])/2,cy-(bb[1]+bb[3])/2),'奠',font=font,fill=255)
thread(np.asarray(im,np.float32)/255,INK*.86,12)
# top band
mm=meander(W,46,16); band=np.zeros((Hh,W),np.float32); band[26:72]=(mm>.05); thread(cv2.GaussianBlur(band,(0,0),.7),INK*1.1,0)
for yb in (18,80): thread(np.clip((2.4-np.abs(y-yb))/1.2,0,1),GLD,0)
save('altarcloth',img)
