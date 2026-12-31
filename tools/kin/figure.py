"""Head, hair, headband, collar and belt around the draped robe; five looks. Writes parts per look as triangles with a tint index."""
import os,sys; HERE=os.path.dirname(os.path.abspath(__file__)); TOOLS=os.path.dirname(HERE); WORK=os.path.join(TOOLS,'work','kin'); os.makedirs(WORK,exist_ok=True); os.chdir(WORK); sys.path[:0]=[HERE,TOOLS]
import bpy,numpy as np,math,sys,random
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from sdf import HEAD,TILT,rotx
pi=math.pi; R=rotx(TILT); C=np.array((0,-.012,.018)); RAD=np.array((.0745,.0930,.0880))
W=lambda q:np.asarray(HEAD,float)+np.asarray(q,float)@R.T                       # head frame -> figure
TINT=dict(robe=0,trim=1,white=2,skin=3,hair=4,grey=5,rope=6,pin=7,straw=8)
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(min(1,max(0,(x-a)/(b-a))))
Z=np.load('robe.npz'); RV=Z['v'].astype(float); RF=[list(map(int,f)) for f in list(Z['f'])+list(Z['f3'])]; RT=BVHTree.FromPolygons(RV.tolist(),RF); S=np.load('sdf.npz')
def back(x,z,off=.0): h=RT.ray_cast(Vector((x,-1,z)),Vector((0,1,0)),2); return (h[0].y if h[0] else -.12)-off
class Part:
    def __init__(s): s.v=[]; s.f=[]; s.t=[]; s.n=0
    def add(s,V,F,t,flip=False,ref=None):
        # the outside has to face out: from a reference point, or by the sign of the enclosed volume
        V=np.asarray(V,float); s.v.append(V); r=V.mean(0) if ref is None else np.asarray(ref,float); q=0.
        for f in F: P=V[list(f)]; q+=float(np.dot(np.cross(P[1]-P[0],P[2]-P[0])+(np.cross(P[2]-P[0],P[3]-P[0]) if len(f)>3 else 0),P.mean(0)-r))
        for f in F: f=[int(i)+s.n for i in f]; s.f.append(f[::-1] if q<0 else f); s.t.append(TINT[t])
        s.n+=len(V)
    def grid(s,fn,nu,nv,t,flip=False,wrap=False,ref=None):
        V=[fn(i/nu,j/nv) for j in range(nv+1) for i in range(nu+(0 if wrap else 1))]; w=nu if wrap else nu+1
        s.add(V,[(j*w+i,j*w+(i+1)%w,(j+1)*w+(i+1)%w,(j+1)*w+i) for j in range(nv) for i in range(nu)],t,flip,ref)
    def tube(s,P,r,t,seg=6,closed=False,sq=1.,up=(0,0,1),r1=None):
        P=[np.array(p,float) for p in P]; n=len(P); V=[]
        for k in range(n):
            d=(P[(k+1)%n]-P[k-1]) if closed else (P[min(n-1,k+1)]-P[max(0,k-1)]); d/=np.linalg.norm(d); a=np.cross(d,np.array(up,float)); a=a/np.linalg.norm(a) if np.linalg.norm(a)>.05 else np.array((1,0,0.)); b=np.cross(d,a); rr=r(k/(n-1)) if callable(r) else r
            for i in range(seg): q=2*pi*i/seg; V.append(P[k]+a*rr*math.cos(q)+b*rr*sq*math.sin(q))
        F=[(k*seg+i,k*seg+(i+1)%seg,((k+1)%n)*seg+(i+1)%seg,((k+1)%n)*seg+i) for k in range(n if closed else n-1) for i in range(seg)]
        if not closed: F+=[tuple(range(seg))[::-1],tuple((n-1)*seg+i for i in range(seg))]
        s.add(V,F,t,True)
def onhead(d,t=0.):                                                              # point on the cranium in direction d (head frame), t outside it
    d=np.asarray(d,float); d=d/np.linalg.norm(d); return C+d*(1/np.linalg.norm(d/RAD)+t)
def hairline(q):                                                                 # >0 where hair grows
    x,y,z=q; a=abs(x)/.0745
    front=.047-.012*(1-a)-(y-.055)*.9 if y>.03 else 1; 
    line=np.interp(y,[-.105,-.070,-.045,-.022,-.004,.018,.040,.060],[-.050,-.066,-.062,-.040,.012,.022,.012,.040])
    return min(z-line,1 if y<.045 else (z-.040))
