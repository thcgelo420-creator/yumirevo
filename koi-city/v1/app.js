// MIMEI koi city — live page. Scene is in Blender coordinates (Z up); plates are Cycles renders split into depth layers.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
const Q = new URLSearchParams(location.search), FILM = Q.has('film');
let W = FILM ? +(Q.get('w') || 1920) : innerWidth, H = FILM ? +(Q.get('h') || 1080) : innerHeight;
const num = (k, d) => Q.has(k) ? +Q.get(k) : d;
const ZREF = 6, TPX = 1.2, TPY = 0.675;            // plate half-extent in tan units (15 mm lens on 36x20.25)
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: FILM });
let DPR = FILM ? 1 : Math.min(devicePixelRatio, 1.5);
renderer.setPixelRatio(DPR); renderer.setSize(W, H); renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(60, W / H, 1, 4000);
const CAM0 = new THREE.Vector3(0, 0, 2.2);
cam.rotation.set(123 * Math.PI / 180, 0, -3 * Math.PI / 180, 'ZYX'); cam.position.copy(CAM0); cam.updateMatrixWorld();
const RIGHT = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion), UP = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion), FWD = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion);
const VIEW0 = cam.matrixWorld.clone().invert();
// ---------------------------------------------------------------- assets
const A = window.ASSETS || {};
const url = n => A[n] || `${Q.get('assets') || 'assets'}/${n}`;
const loadImg = n => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = url(n); });
async function colTex(n) { const t = new THREE.Texture(await loadImg(n)); t.colorSpace = THREE.NoColorSpace; t.premultiplyAlpha = false; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true; return t; }
async function geoTex(n) {   // R,G = 16-bit disparity, B = material id  ->  half-float RG texture (filterable)
  const i = await loadImg(n), c = document.createElement('canvas'); c.width = i.width; c.height = i.height;
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0); const p = x.getImageData(0, 0, c.width, c.height).data, N = c.width * c.height, o = new Uint16Array(N * 2), w = c.width, h = c.height;
  for (let y = 0; y < h; y++) for (let k = 0; k < w; k++) { const s = (y * w + k) * 4, d = ((h - 1 - y) * w + k) * 2; o[d] = THREE.DataUtils.toHalfFloat((p[s] * 256 + p[s + 1]) / 65535); o[d + 1] = THREE.DataUtils.toHalfFloat(p[s + 2] / 40); }
  const t = new THREE.DataTexture(o, w, h, THREE.RGFormat, THREE.HalfFloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}
const LAYERS = ['far', 'mid', 'near', 'fg'];
const [cols, geos, nrms, koiTex] = await Promise.all([Promise.all(LAYERS.map(l => colTex(l + '.webp'))), Promise.all(LAYERS.map(l => geoTex(l + '_g.png'))), Promise.all(['far', 'mid', 'near'].map(l => colTex(l + '_n.webp'))), colTex('koi.webp')]);
// ---------------------------------------------------------------- shared shader code
const U = {
  uPar: { value: new THREE.Vector2() }, uCov: { value: new THREE.Vector2(1, 1) }, uRes: { value: new THREE.Vector2(W * DPR, H * DPR) }, uT: { value: 0 },
  uKL: { value: Array.from({ length: 6 }, () => new THREE.Vector4()) }, uKoiCol: { value: new THREE.Vector3(1, .42, .26) },
  uNV: { value: new THREE.Matrix3().setFromMatrix4(VIEW0) }, uCamW: { value: cam.matrixWorld.clone() }, uFar: { value: cols[0] }, uFarGeo: { value: geos[0] }, uRain: { value: num('rain', 1) }, uFog: { value: num('fog', 1) },
};
const COMMON = `
uniform vec2 uPar,uCov,uRes;uniform float uT,uFog;uniform sampler2D uFar,uFarGeo;
const float ZREF=${ZREF.toFixed(1)};const vec2 TP=vec2(${TPX},${TPY});
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}
// where on a layer's plate the screen point lands once the camera has moved (each layer shifts by its own depth)
vec3 plateAt(sampler2D g,vec2 uv){vec2 q=.5+(uv-.5)*uCov;vec2 s=q;float d=0.;for(int i=0;i<5;i++){d=texture2D(g,s).r;s=q+uPar*d;}return vec3(s,d);}
vec3 viewPos(vec2 s,float d){float Z=ZREF/max(d,1e-4);return vec3((s-.5)*2.*TP*Z,-Z);}
// drifting haze: more of it the further away
float haze(vec2 s,float Z){float n=fbm(s*vec2(3.,1.8)+vec2(uT*.007,-uT*.004))+.5*fbm(s*vec2(7.,4.)-vec2(uT*.013,uT*.003));return n*.667;}
`;
const VS = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const KOILIGHT = `uniform vec4 uKL[6];uniform vec3 uKoiCol;uniform mat3 uNV;
vec3 koiLight(vec3 P,vec3 N,vec3 c){float kl=0.,gl=0.;vec3 rd=normalize(P);float lp=length(P);
  for(int i=0;i<6;i++){vec3 Lv=uKL[i].xyz-P;float d2=dot(Lv,Lv);kl+=uKL[i].w*max(dot(N,Lv)*inversesqrt(d2)*.7+.3,0.)/(1.+d2/3000.);
    vec3 cp=uKL[i].xyz-rd*clamp(dot(uKL[i].xyz,rd),0.,lp);gl+=uKL[i].w/(1.+dot(cp,cp)/1500.);}
  vec3 alb=min(mix(vec3(dot(c,vec3(.333))),c,.35)*1.2+.035,vec3(.5));
  float dark=1.-smoothstep(.25,.8,max(c.r,max(c.g,c.b)));          // lit screens don't take the koi's light, dark walls do
  return uKoiCol*kl*alb*.22*dark+uKoiCol*gl*.006;}`;
