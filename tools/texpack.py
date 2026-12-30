"""Work textures -> webp for the page."""
import os
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__)); S=os.path.join(HERE,'work','tex')+'/'; D=os.path.join(os.path.dirname(HERE),'assets')+'/'
for n,(w,q) in {'wood_dark':(1024,93),'wood_door':(1024,92),'wood_table':(1024,93),'floor':(1024,86),'greybrick':(1024,82),'plaster':(512,92),'cloth':(512,92),'paper':(512,92),'stone':(512,80),'carve_skirt':(512,92),'carve_band':(768,92),'carve_band_dark':(768,92),'altarcloth':(1024,90)}.items():
    im=Image.open(S+n+'.png').convert('RGB'); h=round(im.height*w/im.width); im=im.resize((w,h),Image.LANCZOS) if im.width!=w else im; im.save(f'{D}tex_{n}.webp',quality=q,method=6); print(n,im.size,os.path.getsize(f'{D}tex_{n}.webp')//1024,'KB')
