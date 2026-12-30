"""Models the old hall: courtyard front, lattice doors, altar. Metres; +Y walks into the hall, Z up."""
import math, random, numpy as np
from mathutils import Matrix, Vector, Euler
from lib import M, V3, rnd
pi=math.pi
room=M('room'); hero=M('hero'); fac=M('facade'); yard=M('yard')           # lightmapped
bars=M('bars'); cloth=M('drapes'); props=M('props'); flo=M('flowers')      # vertex-lit
eave=M('eave'); side=M('side'); roof=M('roof')
fbars=M('fbars')                                                            # facade lattice, vertex-lit
leafL=M('leafL'); leafR=M('leafR'); lbL=M('lbL'); lbR=M('lbR')
glow=M('glow'); lan=M('lanterns')
FLAMES=[]; LAMPS=[]; EMP={}

COL=1.5; DOORH=2.62; BACK=5.62
# ------------------------------------------------------------------ lattice
def lattice(o,x0,x1,z0,z1,y,lines,t=.014,d=.022,mat='wood_door',seg=.09):
    W,H=x1-x0,z1-z0
    for (a,b),(c,e) in lines:
        p=V3(x0+a*W,y,z0+b*H); q=V3(x0+c*W,y,z0+e*H); L=np.linalg.norm(q-p)
        if L<1e-4: continue
        ang=math.atan2(q[2]-p[2],q[0]-p[0]); o.box((p+q)/2,(L+t*.9,d,t),mat,rot=(0,-ang,0),seg=max(1,int(round(L/seg))))
def bubujin():
    L=[]
    for x in(.2,.8): L.append(((x,0),(x,1)))
    for y in(.07,.19,.31,.5,.69,.81,.93):
        L+= [((0,y),(.2,y)),((.8,y),(1,y))]
    H=(.07,.20,.36,.44,.56,.64,.80,.93)
    for y in H: L.append(((.2,y),(.8,y)))
    for a,b in((0,.07),(.36,.44),(.56,.64),(.93,1)): L.append(((.5,a),(.5,b)))
    for a,b in((.07,.20),(.80,.93)): L+= [((.36,a),(.36,b)),((.64,a),(.64,b))]
    for a,b in((.20,.36),(.64,.80)): L+= [((.36,a),(.36,b)),((.64,a),(.64,b)),((.2,(a+b)/2),(.36,(a+b)/2)),((.64,(a+b)/2),(.8,(a+b)/2))]
    L+= [((.36,.44),(.36,.56)),((.64,.44),(.64,.56)),((.2,.5),(.36,.5)),((.64,.5),(.8,.5))]
    return L
def icecrack(seed,n=26,asp=1.):
    from ice import voronoi_edges
    return voronoi_edges(seed,n,asp)
# ------------------------------------------------------------------ door leaf (hinge on x=0, opens inwards)
LW=.634
def leaf(o,b,x0,flip=False,ring=False):
    w=LW-.004; st=.052; th=.048; z0=.165; h=DOORH-.17
    def bx(cx,cz,sx,sz,g=None): o.box((x0+(w-cx if flip else cx),0,z0+cz),(sx,th,sz),'wood_door',ch=.005,grain=g)
    bx(st/2,h/2,st,h); bx(w-st/2,h/2,st,h)
    iw=w-2*st
    for a,c in((0,.07),(.70,.755),(.885,.94),(h-.07,h)): bx(w/2,(a+c)/2,iw,c-a)
    def pan(cz,hh,mat): 
        o.quad((x0+w/2,-.010,z0+cz),iw,hh,mat); o.box((x0+w/2,.008,z0+cz),(iw,.02,hh),'wood_dark')
    pan(.385,.63,'carve_skirt'); pan(.82,.13,'carve_band')
    lattice(b,x0+st,x0+w-st,z0+.94,z0+h-.07,-.004,bubujin())
    glow.quad((0,0,0),0.0001,0.0001,'winpaper') if False else None
    o_p=M.all[o.name+'_paper'] if o.name+'_paper' in M.all else M(o.name+'_paper')
    o_p.quad((x0+w/2,.010,z0+(.94+h-.07)/2),iw,h-1.01,'winpaper',nu=4,nv=8)
    if ring:
        cx=x0+(st*.5 if flip else w-st*.5)
        mt=Matrix.Translation((cx,-th/2-.001,z0+1.0))@Matrix.Rotation(pi/2,4,'X')
        b.lathe([(0,.016),(.010,.015),(.020,.008),(.032,.006),(.036,.003),(.038,0)],'bronze',(0,0,0),18,mt=mt)
        b.tube([(cx+.036*math.sin(a),-th/2-.014-.006*(1-math.cos(a))/2,z0+1.0-.034+.036*math.cos(a)) for a in np.linspace(0,2*pi,21)[:-1]],.0042,'bronze',6,closed=True)
# hinged pair is modelled around its own hinge so the page can swing it
leaf(leafL,lbL,0,ring=True); leaf(leafR,lbR,-LW+.004,flip=True,ring=True)
HINGE=LW; EMP['hingeL']=(-HINGE,0,0); EMP['hingeR']=(HINGE,0,0)
leaf(fac,fbars,-2*LW,flip=False); leaf(fac,fbars,LW+.004)
# frame round the doors
xf=2*LW
for s in(-1,1): fac.box((s*(xf+.045),0,DOORH/2+.33),(.09,.10,DOORH+.66),'wood_door',ch=.008)
fac.box((0,0,.08),(2*xf+.18,.10,.16),'wood_door',ch=.012)
fac.box((0,0,DOORH+.055),(2*xf+.18,.12,.11),'wood_door',ch=.010)
fac.box((0,0,3.215),(2*xf+.18,.11,.09),'wood_door',ch=.008)
for i in range(1,4): fac.box((-xf+i*2*xf/4,0,2.95),(.05,.06,.44),'wood_door',ch=.005)
for i in range(4):
    a=-xf+i*2*xf/4+(.025 if i else 0); b=-xf+(i+1)*2*xf/4-(.025 if i<3 else 0)
    ln=[((k/6,0),(k/6,1)) for k in range(1,6)]+[((0,y),(1,y)) for y in(.33,.67)]
    lattice(fbars,a,b,DOORH+.11,3.17,-.004,ln,t=.012)
    M.all.get('facade_paper') or M('facade_paper')
    M.all['facade_paper'].quad(((a+b)/2,.010,2.95),b-a,.44,'winpaper',nu=3,nv=2)
