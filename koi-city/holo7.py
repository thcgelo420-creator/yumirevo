# usage: python holo7.py   — how close the koi (and the small second koi) come to each hologram of layout6.HOLO, over a whole loop. The koi's body is about 15 m thick and its fins hang lower, so anything under 12 m from its middle line is flagged.
import math, numpy as np, layout6 as LY
from PIL import Image
def path(a,cx=16,cy=132,rx=88,ry=66,z0=150,tilt=10,dip=55,ln=120): return np.stack([cx+rx*np.cos(a),cy-ry*np.sin(a),z0+tilt*np.cos(a)-dip*np.sin(a)+ln*.04*np.sin(a*2+.8)],-1)
A=np.linspace(0,2*math.pi,720); K1=path(A); K2=path(A,-95,235,-64,52,222,-10,16,66)
for h in LY.HOLO:
    c=np.array(h['at'],float)
    if 'rings' in h: pts=c[None]; r=h['rings']*1.3
    elif h.get('kind')=='veil': q=math.radians(h.get('ang',0.)); pts=np.array([c+np.array([i*math.cos(q),i*math.sin(q),j]) for i in np.linspace(-h['w']/2-6,h['w']/2+6,9) for j in np.linspace(0,h['hgt'],9)]); r=0       # V9: the sheet of mist (and where the wind carries it)
    elif h.get('kind')=='willow': pts=np.array([c+np.array([0,0,j]) for j in np.linspace(h['zmin']-c[2],h['ht']+7,9)]); r=h['R']                                   # V9: the willow's crown and strands
    elif h.get('kind')=='jelly': R=h['w']/2; pts=np.array([c+np.array([0,0,-R*t]) for t in np.linspace(0,3.2,9)]); r=R       # the bell and what trails under it
    else:
        n=np.array([0,0,2.2])-c; n/=np.linalg.norm(n); u=np.array([-n[1],n[0],0]); u/=np.linalg.norm(u); v=np.cross(n,u)
        if 'r' in h: a=b=h['r']
        else: w,hh=Image.open(f"gen/{h['tex']}.png").size; a=h['w']/2; b=a*hh/w
        g=np.linspace(-1,1,9); pts=np.array([c+u*a*i+v*b*j for i in g for j in g]); r=0
    d1=np.linalg.norm(K1[:,None]-pts[None],axis=-1).min()-r; d2=np.linalg.norm(K2[:,None]-pts[None],axis=-1).min()-r
    print(h['name'].ljust(12),'at',tuple(round(float(x),1) for x in c),'koi',round(float(d1),1),'m   small koi',round(float(d2),1),'m','' if min(d1,d2)>12 else '  <-- TOO CLOSE')