function layerQuad(idx, order, body) {
  const m = new THREE.ShaderMaterial({
    uniforms: { ...U, tCol: { value: cols[idx] }, tGeo: { value: geos[idx] }, tNrm: { value: nrms[Math.min(idx, 2)] } }, vertexShader: VS, depthTest: false, depthWrite: false,
    transparent: idx > 0, blending: idx > 0 ? THREE.CustomBlending : THREE.NoBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    fragmentShader: `varying vec2 vUv;uniform sampler2D tCol,tGeo,tNrm;uniform mat4 uCamW;${COMMON}${KOILIGHT}
void main(){vec3 pa=plateAt(tGeo,vUv);vec2 s=pa.xy;float d=pa.z;vec4 t=texture2D(tCol,s);vec3 c=t.rgb;float al=t.a;float id=texture2D(tGeo,s).g;
  vec3 P=viewPos(s,d);float Z=-P.z;vec3 N=normalize(uNV*(texture2D(tNrm,s).rgb*2.-1.));
  ${body}
  gl_FragColor=vec4(c*al,al);}` });
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.frustumCulled = false; q.renderOrder = order; scene.add(q); return q;
}
// hero wall plane (Blender coords): centre, across axis, size — content streams run down it
layerQuad(0, 0, `
  // the media wall is alive: light runs down its columns, blocks of it switch
  float mw=smoothstep(.5,.9,id)*smoothstep(1.5,1.1,id);
  if(mw>0.){vec3 w=(uCamW*vec4(P,1.)).xyz-vec3(26.53,105.95,174.);vec2 u=vec2(dot(w,vec3(.9272,.3746,0.))/59.+.5,w.z/300.+.5);
    float fall=vn(vec2(u.x*46.,u.y*5.+uT*.22));float fall2=vn(vec2(u.x*17.+7.,u.y*2.2+uT*.09));
    vec2 cell=vec2(floor(u.x*10.),floor(u.y*26.));float hc=h21(cell);float ph=uT*(.05+.08*hc)+hc*20.;float blk=mix(h21(cell+floor(ph)*.37),h21(cell+floor(ph+1.)*.37),smoothstep(.8,1.,fract(ph)));
    c*=1.+mw*(.34*(fall-.45)+.22*(fall2-.5)+.2*(blk-.5)*step(.55,hc));}
  // other big screens breathe, each at its own pace
  float sc=smoothstep(3.5,3.9,id)*smoothstep(4.5,4.1,id);c*=1.+sc*(.10*sin(uT*.9+floor(s.x*9.)*2.1)+.05*step(.93,h11(floor(uT*14.)+floor(s.x*9.))));
  // haze drifting between the far towers
  vec3 hz=texture2D(tCol,s,6.5).rgb;float far=smoothstep(60.,420.,Z);c+=hz*far*(haze(s,Z)-.5)*.55*uFog;
  c+=koiLight(P,N,c)*smoothstep(1e-3,6e-3,d);`);