# ------------------------------------------------------------------ columns
def column(o,x,y,h,r=.13,mat='wood_dark'):
    o.lathe([(0,0),(r*1.55,0),(r*1.62,.03),(r*1.72,.075),(r*1.62,.13),(r*1.30,.165),(r*1.22,.18)],'stone',(x,y,0),28)
    o.lathe([(r*1.0,.18),(r*1.015,h*.35),(r*.97,h*.7),(r*.90,h)],mat,(x,y,0),28)
for x in(-3.4,-COL,COL,3.4): column(fac,x,0,3.62,mat='wood_door')
for x in(-COL,COL):
    for y in(2.75,5.42): column(room,x,y,3.75 if y<4 else 3.6)
# ------------------------------------------------------------------ beam-end brackets (雀替)
def queti(o,x,y,z,s,mat='wood_dark',L=.44,H=.23,d=.05):
    pts=[(0,0),(L,0),(L,-.025)]
    n=9
    for i in range(n+1):                      # three scallops falling back to the post
        t=i/n; xx=L-(L-.05)*t; zz=-.03-(H-.03)*(t**1.35)+.018*math.sin(t*3*pi)
        pts.append((xx,zz))
    pts+= [(.05,-H-.02),(0,-H-.02)]
    if s<0: pts=[(-a,b) for a,b in pts]
    else: pts=pts[::-1]
    o.prism(pts,d,mat,Matrix.Translation((x,y,z)),grain=(1,0,0))
    c=(x+s*.13,y-d/2-.004,z-.095)
    sp=[(c[0]+s*(.058*(1-t))*math.cos(-t*3.3*pi+.6),c[1],c[2]+(.058*(1-t))*math.sin(-t*3.3*pi+.6)) for t in np.linspace(0,.93,26)]
    o.tube(sp,.008,mat,5,r1=.005)
for s in(-1,1):
    queti(fac,s*(COL-.115),-.03,3.17+.09,-s,'wood_door')
    queti(room,s*(COL-.115),2.75,3.33,-s); queti(room,s*(COL-.105),5.42,3.22,-s)
# ------------------------------------------------------------------ outer beams, brackets, eaves
fac.box((0,0,3.45),(2*COL,.17,.33),'wood_door',ch=.018)
for s in(-1,1): side.box((s*2.45,0,3.45),(1.9,.16,.30),'wood_door',ch=.015); side.box((s*4.4,0,3.45),(2.0,.16,.30),'wood_door',ch=.015)
eave.box((0,0,3.65),(9.6,.26,.07),'wood_door',ch=.01)
def bracket(o,x,y,z,mat='wood_door'):
    o.box((x,y,z+.055),(.19,.19,.11),mat,ch=.008,taper=.72)
    def arm(L,mt):
        p=[(-L/2,.10),(-L/2,.055),(-L/2+.05,.018),(-L/2+.12,0),(L/2-.12,0),(L/2-.05,.018),(L/2,.055),(L/2,.10)]
        o.prism(p,.075,mat,mt)
    arm(.52,Matrix.Translation((x,y,z+.11)))
    arm(.62,Matrix.Translation((x,y-.06,z+.11))@Matrix.Rotation(pi/2,4,'Z'))
    for dx in(-.21,0,.21): o.box((x+dx,y,z+.245),(.105,.105,.07),mat,ch=.005,taper=.75)
    o.box((x,y-.32,z+.245),(.105,.105,.07),mat,ch=.005,taper=.75)
for x in(-3.4,-2.45,-1.5,-.5,.5,1.5,2.45,3.4): bracket(eave,x,0,3.685)
eave.box((0,0,4.0),(9.6,.10,.09),'wood_door'); eave.box((0,-.32,4.0),(9.6,.08,.09),'wood_door')
eave.lathe([(0,-4.8),(.07,-4.8),(.07,4.8),(0,4.8)],'wood_dark',(0,-.32,4.10),14,mt=Matrix.Rotation(pi/2,4,'Y'))
eave.plane((-6.4,.07,3.55),(12.8,0,0),(0,0,.80),16,1,'wood_dark',grain=(1,0,0))
sl=math.atan2(.52,1.75)
for i in range(47):
    x=-4.6+i*.2; eave.box((x,-.62,4.12),(.062,1.95,.062),'wood_dark',rot=(sl,0,0))
eave.box((0,-.62,4.165),(9.6,1.98,.02),'wood_dark',rot=(sl,0,0),grain=(1,0,0))
eave.box((0,-1.55,3.862),(9.6,.03,.11),'wood_dark',ch=.004)
for i in range(47):                              # tile ends
    x=-4.6+i*.2; eave.lathe([(0,0),(.055,0),(.058,.012),(.058,.12)],'tile',(0,0,0),12,mt=Matrix.Translation((x,-1.60,3.955))@Matrix.Rotation(-pi/2+sl,4,'X'))
# ------------------------------------------------------------------ side bays of the front
def wall_hole(o,x0,x1,z0,z1,hx0,hx1,hz0,hz1,y,mat,face=-1,axis='x'):
    def pl(a0,a1,b0,b1):
        if a1-a0<1e-4 or b1-b0<1e-4: return
        nu=max(1,int((a1-a0)/.5)); nv=max(1,int((b1-b0)/.5))
        if axis=='x':
            if face<0: o.plane((a0,y,b0),(a1-a0,0,0),(0,0,b1-b0),nu,nv,mat,grain=(0,0,1))
            else: o.plane((a1,y,b0),(a0-a1,0,0),(0,0,b1-b0),nu,nv,mat,grain=(0,0,1))
        else:
            if face<0: o.plane((y,a1,b0),(0,a0-a1,0),(0,0,b1-b0),nu,nv,mat,grain=(0,0,1))
            else: o.plane((y,a0,b0),(0,a1-a0,0),(0,0,b1-b0),nu,nv,mat,grain=(0,0,1))
    pl(x0,x1,z0,hz0); pl(x0,x1,hz1,z1); pl(x0,hx0,hz0,hz1); pl(hx1,x1,hz0,hz1)
for s in(-1,1):
    a,b=(1.5,3.4) if s>0 else(-3.4,-1.5)
    side.plane((a,-.05,0),(b-a,0,0),(0,0,.95),4,2,'greybrick',grain=(0,0,1))
    side.box(((a+b)/2,-.065,.99),(b-a,.13,.09),'stone',ch=.01)
    wc=(a+b)/2
    wall_hole(side,a,b,1.03,3.30,wc-.5,wc+.5,1.30,2.55,-.03,'plaster')
    for dx in(-.52,.52): side.box((wc+dx,-.035,1.925),(.07,.10,1.33),'wood_door',ch=.006)
    for zz in(1.285,2.565): side.box((wc,-.035,zz),(1.11,.10,.07),'wood_door',ch=.006)
    lattice(fbars,wc-.485,wc+.485,1.32,2.53,-.03,icecrack(5+s,30,.97/1.21),t=.017,d=.03,mat='wood_door',seg=.12)
    M.all['facade_paper'].quad((wc,-.012,1.925),.97,1.21,'winpaper',nu=4,nv=5)
    side.plane((s*3.4 if s>0 else -6.4,-.04,0),(3.0,0,0),(0,0,3.3),5,6,'greybrick',grain=(0,0,1))
