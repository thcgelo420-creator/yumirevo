# plan layouts: world point -> screen (x,y in -1..1, y up; frame is |x|<1, |y|<9/16 scaled => returns y normalised to frame half-height)
import numpy as np, math, sys
def R():
    rx=math.radians(123); rz=math.radians(-3)
    Rx=np.array([[1,0,0],[0,math.cos(rx),-math.sin(rx)],[0,math.sin(rx),math.cos(rx)]]); Rz=np.array([[math.cos(rz),-math.sin(rz),0],[math.sin(rz),math.cos(rz),0],[0,0,1]])
    return Rz@Rx
M=R()
def P(x,y,z):
    v=M.T@(np.array([x,y,z])-np.array([0,0,2.2]))
    if v[2]>=0: return None
    f=18/18.  # half-width = 18mm -> tan = 1
    return round(v[0]/-v[2]*f,2), round(v[1]/-v[2]*f/(9/16),2)
if __name__=='__main__':
    for a in sys.argv[1:]:
        x,y,z=map(float,a.split(',')); print(a,P(x,y,z))
