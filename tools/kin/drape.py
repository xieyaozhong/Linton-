"""Lets the loose robe fall onto the kneeling body, belted at the waist."""
import os,sys; HERE=os.path.dirname(os.path.abspath(__file__)); TOOLS=os.path.dirname(HERE); WORK=os.path.join(TOOLS,'work','kin'); os.makedirs(WORK,exist_ok=True); os.chdir(WORK); sys.path[:0]=[HERE,TOOLS]
import bpy,numpy as np,sys,time,math,bmesh,os
from mathutils import Vector
from mathutils.bvhtree import BVHTree
Z=np.load('sdf.npz'); FR=int(os.environ.get('FRAMES','40')); GROW=float(os.environ.get('GROW','.04')); OUT='robe.npz'
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; sc.frame_start=1; sc.frame_end=FR
def mk(n,v,f):
    m=bpy.data.meshes.new(n); m.from_pydata(v.tolist(),[],f.tolist()); m.update(); o=bpy.data.objects.new(n,m); sc.collection.objects.link(o); return o
def act(o): bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
body=mk('body',Z['body_v'],Z['body_f']); act(body)
md=body.modifiers.new('d','DECIMATE'); md.ratio=.25; bpy.ops.object.modifier_apply(modifier='d')
mat=mk('mat',np.array([(-1,-1,0),(1,-1,0),(1,1,0),(-1,1,0)],float),np.array([(0,1,2,3)]))
for o,t in((body,.004),(mat,.003)):
    act(o); bpy.ops.object.modifier_add(type='COLLISION'); c=o.collision; c.thickness_outer=t; c.thickness_inner=.05; c.cloth_friction=12 if o is body else 25; c.damping=.4
robe=mk('robe',Z['robe_v'],Z['robe_f']); act(robe); robe.data.remesh_voxel_size=float(os.environ.get('VX','.0155')); robe.data.use_remesh_preserve_volume=True; bpy.ops.object.voxel_remesh()
bm=bmesh.new(); bm.from_mesh(robe.data)
def neck(c): return math.hypot(c.x/.066,(c.y-.002)/.064)<1 and c.z>.62
bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.calc_center_median().z<.008 or neck(f.calc_center_median())],context='FACES')
# keep the largest piece
bm.verts.ensure_lookup_table(); seen=set(); best=[]
for v in bm.verts:
    if v in seen: continue
    st=[v]; seen.add(v); comp=[]
    while st:
        q=st.pop(); comp.append(q)
        for e in q.link_edges:
            w=e.other_vert(q)
            if w not in seen: seen.add(w); st.append(w)
    if len(comp)>len(best): best=comp
keep=set(best); bmesh.ops.delete(bm,geom=[v for v in bm.verts if v not in keep],context='VERTS'); bmesh.ops.smooth_vert(bm,verts=bm.verts,factor=.5,use_axis_x=True,use_axis_y=True,use_axis_z=True); bm.to_mesh(robe.data); bm.free()
me=robe.data; n=len(me.vertices); co=np.empty(n*3,np.float32); me.vertices.foreach_get('co',co); co=co.reshape(-1,3); print('robe',n,'verts',len(me.polygons),'faces',flush=True)
rng=np.random.default_rng(4); BZ=.368
r=np.hypot(co[:,0]/.066,(co[:,1]-.002)/.064); collar=(co[:,2]>.625)&(r<1.32)
waist=(np.abs(co[:,2]-BZ)<.0085)&(np.abs(co[:,0])<.185)&(co[:,1]<.13)&~((np.abs(co[:,0])>.15)&(co[:,1]>-.03))
hem=(co[:,2]<.020)
vg=robe.vertex_groups.new(name='pin'); vg.add(np.flatnonzero(hem).tolist(),float(os.environ.get('HEM','.5')),'REPLACE'); vg.add(np.flatnonzero(collar).tolist(),1.0,'REPLACE'); vg.add(np.flatnonzero(waist).tolist(),1.0,'REPLACE'); print('collar',collar.sum(),'waist',waist.sum(),flush=True)
# the belt pulls the cloth in to the waist
T=BVHTree.FromPolygons([tuple(v.co) for v in body.data.vertices],[tuple(p.vertices) for p in body.data.polygons])
robe.shape_key_add(name='Basis'); k=robe.shape_key_add(name='cinch'); tgt=co.copy()
for i in np.flatnonzero(waist):
    a=Vector((0,-.030,co[i,2])); d=(Vector(co[i])-a); d.z=0; L=d.length; d.normalize(); h=T.ray_cast(a,d,1.0); R=(h[3] if h[0] else .12)+.012; q=a+d*R; tgt[i]=(q.x,q.y,BZ+(co[i,2]-BZ)*.45)