# platform, steps, courtyard
yard.plane((-6.4,-1.42,0),(12.8,0,0),(0,1.40,0),20,3,'stone',grain=(1,0,0))
for i in range(11): yard.box((-6.0+i*1.2,-1.54,-.075),(1.19,.26,.15),'stone',ch=.012)
yard.plane((-6.4,-1.655,-.30),(12.8,0,0),(0,0,.16),16,1,'greybrick',grain=(0,0,1))
for i in range(3): yard.box((-1.0+i*1.0,-1.86,-.225),(.99,.40,.15),'stone',ch=.012)
yard.plane((-6.4,-6.2,-.30),(12.8,0,0),(0,4.56,0),14,8,'floor',grain=(0,1,0))
# ------------------------------------------------------------------ the hall's shell
room.plane((-3.15,.03,0),(6.3,0,0),(0,5.9,0),12,12,'floor',grain=(0,1,0))
for s in(-1,1):
    x=s*3.12
    # side walls: brick wainscot, plaster, two windows
    room.plane((x,.0 if s<0 else 5.9,0),(0,5.9 if s<0 else -5.9,0),(0,0,.9),8,2,'greybrick',grain=(0,0,1)) if s<0 else room.plane((x,5.9,0),(0,-5.9,0),(0,0,.9),8,2,'greybrick',grain=(0,0,1))
    room.box((x-s*.02,2.95,.93),(.07,5.9,.06),'wood_dark',ch=.006)
    for y0,y1,c in((.0,2.75,1.5),(2.75,5.9,4.1)):
        wall_hole(room,y0,y1,.96,3.9,c-.5,c+.5,1.25,2.6,x,'plaster',face=1 if s<0 else -1,axis='y')
        for dy in(-.52,.52): room.box((x-s*.01,c+dy,1.925),(.09,.06,1.43),'wood_dark',ch=.005)
        for zz in(1.235,2.615): room.box((x-s*.01,c,zz),(.09,1.10,.06),'wood_dark',ch=.005)
        n=4
        for i in range(1,8): bars.box((x,c-.5+i/8,1.925),(.02,.014,1.35),'wood_dark',seg=6)
        for i in range(1,10): bars.box((x,c,1.25+i*.135),(.018,1.0,.014),'wood_dark',seg=5)
# back: timber screen between the posts, plaster beyond
for i in range(6):
    w=(2*COL-.26)/6; cx=-COL+.13+w*(i+.5)
    room.box((cx,BACK,1.66),(w-.006,.04,3.3),'wood_dark',ch=.004)
room.plane((-1.6,BACK+.022,0),(3.2,0,0),(0,0,3.4),2,2,'wood_dark',grain=(0,0,1))
for z in(.10,1.62,3.18): room.box((0,BACK-.03,z),(2*COL-.26,.05,.11),'wood_dark',ch=.008)
room.plane((-3.12,BACK-.01,3.25),(6.24,0,0),(0,0,.75),10,2,'wood_dark',grain=(1,0,0))
for s in(-1,1): room.plane((COL if s>0 else -3.12,BACK-.02,0),(1.62,0,0),(0,0,4.0),4,6,'plaster',grain=(0,0,1))
# beams and roof
def yueliang(o,y,z,h,d,L):                       # crescent beam
    n=16; top=[(-L/2+L*i/n,h/2+.035*math.sin(pi*i/n)) for i in range(n+1)]; bot=[(L/2-L*i/n,-h/2+.05*math.sin(pi*i/n)) for i in range(n+1)]
    o.prism((bot+top),d,'wood_dark',Matrix.Translation((0,y,z)),grain=(1,0,0))
yueliang(room,2.75,3.50,.30,.18,2*COL); room.box((0,5.42,3.36),(2*COL,.15,.24),'wood_dark',ch=.015)
for s in(-1,1):
    room.box((s*2.3,2.75,3.45),(1.55,.14,.22),'wood_dark',ch=.012); room.box((s*2.3,5.42,3.36),(1.55,.12,.2),'wood_dark',ch=.012)
    room.box((s*COL,1.38,3.50),(.14,2.6,.22),'wood_dark',ch=.012); room.box((s*COL,4.08,3.50),(.14,2.55,.22),'wood_dark',ch=.012)
for x in(-.75,.75): room.box((x,2.75,3.83),(.16,.16,.36),'wood_dark',ch=.02)
RZ=4.75; EZ=3.72
def roofz(y): return EZ+(RZ-EZ)*(1-abs(y-2.85)/2.85)
for y in(.55,1.7,2.85,4.0,5.15): roof.lathe([(.075,-3.12),(.075,3.12)],'wood_dark',(0,y,roofz(y)-.12),12,mt=Matrix.Rotation(pi/2,4,'Y'))
sg=math.atan2(RZ-EZ,2.85); Ls=math.hypot(RZ-EZ,2.85)
for k,(yc,ss) in enumerate(((1.425,1),(4.275,-1))):
    for i in range(26): roof.box((-3.0+i*.24,yc,(EZ+RZ)/2),(.055,Ls,.05),'wood_dark',rot=(ss*sg,0,0))
    c=(0,yc,(EZ+RZ)/2+.035); roof.box(c,(6.3,Ls,.02),'wood_dark',rot=(ss*sg,0,0),grain=(1,0,0))
for s in(-1,1):
    P=[(s*3.12,-.02,3.88),(s*3.12,5.92,3.88),(s*3.12,5.92,3.70),(s*3.12,2.85,4.80),(s*3.12,-.02,3.70)]; P=[(s*3.12,-.02,3.60),(s*3.12,5.92,3.60),(s*3.12,5.92,3.78),(s*3.12,2.85,4.80),(s*3.12,-.02,3.78)]
    room.add(P,[(0,1,2,3,4) if s<0 else (4,3,2,1,0)],'plaster',grain=(0,0,1))