// a sheet of mist between the far city and the nearer blocks
{
  const m = new THREE.ShaderMaterial({ uniforms: U, vertexShader: VS, depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    fragmentShader: `varying vec2 vUv;${COMMON}void main(){vec2 q=.5+(vUv-.5)*uCov+uPar*.07;vec3 hz=texture2D(uFar,q,7.).rgb;
      float n=fbm(q*vec2(2.2,1.3)+vec2(uT*.011,-uT*.006))*fbm(q*vec2(5.,3.)-vec2(uT*.017,0.)+3.);float a=smoothstep(.14,.5,n)*.2*uFog*smoothstep(1.,.3,q.y);
      gl_FragColor=vec4((hz*.8+.01)*a,a);}` });
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.frustumCulled = false; q.renderOrder = 20; scene.add(q);
}
const NEARBODY = k => `
  vec3 hz=texture2D(uFar,s,6.).rgb;float f=1.-exp(-Z*${k});c=mix(c,hz*.9+.01,f*uFog);                       // air between us and this layer
  float lb=smoothstep(4.5,4.9,id)*smoothstep(5.5,5.1,id);float cellx=floor(s.x*40.)+floor(s.y*30.)*7.;                   // shop signs: a few flicker
  c*=1.+lb*(.06*sin(uT*1.3+cellx)-.5*step(.965,h11(cellx))*step(.6,h11(floor(uT*.4)+cellx))*step(.4,h11(floor(uT*19.)+cellx)));
  float tk=smoothstep(2.5,2.9,id)*smoothstep(3.5,3.1,id);c*=1.+tk*.12*sin(uT*6.+s.x*300.);
  c+=koiLight(P,N,c)*.8*al;`;
