"""Builds the hall, bakes three light groups with Cycles, denoises and exports for the web page."""
import bpy,sys,os,math,time,json,ctypes,gzip,numpy as np
HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE)
RES=int(os.environ.get('RES','2048')); SPP=int(os.environ.get('SPP','160')); VSPP=int(os.environ.get('VSPP','768')); OUT=os.environ.get('OUTD',os.path.join(HERE,'work','baked')); os.makedirs(OUT,exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
import lib,hall
from mathutils import Vector
import itertools
HL,HR=(-hall.HINGE,0,0),(hall.HINGE,0,0); OFF={'leafL':HL,'lbL':HL,'leafL_paper':HL,'leafR':HR,'lbR':HR,'leafR_paper':HR}
OUTG=['facade','side','eave','yard','leafL','leafR','facade_paper','leafL_paper','leafR_paper']; ALLN=[n for n in lib.M.all if n not in('glow','lanterns')]
co=[(x,y,z) for x,y,z in itertools.product((-1.3,0,1.3),(-4.9,-3.4,-2.0,-.95),(.95,1.4,1.95))]
ci=[(x,y,z) for x,y,z in itertools.product((-.95,-.3,.3,.95),(-.4,.5,1.3,2.1,2.75),(.9,1.45,1.95))]
lib.cull(['room','hero','roof'],[n for n in ALLN if not n.startswith(('leaf','lb','notice','facade','fbars','yard','side','eave'))],ci)
lib.cull(OUTG,ALLN,co,OFF)
ob=lib.build(); sc=bpy.context.scene
for n in('leafL','lbL','leafL_paper'): ob[n].location=(-hall.HINGE,0,0)
for n in('leafR','lbR','leafR_paper'): ob[n].location=(hall.HINGE,0,0)
for m in lib._m.values():
    b=m.node_tree.nodes['Principled BSDF']; b.inputs['Metallic'].default_value=0; b.inputs['Roughness'].default_value=1; b.inputs['Specular IOR Level'].default_value=0
for n,c in(('bronze',(.20,.13,.07)),('gold',(.5,.34,.14))): lib._m[n].node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(*c,1)
sc.render.engine='CYCLES'; c=sc.cycles; c.device='CPU'; c.max_bounces=4; c.diffuse_bounces=4; c.sample_clamp_indirect=2.5; c.sample_clamp_direct=0; c.use_adaptive_sampling=False; c.use_denoising=False; c.caustics_reflective=False; c.caustics_refractive=False
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; bg.inputs[0].default_value=(.10,.17,.34,1)
def light(kind,loc,e,col,r=.012,rot=None):
    l=bpy.data.lights.new('l',kind); l.energy=e; l.color=col
    if kind=='POINT': l.shadow_soft_size=r
    o=bpy.data.objects.new('l',l); sc.collection.objects.link(o); o.location=loc; o.hide_render=True
    if rot is not None: o.rotation_euler=rot
    return o
WARM=(1,.56,.23)
L_c=[light('POINT',(x,y,z+.018),5.0*s,WARM) for x,y,z,s in hall.FLAMES]
L_out=[light('POINT',p,8.5,(1,.70,.40),.11) for p in hall.LAMPS if p[1]<0]; L_in=[light('POINT',p,2.6,(1,.70,.40),.11) for p in hall.LAMPS if p[1]>0]
moon=light('SUN',(0,-3,6),.34,(.50,.68,1)); moon.data.angle=.012; moon.rotation_euler=Vector((.74,.44,-.56)).to_track_quat('-Z','Y').to_euler()
bx,by,bz=hall.EMP['brazier']; L_f=[light('POINT',(bx,by,bz+.16),9.0,(1,.42,.13),.07)]
# ---- unwrap
GROUPS={'hero':['hero'],'room':['room','roof'],'out':OUTG}
DENS={'room':1.25,'roof':.5,'leafL':2.6,'leafR':2.6,'leafL_paper':3.2,'leafR_paper':3.2,'facade_paper':1.6,'facade':1.5,'side':.8,'eave':.6,'yard':.6}
VB_IN=['bars','drapes','props','flowers']; VB_OUT=['fbars','lbL','lbR','notice']
def sel(names):
    bpy.ops.object.select_all(action='DESELECT')
    for n in names: ob[n].select_set(True)
    bpy.context.view_layer.objects.active=ob[names[0]]
for g,names in GROUPS.items():
    t=time.time(); sel(names)
    for n in names:
        me=ob[n].data; uv=me.uv_layers.new(name='lm'); me.uv_layers.active=uv
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(66),island_margin=0,area_weight=.6,correct_aspect=False,scale_to_bounds=False)
    bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale()
    bpy.ops.object.mode_set(mode='OBJECT')
    for n in names:
        me=ob[n].data; q=np.empty(len(me.loops)*2,np.float32); me.uv_layers['lm'].data.foreach_get('uv',q); me.uv_layers['lm'].data.foreach_set('uv',q*DENS.get(n,1.))
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(rotate=True,scale=True,margin_method='ADD',margin=2.2/RES,shape_method='AABB')
    bpy.ops.object.mode_set(mode='OBJECT')
    a=0
    for n in names:
        me=ob[n].data; uv=np.empty(len(me.loops)*2,np.float32); me.uv_layers['lm'].data.foreach_get('uv',uv); uv=uv.reshape(-1,2)
        for p in me.polygons:
            q=uv[p.loop_start:p.loop_start+p.loop_total]; a+=abs(np.sum(q[:,0]*np.roll(q[:,1],-1)-np.roll(q[:,0],-1)*q[:,1]))/2
    ar=sum(p.area for n in names for p in ob[n].data.polygons); print(g,'area %.1f m2, %.0f px/m'%(ar,RES*math.sqrt(a/ar)),'unwrapped, coverage %.2f'%a,'%.0fs'%(time.time()-t),flush=True)
