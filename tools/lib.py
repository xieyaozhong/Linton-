"""A small modelling kit on top of Blender's Python module."""
import bpy, math, os, random, numpy as np
from mathutils import Vector, Matrix, Euler
TEX=os.path.join(os.path.dirname(os.path.abspath(__file__)),'work','tex')+'/'
# name: (texture|None, tint, roughness, metres per tile)
MATS={
 'wood_dark':('wood_dark',(1,1,1),.55,1.0),'wood_door':('wood_door',(1,1,1),.6,1.0),'wood_table':('wood_table',(1,1,1),.4,.8),
 'floor':('floor',(1,1,1),.6,1.44),'greybrick':('greybrick',(1,1,1),.9,1.12),'plaster':('plaster',(1,1,1),.95,2.0),
 'cloth':('cloth',(1,1,1),.9,.42),'paper':('paper',(1,1,1),.95,.6),'stone':('stone',(1,1,1),.85,1.2),'tile':('tile',(1,1,1),.9,1.0),
 'carve_skirt':('carve_skirt',(1,1,1),.6,0),'carve_band':('carve_band',(1,1,1),.6,0),'carve_band_dark':('carve_band_dark',(1,1,1),.5,0),
 'carve_meander':('carve_meander',(1,1,1),.45,0),'altarcloth':('altarcloth',(1,1,1),.9,0),
 'bronze':(None,(.23,.15,.07),.35,0),'iron':(None,(.055,.05,.048),.6,0),'gold':(None,(.62,.42,.16),.35,0),
 'porcelain':(None,(.78,.78,.74),.15,0),'cobalt':(None,(.10,.17,.36),.18,0),'wax':(None,(.86,.80,.66),.5,0),
 'petal':(None,(.86,.85,.78),.8,0),'petalin':(None,(.80,.74,.42),.8,0),'leaf':(None,(.09,.15,.06),.7,0),'stem':(None,(.13,.20,.08),.7,0),
 'orange':(None,(.72,.27,.04),.5,0),'apple':(None,(.42,.05,.035),.3,0),'ash':(None,(.36,.33,.30),1,0),'straw':(None,(.45,.33,.17),.9,0),
 'indigo':(None,(.05,.075,.13),.85,0),'incense':(None,(.40,.07,.05),.9,0),'cord':(None,(.16,.05,.04),.9,0),
 'ember':(None,(.10,.05,.03),1,0),'joss':(None,(.60,.48,.26),.9,0),'bamboo':(None,(.10,.16,.07),.6,0),
 'winpaper':('paper',(1,.96,.86),.95,.6),'lantern':('paper',(1,1,1),.95,0),
 'txt_plaque_out':(None,(.035,.028,.025),.35,0),'txt_plaque_in':(None,(.035,.028,.025),.35,0),
 'txt_couplet_r':('paper',(1,1,1),.95,0),'txt_couplet_l':('paper',(1,1,1),.95,0),'txt_portrait':('paper',(1,1,1),.6,0),
 'txt_tablet':(None,(.10,.03,.02),.35,0),'txt_notice':('paper',(1,1,1),.95,0),'scroll':('paper',(.92,.88,.80),.95,.6),
}
rnd=random.Random(7)
def V3(*a): return np.array(a,float)
class M:
    """accumulates faces for one exported object"""
    all={}
    def __init__(s,name): s.name=name; s.v=[]; s.f=[]; s.uv=[]; s.m=[]; s.s=[]; s.n=0; M.all[name]=s
    def add(s,V,F,mat,uv=None,grain=None,smooth=False,off=None,scale=None):
        V=np.asarray(V,float); T=scale or MATS[mat][3] or 1.0
        if uv is None:
            if grain is None:
                e=V.max(0)-V.min(0); g=np.zeros(3); g[int(np.argmax(e))]=1
            else: g=np.asarray(grain,float); g/=np.linalg.norm(g)
            if off is None: off=(rnd.random(),rnd.random())
        for f in F:
            P=V[list(f)]
            if uv is None:
                n=np.cross(P[1]-P[0],P[2]-P[0]); ln=np.linalg.norm(n)
                if ln<1e-12 and len(f)>3: n=np.cross(P[2]-P[0],P[3]-P[0]); ln=np.linalg.norm(n)
                n=n/ln if ln>0 else V3(0,0,1)
                v=g-n*np.dot(g,n)
                if np.linalg.norm(v)<.35:
                    a=V3(1,0,0) if abs(n[0])<.8 else V3(0,1,0); v=a-n*np.dot(a,n)
                v/=np.linalg.norm(v); u=np.cross(v,n)
                s.uv.extend([(float(np.dot(p,u))/T+off[0],float(np.dot(p,v))/T+off[1]) for p in P])
            else: s.uv.extend([uv[i] for i in f])
            s.f.append([i+s.n for i in f]); s.m.append(mat); s.s.append(smooth)
        s.v.append(V); s.n+=len(V)
    # ---- shapes
    def box(s,c,sz,mat,ch=0.,rot=None,grain=None,seg=0,off=None,taper=None):
        h=np.array(sz,float)/2; c=np.array(c,float)
        if seg:
            ax=int(np.argmax(h)); o=[i for i in range(3) if i!=ax]; V=[]
            for k in range(seg+1):
                for a,b in ((-1,-1),(1,-1),(1,1),(-1,1)):
                    p=np.zeros(3); p[ax]=-h[ax]+2*h[ax]*k/seg; p[o[0]]=a*h[o[0]]; p[o[1]]=b*h[o[1]]; V.append(p)
            F=[]
            for k in range(seg):
                for j in range(4): F.append((k*4+j,k*4+(j+1)%4,(k+1)*4+(j+1)%4,(k+1)*4+j))
            F+=[(3,2,1,0),(seg*4,seg*4+1,seg*4+2,seg*4+3)]
        elif ch>0:
            V=[];idx={}
            for sx in(-1,1):
                for sy in(-1,1):
                    for sz_ in(-1,1):
                        sg=np.array([sx,sy,sz_])
                        for a in range(3):
                            p=sg*(h-ch); p[a]=sg[a]*h[a]; idx[(sx,sy,sz_,a)]=len(V); V.append(p)
            F=[]
            for a in range(3):
                o=[i for i in range(3) if i!=a]
                for sa in(-1,1):
                    q=[]
                    for b,d in((-1,-1),(1,-1),(1,1),(-1,1)):
                        k=[0,0,0]; k[a]=sa;k[o[0]]=b;k[o[1]]=d; q.append(idx[(*k,a)])
                    F.append(q)
            for a in range(3):
                o=[i for i in range(3) if i!=a]
                for b in(-1,1):
                    for d in(-1,1):
                        q=[]
                        for sa,ax in((-1,o[0]),(1,o[0]),(1,o[1]),(-1,o[1])):
                            k=[0,0,0];k[a]=sa;k[o[0]]=b;k[o[1]]=d;q.append(idx[(*k,ax)])
                        F.append(q)
            for sx in(-1,1):
                for sy in(-1,1):
                    for sz_ in(-1,1): F.append([idx[(sx,sy,sz_,a)] for a in range(3)])
        else:
            V=[(x*h[0],y*h[1],z*h[2]) for x in(-1,1) for y in(-1,1) for z in(-1,1)]
            F=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]
        V=np.array(V,float)
        if taper: 
            t=(V[:,2]/h[2]+1)/2; k=(taper+(1-taper)*t)[:,None]; V[:,:2]*=k
        F2=[]
        for f in F:
            P=V[list(f)]; n=np.cross(P[1]-P[0],P[2]-P[0]); F2.append(f if np.dot(n,P.mean(0))>=0 else f[::-1])
        g=None
        if grain is None: g=np.zeros(3); g[int(np.argmax(h))]=1
        else: g=np.array(grain,float)
        if rot is not None:
            R=np.array(Euler(rot).to_matrix()); V=V@R.T; g=R@g
        s.add(V+c,F2,mat,grain=g,off=off)
    def quad(s,c,w,h,mat,rot=(0,0,0),nu=1,nv=1,uv01=True,flipu=False):
        """upright quad facing -Y (towards someone walking in), image upright"""
        R=np.array(Euler(rot).to_matrix()); V=[];U=[]
        for j in range(nv+1):
            for i in range(nu+1):
                u,v=i/nu,j/nv; V.append(R@V3((u-.5)*w,0,(v-.5)*h)+np.array(c)); U.append((1-u if flipu else u,v))
        F=[(j*(nu+1)+i,j*(nu+1)+i+1,(j+1)*(nu+1)+i+1,(j+1)*(nu+1)+i) for j in range(nv) for i in range(nu)]
        s.add(V,F,mat,uv=U if uv01 else None)
    def plane(s,p0,du,dv,nu,nv,mat,grain=None,off=(0,0)):
        p0,du,dv=map(lambda a:np.array(a,float),(p0,du,dv)); V=[p0+du*i/nu+dv*j/nv for j in range(nv+1) for i in range(nu+1)]
        F=[(j*(nu+1)+i,j*(nu+1)+i+1,(j+1)*(nu+1)+i+1,(j+1)*(nu+1)+i) for j in range(nv) for i in range(nu)]
        s.add(V,F,mat,grain=grain,off=off)
    def prism(s,poly,depth,mat,mt,grain=None):
        """2-D outline (counter-clockwise, x right / z up) extruded along y"""
        if sum(poly[i][0]*poly[(i+1)%len(poly)][1]-poly[(i+1)%len(poly)][0]*poly[i][1] for i in range(len(poly)))<0: poly=poly[::-1]
        n=len(poly); V=[(x,-depth/2,z) for x,z in poly]+[(x,depth/2,z) for x,z in poly]
        F=[list(range(n)),list(range(2*n-1,n-1,-1))]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)]
        V=np.array(V)@np.array(mt.to_3x3()).T+np.array(mt.translation); s.add(V,F,mat,grain=grain)
    def lathe(s,prof,mat,c=(0,0,0),seg=24,mt=None,mats=None,smooth=True,squash=(1,1)):
        vol=sum((a[0]**2+a[0]*b[0]+b[0]**2)*(b[1]-a[1]) for a,b in zip(prof,prof[1:]))*(1 if mt is None else float(np.linalg.det(np.array(mt.to_3x3()))))
        if vol<0: prof=list(prof)[::-1]; mats=list(mats)[::-1] if mats else mats          # keep the outside facing out
        V=[];U=[];L=0;n=len(prof)
        for k,(r,z) in enumerate(prof):
            if k: L+=math.hypot(r-prof[k-1][0],z-prof[k-1][1])
            for i in range(seg+1):
                a=2*math.pi*i/seg; V.append((r*math.cos(a)*squash[0],r*math.sin(a)*squash[1],z)); U.append((i/seg*max(1,round(2*math.pi*max(p[0] for p in prof)/.25))*.25,L))
        V=np.array(V,float)
        if mt is not None: V=V@np.array(mt.to_3x3()).T+np.array(mt.translation)
        V=V+np.array(c,float)
        for k in range(n-1):
            F=[]
            for i in range(seg):
                a,b=k*(seg+1)+i,k*(seg+1)+i+1; c2,d=b+seg+1,a+seg+1
                if prof[k][0]<1e-6: F.append((a,c2,d))
                elif prof[k+1][0]<1e-6: F.append((a,b,d))
                else: F.append((a,b,c2,d))
            mm=mats[k] if mats else mat
            s._ring(V,F,U,mm,smooth)
    def _ring(s,V,F,U,mat,smooth):
        used=sorted({i for f in F for i in f}); mp={a:b for b,a in enumerate(used)}
        T=MATS[mat][3] or 1.0
        s.add(V[used],[[mp[i] for i in f] for f in F],mat,uv=[(U[i][0]/T,U[i][1]/T) for i in used],smooth=smooth)
    def tube(s,P,r,mat,seg=6,closed=False,r1=None,smooth=True):
        P=[np.array(p,float) for p in P]; n=len(P); V=[];U=[];L=0; up=V3(0,0,1)
        for k in range(n):
            t=(P[(k+1)%n]-P[k-1]) if closed else (P[min(n-1,k+1)]-P[max(0,k-1)]); t/=np.linalg.norm(t)
            a=np.cross(t,up); 
            if np.linalg.norm(a)<.05: a=np.cross(t,V3(1,0,0))
            a/=np.linalg.norm(a); b=np.cross(t,a); rr=r if r1 is None else r+(r1-r)*k/(n-1)
            if k: L+=np.linalg.norm(P[k]-P[k-1])
            for i in range(seg): 
                q=2*math.pi*i/seg; V.append(P[k]+a*rr*math.cos(q)+b*rr*math.sin(q)); U.append((i/seg*.1,L))
        F=[(k*seg+i,k*seg+(i+1)%seg,((k+1)%n)*seg+(i+1)%seg,((k+1)%n)*seg+i) for k in range(n if closed else n-1) for i in range(seg)]
        if not closed: F+=[tuple(range(seg))[::-1],tuple((n-1)*seg+i for i in range(seg))]
        s.add(V,F,mat,uv=U,smooth=smooth)
    def grid(s,fn,nu,nv,mat,uvs=(1,1),smooth=True,flip=False,uv01=False):
        V=[fn(i/nu,j/nv) for j in range(nv+1) for i in range(nu+1)]; T=1 if uv01 else (MATS[mat][3] or 1)
        U=[(i/nu*uvs[0]/T,j/nv*uvs[1]/T) for j in range(nv+1) for i in range(nu+1)]
        F=[(j*(nu+1)+i,j*(nu+1)+i+1,(j+1)*(nu+1)+i+1,(j+1)*(nu+1)+i) for j in range(nv) for i in range(nu)]
        if flip: F=[f[::-1] for f in F]
        s.add(V,F,mat,uv=U,smooth=smooth)
    def ball(s,c,r,mat,seg=16,rings=10,sq=1.0):
        s.lathe([(r*math.sin(math.pi*k/rings),-r*sq*math.cos(math.pi*k/rings)) for k in range(rings+1)],mat,c,seg)
