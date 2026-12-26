# V8: utility poles and wires built as they are (the user: "keep them, build them real": cables of different thickness that sag, insulators, a transformer and junction boxes,
# a little light catching them). Replaces near.pole() and its straight runs of twelve equal wires when the scene is built with v8=1.
#   pole(): a tapered concrete pole with step bolts, straps and number plates; a crossarm with three pin insulators for the high-voltage lines and the earth wire over it;
#           a rack of spool insulators for the four low-voltage lines; transformer cans on a platform with bushings, fuses and jumpers; brackets for the telephone and
#           fibre bundles with a splice case and a coil of slack hanging on them; a cabinet with its conduit; a street lamp on an arm
#   run():  between two poles every class of line has its own thickness and its own sag
# Objects are named pole*, line*, drop* (the wire layer of the page).
import bpy, math, random
from lib import *
import near as N
def kit(M):
    M['cab8']=plain('v8_cable',(.011,.011,.012),.3); M['cer8']=plain('v8_ceramic',(.62,.6,.56),.18); M['cerb8']=plain('v8_ceramic_b',(.2,.09,.05),.2)
    M['trans8']=M['_grime'](plain('v8_trans',(.17,.2,.2),.45,.2),.6) if '_grime' in M else plain('v8_trans',(.17,.2,.2),.45,.2); M['plate8']=plain('v8_plate',(.62,.5,.08),.5); M['galv8']=pbr('Metal064',wet=.2,color_mul=.7,name='v8_galv')
    M['lamp8p']=emissive('polelamp8',(1,.78,.5),160); return M
def insulator(mb,M,x,y,z,brown=False):
    c=M['cerb8'] if brown else M['cer8']; mb.cyl((x,y,z),'z',.03,.2,c,8)
    for dz,rr in ((.05,.075),(.1,.085),(.15,.065)): mb.cyl((x,y,z+dz),'z',rr,.025,c,10)
def pole(name,x,y,M,C,h=11.5,rz=0.,trans=2,lamp=True,seed=0,side=1):
    """side: +1 = the street is toward +x of the pole. Returns the points where lines attach, in world coordinates, by class"""
    r=random.Random(seed); mb=MB(name); conc=M['conc'][0]; g=M['galv8']; d=M['dark']; n=5
    for k in range(n): mb.cyl((0,0,h*k/n),'z',.19-.07*k/n,h/n+.01,conc,12,2)
    mb.cyl((0,0,h),'z',.125,.03,d,12)
    for k,z in enumerate([2.6+.42*i for i in range(int((h-4.)/.42))]): sx=1 if k%2 else -1; mb.cyl(((.1 if sx>0 else -.3),0,z),'x',.011,.2,g,6)        # step bolts
    for z in (1.2,3.9,h-3.6): mb.cyl((0,0,z),'z',.2-.07*z/h,.05,g,12)
    for z,cm in ((2.05,M['plate8']),(1.72,plain('v8_plate_w',(.7,.7,.66),.5))): rr=.19-.07*z/h+.004; mb.quad([(-.06,-rr,z),(.06,-rr,z),(.06,-rr,z+.26),(-.06,-rr,z+.26)],cm)
    A={'hv':[],'lv':[],'com':[],'top':[]}; za=h-.4
    mb.box(-1.15,1.15,-.05,.05,za-.05,za+.05,g,1); mb.bar((-.7,0,za-.05),(0,0,za-.75),.035,g); mb.bar((.7,0,za-.05),(0,0,za-.75),.035,g)
    for xx in (-1.,-.35,1.): insulator(mb,M,xx,0,za+.05); A['hv'].append((xx,0,za+.27))
    mb.bar((0,0,h),(0,0,h+.45),.04,g); A['top'].append((0,0,h+.45))
    zl=h-2.1; mb.box(-.27,-.21,-.03,.03,zl-.9,zl+.1,g,1)
    for i in range(4): z=zl-i*.24; mb.cyl((-.36,0,z),'x',.05,.09,M['cerb8'],8); A['lv'].append((-.4,0,z))
    if trans:
        zt=h-4.3; mb.box(-.95,.95,-.07,.07,zt-.08,zt,g,1); mb.box(-.95,.95,-.4,-.3,zt-.08,zt,g,1)
        for xx in (-.9,.9): mb.bar((xx,-.35,zt-.04),(xx*.2,0,zt-.9),.04,g)
        for i in range(trans):
            xx=(-.52 if i==0 else .52); yy=-.2; mb.cyl((xx,yy,zt),'z',.3,.92,M['trans8'],16,2); mb.cyl((xx,yy,zt+.92),'z',.32,.05,M['trans8'],16)
            for dx in (-.12,.12): insulator(mb,M,xx+dx,yy,zt+.97); 
            for a in range(5): ang=math.pi*(.25+.125*a)+(0 if xx<0 else math.pi*.5); mb.box(xx+math.cos(ang)*.3-.01,xx+math.cos(ang)*.3+.01,yy-math.sin(ang)*.3-.05,yy-math.sin(ang)*.3+.05,zt+.1,zt+.8,M['trans8'],1)   # cooling fins
            mb.quad([(xx-.09,yy-.305,zt+.4),(xx+.09,yy-.305,zt+.4),(xx+.09,yy-.305,zt+.58),(xx-.09,yy-.305,zt+.58)],M['plate8'])
        zf=h-3.1; mb.box(-.8,.8,-.04,.04,zf,zf+.07,g,1)
        for xx in (-.6,0,.6): mb.cyl((xx,-.02,zf-.3),'z',.035,.3,M['cer8'],8); mb.cyl((xx,-.02,zf-.33),'z',.02,.04,d,6)
    zc=h-(5.7 if trans else 4.6)
    for i in range(r.randint(3,4)):
        z=zc-i*.36; mb.box(.12,.3,-.03,.03,z-.03,z+.03,g,1); A['com'].append((.3,0,z))
        if i<2: sy=r.choice([-1,1]); mb.cyl((.3,sy*r.uniform(.7,1.3)-.28,z-.16),'y',.085,.56,plain('v8_closure',(.012,.012,.014),.25),10)          # splice case hung on the bundle
    mb.ring((.3,r.choice([-1,1])*1.7,zc-.75),(1,0,0),.3,.011,M['cab8'],20)                                    # a coil of spare fibre
    zb=h-(7.2 if trans else 6.1); mb.box(-.2,.2,-.38,-.19,zb,zb+.55,M['trans8'],1); mb.cyl((.08,-.24,.2),'z',.025,zb-.2,g,8)   # cabinet and its conduit
    mb.box(-.13,.13,-.3,-.18,1.5,1.95,M['trans8'],1)
    if lamp:
        zl2=h-3.5; mb.bar((0,0,zl2),(side*1.5,0,zl2+.45),.05,g); mb.box(side*1.5-.3,side*1.5+.3,-.1,.1,zl2+.4,zl2+.5,d,1)
        mb.quad([(side*1.5-.26,-.08,zl2+.395),(side*1.5-.26,.08,zl2+.395),(side*1.5+.26,.08,zl2+.395),(side*1.5+.26,-.08,zl2+.395)],M['lamp8p'])
    o=mb.build((x,y,0),math.radians(rz),C); ca,sa=math.cos(math.radians(rz)),math.sin(math.radians(rz))
    W={k:[(x+p[0]*ca-p[1]*sa,y+p[0]*sa+p[1]*ca,p[2]) for p in v] for k,v in A.items()}
    if trans:                                                                                                 # jumpers from the lines down to the fuses and the cans
        for i in range(min(3,len(W['hv']))): p=W['hv'][i]; N.catenary(f'line_{name}_j{i}',p,(x+(-.6+.6*i)*ca,y+(-.6+.6*i)*sa,h-3.05),-.12,.006,M['cab8'],C,10)
    return o,W
