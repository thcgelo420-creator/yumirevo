// MIMEI koi city — live page. Scene is in Blender coordinates (Z up); plates are Cycles renders split into depth layers.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
const EMB = window.KOI_EMBED || null;              // set by a page that hosts the scene ({ el, query }) before it imports this file: the scene then draws into el, takes no keys or pointer of its own, and runs on the host's clock through EMB.api
const Q = new URLSearchParams(EMB ? EMB.query || '' : location.search), FILM = Q.has('film');
const hostW = () => EMB && EMB.el.clientWidth || innerWidth, hostH = () => EMB && EMB.el.clientHeight || innerHeight;
let W = FILM ? +(Q.get('w') || 1920) : hostW(), H = FILM ? +(Q.get('h') || 1080) : hostH();
const num = (k, d) => Q.has(k) ? +Q.get(k) : d;
if (Q.has('shpts')) window.SHOALPTS = Q.get('shpts').split(';').map(s => s.split(',').map(Number));          // V11: the shoal's loop from the address (x,y,z;x,y,z;...)
const CAMQ = (Q.get('cam') || '0,0,2.2,33,-3,18').split(',').map(Number), LK = 18 / CAMQ[5];          // V11: cam=x,y,z,pitch,yaw,lens in the address (the same six numbers as build.py's cam=). The default is the camera of V1-V10
const ZREF = 6, TPX = 1.2 * LK, TPY = 0.675 * LK;            // plate half-extent in tan units (15 mm lens on 36x20.25)
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: FILM });
// hosted, EMB.full: the host wants full HD. The picture is then never drawn with fewer than 1920 x 1080 pixels (or the screen's own, where it has fewer): a slow machine loses frames, not sharpness. 0 = no floor (the page on its own).
const minDPR = () => EMB && EMB.full ? Math.min(devicePixelRatio, Math.max(1920 / W, 1080 / H)) : 0;
let DPR = FILM ? 1 : Math.max(Math.min(devicePixelRatio, 1.5), minDPR());
renderer.setPixelRatio(DPR); renderer.setSize(W, H); renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
(EMB ? EMB.el : document.body).appendChild(renderer.domElement);
const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(60, W / H, 1, 4000);
const CAM0 = new THREE.Vector3(CAMQ[0], CAMQ[1], CAMQ[2]);
cam.rotation.set((90 + CAMQ[3]) * Math.PI / 180, 0, CAMQ[4] * Math.PI / 180, 'ZYX'); cam.position.copy(CAM0); cam.updateMatrixWorld();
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
// one channel only (the dancer's film cells: two sheets of 3840 x 4032 would take 120 MB as colour)
async function lumTex(n) { const t = new THREE.Texture(await loadImg(n)); t.format = THREE.RedFormat; t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true; return t; }
const LAYERS = ['far', 'mid', 'near', 'fg'];
const TONE = num('tone', +window.TONE || 0);
const V9 = num('v9', +window.V9 || 0);          // V9: the dancer on mist and the shoal (further down); off for the earlier asset sets
const V10 = num('v10', +window.V10 || 0);       // V10: the same three things rebuilt (3D dancer, koi of light, willow of points of light); replaces V9's when on
const V11 = num('v11', +window.V11 || 0);       // V11: the maximalist round on top of V10 (water on the lens, maglev trains, traffic lanes, searchlights, an airship, moving shape signs); off = V10 as it was
const [cols, geos, nrms, koiTex, moonTex, danTex, danA, danB, WL] = await Promise.all([Promise.all(LAYERS.map(l => colTex(l + '.webp'))), Promise.all(LAYERS.map(l => geoTex(l + '_g.png'))), Promise.all(['far', 'mid', 'near'].map(l => colTex(l + '_n.webp'))), colTex('koi.webp'), TONE > 1.5 && TONE < 2.5 ? colTex('moon.webp') : null, V9 && !V10 ? colTex('dancer.webp') : null, V10 ? lumTex('dancer_a.webp') : null, V10 ? lumTex('dancer_b.webp') : null, V10 ? fetch(url('willow.json')).then(r => r.json()) : null]);
// ---------------------------------------------------------------- shared shader code
const U = {
  uWin: { value: Array.from({ length: 12 }, () => new THREE.Vector4()) }, uWinC: { value: Array.from({ length: 12 }, () => new THREE.Vector4()) }, uWinP: { value: new THREE.Vector3(0, .2025, .053) },          // hosted only: windows of the near layer that the host lights (see WINDOWS)
  uPar: { value: new THREE.Vector2() }, uCov: { value: new THREE.Vector2(1, 1) }, uRes: { value: new THREE.Vector2(W * DPR, H * DPR) }, uT: { value: 0 },
  uKL: { value: Array.from({ length: 6 }, () => new THREE.Vector4()) }, uKoiCol: { value: new THREE.Vector3(1, .42, .26) },
  uRip: { value: Array.from({ length: 16 }, () => new THREE.Vector4(0, 0, -9999, -99)) }, uRipA: { value: new Float32Array(16) },
  uNV: { value: new THREE.Matrix3().setFromMatrix4(VIEW0) }, uCamW: { value: cam.matrixWorld.clone() }, uFar: { value: cols[0] }, uFarGeo: { value: geos[0] }, uRain: { value: num('rain', 1) }, uMist: { value: num('mist', .7) }, uWob: { value: num('wob', .8) }, uRipD: { value: num('ripd', 1.1) }, uRipB: { value: num('ripb', .65) }, uCau: { value: num('cau', .4) }, uSky: { value: num('sky', 1) }, uLit: { value: num('lit', .5) }, uFog: { value: num('fog', 1) }, uDeep: { value: num('deep', window.DEEP ? 1 : 0) }, uTone: { value: TONE }, uV9: { value: V9 && !V10 ? 1 : 0 }, uV10: { value: V10 }, uSL: { value: Array.from({ length: 8 }, () => new THREE.Vector4()) }, tMoon: { value: moonTex }, uMoon: { value: new THREE.Vector3(num('moonx', .834), num('moony', .84), num('moonr', .031)) },
  // tone 3 fog. uFg: brightness low down, brightness high up, wide glow, near glow. uFg2: how far bright things cut through, far-layer density, side-layer density, halo. uFg3: far start, side start, far height gain, side height gain
  uFg: { value: new THREE.Vector4(num('fgl', .92), num('fgh', .56), num('fgw', .6), num('fgn', .3)) }, uFg2: { value: new THREE.Vector4(num('fgc', .5), num('fgf', .0026), num('fgs', .0072), num('fgo', .35)) }, uFg3: { value: new THREE.Vector4(num('fz0', 60), num('fz1', 28), num('fhf', 2.6), num('fhs', 2.1)) },
};
const COMMON = `
uniform vec2 uPar,uCov,uRes;uniform float uT,uFog,uTone,uV9;uniform sampler2D uFar,uFarGeo;uniform vec4 uFg,uFg2,uFg3;
// tone=2 (V7): the air is cold. The haze every layer takes from the far plate is bright purple (that plate holds the storm and its fog): here it is teal mist, a little brighter
// where the plate is bright, and only next to the lit towers does it take some of their colour
vec3 air(vec3 h){if(uTone<1.5)return h;float l=dot(h,vec3(.333));return mix(vec3(.36,.8,.84)*(.2+.34*smoothstep(.3,.8,l)),h*.6,.45*smoothstep(.56,.86,l));}
const float ZREF=${ZREF.toFixed(1)};const vec2 TP=vec2(${TPX},${TPY});
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float n=i.x+i.y*57.+i.z*113.;
  return mix(mix(mix(h11(n),h11(n+1.),f.x),mix(h11(n+57.),h11(n+58.),f.x),f.y),mix(mix(h11(n+113.),h11(n+114.),f.x),mix(h11(n+170.),h11(n+171.),f.x),f.y),f.z);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}
// where on a layer's plate the screen point lands once the camera has moved (each layer shifts by its own depth)
vec3 plateAt(sampler2D g,vec2 uv){vec2 q=.5+(uv-.5)*uCov;vec2 s=q;float d=0.;for(int i=0;i<5;i++){d=texture2D(g,s).r;s=q+uPar*d;}return vec3(s,d);}
vec3 viewPos(vec2 s,float d){float Z=ZREF/max(d,1e-4);return vec3((s-.5)*2.*TP*Z,-Z);}
// drifting haze: more of it the further away
float haze(vec2 s,float Z){float n=fbm(s*vec2(3.,1.8)+vec2(uT*.007,-uT*.004))+.5*fbm(s*vec2(7.,4.)-vec2(uT*.013,uT*.003));return n*.667;}
// tone=3 (V8, the user's sky picks: fog lit by the city, no moon, no cloud shapes). The colour of the fog at a point of the plate: teal-grey, brighter low down where the city
// lights it and darker high up, drifting a little; and next to anything bright it takes that thing's colour (the far plate, blurred wide, is the light of the centre towers)
vec3 fogCol(vec2 s){vec3 b=texture2D(uFar,s,7.).rgb,b2=texture2D(uFar,s,5.5).rgb;float l=dot(b,vec3(.333)),l2=dot(b2,vec3(.333));
  float n=fbm(s*vec2(2.2,1.5)+vec2(uT*.006,-uT*.004));vec3 base=vec3(.35,.5,.52)*mix(uFg.x,uFg.y,smoothstep(.12,.95,s.y))*(.78+.44*n);
  return base+b*smoothstep(.46,.8,l)*uFg.z+b2*smoothstep(.5,.9,l2)*uFg.w;}
// how much of a thing the fog takes: more with distance (from z0 on) and more high up (hk times as much above h1 as below h0); what is itself bright cuts through
float fogAmt(float Z,float h,float z0,float k,float h0,float h1,float hk,vec3 c){float tau=max(Z-z0,0.)*k*(1.+hk*smoothstep(h0,h1,h));return (1.-exp(-tau))*(1.-uFg2.x*smoothstep(.5,.98,max(c.r,max(c.g,c.b))));}
`;
const VS = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const KOILIGHT = `uniform vec4 uKL[6];uniform vec3 uKoiCol;uniform mat3 uNV;
vec3 koiLight(vec3 P,vec3 N,vec3 c){float kl=0.,gl=0.;vec3 rd=normalize(P);float lp=length(P);
  for(int i=0;i<6;i++){vec3 Lv=uKL[i].xyz-P;float d2=dot(Lv,Lv);kl+=uKL[i].w*max(dot(N,Lv)*inversesqrt(d2)*.7+.3,0.)/(1.+d2/3000.);
    vec3 cp=uKL[i].xyz-rd*clamp(dot(uKL[i].xyz,rd),0.,lp);gl+=uKL[i].w/(1.+dot(cp,cp)/1500.);}
  vec3 alb=min(mix(vec3(dot(c,vec3(.333))),c,.35)*1.2+.035,vec3(.5));
  float dark=1.-smoothstep(.25,.8,max(c.r,max(c.g,c.b)));          // lit screens don't take the koi's light, dark walls do
  return uKoiCol*kl*alb*.22*dark+uKoiCol*gl*.006;}
// V10: the shoal's light, eight points along the ribbon: on what stands near it, and in the fog between it and the eye
uniform vec4 uSL[8];uniform float uV10;
vec3 shoalLight(vec3 P,vec3 N,vec3 c){if(uV10<.5)return vec3(0.);float kl=0.,gl=0.;vec3 rd=normalize(P);float lp=length(P);
  for(int i=0;i<8;i++){vec3 Lv=uSL[i].xyz-P;float d2=dot(Lv,Lv);kl+=uSL[i].w*max(dot(N,Lv)*inversesqrt(d2)*.7+.3,0.)/(1.+d2/450.);
    vec3 cp=uSL[i].xyz-rd*clamp(dot(uSL[i].xyz,rd),0.,lp);gl+=uSL[i].w/(1.+dot(cp,cp)/140.);}
  vec3 alb=min(mix(vec3(dot(c,vec3(.333))),c,.35)*1.2+.035,vec3(.5));float dark=1.-smoothstep(.25,.8,max(c.r,max(c.g,c.b)));
  return vec3(.22,.78,1.)*(kl*alb*.34*dark+gl*.011);}`;
function layerQuad(idx, order, body) {
  const m = new THREE.ShaderMaterial({
    uniforms: { ...U, tCol: { value: cols[idx] }, tGeo: { value: geos[idx] }, tNrm: { value: nrms[Math.min(idx, 2)] } }, vertexShader: VS, depthTest: false, depthWrite: false,
    transparent: idx > 0, blending: idx > 0 ? THREE.CustomBlending : THREE.NoBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    fragmentShader: `varying vec2 vUv;uniform sampler2D tCol,tGeo,tNrm;uniform mat4 uCamW;uniform float uWob,uRipD,uRipB,uCau,uSky,uLit,uDeep;uniform sampler2D tMoon;uniform vec3 uMoon;${COMMON}${KOILIGHT}${WATER}
void main(){vec3 pa=plateAt(tGeo,vUv);vec2 s=pa.xy;float d=pa.z;vec4 t=texture2D(tCol,s);vec3 c=t.rgb;float al=t.a;float id=texture2D(tGeo,s).g;
  vec3 P=viewPos(s,d);float Z=-P.z;vec3 N=normalize(uNV*(texture2D(tNrm,s).rgb*2.-1.));
  ${body}
  gl_FragColor=vec4(c*al,al);}` });
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.frustumCulled = false; q.renderOrder = order; scene.add(q); return q;
}
// every screen in this city shows water. It moves on its own, and the koi leaves rings in it as it swims past.
const WATER = `uniform vec4 uRip[16];uniform float uRipA[16];uniform vec4 uWin[12],uWinC[12];uniform vec3 uWinP;
vec4 rings(vec3 w){vec4 o=vec4(0.);float jit=1.+.3*(n3(w*.045)-.5);for(int i=0;i<16;i++){vec3 dv=w-uRip[i].xyz;float r=length(dv)*jit,age=uT-uRip[i].w,x=r-age*8.;
    float a=uRipA[i]*exp(-age*.28)*smoothstep(0.,.7,age)*smoothstep(5.6,4.2,age)/(1.+r*.025);float wv=sin(x*.6)*exp(-x*x*.02)*a;o+=vec4(dv/max(r,.01)*wv,wv);}return o;}`;
const WBODY = `
  float sw=max(smoothstep(.5,.9,id)*smoothstep(1.5,1.1,id),smoothstep(3.5,3.9,id)*smoothstep(4.5,4.1,id));
  if(sw>0.){vec3 w=(uCamW*vec4(P,1.)).xyz;vec4 rp=rings(w);vec3 q=w*vec3(.07,.07,.05);
    vec3 push=(vec3(n3(q+vec3(0.,uT*.06,uT*.1)),n3(q+vec3(31.,-uT*.05,uT*.08)),n3(q+vec3(57.,uT*.04,-uT*.09)))-.5)*uWob+rp.xyz*uRipD;
    vec2 s2=s+(uNV*push).xy/(2.*TP*Z);float i2=texture2D(tGeo,s2).g;float ok=max(smoothstep(.5,.9,i2)*smoothstep(1.5,1.1,i2),smoothstep(3.5,3.9,i2)*smoothstep(4.5,4.1,i2));
    c=mix(c,texture2D(tCol,s2).rgb,sw*ok);
    float r1=1.-abs(2.*n3(q*1.9+vec3(0.,uT*.13,uT*.21))-1.),r2=1.-abs(2.*n3(q*3.1+vec3(9.,-uT*.17,uT*.12))-1.);float cau=r1*r1*r2;           // light lines crawling over the water
    float dim=1.-.8*smoothstep(.55,.95,dot(c,vec3(.333)));c*=1.+sw*dim*(uCau*(cau-.2)+rp.w*uRipB);c+=sw*vec3(.5,.82,1.)*(pow(max(rp.w,0.),2.)*uRipB*.5+pow(cau,3.)*.1*uCau);
    float kr=0.;for(int i=0;i<6;i++){vec3 Lv=uKL[i].xyz-P;kr+=uKL[i].w/(1.+dot(Lv,Lv)/160.);}c+=sw*uKoiCol*kr*.05;}                                 // and it mirrors the fish, faintly`;
layerQuad(0, 0, `
${WBODY}
  float rg=smoothstep(6.5,6.9,id);c*=1.+rg*(.07*sin(uT*4.+s.x*260.)+.05*sin(uT*.7));
  // storm cloud over the city, lit from below by the screens and now and then from inside
  // (the far giants of V6, material id 2, are drawn as part of that cloud: darker shapes in it, paler the further away they stand. Their mask is read texel by texel, because material ids must not be blended at edges. Off unless the page is opened with deep=1 or window.DEEP is set, so the earlier versions look as they did)
  {float gm=0.,sb=0.;if(uDeep>0.){vec2 gs=vec2(textureSize(tGeo,0));vec2 f=s*gs-.5,i0=floor(f),w=f-i0;ivec2 mx=ivec2(gs)-1;
      for(int k=0;k<4;k++){ivec2 o=ivec2(k&1,k>>1);vec4 g=texelFetch(tGeo,clamp(ivec2(i0)+o,ivec2(0),mx),0);float ww=(o.x==1?w.x:1.-w.x)*(o.y==1?w.y:1.-w.y);
        gm+=ww*step(1.5,g.g)*step(g.g,2.5);sb+=ww*step(g.r,.0005);}
      gm*=uDeep;}
    float sk=max(1.-smoothstep(0.,.004,d),min(1.,gm+sb*step(.001,gm)));if(sk>0.){vec3 rd=normalize(mat3(uCamW)*normalize(vec3((s-.5)*2.*TP,-1.)));vec2 cu=rd.xy/max(rd.z,.12);
    float n=fbm(cu*1.7+vec2(uT*.012,uT*.005)),n2=fbm(cu*4.1-vec2(uT*.016,-uT*.004)+n*1.5);float cl=smoothstep(.34,.72,n*.6+n2*.55);
    vec3 glow=texture2D(tCol,s,7.).rgb;vec3 sc=(c*(.16+.84*cl)+glow*cl*cl*.05)*vec3(.74,.86,1.1);
    // tone=1 (V6c): not a storm but the overcast of a big city in rain. Low cloud lit from below: dull grey-blue, a little warm where the city's light reaches it, no lightning.
    if(uTone>.5&&uTone<1.5){float lum=dot(c,vec3(.333)),low=1.-smoothstep(.1,.85,rd.z);vec3 gd=mix(vec3(dot(glow,vec3(.333))),glow,.3);
      sc=(vec3(.07,.096,.14)*(.5+.5*cl)+vec3(.21,.15,.115)*low*(.3+.7*cl)*.42+gd*(.3+.45*cl)*.45)*(.6+lum*2.);}
    // tone=2 (V7, the user's picks 1 and 2): a clear blue-black night overhead; teal fog low down and far away, which is where the giants stand, so they dissolve in it. No lightning.
    if(uTone>1.5){float lum=dot(c,vec3(.333)),up=smoothstep(.1,.78,rd.z);vec3 gd=mix(vec3(dot(glow,vec3(.333))),glow,.45);
      sc=mix(vec3(.15,.33,.35)*(.7+.6*cl),vec3(.05,.095,.14)*(.6+.8*cl),up)*(.75+lum*1.6)+gd*(.05+.2*(1.-up))*(.4+.6*cl);
      // the moon (a real one: NASA's map of it on a sphere, lit a little past half; moon7.py). Thin cloud drifts over it, the haze round it takes its light, and its dark part is sky.
      vec2 dm=(s-uMoon.xy)*vec2(16./9.,1.)/uMoon.z;float rr=length(dm),disc=smoothstep(1.,.95,rr),thin=1.-smoothstep(.3,.85,cl);
      vec3 mt=texture2D(tMoon,clamp(dm*.5+.5,0.,1.)).rgb*disc;float ml=dot(mt,vec3(.333));
      sc=sc*(1.-.5*ml)+(mt*vec3(.9,.96,1.)*(1.2+.35*thin)+vec3(.4,.55,.7)*(exp(-rr*rr*.22)*.2+exp(-rr*rr*.014)*.08)*(.5+cl))*(1.-gm);}
    if(uTone>2.5)sc=fogCol(s)+max(texture2D(tCol,s,4.5).rgb-.3,0.)*uFg2.w;                                   // the fog, and close round the towers a halo of their light
c=mix(c,mix(vec3(dot(sc,vec3(.333))),sc,uTone>1.5?1.:.78),sk*uSky)*(1.-gm*(uTone>2.5?.5:.75)*exp(-Z*.002));
    float lt=uT/11.,lk=floor(lt),lf=fract(lt)*11.;float fl=step(.4,h11(lk*7.3+3.))*(exp(-lf*7.)+.6*exp(-max(lf-.28,0.)*9.)*step(.28,lf)+.35*exp(-max(lf-.7,0.)*5.)*step(.7,lf));
    vec2 lp=vec2(h11(lk*3.1)*2.4-1.2,.3+h11(lk*5.7)*1.6);c+=sk*uSky*vec3(.5,.66,1.)*fl*exp(-dot(cu-lp,cu-lp)*.9)*(.15+cl*1.1)*uLit*(1.-min(uTone,1.));}}
  // tone=3: the centre stands in the fog. It takes more of a tower the further away and the higher up it is, and the towers' light spreads into it as a glow
  if(uTone>2.5){vec3 w=(uCamW*vec4(P,1.)).xyz;float f3=fogAmt(Z,w.z,uFg3.x,uFg2.y,110.,340.,uFg3.z,c)*smoothstep(1e-3,6e-3,d);c=mix(c,fogCol(s),f3);}
  // haze drifting between the far towers
  vec3 hz=air(texture2D(tCol,s,6.5).rgb);float far=smoothstep(60.,420.,Z);c+=hz*far*(haze(s,Z)-.5)*.55*uFog;
  c+=(koiLight(P,N,c)+shoalLight(P,N,c))*smoothstep(1e-3,6e-3,d);`);