_m={}
def material(name):
    if name in _m: return _m[name]
    tex,tint,ro,T=MATS[name]; m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; b.inputs['Roughness'].default_value=ro
    b.inputs['Base Color'].default_value=(*tint,1)
    if tex:
        t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(TEX+tex+'.png',check_existing=True); uv=nt.nodes.new('ShaderNodeUVMap'); uv.uv_map='tile'
        nt.links.new(uv.outputs[0],t.inputs[0])
        if tint!=(1,1,1):
            mx=nt.nodes.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; mx.inputs[0].default_value=1; mx.inputs[7].default_value=(*tint,1); nt.links.new(t.outputs[0],mx.inputs[6]); nt.links.new(mx.outputs[2],b.inputs['Base Color'])
        else: nt.links.new(t.outputs[0],b.inputs['Base Color'])
    if name in('bronze','gold','iron'): b.inputs['Metallic'].default_value=.9
    m.use_backface_culling=False; _m[name]=m; return m
def build():
    out={}
    for name,s in M.all.items():
        if not s.f: continue
        me=bpy.data.meshes.new(name); V=np.concatenate(s.v); me.from_pydata(V.tolist(),[],s.f)
        uv=me.uv_layers.new(name='tile'); uv.data.foreach_set('uv',np.array(s.uv,np.float32).ravel())
        mats=sorted(set(s.m)); ix={m:i for i,m in enumerate(mats)}
        for m in mats: me.materials.append(material(m))
        me.polygons.foreach_set('material_index',[ix[m] for m in s.m]); me.polygons.foreach_set('use_smooth',s.s)
        me.update(); me.validate()
        o=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(o); out[name]=o
    return out

