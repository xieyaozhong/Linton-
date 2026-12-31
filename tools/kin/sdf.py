"""A kneeling mourner built from distance fields: body (for the cloth to rest on), loose robe before draping, head and hair.
Units: metres, z up, facing +y (the altar). z=0 is the top of the mat."""
import os,sys; HERE=os.path.dirname(os.path.abspath(__file__)); TOOLS=os.path.dirname(HERE); WORK=os.path.join(TOOLS,'work','kin'); os.makedirs(WORK,exist_ok=True); os.chdir(WORK); sys.path[:0]=[HERE,TOOLS]
import numpy as np, sys
try: from skimage import measure
except ImportError: measure=None

V=lambda *a:np.array(a,np.float32)
def grid(lo,hi,h):
    ax=[np.arange(a,b+h,h,dtype=np.float32) for a,b in zip(lo,hi)]; return np.stack(np.meshgrid(*ax,indexing='ij'),-1),np.array([a[0] for a in ax]),h
def cone(p,a,b,ra,rb):
    """capsule whose radius runs from ra to rb"""
    a,b=V(*a),V(*b); d=b-a; t=np.clip(((p-a)@d)/(d@d),0,1); return np.linalg.norm(p-a-t[...,None]*d,axis=-1)-(ra+(rb-ra)*t)
def ell(p,c,r,R=None):
    q=p-V(*c); q=q@np.asarray(R,np.float32) if R is not None else q; r=V(*r); k0=np.linalg.norm(q/r,axis=-1); k1=np.linalg.norm(q/(r*r),axis=-1); return k0*(k0-1)/np.maximum(k1,1e-6)
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b+(a-b)*h-k*h*(1-h)
def smax(a,b,k): return -smin(-a,-b,k)
def mesh(d,o,h,level=0):
    v,f,_,_=measure.marching_cubes(d,level); return v*h+o,f[:,::-1].astype(np.int32)
def rotx(a): c,s=np.cos(a),np.sin(a); return np.array([[1,0,0],[0,c,-s],[0,s,c]])

# ---- joints
HIP=(.09,-.05,.205); KNEE=(.125,.33,.085); ANK=(.075,-.15,.055); TOE=(.065,-.27,.035)
SH=(.178,-.016,.590); EL=(.272,.050,.350); WR=(.050,.262,.440); HAND=(.012,.298,.486)
HEAD=V(0,.034,.782); TILT=np.radians(-13)            # head bowed a little
def body(p,arms=True):
    d=smin(ell(p,(0,-.055,.215),(.165,.140,.130)),ell(p,(0,-.030,.440),(.150,.108,.205)),.06)
    d=smin(d,cone(p,(-.165,-.016,.585),(.165,-.016,.585),.060,.060),.05); d=smin(d,cone(p,(0,-.014,.60),(0,.016,.70),.062,.050),.04)
    for s in(-1,1):
        m=lambda q:(s*q[0],q[1],q[2]); d=smin(d,cone(p,m(HIP),m(KNEE),.092,.064),.05); d=smin(d,cone(p,m(KNEE),m(ANK),.056,.040),.02); d=smin(d,cone(p,m(ANK),m(TOE),.038,.026),.02)
        if arms: d=smin(d,cone(p,m(SH),m(EL),.052,.042),.03); d=smin(d,cone(p,m(EL),m(WR),.041,.028),.02); d=smin(d,cone(p,m(WR),m(HAND),.028,.022),.015)
    return d
def robe(p):
    """a robe two sizes too large, hanging a little away from the body"""
    x,y,z=p[...,0],p[...,1],p[...,2]
    d=smin(ell(p,(0,-.030,.430),(.185,.142,.235)),ell(p,(0,-.050,.200),(.200,.180,.165)),.05)
    d=smin(d,cone(p,(-.172,-.018,.590),(.172,-.018,.590),.070,.070),.06)
    # skirt: over thighs, shins and feet, spreading on the mat
    d=smin(d,ell(p,(0,.080,.060),(.225,.315,.105)),.07); d=smin(d,ell(p,(0,.000,.0),(.375,.440,.040)),.05)
    for s in(-1,1):
        m=lambda q:(s*q[0],q[1],q[2]); d=smin(d,cone(p,m(SH),m((.280,.044,.352)),.070,.066),.05)
        # wide sleeve: hangs below the forearm like a bag, deepest at the cuff
        for t in np.linspace(0,1,9):
            a=(1-t)*V(.285,.040,.350)+t*V(.080,.262,.440); drop=.16+.13*t; d=smin(d,cone(p,m(tuple(a)),m((a[0]+.022*(1-t),a[1]-.012,a[2]-drop)),.047,.026),.03)
    d=smax(d,z-.655+.35*np.abs(y+.01)*0,.012)
    return smax(d,-(z-.002),.004)
def head(p):
    R=rotx(TILT); c=HEAD; q=(p-c)@np.asarray(R,np.float32)      # local head frame
    x,y,z=q[...,0],q[...,1],q[...,2]
    d=ell(q,(0,-.012,.018),(.0745,.0930,.0880)); d=smin(d,ell(q,(0,.030,-.045),(.055,.058,.062)),.035)      # cranium, jaw
    d=smin(d,cone(p,(0,-.016,.58),(0,.012,.715),.058,.050),.030)
    for s in(-1,1): d=smin(d,ell(q,(s*.0745,.004,-.012),(.0085,.0165,.0290),rotx(.18)),.006)
    return d
if __name__=='__main__':
    out={}
    g,o,h=grid((-.40,-.42,-.02),(.40,.44,.80),.009); out['body']=mesh(body(g),o,h)
    g,o,h=grid((-.50,-.50,-.02),(.50,.52,.74),.0125); out['robe']=mesh(robe(g),o,h)
    g,o,h=grid((-.13,-.13,.56),(.13,.17,.95),.0055); out['skin']=mesh(head(g),o,h)
    for k,(v,f) in out.items(): print(k,len(v),len(f),v.min(0),v.max(0))
    np.savez('sdf.npz',**{f'{k}_{n}':a for k,(v,f) in out.items() for n,a in(('v',v),('f',f))})
