"""npz + light maps -> hall.bin.gz + webp for the page"""
import sys,os,json,gzip,math,struct,numpy as np
import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__)); SRC=sys.argv[1] if len(sys.argv)>1 else os.path.join(HERE,'work','baked'); DST=sys.argv[2] if len(sys.argv)>2 else os.path.join(os.path.dirname(HERE),'assets'); os.makedirs(DST,exist_ok=True)
Z=np.load(f'{SRC}/geo_all.npz',allow_pickle=False); O={}
for k in Z.files: n,a=k.split('|'); O.setdefault(n,{})[a]=Z[k]
meta=json.load(open(f'{SRC}/meta.json'))
# ---- light maps: x = sqrt(L/(L+k))
K={'candle':.22,'base':.10,'fire':.14}
def enc(L,k): L=np.maximum(L,0); return np.sqrt(L/(L+k))
for g,tag in (('out','base'),('room','base'),('hero','base'),('room','candle'),('hero','candle'),('room','fire'),('hero','fire')):
    f=f'{SRC}/{g}_{tag}.npy'
    if not os.path.exists(f): continue
    a=np.load(f).astype(np.float32)[::-1]; e=enc(a,K[tag]); im=Image.fromarray((np.clip(e,0,1)*255+.5).astype(np.uint8)); im.save(f'{DST}/lm_{g}_{tag}.webp',quality=86 if tag=='candle' else 82,method=6); print(g,tag,a.shape,os.path.getsize(f'{DST}/lm_{g}_{tag}.webp')//1024,'KB')
# ---- cull unseen triangles of the vertex-lit objects
import itertools
IN=['bars','drapes','props']; 
def world(d): return d['pos']+d['loc']
def culltri(names,block,cams,two):
    V=[];F=[];k=0
    for n in block:
        if n not in O: continue
        d=O[n]; V.append(world(d)); F+= (d['tri']+k).tolist(); k+=len(d['pos'])
    T=BVHTree.FromPolygons(np.concatenate(V).tolist(),F,all_triangles=True); C=[Vector(c) for c in cams]
    for n in names:
        d=O[n]; P=world(d)[d['tri']]; mats=d['mats'][d['mat']]; keep=np.ones(len(P),bool); nn=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]); ln=np.linalg.norm(nn,axis=1); ok=ln>1e-14; nn[ok]/=ln[ok][:,None]
        for i in range(len(P)):
            if not ok[i]: keep[i]=False; continue
            ds=mats[i] in two; Nv=Vector(nn[i]); c=P[i].mean(0); vis=False
            for cam in C:
                sd=(cam-Vector(c)).dot(Nv)
                if sd<=0 and not ds: continue
                for p in (c,c+(P[i][0]-c)*.8,c+(P[i][1]-c)*.8,c+(P[i][2]-c)*.8):
                    o=Vector(p)+Nv*(.0012 if sd>0 else -.0012); q=cam-o; L=q.length
                    if T.ray_cast(o,q/L,L-.01)[0] is None: vis=True; break
                if vis: break
            keep[i]=vis
        print('cull',n,len(P),'->',int(keep.sum())); d['tri']=d['tri'][keep]; d['mat']=d['mat'][keep]
ci=list(itertools.product((-.95,-.3,.3,.95),(-.4,.8,1.8,2.7),(.95,1.45,1.95)))+[(0,3.1,1.3),(.5,2.2,1.2),(-.4,3.2,1.5),(.4,3.2,1.5)]
two=('cloth','petal','leaf','altarcloth')
culltri(IN,['room','roof','hero']+IN+['flowers'],ci,two)
# ---- weld: smooth normals across parts that were built ring by ring, and even out light samples at shared points
def weld(d,ang=41):
    T=d['tri']; P=d['pos'][T]; fn=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]); ar=np.linalg.norm(fn,axis=1); n=fn/np.maximum(ar,1e-20)[:,None]
    # angle weights keep long thin quads from pulling the normal
    w=np.zeros((len(T),3))
    for k in range(3):
        a=P[:,(k+1)%3]-P[:,k]; b=P[:,(k+2)%3]-P[:,k]; w[:,k]=np.arccos(np.clip((a*b).sum(1)/np.maximum(np.linalg.norm(a,axis=1)*np.linalg.norm(b,axis=1),1e-20),-1,1))
    key=np.rint(d['pos'][T.ravel()]*20000).astype(np.int64); _,inv=np.unique(key,axis=0,return_inverse=True); inv=inv.ravel(); order=np.argsort(inv,kind='stable'); st=np.flatnonzero(np.r_[True,np.diff(inv[order])>0,True]); c=math.cos(math.radians(ang))
    tri=np.repeat(np.arange(len(T)),3); W=w.ravel(); out=np.zeros((len(T)*3,3),np.float32); cols=[k for k in('v_base','v_candle','v_fire') if k in d]; L={k:d[k][T.ravel()].astype(np.float32) for k in cols}; Lo={k:v.copy() for k,v in L.items()}
    for i in range(len(st)-1):
        g=order[st[i]:st[i+1]]; N=n[tri[g]]; M=(N@N.T)>c; WW=M*W[g][None]; s=WW@N; l=np.linalg.norm(s,axis=1,keepdims=True); out[g]=np.where(l>1e-9,s/np.maximum(l,1e-9),N)
        for k in cols: Lo[k][g]=(M@L[k][g])/M.sum(1,keepdims=True)
    # un-index: every corner gets its own row, the exporter merges equal ones again
    f=T.ravel(); r={'tri':np.arange(len(T)*3).reshape(-1,3),'mat':d['mat'],'mats':d['mats'],'loc':d['loc'],'pos':d['pos'][f],'nor':out}
    for k in('tile','lm'):
        if k in d: r[k]=d[k][f]
    r.update(Lo); return r
