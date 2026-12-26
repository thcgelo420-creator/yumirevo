# V5 side artwork: a wordless pink ring band (the centre's ring_pink carries type; the sides stay without words). Seamless in U.
import numpy as np
from screens import to_img, OUT
TAU=6.2831853
def ring(name,w=2048,h=64,col=(1.,.10,.40)):
    u=np.arange(w,dtype=np.float32)[None,:]/w; v=(np.arange(h,dtype=np.float32)[:,None]+.5)/h
    core=np.exp(-((v-.5)/.2)**2)                                             # a brighter line through the middle of the band
    swell=.82+.12*np.sin(u*TAU*3+1.)+.06*np.sin(u*TAU*11+4.)                 # slow swells so it reads as light, not paint
    a=np.array(col,np.float32)*(.62+.38*core)[:,:,None]*swell[:,:,None]+np.array((1.,.75,.85),np.float32)*(core**3*.22)[:,:,None]*swell[:,:,None]
    to_img(a).save(f'{OUT}/{name}.png'); print(name,(w,h))
if __name__=='__main__':
    ring('ring_s5')
    # water for the round side towers: no type, drawn at the drum's real proportions (about 4:1) so nothing is stretched
    import screens2 as S2
    for n,seed,tiles,pink in (('ws_a',21,(5,2),(1.,.12,.42)),('ws_b',22,(4,2),(1.,.10,.36)),('ws_c',23,(5,2),(.9,.14,.55))): S2.wrap(n,4096,1024,seed,[(0,1)],[],tiles=tiles,pink=pink)