room.plane((3.12,.03,3.3),(-6.24,0,0),(0,0,.55),8,1,'wood_dark',grain=(1,0,0))
# ------------------------------------------------------------------ plaques
def plaque(o,c,w,h,mat,tilt):
    R=Euler((tilt,0,0)); Rm=np.array(R.to_matrix()); P=lambda x,y,z:tuple(Rm@V3(x,y,z)+np.array(c))
    o.box(P(0,.012,0),(w,.03,h),'wood_dark',rot=R); o.quad(P(0,-.006,0),w-.10,h-.10,mat,rot=R,nu=4,nv=2)
    f=.055
    for s in(-1,1):
        o.box(P(0,-.004,s*(h/2-f/2+.01)),(w+.02,.05,f),'wood_table',ch=.010,rot=R); o.box(P(s*(w/2-f/2+.01),-.004,0),(f,.05,h-2*f+.02),'wood_table',ch=.010,rot=R)
        o.box(P(0,-.031,s*(h/2-f/2+.01)),(w-.06,.008,.014),'gold',rot=R); o.box(P(s*(w/2-f/2+.01),-.031,0),(.014,.008,h-.06),'gold',rot=R)
    for s in(-1,1): o.tube([P(s*(w/2-.12),.0,h/2+.01),(c[0]+s*(w/2-.12),c[1]+.10,c[2]+h/2+.14)],.006,'iron',5)
plaque(fac,(0,-.245,3.455),1.50,.50,'txt_plaque_out',math.radians(9))
plaque(hero,(0,5.23,3.02),1.56,.46,'txt_plaque_in',math.radians(11))
# ------------------------------------------------------------------ altar (翹頭案)
AZ=1.06; AY=5.08; AD=.44; AL=2.36
hero.box((0,AY,AZ-.026),(AL,AD,.052),'wood_table',ch=.008)
for s in(-1,1):
    p=[(0,0),(.0,.012),(.05,.022),(.085,.055),(.10,.085),(.112,.085),(.118,.05),(.105,.0)]
    p=[(s*a,b) for a,b in p]; p=p if s<0 else p[::-1]
    hero.prism(p,AD,'wood_table',Matrix.Translation((s*(AL/2-.085),AY,AZ)))
    hero.box((s*.93,AY,.49),(.07,AD-.06,.96),'wood_table',ch=.008); hero.box((s*.93,AY,.03),(.10,AD+.02,.06),'wood_table',ch=.01)
    queti(hero,s*.895,AY-AD/2+.05,AZ-.17,-s,'wood_table',L=.26,H=.16,d=.03)
hero.box((0,AY-AD/2+.045,AZ-.115),(AL-.2,.024,.128),'wood_table',ch=.004)
for i in range(3): hero.quad(((i-1)*.66,AY-AD/2+.0315,AZ-.115),.62,.112,'carve_band_dark')
hero.box((0,AY,.30),(1.80,.03,.05),'wood_table',ch=.005)
# lower table (八仙桌) with its cloth
TZ=.84; TY=4.05; TW=1.02; TD=.80
hero.box((0,TY,TZ-.02),(TW,TD,.04),'wood_table',ch=.007)
hero.box((0,TY,TZ-.085),(TW-.08,TD-.08,.09),'wood_table',ch=.004)
for sx in(-1,1):
    for sy in(-1,1): hero.box((sx*(TW/2-.055),TY+sy*(TD/2-.055),.40),(.062,.062,.80),'wood_table',ch=.006)
    hero.box((sx*(TW/2-.055),TY,.16),(.04,TD-.16,.04),'wood_table',ch=.004)
def clothfn(u,v):
    x=(u-.5)*(TW-.03); z=TZ-.006-(1-v)*.735; f=(1-v)
    y=TY-TD/2-.010-.016*f*(1+math.sin(u*2*pi*4.5+.6))-.010*f*math.sin(u*2*pi*1.5)
    return (x*(1+.01*f),y,z)
cloth.grid(clothfn,46,18,'altarcloth',uv01=True)
cloth.box((0,TY-TD/2-.004,TZ-.002),(TW-.02,.02,.012),'indigo',seg=14)
# ------------------------------------------------------------------ portrait frame
FZ=2.10; FY=5.44; Rf=Euler((math.radians(5),0,0)); Rm=np.array(Rf.to_matrix())
PF=lambda x,y,z:tuple(Rm@V3(x,y,z)+V3(0,FY,FZ))
fw,fh,ft=.60,.76,.062
hero.box(PF(0,.015,0),(fw-.02,.02,fh-.02),'wood_dark',rot=Rf); hero.quad(PF(0,-.004,0),fw-2*ft+.004,fh-2*ft+.004,'txt_portrait',rot=Rf,nu=2,nv=3)
for s in(-1,1):
    hero.box(PF(0,-.006,s*(fh/2-ft/2)),(fw,.045,ft),'wood_table',ch=.009,rot=Rf); hero.box(PF(s*(fw/2-ft/2),-.006,0),(ft,.045,fh-2*ft),'wood_table',ch=.009,rot=Rf)
    hero.box(PF(0,-.0305,s*(fh/2-ft+.006)),(fw-2*ft+.02,.008,.009),'gold',rot=Rf); hero.box(PF(s*(fw/2-ft+.006),-.0305,0),(.009,.008,fh-2*ft+.02),'gold',rot=Rf)
# ------------------------------------------------------------------ couplets on hanging scrolls
CX=.665; CZ=2.10; CH=1.30; CW=.235
for s,m in((1,'txt_couplet_r'),(-1,'txt_couplet_l')):
    hero.box((s*CX,BACK-.085,CZ),(CW+.035,.006,CH+.10),'cloth'); hero.quad((s*CX,BACK-.0895,CZ),CW,CH,m,nu=1,nv=5)
    for z,r in((CZ+CH/2+.06,.011),(CZ-CH/2-.06,.016)): hero.lathe([(0,-CW/2-.045),(r*1.3,-CW/2-.045),(r*1.3,-CW/2-.02),(r,-CW/2-.018),(r,CW/2+.018),(r*1.3,CW/2+.02),(r*1.3,CW/2+.045),(0,CW/2+.045)],'wood_table',(s*CX,BACK-.09,z),10,mt=Matrix.Rotation(pi/2,4,'Y'))
    for d in(-1,1): props.tube([(s*CX+d*CW*.36,BACK-.09,CZ+CH/2+.065),(s*CX,BACK-.075,CZ+CH/2+.19)],.0022,'cord',4)
