# usage: python willow10.py   — V10: the willow of light, planned once and used twice. plan(h) lays out the trunk, the limbs, the twigs, every hanging string and every lamp
# from layout6.WILLOW; cyb6.willow10 builds the trunk and the limbs from it (Blender), and this script writes web/assets/willow.json, from which the page draws every lamp
# as a point of light and lets the strings swing (app.js). So the tree in the plate and the lamps on the page always agree.
#   (V9 built the strings as geometry: at 80 m they are thinner than a pixel and came out as dotted lines.)
import math, random, json, os
TAU=2*math.pi; COL=[(.72,.9,1.),(.2,.92,.85),(.3,.55,1.)]; CW=[6,3,2]          # white, teal, blue: one colour to a string
def plan(h):
    r=random.Random(h['name']+'10'); bx,by,bz=h['at']; R=h['R']; Ht=h['ht']; zmin=h['zmin']; lean=h.get('lean',(-1.6,-1.2)); rb=h['roofbox']; wind=h.get('wind',(-.5,.2))
    T=[(bx+lean[0]*(i/6)**1.6+.3*math.sin(i*1.3),by+lean[1]*(i/6)**1.6+.3*math.cos(i*1.7),bz+Ht*i/6) for i in range(7)]
    limbs=[dict(pts=T,r0=.62,r1=.36,col=0,gap=.16,pitch=.6)]; hang=[]; nl=int(h.get('limbs',10))
    for k in range(nl):
        az=TAU*k/nl+r.uniform(-.22,.22); Rk=R*r.uniform(.62,1.); A=R*r.uniform(.5,.85); s0=T[r.choice([3,4,5,5,6,6])]; bend=.3*math.sin(k*2.1); P=[]
        for i in range(11):
            s=i/10; P.append((s0[0]+math.cos(az+bend*s)*Rk*s**.9,s0[1]+math.sin(az+bend*s)*Rk*s**.9,s0[2]+A*(2.5*s-2.9*s*s)))          # up, over, and down again past where it began
        limbs.append(dict(pts=P,r0=.32,r1=.08,col=r.choices(range(3),CW)[0],gap=.3,pitch=.6)); hang+=[(P[i],az,i/10) for i in range(3,11)]
        for j in range(int(h.get('twigs',3))):
            i0=r.randint(2,8); a2=az+r.choice([-1,1])*r.uniform(.4,1.); L2=Rk*r.uniform(.28,.5); q0=P[i0]; Q=[(q0[0]+math.cos(a2)*L2*(i/6),q0[1]+math.sin(a2)*L2*(i/6),q0[2]+L2*(.7*(i/6)-1.25*(i/6)**2)) for i in range(7)]
            limbs.append(dict(pts=Q,r0=.11,r1=.045,col=r.choices(range(3),CW)[0],gap=.4,pitch=.5)); hang+=[(Q[i],a2,i/6) for i in range(2,7)]
    strands=[]
    for (p,az,s) in hang:                                                                    # the strings: one or two from every point of a branch, longest at the tips
        for _ in range(1+(r.random()<float(h.get('per',.6)))):
            q=(p[0]+r.uniform(-.6,.6),p[1]+r.uniform(-.6,.6),p[2]-.05); L=(.45*R+1.25*R*s)*r.uniform(.45,1.3)
            over=rb[0]<q[0]<rb[1] and rb[2]<q[1]<rb[3]; L=min(L,q[2]-((bz+.5+r.uniform(0,1.5)) if over else zmin+r.uniform(0,5.)))          # over the roof they stop above it; past its edge they hang down the front
            if L<1.2 or r.random()<.05: continue                                           # (one string in twenty is dead)
            kx=(math.cos(az)*.35+wind[0]*r.uniform(.6,1.4))*.085; ky=(math.sin(az)*.35+wind[1]*r.uniform(.6,1.4))*.085; g=r.uniform(.42,.62); t=r.uniform(.1,.4); ts=[]
            while t<L:
                if r.random()>.07: ts.append(round(t,2))
                t+=g*r.uniform(.8,1.2)
            strands.append(dict(root=q,L=L,k=(kx,ky),ph=r.uniform(0,TAU),col=r.choices(range(3),CW)[0],dim=(.55 if r.random()<.38 else 1.),t=ts))
    wound=[]                                                                                 # the lamps wound round the trunk and every branch
    for lb in limbs:
        P=lb['pts']; n=len(P)-1; s=0.
        for i in range(n):
            a=P[i]; b=P[i+1]; d=[b[j]-a[j] for j in range(3)]; L=math.sqrt(sum(v*v for v in d)); d=[v/L for v in d]; ra=lb['r0']+(lb['r1']-lb['r0'])*i/n
            u=(d[1],-d[0],0.); ul=math.hypot(u[0],u[1]); u=(1.,0.,0.) if ul<1e-3 else (u[0]/ul,u[1]/ul,0.); v=(d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]); t=(lb['gap']-s%lb['gap'])%lb['gap']
            while t<L:
                ph=(s+t)/lb['pitch']*TAU; wound.append(tuple(a[j]+d[j]*t+(u[j]*math.cos(ph)+v[j]*math.sin(ph))*(ra+.05) for j in range(3))+(lb['col'],)); t+=lb['gap']
            s+=L
    return dict(limbs=limbs,strands=strands,wound=wound,crown=T[-1],R=R,wind=wind,zmin=zmin)
if __name__=='__main__':
    import layout6 as LY
    p=plan(LY.WILLOW); here=os.path.dirname(os.path.abspath(__file__)); rd=lambda v,n=2:round(float(v),n)
    out=dict(c=[rd(v) for v in p['crown']],R=p['R'],wind=list(p['wind']),col=COL,
             s=[[rd(s['root'][0]),rd(s['root'][1]),rd(s['root'][2]),rd(s['L']),rd(s['k'][0],4),rd(s['k'][1],4),rd(s['ph']),s['col'],s['dim']]+s['t'] for s in p['strands']],
             w=[[rd(w[0]),rd(w[1]),rd(w[2]),w[3]] for w in p['wound']])
    f=here+'/web/assets/willow.json'; json.dump(out,open(f,'w'),separators=(',',':')); print('willow.json',round(os.path.getsize(f)/1e3),'kB;',len(out['s']),'strings,',sum(len(s)-9 for s in out['s']),'lamps on them,',len(out['w']),'lamps on the trunk and branches; limbs',len(p['limbs']))
