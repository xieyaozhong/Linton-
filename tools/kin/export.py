"""kin.npz -> kin.bin: five kneeling figures with the hall's light on them, seen from a left and a right seat"""
import os,sys; HERE=os.path.dirname(os.path.abspath(__file__)); TOOLS=os.path.dirname(HERE); WORK=os.path.join(TOOLS,'work','kin'); os.makedirs(WORK,exist_ok=True); os.chdir(WORK); sys.path[:0]=[HERE,TOOLS]
import numpy as np,json,struct,gzip,sys,os
DST=os.path.join(os.path.dirname(TOOLS),'assets','kin.bin'); Z=np.load('kin.npz'); K={'base':.10,'candle':.22,'fire':.14}; S=20000.; blob=bytearray(); parts={}
def enc(L,k): L=np.maximum(L,0); return (np.sqrt(L/(L+k))*255+.5).clip(0,255).astype(np.uint8)
def put(a):
    while len(blob)%4: blob.append(0)
    o=len(blob); blob.extend(a.tobytes()); return o
pad=lambda a:np.concatenate([a,np.zeros((len(a),1),a.dtype)],1)
for n in('base','zan','ji','chang','lao','tong'):
    v,f,t,nn=[Z[f'{n}|{k}'] for k in 'vftn']
    # triangles in an order that is kind to the vertex cache, vertices by first use
    o=np.lexsort((np.round(v[f].mean(1)[:,0],2),np.round(v[f].mean(1)[:,2],2))); f=f[o]; u,i=np.unique(f.ravel(),return_index=True); r=np.argsort(i); m=np.empty(len(v),np.int64); m[u[r]]=np.arange(len(u)); k=u[r]; f=m[f]; v,t,nn=v[k],t[k],nn[k]
    p={'n':len(v),'i':f.size,'pos':put(np.concatenate([np.rint(v*S).clip(-32767,32767).astype(np.int16),t[:,None].astype(np.int16)],1)),'nor':put(pad(np.rint(nn*127).astype(np.int8))),'ix':put(f.astype(np.uint16)),'l':[[put(pad(enc(Z[f'{n}|{g}{s}'][k],K[g]))) for g in('base','candle','fire')] for s in(0,1)]}; parts[n]=p
hd=json.dumps({'S':S,'parts':parts,'slots':Z['slots'].tolist(),'gain':Z['gain'].round(3).tolist()},separators=(',',':')).encode()
while len(hd)%4: hd+=b' '
raw=struct.pack('<I',len(hd))+hd+bytes(blob); gz=gzip.compress(raw,9); open(DST,'wb').write(gz); print(DST,'raw %d KB, gz %d KB'%(len(raw)//1024,len(gz)//1024),{k:(p['n'],p['i']//3) for k,p in parts.items()})
