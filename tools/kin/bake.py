"""Seats the mourners in the hall and bakes the three light groups on them, vertex by vertex."""
import os,sys; HERE=os.path.dirname(os.path.abspath(__file__)); TOOLS=os.path.dirname(HERE); WORK=os.path.join(TOOLS,'work','kin'); os.makedirs(WORK,exist_ok=True); os.chdir(WORK); sys.path[:0]=[HERE,TOOLS]
import bpy,math,time,itertools,numpy as np
SPP=int(os.environ.get('SPP','512')); OUT='kin.npz'; pi=math.pi
bpy.ops.wm.read_factory_settings(use_empty=True)
import lib,hall
from mathutils import Vector
from mathutils.bvhtree import BVHTree
ob=lib.build(); sc=bpy.context.scene
LOOKS=['zan','ji','chang','lao','tong']; KIDS=.76
SLOTS=[(.47,2.30,10),(-.64,3.00,-13),(-.33,2.26,-7),(1.10,2.32,20),(-1.05,2.34,-18),(.30,1.58,5),(-.62,1.60,-9),(.98,1.60,13)]; MAT=.106
# ---- meshes
P=np.load('parts.npz'); Z=np.load('robe.npz')
def new(n,v,f): m=bpy.data.meshes.new(n); m.from_pydata(np.asarray(v,float).tolist(),[],[list(map(int,a)) for a in f]); m.update(); o=bpy.data.objects.new(n,m); sc.collection.objects.link(o); return o
def arr(o): m=o.data; v=np.empty(len(m.vertices)*3,np.float32); m.vertices.foreach_get('co',v); m.calc_loop_triangles(); f=np.empty(len(m.loop_triangles)*3,np.int32); m.loop_triangles.foreach_get('vertices',f); return v.reshape(-1,3),f.reshape(-1,3)
def dec(v,f,n):
    o=new('t',v,f); bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o; bpy.ops.object.modifier_add(type='TRIANGULATE'); bpy.ops.object.modifier_apply(modifier=o.modifiers[-1].name); t=len(o.data.polygons)
    if n<t: d=o.modifiers.new('d','DECIMATE'); d.ratio=n/t; bpy.ops.object.modifier_apply(modifier='d')
    r=arr(o); bpy.data.objects.remove(o); return r
def normals(v,f):
    a=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); n=np.zeros_like(v,float); [np.add.at(n,f[:,k],a) for k in range(3)]; return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
# robe: fewer triangles, but shaded with the normals of the full cloth
RV=Z['v'].astype(float); RF=np.concatenate([Z['f'][:,[0,1,2]],Z['f'][:,[0,2,3]],Z['f3'].reshape(-1,3)]).astype(np.int32); v,f=dec(RV,RF,3800); hi=normals(RV,RF); T=BVHTree.FromPolygons(RV.tolist(),RF.tolist(),all_triangles=True)
def pick(q): c,_,i,_=T.find_nearest(Vector(q)); t=RF[i]; w=1/(np.linalg.norm(RV[t]-np.array(c),axis=1)+1e-6); m=(hi[t]*w[:,None]).sum(0); return m/np.linalg.norm(m)
rn=np.array([pick(q) for q in v]); lo=normals(v,f); rn=np.where(((rn*lo).sum(1)<.2)[:,None],lo,rn)
base=[(v,f,np.zeros(len(f),np.uint8),rn),(P['trims|v'].astype(float),P['trims|f'],P['trims|t'],None)]
prof=[(0,-.106),(.24,-.106),(.285,-.086),(.30,-.051),(.285,-.014),(.25,-.001),(.12,-.004)]; n=30; mv=[(r*math.cos(2*pi*i/n),r*math.sin(2*pi*i/n),z) for r,z in prof for i in range(n)]; mf=[(k*n+i,k*n+(i+1)%n,(k+1)*n+(i+1)%n,(k+1)*n+i) for k in range(1,len(prof)-1) for i in range(n)]; mf=np.array([t for q in mf for t in(q[:3],(q[0],q[2],q[3]))]); mv=np.array(mv,float); nq=np.cross(mv[mf[:,1]]-mv[mf[:,0]],mv[mf[:,2]]-mv[mf[:,0]]); mf=mf[:,::-1] if (nq*(mv[mf].mean(1)-(0,0,-.05))).sum()<0 else mf; base.append((mv,mf,np.full(len(mf),8,np.uint8),None))
def join(parts):
    V=[];F=[];Tt=[];N=[];k=0
    for v,f,t,nn in parts: V.append(v); F.append(f+k); Tt.append(t); N.append(normals(v,f) if nn is None else nn); k+=len(v)
    return np.concatenate(V),np.concatenate(F),np.concatenate(Tt),np.concatenate(N)