for n in list(O):
    if n!='glow' and len(O[n]['tri']): O[n]=weld(O[n])
# the raking moon only grazes the altar cloth through one window slit; on that coarse mesh it reads as a stain
def calm(d,mat,tag,top=1.6):
    L=d['tri'][d['mat']==list(d['mats']).index(mat)].ravel(); q=d[tag][L]; lum=q.mean(1); m=np.median(lum); d[tag][L]=np.where((lum>top*m)[:,None],np.median(q,0)*top*.95,q)
calm(O['drapes'],'altarcloth','v_base')
# ---- groups by shading class
CLS={}
out=[];blob=bytearray()
def put(a):
    while len(blob)%4: blob.append(0)
    o=len(blob); blob.extend(a.tobytes()); return o
S=5000.0
for n,d in O.items():
    if n in('glow',) or not len(d['tri']): continue
    lm='lm' in d and n not in IN+['flowers']; mats=d['mats']
    for mi in np.unique(d['mat']):
        m=str(mats[mi]); t=d['tri'][d['mat']==mi]; L=t.ravel(); pos=np.rint(d['pos'][L]*S).astype(np.int16); nor=np.rint(np.clip(d['nor'][L],-1,1)*127).astype(np.int8)
        uv=d['tile'][L]
        cols=[pos,nor]; mt={'o':n,'m':m}
        # keep tile coordinates small so they quantise well
        tr=uv.reshape(-1,3,2)
        lo=uv.min(0); rng=np.maximum(uv.max(0)-lo,1e-5); quv=np.rint((uv-lo)/rng*65535).astype(np.uint16); mt['uv']=[*map(float,lo),*map(float,rng)]
        cols.append(quv.view(np.int16))
        if lm and 'lm' in d: q=np.rint(np.clip(d['lm'][L],0,1)*65535).astype(np.uint16); cols.append(q.view(np.int16)); mt['lm']={'hero':'hero','room':'room','roof':'room'}.get(n,'out')
        vl=[]
        for k in('v_base','v_candle','v_fire'):
            if k in d and not lm: vl.append((enc(d[k][L],K[k[2:]])*255+.5).clip(0,255).astype(np.uint8))
        key=np.concatenate([c.reshape(len(L),-1).astype(np.int32) for c in cols]+[v.astype(np.int32)//3 for v in vl],1)
        _,first,inv=np.unique(key,axis=0,return_index=True,return_inverse=True); inv=inv.ravel()
        # order vertices by first use
        order=np.argsort(first); rank=np.empty_like(order); rank[order]=np.arange(len(order)); idx=rank[inv]; f=first[order]
        mt['n']=len(f); mt['i']=len(idx)
        p=pos[f]; mt['pos']=put(np.concatenate([p,np.zeros((len(p),1),np.int16)],1)); mt['nor']=put(np.concatenate([nor[f],np.zeros((len(f),1),np.int8)],1)); mt['uvo']=put(quv[f])
        if 'lm' in mt: mt['lmo']=put(q[f])
        if vl: mt['vl']=[put(np.concatenate([v[f],np.zeros((len(f),1),np.uint8)],1)) for v in vl]
        big=len(f)>65535; mt['i32']=int(big); mt['ix']=put(idx.astype(np.uint32 if big else np.uint16)); out.append(mt)
hd=json.dumps({'S':S,'K':K,'parts':out,'meta':meta},separators=(',',':')).encode()
while len(hd)%4: hd+=b' '
raw=struct.pack('<I',len(hd))+hd+bytes(blob); gz=gzip.compress(raw,9); open(f'{DST}/hall.bin','wb').write(gz)
print('parts',len(out),'verts',sum(p['n'] for p in out),'tris',sum(p['i'] for p in out)//3,'raw %.2f MB gz %.2f MB'%(len(raw)/1e6,len(gz)/1e6))
