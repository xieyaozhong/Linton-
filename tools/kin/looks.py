import os,sys; HERE=os.path.dirname(os.path.abspath(__file__)); TOOLS=os.path.dirname(HERE); WORK=os.path.join(TOOLS,'work','kin'); os.makedirs(WORK,exist_ok=True); os.chdir(WORK); sys.path[:0]=[HERE,TOOLS]
import bpy,numpy as np,sys,math
from mathutils import Vector
from PIL import Image
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
COL=[(.42,.34,.235),(.46,.38,.27),(.70,.66,.57),(.50,.27,.17),(.014,.010,.009),(.24,.23,.22),(.45,.36,.22),(.10,.045,.02),(.45,.33,.17)]; RO=[.9,.9,.9,.5,.42,.5,.9,.4,.9]; MT=[]
for c,r in zip(COL,RO):
    m=bpy.data.materials.new('m'); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=r; MT.append(m)
def mk(v,f,t,s=1.):
    me=bpy.data.meshes.new('m'); me.from_pydata((np.asarray(v)*s).tolist(),[],[list(map(int,a)) for a in f]); [me.materials.append(m) for m in MT]; me.polygons.foreach_set('material_index',list(map(int,t))); me.polygons.foreach_set('use_smooth',[True]*len(me.polygons)); me.update(); o=bpy.data.objects.new('o',me); sc.collection.objects.link(o); return o
Z=np.load('robe.npz'); P=np.load('parts.npz'); F=[list(a) for a in Z['f']]+[list(a) for a in Z['f3']]
def light(k,loc,e,c,r=.012,to=None):
    l=bpy.data.lights.new('l',k); l.energy=e; l.color=c
    if k=='POINT': l.shadow_soft_size=r
    o=bpy.data.objects.new('l',l); sc.collection.objects.link(o); o.location=loc
    if to: o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
for x,y,z,e in((-1.0,1.2,1.0,26),(1.1,.9,.9,20),(0,1.8,1.5,16)): light('POINT',(x,y,z),e,(1,.56,.23),.03)
light('AREA',(-1.4,-3.0,2.0),46,(.72,.78,1),to=(0,0,.5)); w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; bg.inputs[0].default_value=(.02,.016,.014,1); bg.inputs[1].default_value=1
cam=bpy.data.objects.new('c',bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera=cam; cam.data.sensor_fit='VERTICAL'; cam.data.angle_y=math.radians(13)
sc.render.engine='CYCLES'; c=sc.cycles; c.samples=96; c.use_denoising=True; c.device='CPU'; sc.render.resolution_x=176; sc.render.resolution_y=208; sc.view_settings.view_transform='AgX'; sc.view_settings.exposure=1.5
W=Image.new('RGB',(880,208))
for i,n in enumerate(['ji','zan','chang','lao','tong']):
    s=.80 if n=='tong' else 1.; O=[mk(Z['v'],F,[0]*len(F),s),mk(P['trims|v'],P['trims|f'],P['trims|t'],s),mk(P[n+'|v'],P[n+'|f'],P[n+'|t'],s)]
    p=Vector((.0,-3.0,.86)); t=Vector((0,0,.625 if n!='tong' else .55)); cam.location=p; cam.rotation_euler=(t-p).to_track_quat('-Z','Y').to_euler(); sc.render.filepath='/tmp/th.png'; bpy.ops.render.render(write_still=True); W.paste(Image.open('/tmp/th.png').convert('RGB'),(i*176,0)); [bpy.data.objects.remove(o) for o in O]
W.save(os.path.join(os.path.dirname(TOOLS),'assets','looks.webp'),quality=84,method=6)