// a sheet of mist between the far city and the nearer blocks
{
  const m = new THREE.ShaderMaterial({ uniforms: U, vertexShader: VS, depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    fragmentShader: `varying vec2 vUv;uniform float uMist;${COMMON}void main(){vec2 q=.5+(vUv-.5)*uCov+uPar*.07;vec3 hz=uTone>2.5?fogCol(q)*1.1:air(texture2D(uFar,q,7.).rgb)*(uTone>1.5?1.5:1.);
      float n=fbm(q*vec2(2.2,1.3)+vec2(uT*.011,-uT*.006))*fbm(q*vec2(5.,3.)-vec2(uT*.017,0.)+3.);float a=smoothstep(.14,.5,n)*.2*uFog*smoothstep(1.,.3,q.y);
      float gm=fbm(q*vec2(3.,5.)+vec2(uT*.02,uT*.004));a=min(.85,a+uFog*uMist*smoothstep(.46,.1,q.y+(gm-.5)*.22)*(.35+.9*gm));       // ground fog: the towers stand in it
      gl_FragColor=vec4((hz*.8+.01)*a,a);}` });
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.frustumCulled = false; q.renderOrder = 20; scene.add(q);
}
// Hosted only (uWinP.x is 0 on the standalone page, so nothing here runs there): the host lights windows of the near building. A window is a rectangle in the plate's own
// coordinates (uWin: centre, half size; the wall leans, so the rectangle is sheared by uWinP.yz), which keeps the light on the wall when the view leans. Inside it the plate's
// own pixels are relit: glass (the dark or the bright pixels) takes the lamp's colour, frames and bars (the middle greys) stay as dark shapes against it; a little of the light falls on the wall around.
const WINDOWS = `
  if(uWinP.x>.5){for(int i=0;i<12;i++){if(uWinC[i].a<=0.)continue;vec2 q=s-uWin[i].xy;q=vec2(q.x+uWinP.y*q.y,q.y+uWinP.z*q.x);vec2 e=q/uWin[i].zw;float mx=max(abs(e.x),abs(e.y));if(mx>4.)continue;
      float m=smoothstep(1.,.84,mx)*uWinC[i].a,L=dot(c,vec3(.333)),fr=smoothstep(.1,.2,L)*(1.-smoothstep(.36,.52,L));vec2 lp=e-vec2(.15,-.35);
      vec3 room=uWinC[i].rgb*(.74+.42*exp(-dot(lp,lp)*1.6));
      c=mix(c,mix(room,c*uWinC[i].rgb*.45,fr*.8),m);c+=uWinC[i].rgb*uWinC[i].a*.045*exp(-max(mx-1.,0.)*2.4)*step(.84,mx);}}`;
const NEARBODY = k => `
  float t3=0.;if(uV9>.5){vec2 gs3=vec2(textureSize(tGeo,0)),f3q=s*gs3-.5,i3=floor(f3q),w3=f3q-i3;ivec2 m3=ivec2(gs3)-1;                 // V9: how much of this pixel is the willow (material id 3), read texel by texel: ids must not be blended at edges
    for(int q=0;q<4;q++){ivec2 o=ivec2(q&1,q>>1);float g=texelFetch(tGeo,clamp(ivec2(i3)+o,ivec2(0),m3),0).g;t3+=(o.x==1?w3.x:1.-w3.x)*(o.y==1?w3.y:1.-w3.y)*step(2.5,g)*step(g,3.5);}}
${WBODY.replace('if(sw>0.){', 'if(t3>0.)sw=0.;          // (at the edge of a thin string of lamps the blended id passes for a water screen: that put dark specks along every string)\n    if(sw>0.){')}
  if(uTone>2.5){float pk=max(min(c.r,c.b)-c.g,0.);c.r-=pk*.85;c.b-=pk*.35;c.r=min(c.r,c.g*1.6+.02);                                 // V8: warm windows are wanted, so only what is PINK goes cold (the centre's light on the side walls)
    vec3 w=(uCamW*vec4(P,1.)).xyz;vec4 gl=texture2D(tCol,s,5.5);float f3=fogAmt(Z,w.z,uFg3.y,uFg2.z,40.,170.,uFg3.w,c);c=mix(c,fogCol(s)+gl.rgb*gl.a*.3,f3*uFog);}else{
  if(uTone>1.5){c.r=mix(c.r,min(c.r,c.g*.94),.9);c*=vec3(.94,1.03,.97);}                                                       // V7: pink lives only on the centre. What the centre throws on the side walls, and anything red on them, goes cold
  vec3 hz=air(texture2D(uFar,s,6.).rgb);float f=1.-exp(-Z*${k}*(uTone>1.5?1.5:1.));c=mix(c,hz*.9+.01,f*uFog*(uTone>1.5?1.-.6*smoothstep(.45,.9,max(c.g,c.b)):1.));   // (lit screens and windows cut through the mist)                       // air between us and this layer
  }
  float lb=smoothstep(4.5,4.9,id)*smoothstep(5.5,5.1,id);float cellx=floor(s.x*40.)+floor(s.y*30.)*7.;                   // shop signs: a few flicker
  c*=1.+lb*(.06*sin(uT*1.3+cellx)-.5*step(.965,h11(cellx))*step(.6,h11(floor(uT*.4)+cellx))*step(.4,h11(floor(uT*19.)+cellx)));
  float tk=smoothstep(2.5,2.9,id)*smoothstep(3.5,3.1,id);
  if(uV9>.5){vec3 ww=(uCamW*vec4(P,1.)).xyz;c*=1.+t3*(.5*n3(vec3(ww.xy*1.1,ww.z*.45+uT*.55))-.27);}else c*=1.+tk*.12*sin(uT*6.+s.x*300.);     // V9: the strings of the willow shimmer: soft waves of brighter and dimmer run slowly down them (material id 3 on the sides)
  c+=(koiLight(P,N,c)+shoalLight(P,N,c))*.8*al;`;
layerQuad(1, 30, NEARBODY('.0022')); layerQuad(2, 40, NEARBODY('.0014') + WINDOWS); layerQuad(3, 50, `c=mix(c,air(texture2D(uFar,s,6.).rgb)*.5,.04);`);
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
  if(uTone>2.5)col+=vec3(.8,.92,1.)*pow(max(dot(reflect(-V,N),normalize(vec3(-.3,.2,.93))),0.),10.)*.1*vBody;          // V8: wet skin, a soft sheen beside the highlight
  float scan=.94+.06*smoothstep(.2,.5,abs(fract(gl_FragCoord.y/uRes.y*270.-uT*.3)-.5));col*=scan;
  col+=vec3(.3,.85,1.)*smoothstep(.8,.2,a)*.6;
  vec3 wd=normalize(vec3(16.,132.,vW.z)-vW);float cz=n3(vW*.09+vec3(0.,uT*.1,uT*.16));col+=(k.rgb*.5+.12)*mix(vec3(.2,.5,1.),vec3(1.,.25,.6),smoothstep(.55,.8,cz))*pow(max(dot(N,wd)*.6+.4,0.),2.)*(.35+.6*cz)*.6;      // the water on the tower lights its flank, moving
  float al=a*mix(.5,uTone>2.5?1.:.9,vBody);                                                                    // V8: the body is solid (the tower no longer shows through it); fins stay sheer
  al*=1.-smoothstep(.9,1.,vUv.x)*.7;
  float Zv=1./gl_FragCoord.w;vec2 suv=gl_FragCoord.xy/uRes;float kd=ZREF/Zv;
  vec3 env=texture2D(uFar,.5+(suv-.5)*uCov,7.5).rgb;col*=.5+env*.8;                 // it sits in this city's light, not its own
  vec3 pa=plateAt(uFarGeo,suv);float occ=pa.z<1e-4?1.:smoothstep(-.05,.015,kd/pa.z-1.);                              // the city in front hides it
  vec3 p1=plateAt(tG1,suv);occ*=1.-texture2D(tC1,p1.xy).a*(1.-smoothstep(-.05,.015,kd/max(p1.z,1e-4)-1.));
  vec3 p2=plateAt(tG2,suv);occ*=1.-texture2D(tC2,p2.xy).a*(1.-smoothstep(-.05,.015,kd/max(p2.z,1e-4)-1.));
  vec3 p3=plateAt(tG3,suv);occ*=1.-texture2D(tC3,p3.xy).a*(1.-smoothstep(-.05,.015,kd/max(p3.z,1e-4)-1.));
  vec3 hz=uTone>2.5?fogCol(pa.xy):texture2D(uFar,pa.xy,6.).rgb;float f=1.-exp(-max(Zv-60.,0.)*.004);
  col=mix(col,hz*1.2+col*.3,f*.6*uFog);al*=1.-.3*f;
  al*=occ*uOp*(.95+.05*sin(uT*3.1+vW.z*.2));
  gl_FragColor=vec4(col*al,al*(uTone>2.5?mix(.9,1.,vBody):.9));}`;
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
  headAt(t, v) { const d = this.th0 + this.om * t; return this.pathAt(d - this.warp * Math.sin(d - 1.5), v); }
  at(t, v) { const x = Math.min(NA - 1.001, Math.max(0, (.054 + .92 * t - U0) / (U1 - U0) * (NA - 1))), s = Math.floor(x); return v.copy(this.P[s]).lerp(this.P[s + 1], x - s); }
}
const UPC = num('upc', .8), UPZ = num('upz', .45);
const koi = new Koi({ len: num('klen', 120), th0: num('th0', 5.7), om: num('om', .09), rx: num('rx', 88), ry: num('ry', 66), z0: num('z0', 150), tilt: num('tilt', 10), dip: num('dip', 55) });
// a second, smaller one circling the round tower on the left
const koi2 = Q.get('k2') === '0' ? null : new Koi({ len: num('k2len', 66), th0: num('k2th', 2.4), om: .075, warp: .3, swim: 1.7, cx: -95, cy: 235, rx: -num('k2rx', 64), ry: num('k2ry', 52), z0: num('k2z', 222), tilt: -10, dip: 16, order: 52 });
window.KOI = koi;
// ---------------------------------------------------------------- V9: a dancer thrown on a veil of mist, and a shoal of small fish of light (they replace the jellyfish of V8)
// On unless the page is opened without v9=1 / window.V9, so the earlier versions look as they did. The frame that carries the mist, the projector and the willow of light are in the plates (cyb6.py).
let v9step = null, v11step = null, FORM = null;          // FORM (hosted only, set through EMB.api.shoal): the places the shoal's fish take when the host asks them to write something; null leaves the shoal exactly as it was
if (V9 && !V10) {
  // what hides a point in the air: the test the koi uses (the far city and the three nearer layers, each where it is opaque and nearer than the point)
  const OCC = `uniform sampler2D tG1,tG2,tG3,tC1,tC2,tC3;
float hid(vec2 suv,float Zv){float kd=ZREF/Zv;vec3 pa=plateAt(uFarGeo,suv);float o=pa.z<1e-4?1.:smoothstep(-.05,.015,kd/pa.z-1.);
  vec3 p1=plateAt(tG1,suv);o*=1.-texture2D(tC1,p1.xy).a*(1.-smoothstep(-.05,.015,kd/max(p1.z,1e-4)-1.));
  vec3 p2=plateAt(tG2,suv);o*=1.-texture2D(tC2,p2.xy).a*(1.-smoothstep(-.05,.015,kd/max(p2.z,1e-4)-1.));
  vec3 p3=plateAt(tG3,suv);o*=1.-texture2D(tC3,p3.xy).a*(1.-smoothstep(-.05,.015,kd/max(p3.z,1e-4)-1.));return o;}`;
  const occU = { tG1: { value: geos[1] }, tG2: { value: geos[2] }, tG3: { value: geos[3] }, tC1: { value: cols[1] }, tC2: { value: cols[2] }, tC3: { value: cols[3] } };
  const WVS = 'varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}';
  const light = (fs, un, order, side) => new THREE.ShaderMaterial({ uniforms: { ...U, ...occU, ...un }, vertexShader: WVS, fragmentShader: fs, side: side || THREE.DoubleSide, transparent: true, depthWrite: false, depthTest: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor });
  const mesh = (pts, uvs, idx, mat, order) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pts.flatMap(p => [p.x, p.y, p.z])), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uvs.flat()), 2)); g.setIndex(idx); const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.renderOrder = order; scene.add(m); return m; };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  // ---- the veil. Same numbers as layout6.VEIL: a sheet of mist falling from a bar on a frame over the roof of the 13-floor block on the left, facing down the street;
  // the projector stands behind it on the next roof and throws the picture toward us, so we look at its lamp through the mist.
  const VW = num('vw', 23), VH = num('vh', 31), VA = num('va', 18) * Math.PI / 180, VB = V(num('vx', -50.6), num('vy', 64.7), num('vz', 43)), PH = num('ph', 25), PW = num('pw', PH * 1.715 * num('pst', .82)), PY = num('py', 2.5);          // the film cell (686 wide to 400 high) is thrown wider than the sheet: she is in its middle, the tips of her veils fall beside the mist. It is thrown a little too tall (pst): the picture is made for people in the street, who see it from below, squeezed
  const SPR = 7, QW = VW + 2 * SPR;          // the wind carries the mist sideways as it falls: the sheet the page draws is SPR metres wider on both sides than the bar it falls from
  const LENS = V(num('lx', -55), num('ly', 79), num('lz', 60)), vu = V(Math.cos(VA), Math.sin(VA), 0), vn_ = V(-Math.sin(VA), Math.cos(VA), 0), up = V(0, 0, 1);
  const at = (a, z) => VB.clone().addScaledVector(vu, a).addScaledVector(up, z);          // a = metres along the veil from its middle, z = metres above its foot
  const COLSD = 8, ROWSD = 14, ND = 108, RATE = 8 * num('dsp', .6), D0 = num('d0', 27.6);          // the sheet of film cells (dance9.py); cells shown per second (8 = the speed of the film); d0 = which cell shows at t=0 (it puts cell 78, an arm raised over her head, at t=33, the moment of the still)
  // how bright each cell is: the beam and the glow round the veil follow the picture
  const DL = (() => { const c = document.createElement('canvas'); c.width = COLSD * 8; c.height = ROWSD * 8; const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(danTex.image, 0, 0, c.width, c.height);
    const p = x.getImageData(0, 0, c.width, c.height).data, o = new Float32Array(ND); for (let i = 0; i < ND; i++) { let s = 0; for (let b = 0; b < 8; b++) for (let a = 0; a < 8; a++) s += p[(((i / COLSD | 0) * 8 + b) * c.width + (i % COLSD) * 8 + a) * 4]; o[i] = s / 64 / 255; } return o; })();
  const dU = { tD: { value: danTex }, uDan: { value: new THREE.Vector4(COLSD, ROWSD, ND, RATE) }, uD0: { value: D0 }, uVeil: { value: new THREE.Vector4(QW, VH, PW, PH) }, uBar: { value: VW }, uPy: { value: PY }, uHot: { value: new THREE.Vector3() }, uPicL: { value: .13 }, uDGain: { value: num('dg', 1) }, uVG: { value: new THREE.Vector4(num('vg', 2.3), num('vgh', 1.), num('vma', .22), num('vml', .75)) },          // uVG: the picture's strength, how much stronger toward the lamp, how much the mist hides of what is behind it (bare, and where the picture is bright)
    uLens: { value: LENS }, uFwd: { value: FWD }, uPl: { value: Array.from({ length: 5 }, () => new THREE.Vector3()) }, uPd: { value: new Float32Array(5) } };
  // a glow in the fog round the picture (its light soaks the air), drawn first
  const gm = 16; mesh([at(-VW / 2 - gm, -gm * .6), at(VW / 2 + gm, -gm * .6), at(VW / 2 + gm, VH + gm), at(-VW / 2 - gm, VH + gm)], [[0, 0], [1, 0], [1, 1], [0, 1]], [0, 1, 2, 0, 2, 3], light(`varying vec2 vUv;varying vec3 vW;uniform vec4 uVeil;uniform float uPy,uPicL,uDGain,uBar;${COMMON}${OCC}
