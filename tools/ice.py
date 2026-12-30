import random, math
def _clip(poly,a,b,c):
    """keep the part of poly where a*x+b*y<=c"""
    out=[]
    for i in range(len(poly)):
        p,q=poly[i],poly[(i+1)%len(poly)]; dp=a*p[0]+b*p[1]-c; dq=a*q[0]+b*q[1]-c
        if dp<=0: out.append(p)
        if dp*dq<0:
            t=dp/(dp-dq); out.append((p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])))
    return out
def voronoi_edges(seed,n,asp):
    """ice-crack lattice: Voronoi cell edges in the unit square"""
    r=random.Random(seed); P=[]
    for _ in range(4000):
        p=(r.random()*asp,r.random())
        if all(math.dist(p,q)>.62*math.sqrt(asp/n) for q in P): P.append(p)
        if len(P)>=n: break
    E={}
    for i,p in enumerate(P):
        poly=[(0,0),(asp,0),(asp,1),(0,1)]
        for j,q in enumerate(P):
            if i!=j: a,b=q[0]-p[0],q[1]-p[1]; poly=_clip(poly,a,b,(q[0]**2+q[1]**2-p[0]**2-p[1]**2)/2)
        for k in range(len(poly)):
            a,b=poly[k],poly[(k+1)%len(poly)]
            if (abs(a[0]-b[0])<1e-9 and (a[0]<1e-9 or a[0]>asp-1e-9)) or (abs(a[1]-b[1])<1e-9 and (a[1]<1e-9 or a[1]>1-1e-9)): continue
            K=tuple(sorted(((round(a[0]/asp,4),round(a[1],4)),(round(b[0]/asp,4),round(b[1],4))))); E[K]=K
    return list(E)