tops={}
for l in LOOKS:
    v,f,t=P[l+'|v'].astype(float),P[l+'|f'],P[l+'|t']; s=t==3; u,i=np.unique(f[s],return_inverse=True); sv,sf=dec(v[u],i.reshape(-1,3),520); nq=np.cross(sv[sf[:,1]]-sv[sf[:,0]],sv[sf[:,2]]-sv[sf[:,0]]); sf=sf[:,::-1] if (nq*(sv[sf].mean(1)-(0,.02,.76))).sum()<0 else sf; u2,i2=np.unique(f[~s],return_inverse=True); tops[l]=join([(v[u2],i2.reshape(-1,3),t[~s],None),(sv.astype(float),sf,np.full(len(sf),3,np.uint8),None)])
base=join(base)
# ---- drop what nobody behind or beside them can see (also while they bow)
def cull(v,f,occ,bow=True):
    T=BVHTree.FromPolygons(occ[0].tolist(),occ[1].tolist(),all_triangles=True); cams=[Vector((d*math.sin(a)*math.cos(e),-d*math.cos(a)*math.cos(e),.45+d*math.sin(e))) for d in(1.6,3.2) for a in np.radians((-105,-75,-45,-20,0,20,45,75,105)) for e in np.radians((4,20,42,72))]
    fn=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); L=np.linalg.norm(fn,axis=1); ok=L>1e-12; fn[ok]/=L[ok][:,None]; keep=np.zeros(len(f),bool)
    for i in np.flatnonzero(ok):
        c=v[f[i]].mean(0); Nn=Vector(fn[i])
        for q in cams:
            if (q-Vector(c)).dot(Nn)<=0: continue
            for p in(c,*(c+(v[f[i]]-c)*.7)):
                o=Vector(p)+Nn*.0012; d=q-o; l=d.length
                if T.ray_cast(o,d/l,l)[0] is None: keep[i]=True; break
            if keep[i]: break
    return keep
def slim(m,k): v,f,t,n=m; f=f[k]; t=t[k]; u,i=np.unique(f,return_inverse=True); return v[u],i.reshape(-1,3),t,n[u]
b0=base; occ=(np.concatenate([base[0],tops['zan'][0]]),np.concatenate([base[1],tops['zan'][1]+len(base[0])])); base=slim(base,cull(base[0],base[1],(base[0],base[1])))
for l in LOOKS: m=tops[l]; o=(np.concatenate([b0[0],m[0]]),np.concatenate([b0[1],m[1]+len(b0[0])])); k=cull(m[0],m[1],o); tops[l]=slim(m,k)
# a vertex belongs to one tint
def split(m):
    v,f,t,n=m; key={}; V=[];N=[];Tt=[];F=[]
    for q,c in zip(f,t):
        r=[]
        for i in q:
            if (i,c) not in key: key[(i,c)]=len(V); V.append(v[i]); N.append(n[i]); Tt.append(c)
            r.append(key[(i,c)])
        F.append(r)
    return np.array(V),np.array(F,np.int32),np.array(Tt,np.uint8),np.array(N)
base=split(base); tops={l:split(m) for l,m in tops.items()}; print('base',len(base[0]),len(base[1]),{l:(len(m[0]),len(m[1])) for l,m in tops.items()},flush=True)
# ---- light
for m in lib._m.values(): b=m.node_tree.nodes['Principled BSDF']; b.inputs['Metallic'].default_value=0; b.inputs['Roughness'].default_value=1; b.inputs['Specular IOR Level'].default_value=0
sc.render.engine='CYCLES'; c=sc.cycles; c.device='CPU'; c.max_bounces=4; c.diffuse_bounces=4; c.sample_clamp_indirect=2.5; c.use_adaptive_sampling=False; c.use_denoising=False; c.caustics_reflective=False; c.caustics_refractive=False; c.samples=SPP
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; bg.inputs[0].default_value=(.10,.17,.34,1)
def light(kind,loc,e,col,r=.012):
    l=bpy.data.lights.new('l',kind); l.energy=e; l.color=col
    if kind=='POINT': l.shadow_soft_size=r
    o=bpy.data.objects.new('l',l); sc.collection.objects.link(o); o.location=loc; o.hide_render=True; return o
