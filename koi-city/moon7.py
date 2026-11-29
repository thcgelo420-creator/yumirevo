# V7: the real moon for the page's sky (the user after the 90% rough: "i dont like the holo or fake moon, i want a real one that blends in with the sky").
# Source: tex/moon_lroc_color_1k.jpg = NASA Scientific Visualization Studio, CGI Moon Kit (svs.gsfc.nasa.gov/4720), the Lunar Reconnaissance Orbiter camera's colour map
# of the whole Moon, centred on 0 degrees longitude. Public domain.
# This wraps the map on a sphere, looks at the near side, and lights it as the sun lights the Moon (it has no dark rim when full: Lommel-Seeliger, not Lambert),
# a little past half so there is a soft terminator. Black where there is no light: the page lets the sky show there, so the dark part is sky, as it is in life.
#   python moon7.py   -> web/assets/moon.webp (512 px; t6.sh and final6.sh copy it beside the layers, like koi.webp)
import numpy as np, math, os
from PIL import Image
R=os.path.dirname(os.path.abspath(__file__)); N=512; S=3; n=N*S
src=np.asarray(Image.open(f'{R}/tex/moon_lroc_color_1k.jpg').convert('RGB'),np.float32)/255.; h,w=src.shape[:2]
y,x=np.mgrid[0:n,0:n].astype(np.float32); x=(x+.5)/n*2-1; y=1-(y+.5)/n*2; r2=x*x+y*y; inside=r2<1; z=np.sqrt(np.clip(1-r2,0,1))
tilt=math.radians(-24); xr=x*math.cos(tilt)-y*math.sin(tilt); yr=x*math.sin(tilt)+y*math.cos(tilt)          # the face is turned a little, as it is when the Moon stands low
lon=np.arctan2(xr,z); lat=np.arcsin(np.clip(yr,-1,1)); u=((lon/(2*math.pi)+.5)*w)%w; v=np.clip((.5-lat/math.pi)*h,0,h-1.001)
u0=np.floor(u).astype(int)%w; u1=(u0+1)%w; v0=np.floor(v).astype(int); v1=np.minimum(v0+1,h-1); fu=(u-np.floor(u))[...,None]; fv=(v-v0)[...,None]
alb=(src[v0,u0]*(1-fu)+src[v0,u1]*fu)*(1-fv)+(src[v1,u0]*(1-fu)+src[v1,u1]*fu)*fv
g=alb.mean(-1,keepdims=True); alb=g+(alb-g)*.5; alb=np.clip((alb-.06)/.7,0,1)**1.25                                    # greyer, and the seas a little darker, so they read when the disc is small
a=math.radians(54); t=math.radians(-32); L=np.array([math.sin(a)*math.cos(t),math.sin(a)*math.sin(t),math.cos(a)],np.float32)
mu0=np.clip(x*L[0]+y*L[1]+z*L[2],0,1); lit=2*mu0/(mu0+z+1e-4); lit=np.clip(lit,0,1.08)*.86*np.clip(mu0/.07,0,1)             # the last term softens the terminator
img=np.clip(alb*lit[...,None],0,1)*inside[...,None]
Image.fromarray((img*255).astype(np.uint8)).resize((N,N),Image.LANCZOS).save(f'{R}/web/assets/moon.webp',quality=92,method=6); print('web/assets/moon.webp')