def cap(p,pole,look,thick=.012,nu=54,nv=11,seed=1,grow=1.):
    """combed hair: every strand runs from the hairline to the knot"""
    rn=random.Random(seed); ax=np.array(pole,float)-C; ax/=np.linalg.norm(ax); e1=np.cross(ax,(1,0,0)); e1/=np.linalg.norm(e1); e2=np.cross(ax,e1); ks=[(n,rn.uniform(0,6.28),rn.uniform(.5,1)) for n in(9,14,23,31,38)]
    def edge(ph):
        a=.08
        while a<2.9:
            d=ax*math.cos(a)+(e1*math.cos(ph)+e2*math.sin(ph))*math.sin(a)
            if hairline(onhead(d))<0: return a
            a+=.012
        return a
    ed=[edge(2*pi*i/nu) for i in range(nu)]; ed=[(ed[i-1]+2*ed[i]+ed[(i+1)%nu])/4 for i in range(nu)]
    def f(u,v):
        i=int(round(u*nu))%nu; ph=2*pi*i/nu; a=.05+(ed[i]-.05)*v; d=ax*math.cos(a)+(e1*math.cos(ph)+e2*math.sin(ph))*math.sin(a)
        g=sum(k*math.sin(n*ph+o+.8*math.sin(2.1*v+o)) for n,o,k in ks)/len(ks); t=thick*(1-sm(.80,1.0,v)*.92)*grow+.0030*g*(1-v*.35)*sm(1.0,.9,v)
        return W(onhead(d,t))
    p.grid(f,nu,nv,look,wrap=True,ref=W(C))
def bun(p,c,r,look,ax=(0,0,1),tw=2.2,nu=22,nv=9,amp=.055):
    ax=np.array(ax,float); ax/=np.linalg.norm(ax); e1=np.cross(ax,(1,0,0) if abs(ax[0])<.8 else (0,1,0)); e1/=np.linalg.norm(e1); e2=np.cross(ax,e1); r=np.array(r,float)
    def f(u,v):
        th=pi*v; ph=2*pi*u; k=1+amp*math.sin(6*ph+tw*pi*v*2)+amp*.5*math.sin(11*ph-tw*pi*v+1); l=(e1*math.cos(ph)*r[0]+e2*math.sin(ph)*r[1])*math.sin(th)*k+ax*(-math.cos(th))*r[2]; return W(np.array(c)+l)
    p.grid(f,nu,nv,look,wrap=True,ref=W(np.array(c)))
def band(p,z0,zf,t,w=.027,knot=True,L=(.250,.200),tails=True,drop=0.,ph=0.):
    """white hemp strip round the forehead, knotted behind"""
    def c(th,v):
        d=np.array((math.sin(th),-math.cos(th),0.)); q=onhead(d,0); y=(q[1]-C[1])/RAD[1]; z=z0+(zf-z0)*(y*.5+.5)+(v-.5)*w; k=math.sqrt(max(.05,1-((z-C[2])/RAD[2])**2)); s=1/np.linalg.norm(d[:2]/RAD[:2])*k+t+.0012*math.sin(th*5+v*4)+.0012*math.cos((v-.5)*pi); return W((C[0]+d[0]*s,C[1]+d[1]*s,z))
    p.grid(lambda u,v:c(2*pi*u,v),40,2,'white',wrap=True,ref=W(C))
    if not knot: return
    K=np.array(c(0,.5)); kx,ky,kz=K; p.tube([K+(-.013,.002,.001),K+(-.005,-.006,.003),K+(.005,-.007,-.002),K+(.013,.001,-.001)],lambda s:.0085+.0035*math.sin(pi*s),'white',7)
    if not tails: return
    for s,l in((-1,L[0]),(1,L[1])):
        def f(u,v,s=s,l=l):
            z=kz-.004-l*v; x=kx+s*(.006+.030*v**.8+.008*math.sin(v*5+ph+s)); hang=ky-.010-.012*math.sin(min(1,v*2.2)*pi*.5)-drop*math.sin(min(1,v*2.5)*pi)**1; y=min(hang+(.02*v if z>.60 else 0),back(x,z,.0055)) if z<.665 else min(hang,-.052-.02*v)
            ww=.0105*(1+.35*v); fold=math.sin((u-.5)*pi*1.6+v*7+s)*.0038; return (x+(u-.5)*2*ww,y+fold-.002,z+(u-.5)*.012*s*v)
        p.grid(f,3,16,'white',ref=(0,9,.7))