WARM=(1,.56,.23); L_c=[light('POINT',(x,y,z+.018),5.0*s,WARM) for x,y,z,s in hall.FLAMES]; L_l=[light('POINT',p,8.5 if p[1]<0 else 2.6,(1,.70,.40),.11) for p in hall.LAMPS]
moon=light('SUN',(0,-3,6),2.2,(.50,.68,1)); moon.data.angle=.012; moon.rotation_euler=Vector((.74,.44,-.56)).to_track_quat('-Z','Y').to_euler(); bx,by,bz=hall.EMP['brazier']; L_f=[light('POINT',(bx,by,bz+.16),9.0,(1,.42,.13),.07)]
for n in('lanterns','leafL','leafR','lbL','lbR','leafL_paper','leafR_paper','notice'):
    if n in ob: ob[n].hide_render=True
GROUPS={'base':(L_l+[moon],.22),'candle':(L_c,0),'fire':(L_f,0)}
COL=[(.42,.34,.235),(.46,.38,.27),(.66,.62,.54),(.50,.27,.17),(.03,.025,.022),(.24,.23,.22),(.45,.36,.22),(.10,.045,.02),(.45,.33,.17)]; MT=[]
for q in COL: m=bpy.data.materials.new('k'); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*q,1); b.inputs['Roughness'].default_value=1; b.inputs['Specular IOR Level'].default_value=0; MT.append(m)
def seat(m,slot,s=1.):
    v,f,t,n=m; o=new('kin',v,f); me=o.data; [me.materials.append(q) for q in MT]; me.polygons.foreach_set('material_index',t[f[:,0]].tolist()); me.polygons.foreach_set('use_smooth',[True]*len(f)); me.normals_split_custom_set_from_vertices(n.tolist()); x,y,a=slot; o.location=(x,y,MAT); o.rotation_euler=(0,0,math.radians(a)); o.scale=(s,s,s); return o
def bake(o,g):
    ls,sky=GROUPS[g]
    for l in L_c+L_l+L_f+[moon]: l.hide_render=l not in ls
    bg.inputs[1].default_value=sky; me=o.data; a=me.color_attributes.get('L') or me.color_attributes.new('L','FLOAT_COLOR','CORNER'); me.color_attributes.active_color=a; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
    sc.render.bake.target='VERTEX_COLORS'; sc.render.bake.use_pass_color=False; bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'})
    q=np.empty(len(me.loops)*4,np.float32); a.data.foreach_get('color',q); q=q.reshape(-1,4)[:,:3]; vi=np.empty(len(me.loops),np.int32); me.loops.foreach_get('vertex_index',vi); r=np.zeros((len(me.vertices),3)); np.add.at(r,vi,q); c_=np.bincount(vi,minlength=len(r)); return r/np.maximum(c_,1)[:,None]
def soften(v,f,L,n=1):                                                            # take the grain off neighbouring samples
    E=np.concatenate([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]); d=np.zeros(len(v)); np.add.at(d,E.ravel(),1)
    for _ in range(n): a=np.zeros_like(L); np.add.at(a,E[:,0],L[E[:,1]]); np.add.at(a,E[:,1],L[E[:,0]]); L=.55*L+.45*a/np.maximum(d,1)[:,None]
    return L
out={'slots':np.array(SLOTS),'base|v':base[0],'base|f':base[1],'base|t':base[2],'base|n':base[3]}
for l,m in tops.items(): out.update({f'{l}|v':m[0],f'{l}|f':m[1],f'{l}|t':m[2],f'{l}|n':m[3]})
t0=time.time()
for si in(0,1):                                                                    # one seat on the right, one on the left
    B=seat(base,SLOTS[si]); H=None
    for l in LOOKS:
        s=KIDS if l=='tong' else 1.; B.scale=(s,s,s); H=seat(tops[l],SLOTS[si],s)
        for g in GROUPS:
            if l=='zan': out[f'base|{g}{si}']=soften(base[0],base[1],bake(B,g))
            out[f'{l}|{g}{si}']=soften(tops[l][0],tops[l][1],bake(H,g))
        bpy.data.objects.remove(H); print(si,l,'%.0fs'%(time.time()-t0),flush=True)
    bpy.data.objects.remove(B)
# how bright each seat is compared with the one it borrows from
c.samples=48; G=np.ones((len(SLOTS),3)); ref={}
for i,s in enumerate(SLOTS):
    B=seat(base,s); H=seat(tops['zan'],s); q=[bake(B,g).mean() for g in GROUPS]; ref[i]=q; bpy.data.objects.remove(B); bpy.data.objects.remove(H); G[i]=np.array(q)/np.array(ref[0 if s[0]>0 else 1]); print('seat',i,G[i].round(2),flush=True)
out['gain']=G; np.savez_compressed(OUT,**out); print('done','%.0fs'%(time.time()-t0))