# ------------------------------------------------------------------ spirit tablet
def tablet(o,p,x,y,z):
    o.box((x,y,z+.022),(.25,.13,.044),'wood_table',ch=.006); o.box((x,y,z+.056),(.215,.105,.026),'wood_table',ch=.006)
    for k in range(13):                          # lotus petals round the foot
        a=(k-6)/6*.092; p.lathe([(.0,0),(.009,.006),(.011,.018),(.007,.030),(0,.036)],'gold',(x+a,y-.052,z+.066),8,squash=(1,.5))
    o.box((x,y,z+.085),(.195,.085,.034),'wood_table',ch=.004); o.box((x,y,z+.112),(.225,.11,.020),'wood_table',ch=.005)
    zb=z+.122; bh=.335
    o.box((x,y+.006,zb+bh/2),(.150,.036,bh),'wood_table',ch=.004); o.quad((x,y-.0135,zb+bh/2+.004),.118,bh-.028,'txt_tablet',nu=1,nv=3)
    for s in(-1,1):
        o.box((x+s*.068,y-.013,zb+bh/2),(.013,.010,bh-.004),'gold',ch=.003); o.box((x,y-.013,zb+bh/2+s*(bh/2-.007)),(.149,.010,.013),'gold',ch=.003)
        q=[(.075,0),(.10,.02),(.108,.055),(.095,.085),(.102,.13),(.09,.175),(.098,.22),(.086,.27),(.094,.305),(.075,.34)]
        q=[(s*a,b) for a,b in q]; q=q if s>0 else q[::-1]; o.prism(q,.022,'wood_table',Matrix.Translation((x,y+.004,zb)),grain=(0,0,1))
    c=[(.108,0),(.118,.022),(.104,.045),(.078,.05),(.066,.072),(.040,.078),(.026,.098),(0,.112)]
    o.prism([(-a,b) for a,b in c[:-1]]+[(0,.112)]+[(a,b) for a,b in c[:-1]][::-1] if False else ([(a,b) for a,b in c]+[(-a,b) for a,b in c[:-1]][::-1]),.034,'wood_table',Matrix.Translation((x,y+.002,zb+bh-.002)),grain=(1,0,0))
    for s in(-1,1): p.tube([(x+s*(.052+.030*(1-t))*1*math.cos(0) - s*.030*(1-t)*(1-math.cos(-t*3*pi+.4)),y-.018,zb+bh+.036+.030*(1-t)*math.sin(-t*3*pi+.4)) for t in np.linspace(0,.9,20)],.0042,'gold',5,r1=.0026)
    p.ball((x,y-.018,zb+bh+.062),.013,'gold',12,8)
tablet(hero,props,0,AY-.02,AZ)
EMP['tablet']=(0,AY-.03,AZ+.29)
# ------------------------------------------------------------------ candles, lamps
def candle(o,x,y,z,s=1.,h=.20,r=.0165):
    o.lathe([(0,0),(.066,0),(.069,.008),(.060,.020),(.034,.030),(.018,.045),(.014,.062),(.026,.074),(.029,.086),(.018,.100),(.011,.120),(.010,.165),(.019,.178),(.024,.192),(.014,.208),(.011,.225),(.020,.236),(.054,.246),(.058,.254),(.054,.258),(.020,.252),(0,.252)] if s==1. else [(a*s,b*s) for a,b in [(0,0),(.066,0),(.069,.008),(.060,.020),(.030,.034),(.016,.06),(.014,.09),(.026,.10),(.054,.112),(.058,.12),(.052,.124),(0,.118)]],'bronze',(x,y,z),22)
    zt=z+(.252 if s==1. else .118*s)
    o.lathe([(r*1.04,0),(r,h*.3),(r*.98,h*.8),(r*1.02,h-.006),(r*.86,h),(r*.45,h-.006),(0,h-.008)],'wax',(x,y,zt),16)
    for k in range(4):                           # wax runs
        a=rnd.random()*2*pi; l=.02+.05*rnd.random(); o.tube([(x+r*math.cos(a),y+r*math.sin(a),zt+h-.004),(x+r*1.05*math.cos(a),y+r*1.05*math.sin(a),zt+h-l*.6),(x+r*1.0*math.cos(a),y+r*1.0*math.sin(a),zt+h-l)],.0032,'wax',5,r1=.0044)
    o.tube([(x,y,zt+h-.01),(x+.001,y,zt+h+.010)],.0012,'iron',4)
    FLAMES.append((x,y,zt+h+.012,1.0 if s==1. else .8))
for s in(-1,1): candle(props,s*.40,AY-.06,AZ)
def lotuslamp(o,x,y,z):
    o.lathe([(0,0),(.040,0),(.042,.006),(.022,.016),(.014,.028),(.030,.040),(.040,.055),(.041,.060),(.034,.058),(0,.050)],'porcelain',(x,y,z),20)
    for ring,(n,r,l,t) in enumerate(((9,.034,.040,.55),(9,.026,.040,.25))):
        for i in range(n):
            a=2*pi*(i+ring*.5)/n; ca,sa=math.cos(a),math.sin(a)
            def f(u,v,ca=ca,sa=sa,r=r,l=l,t=t):
                w=(u-.5)*.030*math.sin(pi*(v**.7)*.96+.12); rr=r+l*v*math.sin(t+.3*v); zz=.030+l*v*math.cos(t+.3*v)-.006*(1-(2*u-1)**2)
                return (x+ca*rr-sa*w,y+sa*rr+ca*w,z+zz)
            o.grid(f,2,4,'petal')
    o.tube([(x,y,z+.05),(x,y,z+.066)],.0016,'iron',4); FLAMES.append((x,y,z+.068,.62))
for s in(-1,1): lotuslamp(props,s*.205,TY-.215,TZ)
def stand(o,p,x,y):                              # tall floor stand
    for k in range(3):
        a=2*pi*k/3+pi/2; o.tube([(x+.02*math.cos(a),y+.02*math.sin(a),.17),(x+.10*math.cos(a),y+.10*math.sin(a),.12),(x+.17*math.cos(a),y+.17*math.sin(a),.035),(x+.20*math.cos(a),y+.20*math.sin(a),.02)],.013,'wood_table',6)
    o.lathe([(0,.10),(.026,.10),(.030,.16),(.018,.20),(.015,.70),(.024,.72),(.024,.76),(.015,.78),(.014,1.16),(.030,1.20),(.036,1.23),(.075,1.25),(.078,1.262),(0,1.262)],'wood_table',(x,y,0),16)
    r=.020;h=.17;zt=1.262
    p.lathe([(r*1.05,0),(r,h*.3),(r,h-.005),(r*.85,h),(0,h-.008)],'wax',(x,y,zt),16); p.tube([(x,y,zt+h-.01),(x,y,zt+h+.010)],.0013,'iron',4); FLAMES.append((x,y,zt+h+.012,1.0))
