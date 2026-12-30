"""Procedural, tileable textures for the old hall. Everything is generated, nothing is downloaded."""
import numpy as np, cv2, os
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'work','tex'); os.makedirs(OUT,exist_ok=True)
rng=np.random.default_rng(20261231)
N=1024
def spec(fx_c,fy_c,beta=1.0,n=N,seed=None,hp=0.0):
    """periodic gaussian noise with an anisotropic spectrum; fx_c, fy_c = cut-off in cycles per tile"""
    r=np.random.default_rng(seed) if seed is not None else rng
    w=r.standard_normal((n,n)); F=np.fft.fft2(w)
    f=np.fft.fftfreq(n)*n; fx,fy=np.meshgrid(f,f)
    d=np.sqrt((fx/fx_c)**2+(fy/fy_c)**2)
    g=np.exp(-d**2*0.5) if beta==0 else 1/(1+d**(2*beta))
    if hp: g=g*(1-np.exp(-(d/hp)**2))
    g[0,0]=0
    o=np.real(np.fft.ifft2(F*g)); return (o-o.mean())/o.std()
def fbm(base,oct=5,gain=.5,n=N,seed=0,ax=1,ay=1):
    s=0;a=1
    for i in range(oct): s=s+a*spec(base*ax*2**i,base*ay*2**i,0,n,seed+i*17); a*=gain
    return s/s.std()
def nz(a,lo=2,hi=98):
    p,q=np.percentile(a,[lo,hi]); return np.clip((a-p)/(q-p),0,1)
def ramp(t,stops):
    t=np.clip(t,0,1); xs=[s[0] for s in stops]; cs=np.array([s[1] for s in stops],float)
    return np.stack([np.interp(t,xs,cs[:,i]) for i in range(3)],-1)
def save(name,rgb,q=95):
    cv2.imwrite(f'{OUT}/{name}.png',cv2.cvtColor(np.clip(rgb,0,255).astype(np.uint8),cv2.COLOR_RGB2BGR))
yy,xx=np.mgrid[0:N,0:N]/N

def wood(name,seed,stops,rings=9,warp=.55,wear=0.0,wearcol=(150,120,92),pore=.35,fiber=.5):
    # grain runs along V (image y)
    w1=spec(2.2,.8,0,seed=seed); w2=spec(6,1.6,0,seed=seed+1)
    r=xx*rings+warp*w1+.10*w2+.10*spec(14,1.2,0,seed=seed+15)
    ring=.5+.5*np.sin(2*np.pi*r); ring=ring**1.6
    fib=nz(spec(190,2.2,0,seed=seed+2,hp=.25)); fib2=nz(spec(60,1.3,0,seed=seed+3))
    band=nz(spec(5,.7,0,seed=seed+4))
    t=.24*ring+.42*fib2+.26*band+fiber*.42*(fib-.5)
    t=nz(t,1,99)
    c=ramp(t,stops)
    p=spec(260,9,0,seed=seed+5); pm=np.clip((p-1.55)/.8,0,1)*pore
    c*=(1-pm[...,None]*.75)
    # long hairline cracks
    ck=np.abs(spec(26,.9,0,seed=seed+6)); ck=np.clip(1-ck/.018,0,1)*np.clip(spec(3,2,0,seed=seed+7)-.7,0,1)
    c*=(1-.65*np.clip(ck,0,1)[...,None])
    if wear>0:
        m=.75*fbm(4,6,.7,seed=seed+8,ay=.45)+.75*spec(130,3.2,0,seed=seed+9)+.35*spec(14,2,0,seed=seed+10)
        m=np.clip((m-(2.05-wear*2.2))/.8,0,1)
        wc=np.array(wearcol)*(0.72+.5*fib[...,None])
        c=c*(1-m[...,None])+wc*m[...,None]
    dust=nz(fbm(2,5,.55,seed=seed+12)); c*=(.86+.24*dust)[...,None]
    save(name,c); return c
# dark lacquered hall timber
wood('wood_dark',11,[(0,(44,25,16)),(.45,(66,38,23)),(.8,(88,52,31)),(1,(108,68,42))],rings=13,warp=.22)
# the doors: old cinnabar lacquer worn through to grey timber
wood('wood_door',47,[(0,(50,21,14)),(.45,(76,33,22)),(.8,(94,44,29)),(1,(112,58,39))],rings=12,warp=.2,wear=.40,wearcol=(120,94,70),pore=.6)
# paler rosewood for furniture
wood('wood_table',83,[(0,(52,26,15)),(.4,(82,43,24)),(.75,(114,64,36)),(1,(140,84,49))],rings=11,warp=.42,pore=.35)