layerQuad(1, 30, NEARBODY('.0022')); layerQuad(2, 40, NEARBODY('.0014')); layerQuad(3, 50, `c=mix(c,texture2D(uFar,s,6.).rgb*.5,.04);`);
// ---------------------------------------------------------------- rain (falls from the zenith, lit by whatever is behind it)
{
  const m = new THREE.ShaderMaterial({ uniforms: U, vertexShader: VS, depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
    fragmentShader: `varying vec2 vUv;uniform float uRain;${COMMON}
    void main(){vec2 q=(vUv-.5)*2.*uCov*TP;                // tan-space position on screen
      vec2 zen=vec2(.0807,1.538);vec2 r=q-zen;float ang=atan(r.x,-r.y),rad=length(r);       // streaks radiate from straight overhead
      vec3 lit=texture2D(uFar,.5+(vUv-.5)*uCov,5.).rgb;float a=0.;
      for(int i=0;i<3;i++){float fi=float(i);float n=260.+fi*210.;float col=floor(ang*n);float h=h11(col+fi*71.);
        float v=log(rad)*(3.5-fi*.7)-uT*(1.5+h*.9)*(1.-fi*.22)+h*31.;float f=fract(v);float seed=h21(vec2(col,floor(v)+fi*13.));
        float len=.05+.07*seed;float streak=smoothstep(len,0.,f)*smoothstep(0.,.012,f)*step(.55+fi*.08,seed);
        float w=abs(fract(ang*n)-.5);streak*=smoothstep(.3,.0,w);a+=streak*(.5-fi*.13);}
      gl_FragColor=vec4((lit*.9+.06)*a*.22*uRain,0.);}` });
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.frustumCulled = false; q.renderOrder = 60; scene.add(q);
}
// ---------------------------------------------------------------- the koi
const NA = 110, NB = 44, U0 = .03, U1 = .99, V0 = .07, V1 = .93;
const PC = [.054, .07, .1, .2, .35, .5, .65, .75, .8, 1], PW = [0, .03, .045, .052, .0575, .047, .03, .017, .012, .01];
const halfW = u => { if (u <= PC[0]) return 0; for (let t = 1; t < PC.length; t++) if (u <= PC[t]) { const e = (u - PC[t - 1]) / (PC[t] - PC[t - 1]); return PW[t - 1] + (PW[t] - PW[t - 1]) * e; } return .01; };
const sstep = (x, a, b) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const KVS = `attribute float aSide;attribute float aBody;attribute float aT;varying float vT;varying vec2 vUv;varying vec3 vN;varying vec3 vW;varying float vSide;varying float vBody;
void main(){vUv=uv;vSide=aSide;vBody=aBody;vT=aT;vN=normal;vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
const KFS = `uniform sampler2D tKoi,tG1,tG2,tG3,tC1,tC2,tC3;uniform float uOp;varying float vT;varying vec2 vUv;varying vec3 vN;varying vec3 vW;varying float vSide;varying float vBody;${COMMON}
void main(){
  vec4 k=texture2D(tKoi,vUv);float a=k.a;
  if(vSide<0.){if(vBody<.5)discard;k.rgb=mix(k.rgb,vec3(.93,.95,.97)*(.55+.45*dot(k.rgb,vec3(.33))),.85);}
  if(a<.02)discard;
  vec3 N=normalize(vN),V=normalize(cameraPosition-vW);float ndv=abs(dot(N,V));float fr=pow(clamp(1.-ndv,0.,1.),2.5);
  float rnd=mix(1.,pow(max(1.-vT*vT,0.),.45),step(vT,1.));vec3 col=k.rgb*(.16+.78*rnd)*(.8+.2*ndv);          // body turns away into shadow at its edges
  col+=k.rgb*vec3(1.,.42,.3)*.1;
  col+=vec3(.25,.8,1.)*fr*.5*vBody;
  col+=vec3(1.)*pow(max(dot(reflect(-V,N),normalize(vec3(.2,.4,.9))),0.),40.)*.3*vBody;
  float scan=.94+.06*smoothstep(.2,.5,abs(fract(gl_FragCoord.y/uRes.y*270.-uT*.3)-.5));col*=scan;
  col+=vec3(.3,.85,1.)*smoothstep(.8,.2,a)*.6;
  vec3 wd=normalize(vec3(26.5,106.,170.)-vW);col+=(k.rgb*.6+.1)*vec3(1.,.25,.6)*pow(max(dot(N,wd)*.6+.4,0.),2.)*.42;                    // the media wall lights its flank
  float al=a*mix(.5,.9,vBody);
  al*=1.-smoothstep(.9,1.,vUv.x)*.7;
  float Zv=1./gl_FragCoord.w;vec2 suv=gl_FragCoord.xy/uRes;float kd=ZREF/Zv;
  vec3 env=texture2D(uFar,.5+(suv-.5)*uCov,7.5).rgb;col*=.62+env*1.1;                 // it sits in this city's light, not its own
  vec3 pa=plateAt(uFarGeo,suv);float occ=pa.z<1e-4?1.:smoothstep(-.05,.015,kd/pa.z-1.);                              // the city in front hides it
  vec3 p1=plateAt(tG1,suv);occ*=1.-texture2D(tC1,p1.xy).a*(1.-smoothstep(-.05,.015,kd/max(p1.z,1e-4)-1.));
  vec3 p2=plateAt(tG2,suv);occ*=1.-texture2D(tC2,p2.xy).a*(1.-smoothstep(-.05,.015,kd/max(p2.z,1e-4)-1.));
  vec3 p3=plateAt(tG3,suv);occ*=1.-texture2D(tC3,p3.xy).a*(1.-smoothstep(-.05,.015,kd/max(p3.z,1e-4)-1.));
  vec3 hz=texture2D(uFar,pa.xy,6.).rgb;float f=1.-exp(-max(Zv-60.,0.)*.004);
  col=mix(col,hz*1.2+col*.3,f*.6*uFog);al*=1.-.3*f;
  al*=occ*uOp*(.95+.05*sin(uT*3.1+vW.z*.2));
  gl_FragColor=vec4(col*al,al*.9);}`;
const KDS = `uniform sampler2D tKoi;varying vec2 vUv;varying float vSide;varying float vBody;void main(){if(texture2D(tKoi,vUv).a<.5||(vSide<0.&&vBody<.5))discard;gl_FragColor=vec4(0.);}`;
class Koi {
  // a ring tipped sideways: the fish crosses in front of the tower low and close, and goes round the back high and far
  constructor(o) {
    Object.assign(this, { len: 120, th0: 5.7, om: .09, warp: .6, swim: 1.5, cx: 16, cy: 132, rx: 88, ry: 66, z0: 150, tilt: 10, dip: 55 }, o);
    const KS = this.KS = this.len / .92; this.uOp = { value: 1 };
    const n = NA * NB, n2 = n * 2, uv = new Float32Array(n2 * 2), side = new Float32Array(n2), body = new Float32Array(n2), tt = new Float32Array(n2), idx = [];
    this.lat = new Float32Array(n); this.hg = new Float32Array(n); this.fx = new Float32Array(NA);
    for (let m = 0; m < NA; m++) { const u = U0 + (U1 - U0) * m / (NA - 1), hw = halfW(u) * KS; this.fx[m] = u;
      for (let p = 0; p < NB; p++) { const v = V0 + (V1 - V0) * p / (NB - 1), b = m * NB + p, l = (v - .5) * KS / 2, T = Math.abs(l) / Math.max(hw, .001);
        this.lat[b] = l; this.hg[b] = T < 1 ? .9 * hw * Math.sqrt(1 - T * T) : 0;
        for (const C of [0, n]) { uv[(b + C) * 2] = u; uv[(b + C) * 2 + 1] = 1 - v; side[b + C] = C ? -1 : 1; body[b + C] = Math.min(1, Math.max(0, 1.6 - T * .9)); tt[b + C] = Math.min(T, 3); }
        if (m < NA - 1 && p < NB - 1) { const C = b, R = b + NB; idx.push(C, R, C + 1, C + 1, R, R + 1, n + C, n + C + 1, n + R, n + C + 1, n + R + 1, n + R); } } }
    const g = this.g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n2 * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n2 * 3), 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setAttribute('aSide', new THREE.BufferAttribute(side, 1)); g.setAttribute('aBody', new THREE.BufferAttribute(body, 1)); g.setAttribute('aT', new THREE.BufferAttribute(tt, 1)); g.setIndex(idx);
    const un = { ...U, tKoi: { value: koiTex }, uOp: this.uOp, tG1: { value: geos[1] }, tG2: { value: geos[2] }, tG3: { value: geos[3] }, tC1: { value: cols[1] }, tC2: { value: cols[2] }, tC3: { value: cols[3] } };
    const md = new THREE.ShaderMaterial({ uniforms: un, vertexShader: KVS, fragmentShader: KDS, colorWrite: false, side: THREE.DoubleSide });
    const mc = new THREE.ShaderMaterial({ uniforms: un, vertexShader: KVS, fragmentShader: KFS, side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor });
    const ord = o.order || 54;
    for (const [m, r] of [[md, ord], [mc, ord + 1]]) { const x = new THREE.Mesh(g, m); x.renderOrder = r; x.frustumCulled = false; scene.add(x); }
    const V = () => new THREE.Vector3(); this.P = Array.from({ length: NA }, V); this.T = this.P.map(V); this.S = this.P.map(V); this.Up = this.P.map(V); this.a = V(); this.b = V(); this.c = V();
  }
  pathAt(a, v) { const s = Math.sin(a), c = Math.cos(a); return v.set(this.cx + this.rx * c, this.cy - this.ry * s, this.z0 + this.tilt * c - this.dip * s + this.len * .04 * Math.sin(a * 2 + .8)); }
  update(t, eye) {
    const { P, T, S, Up, a, b, c, KS, len } = this, ds = KS * (U1 - U0) / (NA - 1), d = this.th0 + this.om * t; let f = d - this.warp * Math.sin(d - 1.5);
    for (let h = 0; h < NA; h++) { this.pathAt(f, P[h]); this.pathAt(f + .002, a); this.pathAt(f - .002, b); f -= ds / (a.distanceTo(b) / .004); }
    const m = Math.sin(-t * this.swim) * len * .006;
    for (let h = 0; h < NA; h++) { T[h].copy(P[Math.max(0, h - 1)]).sub(P[Math.min(NA - 1, h + 1)]).normalize(); c.copy(eye).sub(P[h]).normalize();
      Up[h].copy(c).multiplyScalar(UPC); Up[h].z += UPZ; Up[h].addScaledVector(T[h], -Up[h].dot(T[h])).normalize(); S[h].crossVectors(Up[h], T[h]).normalize(); }
    for (let h = 0; h < NA; h++) { const u = (this.fx[h] - .054) / .92; P[h].addScaledVector(S[h], Math.sin(u * 5.5 - t * this.swim) * len * (.006 + .05 * u * u) - m); }
    const pos = this.g.attributes.position.array, nor = this.g.attributes.normal.array, n = NA * NB;
    for (let h = 0; h < NA; h++) { const u = this.fx[h], v = P[h], s = S[h], up = Up[h], hw = halfW(u) * KS, pect = sstep(u, .16, .22) * (1 - sstep(u, .56, .62)), tail = sstep(u, .74, .92);
      for (let M = 0; M < NB; M++) { const E = h * NB + M, z = this.lat[E], q = Math.max(0, Math.abs(z) - hw), sg = Math.sign(z), hg = this.hg[E],
        off = -pect * q * (.3 + .3 * Math.sin(t + sg * .7 - u * 6)) + tail * Math.sin(z / KS * 11 + u * 9 - t * 1.5) * len * .02, i = E * 3, j = (E + n) * 3;
        pos[i] = v.x + s.x * z + up.x * (hg + off); pos[i + 1] = v.y + s.y * z + up.y * (hg + off); pos[i + 2] = v.z + s.z * z + up.z * (hg + off);
        pos[j] = v.x + s.x * z + up.x * (off - hg * .8); pos[j + 1] = v.y + s.y * z + up.y * (off - hg * .8); pos[j + 2] = v.z + s.z * z + up.z * (off - hg * .8); } }
    for (let k = 0; k < 2; k++) for (let h = 0; h < NA; h++) for (let v = 0; v < NB; v++) { const i = (h * NB + v + k * n) * 3, i0 = (Math.max(0, h - 1) * NB + v + k * n) * 3, i1 = (Math.min(NA - 1, h + 1) * NB + v + k * n) * 3, j0 = (h * NB + Math.max(0, v - 1) + k * n) * 3, j1 = (h * NB + Math.min(NB - 1, v + 1) + k * n) * 3;
      a.set(pos[i1] - pos[i0], pos[i1 + 1] - pos[i0 + 1], pos[i1 + 2] - pos[i0 + 2]); b.set(pos[j1] - pos[j0], pos[j1 + 1] - pos[j0 + 1], pos[j1 + 2] - pos[j0 + 2]); a.cross(b).normalize();
      if (a.dot(Up[h]) * (k ? -1 : 1) < 0) a.negate(); nor[i] = a.x; nor[i + 1] = a.y; nor[i + 2] = a.z; }
    this.g.attributes.position.needsUpdate = true; this.g.attributes.normal.needsUpdate = true;
  }
  at(t, v) { const x = Math.min(NA - 1.001, Math.max(0, (.054 + .92 * t - U0) / (U1 - U0) * (NA - 1))), s = Math.floor(x); return v.copy(this.P[s]).lerp(this.P[s + 1], x - s); }
}
const UPC = num('upc', .8), UPZ = num('upz', .45);
const koi = new Koi({ len: num('klen', 120), th0: num('th0', 5.7), om: num('om', .09), rx: num('rx', 88), ry: num('ry', 66), z0: num('z0', 150), tilt: num('tilt', 10), dip: num('dip', 55) });
// a second, smaller one far off among the back towers
const koi2 = Q.get('k2') === '0' ? null : new Koi({ len: 86, th0: 2.4, om: .062, warp: 0, swim: 1.7, cx: 30, cy: 300, rx: -175, ry: 95, z0: 265, tilt: -25, dip: 20, order: 52 });
window.KOI = koi;
// ---------------------------------------------------------------- post: bloom, then the grade (same as the still grade)
const comp = new EffectComposer(renderer, new THREE.WebGLRenderTarget(W * DPR, H * DPR, { type: THREE.HalfFloatType }));
comp.addPass(new RenderPass(scene, cam));
const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), num('bloom', .16), .7, num('bth', .86)); comp.addPass(bloom); window.BLOOM = bloom;
const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uT: { value: 0 }, uIntro: { value: 0 }, uAsp: { value: W / H }, uBlack: { value: num('black', .11) }, uSat: { value: num('sat', 1.35) } }, vertexShader: VS,
  fragmentShader: `uniform sampler2D tDiffuse;uniform float uT,uIntro,uAsp,uBlack,uSat;varying vec2 vUv;
  float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  void main(){vec2 c=vUv-.5;float r2=dot(c*vec2(uAsp,1.),c*vec2(uAsp,1.));vec2 o=c*r2*.004;
    vec3 a=vec3(texture2D(tDiffuse,vUv+o).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv-o).b);
    a=clamp((a-uBlack)/(1.-uBlack),0.,1.);float l=dot(a,vec3(.3333));a=clamp(l+(a-l)*uSat,0.,1.);a=pow(a,vec3(1.12));a=a*a*(3.-2.*a)*.55+a*.45;
    float sh=1.-clamp(dot(a,vec3(.3333))*2.2,0.,1.);a+=sh*vec3(-.4,.35,.55)*.05;
    float r=length(c*2.);a*=1.-.35*pow(clamp(r-.45,0.,1.),2.);a*=uIntro;
    a+=(h(gl_FragCoord.xy+fract(uT)*91.7)-.5)*.03*(.35+a);
    gl_FragColor=vec4(max(a,0.),1.);}` });
comp.addPass(grade);
// ---------------------------------------------------------------- framing, input, loop
let T = 0, LIVE = 0, tanH = 1, tanV = .5625; const ptr = { x: 0, y: 0, sx: 0, sy: 0 }; window.PTR = ptr; const DRIFT = Q.has('drift');
function frame(w, h) { const asp = w / h; tanV = .5625; tanH = tanV * asp; if (tanH > 1.02) { tanH = 1.02; tanV = tanH / asp; } U.uCov.value.set(tanH / TPX, tanV / TPY); cam.aspect = asp; cam.fov = 2 * Math.atan(tanV) * 180 / Math.PI; cam.updateProjectionMatrix(); grade.uniforms.uAsp.value = asp; }
frame(W, H);
addEventListener('pointermove', e => { ptr.x = e.clientX / innerWidth * 2 - 1; ptr.y = e.clientY / innerHeight * 2 - 1; });
addEventListener('keydown', e => { if (e.key === 'f' || e.key === 'F') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); });
if (!FILM) addEventListener('resize', () => { W = innerWidth; H = innerHeight; renderer.setSize(W, H); comp.setSize(W, H); U.uRes.value.set(W * DPR, H * DPR); frame(W, H); });
const tmp = new THREE.Vector3(), KT = [.04, .2, .38, .56, .76, 1], KWt = [1, 1, .9, .8, .6, .5];
function step(dt) {
  T += dt; U.uT.value = T; grade.uniforms.uT.value = T; LIVE += dt; grade.uniforms.uIntro.value = FILM ? Math.min(1, T / 4) ** 2 : Math.min(1, LIVE / 3) ** 2;
  const k = 1 - Math.exp(-dt * 1.6); ptr.sx += (ptr.x - ptr.sx) * k; ptr.sy += (ptr.y - ptr.sy) * k;
  if (DRIFT) { ptr.sx = .7 * Math.sin(T * .19 + .4); ptr.sy = .55 * Math.sin(T * .15 + 1.3); }
  const ex = ptr.sx * 1.1 + Math.sin(T * .13) * .3, ey = -ptr.sy * .7 + Math.sin(T * .1 + 1) * .2;       // the camera leans with the pointer and never quite holds still
  cam.position.copy(CAM0).addScaledVector(RIGHT, ex).addScaledVector(UP, ey); cam.updateMatrixWorld();
  U.uPar.value.set(ex * .5 / (TPX * ZREF), ey * .5 / (TPY * ZREF));
  koi.uOp.value = FILM ? sstep(T, 1, 6) : 1; koi.update(T, cam.position); if (koi2) { koi2.uOp.value = koi.uOp.value; koi2.update(T, cam.position); }
  for (let i = 0; i < 6; i++) { koi.at(KT[i], tmp).applyMatrix4(VIEW0); U.uKL.value[i].set(tmp.x, tmp.y, tmp.z, KWt[i] * koi.uOp.value); }
}
const draw = () => comp.render();
if (FILM) { window.STEP = d => { step(d); draw(); }; window.SEEK = t => { T = t - .001; step(.001); draw(); }; window.SEEK(num('t', 0)); window.READY = true; }
else {
  // live: start with the koi already on its way in; if this machine can't hold ~30 fps, render fewer pixels rather than stutter
  T = num('t', 17); let last = performance.now(), n = 0, acc = 0;
  const loop = now => {
    const raw = (now - last) / 1e3, d = Math.min(.25, raw); last = now; step(d); draw();
    if (document.visibilityState === 'visible' && raw < 1) { n++; acc += raw; }
    if (n >= 30) { if (acc / n > 1 / 28 && DPR > .45) { DPR = Math.max(.45, DPR * (acc / n > .1 ? .6 : .8)); renderer.setPixelRatio(DPR); comp.setPixelRatio(DPR); U.uRes.value.set(W * DPR, H * DPR); } n = 0; acc = 0; }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