# ---- denoiser (lightmap filter of the library that ships with Blender)
D=ctypes.CDLL(next(p for r in sys.path for p in [os.path.join(r,'bpy','lib','libOpenImageDenoise.so.2')] if os.path.exists(p))); vp=ctypes.c_void_p; D.oidnNewDevice.restype=vp; D.oidnNewFilter.restype=vp; D.oidnNewFilter.argtypes=[vp,ctypes.c_char_p]
D.oidnCommitDevice.argtypes=[vp]; D.oidnCommitFilter.argtypes=[vp]; D.oidnExecuteFilter.argtypes=[vp]; sz=ctypes.c_size_t
D.oidnSetSharedFilterImage.argtypes=[vp,ctypes.c_char_p,vp,ctypes.c_int,sz,sz,sz,sz,sz]; D.oidnGetDeviceError.argtypes=[vp,ctypes.POINTER(ctypes.c_char_p)]; D.oidnGetDeviceError.restype=ctypes.c_int
dev=D.oidnNewDevice(1); D.oidnCommitDevice(dev)
def denoise(a):
    a=np.ascontiguousarray(a,np.float32); o=np.zeros_like(a); f=D.oidnNewFilter(dev,b'RT'); h,w_=a.shape[:2]
    D.oidnSetSharedFilterImage(f,b'color',a.ctypes.data,3,w_,h,0,0,0); D.oidnSetSharedFilterImage(f,b'output',o.ctypes.data,3,w_,h,0,0,0); D.oidnSetFilterBool.argtypes=[vp,ctypes.c_char_p,ctypes.c_bool]; D.oidnSetFilterBool(f,b'hdr',True); D.oidnCommitFilter(f); D.oidnExecuteFilter(f)
    e=ctypes.c_char_p(); r=D.oidnGetDeviceError(dev,ctypes.byref(e)); 
    if r: print('oidn',r,e.value)
    return o
def bleed(a,n=12):
    """grow every island into the gaps; done once for the whole atlas so no object writes over another's edge"""
    c=a[...,:3]*(a[...,3:]>.5); m=(a[...,3]>.5).astype(np.float32)
    for _ in range(n):
        s=np.zeros_like(c); w=np.zeros_like(m)
        for dy,dx in((0,1),(0,-1),(1,0),(-1,0),(1,1),(1,-1),(-1,1),(-1,-1)): r=np.roll(m,(dy,dx),(0,1)); w+=r; s+=np.roll(c,(dy,dx),(0,1))*r[...,None]
        g=(m==0)&(w>0); c[g]=s[g]/w[g][:,None]; m[g]=1
    print('covered %.2f'%m.mean(),flush=True); return c
# ---- bake
b=sc.render.bake; b.use_pass_direct=True; b.use_pass_indirect=True; b.use_pass_color=False; b.margin=0
ONLY=[x for x in os.environ.get('ONLY','').split(',') if x]
def bake_tex(g,tag,res,spp):
    if ONLY and f'{g}_{tag}' not in ONLY: return
    spp=int(os.environ.get('TSPP',spp))
    names=GROUPS[g]; img=bpy.data.images.new(f'{g}_{tag}',res,res,alpha=True,float_buffer=True); img.colorspace_settings.name='Non-Color'
    for n in names:
        for m in ob[n].data.materials:
            nt=m.node_tree; nd=nt.nodes.get('BK') or nt.nodes.new('ShaderNodeTexImage'); nd.name='BK'; nd.image=img; nt.nodes.active=nd
            for q in nt.nodes: q.select=(q==nd)
        ob[n].data.uv_layers.active=ob[n].data.uv_layers['lm']
    b.target='IMAGE_TEXTURES'; c.samples=spp; t=time.time(); sel(names)
    for i,n in enumerate(names):
        sel([n]); bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'},use_clear=(i==0),margin=0,uv_layer='lm')
    a=np.empty(res*res*4,np.float32); img.pixels.foreach_get(a); a=a.reshape(res,res,4).copy(); bpy.data.images.remove(img)
    d=denoise(bleed(a)); np.save(f'{OUT}/{g}_{tag}.npy',d.astype(np.float16)); print('baked',g,tag,res,'%.0fs'%(time.time()-t),'mean %.4f p99 %.3f max %.2f'%(d.mean(),np.percentile(d,99),d.max()),flush=True)