for i in np.flatnonzero(collar):
    a=Vector((0,.002,0)); d=Vector((co[i,0],co[i,1]-.002,0)); L=d.length; d.normalize(); f=.066+(L-.066)*.7; tgt[i,0]=d.x*f; tgt[i,1]=.002+d.y*f; tgt[i,2]=co[i,2]+.012*max(0,-d.y)
for i in np.flatnonzero(hem):
    a=math.atan2(co[i,1],co[i,0]); w=1+.05*math.sin(a*7+1)+.035*math.sin(a*13+2); tgt[i,0]*=w; tgt[i,1]*=w; tgt[i,2]=.006
k.data.foreach_set('co',tgt.ravel()); k.value=0; k.keyframe_insert('value',frame=1); k.value=1; k.keyframe_insert('value',frame=22)
act(robe); bpy.ops.object.modifier_add(type='CLOTH'); cl=robe.modifiers[-1]; s=cl.settings; s.quality=int(os.environ.get('Q','5')); s.mass=.28; s.air_damping=1.4; s.tension_stiffness=18; s.compression_stiffness=14; s.shear_stiffness=6; s.bending_stiffness=float(os.environ.get('BEND','6')); s.tension_damping=8; s.compression_damping=8; s.shear_damping=8; s.bending_damping=.6
s.vertex_group_mass='pin'; s.pin_stiffness=1; s.shrink_min=-GROW; s.shrink_max=-GROW
c=cl.collision_settings; c.use_collision=True; c.distance_min=.005; c.collision_quality=3; c.use_self_collision=os.environ.get('SELF','0')=='1'; c.self_distance_min=.004; c.self_friction=8
cl.point_cache.frame_start=1; cl.point_cache.frame_end=FR; t=time.time()
for f in range(1,FR+1):
    sc.frame_set(f)
    if f%10==0 or f==1:
        dg=bpy.context.evaluated_depsgraph_get(); e=robe.evaluated_get(dg).to_mesh(); q=np.empty(len(e.vertices)*3,np.float32); e.vertices.foreach_get('co',q); q=q.reshape(-1,3); print(f,'%.0fs'%(time.time()-t),q.min(0).round(3),q.max(0).round(3),flush=True)
dg=bpy.context.evaluated_depsgraph_get(); e=robe.evaluated_get(dg).to_mesh(); q=np.empty(len(e.vertices)*3,np.float32); e.vertices.foreach_get('co',q); q=q.reshape(-1,3)
F=np.array([list(p.vertices) for p in e.polygons if len(p.vertices)==4]); F3=np.array([list(p.vertices) for p in e.polygons if len(p.vertices)==3]).reshape(-1,3)
E=np.array([list(x.vertices) for x in e.edges]); deg=np.zeros(len(q)); np.add.at(deg,E.ravel(),1)
def lap(p): a=np.zeros_like(p); np.add.at(a,E[:,0],p[E[:,1]]); np.add.at(a,E[:,1],p[E[:,0]]); return a/np.maximum(deg,1)[:,None]-p
raw=q.copy(); fix=np.zeros(len(q),bool); fix[np.flatnonzero(collar)]=True
for _ in range(int(os.environ.get('SM','5'))):
    for k in(.52,-.54): q=np.where(fix[:,None],q,q+k*lap(q))
np.savez(OUT,raw=raw,v=q,f=F,f3=F3,waist=np.flatnonzero(waist),collar=np.flatnonzero(collar)); print('saved',q.shape,F.shape,flush=True)