def longhair(p,look,tie,L=.40):
    T=W(tie); n=16
    def path(v):
        z=T[2]-L*v; a=T[1]-.012*math.sin(min(1,v*3)*pi/2); return np.array((T[0]+.010*math.sin(v*4),min(a if z>.63 else 9,back(T[0]+.005,min(z,.64),.012)) if z<.655 else a,z))
    P=[path(k/n) for k in range(n+1)]; Y=[q[1] for q in P]; Y=[(Y[max(0,i-1)]+2*Y[i]+Y[min(n,i+1)])/4 for i in range(n+1)]; P=[np.array((q[0],y,q[2])) for q,y in zip(P,Y)]
    def f(u,v):
        k=v*n; i=min(n-1,int(k)); c=P[i]+(P[i+1]-P[i])*(k-i); a=2*pi*u; w=(.018+.030*sm(0,.35,v))*(1-.62*sm(.62,1.,v)); h=(.013+.004*sm(0,.3,v))*(1-.6*sm(.7,1,v)); g=1+.07*math.sin(9*a+1.5*math.sin(v*3))+.05*math.sin(17*a+v*2); return c+np.array((math.cos(a)*w*g,math.sin(a)*h*g,0))
    p.grid(f,24,n,look,wrap=True); p.tube([T+np.array((math.cos(a)*.0195,math.sin(a)*.0150,-.014+.003*math.sin(a*2))) for a in np.linspace(0,2*pi,17)[:-1]],.0042,'white',6,closed=True)
def trims(p):
    # two collars, the white one just showing above the hemp
    for r0,z1,h,t,n in((.0585,.683,.045,'white',0),(.0655,.668,.040,'trim',1)):
        def f(u,v,r0=r0,z1=z1,h=h):
            a=(u-.5)*2*pi*.80; fr=(1-math.cos(a))/2; rr=r0+.010*(1-v)+.006*fr; return (math.sin(a)*rr*1.03,.000-math.cos(a)*rr+.012*fr,z1-h*(1-v)-.075*fr**1.6)
        p.grid(f,34,3,t,ref=(0,0,.65))
        def lip(u,v,r0=r0,z1=z1):
            a=(u-.5)*2*pi*.80; fr=(1-math.cos(a))/2; rr=r0+.006*fr-.006*v; return (math.sin(a)*rr*1.03,-math.cos(a)*rr+.012*fr,z1-.075*fr**1.6+.0015*math.sin(pi*v))
        p.grid(lip,34,2,t,ref=(0,0,.2))
    # rope belt following the gathered waist
    w=RV[Z['waist']]; a=np.arctan2(w[:,0],-(w[:,1]+.030)); r=np.hypot(w[:,0],w[:,1]+.030); o=np.argsort(a); a,r=a[o],r[o]; n=88; A=np.linspace(-pi,pi,n+1)[:-1]; rr=np.interp(A,np.r_[a-2*pi,a,a+2*pi],np.r_[r,r,r]); rr=np.convolve(np.r_[rr[-3:],rr,rr[:3]],np.ones(7)/7,'valid')+.0065
    for s in(0,pi): p.tube([(math.sin(t)*(q+.0045*math.cos(k*1.25+s)),-.030-math.cos(t)*(q+.0045*math.cos(k*1.25+s)),.368+.0052*math.sin(k*1.25+s)) for k,(t,q) in enumerate(zip(A,rr))],.0058,'rope',5,closed=True)
def tri(p):
    F=[];T=[]
    for f,t in zip(p.f,p.t):
        for k in range(1,len(f)-1): F.append((f[0],f[k],f[k+1])); T.append(t)
    return np.concatenate(p.v),np.array(F,np.int32),np.array(T,np.uint8)