void main(){vec2 q=(vUv-.5)*vec2(uBar+${(2 * gm).toFixed(1)},uVeil.y+${(1.6 * gm).toFixed(1)})-vec2(0.,${(gm * .2).toFixed(1)}-.08*uVeil.y);vec2 d=q/vec2(uBar*.7,uVeil.y*.5);float g=exp(-dot(d,d)*1.1);
  vec2 suv=gl_FragCoord.xy/uRes;float n=.7+.6*fbm(vW.xz*.06+vec2(uT*.03,-uT*.05));float o=hid(suv,1./gl_FragCoord.w);
  gl_FragColor=vec4(vec3(.32,.78,.9)*g*n*(.25+3.2*uPicL)*.2*uDGain*o,0.);}`, dU), 56);
  // the beam in the fog: how far the line of sight runs inside the pyramid from the lamp to the picture, brightest near the lamp; what stands in front cuts it short
  const pc = [at(-VW / 2, 0), at(VW / 2, 0), at(VW / 2, VH), at(-VW / 2, VH)], mid = at(0, VH / 2);
  for (let i = 0; i < 4; i++) { const n = pc[i].clone().sub(LENS).cross(pc[(i + 1) % 4].clone().sub(LENS)).normalize(); if (n.dot(mid.clone().sub(LENS)) < 0) n.negate(); dU.uPl.value[i].copy(n); dU.uPd.value[i] = -n.dot(LENS); }
  { const n = vn_.clone(); if (n.dot(LENS.clone().sub(VB)) < 0) n.negate(); dU.uPl.value[4].copy(n); dU.uPd.value[4] = -n.dot(VB); }
  mesh([LENS, ...pc], [[0, 0], [0, 0], [1, 0], [1, 1], [0, 1]], [0, 1, 2, 0, 2, 3, 0, 3, 4, 0, 4, 1, 1, 2, 3, 1, 3, 4], light(`varying vec3 vW;uniform vec3 uLens,uFwd,uPl[5];uniform float uPd[5],uPicL,uDGain;${COMMON}${OCC.split('float hid')[0]}
void main(){vec3 ro=cameraPosition,rd=normalize(vW-ro);float t0=0.,t1=1e5;
  for(int i=0;i<5;i++){float dn=dot(uPl[i],rd),d0=dot(uPl[i],ro)+uPd[i];if(dn>1e-6)t0=max(t0,-d0/dn);else if(dn<-1e-6)t1=min(t1,-d0/dn);else if(d0<0.)t1=-1.;}
  float len=t1-t0;if(len<=0.)discard;
  float cf=dot(rd,uFwd),Zi=t0*cf,Zo=t1*cf;vec2 suv=gl_FragCoord.xy/uRes;float vis=1.;
  vec3 pa=plateAt(uFarGeo,suv);if(pa.z>1e-4)vis*=clamp((ZREF/pa.z-Zi)/(Zo-Zi),0.,1.);
  vec3 p1=plateAt(tG1,suv);vis*=1.-texture2D(tC1,p1.xy).a*(1.-clamp((ZREF/max(p1.z,1e-4)-Zi)/(Zo-Zi),0.,1.));
  vec3 p2=plateAt(tG2,suv);vis*=1.-texture2D(tC2,p2.xy).a*(1.-clamp((ZREF/max(p2.z,1e-4)-Zi)/(Zo-Zi),0.,1.));
  vec3 p3=plateAt(tG3,suv);vis*=1.-texture2D(tC3,p3.xy).a*(1.-clamp((ZREF/max(p3.z,1e-4)-Zi)/(Zo-Zi),0.,1.));
  vec3 pm=ro+rd*(t0+t1)*.5;float dl=length(pm-uLens),n=.6+.8*n3(pm*.2+vec3(uT*.1,0.,-uT*.22));
  gl_FragColor=vec4(vec3(.5,.86,1.)*len/(dl*dl+5.)*n*(.35+2.6*uPicL)*.5*.75*uDGain*vis,0.);}`, dU), 57);
  // the sheet of mist and the picture on it
  mesh([at(-QW / 2, 0), at(QW / 2, 0), at(QW / 2, VH), at(-QW / 2, VH)], [[0, 0], [1, 0], [1, 1], [0, 1]], [0, 1, 2, 0, 2, 3], light(`varying vec2 vUv;varying vec3 vW;uniform sampler2D tD;uniform vec4 uDan,uVeil;uniform vec3 uHot;uniform vec4 uVG;uniform float uPy,uDGain,uD0,uBar,uPicL;${COMMON}${OCC}
float cell(vec2 p,float i,float b){float c=mod(i,uDan.x),r=floor(i/uDan.x);return texture2D(tD,vec2((c+p.x)/uDan.x,1.-(r+1.-p.y)/uDan.y),b).r;}
void main(){float x=vUv.x*uVeil.x,y=vUv.y*uVeil.y,dn=clamp(1.-vUv.y,0.,1.),xc=x-.5*uVeil.x;
  // the mist: it leaves a row of nozzles as a thin even sheet and falls; the wind carries it to one side and pulls it apart, and by the roof little of it is left
  float xm=xc+(2.4+1.6*sin(uT*.21)+.8*sin(uT*.57+1.7))*pow(dn,1.5)+(vn(vec2(y*.11,uT*.3))-.5)*3.*dn;                // where on the bar this mist came from
  float s1=vn(vec2(xm*2.3,(y+uT*5.)*.1)),s2=vn(vec2(xm*.6+7.,(y+uT*3.8)*.055)),s3=fbm(vec2(xm*.13,(y+uT*2.6)*.045)+3.);
  float M=smoothstep(0.,1.2+2.6*dn,.5*uBar+1.5*dn-abs(xm)+(s2-.5)*4.5*dn);                                          // inside the sheet; its sides get ragged as it falls
  M*=(.55+.45*s1)*(.7+.3*s2)*mix(1.,smoothstep(.16,.56,s3+.14),smoothstep(.25,.85,dn));                              // streaks, curtains, and holes that open lower down
  M*=(1.-.6*smoothstep(.45,1.,dn))*mix(1.,.45+.55*smoothstep(.12,.45,abs(fract(xm*1.25)-.5)),smoothstep(.14,0.,dn)); // thinner the further it has fallen; right under the bar the single jets show
  M*=smoothstep(0.,.012,dn)*smoothstep(0.,.1,vUv.y);
  // the picture: two cells of the film, one fading into the next; softer low down, where the mist has spread
  vec2 p=vec2((x-.5*(uVeil.x-uVeil.z))/uVeil.z,(y-uPy)/uVeil.w)+(vec2(s2,s1)-.5)*.012;float inb=step(0.,p.x)*step(p.x,1.)*step(0.,p.y)*step(p.y,1.);p=clamp(p,0.,1.);
  float f=uT*uDan.w+uD0,i0=mod(floor(f),uDan.z),i1=mod(i0+1.,uDan.z),w=fract(f);w=w*w*(3.-2.*w);float b=.9*dn*dn;float L=pow(mix(cell(p,i0,b),cell(p,i1,b),w)*inb,1.35),Lg=mix(cell(p,i0,4.5),cell(p,i1,4.5),w)*inb;
  float r=length(vec2(x,y)-uHot.xy),fl=.9+.1*h11(floor(uT*16.));                                                  // an old film: the lamp flickers
  vec3 tint=mix(mix(vec3(.12,.8,.92),vec3(.36,.6,1.),.5+.5*sin(uT*.07+y*.05)),vec3(.9,1.,1.),smoothstep(.25,.85,L));
  vec3 col=(tint*L+vec3(.2,.62,.8)*Lg*.14)*M*(uVG.x+uVG.y*exp(-r*.14))*fl*mix(1.25,.72,smoothstep(.08,.3,uPicL));          // (the mist round a bright fold glows a little; and when her veils fill the picture the lamp is turned down, so they do not burn out)                                                                      // thrown from behind: brightest where you look toward the lamp
  col+=vec3(.72,.94,1.)*M*uHot.z*(exp(-r*r*.5)*1.5+exp(-r*.45)*.45)*fl;                                           // and the lamp itself glares through the mist
  vec2 suv=gl_FragCoord.xy/uRes;float Zv=1./gl_FragCoord.w;col+=fogCol(.5+(suv-.5)*uCov)*M*.16;                   // mist where no picture falls
  float fg=1.-exp(-max(Zv-28.,0.)*.009);col*=(1.-.4*fg)*uDGain;float o=hid(suv,Zv);
  col=1.25*(1.-exp(-col*1.1));                                                                                    // the brightest folds roll off instead of burning out
  gl_FragColor=vec4(col*o,clamp(M*(uVG.z+uVG.w*smoothstep(.02,.3,L)),0.,.92)*o);}`, dU), 58);
  // the lamp of the projector
  { const s = 9; mesh([LENS.clone().addScaledVector(RIGHT, -s).addScaledVector(UP, -s), LENS.clone().addScaledVector(RIGHT, s).addScaledVector(UP, -s), LENS.clone().addScaledVector(RIGHT, s).addScaledVector(UP, s), LENS.clone().addScaledVector(RIGHT, -s).addScaledVector(UP, s)], [[0, 0], [1, 0], [1, 1], [0, 1]], [0, 1, 2, 0, 2, 3],
    light(`varying vec2 vUv;uniform float uPicL,uDGain;${COMMON}${OCC}
void main(){vec2 d=(vUv-.5)*2.;float r=length(d);float g=exp(-r*r*2600.)*5.+exp(-r*r*160.)*.7+exp(-r*7.)*.16+exp(-abs(d.y)*70.)*exp(-abs(d.x)*3.2)*.22;
  gl_FragColor=vec4(vec3(.8,.95,1.)*g*(.55+2.*uPicL)*(.9+.1*h11(floor(uT*16.)))*uDGain*hid(gl_FragCoord.xy/uRes,1./gl_FragCoord.w),0.);}`, dU), 59); }
  // ---- the shoal: small fish of cold light, see-through, streaming along one long loop through the street. Each fish is a flat strip turned to face the eye;
  // the page moves them (a few hundred points on a curve), the city hides them as it hides the koi, and the koi's body hides those behind it.
  const SN = num('shn', 900), SEG = 6, SLEN = num('shl', 270), SR = num('shr', 4.5), SSP = num('shs', 11);          // fish, bends per fish, the ribbon's length and half-width in metres, metres per second (the loop is 366 m: the ribbon fills three quarters of it, so some of it is nearly always in sight)
  const curve = new THREE.CatmullRomCurve3((window.SHOALPTS || [[-22, 58, 15], [0, 54, 13], [22, 58, 15], [30, 72, 19], [32, 92, 24], [54, 110, 28], [63, 132, 30], [50, 166, 34], [16, 181, 36], [-18, 166, 34], [-31, 132, 30], [-25, 106, 26], [-28, 90, 23], [-28, 72, 19]]).map(p => V(p[0], p[1], p[2] + num('shlift', 0))), true, 'centripetal'); curve.arcLengthDivisions = 2400;
  const SK = 1400, SP = curve.getSpacedPoints(SK), SL = curve.getLength(), S0 = SL * num('sh0', .36) - 33 * SSP; window.SHOALLEN = SL;          // sh0: how far round the loop the first fish are at t=33, the moment of the still
  // The loop: round the back of the hero tower, out on its left, down the street along the fronts of the left row toward the camera, low across the street in front of the hero's dark foot (far under the koi), up along the fronts of the right row and behind that row to the back of the tower again (plan9.py draws it and checks it). 
  const sg = new THREE.InstancedBufferGeometry(); { const p = [], ix = []; for (let i = 0; i <= SEG; i++) { p.push(i / SEG - .5, -.5, 0, i / SEG - .5, .5, 0); if (i < SEG) { const a = i * 2; ix.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
    sg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3)); sg.setIndex(ix); }
  const aP = new THREE.InstancedBufferAttribute(new Float32Array(SN * 3), 3), aT = new THREE.InstancedBufferAttribute(new Float32Array(SN * 3), 3), aD = new THREE.InstancedBufferAttribute(new Float32Array(SN * 4), 4);
  aP.setUsage(THREE.DynamicDrawUsage); aT.setUsage(THREE.DynamicDrawUsage); sg.setAttribute('aP', aP); sg.setAttribute('aT', aT); sg.setAttribute('aD', aD); sg.instanceCount = SN;
  const rnd = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
  const fish = Array.from({ length: SN }, (_, i) => { let d = rnd(i, 1) < .94 ? Math.pow((rnd(i, 2) + rnd(i, 3) + rnd(i, 13)) / 3, 1.15) : rnd(i, 2); d += .03 * Math.sin(25.1 * d + 1);          // one ribbon: thickest a third of the way back from its head, thinning to both ends, with denser and looser stretches and a few stragglers
    const env = Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, d))), .55), a = rnd(i, 4) * 6.283, rr = Math.sqrt(rnd(i, 5)) * (.3 + .7 * env);
    aD.setXYZW(i, 1. + 1.4 * Math.pow(rnd(i, 6), 2), d * 9 + rnd(i, 7) * 1.2, .5 + .5 * rnd(i, 8), rnd(i, 9)); return { d: d * SLEN, a: Math.cos(a) * rr * SR * 1.5, b: Math.sin(a) * rr * SR * .75, w: .15 + .35 * rnd(i, 10), ph: rnd(i, 11) * 6.283, w2: .11 + .2 * rnd(i, 12) }; });
  const sm = new THREE.ShaderMaterial({ uniforms: { ...U, ...occU, uCamUp: { value: UP }, uSGain: { value: num('sg', 1) } }, side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: `attribute vec3 aP,aT;attribute vec4 aD;uniform vec3 uCamUp;uniform float uT;varying vec2 vQ;varying vec4 vD;
void main(){vec3 Vd=normalize(cameraPosition-aP),T=normalize(aT),B=cross(Vd,T);float bl=length(B);B=bl>1e-3?B/bl:vec3(0.,0.,1.);if(dot(B,uCamUp)<0.)B=-B;
  float x=position.x,tl=.5-x,wg=sin(x*6.+uT*(5.+4.*aD.w)+aD.y)*.075*tl*tl;                                    // the body swings, most at the tail
  vQ=vec2(x*2.,position.y*2.);vD=aD;gl_Position=projectionMatrix*viewMatrix*vec4(aP+T*(x*aD.x)+B*((position.y*.44+wg)*aD.x),1.);}`,
    fragmentShader: `varying vec2 vQ;varying vec4 vD;uniform float uSGain;${COMMON}${OCC}
void main(){float x=vQ.x,y=vQ.y,px=fwidth(y)*1.2+.02;
  // a glass fish seen from the side: a clear body with a bright outline, its spine and ribs showing, a bright eye, a forked tail, a low fin on its back
  float u=clamp((x+.42)/1.42,0.,1.),h=.6*pow(4.*u*(1.-u),.6)*mix(.7,1.,u)+.015,ay=abs(y-.04*sin(u*3.14));
  float body=smoothstep(h+px,h-px,ay)*step(-.42,x),rim=body*smoothstep(h-px*3.-.1,h-px,ay);
  float v=clamp((-.36-x)/.62,0.,1.),hf=.1+.72*v,tail=smoothstep(hf+px,hf-px,abs(y))*smoothstep(.5*v*v-px,.5*v*v+px,abs(y)+.25*(1.-v))*step(x,-.36)*smoothstep(-1.,-.94,x);
  float k=clamp((x+.15)/.55,0.,1.),fin=smoothstep(px,-px,ay-h-.3*sin(k*3.14)*step(0.,y))*step(-.15,x)*step(x,.4)*(1.-body);
  float spine=body*smoothstep(.07+px,.07-px,abs(y-.06))*step(.08,u)*step(u,.93),ribs=body*smoothstep(.55,.9,sin(x*44.))*smoothstep(h*.8,h*.3,ay)*step(.2,u)*step(u,.8);
  float eye=smoothstep(.13+px,.13-px,length(vec2((x-.7)*.44,y-.1)*vec2(2.27,1.)));
  float a=body*.1+rim*.55+tail*.24+fin*.16+spine*.5+ribs*.22+eye*.9;if(a<.004)discard;
  vec2 suv=gl_FragCoord.xy/uRes;float Zv=1./gl_FragCoord.w,fg=1.-exp(-max(Zv-45.,0.)*.0065),o=hid(suv,Zv);
  vec3 c=mix(vec3(.12,.78,1.),vec3(.78,.97,1.),.35+.65*vD.w*vD.w)*(1.+.8*eye+.3*spine);
  float I=a*vD.z*(.6+.95*pow(.5+.5*sin(vD.y*2.2-uT*1.7),4.))*(1.-.62*fg)*1.2*uSGain*o;                         // a flash runs down the ribbon as the fish turn, as in a real shoal
  gl_FragColor=vec4(c*I,min(a,1.)*.08*o);}` });
  const sh = new THREE.Mesh(sg, sm); sh.frustumCulled = false; sh.renderOrder = 57.5; scene.add(sh);
  const sa = V(), sb = V(), sc = V(), sn1 = V(), sn2 = V();
  const pathAt = (s, p, t) => { const f = ((s % SL) + SL) % SL / SL * SK, i = Math.min(SK - 1, Math.floor(f)), e = f - i; p.copy(SP[i]).lerp(SP[i + 1], e); const j = (i + 1) % SK, h = (i + SK - 1) % SK; t.copy(SP[i + 1]).sub(SP[i]).multiplyScalar(1 - Math.abs(e - .5)).addScaledVector(sc.copy(SP[e < .5 ? i : j + 1]).sub(SP[e < .5 ? h : j]), Math.abs(e - .5)).normalize(); };
  v9step = (T, eye) => {
    // the veil: where the line from the eye to the lamp goes through the mist, and how bright the film cell is
    const de = LENS.clone().sub(eye), tt = VB.clone().sub(eye).dot(vn_) / de.dot(vn_), hp = eye.clone().addScaledVector(de, tt), hx = hp.clone().sub(VB).dot(vu) + QW / 2, hy = hp.z - VB.z;
    dU.uHot.value.set(hx, hy, hx > 0 && hx < QW && hy > 0 && hy < VH ? 1 : 0);
    const f = T * RATE + D0, i0 = ((Math.floor(f) % ND) + ND) % ND, w = f - Math.floor(f), ws = w * w * (3 - 2 * w); dU.uPicL.value = DL[i0] * (1 - ws) + DL[(i0 + 1) % ND] * ws;
    // the shoal
    const head = S0 + T * SSP;
    for (let i = 0; i < SN; i++) { const F = fish[i], s = head - F.d + 3 * Math.sin(T * F.w2 + F.ph); pathAt(s, sa, sb); const p = aP.array, t = aT.array;
      sn1.set(sb.y, -sb.x, 0).normalize(); sn2.crossVectors(sb, sn1); const a = F.a + 1.6 * Math.sin(T * F.w + F.ph), b = F.b + 1.1 * Math.sin(T * F.w * 1.31 + F.ph * 2.);
      p[i * 3] = sa.x + sn1.x * a + sn2.x * b; p[i * 3 + 1] = sa.y + sn1.y * a + sn2.y * b; p[i * 3 + 2] = sa.z + sn1.z * a + sn2.z * b; t[i * 3] = sb.x; t[i * 3 + 1] = sb.y; t[i * 3 + 2] = sb.z; }
    aP.needsUpdate = true; aT.needsUpdate = true;
  };
}
// ---------------------------------------------------------------- V10: the three new things of V9 raised to the city's quality (the user: "the holograms are kind of low quality compared to the rest of the city")
//   the dancer: no longer a film of the 1890s but a figure with veils of simulated silk (dance10.py -> dancer_a.webp, dancer_b.webp: 108 film cells), thrown on mist that has depth
//               (several sheets, the picture mapped onto each from the lamp), with shafts of light that leave the lamp, go through her bright parts and on into the fog;
//   the shoal:  tiny koi of light with real bodies and long fins, that turn and bank as the school winds along, and whose light falls on the walls and the fog near them;
//   the willow: every lamp a point of light with its own glow, never thinner than a pixel, on strings that swing in the wind (willow10.py -> willow.json; the trunk and the limbs are in the plate).
// On only with v10=1 / window.V10; V9 (v9=1) draws what it drew.
if (V10) {
  const OCC = `uniform sampler2D tG1,tG2,tG3,tC1,tC2,tC3;