def run(a,b,M,C,r,name):
    """the lines between two poles: three thin high-voltage lines and the earth wire nearly taut, four low-voltage lines, and the heavy telephone and fibre bundles hanging lowest"""
    for cls,rads,sag in (('top',[.005],.3),('hv',[.007],.4),('lv',[.012,.013,.012,.015],.6),('com',[.02,.03,.017,.024],1.)):
        for i,(p,q) in enumerate(zip(a[cls],b[cls])): N.catenary(f'line_{name}_{cls}{i}',p,q,sag*r.uniform(.8,1.3),rads[i%len(rads)],M['cab8'],C)
    for i in range(min(len(a['com']),len(b['com']))):                                                         # the steel messenger each bundle is lashed to
        if i<2: p,q=a['com'][i],b['com'][i]; N.catenary(f'line_{name}_ms{i}',(p[0],p[1],p[2]+.07),(q[0],q[1],q[2]+.07),.85,.005,M['cab8'],C)
def build(M,C,R,V4=True):
    kit(M); P=[(-8.5,15),(-10.5,41),(15,27),(-9,-12)]; H=[11.5,12.5,10.5,11.5]; W={}
    for i,(x,y) in enumerate(P): o,W[i]=pole(f'pole{i}',x,y,M,C,h=H[i],rz=R.uniform(-7,7),seed=40+i,trans=[2,1,0,2][i],lamp=i!=3,side=(1 if x<0 else -1))
    run(W[3],W[0],M,C,R,'30'); run(W[0],W[1],M,C,R,'01')
    far={k:[(p[0]+R.uniform(-.4,.4),p[1]+34.,p[2]+R.uniform(-.3,.6)) for p in v] for k,v in W[1].items()}; run(W[1],far,M,C,R,'1f')       # and on up the street, to a pole we cannot see
    for (i,q,sag) in ((0,(-20,24,13.5),.5),(2,(24,20,7),.3),(1,(-36,62,15),.6),(3,(-20,-4,9.),.5),(1,(-36,52,9.5),.5)):          # service drops, only to buildings on the pole's own side: nothing crosses the street in front of the centre
        for k in range(R.randint(1,3)):
            p=R.choice(W[i]['lv']+W[i]['com']); N.catenary('drop',p,(q[0],q[1]+R.uniform(-1,1),q[2]+R.uniform(-.5,.5)),sag*R.uniform(.7,1.3),R.choice([.006,.008,.011,.014]),M['cab8'],C)