LOOKS=['zan','ji','chang','lao','tong']
def look(n):
    p=Part()
    if n=='zan':                                                                  # topknot
        K=(0,-.030,.118); cap(p,(0,-.035,.106),'hair',seed=3); bun(p,(0,-.036,.128),(.0235,.0235,.0225),'hair',ax=(0,-.25,1),amp=.07); p.tube([W((.0165*math.cos(a),-.032+.0165*math.sin(a),.109-.004*math.sin(a))) for a in np.linspace(0,2*pi,19)[:-1]],.0045,'white',6,closed=True); band(p,.004,.050,.0135,L=(.275,.215),ph=.4)
    if n=='ji':                                                                   # a full coil on the crown, held with a wooden pin
        cap(p,(0,-.066,.082),'hair',seed=5); bun(p,(0,-.074,.106),(.047,.036,.030),'hair',ax=(0,-.55,1),tw=3.2,amp=.075,nu=26,nv=10); p.tube([W((-.082,-.074,.112)),W((0,-.078,.106)),W((.074,-.074,.099))],.0027,'pin',6); bun(p,(-.085,-.074,.1122),(.0062,.0062,.0062),'pin',amp=0,nu=8,nv=5); band(p,.006,.050,.0135,L=(.235,.275),ph=1.7)
    if n=='lao':                                                                  # an elder: grey hair, low bun
        cap(p,(0,-.096,-.026),'grey',seed=8); bun(p,(0,-.112,-.036),(.043,.034,.026),'grey',ax=(0,-1,-.25),tw=3.0,amp=.08,nu=26,nv=10); p.tube([W((-.076,-.112,-.026)),W((0,-.122,-.031)),W((.068,-.112,-.036))],.0027,'pin',6); bun(p,(-.079,-.112,-.0256),(.0062,.0062,.0062),'pin',amp=0,nu=8,nv=5); band(p,.036,.054,.0135,tails=False)
        K=W((0,-.107,.034))
        for q,l in((-1,.23),(1,.19)):                                             # the ends fall on either side of the bun
            def f(u,v,q=q,l=l):
                z=K[2]-.004-l*v; x=K[0]+q*(.010+.050*sm(0,.30,v)+.012*v); y=K[1]-.008-.006*math.sin(v*6); y=min(y+.045*sm(.25,.55,v),back(x,z,.0055)) if z<.655 else y+.045*sm(.25,.55,v)
                return (x+(u-.5)*.021*(1+.3*v),y+math.sin((u-.5)*pi*1.6+v*6+q)*.0036-.002,z+(u-.5)*q*.018*(1-v))
            p.grid(f,3,16,'white',ref=(0,9,.7))
    if n=='chang': cap(p,(0,-.094,-.038),'hair',seed=11); longhair(p,'hair',(0,-.104,-.040)); band(p,.012,.052,.0135,L=(.17,.215),drop=.012,ph=2.4)
    if n=='tong':                                                                 # a child's two buns
        cap(p,(0,-.030,.108),'hair',seed=14,thick=.010)
        for s in(-1,1): bun(p,(s*.050,-.030,.098),(.0265,.0265,.0245),'hair',ax=(s*.45,-.2,1),amp=.06,nu=18,nv=8); p.tube([W((s*.0445+.017*math.cos(a),-.028+.017*math.sin(a),.0825-s*.35*.017*math.cos(a))) for a in np.linspace(0,2*pi,15)[:-1]],.0036,'white',5,closed=True)
        band(p,.000,.046,.0115,L=(.16,.13),ph=.9)
    if n=='tong':                                                                 # children have large heads
        c=np.array((0,.008,.672)); p.v=[c+(v-c)*1.17 for v in p.v]
    return p
if __name__=='__main__':
    out={}; t=Part(); trims(t)
    sk=S['skin_v'].astype(float); sf=S['skin_f']; ok=sk[:,2]>.640; sf=sf[ok[sf].all(1)]
    for n,p in [('trims',t)]+[(n,look(n)) for n in LOOKS]:
        V,F,T=tri(p)
        if n!='trims': v=sk if n!='tong' else np.array((0,.008,.672))+(sk-np.array((0,.008,.672)))*1.17; F=np.concatenate([F,sf+len(V)]); T=np.r_[T,np.full(len(sf),TINT['skin'],np.uint8)]; V=np.concatenate([V,v])
        out.update({f'{n}|v':V.astype(np.float32),f'{n}|f':F,f'{n}|t':T}); print(n,len(V),len(F))
    np.savez('parts.npz',**out)