def bake_vtx(names,tag,spp):
    if ONLY and 'vertex_'+tag not in ONLY and not (names==['notice'] or 'fbars' in names): return
    t=time.time(); b.target='VERTEX_COLORS'; c.samples=spp
    for n in names:
        me=ob[n].data; at=me.color_attributes.get('v_'+tag) or me.color_attributes.new('v_'+tag,'FLOAT_COLOR','CORNER'); me.color_attributes.active_color=at; sel([n])
        bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'})
    print('vertex',tag,'%.0fs'%(time.time()-t),flush=True)
def lights(on,sky):
    for l in L_c+L_out+L_in+[moon]+L_f: l.hide_render=l not in on
    bg.inputs[1].default_value=sky
def hide(names,v=True):
    for n in names: ob[n].hide_render=v
for n in('lanterns',): ob[n].visible_shadow=False; ob[n].hide_render=True
DOORS=['leafL','leafR','lbL','lbR','leafL_paper','leafR_paper','notice']
part=os.environ.get('PART','all')
if part in('all','out'):
    lights(L_out+[moon],.30); hide(['notice'])            # its shadow must not stay on the door when nothing is posted
    bake_tex('out','base',RES,SPP)
    bake_vtx([n for n in VB_OUT if n!='notice'],'base',VSPP); hide(['notice'],False); bake_vtx(['notice'],'base',VSPP)
hide(DOORS)
if part in('all','in'):
    H=RES//2; Q=RES//4
    moon.data.energy=2.2; lights(L_in+L_out+[moon],.22); bake_tex('room','base',H,96); bake_tex('hero','base',H,96); bake_vtx(VB_IN,'base',VSPP)
if part in('all','in') and not os.environ.get('BASEONLY'):
    lights(L_c,0); bake_tex('hero','candle',H,128); bake_vtx(VB_IN,'candle',VSPP); bake_tex('room','candle',RES,64)
    lights(L_f,0); bake_tex('room','fire',Q,128); bake_tex('hero','fire',Q,128); bake_vtx(VB_IN,'fire',VSPP//2)
# ---- keep geometry + vertex light for the exporter
dump={}
for n,o in ob.items():
    if n.startswith('occl'): continue
    me=o.data; me.calc_loop_triangles(); nt=len(me.loop_triangles); lt=np.empty(nt*3,np.int32); me.loop_triangles.foreach_get('loops',lt); mi=np.empty(nt,np.int32); me.loop_triangles.foreach_get('material_index',mi)
    if n in('drapes','props','flowers','lanterns','fbars','lbL','lbR','room','roof','facade','eave','side'): me.set_sharp_from_angle(angle=math.radians(44))
    nl=len(me.loops); vi=np.empty(nl,np.int32); me.loops.foreach_get('vertex_index',vi); co=np.empty(len(me.vertices)*3,np.float32); me.vertices.foreach_get('co',co); nr=np.empty(nl*3,np.float32); me.corner_normals.foreach_get('vector',nr)
    d={'tri':lt.reshape(-1,3),'mat':mi,'pos':co.reshape(-1,3)[vi],'nor':nr.reshape(-1,3),'loc':np.array(o.location)}
    for k in('tile','lm'):
        if k in me.uv_layers: u=np.empty(nl*2,np.float32); me.uv_layers[k].data.foreach_get('uv',u); d[k]=u.reshape(-1,2)
    for k in('v_base','v_candle','v_fire'):
        a=me.color_attributes.get(k)
        if a: q=np.empty(nl*4,np.float32); a.data.foreach_get('color',q); d[k]=q.reshape(-1,4)[:,:3]
    dump[n]=d; d['mats']=np.array([m.name for m in me.materials])
np.savez_compressed(f'{OUT}/geo_{part}.npz',**{f'{n}|{k}':v for n,d in dump.items() for k,v in d.items()})
json.dump({'flames':hall.FLAMES,'lamps':hall.LAMPS,'emp':hall.EMP,'hinge':hall.HINGE},open(f'{OUT}/meta.json','w')); print('all done',flush=True)