def cull(names,blockers,cams,offs={},two=('cloth','petal','leaf','winpaper')):
    """moves faces no camera position can see into an object that only blocks light"""
    from mathutils.bvhtree import BVHTree
    import time; t=time.time(); V=[];F=[];k=0
    for n in blockers:
        s=M.all[n]
        if not s.f: continue
        v=np.concatenate(s.v)+np.array(offs.get(n,(0,0,0))); V.append(v); F+=[[i+k for i in f] for f in s.f]; k+=len(v)
    T=BVHTree.FromPolygons([Vector(p) for p in np.concatenate(V)],F,all_triangles=False,epsilon=0); C=[Vector(c) for c in cams]
    oc=M('occl_'+names[0]); 
    for n in names:
        s=M.all[n]; v=np.concatenate(s.v); off=np.array(offs.get(n,(0,0,0))); keep=[];q=0;drop=0; uv=[];f2=[];m2=[];s2=[];of=[]
        for fi,f in enumerate(s.f):
            P=v[f]+off; c=P.mean(0); nn=np.zeros(3)
            for i in range(1,len(P)-1): nn+=np.cross(P[i]-P[0],P[i+1]-P[0])
            ln=np.linalg.norm(nn); vis=False
            if ln>1e-12:
                nn/=ln; ds=s.m[fi] in two; pts=[c]+[c+(p-c)*.88 for p in P]+[c+(p-c)*.45 for p in P]; Nv=Vector(nn)
                for cam in C:
                    sd=(cam-Vector(c)).dot(Nv)
                    if sd<=0 and not ds: continue
                    e=.0015*(1 if sd>0 else -1)
                    for p in pts:
                        o=Vector(p)+Nv*e; d=cam-o; L=d.length; h=T.ray_cast(o,d/L,L-.01)
                        if h[0] is None: vis=True; break
                    if vis: break
            uvs=s.uv[q:q+len(f)]; q+=len(f)
            if vis: f2.append(f); uv+=uvs; m2.append(s.m[fi]); s2.append(s.s[fi])
            else: of.append((f,s.m[fi])); drop+=1
        if of:
            b=oc.n; oc.v.append(v+off); oc.n+=len(v)
            for f,m in of: oc.f.append([i+b for i in f]); oc.m.append(m); oc.s.append(False); oc.uv+=[(0,0)]*len(f)
        print('cull',n,len(s.f),'->',len(f2),'%.0fs'%(time.time()-t),flush=True); s.f,s.uv,s.m,s.s=f2,uv,m2,s2