for s in(-1,1): stand(props,props,s*1.12,4.66)
# ------------------------------------------------------------------ incense burner
BZ=TZ; BX,BY=0,TY-.02
props.lathe([(0,.075),(.050,.076),(.092,.090),(.118,.120),(.124,.150),(.116,.182),(.104,.200),(.108,.212),(.128,.222),(.130,.232),(.122,.234),(.108,.226),(.098,.214)],'bronze',(BX,BY,BZ),34)
props.lathe([(.100,.216),(.070,.222),(.035,.226),(0,.227)],'ash',(BX,BY,BZ),24)
for k in range(3):
    a=2*pi*k/3-pi/2; props.lathe([(0,0),(.012,0),(.015,.012),(.012,.03),(.018,.06),(.030,.095),(.022,.115),(0,.12)],'bronze',(BX+.078*math.cos(a),BY+.078*math.sin(a),BZ),12)
for s in(-1,1): props.tube([(BX+s*.112,BY-.028,BZ+.215),(BX+s*.140,BY-.030,BZ+.235),(BX+s*.150,BY-.026,BZ+.285),(BX+s*.150,BY,BZ+.300),(BX+s*.150,BY+.026,BZ+.285),(BX+s*.140,BY+.030,BZ+.235),(BX+s*.112,BY+.028,BZ+.215)],.0085,'bronze',7)
for k in range(17):                              # stubs of earlier incense
    a=rnd.random()*2*pi; r=.082*math.sqrt(rnd.random()); x,y=BX+r*math.cos(a),BY+r*math.sin(a)
    if abs(x)<.03 and y<BY+.03 and y>BY-.05: continue
    l=.022+.05*rnd.random(); props.tube([(x,y,BZ+.215),(x+.006*rnd.uniform(-1,1),y+.006*rnd.uniform(-1,1),BZ+.224+l)],.00125,'incense',4)
EMP['ash']=(BX,BY-.018,BZ+.226)
# ------------------------------------------------------------------ vases of white chrysanthemums
def mum(o,c,r,dirv,mat='petal',layers=((19,1.0,1.38),(17,.88,1.10),(15,.74,.82),(12,.58,.54),(8,.42,.26)),wd=.125,cup=.9):
    d=Vector(dirv).normalized(); q=d.to_track_quat('Z','Y').to_matrix(); R=np.array(q); c=np.array(c,float)
    for li,(n,L,t0) in enumerate(layers):
        for i in range(n):
            a=2*pi*(i+.5*li+.25*rnd.random())/n; ca,sa=math.cos(a),math.sin(a); t=t0+rnd.uniform(-.09,.09); l=r*L*rnd.uniform(.92,1.06); w=r*wd*(1.05-.1*li)
            def f(u,v,ca=ca,sa=sa,t=t,l=l,w=w):
                th=t-.62*v*v; rr=l*v*math.sin(th)+.02*r; zz=l*v*math.cos(th)*.92+.04*r*li; ww=(u-.5)*2*w*(math.sin(pi*min(1,.10+.82*v))**.7); k=cup*w*(2*u-1)**2
                return R@V3(ca*rr-sa*ww-ca*0*k,sa*rr+ca*ww,zz+k)+c
            o.grid(f,2,3,mat if li<3 else mat)
    o.ball(c+np.array(d)*r*.08,r*.13,'petalin' if mat=='petal' else mat,8,5)
def leaf3(o,p,d,L,mat='leaf'):
    d=Vector(d).normalized(); q=np.array(d.to_track_quat('Y','Z').to_matrix()); p=np.array(p,float)
    def f(u,v):
        w=(u-.5)*L*.46*(math.sin(pi*(v**.8))**.8)*(1+.22*math.sin(v*22)); return q@V3(w,L*v,.10*L*(2*u-1)**2-.25*L*v*v)+p
    o.grid(f,2,5,mat)
def vase(o,p,x,y,z,seed):
    r_=random.Random(seed)
    prof=[(0,0),(.042,0),(.046,.006),(.040,.016),(.052,.05),(.072,.095),(.078,.130),(.066,.170),(.040,.200),(.030,.225),(.034,.250),(.048,.272),(.050,.276),(.044,.274),(.030,.25)]
    mats=['porcelain','cobalt','porcelain','porcelain','porcelain','cobalt','porcelain','porcelain','cobalt','porcelain','porcelain','cobalt','porcelain','porcelain']
    p.lathe(prof,'porcelain',(x,y,z),24,mats=mats); top=np.array((x,y,z+.265))
    hs=[(0,-.02,.235,.075),(-.095,-.03,.190,.066),(.090,-.035,.180,.068),(-.045,-.075,.120,.064),(.055,-.080,.105,.060),(-.115,.01,.095,.056),(.118,.01,.105,.056),(.02,.05,.285,.060),(-.06,.05,.265,.056)]
    for dx,dy,dz,r in hs:
        c=top+V3(dx+r_.uniform(-.008,.008),dy,dz); d=(dx*3.2+r_.uniform(-.1,.1),dy*4-.55,.75)
        mum(o,c,r,d); m=(top+c)/2+V3(-dx*.12,-dy*.1,.02); p.tube([top+V3(dx*.12,dy*.1,-.03),m,c-np.array(Vector(d).normalized())*r*.05],.0032,'stem',5)
        for k in range(2): leaf3(o,m+V3(0,0,-.03+.05*k),(dx*2+r_.uniform(-1,1),-.5+r_.uniform(-.5,.4),.25),.07+.02*r_.random())
for s in(-1,1): vase(flo,props,s*.86,AY-.03,AZ,3+s)
# ------------------------------------------------------------------ offerings
def dish(o,x,y,z,r=.088,h=.045):
    o.lathe([(0,0),(r*.46,0),(r*.48,.004),(r*.36,.010),(r*.34,h*.6),(r*.6,h*.82),(r*.98,h*1.12),(r,h*1.18),(r*.96,h*1.16),(r*.55,h*.98),(0,h*.94)],'porcelain',(x,y,z),24)
def oranges(o,x,y,z):
    dish(o,x,y,z); b=z+.044; r=.0355
    for a in range(4): o.ball((x+.043*math.cos(a*pi/2+.5),y+.043*math.sin(a*pi/2+.5),b+r*.98),r,'orange',14,9,.92)
    o.ball((x+.002,y,b+r*2.45),r,'orange',14,9,.92); o.tube([(x+.002,y,b+r*3.35),(x+.004,y+.001,b+r*3.62)],.0018,'stem',4); leaf3(o,(x+.003,y,b+r*3.5),(.8,-.5,.2),.045)
