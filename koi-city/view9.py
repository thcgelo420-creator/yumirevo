# helpers for planning V9 from numbers: where a world point lands in the 1920x1080 frame (the inverse of layout6.at), and how far up the view axis it is
import math
RX=math.radians(123); RZ=math.radians(-3); CAM=(0.,0.,2.2)
def proj(p):
    """world point -> (px, py, depth along the view axis in metres)"""
    x,y,z=p[0]-CAM[0],p[1]-CAM[1],p[2]-CAM[2]
    x,y=x*math.cos(-RZ)-y*math.sin(-RZ),x*math.sin(-RZ)+y*math.cos(-RZ)            # undo the turn
    y,z=y*math.cos(-RX)-z*math.sin(-RX),y*math.sin(-RX)+z*math.cos(-RX)            # undo the tilt
    return (round((x/-z+1)*960,1),round((1-(y/-z)/.5625)*540,1),round(-z,1))
if __name__=='__main__':
    import layout6 as LY
    print('at(400,300,52)',LY.at(400,300,52),'->',proj(LY.at(400,300,52)))
    for c in LY.CLUSTERS:
        sg=1 if c['side']=='L' else -1; off=0.; ys=c['y0']+LY.E
        for i,s in enumerate(c['shafts']):
            xa=c['xf']-sg*s['dy']; xb=xa-sg*s['d']; H=s['n']*c['fl']; y0=ys+off-(LY.E if i==0 else 0); y1=ys+off+s['l']; off+=s['l']
            print(c['name'],i,'floors',s['n'],'H %.0f'%H,'x %.1f..%.1f y %.1f..%.1f'%(xa,xb,y0,y1),'roof corners px:',[proj((x,y,H))[:2] for x in (xa,xb) for y in (y0,y1)])