float hid(vec2 suv,float Zv){float kd=ZREF/Zv;vec3 pa=plateAt(uFarGeo,suv);float o=pa.z<1e-4?1.:smoothstep(-.05,.015,kd/pa.z-1.);
  vec3 p1=plateAt(tG1,suv);o*=1.-texture2D(tC1,p1.xy).a*(1.-smoothstep(-.05,.015,kd/max(p1.z,1e-4)-1.));
  vec3 p2=plateAt(tG2,suv);o*=1.-texture2D(tC2,p2.xy).a*(1.-smoothstep(-.05,.015,kd/max(p2.z,1e-4)-1.));
  vec3 p3=plateAt(tG3,suv);o*=1.-texture2D(tC3,p3.xy).a*(1.-smoothstep(-.05,.015,kd/max(p3.z,1e-4)-1.));return o;}`;
  const occU = { tG1: { value: geos[1] }, tG2: { value: geos[2] }, tG3: { value: geos[3] }, tC1: { value: cols[1] }, tC2: { value: cols[2] }, tC3: { value: cols[3] } };
  const WVS = 'varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}';
  const BLEND = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };
  const light = (fs, un, vs) => new THREE.ShaderMaterial({ uniforms: { ...U, ...occU, ...un }, vertexShader: vs || WVS, fragmentShader: fs, side: THREE.DoubleSide, depthTest: false, ...BLEND });
  const mesh = (pts, uvs, idx, mat, order) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pts.flatMap(p => [p.x, p.y, p.z])), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uvs.flat()), 2)); g.setIndex(idx); const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.renderOrder = order; scene.add(m); return m; };
  const V = (x, y, z) => new THREE.Vector3(x, y, z), rnd = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
  // ================================================================ the dancer on the mist
  // Same numbers as layout6.VEIL. The film cell is 5.4 m wide and 3.78 m high round her (640 x 448); it is thrown PH metres high, so she stands about 20 m tall, a figure you can read from the street; her veils sweep out past the ends of the bar the mist falls from and are lost there, as a picture thrown wider than its screen is.
  const VW = num('vw', 26), VH = num('vh', 31), VA = num('va', 18) * Math.PI / 180, VB = V(num('vx', -50.6), num('vy', 64.7), num('vz', 43)), PH = num('ph', 46), PW = PH * 640 / 448, PY = num('py', .3);
  const SPR = 7, QW = VW + 2 * SPR, LENS = V(num('lx', -47), num('ly', 79), num('lz', 58)), vu = V(Math.cos(VA), Math.sin(VA), 0), vn_ = V(-Math.sin(VA), Math.cos(VA), 0), up = V(0, 0, 1);          // the lamp (layout6.VEIL, V10): from the street it shows low beside her, under her veil, not on her body
  const at = (a, z, o) => VB.clone().addScaledVector(vu, a).addScaledVector(up, z).addScaledVector(vn_, o || 0);          // a = metres along the veil from its middle, z = above its foot, o = behind it
  const ND = 108, RATE = 8 * num('dsp', .6), D0 = num('d0', 0), NLAY = 5, DEEP = num('vdeep', .15);                    // film cells; cells a second; which cell shows at t=0 (0 puts cell 50, her arms spread and a veil on each side, at t=33, the moment of the still); sheets of mist and how deep they stand together (m; kept thin: the street sees the sheets from the side, and at .9 m her head and arms came out as rows of copies)
  const DL = (() => { const o = new Float32Array(ND); [danA, danB].forEach((t, h) => { const c = document.createElement('canvas'); c.width = 48; c.height = 72; const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(t.image, 0, 0, 48, 72);
      const p = x.getImageData(0, 0, 48, 72).data; for (let i = 0; i < 54; i++) { let s = 0; for (let b = 0; b < 8; b++) for (let a = 0; a < 8; a++) s += p[(((i / 6 | 0) * 8 + b) * 48 + (i % 6) * 8 + a) * 4]; o[h * 54 + i] = s / 64 / 255; } }); return o; })();          // how bright each cell is
  const dU = { tDa: { value: danA }, tDb: { value: danB }, uDan: { value: new THREE.Vector4(ND, RATE, D0, 0) }, uVeil: { value: new THREE.Vector4(QW, VH, PW, PH) }, uBar: { value: VW }, uPy: { value: PY }, uPicL: { value: .1 }, uDGain: { value: num('dg', 1) },
    uVG: { value: new THREE.Vector4(num('vg', 2.9), num('vgh', .7), num('vma', .2), num('vml', .9)) },          // the picture's strength, how much stronger toward the lamp, how much the mist hides of what is behind it (bare, and where the picture is bright)
    uRay: { value: new THREE.Vector3(num('rayb', 1.), num('rayf', .45), num('rayl', 3.)) },                       // the shafts: strength between the lamp and the mist, beyond the mist, and how blurred the picture is in them
    uVB: { value: VB }, uVu: { value: vu }, uVn: { value: vn_ }, uLens: { value: LENS }, uFwd: { value: FWD }, uPl: { value: Array.from({ length: 5 }, () => new THREE.Vector3()) }, uPd: { value: new Float32Array(5) } };
  // the film: cell i lies in sheet a (cells 0-53) or b (54-107), 6 across and 9 down; two cells fade into each other
  const FILM_ = `uniform sampler2D tDa,tDb;uniform vec4 uDan,uVeil;uniform vec3 uVB,uVu,uVn,uLens;uniform float uPy;
vec2 cuv(vec2 p,float i){float k=mod(i,54.);return vec2((mod(k,6.)+p.x)/6.,1.-(floor(k/6.)+1.-p.y)/9.);}
float picG(vec2 p,float blur){float inb=step(0.,p.x)*step(p.x,1.)*step(0.,p.y)*step(p.y,1.);p=clamp(p,.003,.997);vec2 gx=dFdx(p)/vec2(6.,9.)*blur,gy=dFdy(p)/vec2(6.,9.)*blur;
  float f=uT*uDan.y+uDan.z,i0=mod(floor(f),uDan.x),i1=mod(i0+1.,uDan.x),w=fract(f);w=w*w*(3.-2.*w);
  float a=i0<53.5?textureGrad(tDa,cuv(p,i0),gx,gy).r:textureGrad(tDb,cuv(p,i0),gx,gy).r,b=i1<53.5?textureGrad(tDa,cuv(p,i1),gx,gy).r:textureGrad(tDb,cuv(p,i1),gx,gy).r;return mix(a,b,w)*inb;}
float picL(vec2 p,float lod){float inb=step(0.,p.x)*step(p.x,1.)*step(0.,p.y)*step(p.y,1.);p=clamp(p,.02,.98);
  float f=uT*uDan.y+uDan.z,i0=mod(floor(f),uDan.x),i1=mod(i0+1.,uDan.x),w=fract(f);w=w*w*(3.-2.*w);
  float a=i0<53.5?textureLod(tDa,cuv(p,i0),lod).r:textureLod(tDb,cuv(p,i0),lod).r,b=i1<53.5?textureLod(tDa,cuv(p,i1),lod).r:textureLod(tDb,cuv(p,i1),lod).r;return mix(a,b,w)*inb;}