# square floor bricks
def bricks(name,nx,ny,seed,base,var,gap=.012,offset=0.,bevel=.02):
    u=xx*nx; v=yy*ny; row=np.floor(v).astype(int)%ny
    u=(u+offset*(row%2))%nx; col=np.floor(u).astype(int)%nx
    fu=u-np.floor(u); fv=v-np.floor(v)
    wob=.006*spec(30,30,0,seed=seed+3)
    ex=np.minimum(fu,1-fu)/nx+wob/ nx*2; ey=np.minimum(fv,1-fv)/ny+wob/ny*2
    e=np.minimum(ex,ey)
    r=np.random.default_rng(seed); tone=r.normal(0,1,(ny,nx)); hue=r.normal(0,1,(ny,nx))
    t=tone[row,col]; h=hue[row,col]
    f=fbm(6,6,.6,seed=seed+20); g=fbm(40,3,.6,seed=seed+40)
    c=np.array(base,float)[None,None]*(1+var*t[...,None]*.5+.09*f[...,None]+.05*g[...,None])
    c[...,0]*=1+.022*h; c[...,2]*=1-.028*h
    pits=np.clip((fbm(70,2,.6,seed=seed+60)-1.9)/.6,0,1); c*=(1-.45*pits)[...,None]
    edge=np.clip(1-(e-gap/2)/bevel,0,1)**2; c*=(1-.34*edge)[...,None]
    chip=np.clip((fbm(18,4,.6,seed=seed+80)+edge*1.6-2.2)/.5,0,1); c*=(1-.4*chip)[...,None]
    m=np.clip((gap/2-e)/.0025,0,1)[...,None]
    mort=np.array([58,50,42])*(1+.12*g[...,None]); c=c*(1-m)+mort*m
    st=nz(fbm(1.6,5,.55,seed=seed+100)); c*=(.80+.32*st)[...,None]
    save(name,c)
bricks('floor',4,4,301,(134,112,92),.16,gap=.006,bevel=.012)
bricks('greybrick',4,14,331,(112,108,102),.18,gap=.0065,offset=.5,bevel=.008)

# lime plaster
f=fbm(2,7,.6,seed=501); s=nz(spec(9,1.6,0,seed=520)*.6+fbm(3,4,.5,seed=530)*.6)
c=np.array([206,194,170])[None,None]*(1+.05*f[...,None])
c=c*(1-.30*(s**2.2)[...,None])+np.array([120,98,70])*(.20*(s**2.2))[...,None]
ck=np.abs(fbm(5,5,.62,seed=540)); ck=np.clip(1-ck/.012,0,1)*np.clip(fbm(2,3,.5,seed=560)-.55,0,1); c*=(1-.55*np.clip(ck,0,1))[...,None]
save('plaster',c)

# undyed cloth
wv=.5+.25*np.sin(2*np.pi*xx*256)*1+.25*np.sin(2*np.pi*yy*256)
sl=spec(3,170,0,seed=601)*.5+spec(170,3,0,seed=602)*.5
c=np.array([232,224,206])[None,None]*(1+.035*(wv-.5)[...,None]*2+.022*sl[...,None]+.02*fbm(3,4,.5,seed=610)[...,None])
save('cloth',c)

# xuan paper
fib=np.clip(np.abs(spec(80,30,0,seed=701))-1.8,0,1)+np.clip(np.abs(spec(30,80,0,seed=702))-1.8,0,1)
c=np.array([236,226,202])[None,None]*(1+.02*fbm(4,6,.6,seed=703)[...,None])-fib[...,None]*np.array([18,22,30])
save('paper',c)

# granite
sp=spec(170,170,0,seed=801); c=np.array([128,124,116])[None,None]*(1+.10*sp[...,None]+.08*fbm(3,6,.6,seed=802)[...,None])
c-=np.clip(spec(110,110,0,seed=803)-1.7,0,1)[...,None]*60; save('stone',c)

# roof tile grey
c=np.array([74,74,74])[None,None]*(1+.10*fbm(6,6,.6,seed=901)[...,None]+.05*spec(120,120,0,seed=902)[...,None]); save('tile',c)
def sheet():                                      # contact sheet, only to look at
    names=['wood_dark','wood_door','wood_table','floor','greybrick','plaster','cloth','paper','stone']
    ims=[cv2.resize(cv2.imread(f'{OUT}/{n}.png'),(420,420),interpolation=cv2.INTER_AREA) for n in names]
    cv2.imwrite(f'{OUT}/_sheet.jpg',np.vstack([np.hstack(ims[i:i+3]) for i in (0,3,6)]))
sheet()