def apples(o,x,y,z):
    dish(o,x,y,z); b=z+.044; r=.037
    pr=lambda k:(r*math.sin(pi*k/12)*(1+.10*math.cos(pi*k/12)),-r*.92*math.cos(pi*k/12)-(.010*math.exp(-((12-k)/1.3)**2)))
    for i,(dx,dy,dz) in enumerate(((-.04,-.024,0),(.04,-.024,0),(0,.045,0),(0,0,.056))):
        o.lathe([pr(k) for k in range(13)],'apple',(x+dx,y+dy,b+r*.94+dz),16); o.tube([(x+dx,y+dy,b+r*1.7+dz),(x+dx+.006,y+dy,b+r*2.08+dz)],.0013,'stem',4)
oranges(props,-.335,TY+.18,TZ); apples(props,.335,TY+.18,TZ)
# three tea cups on a small tray, front and centre
props.box((0,TY-.300,TZ+.007),(.255,.098,.014),'wood_table',ch=.004)
for i in(-1,0,1):
    x=i*.078; props.lathe([(0,0),(.013,0),(.014,.003),(.012,.006),(.022,.018),(.0285,.036),(.0292,.040),(.0275,.040),(.021,.020),(0,.010)],'porcelain',(x,TY-.300,TZ+.014),20); EMP[f'cup{i+1}']=(x,TY-.300,TZ+.014)
# wooden fish on the left, bronze bowl on the right
def pad(o,x,y,z,r): o.lathe([(0,0),(r*.80,0),(r,.010),(r*1.02,.020),(r*.92,.030),(r*.60,.033),(0,.030)],'indigo',(x,y,z),24)
pad(props,-.365,TY-.175,TZ,.075); pad(props,.365,TY-.175,TZ,.080)
mf=(-.365,TY-.175,TZ+.030)
props.lathe([(0,0),(.030,.004),(.052,.018),(.060,.036),(.055,.056),(.036,.072),(.014,.080),(0,.081)],'wood_table',mf,24,squash=(1.05,.92))
props.box((mf[0],mf[1]-.030,mf[2]+.032),(.094,.050,.0065),'iron',seg=4); props.ball((mf[0]+.034,mf[1]-.036,mf[2]+.052),.007,'iron',8,6); props.ball((mf[0]-.034,mf[1]-.036,mf[2]+.052),.007,'iron',8,6)
props.tube([(mf[0]+.030*math.cos(a),mf[1]+.012,mf[2]+.074+.024*math.sin(a)) for a in np.linspace(.05*pi,.95*pi,9)],.0065,'wood_table',7)
for k,(rz,rr) in enumerate(((.050,.0560),(.058,.0500),(.0655,.0425))):
    for j in range(9-k):
        a=pi*(1.12+.76*(j+.5)/(9-k)); c=(mf[0]+rr*1.05*math.cos(a),mf[1]+rr*.92*math.sin(a),mf[2]+rz); props.tube([(c[0]+.0052*math.cos(b)*-math.sin(a),c[1]+.0052*math.cos(b)*math.cos(a),c[2]-.0045*math.sin(b)) for b in np.linspace(0,pi,6)],.0007,'gold',4)
props.tube([(mf[0]-.07,mf[1]-.105,TZ+.010),(mf[0]+.09,mf[1]-.095,TZ+.010)],.0042,'wood_table',6); props.ball((mf[0]+.095,mf[1]-.0945,TZ+.013),.0125,'wood_table',12,8)
bw=(.365,TY-.175,TZ+.031)
props.lathe([(0,0),(.030,.001),(.050,.012),(.062,.032),(.066,.058),(.064,.076),(.067,.082),(.0635,.083),(.060,.076),(.061,.056),(.056,.032),(.044,.016),(0,.010)],'bronze',bw,30)
props.tube([(bw[0]-.075,bw[1]-.108,TZ+.011),(bw[0]+.085,bw[1]-.100,TZ+.011)],.0052,'wood_table',6,r1=.0068)
EMP['fish']=(mf[0],mf[1],mf[2]+.04); EMP['bowl']=(bw[0],bw[1],bw[2]+.045)
# ------------------------------------------------------------------ white cloth
def rosette(o,c,r):
    mum(o,c,r,(0,-1,.05),mat='cloth',layers=((13,1.0,1.42),(12,.92,1.16),(11,.78,.88),(9,.60,.56),(6,.40,.24)),wd=.27,cup=.5)
def tail(o,x,y,z,L,w,lean,ph):
    def f(u,v):
        k=1-v; return (x+lean*k**1.3+(u-.5)*w*(.35+.85*k**.6),y-.014-.016*math.sin(u*2*pi*2.2+ph)*(.3+k)-.006*k,z-L*k-(.05*(u if lean>0 else 1-u))*k)
    o.grid(f,12,14,'cloth',uvs=(w,L))
def swag(o,x0,x1,z,drop,y,folds=5,d0=.05):
    def f(u,v):
        k=1-v; s=d0+drop*k; c=4*u*(1-u); zz=z-s*c-(1-abs(2*u-1))*.0-.02*k*(1-c); 
        yy=y-.020-.030*math.sin(k*pi*folds*1.0+.3)*(.35+.65*c)*(.6+.4*k)-.03*c*k
        zz-=.075*k*(1-c)
        return (x0+(x1-x0)*(u+.03*math.sin(2*pi*u)*0),yy,zz)
    o.grid(f,30,26,'cloth',uvs=(abs(x1-x0)*1.1,drop*1.5))
SZ=2.765; SY=5.33
for s in(-1,1): swag(cloth,(0 if s>0 else -1.30),(1.30 if s>0 else 0),SZ,.17,SY)
rosette(cloth,(0,SY-.055,SZ-.015),.118)
for s in(-1,1):
    rosette(cloth,(s*1.27,SY-.055,SZ-.02),.088); tail(cloth,s*.045,SY-.03,SZ-.05,.30,.12,s*.10,s*1.2)
def curtain(o,s,x0,x1,z0,z1,y,tie):
    n=6.5
    def f(u,v):
        z=z0+(z1-z0)*v; t=(z-tie)
        g=.30+.70*(1/(1+math.exp(-(t-.42)*5.2))) if t>0 else .30+.34*(1-math.exp(t*2.6))
        xo=x1 if s>0 else x0; a=x0+(x1-x0)*u; x=xo+(a-xo)*g
        am=.030*(.75+.5*g)+.010; y_=y-am*math.sin(u*2*pi*n+.8*math.sin(v*3))-.03*math.exp(-(t/.12)**2)*0-.02*(1-g)
        return (x,y_,z-.055*math.sin(pi*(abs(a-xo)/(x1-x0)))*max(0,1-abs(t-.35)/.8)*0)
    o.grid(f,64,30,'cloth',uvs=((x1-x0)*1.6,z1-z0),flip=False)
    xc=(x1 if s>0 else x0)-s*.30*(x1-x0)/2; o.tube([(xc+.105*math.cos(a),y-.012+.050*math.sin(a),tie+.012*math.cos(a)*s) for a in np.linspace(0,2*pi,19)[:-1]],.011,'cloth',7,closed=True)
