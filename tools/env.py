"""What the bronze sees: a small panorama taken from inside the incense burner."""
import bpy,sys,os,math,numpy as np; HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE); EXR=os.path.join(HERE,'work','env.exr')
bpy.ops.wm.read_factory_settings(use_empty=True)
import lib,hall
from mathutils import Vector
s=lib.M.all['props']; V=np.concatenate(s.v); keep=[]; uv=[]; q=0; C=(0,4.03)
f2,m2,s2=[],[],[]
for f,m,sm in zip(s.f,s.m,s.s):
    c=V[f].mean(0); u=s.uv[q:q+len(f)]; q+=len(f)
    if math.hypot(c[0]-C[0],c[1]-C[1])<.175 and .845<c[2]<1.2: continue
    f2.append(f); m2.append(m); s2.append(sm); uv+=u
s.f,s.m,s.s,s.uv=f2,m2,s2,uv
ob=lib.build(); sc=bpy.context.scene
for n,o in ob.items():
    if n.startswith(('leaf','lb','notice')): o.hide_render=True
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; b=w.node_tree.nodes['Background']; b.inputs[0].default_value=(.10,.17,.34,1); b.inputs[1].default_value=.22
def light(kind,loc,e,col,r=.012):
    l=bpy.data.lights.new('l',kind); l.energy=e; l.color=col
    if kind=='POINT': l.shadow_soft_size=r
    o=bpy.data.objects.new('l',l); sc.collection.objects.link(o); o.location=loc; return o
for x,y,z,k in hall.FLAMES: light('POINT',(x,y,z+.018),5.0*k,(1,.56,.23))
for p in hall.LAMPS:
    if p[1]>0: light('POINT',p,2.6,(1,.70,.40),.11)
ob['lanterns'].visible_shadow=False; e=lib._m['lantern'].node_tree.nodes['Principled BSDF']; e.inputs['Emission Color'].default_value=(1,.68,.38,1); e.inputs['Emission Strength'].default_value=.8
m=light('SUN',(0,-3,6),1.8,(.50,.68,1)); m.data.angle=.012; m.rotation_euler=Vector((.74,.44,-.56)).to_track_quat('-Z','Y').to_euler()
cam=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); sc.camera=co; co.location=(0,4.03,1.02); co.rotation_euler=(math.pi/2,0,0); cam.type='PANO'; cam.panorama_type='EQUIRECTANGULAR'; cam.clip_start=.001
sc.render.engine='CYCLES'; sc.cycles.samples=160; sc.cycles.use_denoising=True; sc.cycles.max_bounces=4; sc.cycles.sample_clamp_indirect=3; sc.render.resolution_x=512; sc.render.resolution_y=256
sc.render.image_settings.file_format='OPEN_EXR'; sc.render.image_settings.color_depth='32'; sc.view_settings.view_transform='Raw'; sc.render.filepath=EXR; bpy.ops.render.render(write_still=True)
i=bpy.data.images.load(EXR); a=np.empty(512*256*4,np.float32); i.pixels.foreach_get(a); a=a.reshape(256,512,4)[::-1,:,:3]; print('env mean',a.mean(),'max',a.max())
from PIL import Image
x=np.sqrt(np.maximum(a,0)/(np.maximum(a,0)+1)); Image.fromarray((np.clip(x,0,1)*255+.5).astype(np.uint8)).save(os.path.join(os.path.dirname(HERE),'assets','env.webp'),quality=90,method=6)
