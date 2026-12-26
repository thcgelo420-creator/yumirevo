# usage: python plan9.py picture.jpg out.jpg   — draws the shoal's loop (web/app.js: SHOALPTS) over a 1920x1080 still, a dot every 20 m with its arc length, and prints how close it comes to the koi's line
import sys, re, math, json, numpy as np
from PIL import Image, ImageDraw
from view9 import proj
src=open('web/app.js').read(); m=re.search(r"window\.SHOALPTS \|\| (\[\[.*?\]\])",src); P=np.array(json.loads(m.group(1)),float)
def cr(P,n=60,alpha=.5):
    """closed centripetal Catmull-Rom, as three.js draws it"""
    out=[]; N=len(P)
    for i in range(N):
        p0,p1,p2,p3=P[(i-1)%N],P[i],P[(i+1)%N],P[(i+2)%N]; t0=0.; t1=t0+np.linalg.norm(p1-p0)**alpha; t2=t1+np.linalg.norm(p2-p1)**alpha; t3=t2+np.linalg.norm(p3-p2)**alpha
        for t in np.linspace(t1,t2,n,endpoint=False):
            A1=(t1-t)/(t1-t0)*p0+(t-t0)/(t1-t0)*p1; A2=(t2-t)/(t2-t1)*p1+(t-t1)/(t2-t1)*p2; A3=(t3-t)/(t3-t2)*p2+(t-t2)/(t3-t2)*p3
            B1=(t2-t)/(t2-t0)*A1+(t-t0)/(t2-t0)*A2; B2=(t3-t)/(t3-t1)*A2+(t-t1)/(t3-t1)*A3; out.append((t2-t)/(t2-t1)*B1+(t-t1)/(t2-t1)*B2)
    return np.array(out)
C=cr(P); d=np.linalg.norm(np.diff(np.vstack([C,C[:1]]),axis=0),axis=1); s=np.concatenate([[0],np.cumsum(d)]); print('loop %.0f m'%s[-1])
im=Image.open(sys.argv[1]).convert('RGB'); dr=ImageDraw.Draw(im); px=[proj(c) for c in C]
for a,b in zip(px,px[1:]+px[:1]): dr.line([a[:2],b[:2]],fill=(255,230,60),width=2)
nx=0.
for k,c in enumerate(C):
    if s[k]>=nx: x,y,z=px[k]; dr.ellipse([x-5,y-5,x+5,y+5],fill=(255,80,80)); dr.text((x+7,y-6),'%d m, z %d'%(s[k],c[2]),fill=(255,255,255)); nx+=20.
im.save(sys.argv[2],quality=90)
def path(a,cx=16,cy=132,rx=88,ry=66,z0=150,tilt=10,dip=55,ln=120): return np.stack([cx+rx*np.cos(a),cy-ry*np.sin(a),z0+tilt*np.cos(a)-dip*np.sin(a)+ln*.04*np.sin(a*2+.8)],-1)
K=path(np.linspace(0,2*math.pi,720)); dd=np.linalg.norm(C[:,None]-K[None],axis=-1); i=np.unravel_index(dd.argmin(),dd.shape); print('nearest to the koi line: %.1f m at s=%.0f'%(dd.min(),s[i[0]]),np.round(C[i[0]],0))
import layout6 as LY
for (tx,ty,tr) in [(16,132,33),(-95,235,27),(118,250,24),(-250,420,36),(250,430,32)]+[(d['x'],d['y'],d['R']) for d in LY.DRUMS]:
    g=np.hypot(C[:,0]-tx,C[:,1]-ty)-tr
    if g.min()<6: print('TOO CLOSE TO THE ROUND TOWER at',(tx,ty),'%.1f m at s=%.0f'%(g.min(),s[:-1][g.argmin()]))
for b in LY.boxes():
    n,xc,yc,sx,sy,H=b; ins=(abs(C[:,0]-xc)<sx/2+1.5)&(abs(C[:,1]-yc)<sy/2+1.5)&(C[:,2]<H+1.5)
    if ins.any(): print('THROUGH A BUILDING at s=%.0f..%.0f'%(s[:-1][ins].min(),s[:-1][ins].max()),b)