vec2 onFilm(vec3 X){vec3 d=X-uLens;vec3 F=uLens+d*(dot(uVB-uLens,uVn)/dot(d,uVn));return vec2(dot(F-uVB,uVu)/uVeil.z+.5,(F.z-uVB.z-uPy)/uVeil.w);}          // where the light that reaches X left the film: straight lines from the lamp`;
  // a glow in the fog round the picture, drawn first
  const gm = 16; mesh([at(-VW / 2 - gm, -gm * .6), at(VW / 2 + gm, -gm * .6), at(VW / 2 + gm, VH + gm), at(-VW / 2 - gm, VH + gm)], [[0, 0], [1, 0], [1, 1], [0, 1]], [0, 1, 2, 0, 2, 3], light(`varying vec2 vUv;varying vec3 vW;uniform float uPicL,uDGain,uBar;${COMMON}${OCC}uniform vec4 uVeil;
void main(){vec2 q=(vUv-.5)*vec2(uBar+${(2 * gm).toFixed(1)},uVeil.y+${(1.6 * gm).toFixed(1)})-vec2(0.,${(gm * .2).toFixed(1)}-.08*uVeil.y);vec2 d=q/vec2(uBar*.7,uVeil.y*.5);float g=exp(-dot(d,d)*1.1);
  vec2 suv=gl_FragCoord.xy/uRes;float n=.7+.6*fbm(vW.xz*.06+vec2(uT*.03,-uT*.05));float o=hid(suv,1./gl_FragCoord.w);
  gl_FragColor=vec4(vec3(.32,.78,.9)*g*n*(.25+3.2*uPicL)*.2*uDGain*o,0.);}`, dU), 56);
  // the shafts: the light of the film on its way through the fog, from the lamp to the mist and on past it toward the street. Along each line of sight the fog is lit
  // where the film is bright, so her veils throw rays and her body throws a shadow. What stands in front of a stretch of fog hides that stretch.
  const EXT = num('rext', 2.5), pc = [at(-PW / 2, PY), at(PW / 2, PY), at(PW / 2, PY + PH), at(-PW / 2, PY + PH)], pf = pc.map(p => LENS.clone().addScaledVector(p.clone().sub(LENS), EXT)), mid = at(0, PY + PH / 2);
  for (let i = 0; i < 4; i++) { const n = pc[i].clone().sub(LENS).cross(pc[(i + 1) % 4].clone().sub(LENS)).normalize(); if (n.dot(mid.clone().sub(LENS)) < 0) n.negate(); dU.uPl.value[i].copy(n); dU.uPd.value[i] = -n.dot(LENS); }
  { const n = vn_.clone(); if (n.dot(LENS.clone().sub(VB)) < 0) n.negate(); dU.uPl.value[4].copy(n); dU.uPd.value[4] = -n.dot(pf[0]); }
  mesh([LENS, ...pf], [[0, 0], [0, 0], [1, 0], [1, 1], [0, 1]], [0, 1, 2, 0, 2, 3, 0, 3, 4, 0, 4, 1, 1, 2, 3, 1, 3, 4], light(`varying vec3 vW;uniform vec3 uFwd,uPl[5],uRay;uniform float uPd[5],uDGain;${COMMON}${OCC.split('float hid')[0]}${FILM_}
void main(){vec3 ro=cameraPosition,rd=normalize(vW-ro);float t0=0.,t1=1e5;
  for(int i=0;i<5;i++){float dn=dot(uPl[i],rd),d0=dot(uPl[i],ro)+uPd[i];if(dn>1e-6)t0=max(t0,-d0/dn);else if(dn<-1e-6)t1=min(t1,-d0/dn);else if(d0<0.)t1=-1.;}
  if(t1<=t0)discard;
  float cf=dot(rd,uFwd);vec2 suv=gl_FragCoord.xy/uRes;vec3 pa=plateAt(uFarGeo,suv),p1=plateAt(tG1,suv),p2=plateAt(tG2,suv),p3=plateAt(tG3,suv);
  float zF=pa.z>1e-4?ZREF/pa.z:1e6,z1=ZREF/max(p1.z,1e-4),z2=ZREF/max(p2.z,1e-4),z3=ZREF/max(p3.z,1e-4),a1=texture2D(tC1,p1.xy).a,a2=texture2D(tC2,p2.xy).a,a3=texture2D(tC3,p3.xy).a;
  float zs=dot(uVB-uLens,uVn),jit=h21(gl_FragCoord.xy+fract(uT)*61.),acc=0.;
  for(int i=0;i<14;i++){float t=mix(t0,t1,(float(i)+jit)/14.);vec3 X=ro+rd*t;float w=dot(X-uLens,uVn)/zs,Z=t*cf;                    // w: 0 at the lamp, 1 at the mist
    float vis=step(Z,zF)*(1.-a1*step(z1,Z))*(1.-a2*step(z2,Z))*(1.-a3*step(z3,Z));
    float n=.55+.9*n3(X*.16+vec3(uT*.08,0.,-uT*.2));
    acc+=picL(onFilm(X),uRay.z+1.5*abs(w-1.))*vis*n*(w<1.?uRay.x:uRay.y*exp(-(w-1.)*1.5))/(w*w+.4);}
  gl_FragColor=vec4(vec3(.5,.86,1.)*acc*(t1-t0)/14.*.05*uDGain,0.);}`, dU), 57);
  // the mist: NLAY sheets one behind the other, each with its own streaks; the film is mapped onto every one from the lamp, so the picture has depth and holds together as the view leans
  for (let k = 0; k < NLAY; k++) { const o = (.5 - k / (NLAY - 1)) * DEEP;          // the furthest first
    mesh([at(-QW / 2, 0, o), at(QW / 2, 0, o), at(QW / 2, VH, o), at(-QW / 2, VH, o)], [[0, 0], [1, 0], [1, 1], [0, 1]], [0, 1, 2, 0, 2, 3], light(`varying vec2 vUv;varying vec3 vW;uniform vec4 uVG;uniform float uDGain,uBar,uPicL,uLay;${COMMON}${OCC}${FILM_}
void main(){float x=vUv.x*uVeil.x,y=vUv.y*uVeil.y,dn=clamp(1.-vUv.y,0.,1.),xc=x-.5*uVeil.x,lo=uLay*7.31;
  // the mist: it leaves a row of nozzles as a thin even sheet and falls; the wind carries it to one side and pulls it apart, and by the roof little of it is left
  float xm=xc+(2.4+1.6*sin(uT*.21)+.8*sin(uT*.57+1.7))*pow(dn,1.5)+(vn(vec2(y*.11+lo,uT*.3))-.5)*3.*dn;
  float s1=vn(vec2(xm*2.3+lo*3.,(y+uT*5.)*.1)),s2=vn(vec2(xm*.6+7.+lo,(y+uT*3.8)*.055)),s3=fbm(vec2(xm*.13+lo*.37,(y+uT*2.6)*.045)+3.);
  float M=smoothstep(0.,1.2+2.6*dn,.5*uBar+1.5*dn-abs(xm)+(s2-.5)*4.5*dn);
  M*=(.72+.28*s1)*(.82+.18*s2)*mix(1.,smoothstep(.05,.45,s3+.2),smoothstep(.45,1.,dn));
  M*=(1.-.35*smoothstep(.7,1.,dn))*mix(1.,.45+.55*smoothstep(.12,.45,abs(fract(xm*1.25+lo)-.5)),smoothstep(.14,0.,dn));
  M*=smoothstep(0.,.012,dn)*smoothstep(0.,.1,vUv.y);
  // each sheet stands for a slab of mist: the picture is looked up at three depths inside the slab. Five sharp copies of her side by side (the sheets are seen from
  // the street, not from the lamp) become one picture, a little soft and with some depth, as on real mist
  vec3 vd=normalize(vW-cameraPosition);float sl=${(DEEP / (NLAY - 1)).toFixed(3)}/max(abs(dot(vd,uVn)),.2);vec2 pw=(vec2(s2,s1)-.5)*.004,p=onFilm(vW)+pw;float L=0.;
  for(int q=0;q<3;q++)L+=picG(onFilm(vW+vd*((float(q)-1.)/3.*sl))+pw,1.+1.2*dn*dn);L=pow(L/3.,1.5);float Lg=picL(p,4.5);          // (the power opens the silk up: its folds and the places where it lies double stand out from the single sheer layer)
  vec3 e=cameraPosition,de=uLens-e;vec3 hp=e+de*(dot(vW-e,uVn)/dot(de,uVn));float r=length(vW-hp),fl=.93+.07*h11(floor(uT*16.));       // where the eye looks straight at the lamp through this sheet
  vec3 tint=mix(mix(vec3(.10,.74,.92),vec3(.26,.58,1.),.5+.5*sin(uT*.07+y*.05)),vec3(.92,1.,1.),smoothstep(.22,.8,L));          // sheer silk is teal to blue; her body and the folds where the silk lies double are white light
  vec3 col=(tint*L+vec3(.2,.62,.8)*Lg*.12)*M*(uVG.x+uVG.y*exp(-r*.14))*fl*mix(1.15,.8,smoothstep(.06,.22,uPicL));
  col+=vec3(.72,.94,1.)*M*step(r,40.)*(exp(-r*r*.6)*.55+exp(-r*.7)*.14)*fl;                                       // the lamp glares through
  vec2 suv=gl_FragCoord.xy/uRes;float Zv=1./gl_FragCoord.w;col+=fogCol(.5+(suv-.5)*uCov)*M*.16;
  float fg=1.-exp(-max(Zv-28.,0.)*.009);col*=(1.-.4*fg)*uDGain;col=1.08*(1.-exp(-col*.9));float o=hid(suv,Zv);
  float A=clamp(M*(uVG.z+uVG.w*smoothstep(.02,.3,L)),0.,.96),al=1.-pow(1.-A,1./${NLAY.toFixed(1)});
  gl_FragColor=vec4(col*al/max(A,.001)*o,al*o);}`, { ...dU, uLay: { value: k } }), 58 + k * .05); }          // (the sheets in front dim the ones behind: each gives its share, so that together they give col)
  // the lamp of the projector
  { const s = 9; mesh([LENS.clone().addScaledVector(RIGHT, -s).addScaledVector(UP, -s), LENS.clone().addScaledVector(RIGHT, s).addScaledVector(UP, -s), LENS.clone().addScaledVector(RIGHT, s).addScaledVector(UP, s), LENS.clone().addScaledVector(RIGHT, -s).addScaledVector(UP, s)], [[0, 0], [1, 0], [1, 1], [0, 1]], [0, 1, 2, 0, 2, 3],
    light(`varying vec2 vUv;uniform float uPicL,uDGain;${COMMON}${OCC}
void main(){vec2 d=(vUv-.5)*2.;float r=length(d);float g=exp(-r*r*2600.)*4.+exp(-r*r*160.)*.4+exp(-r*7.)*.08+exp(-abs(d.y)*70.)*exp(-abs(d.x)*3.2)*.16;
  gl_FragColor=vec4(vec3(.8,.95,1.)*g*(.55+2.*uPicL)*(.93+.07*h11(floor(uT*16.)))*uDGain*hid(gl_FragCoord.xy/uRes,1./gl_FragCoord.w),0.);}`, dU), 59); }
  // ================================================================ the shoal: tiny koi of light
  // One fish is modelled once (a body, a long forked tail, a fin on its back, two long fins at its sides) and drawn SN times. Each has its own place in the ribbon,
  // and the ribbon itself winds from side to side as it goes; a fish points the way it is moving and leans into its turns. Bodies hide what swims behind them
  // (so a crowd of them is a crowd, not a white patch); the fins are sheer. Their light reaches the walls and the fog through shoalLight() in the layers' shaders.
  const SN = num('shn', 720), SLEN = num('shl', 270), SR = num('shr', 4.5), SSP = num('shs', 10);
  const curve = new THREE.CatmullRomCurve3((window.SHOALPTS || [[-22, 58, 15], [0, 54, 13], [22, 58, 15], [30, 72, 19], [32, 92, 24], [54, 110, 28], [63, 132, 30], [50, 166, 34], [16, 181, 36], [-18, 166, 34], [-31, 132, 30], [-25, 106, 26], [-28, 90, 23], [-28, 72, 19]]).map(p => V(p[0], p[1], p[2] + num('shlift', 0))), true, 'centripetal'); curve.arcLengthDivisions = 2400;
  const SK = 1400, SP = curve.getSpacedPoints(SK), SL = curve.getLength(), S0 = SL * num('sh0', .36) - 33 * SSP;          // the same loop as V9 (plan9.py draws and checks it)
  const fishGeo = (fins) => { const P = [], N = [], F = [], Q = [], I = []; const add = (p, n, part, s, t) => { P.push(...p); N.push(...n); F.push(part); Q.push(s, t); return P.length / 3 - 1; };
    const grid = (nu, nv, fn) => { const b = P.length / 3; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) fn(i / nu, j / nv); for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = b + i * (nv + 1) + j; I.push(a, a + nv + 1, a + 1, a + 1, a + nv + 1, a + nv + 2); } };
    const hh = u => .028 + .1 * Math.pow(Math.sin(Math.PI * Math.pow(u, .6)), .9), hw = u => hh(u) * .8;          // half its height and half its width along the body (nose at u=0, the root of the tail at 1)
    if (!fins) grid(13, 10, (u, v) => { const a = v * 6.2832, c = Math.cos(a), s = Math.sin(a), n = [0, c / hw(u), s / hh(u)], l = Math.hypot(n[1], n[2]); add([.5 - .8 * u, hw(u) * c, hh(u) * s * (s > 0 ? 1 : .85)], [0, n[1] / l, n[2] / l], 0, u, v); });
    else { grid(8, 6, (s, t) => { const al = (t - .5) * 1.25, len = .3 + .4 * Math.pow(Math.abs(2 * t - 1), .7); add([-.3 - len * s * Math.cos(al), 0, len * s * Math.sin(al)], [0, 1, 0], 1, s, t); });                       // the tail: long and forked
      grid(6, 2, (s, t) => { const x = .2 - .38 * s, u = (.5 - x) / .8; add([x - .09 * t, 0, hh(u) * .95 + .14 * t * (.35 + .65 * Math.sin(Math.PI * s))], [0, 1, 0], 2, t, s); });                                                  // the fin on its back
      for (const sg of [-1, 1]) grid(4, 3, (s, t) => add([.25 - s * (.42 - .12 * (t - .5)), sg * (.07 + s * (.3 + .18 * (t - .5))), -.04 - s * (.1 + .04 * (t - .5))], [0, 0, 1], 3, s, t)); }                              // the long fins at its sides
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(N), 3)); g.setAttribute('aPart', new THREE.BufferAttribute(new Float32Array(F), 1)); g.setAttribute('aFin', new THREE.BufferAttribute(new Float32Array(Q), 2)); g.setIndex(I); return g; };
  const aP = new THREE.InstancedBufferAttribute(new Float32Array(SN * 3), 3), aT = new THREE.InstancedBufferAttribute(new Float32Array(SN * 4), 4), aD = new THREE.InstancedBufferAttribute(new Float32Array(SN * 4), 4);
  aP.setUsage(THREE.DynamicDrawUsage); aT.setUsage(THREE.DynamicDrawUsage);
  const dens = d => Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, d))), .55);
  const fish = Array.from({ length: SN }, (_, i) => { let d = rnd(i, 1) < .94 ? (rnd(i, 2) + rnd(i, 3)) / 2 : rnd(i, 2); d += .03 * Math.sin(25.1 * d + 1); const env = dens(d), a = rnd(i, 4) * 6.283, rr = Math.sqrt(rnd(i, 5)) * (.35 + .65 * env);
    aD.setXYZW(i, 1.5 + 1.7 * Math.pow(rnd(i, 6), 2), d * 9 + rnd(i, 7) * 1.2, .55 + .45 * rnd(i, 8), rnd(i, 9)); return { d: d * SLEN, a: Math.cos(a) * rr * SR * 1.4, b: Math.sin(a) * rr * SR * .75, w: .15 + .35 * rnd(i, 10), ph: rnd(i, 11) * 6.283, w2: .11 + .2 * rnd(i, 12) }; });
  const FVS = `uniform float uT;attribute vec3 aP;attribute vec4 aT,aD;attribute float aPart;attribute vec2 aFin;varying vec3 vN,vW,vL;varying vec2 vFin;varying float vPart;varying vec4 vD;
void main(){vec3 p=position;float x=p.x,sw=uT*(3.6+2.4*aD.w)+aD.y*7.;
  float amp=.01+.1*pow(clamp(.5-x,0.,1.4),2.);p.y+=amp*sin(x*7.+sw)*(aPart>2.5?.3:1.);                         // it swims: a wave runs down the body and grows toward the tail
  if(aPart>.5&&aPart<1.5)p.y+=.09*aFin.x*aFin.x*sin(x*9.+sw-1.7);                                              // the sheer end of the tail trails after it
  if(aPart>2.5){float fl=sin(sw*.45+sign(position.y)*.7);p.z+=aFin.x*.09*fl;p.y+=sign(position.y)*aFin.x*.04*fl;}  // the side fins row
  vec3 f=normalize(aT.xyz),r=normalize(cross(vec3(0.,0.,1.),f)),u=cross(f,r);float cr=cos(aT.w),sr=sin(aT.w);vec3 r2=r*cr+u*sr,u2=u*cr-r*sr;   // it points where it goes and leans into the turn
  vW=aP+(f*p.x+r2*p.y+u2*p.z)*aD.x;vN=f*normal.x+r2*normal.y+u2*normal.z;vL=position;vPart=aPart;vFin=aFin;vD=aD;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`;
  // (ndv is held at 1 or under: two unit vectors can give 1.0000001, a power of a negative number is not a number, and the glow pass spreads that one pixel into a black block)
  const FFS = `varying vec3 vN,vW,vL;varying vec2 vFin;varying float vPart;varying vec4 vD;uniform float uSGain;${COMMON}${OCC}
void main(){vec3 Vd=normalize(cameraPosition-vW),N=normalize(vN);float ndv=min(abs(dot(N,Vd)),1.),fr=pow(1.-ndv,1.5);vec3 cold=mix(vec3(.08,.6,1.),vec3(.62,.95,1.),vD.w*vD.w),c;float a;
  if(vPart<.5){float pt=smoothstep(.5,.6,n3(vec3(vL.x*4.5+vD.y*3.,vL.y*4.,vL.z*5.+vD.w*19.)))*smoothstep(-.05,.03,vL.z);                 // where the big koi is red, these are white light
    float sc=1.,eye=smoothstep(.03,.014,length(vec3(vL.x-.4,abs(vL.y)-.055,vL.z-.02)));
    c=cold*(.5+1.*fr)*sc+vec3(.8,.95,1.)*pt*(.45+.3*fr)+vec3(1.)*eye*1.4;a=(.5+.4*fr+.2*pt)*smoothstep(0.,.3,ndv);}                 // (it fades out where its surface turns away from the eye: a soft outline, no jagged pixels)
  else{float rays=.5+.5*smoothstep(.15,.85,abs(fract(vFin.y*(vPart<1.5?11.:7.)+.4*vFin.x)-.5)*2.),edge=smoothstep(.7,1.,vFin.x);
    float eb=min(min(vFin.y,1.-vFin.y),1.-vFin.x);c=cold*(.3+.5*rays+.5*edge)*(1.-.3*vFin.x);a=(.26+.2*rays+.25*edge)*(1.-.45*vFin.x*vFin.x)*smoothstep(0.,max(fwidth(eb)*2.,.05),eb);}
  vec2 suv=gl_FragCoord.xy/uRes;float Zv=1./gl_FragCoord.w,fg=1.-exp(-max(Zv-45.,0.)*.0065),o=hid(suv,Zv);
  float I=vD.z*(.72+.4*pow(.5+.5*sin(vD.y*2.2-uT*1.7),4.))*(1.-.55*fg)*.85*uSGain;                              // a flash runs down the ribbon as the fish turn
  c=mix(c,fogCol(.5+(suv-.5)*uCov),.35*fg);a*=o;if(a<.01)discard;
  gl_FragColor=vec4(c*I*a,a*(vPart<.5?.42:.2));}`;
  for (const fins of [0, 1]) { const g = fishGeo(fins); g.setAttribute('aP', aP); g.setAttribute('aT', aT); g.setAttribute('aD', aD); g.instanceCount = SN;
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { ...U, ...occU, uSGain: { value: num('sg', 1) } }, vertexShader: FVS, fragmentShader: FFS, side: THREE.DoubleSide, ...BLEND, depthTest: true, depthWrite: !fins })); m.frustumCulled = false; m.renderOrder = 57.4 + fins * .2; scene.add(m); }
  const sa = V(), sb = V(), sc = V(), sn1 = V(), sn2 = V(), q0 = V(), q1 = V(), q2 = V();
  const pathAt = (s, p, t) => { const f = ((s % SL) + SL) % SL / SL * SK, i = Math.min(SK - 1, Math.floor(f)), e = f - i; p.copy(SP[i]).lerp(SP[i + 1], e); const j = (i + 1) % SK, h = (i + SK - 1) % SK; t.copy(SP[i + 1]).sub(SP[i]).multiplyScalar(1 - Math.abs(e - .5)).addScaledVector(sc.copy(SP[e < .5 ? i : j + 1]).sub(SP[e < .5 ? h : j]), Math.abs(e - .5)).normalize(); };
  // where a place in the ribbon (d metres behind its head, a and b metres off its middle line) is at time T: the middle line itself winds, in long slow waves that travel down it
  const place = (d, a, b, T, out) => { const s = S0 + T * SSP - d; pathAt(s, sa, sb); sn1.set(sb.y, -sb.x, 0).normalize(); sn2.crossVectors(sb, sn1);
    const ua = 2.6 * Math.sin(.045 * s - .5 * T) + 1.2 * Math.sin(.11 * s + .33 * T + 1.3), ub = 1.4 * Math.sin(.06 * s - .41 * T + .7); return out.copy(sa).addScaledVector(sn1, a + ua).addScaledVector(sn2, b + ub); };
  const fplace = (F, T, out) => place(F.d - 3 * Math.sin(T * F.w2 + F.ph), F.a + 1.6 * Math.sin(T * F.w + F.ph), F.b + 1.1 * Math.sin(T * F.w * 1.31 + F.ph * 2.), T, out);
  // ================================================================ the willow of light
  const wU = { uWind: { value: new THREE.Vector2(WL.wind[0], WL.wind[1]) }, uSway: { value: num('sway', 1) }, uWGain: { value: num('wg', 1) }, uWc: { value: V(...WL.c) } };
  const STRAND = `uniform vec2 uWind;uniform float uSway;
vec3 strandPos(vec3 root,float L,float d,vec2 k,float ph){float u=d/max(L,.1);vec2 off=k*pow(d,1.6);                       // how it hangs: nearly straight down, held a little to one side
  float g=.6*sin(uT*.42+root.x*.21+root.y*.16)+.4*sin(uT*.19+root.y*.33+1.7),w0=2.6/sqrt(L+1.);                          // gusts cross the tree; a long string swings slowly
  off+=(uWind*(g*.9+.45*sin(uT*w0+ph))+vec2(-uWind.y,uWind.x)*.5*sin(uT*w0*1.31+ph*2.3))*uSway*d*(.35+.65*u)*.06;
  return root+vec3(off,-d+dot(off,off)/(2.*max(d,.5)));}`;
  const WCOL = WL.col.map(c => new THREE.Vector3(...c));
  { const nl = WL.s.reduce((n, s) => n + s.length - 9, 0) + WL.w.length, R = new Float32Array(nl * 3), S = new Float32Array(nl * 4), Q = new Float32Array(nl * 4); let k = 0;
    for (const s of WL.s) for (let j = 9; j < s.length; j++, k++) { R.set([s[0], s[1], s[2]], k * 3); S.set([s[3], s[j], s[4], s[5]], k * 4); const c = WCOL[s[7]]; Q.set([s[6], s[7], s[8] * (.3 + 1.5 * Math.pow(rnd(k, 3), 3)), rnd(k, 1)], k * 4); }          // most lamps are dim, a few sparkle
    for (const w of WL.w) { R.set([w[0], w[1], w[2]], k * 3); S.set([1, 0, 0, 0], k * 4); Q.set([0, w[3], .8, rnd(k, 1)], k * 4); k++; }
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    g.setAttribute('aRoot', new THREE.InstancedBufferAttribute(R, 3)); g.setAttribute('aS', new THREE.InstancedBufferAttribute(S, 4)); g.setAttribute('aQ', new THREE.InstancedBufferAttribute(Q, 4)); g.instanceCount = nl;
    const m = new THREE.Mesh(g, light(`varying vec2 vQ;varying vec4 vC;varying float vI;uniform float uWGain;uniform vec3 uWcol[3];${COMMON}${OCC}
void main(){float r2=dot(vQ,vQ),g=exp(-r2*1.15)+.03*exp(-sqrt(r2)*1.2);if(g<.004)discard;vec2 suv=gl_FragCoord.xy/uRes;float Zv=1./gl_FragCoord.w,fg=1.-exp(-max(Zv-45.,0.)*.0065);
  vec3 c=mix(uWcol[int(vC.y+.5)],vec3(1.),.35*exp(-r2*3.));float tw=.8+.2*sin(uT*(1.2+2.2*vC.w)+vC.w*40.);                // each lamp flickers a little, at its own pace
  gl_FragColor=vec4(c*g*vI*vC.z*tw*(1.-.45*fg)*1.1*uWGain*hid(suv,Zv),0.);}`, { ...wU, uWcol: { value: WCOL } },
      `attribute vec3 aRoot;attribute vec4 aS,aQ;varying vec2 vQ;varying vec4 vC;varying float vI;${COMMON.split('vec3 air(')[0]}${STRAND}
void main(){vec4 mv=viewMatrix*vec4(strandPos(aRoot,aS.x,aS.y,aS.zw,aQ.x),1.);float px=-mv.z*2./(projectionMatrix[1][1]*uRes.y),s=.08,se=max(s,.85*px);           // never smaller than a pixel: a lamp too small to see is drawn a pixel wide and that much dimmer
  vI=s*s/(se*se);vQ=position.xy*4.5;vC=aQ;mv.xy+=position.xy*se*4.5;gl_Position=projectionMatrix*mv;}`)); m.frustumCulled = false; m.renderOrder = 57.9; scene.add(m);
    // the strings themselves: thin cords that glow faintly between the lamps
    const NSEG = 12, cp = [], ci = []; for (let i = 0; i <= NSEG; i++) { cp.push(i / NSEG, -1, 0, i / NSEG, 1, 0); if (i < NSEG) { const a = i * 2; ci.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
    const ns = WL.s.length, R2 = new Float32Array(ns * 3), S2 = new Float32Array(ns * 4), Q2 = new Float32Array(ns * 4); WL.s.forEach((s, i) => { R2.set([s[0], s[1], s[2]], i * 3); S2.set([s[3], 0, s[4], s[5]], i * 4); Q2.set([s[6], s[7], s[8], 0], i * 4); });
    const cg = new THREE.InstancedBufferGeometry(); cg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(cp), 3)); cg.setIndex(ci); cg.setAttribute('aRoot', new THREE.InstancedBufferAttribute(R2, 3)); cg.setAttribute('aS', new THREE.InstancedBufferAttribute(S2, 4)); cg.setAttribute('aQ', new THREE.InstancedBufferAttribute(Q2, 4)); cg.instanceCount = ns;
    const cm = new THREE.Mesh(cg, light(`varying vec2 vQ;varying vec4 vC;varying float vI;uniform float uWGain;uniform vec3 uWcol[3];${COMMON}${OCC}
void main(){vec2 suv=gl_FragCoord.xy/uRes;float Zv=1./gl_FragCoord.w;gl_FragColor=vec4(uWcol[int(vC.y+.5)]*(1.-vQ.y*vQ.y)*vI*vC.z*.28*uWGain*(1.-.4*(1.-exp(-max(Zv-45.,0.)*.0065)))*hid(suv,Zv),0.);}`, { ...wU, uWcol: { value: WCOL } },
      `attribute vec3 aRoot;attribute vec4 aS,aQ;varying vec2 vQ;varying vec4 vC;varying float vI;${COMMON.split('vec3 air(')[0]}${STRAND}
void main(){vec4 mv=viewMatrix*vec4(strandPos(aRoot,aS.x,position.x*aS.x,aS.zw,aQ.x),1.);float px=-mv.z*2./(projectionMatrix[1][1]*uRes.y),hw=max(.035,.7*px);vI=.035/hw;vQ=position.xy;vC=aQ;mv.x+=position.y*hw;gl_Position=projectionMatrix*mv;}`)); cm.frustumCulled = false; cm.renderOrder = 57.85; scene.add(cm);
    // its light in the fog: a soft glow round the crown and down where the strings hang
    const c = V(...WL.c), hs = WL.R + 9; mesh([[-1, -1.25], [1, -1.25], [1, .75], [-1, .75]].map(([a, b]) => c.clone().addScaledVector(RIGHT, a * hs).addScaledVector(UP, b * hs)), [[0, 0], [1, 0], [1, 1], [0, 1]], [0, 1, 2, 0, 2, 3], light(`varying vec2 vUv;varying vec3 vW;uniform float uWGain;${COMMON}${OCC}
void main(){vec2 d=(vUv-vec2(.5,.6))*vec2(2.,2.3);float g=exp(-dot(d,d)*2.6),n=.65+.7*fbm(vW.xz*.07+vec2(uT*.025,-uT*.04));gl_FragColor=vec4(vec3(.42,.8,.95)*g*n*.08*uWGain*hid(gl_FragCoord.xy/uRes,1./gl_FragCoord.w),0.);}`, wU), 57.8); }
  const SLT = Array.from({ length: 8 }, (_, k) => (k + .5) / 8);
  v9step = (T, eye) => {
    const f = T * RATE + D0, i0 = ((Math.floor(f) % ND) + ND) % ND, w = f - Math.floor(f), ws = w * w * (3 - 2 * w); dU.uPicL.value = DL[i0] * (1 - ws) + DL[(i0 + 1) % ND] * ws;
    const p = aP.array, t = aT.array, dt = .3;
    for (let i = 0; i < SN; i++) { const F = fish[i]; fplace(F, T, q0); fplace(F, T + dt, q1); fplace(F, T + 2 * dt, q2); q2.sub(q1).normalize(); q1.sub(q0).normalize();
      let roll = Math.max(-.7, Math.min(.7, -(q1.x * q2.y - q1.y * q2.x) / dt * 1.6));
      if (FORM && i < FORM.n) { let e = Math.min(1, Math.max(0, FORM.k * 1.7 - .7 * rnd(i, 21))); e = e * e * (3 - 2 * e);          // each fish leaves the ribbon in its own time, takes its place in the figure and idles there, looking at you
        q2.set(FORM.p[i * 3], FORM.p[i * 3 + 1], FORM.p[i * 3 + 2]).addScaledVector(RIGHT, .3 * Math.sin(T * (.8 + F.w) + F.ph)).addScaledVector(UP, .2 * Math.sin(T * (.6 + F.w2) + F.ph * 2));
        q0.lerp(q2, e); q1.lerp(sc.copy(RIGHT).multiplyScalar(rnd(i, 22) < .5 ? -.55 : .55).addScaledVector(UP, .1).addScaledVector(FWD, -.8), e).normalize(); roll *= 1 - e;
        const D = aD.array, D0 = FORM.d0 || (FORM.d0 = D.slice()); D[i * 4] = D0[i * 4] * (1 - FORM.small * e); D[i * 4 + 2] = D0[i * 4 + 2] + (FORM.bright - D0[i * 4 + 2]) * e; }          // in the figure a fish is smaller and burns evenly, so the strokes are fine and steady          // (turned most of the way to the eye, so a fish is no longer than a stroke is wide)
      p[i * 3] = q0.x; p[i * 3 + 1] = q0.y; p[i * 3 + 2] = q0.z; t[i * 4] = q1.x; t[i * 4 + 1] = q1.y; t[i * 4 + 2] = q1.z; t[i * 4 + 3] = roll; }
    aP.needsUpdate = true; aT.needsUpdate = true; if (FORM) aD.needsUpdate = true;
    for (let k = 0; k < 8; k++) { place(SLT[k] * SLEN, 0, 0, T, q0).applyMatrix4(VIEW0); U.uSL.value[k].set(q0.x, q0.y, q0.z, dens(SLT[k]) * koi.uOp.value); }          // the shoal's light, for the layers
  };
  // ================================================================ V11: maglev lines (rails of light with no pillars, and the trains that ride them)
  // A line is given as it should lie in the picture (across -1..1, up -.56..+.56, metres from the eye) and turned into a path in the city. The far one runs high
  // behind every tower, the middle one behind the main tower and in front of the left one, the near one low across the foot of the main tower's screen.
  if (V11) {
    const scr = (sx, sy, Z) => CAM0.clone().addScaledVector(RIGHT, sx * Z).addScaledVector(UP, sy * Z).addScaledVector(FWD, Z);
    const mkLine = (pts, col) => { const c = new THREE.CatmullRomCurve3(pts.map(q => scr(...q)), false, 'centripetal'), len = c.getLength(), n = Math.ceil(len / 2); return { P: c.getSpacedPoints(n), len, d: len / n, col: new THREE.Vector3(...col) }; };
    const lat = (L, s, q, t) => { const f = Math.min(L.P.length - 1.001, Math.max(0, s / L.d)), i = Math.floor(f); q.copy(L.P[i]).lerp(L.P[i + 1], f - i); if (t) t.copy(L.P[i + 1]).sub(L.P[i]).normalize(); return q; };
    const LINES = [
      mkLine([[-1.45, .52, 560], [-.8, .44, 470], [-.4, .37, 430], [0, .3, 410], [.4, .24, 400], [.8, .17, 410], [1.45, .05, 470]], [.2, 1, .72]),
      mkLine([[1.5, .27, 330], [.78, .2, 270], [.42, .12, 250], [.1, .06, 240], [-.25, .02, 235], [-.6, -.02, 225], [-1.45, -.12, 215]], [.8, .3, 1]),
      mkLine([[-1.5, -.413, 150], [-.9, -.349, 118], [-.45, -.301, 102], [-.1, -.28, 96], [.2, -.2835, 97], [.5, -.3145, 106], [.9, -.372, 128], [1.5, -.44, 170]], [1, .6, .14])];          // level, 32 m up
    const RFS = `varying vec2 vUv;varying float vC;uniform vec3 uCol;${COMMON}${OCC}
void main(){float v=abs(vUv.y),core=smoothstep(vC*1.7,vC*.5,v),halo=(1.-v)*(1.-v),pulse=pow(.5+.5*sin(vUv.x*.045-uT*2.2),10.);
  float Zv=1./gl_FragCoord.w,fa=exp(-Zv*.0021),o=hid(gl_FragCoord.xy/uRes,Zv);
  gl_FragColor=vec4((uCol*(core*(.5+1.3*pulse)+halo*(.08+.3*pulse))+vec3(1.)*core*pulse*.5)*fa*o,0.);}`;
    const RVS = 'varying vec2 vUv;varying float vC;attribute float aC;void main(){vUv=uv;vC=aC;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}';
    const ta = V(), tb = V(), tc = V(), td = V(), up0 = V(0, 0, 1);
    for (const L of LINES) { const n = L.P.length, pos = new Float32Array(n * 6), uv = new Float32Array(n * 4), aC = new Float32Array(n * 2), ix = [];
      for (let i = 0; i < n; i++) { const q = L.P[i]; ta.copy(L.P[Math.min(n - 1, i + 1)]).sub(L.P[Math.max(0, i - 1)]).normalize(); tb.copy(q).sub(CAM0); const Z = tb.dot(FWD), hw = Math.max(1.1, 4.5 * Z / 960); tc.crossVectors(ta, tb).normalize();
        for (let k = 0; k < 2; k++) { const e = i * 2 + k, sg = k ? 1 : -1; pos[e * 3] = q.x + tc.x * hw * sg; pos[e * 3 + 1] = q.y + tc.y * hw * sg; pos[e * 3 + 2] = q.z + tc.z * hw * sg; uv[e * 2] = i * L.d; uv[e * 2 + 1] = sg; aC[e] = Math.max(.22, 1.1 * Z / 960) / hw; }
        if (i < n - 1) { const e = i * 2; ix.push(e, e + 2, e + 1, e + 1, e + 2, e + 3); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setAttribute('aC', new THREE.BufferAttribute(aC, 1)); g.setIndex(ix);
      const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { ...U, ...occU, uCol: { value: L.col } }, vertexShader: RVS, fragmentShader: RFS, side: THREE.DoubleSide, ...BLEND, depthTest: true })); m.frustumCulled = false; m.renderOrder = 56; scene.add(m); }
    // a train: a ten-sided section (skirts, lower sides, a band of windows each side, shoulders, roof, underside) swept along the line; uv.x = metres from the nose, uv.y = round the section
    const SEC = [[-.4, 0], [-.5, .18], [-.5, .42], [-.47, .72], [-.3, 1], [.3, 1], [.47, .72], [.5, .42], [.5, .18], [.4, 0], [-.4, 0]];
    const TFS = `varying vec2 vUv;varying vec3 vW;uniform vec3 uCol;uniform float uLen,uCar,uSeed;${COMMON}${OCC}
void main(){float x=vUv.x,sv=vUv.y*10.-1e-3,seg=floor(sv),f=fract(sv),car=floor(x/uCar),cx=x-car*uCar;
  vec2 suv=gl_FragCoord.xy/uRes;float Zv=1./gl_FragCoord.w,o=hid(suv,Zv);if(o<.02)discard;
  vec3 N=normalize(cross(dFdx(vW),dFdy(vW))),Vd=normalize(cameraPosition-vW);if(dot(N,Vd)<0.)N=-N;
  vec3 fc=fogCol(.5+(suv-.5)*uCov);float joint=smoothstep(0.,.3,cx)*smoothstep(0.,.3,uCar-cx),fres=pow(1.-max(dot(N,Vd),0.),3.),bot=step(8.5,seg);
  vec3 body=(vec3(.035,.045,.06)+fc*(.1+.75*fres))*joint;                                                                            // a dark gloss shell: at grazing angles it mirrors the city's light
  float wl=step(1.5,seg)*step(seg,2.5),wr=step(5.5,seg)*step(seg,6.5),wx=fract(cx/1.7),lit=step(.22,h11(floor(cx/1.7)+car*31.+uSeed*7.));
  float wn=(wl+wr)*smoothstep(.1,.17,wx)*smoothstep(.9,.83,wx)*smoothstep(.1,.22,f)*smoothstep(.95,.8,f)*step(1.5,cx)*step(cx,uCar-1.5)*step(11.,x)*step(x,uLen-11.);
  vec3 em=vec3(1.,.93,.8)*wn*lit*1.6;
  em+=uCol*joint*bot*(1.5*(smoothstep(.05,.09,f)*smoothstep(.2,.16,f)+smoothstep(.8,.84,f)*smoothstep(.95,.91,f))+.1);                 // under it: two thin strips of the field that carries it
  em+=uCol*.8*joint*(step(seg,.5)*smoothstep(.3,.1,f)+step(7.5,seg)*step(seg,8.5)*smoothstep(.7,.9,f));                              // the lower edge of each skirt
  em+=uCol*.5*(step(.5,seg)*step(seg,1.5)*smoothstep(.78,.86,f)+step(6.5,seg)*step(seg,7.5)*smoothstep(.22,.14,f));                   // one line of colour under the windows
  em+=vec3(1.,.96,.88)*2.4*smoothstep(2.4,.5,x)+vec3(1.,.08,.04)*1.8*smoothstep(uLen-2.4,uLen-.5,x);                                  // white at the nose, red at the tail
  float fa=exp(-Zv*.0024);gl_FragColor=vec4((mix(fc,body,fa)+em*mix(.5,1.,fa))*o,o);}`;
    const sAt = (L, sx) => { let b = 0, bd = 1e9; L.P.forEach((q, i) => { tb.copy(q).sub(CAM0); const d = Math.abs(tb.dot(RIGHT) / tb.dot(FWD) - sx); if (d < bd) { bd = d; b = i; } }); return b * L.d; };          // where along a line it stands at a place across the picture
    const mkTrain = (L, o) => { const len = o.cars * o.car, NS = Math.round(len / 3), g = new THREE.BufferGeometry(), pos = new Float32Array((NS + 1) * 33), uv = new Float32Array((NS + 1) * 22), ix = [];
      for (let j = 0; j <= NS; j++) for (let k = 0; k < 11; k++) { const e = j * 11 + k; uv[e * 2] = j / NS * len; uv[e * 2 + 1] = k / 10; if (j < NS && k < 10) ix.push(e, e + 11, e + 1, e + 1, e + 11, e + 12); }
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(ix);
      const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { ...U, ...occU, uCol: { value: L.col }, uLen: { value: len }, uCar: { value: o.car }, uSeed: { value: o.seed || 0 } }, vertexShader: WVS, fragmentShader: TFS, side: THREE.DoubleSide, ...BLEND, depthTest: true, depthWrite: true }));
      m.frustumCulled = false; m.renderOrder = 56.5; scene.add(m); const tr = { L, g, pos, NS, len, ...o }; const sm = sAt(L, o.at); tr.off = (o.dir > 0 ? sm + len / 2 : L.len - sm + len / 2) - 33 * o.v; return tr; };          // at = where across the picture its middle is at t=33 (the still)
    const TRAINS = [mkTrain(LINES[0], { cars: 9, car: 26, v: 58, dir: 1, at: -.55, gap: 300, w: 6, h: 7, seed: 1 }), mkTrain(LINES[1], { cars: 5, car: 22, v: 40, dir: -1, at: -.35, gap: 200, w: 3.7, h: 4.3, seed: 2 }),
      mkTrain(LINES[2], { cars: 3, car: 18, v: 24, dir: 1, at: .02, gap: 250, w: 3.4, h: 3.9, seed: 3 })];
    v11step = T => { for (const tr of TRAINS) { const L = tr.L, span = L.len + tr.len + tr.gap, s0 = ((T * tr.v + tr.off) % span + span) % span, sN = tr.dir > 0 ? s0 : L.len - s0, p = tr.pos;
      for (let j = 0; j <= tr.NS; j++) { const d = j / tr.NS * tr.len, e2 = Math.min(d, tr.len - d); lat(L, sN - tr.dir * d, ta, tb); if (tr.dir < 0) tb.negate();
        tc.crossVectors(tb, up0).normalize(); td.crossVectors(tc, tb); const kw = .45 + .55 * sstep(e2, 0, 7), kh = .3 + .7 * sstep(e2, 0, 12);
        for (let k = 0; k < 11; k++) { const a = SEC[k][0] * tr.w * kw, b = .9 + SEC[k][1] * tr.h * kh, e = (j * 11 + k) * 3; p[e] = ta.x + tc.x * a + td.x * b; p[e + 1] = ta.y + tc.y * a + td.y * b; p[e + 2] = ta.z + tc.z * a + td.z * b; } }
      tr.g.attributes.position.needsUpdate = true; } };
    // ---------------------------------------------------------------- flying traffic: strings of small lights along lanes between the towers; two lanes go away into the fog, the others cross
    const mkPath = pts => { const c = new THREE.CatmullRomCurve3(pts.map(q => scr(...q)), false, 'centripetal'); return { c, len: c.getLength() }; };
    const LANES = [[mkPath([[-.62, .6, 150], [-.44, .42, 250], [-.31, .31, 420], [-.23, .25, 760]]), 64, 34], [mkPath([[.8, .6, 160], [.64, .43, 270], [.53, .34, 450], [.47, .29, 800]]), 64, 30],
      [mkPath([[-1.5, .3, 720], [-.5, .36, 650], [.3, .41, 630], [1.5, .5, 700]]), 80, 50], [mkPath([[1.5, 0, 300], [.62, .1, 335], [0, .2, 385], [-.6, .27, 410], [-1.5, .31, 450]]), 60, 38],
      [mkPath([[-1.5, .08, 190], [-.8, .13, 205], [-.2, .2, 230], [.3, .3, 280], [.6, .42, 380], [.75, .5, 600]]), 56, 28]];
    const NV = LANES.reduce((n, l) => n + l[1], 0), vP = new THREE.InstancedBufferAttribute(new Float32Array(NV * 4), 4), vC = new THREE.InstancedBufferAttribute(new Float32Array(NV * 3), 3), vT = new THREE.InstancedBufferAttribute(new Float32Array(NV * 3), 3);
    { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('aP', vP); g.setAttribute('aC', vC); g.setAttribute('aT', vT); g.instanceCount = NV;
      const NEON = [[1, .2, .6], [.3, 1, .5], [.2, .9, 1], [.7, .35, 1]]; let e = 0;
      LANES.forEach((l, li) => { for (let i = 0; i < l[1]; i++, e++) vC.array.set(rnd(i, li + 3) < .16 ? NEON[Math.floor(rnd(i, li + 9) * 4)] : i % 2 ? [1, .1, .06] : [1, .93, .8], e * 3); });          // going away: red; coming: warm white; a few in neon
      const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { ...U, ...occU }, vertexShader: `attribute vec4 aP;attribute vec3 aC,aT;varying vec2 vQ;varying vec3 vC;uniform vec2 uRes;
void main(){vec4 mv=viewMatrix*vec4(aP.xyz,1.);float px=-mv.z*2./(projectionMatrix[1][1]*uRes.y),r=max(aP.w,px*1.5);vQ=position.xy;vC=aC*max(.3,aP.w/r);
  vec3 tv=mat3(viewMatrix)*aT;vec2 d=length(tv.xy)>1e-3?normalize(tv.xy):vec2(1.,0.);float st=1.+4.*length(tv.xy);mv.xy+=(d*position.x*st+vec2(-d.y,d.x)*position.y)*r*3.;gl_Position=projectionMatrix*mv;}`,
        fragmentShader: `varying vec2 vQ;varying vec3 vC;${COMMON}${OCC}
void main(){float d2=dot(vQ,vQ),g=exp(-d2*11.)*1.6+exp(-d2*2.2)*.22,Zv=1./gl_FragCoord.w;gl_FragColor=vec4(vC*g*hid(gl_FragCoord.xy/uRes,Zv)*exp(-Zv*.0017),0.);}`, ...BLEND, depthTest: true }));
      m.frustumCulled = false; m.renderOrder = 56.2; scene.add(m); }
    const lanesStep = T => { let e = 0; LANES.forEach((l, li) => { const [pa, n, v] = l; for (let i = 0; i < n; i++, e++) { const dir = i % 2 ? 1 : -1, u = (((rnd(i, li) + dir * T * v * (.75 + .5 * rnd(i, li + 5)) / pa.len) % 1) + 1) % 1; pa.c.getPointAt(u, ta); const a = vP.array;
      a[e * 4] = ta.x + (rnd(i, li + 1) - .5) * 5 + dir * 3; a[e * 4 + 1] = ta.y; a[e * 4 + 2] = ta.z + (rnd(i, li + 2) - .5) * 5 + dir * 2.5; a[e * 4 + 3] = .001 + .9 * sstep(u, 0, .06) * sstep(u, 1, .94); pa.c.getTangentAt(u, tb); vT.array[e * 3] = tb.x; vT.array[e * 3 + 1] = tb.y; vT.array[e * 3 + 2] = tb.z; } }); vP.needsUpdate = true; vT.needsUpdate = true; };
    // ---------------------------------------------------------------- searchlights: beams from far roofs, sweeping slowly through the fog
    const BEAMS = [[-120, 300, 150, .3, [.6, .9, 1]], [170, 330, 140, 1.7, [1, .3, .7]], [-20, 520, 120, 2.9, [.7, .95, 1]], [70, 560, 130, 4.2, [.5, 1, .7]], [-230, 380, 170, 5.1, [.7, .5, 1]], [260, 420, 160, .9, [.6, .9, 1]]];
    const bPos = new Float32Array(BEAMS.length * 12), bg = new THREE.BufferGeometry();
    { const uv = [], col = [], ix = []; BEAMS.forEach((b, i) => { uv.push(0, -1, 0, 1, 1, -1, 1, 1); for (let k = 0; k < 4; k++) col.push(...b[4]); const e = i * 4; ix.push(e, e + 2, e + 1, e + 1, e + 2, e + 3); });
      bg.setAttribute('position', new THREE.BufferAttribute(bPos, 3)); bg.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uv), 2)); bg.setAttribute('aC', new THREE.BufferAttribute(new Float32Array(col), 3)); bg.setIndex(ix);
      const m = new THREE.Mesh(bg, new THREE.ShaderMaterial({ uniforms: { ...U, ...occU, uBG: { value: num('beam', 1) } }, vertexShader: 'attribute vec3 aC;varying vec2 vUv;varying vec3 vW,vC;void main(){vUv=uv;vW=position;vC=aC;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
        fragmentShader: `varying vec2 vUv;varying vec3 vW,vC;uniform float uBG;${COMMON}${OCC}
void main(){float a=1.-vUv.x,e=1.-abs(vUv.y);e=e*e*(3.-2.*e);float n=.5+fbm(vW.xz*.018+vec2(uT*.04,-uT*.02)),Zv=1./gl_FragCoord.w;
  gl_FragColor=vec4(vC*pow(a,1.4)*e*n*.95*uBG*hid(gl_FragCoord.xy/uRes,Zv)*smoothstep(0.,.02,vUv.x),0.);}`, side: THREE.DoubleSide, ...BLEND, depthTest: true }));
      m.frustumCulled = false; m.renderOrder = 56.1; scene.add(m); }
    const beamStep = T => { BEAMS.forEach((b, i) => { const az = 1.57 + 1.1 * Math.sin(T * .11 + b[3]) + .5 * Math.sin(T * .047 + b[3] * 2), el = 1.05 + .3 * Math.sin(T * .083 + b[3] * 1.7); tb.set(Math.cos(el) * Math.cos(az), -Math.cos(el) * Math.sin(az) * .6, Math.sin(el)).normalize();
      ta.set(b[0], b[1], b[2]); tc.copy(ta).addScaledVector(tb, 230).sub(CAM0); td.crossVectors(tb, tc).normalize(); const e = i * 12;
      for (let k = 0; k < 4; k++) { const far = k > 1, sg = k % 2 ? 1 : -1, w = far ? 20 : 2, Lb = far ? 560 : 0; bPos[e + k * 3] = ta.x + tb.x * Lb + td.x * w * sg; bPos[e + k * 3 + 1] = ta.y + tb.y * Lb + td.y * w * sg; bPos[e + k * 3 + 2] = ta.z + tb.z * Lb + td.z * w * sg; } }); bg.attributes.position.needsUpdate = true; };
    // ---------------------------------------------------------------- the airship: far in the fog, drifting left; the lower half of its hull is a screen of moving shapes
    const SHIP = { L: 170, R: 24, c: scr(.74, .44, 560) }, shipAx = RIGHT.clone().multiplyScalar(-1).addScaledVector(FWD, .25).normalize();
    { const NU = 40, NW = 20, P = [], uvs = [], ix = [], sd = V().crossVectors(shipAx, up0).normalize(), upv = V().crossVectors(sd, shipAx);
      for (let i = 0; i <= NU; i++) for (let j = 0; j <= NW; j++) { const u = i / NU, th = j / NW * 2 * Math.PI, r = SHIP.R * Math.pow(Math.sin(Math.PI * Math.pow(u, .85)), .55), q = shipAx.clone().multiplyScalar((.5 - u) * SHIP.L).addScaledVector(sd, Math.cos(th) * r).addScaledVector(upv, Math.sin(th) * r);
        P.push(q.x, q.y, q.z); uvs.push(u, j / NW); if (i < NU && j < NW) { const e = i * (NW + 1) + j; ix.push(e, e + NW + 1, e + 1, e + 1, e + NW + 1, e + NW + 2); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uvs), 2)); g.setIndex(ix);
      SHIP.m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { ...U, ...occU }, vertexShader: 'varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}',
        fragmentShader: `varying vec2 vUv;varying vec3 vW;${COMMON}${OCC}
void main(){vec2 suv=gl_FragCoord.xy/uRes;float Zv=1./gl_FragCoord.w,o=hid(suv,Zv);if(o<.02)discard;
  vec3 N=normalize(cross(dFdx(vW),dFdy(vW))),Vd=normalize(cameraPosition-vW);if(dot(N,Vd)<0.)N=-N;vec3 fc=fogCol(.5+(suv-.5)*uCov);
  vec3 body=vec3(.04,.05,.07)*(.6+.4*N.z)+fc*.3*pow(1.-max(dot(N,Vd),0.),2.)+vec3(.55,.3,.6)*.34*max(-N.z,0.);                 // the city lights it from below
  float v=vUv.y,sm=smoothstep(.16,.2,vUv.x)*smoothstep(.84,.8,vUv.x)*smoothstep(.52,.55,v)*smoothstep(.98,.95,v)*(1.-smoothstep(.715,.73,v)*smoothstep(.785,.77,v));
  vec2 q=vec2((vUv.x-.18)*30.,(v-.52)*22.),led=fract(q*3.)-.5;float cell=smoothstep(.5,.28,max(abs(led.x),abs(led.y))),k=mod(floor(uT*.12),3.),p;
  if(k<.5)p=smoothstep(.2,.06,abs(fract(q.x*.8-uT*.3+abs(fract(q.y*.2)-.5)*2.2)-.5));
  else if(k<1.5)p=step(.5,fract(length(vec2(fract(q.x*.25-uT*.05)-.5,fract(q.y*.2)-.5))*5.-uT*.7));
  else p=step(.3+.6*abs(sin(floor(q.x)*1.3+uT)),fract(q.y*.2));
  vec3 sc=mix(vec3(1.,.15,.6),vec3(.2,.9,1.),.5+.5*sin(q.x*.25+uT*.4)),em=sc*p*cell*sm*1.05+sc*sm*.07;
  em+=vec3(1.,.1,.05)*3.*step(.6,fract(uT*.7))*smoothstep(.975,.995,vUv.x)+vec3(1.)*2.*step(.7,fract(uT*.7+.4))*smoothstep(.025,.005,vUv.x);            // red at the tail, white at the nose, blinking
  em+=vec3(1.,.9,.7)*.9*step(.5,fract(vUv.x*26.))*smoothstep(.735,.745,v)*smoothstep(.765,.755,v)*smoothstep(.3,.34,vUv.x)*smoothstep(.62,.58,vUv.x);   // the cabin's windows along the keel
  em+=vec3(.6,.9,1.)*1.2*smoothstep(.3,.1,abs(fract(vUv.x*34.)-.5))*(smoothstep(.012,0.,abs(v-.505))+smoothstep(.012,0.,min(v,1.-v)))*smoothstep(.1,.16,vUv.x)*smoothstep(.9,.84,vUv.x);          // a row of small lights along each side
  float fa=exp(-Zv*.0021);gl_FragColor=vec4((mix(fc,body,fa)+em*mix(.45,1.,fa))*o,o);}`, side: THREE.DoubleSide, ...BLEND, depthTest: true, depthWrite: true }));
      SHIP.m.frustumCulled = false; SHIP.m.renderOrder = 56.3; scene.add(SHIP.m); }
    const shipStep = T => { SHIP.m.position.copy(SHIP.c).addScaledVector(shipAx, (T - 33) * 2.2); SHIP.m.position.z += 3 * Math.sin(T * .2); SHIP.m.updateMatrixWorld(); };
    // ---------------------------------------------------------------- signs of moving shapes (no lettering): blades standing out from the two near rows, and a few big boards further back
    // x, y, foot height, width, height, pattern (0 chevrons, 1 bars, 2 rings, 3 dots, 4 stripes, 5 arrows), colour (0 pink, 1 violet, 2 green, 3 amber, 4 cyan, 5 red)
    const SIGNS = [];
    [[51, 13, 1.8, 9, 0, 0], [53.5, 27, 2.2, 12, 5, 2], [56, 8, 1.6, 6, 3, 3], [58.5, 36, 2.4, 14, 4, 1], [61.5, 17, 1.8, 8, 2, 4], [64, 46, 2, 10, 1, 5], [68, 22, 2.2, 10, 0, 3], [70, 40, 1.8, 8, 3, 0],
      [75, 55, 2.6, 15, 4, 4], [79, 25, 2, 10, 5, 5], [82, 12, 1.6, 7, 2, 2], [85, 34, 2.4, 12, 0, 1], [87.5, 50, 1.8, 9, 1, 3]].forEach(a => SIGNS.push([-36, ...a]));
    [[50, 11, 1.8, 8, 4, 3], [53, 24, 2, 10, 2, 0], [56, 34, 1.6, 7, 1, 4], [60, 14, 2.2, 11, 5, 1], [66, 26, 2, 10, 0, 2], [70, 38, 1.8, 8, 3, 5], [74, 16, 2.2, 12, 4, 0], [81, 30, 2, 9, 2, 3], [86, 20, 1.8, 10, 0, 4], [88, 40, 2.2, 12, 5, 1]].forEach(a => SIGNS.push([37 - a[2], ...a]));
    SIGNS.push([-76, 150, 60, 14, 22, 2, 1], [56, 165, 48, 12, 20, 0, 3], [-150, 230, 112, 22, 18, 4, 2], [150, 240, 98, 16, 26, 1, 0], [-62, 116, 34, 3, 16, 5, 4]);
    const SVS = 'attribute vec4 aS;varying vec2 vUv;varying vec4 vS;void main(){vUv=uv;vS=aS;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}';
    const PAL = 'vec3 pal(float i){return i<.5?vec3(1.,.12,.55):i<1.5?vec3(.62,.3,1.):i<2.5?vec3(.25,1.,.45):i<3.5?vec3(1.,.62,.1):i<4.5?vec3(.15,.9,1.):vec3(1.,.14,.12);}';
    const sgeo = grow => { const P = [], uvs = [], aS = [], ix = []; SIGNS.forEach(([x, y, z, w, h, k, c], i) => { const g = grow * Math.min(w, 5), y1 = y + (grow ? .15 : 0);
      P.push(x - g, y1, z - g, x + w + g, y1, z - g, x - g, y1, z + h + g, x + w + g, y1, z + h + g); uvs.push(0, 0, 1, 0, 0, 1, 1, 1); for (let n = 0; n < 4; n++) aS.push(rnd(i, 77), k, c, grow ? g / (w + 2 * g) : h / w); const e = i * 4; ix.push(e, e + 1, e + 2, e + 1, e + 3, e + 2); });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uvs), 2)); g.setAttribute('aS', new THREE.BufferAttribute(new Float32Array(aS), 4)); g.setIndex(ix); return g; };
    { // the light each one throws into the wet air round it
      const m = new THREE.Mesh(sgeo(1.6), new THREE.ShaderMaterial({ uniforms: { ...U, ...occU }, vertexShader: SVS, fragmentShader: `varying vec2 vUv;varying vec4 vS;${COMMON}${OCC}${PAL}
void main(){vec2 d=max(abs(vUv-.5)-(.5-vS.w),0.)/vS.w;float g=max(0.,1.-length(d));g=g*g*g;float Zv=1./gl_FragCoord.w;
  gl_FragColor=vec4(pal(vS.z)*g*.42*hid(gl_FragCoord.xy/uRes,Zv)*exp(-Zv*.002)*(.85+.15*step(.08,h11(floor(uT*9.)+vS.x*31.))),0.);}`, side: THREE.DoubleSide, ...BLEND, depthTest: true })); m.frustumCulled = false; m.renderOrder = 56.35; scene.add(m);
      const f = new THREE.Mesh(sgeo(0), new THREE.ShaderMaterial({ uniforms: { ...U, ...occU }, vertexShader: SVS, fragmentShader: `varying vec2 vUv;varying vec4 vS;${COMMON}${OCC}${PAL}
void main(){vec2 suv=gl_FragCoord.xy/uRes;float Zv=1./gl_FragCoord.w,o=hid(suv,Zv);if(o<.02)discard;
  vec2 q=vec2(vUv.x,vUv.y*vS.w);float t=uT*(.4+.5*fract(vS.x*7.3)),k=vS.y,tube=step(.5,fract(vS.x*3.7)),v=0.,p=0.,m=1.;
  if(k<.5)v=q.y*2.4+abs(q.x-.5)*1.8+t;
  else if(k<1.5){float row=floor(q.y*5.);p=step(q.x,.2+.7*abs(sin(row*1.7+vS.x*9.+t*2.+sin(t+row))))*step(.25,fract(q.y*5.))*step(.12,q.x);m=0.;}
  else if(k<2.5){vec2 c=vec2(q.x-.5,fract(q.y*.8)-.5);v=length(c)*6.-t*1.5;m=step(length(c),.44);}
  else if(k<3.5){vec2 g=q*6.,id=floor(g),f=fract(g)-.5;p=step(.45,fract(h21(id)+t*.3+id.y*.07))*smoothstep(.36,.26,length(f));m=0.;}
  else if(k<4.5)v=(q.x+q.y)*3.-t;
  else{float fy=fract(q.y*1.6-t);p=step(abs(q.x-.5),(1.-fy)*.4)*step(.14,fy);m=0.;}
  vec2 led=fract(q*26.)-.5;float cell=smoothstep(.5,.28,max(abs(led.x),abs(led.y)));
  if(m>0.){float ln=abs(fract(v)-.5);p=m*mix(step(ln,.25)*cell,smoothstep(.14,.05,ln)+.3*smoothstep(.3,.1,ln),tube);}else p*=mix(cell,1.,tube*.5);
  float ex=min(vUv.x,1.-vUv.x),ey=min(q.y,vS.w-q.y),ed=min(ex,ey),fr=smoothstep(.035,.02,abs(ed-.05))+.25*smoothstep(.12,.0,abs(ed-.05));           // a thin tube round the edge
  vec3 c=pal(vS.z),fc=fogCol(.5+(suv-.5)*uCov);float fl=.85+.15*step(.08,h11(floor(uT*9.)+vS.x*31.)),fa=exp(-Zv*.0045);
  vec3 em=(c*(p*1.25+fr*1.1)+vec3(1.)*(p*tube+fr)*.35)*fl;
  gl_FragColor=vec4((mix(fc*.55,vec3(.02,.025,.035)+c*.03,fa)+em*mix(.5,1.,fa))*o,o*.9);}`, side: THREE.DoubleSide, ...BLEND, depthTest: true })); f.frustumCulled = false; f.renderOrder = 56.4; scene.add(f); }
    const trainStep = v11step; v11step = T => { trainStep(T); lanesStep(T); beamStep(T); shipStep(T); };
  }
  if (num('roads', 0)) {          // V11 redesign (roads=1): traffic that MOVES on the two roads built in Blender (dense11.py: L1_road, viaduct_e1): small tail lights going away on the left lanes, head lights coming on the right, hidden by the layers like everything else in the air
    const mk = pts => { const c = new THREE.CatmullRomCurve3(pts.map(q => V(q[0], q[1], q[2] + 1.9)), false, 'catmullrom', .5); return { c, len: c.getLength() }; };
    const RD = [[mk([[-120, -140, 26], [-70, -70, 24], [-36, -10, 22], [-20, 35, 20], [-8, 70, 17], [2, 88, 15], [8, 96, 14]]), 120], [mk([[330, 120, 30], [220, 96, 26], [150, 90, 22], [105, 92, 18], [72, 101, 16], [52, 109, 15]]), 80], [mk([[-20, 110, 15], [-50, 104, 16], [-90, 99, 18], [-125, 95, 21], [-200, 98, 25], [-330, 120, 30]]), 80]];          // the number is lights: two to a vehicle
    const NR = RD.reduce((n, l) => n + l[1], 0), rP = new THREE.InstancedBufferAttribute(new Float32Array(NR * 4), 4), rC = new THREE.InstancedBufferAttribute(new Float32Array(NR * 3), 3), rT = new THREE.InstancedBufferAttribute(new Float32Array(NR * 3), 3), OFF = [-5.6, -2.4, 2.4, 5.6], qa = V(), qt = V();
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('aP', rP); g.setAttribute('aC', rC); g.setAttribute('aT', rT); g.instanceCount = NR;
    { let e = 0; RD.forEach(l => { for (let i = 0; i < l[1]; i++, e++) rC.array.set(OFF[(i >> 1) % 4] > 0 ? [1, .08, .04] : [1, .9, .74], e * 3); }); }
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { ...U, ...occU }, vertexShader: `attribute vec4 aP;attribute vec3 aC,aT;varying vec2 vQ;varying vec3 vC;uniform vec2 uRes;
void main(){vec4 mv=viewMatrix*vec4(aP.xyz,1.);float px=-mv.z*2./(projectionMatrix[1][1]*uRes.y),r=max(aP.w,px*1.5);vQ=position.xy;vC=aC*max(.3,aP.w/r);
  vec3 tv=mat3(viewMatrix)*aT;vec2 d=length(tv.xy)>1e-3?normalize(tv.xy):vec2(1.,0.);float st=1.+4.*length(tv.xy);mv.xy+=(d*position.x*st+vec2(-d.y,d.x)*position.y)*r*3.;gl_Position=projectionMatrix*mv;}`,
      fragmentShader: `varying vec2 vQ;varying vec3 vC;${COMMON}${OCC}
void main(){float d2=dot(vQ,vQ),g=exp(-d2*11.)*1.6+exp(-d2*2.2)*.22,Zv=1./gl_FragCoord.w;gl_FragColor=vec4(vC*g*hid(gl_FragCoord.xy/uRes,Zv)*exp(-Zv*.0017),0.);}`, ...BLEND, depthTest: true }));
    m.frustumCulled = false; m.renderOrder = 56.2; scene.add(m);
    const prevStep = v11step; v11step = T => { if (prevStep) prevStep(T); let e = 0; RD.forEach((l, li) => { const [pa, n] = l; for (let i = 0; i < n; i++, e++) { const k = i >> 1, lane = OFF[k % 4], off = lane + (i & 1 ? .75 : -.75), dir = lane > 0 ? 1 : -1, v = 13 + 5 * rnd(k, li + 5), u = (((rnd(k, li) + dir * T * v / pa.len) % 1) + 1) % 1; pa.c.getPointAt(u, qa); pa.c.getTangentAt(u, qt);
      const a = rP.array, t = rT.array; a[e * 4] = qa.x - qt.y * off; a[e * 4 + 1] = qa.y + qt.x * off; a[e * 4 + 2] = qa.z; a[e * 4 + 3] = .2; t[e * 3] = qt.x * .25; t[e * 3 + 1] = qt.y * .25; t[e * 3 + 2] = qt.z * .25; } }); rP.needsUpdate = true; rT.needsUpdate = true; };
  }
  if (num('lant', 0)) {          // V11 redesign (lant=1): a slow river of paper lanterns of warm light, drifting down through the air between the towers and out past the willow (the air is water here: the koi swims in it, these float on it)
    const lc = new THREE.CatmullRomCurve3([[95, 215, 150], [90, 165, 100], [82, 105, 72], [72, 50, 58], [61, 12, 50], [56, -14, 47]].map(q => V(...q)), false, 'catmullrom', .5), LL = lc.getLength(), NL = Math.round(80 * num('lant', 1));          // wholly in front of the far towers as the C2 camera sees them: the page cannot hide a thing behind the far layer
    const lF = new THREE.InstancedBufferAttribute(new Float32Array(NL), 1), lP = new THREE.InstancedBufferAttribute(new Float32Array(NL * 4), 4), lC = new THREE.InstancedBufferAttribute(new Float32Array(NL * 4), 4), la = V(), lt = V(), WARM = [[1, .95, .9], [1, .86, .78], [.92, .9, .86], [1, 1, .94]];
    for (let i = 0; i < NL; i++) { const w = WARM[Math.floor(rnd(i, 71) * 4)]; lC.array.set([w[0], w[1], w[2], rnd(i, 72) * 6.283], i * 4); }
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('aP', lP); g.setAttribute('aC', lC); g.setAttribute('aF', lF); g.instanceCount = NL;
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { ...U, ...occU }, vertexShader: `attribute vec4 aP,aC;attribute float aF;varying vec2 vQ;varying vec3 vC;varying float vF;uniform vec2 uRes;uniform float uT;
void main(){vec4 mv=viewMatrix*vec4(aP.xyz,1.);float px=-mv.z*2./(projectionMatrix[1][1]*uRes.y),r=max(aP.w,px*1.6),k=aP.w/r;vQ=position.xy;vF=aF;vC=aC.rgb*k*k*aF*(.86+.14*sin(uT*2.3+aC.a));
  mv.xy+=position.xy*r*3.;gl_Position=projectionMatrix*mv;}`,
      fragmentShader: `varying vec2 vQ;varying vec3 vC;varying float vF;${COMMON}${OCC}
void main(){vec2 b=vQ/vec2(.25,.36);float w=1.-.24*b.y*b.y,x=b.x/w,sh=smoothstep(1.,.84,abs(x))*smoothstep(1.,.92,abs(b.y)),limb=sqrt(max(0.,1.-x*x));          // a barrel of paper, lit from inside: bright in the middle, dark at its sides
  float fl=exp(-(x*x*2.4+(b.y+.28)*(b.y+.28)*2.8)),rib=.8+.2*smoothstep(0.,.3,abs(fract((b.y+.12*limb)*4.5)-.5)),cap=1.-.92*smoothstep(.76,.85,abs(b.y));          // the flame sits low; ribs bend with the body; dark caps
  vec3 pc=mix(vec3(1.,.27,.06),vec3(1.,.84,.52),clamp(fl*1.25,0.,1.))*(.16+.5*limb*limb+1.45*fl)*rib*cap+vec3(.05,.2,.24)*(1.-limb)*.5;                              // deep orange paper, a pale core, a faint teal rim from the city's light
  float Zv=1./gl_FragCoord.w,vis=hid(gl_FragCoord.xy/uRes,Zv)*exp(-Zv*.0032);vec3 lc=vC*(pc*sh*1.25+vec3(1.,.45,.15)*exp(-dot(vQ,vQ)*5.)*.07);gl_FragColor=vec4(lc*vis,sh*vis*.9*vF);}`, ...BLEND, depthTest: true }));
    m.frustumCulled = false; m.renderOrder = 56.2; scene.add(m);
    const prevL = v11step; v11step = T => { if (prevL) prevL(T); const a = lP.array; for (let i = 0; i < NL; i++) { const u = (rnd(i, 73) + T * (1.3 + .9 * rnd(i, 74)) / LL) % 1; lc.getPointAt(u, la); lc.getTangentAt(u, lt); lF.array[i] = Math.min(1, u / .12); const sd = (rnd(i, 75) - .5) * 26;
      a[i * 4] = la.x - lt.y * sd; a[i * 4 + 1] = la.y + lt.x * sd; a[i * 4 + 2] = la.z + (rnd(i, 76) - .5) * 16 + Math.sin(T * .6 + i * 1.7) * .5; a[i * 4 + 3] = .55 + .4 * rnd(i, 77); } lP.needsUpdate = true; lF.needsUpdate = true; };
  }
}
// ---------------------------------------------------------------- post: bloom, then the grade (same as the still grade)
const comp = new EffectComposer(renderer, new THREE.WebGLRenderTarget(W * DPR, H * DPR, { type: THREE.HalfFloatType, samples: num('aa', 0) }));          // (aa=4 would smooth the edges of the koi and the small fish, but in Chrome on this Mac half the frame then comes back black: off. The fish fade out at their own edges instead.)
comp.addPass(new RenderPass(scene, cam));
const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), num('bloom', TONE > 2.5 ? .17 : .12), TONE > 2.5 ? .8 : .7, num('bth', TONE > 2.5 ? .8 : .86)); comp.addPass(bloom); window.BLOOM = bloom;
const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uT: { value: 0 }, uIntro: { value: 0 }, uAsp: { value: W / H }, uBlack: { value: num('black', .11) }, uSat: { value: num('sat', 1.35) }, uCA: { value: num('ca', TONE > 2.5 ? .0015 : .004) } }, vertexShader: VS,
  fragmentShader: `uniform sampler2D tDiffuse;uniform float uT,uIntro,uAsp,uBlack,uSat,uCA;varying vec2 vUv;
  float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  void main(){vec2 c=vUv-.5;float r2=dot(c*vec2(uAsp,1.),c*vec2(uAsp,1.));vec2 o=c*r2*uCA;
    vec3 a=vec3(texture2D(tDiffuse,vUv+o).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv-o).b);
    a=clamp((a-uBlack)/(1.-uBlack),0.,1.);float l=dot(a,vec3(.3333));a=clamp(l+(a-l)*uSat,0.,1.);a=pow(a,vec3(1.12));a=a*a*(3.-2.*a)*.55+a*.45;
    float sh=1.-clamp(dot(a,vec3(.3333))*2.2,0.,1.);a+=sh*vec3(-.4,.35,.55)*.05;
    float r=length(c*2.);a*=1.-.35*pow(clamp(r-.45,0.,1.),2.);a*=uIntro;
    a+=(h(gl_FragCoord.xy+fract(uT)*91.7)-.5)*.03*(.35+a);
    gl_FragColor=vec4(max(a,0.),1.);}` });