curtain(cloth,-1,-1.40,-.86,.12,2.92,5.30,1.42); curtain(cloth,1,.86,1.40,.12,2.92,5.30,1.42)
# ------------------------------------------------------------------ kneeling mat, brazier, paper money
props.lathe([(0,.0),(.24,.0),(.285,.02),(.30,.055),(.285,.092),(.25,.106),(.12,.100),(0,.098)],'straw',(0,3.02,0),40)
for k in range(7): 
    rr=.27-.034*k; props.lathe([(rr+.017,.098),(rr+.010,.109),(rr-.004,.111),(rr-.017,.099)],'straw',(0,3.02,0),40)
BR=(.74,2.86)
props.lathe([(0,.100),(.15,.104),(.200,.150),(.218,.230),(.225,.300),(.240,.306),(.240,.318),(.214,.318),(.206,.24),(.188,.17),(0,.150)],'iron',(BR[0],BR[1],0),34)
for k in range(3):
    a=2*pi*k/3+.5; props.tube([(BR[0]+.16*math.cos(a),BR[1]+.16*math.sin(a),.14),(BR[0]+.20*math.cos(a),BR[1]+.20*math.sin(a),.05),(BR[0]+.215*math.cos(a),BR[1]+.215*math.sin(a),0)],.013,'iron',6)
props.lathe([(.196,.198),(.13,.212),(.06,.206),(0,.215)],'ember',(BR[0],BR[1],0),28)
EMP['brazier']=(BR[0],BR[1],.215)
# low stool with bundled paper money
sx,sy=1.18,2.72
props.box((sx,sy,.235),(.36,.26,.03),'wood_table',ch=.005)
for a in(-1,1):
    for b in(-1,1): props.box((sx+a*.15,sy+b*.10,.11),(.03,.03,.22),'wood_table')
for i,(dx,dy,h,rz) in enumerate(((-.075,.0,.075,.05),(.085,.01,.055,-.12),(-.07,.0,.0,0))):
    if h: props.box((sx+dx,sy+dy,.25+h/2),(.125,.165,h),'joss',rot=(0,0,rz)); props.box((sx+dx,sy+dy,.25+h/2),(.128,.018,h+.003),'cord',rot=(0,0,rz))
# ------------------------------------------------------------------ side aisles: chairs and hanging scrolls (seen on wide screens)
def chair(o,x,y,rz):
    R=np.array(Euler((0,0,rz)).to_matrix())
    def b(c,s,ch=.004): o.box(R@V3(*c)+V3(x,y,0),s,'wood_table',ch=ch,rot=(0,0,rz))
    for a in(-1,1): 
        b((a*.26,-.20,.33),(.036,.036,.66)); b((a*.26,.20,.52),(.036,.036,1.04)); b((a*.27,0,.68),(.034,.46,.030)); b((a*.26,0,.12),(.024,.38,.03))
    b((0,0,.47),(.58,.46,.035),.008); b((0,-.2,.42),(.50,.024,.07)); b((0,.2,1.05),(.62,.035,.05),.008); b((0,.2,.77),(.15,.018,.55)); b((0,-.2,.10),(.50,.024,.034))
for s in(-1,1):
    chair(room,s*2.55,3.15,-s*pi/2); chair(room,s*2.55,4.45,-s*pi/2)
    x=s*2.6; room.box((x,3.80,.70),(.42,.42,.03),'wood_table',ch=.006)
    for a in(-1,1):
        for b in(-1,1): room.box((x+a*.17,3.80+b*.17,.34),(.032,.032,.68),'wood_table')
    hero.box((s*2.3,BACK-.035,2.05),(.50,.008,1.55),'scroll'); hero.box((s*2.3,BACK-.045,2.84),(.60,.022,.022),'wood_table'); hero.box((s*2.3,BACK-.045,1.27),(.60,.03,.03),'wood_table')
# ------------------------------------------------------------------ lanterns
def lantern(o,p,x,y,z,r=.185,h=.40):
    n=14; prof=[]
    for k in range(n+1):
        t=k/n; prof.append((r*(math.sin(pi*(.17+.66*t))**.62),-h/2+h*t))
    V=[];U=[];seg=36
    for k,(rr,zz) in enumerate(prof):
        for i in range(seg+1):
            a=2*pi*i/seg-pi/2-pi*.25; V.append((x+rr*math.cos(a),y+rr*math.sin(a),z+zz)); U.append((i/seg*2,k/n))   # the character repeats front and back
    F=[(k*(seg+1)+i,k*(seg+1)+i+1,(k+1)*(seg+1)+i+1,(k+1)*(seg+1)+i) for k in range(n) for i in range(seg)]
    o.add(V,F,'lantern',uv=U,smooth=True)
    for zz,s in((-h/2,-1),(h/2,1)):
        rr=prof[0][0]; p.lathe([(rr*.55,s*.0),(rr*1.06,s*.0),(rr*1.10,s*.012),(rr*1.02,s*.030),(rr*.70,s*.034),(rr*.50,s*.030)],'wood_table',(x,y,z+zz),24)
    p.tube([(x,y,z+h/2+.02),(x,y,z+h/2+.14)],.004,'iron',5)
    LAMPS.append((x,y,z))
def tassel(p,x,y,z,L=.24):
    p.tube([(x,y,z),(x,y,z-.05)],.003,'cloth',5); p.ball((x,y,z-.062),.014,'cloth',10,7); p.lathe([(.006,0),(.014,-.012),(.017,-.05),(.021,-L),(0,-L)],'cloth',(x,y,z-.07),14)
for s in(-1,1):
    lantern(lan,fbars,s*.77,-.62,2.72); tassel(fbars,s*.77,-.62,2.72-.23); fbars.tube([(s*.77,-.62,3.05),(s*.77,-.62,3.98)],.004,'iron',5)
    lantern(lan,props,s*1.98,3.85,2.62); tassel(props,s*1.98,3.85,2.62-.23); props.tube([(s*1.98,3.85,2.95),(s*1.98,3.85,3.95)],.004,'iron',5)
# the notice pasted beside the door
M('notice').quad((LW+.20,-.040,1.62),.150,.42,'txt_notice',rot=(0,math.radians(-1.2),0),nu=1,nv=2)