// ---------------------------------------------------------------- V11: water on the camera glass (a pass over the finished picture, before the grade)
// Rain lands on the lens: a drop appears in an instant, a little too big, and settles. Drops sit in wet patches with dry glass between, most of them small, with
// uneven outlines; each is a small lens that shows the picture round it upside down and soft. Runners wait, slip down a wavy path and leave a trail that breaks up.
// Between drops the glass is clear, so the koi stays readable. lw = how much water (1).
let lens = null;
if (V11) {
  lens = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uT: { value: 0 }, uAsp: { value: W / H }, uK: { value: num('lw', 1) } }, vertexShader: VS,
    fragmentShader: `uniform sampler2D tDiffuse;uniform float uT,uAsp,uK;varying vec2 vUv;
  float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+vec2(1.,1.)),f.x),f.y);}
  // a drop: xy = place inside it (unit disc), z = its height there (0 at the edge), w = its radius on the glass (in screen heights)
  vec4 beads(vec2 p,float n,float t,float keep){vec2 q=p+(vec2(vn(p*n*1.9),vn(p*n*1.9+41.))-.5)*.34/n;vec2 g=q*n,id=floor(g),f=fract(g)-.5;
    if(h1(id+3.7)>keep*(.3+1.4*vn(id/n*2.6+11.)))return vec4(0.);
    vec2 c=(vec2(h1(id),h1(id+17.31))-.5)*.26;float life=fract(t*(.018+.035*h1(id+9.1))+h1(id+5.3)),sz=h1(id+1.9);sz*=sz;
    float r=(.08+.2*sz)*smoothstep(0.,.004,life)*(1.+.3*exp(-life*260.))*(1.-.9*smoothstep(.72,1.,life));
    vec2 d=(f-c)*vec2(1.,.8+.12*sz)/max(r,1e-4);float d2=dot(d,d);return d2<1.?vec4(d,1.-d2,r/n):vec4(0.);}
  vec4 runner(vec2 p,float n,float t,float keep){float gx=p.x*n,ix=floor(gx),fx=fract(gx)-.5;if(h1(vec2(ix,7.))>keep)return vec4(0.);
    float tt=t*(.06+.08*h1(vec2(ix,2.)))+h1(vec2(ix,4.)),cyc=floor(tt),u=fract(tt);float st=floor(u*5.)/5.,fr=fract(u*5.);u=st+smoothstep(.55,1.,fr)/5.;          // it waits, then slips
    float hy=1.15-u*1.4,x0=(h1(vec2(ix,cyc))-.5)*.4+.06*sin(p.y*17.+ix*1.7+cyc)+.03*sin(p.y*43.+ix),r=.15+.1*h1(vec2(ix,cyc+.5));
    float dx=fx-x0,dy=(p.y-hy)*n;vec2 d=vec2(dx,dy*(dy>0.?.5:1.))/r;float d2=dot(d,d);if(d2<1.)return vec4(d,1.-d2,r/n);
    if(dy>0.){float len=min(1.15-hy,.5)*n,a=1.-dy/len;if(a>0.){float brk=mix(1.,step(.5,fract(dy*.9+h1(vec2(ix,cyc))*7.)),smoothstep(.2,.75,dy/len));
      float w=r*.5*(.35+.65*a)*brk,q=abs(dx)/max(w,1e-4);if(q<1.)return vec4(dx/max(w,1e-4),0.,(1.-q*q)*.8,w/n);}}
    return vec4(0.);}
  void main(){vec2 p=vec2(vUv.x*uAsp,vUv.y),px=vec2(1./uAsp,1.);float t=uT;vec4 o=beads(p,7.,t,.2*uK),b;
    b=beads(p+3.1,17.,t*1.2,.22*uK);if(b.z>o.z)o=b;if(o.z<=0.)o=beads(p+7.7,41.,t*1.5,.3*uK);
    b=runner(p,6.,t,.4*uK);if(b.z>0.)o=b;b=runner(p+vec2(.37,0.),11.,t*1.3,.45*uK);if(b.z>0.)o=b;
    vec3 base=texture2D(tDiffuse,vUv).rgb,col=base;
    if(o.z>0.){vec2 uv=vUv-o.xy*o.w*px*5.5;float br=o.w*1.3;
      vec3 s=texture2D(tDiffuse,clamp(uv,.002,.998)).rgb*.36;
      s+=texture2D(tDiffuse,clamp(uv+vec2(br,0.)*px,.002,.998)).rgb*.16;s+=texture2D(tDiffuse,clamp(uv-vec2(br,0.)*px,.002,.998)).rgb*.16;
      s+=texture2D(tDiffuse,clamp(uv+vec2(0.,br)*px,.002,.998)).rgb*.16;s+=texture2D(tDiffuse,clamp(uv-vec2(0.,br)*px,.002,.998)).rgb*.16;
      float rim=dot(o.xy,o.xy);s*=1.-.42*smoothstep(.62,1.,rim);s+=vec3(.75,.88,1.)*.13*smoothstep(.5,1.,rim)*max(0.,dot(o.xy,vec2(-.45,.89)));
      col=mix(base,s*1.05,smoothstep(0.,.1,o.z));}
    gl_FragColor=vec4(col,1.);}` });
  comp.addPass(lens);
}
comp.addPass(grade);
// ---------------------------------------------------------------- framing, input, loop
let T = 0, LIVE = 0, tanH = 1, tanV = .5625 * LK; const ptr = { x: 0, y: 0, sx: 0, sy: 0 }; window.PTR = ptr; const DRIFT = Q.has('drift');
function frame(w, h) { const asp = w / h; tanV = .5625 * LK; tanH = tanV * asp; if (tanH > 1.02 * LK) { tanH = 1.02 * LK; tanV = tanH / asp; } U.uCov.value.set(tanH / TPX, tanV / TPY); cam.aspect = asp; cam.fov = 2 * Math.atan(tanV) * 180 / Math.PI; cam.updateProjectionMatrix(); grade.uniforms.uAsp.value = asp; }
frame(W, H);
if (!EMB) addEventListener('pointermove', e => { ptr.x = e.clientX / innerWidth * 2 - 1; ptr.y = e.clientY / innerHeight * 2 - 1; });
if (!EMB) addEventListener('keydown', e => { if (e.key === 'f' || e.key === 'F') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); });
const resize = () => { W = hostW(); H = hostH(); const lo = minDPR(); if (DPR < lo) { DPR = lo; renderer.setPixelRatio(DPR); comp.setPixelRatio(DPR); } renderer.setSize(W, H); comp.setSize(W, H); U.uRes.value.set(W * DPR, H * DPR); frame(W, H); };
if (!FILM) addEventListener('resize', resize);
const RDT = .7, TOWERS = [[16, 132, 33], [-95, 235, 27], [118, 250, 24], [-250, 420, 36], [250, 430, 32]];
const tmp = new THREE.Vector3(), KT = [.04, .2, .38, .56, .76, 1], KWt = [1, 1, .9, .8, .6, .5];
function step(dt) {
  T += dt; U.uT.value = T; grade.uniforms.uT.value = T; if (lens) { lens.uniforms.uT.value = T; lens.uniforms.uAsp.value = W / H; } LIVE += dt; grade.uniforms.uIntro.value = FILM ? Math.min(1, T / 4) ** 2 : Math.min(1, LIVE / 3) ** 2;
  const k = 1 - Math.exp(-dt * 1.6); ptr.sx += (ptr.x - ptr.sx) * k; ptr.sy += (ptr.y - ptr.sy) * k;
  if (DRIFT) { ptr.sx = .7 * Math.sin(T * .19 + .4); ptr.sy = .55 * Math.sin(T * .15 + 1.3); }
  const ex = ptr.sx * 1.1 + Math.sin(T * .13) * .3, ey = -ptr.sy * .7 + Math.sin(T * .1 + 1) * .2;       // the camera leans with the pointer and never quite holds still
  cam.position.copy(CAM0).addScaledVector(RIGHT, ex).addScaledVector(UP, ey); cam.updateMatrixWorld();
  U.uPar.value.set(ex * .5 / (TPX * ZREF), ey * .5 / (TPY * ZREF));
  koi.uOp.value = FILM ? sstep(T, 1, 6) : 1; koi.update(T, cam.position); if (koi2) { koi2.uOp.value = koi.uOp.value; koi2.update(T, cam.position); }
  // rings on the water: wherever the head of a koi was closest to a screen tower, every RDT seconds (a pure function of time, so film frames repeat exactly)
  const e0 = Math.floor(T / RDT); let ri = 0;
  for (const K of koi2 ? [koi, koi2] : [koi]) for (let i = 0; i < 8; i++, ri++) { const te = (e0 - i) * RDT; K.headAt(te, tmp); let best = 1e9, bt = null;
    for (const tw of TOWERS) { const g = Math.hypot(tmp.x - tw[0], tmp.y - tw[1]) - tw[2]; if (g < best) { best = g; bt = tw; } }
    const dh = Math.hypot(tmp.x - bt[0], tmp.y - bt[1]) || 1, amp = sstep(Math.abs(best), 75, 20) * K.uOp.value * (K === koi ? 1 : .8);
    U.uRip.value[ri].set(bt[0] + (tmp.x - bt[0]) / dh * bt[2], bt[1] + (tmp.y - bt[1]) / dh * bt[2], tmp.z, te); U.uRipA.value[ri] = amp; }
  if (v9step) v9step(T, cam.position); if (v11step) v11step(T);
  for (let i = 0; i < 6; i++) { koi.at(KT[i], tmp).applyMatrix4(VIEW0); U.uKL.value[i].set(tmp.x, tmp.y, tmp.z, KWt[i] * koi.uOp.value); }
}
const draw = () => comp.render();
// if this machine can't hold ~30 fps, render fewer pixels rather than stutter
let pN = 0, pAcc = 0;
const pace = raw => {
  if (document.visibilityState === 'visible' && raw < 1) { pN++; pAcc += raw; }
  // full HD holds unless the machine cannot give even 12 frames a second at it: then sharpness gives way after all
  if (pN >= 30) { const lo = pAcc / pN > 1 / 12 ? .45 : Math.max(.45, minDPR()); if (pAcc / pN > 1 / 28 && DPR > lo) { DPR = Math.max(lo, DPR * (pAcc / pN > .1 ? .6 : .8)); renderer.setPixelRatio(DPR); comp.setPixelRatio(DPR); U.uRes.value.set(W * DPR, H * DPR); } pN = 0; pAcc = 0; }
};
if (FILM) { window.STEP = d => { step(d); draw(); }; window.SEEK = t => { T = t - .001; step(.001); draw(); }; window.SEEK(num('t', 0)); window.READY = true; }
else if (EMB) {
  // hosted: no fade-in and no loop of its own; the host steps it (raw = the real frame time, for the pacing) and leans the camera through ptr
  T = num('t', 17); LIVE = 9;
  // shoal.write(xy, { sx, sy, h, depth }): xy = points of a figure in units of its height (x right, y up, centred); it is set up facing the eye, centred at the screen point (sx, sy), h of the screen high, depth metres away. shoal.k: 0 = the ribbon, 1 = the figure.
  const shoal = { write(xy, { sx = .5, sy = .8, h = .24, depth = 58, small = .55, bright = 1.15 } = {}) { const n = xy.length >> 1; if (!FORM || FORM.p.length < n * 3) FORM = { p: new Float32Array(n * 3), n: 0, k: FORM ? FORM.k : 0, d0: FORM ? FORM.d0 : null };
      FORM.small = small; FORM.bright = bright;
      const Hm = 2 * tanV * depth * h, ox = (sx - .5) * 2 * tanH * depth, oy = -(sy - .5) * 2 * tanV * depth;
      for (let i = 0; i < n; i++) { tmp.copy(CAM0).addScaledVector(FWD, depth).addScaledVector(RIGHT, ox + xy[i * 2] * Hm).addScaledVector(UP, oy + xy[i * 2 + 1] * Hm); FORM.p[i * 3] = tmp.x; FORM.p[i * 3 + 1] = tmp.y; FORM.p[i * 3 + 2] = tmp.z; } FORM.n = n; },
    get k() { return FORM ? FORM.k : 0; }, set k(v) { if (FORM) FORM.k = v; } };
  // win.rect(i, cx, cy, w, h): window i as a rectangle in the near plate's pixels (as in near.webp, y down). win.light(i, r, g, b, a): its lamp (a = 0 leaves the plate as it is).
  // win.at(i): where its centre is on the screen now, in css px of the canvas (the plate point moves against the view by its own depth, as plateAt() has it).
  const NG = geos[2].image, wd = [];
  const win = { rect(i, cx, cy, w, h) { const pw = NG.width, ph = NG.height; U.uWin.value[i].set(cx / pw, 1 - cy / ph, w / 2 / pw, h / 2 / ph); U.uWinP.value.x = 1;
      wd[i] = THREE.DataUtils.fromHalfFloat(NG.data[((ph - 1 - Math.round(cy)) * pw + Math.round(cx)) * 2]); },
    light(i, r, g, b, a) { U.uWinC.value[i].set(r, g, b, a); },
    at(i) { const w = U.uWin.value[i], d = wd[i] || 0, c = U.uCov.value, p = U.uPar.value; return [(.5 + (w.x - p.x * d - .5) / c.x) * W, (.5 - (w.y - p.y * d - .5) / c.y) * H, w.z * 2 / c.x * W, w.w * 2 / c.y * H]; },
    shear(kx, ky) { U.uWinP.value.y = kx; U.uWinP.value.z = ky; } };
  EMB.api = { canvas: renderer.domElement, ptr, shoal, win, step(dt, raw = dt) { step(dt); draw(); pace(raw); }, seek(t) { T = t - .001; step(.001); draw(); }, draw, resize, get t() { return T; }, get dpr() { return DPR; } };
}
else {
  // live: start with the koi already on its way in
  T = num('t', 17); let last = performance.now();
  const loop = now => { const raw = (now - last) / 1e3, d = Math.min(.25, raw); last = now; step(d); draw(); pace(raw); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
}
