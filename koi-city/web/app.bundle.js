var Gc=0,Do=1,Wc=2;var tc=1,Xc=2,Fn=3,jn=0,Jt=1,vt=2;var ln=0,Ji=1,hr=2,Uo=3,Fo=4,Vn=5,mi=100,qc=101,Yc=102,No=103,Oo=104,Zc=200,Rn=201,$c=202,Jc=203,Pa=204,Tn=205,Kc=206,Qc=207,jc=208,eh=209,th=210,nh=211,ih=212,sh=213,rh=214,ah=0,oh=1,lh=2,ur=3,ch=4,hh=5,uh=6,dh=7,nc=0,fh=1,ph=2,Kn=0,mh=1,gh=2,vh=3,xh=4,_h=5,yh=6;var ic=300,ji=301,es=302,La=303,Ia=304,Ur=306,Da=1e3,mn=1001,Ua=1002,Ct=1003,Bo=1004;var Jr=1005;var $t=1006,Mh=1007;var ei=1008;var Qn=1009,Sh=1010,bh=1011,uo=1012,sc=1013,$n=1014,Jn=1015,Kt=1016,rc=1017,ac=1018,vi=1020,wh=1021,gn=1023,Eh=1024,Th=1025,xi=1026,ts=1027,fo=1028,oc=1029,po=1030,lc=1031,cc=1033,Kr=33776,Qr=33777,jr=33778,ea=33779,zo=35840,Vo=35841,Ho=35842,ko=35843,hc=36196,Go=37492,Wo=37496,Xo=37808,qo=37809,Yo=37810,Zo=37811,$o=37812,Jo=37813,Ko=37814,Qo=37815,jo=37816,el=37817,tl=37818,nl=37819,il=37820,sl=37821,ta=36492,rl=36494,al=36495,Ah=36283,ol=36284,ll=36285,cl=36286;var dr=2300,fr=2301,na=2302,hl=2400,ul=2401,dl=2402;var uc=3e3,_i=3001,Rh=3200,Ch=3201,Ph=0,Lh=1,Wt="",Pt="srgb",vn="srgb-linear",mo="display-p3",Fr="display-p3-linear",pr="linear",ft="srgb",mr="rec709",gr="p3";var Pi=7680;var fl=519,Ih=512,Dh=513,Uh=514,dc=515,Fh=516,Nh=517,Oh=518,Bh=519,pl=35044,Cs=35048;var ml="300 es",Fa=1035,Bn=2e3,vr=2001,ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ia=Math.PI/180,Na=180/Math.PI;function Ps(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function Lt(i,e,t){return Math.max(e,Math.min(t,i))}function zh(i,e){return(i%e+e)%e}function sa(i,e,t){return(1-t)*i+t*e}function gl(i){return(i&i-1)===0&&i!==0}function Oa(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Zt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var qe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],m=n[5],g=n[8],_=s[0],p=s[3],u=s[6],w=s[1],v=s[4],A=s[7],L=s[2],C=s[5],R=s[8];return r[0]=o*_+a*w+l*L,r[3]=o*p+a*v+l*C,r[6]=o*u+a*A+l*R,r[1]=c*_+h*w+d*L,r[4]=c*p+h*v+d*C,r[7]=c*u+h*A+d*R,r[2]=f*_+m*w+g*L,r[5]=f*p+m*v+g*C,r[8]=f*u+m*A+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,f=a*l-h*r,m=c*r-o*l,g=t*d+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=m*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ra.makeScale(e,t)),this}rotate(e){return this.premultiply(ra.makeRotation(-e)),this}translate(e,t){return this.premultiply(ra.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ra=new Ke;function fc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vh(){let i=xr("canvas");return i.style.display="block",i}var vl={};function Ss(i){i in vl||(vl[i]=!0,console.warn(i))}var xl=new Ke().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),_l=new Ke().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Vs={[vn]:{transfer:pr,primaries:mr,toReference:i=>i,fromReference:i=>i},[Pt]:{transfer:ft,primaries:mr,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Fr]:{transfer:pr,primaries:gr,toReference:i=>i.applyMatrix3(_l),fromReference:i=>i.applyMatrix3(xl)},[mo]:{transfer:ft,primaries:gr,toReference:i=>i.convertSRGBToLinear().applyMatrix3(_l),fromReference:i=>i.applyMatrix3(xl).convertLinearToSRGB()}},Hh=new Set([vn,Fr]),ct={enabled:!0,_workingColorSpace:vn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Hh.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Vs[e].toReference,s=Vs[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Vs[i].primaries},getTransfer:function(i){return i===Wt?pr:Vs[i].transfer}};function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function aa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Li,_r=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Li===void 0&&(Li=xr("canvas")),Li.width=e.width,Li.height=e.height;let n=Li.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Li}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ki(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ki(t[n]/255)*255):t[n]=Ki(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kh=0,yr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=Ps(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(oa(s[o].image)):r.push(oa(s[o]))}else r=oa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function oa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_r.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gh=0,Xt=class i extends ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=mn,s=mn,r=$t,o=ei,a=gn,l=Qn,c=i.DEFAULT_ANISOTROPY,h=Wt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=Ps(),this.name="",this.source=new yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Ss("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===_i?Pt:Wt),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ic)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Da:e.x=e.x-Math.floor(e.x);break;case mn:e.x=e.x<0?0:1;break;case Ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Da:e.y=e.y-Math.floor(e.y);break;case mn:e.y=e.y<0?0:1;break;case Ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ss("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Pt?_i:uc}set encoding(e){Ss("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===_i?Pt:Wt}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=ic;Xt.DEFAULT_ANISOTROPY=1;var rt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],m=l[5],g=l[9],_=l[2],p=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,A=(m+1)/2,L=(u+1)/2,C=(h+f)/4,R=(d+_)/4,Z=(g+p)/4;return v>A&&v>L?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=C/n,r=R/n):A>L?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=C/s,r=Z/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=R/r,s=Z/r),this.set(n,s,r,t),this}let w=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(d-_)/w,this.z=(f-h)/w,this.w=Math.acos((c+m+u-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ba=class extends ti{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(Ss("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===_i?Pt:Wt),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Xt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new yr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dt=class extends Ba{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Mr=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var za=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],m=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=_;return}if(d!==_||l!==f||c!==m||h!==g){let p=1-a,u=l*f+c*m+h*g+d*_,w=u>=0?1:-1,v=1-u*u;if(v>Number.EPSILON){let L=Math.sqrt(v),C=Math.atan2(L,u*w);p=Math.sin(p*C)/L,a=Math.sin(a*C)/L}let A=a*w;if(l=l*p+f*A,c=c*p+m*A,h=h*p+g*A,d=d*p+_*A,p===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=L,c*=L,h*=L,d*=L}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+h*d+l*m-c*f,e[t+1]=l*g+h*f+c*d-a*m,e[t+2]=c*g+h*m+a*f-l*d,e[t+3]=h*g-a*d-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*m*g,this._y=c*m*d-f*h*g,this._z=c*h*g+f*m*d,this._w=c*h*d-f*m*g;break;case"YXZ":this._x=f*h*d+c*m*g,this._y=c*m*d-f*h*g,this._z=c*h*g-f*m*d,this._w=c*h*d+f*m*g;break;case"ZXY":this._x=f*h*d-c*m*g,this._y=c*m*d+f*h*g,this._z=c*h*g+f*m*d,this._w=c*h*d-f*m*g;break;case"ZYX":this._x=f*h*d-c*m*g,this._y=c*m*d+f*h*g,this._z=c*h*g-f*m*d,this._w=c*h*d+f*m*g;break;case"YZX":this._x=f*h*d+c*m*g,this._y=c*m*d+f*h*g,this._z=c*h*g-f*m*d,this._w=c*h*d-f*m*g;break;case"XZY":this._x=f*h*d-c*m*g,this._y=c*m*d-f*h*g,this._z=c*h*g+f*m*d,this._w=c*h*d+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+a+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>d){let m=2*Math.sqrt(1+n-a-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>d){let m=2*Math.sqrt(1+a-n-d);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return la.copy(this).projectOnVector(e),this.sub(la)}reflect(e){return this.sub(la.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},la=new U,yl=new ni,yi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,dn):dn.fromBufferAttribute(r,o),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hs.copy(n.boundingBox)),Hs.applyMatrix4(e.matrixWorld),this.union(Hs)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xs),ks.subVectors(this.max,xs),Ii.subVectors(e.a,xs),Di.subVectors(e.b,xs),Ui.subVectors(e.c,xs),Wn.subVectors(Di,Ii),Xn.subVectors(Ui,Di),hi.subVectors(Ii,Ui);let t=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-hi.z,hi.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,hi.z,0,-hi.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-hi.y,hi.x,0];return!ca(t,Ii,Di,Ui,ks)||(t=[1,0,0,0,1,0,0,0,1],!ca(t,Ii,Di,Ui,ks))?!1:(Gs.crossVectors(Wn,Xn),t=[Gs.x,Gs.y,Gs.z],ca(t,Ii,Di,Ui,ks))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Pn=[new U,new U,new U,new U,new U,new U,new U,new U],dn=new U,Hs=new yi,Ii=new U,Di=new U,Ui=new U,Wn=new U,Xn=new U,hi=new U,xs=new U,ks=new U,Gs=new U,ui=new U;function ca(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ui.fromArray(i,r);let a=s.x*Math.abs(ui.x)+s.y*Math.abs(ui.y)+s.z*Math.abs(ui.z),l=e.dot(ui),c=t.dot(ui),h=n.dot(ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Wh=new yi,_s=new U,ha=new U,ws=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Wh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);let t=_s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_s,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ha.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(ha)),this.expandByPoint(_s.copy(e.center).sub(ha))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ln=new U,ua=new U,Ws=new U,qn=new U,da=new U,Xs=new U,fa=new U,Va=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ln)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ln.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ln.copy(this.origin).addScaledVector(this.direction,t),Ln.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ua.copy(e).add(t).multiplyScalar(.5),Ws.copy(t).sub(e).normalize(),qn.copy(this.origin).sub(ua);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ws),a=qn.dot(this.direction),l=-qn.dot(Ws),c=qn.lengthSq(),h=Math.abs(1-o*o),d,f,m,g;if(h>0)if(d=o*l-a,f=o*a-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let _=1/h;d*=_,f*=_,m=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ua).addScaledVector(Ws,f),m}intersectSphere(e,t){Ln.subVectors(e.center,this.origin);let n=Ln.dot(this.direction),s=Ln.dot(Ln)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ln)!==null}intersectTriangle(e,t,n,s,r){da.subVectors(t,e),Xs.subVectors(n,e),fa.crossVectors(da,Xs);let o=this.direction.dot(fa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qn.subVectors(this.origin,e);let l=a*this.direction.dot(Xs.crossVectors(qn,Xs));if(l<0)return null;let c=a*this.direction.dot(da.cross(qn));if(c<0||l+c>o)return null;let h=-a*qn.dot(fa);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},It=class i{constructor(e,t,n,s,r,o,a,l,c,h,d,f,m,g,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,f,m,g,_,p)}set(e,t,n,s,r,o,a,l,c,h,d,f,m,g,_,p){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=m,u[7]=g,u[11]=_,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Fi.setFromMatrixColumn(e,0).length(),r=1/Fi.setFromMatrixColumn(e,1).length(),o=1/Fi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*h,m=o*d,g=a*h,_=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=m+g*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,m=l*d,g=c*h,_=c*d;t[0]=f+_*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=m*a-g,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,m=l*d,g=c*h,_=c*d;t[0]=f-_*a,t[4]=-o*d,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,m=o*d,g=a*h,_=a*d;t[0]=l*h,t[4]=g*c-m,t[8]=f*c+_,t[1]=l*d,t[5]=_*c+f,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,m=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-f*d,t[8]=g*d+m,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*d+g,t[10]=f-_*d}else if(e.order==="XZY"){let f=o*l,m=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+_,t[5]=o*h,t[9]=m*d-g,t[2]=g*d-m,t[6]=a*h,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xh,e,qh)}lookAt(e,t,n){let s=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Yn.crossVectors(n,tn),Yn.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Yn.crossVectors(n,tn)),Yn.normalize(),qs.crossVectors(tn,Yn),s[0]=Yn.x,s[4]=qs.x,s[8]=tn.x,s[1]=Yn.y,s[5]=qs.y,s[9]=tn.y,s[2]=Yn.z,s[6]=qs.z,s[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],m=n[13],g=n[2],_=n[6],p=n[10],u=n[14],w=n[3],v=n[7],A=n[11],L=n[15],C=s[0],R=s[4],Z=s[8],M=s[12],b=s[1],B=s[5],te=s[9],pe=s[13],I=s[2],O=s[6],W=s[10],ne=s[14],K=s[3],X=s[7],ae=s[11],ue=s[15];return r[0]=o*C+a*b+l*I+c*K,r[4]=o*R+a*B+l*O+c*X,r[8]=o*Z+a*te+l*W+c*ae,r[12]=o*M+a*pe+l*ne+c*ue,r[1]=h*C+d*b+f*I+m*K,r[5]=h*R+d*B+f*O+m*X,r[9]=h*Z+d*te+f*W+m*ae,r[13]=h*M+d*pe+f*ne+m*ue,r[2]=g*C+_*b+p*I+u*K,r[6]=g*R+_*B+p*O+u*X,r[10]=g*Z+_*te+p*W+u*ae,r[14]=g*M+_*pe+p*ne+u*ue,r[3]=w*C+v*b+A*I+L*K,r[7]=w*R+v*B+A*O+L*X,r[11]=w*Z+v*te+A*W+L*ae,r[15]=w*M+v*pe+A*ne+L*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],m=e[14],g=e[3],_=e[7],p=e[11],u=e[15];return g*(+r*l*d-s*c*d-r*a*f+n*c*f+s*a*m-n*l*m)+_*(+t*l*m-t*c*f+r*o*f-s*o*m+s*c*h-r*l*h)+p*(+t*c*d-t*a*m-r*o*d+n*o*m+r*a*h-n*c*h)+u*(-s*a*h-t*l*d+t*a*f+s*o*d-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],m=e[11],g=e[12],_=e[13],p=e[14],u=e[15],w=d*p*c-_*f*c+_*l*m-a*p*m-d*l*u+a*f*u,v=g*f*c-h*p*c-g*l*m+o*p*m+h*l*u-o*f*u,A=h*_*c-g*d*c+g*a*m-o*_*m-h*a*u+o*d*u,L=g*d*l-h*_*l-g*a*f+o*_*f+h*a*p-o*d*p,C=t*w+n*v+s*A+r*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=w*R,e[1]=(_*f*r-d*p*r-_*s*m+n*p*m+d*s*u-n*f*u)*R,e[2]=(a*p*r-_*l*r+_*s*c-n*p*c-a*s*u+n*l*u)*R,e[3]=(d*l*r-a*f*r-d*s*c+n*f*c+a*s*m-n*l*m)*R,e[4]=v*R,e[5]=(h*p*r-g*f*r+g*s*m-t*p*m-h*s*u+t*f*u)*R,e[6]=(g*l*r-o*p*r-g*s*c+t*p*c+o*s*u-t*l*u)*R,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*m+t*l*m)*R,e[8]=A*R,e[9]=(g*d*r-h*_*r-g*n*m+t*_*m+h*n*u-t*d*u)*R,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*u+t*a*u)*R,e[11]=(h*a*r-o*d*r-h*n*c+t*d*c+o*n*m-t*a*m)*R,e[12]=L*R,e[13]=(h*_*s-g*d*s+g*n*f-t*_*f-h*n*p+t*d*p)*R,e[14]=(g*a*s-o*_*s-g*n*l+t*_*l+o*n*p-t*a*p)*R,e[15]=(o*d*s-h*a*s+h*n*l-t*d*l-o*n*f+t*a*f)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,f=r*c,m=r*h,g=r*d,_=o*h,p=o*d,u=a*d,w=l*c,v=l*h,A=l*d,L=n.x,C=n.y,R=n.z;return s[0]=(1-(_+u))*L,s[1]=(m+A)*L,s[2]=(g-v)*L,s[3]=0,s[4]=(m-A)*C,s[5]=(1-(f+u))*C,s[6]=(p+w)*C,s[7]=0,s[8]=(g+v)*R,s[9]=(p-w)*R,s[10]=(1-(f+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Fi.set(s[0],s[1],s[2]).length(),o=Fi.set(s[4],s[5],s[6]).length(),a=Fi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],fn.copy(this);let c=1/r,h=1/o,d=1/a;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=d,fn.elements[9]*=d,fn.elements[10]*=d,t.setFromRotationMatrix(fn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Bn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,g;if(a===Bn)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===vr)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Bn){let l=this.elements,c=1/(t-e),h=1/(n-s),d=1/(o-r),f=(t+e)*c,m=(n+s)*h,g,_;if(a===Bn)g=(o+r)*d,_=-2*d;else if(a===vr)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fi=new U,fn=new It,Xh=new U(0,0,0),qh=new U(1,1,1),Yn=new U,qs=new U,tn=new U,Ml=new It,Sl=new ni,Sr=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ml.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ml,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sl.setFromEuler(this),this.setFromQuaternion(Sl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sr.DEFAULT_ORDER="XYZ";var br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yh=0,bl=new U,Ni=new ni,In=new It,Ys=new U,ys=new U,Zh=new U,$h=new ni,wl=new U(1,0,0),El=new U(0,1,0),Tl=new U(0,0,1),Jh={type:"added"},Kh={type:"removed"},xn=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Sr,n=new ni,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new Ke}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.premultiply(Ni),this}rotateX(e){return this.rotateOnAxis(wl,e)}rotateY(e){return this.rotateOnAxis(El,e)}rotateZ(e){return this.rotateOnAxis(Tl,e)}translateOnAxis(e,t){return bl.copy(e).applyQuaternion(this.quaternion),this.position.add(bl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wl,e)}translateY(e){return this.translateOnAxis(El,e)}translateZ(e){return this.translateOnAxis(Tl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ys.copy(e):Ys.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(ys,Ys,this.up):In.lookAt(Ys,ys,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),Ni.setFromRotationMatrix(In),this.quaternion.premultiply(Ni.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Jh)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kh)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),In.multiply(e.parent.matrixWorld)),e.applyMatrix4(In),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,e,Zh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,$h,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),f=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};xn.DEFAULT_UP=new U(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new U,Dn=new U,pa=new U,Un=new U,Oi=new U,Bi=new U,Al=new U,ma=new U,ga=new U,va=new U,Zs=!1,qi=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),pn.subVectors(e,t),s.cross(pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){pn.subVectors(s,t),Dn.subVectors(n,t),pa.subVectors(e,t);let o=pn.dot(pn),a=pn.dot(Dn),l=pn.dot(pa),c=Dn.dot(Dn),h=Dn.dot(pa),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getUV(e,t,n,s,r,o,a,l){return Zs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Zs=!0),this.getInterpolation(e,t,n,s,r,o,a,l)}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(o,Un.y),l.addScaledVector(a,Un.z),l)}static isFrontFacing(e,t,n,s){return pn.subVectors(n,t),Dn.subVectors(e,t),pn.cross(Dn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),pn.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return Zs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Zs=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Oi.subVectors(s,n),Bi.subVectors(r,n),ma.subVectors(e,n);let l=Oi.dot(ma),c=Bi.dot(ma);if(l<=0&&c<=0)return t.copy(n);ga.subVectors(e,s);let h=Oi.dot(ga),d=Bi.dot(ga);if(h>=0&&d<=h)return t.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Oi,o);va.subVectors(e,r);let m=Oi.dot(va),g=Bi.dot(va);if(g>=0&&m<=g)return t.copy(r);let _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Bi,a);let p=h*g-m*d;if(p<=0&&d-h>=0&&m-g>=0)return Al.subVectors(r,s),a=(d-h)/(d-h+(m-g)),t.copy(s).addScaledVector(Al,a);let u=1/(p+_+f);return o=_*u,a=f*u,t.copy(n).addScaledVector(Oi,o).addScaledVector(Bi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},$s={h:0,s:0,l:0};function xa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var tt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=zh(e,1),t=Lt(t,0,1),n=Lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=xa(o,r,e+1/3),this.g=xa(o,r,e),this.b=xa(o,r,e-1/3)}return ct.toWorkingColorSpace(this,s),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=pc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=aa(e.r),this.g=aa(e.g),this.b=aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return ct.fromWorkingColorSpace(Bt.copy(this),e),Math.round(Lt(Bt.r*255,0,255))*65536+Math.round(Lt(Bt.g*255,0,255))*256+Math.round(Lt(Bt.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(Bt.copy(this),t);let n=Bt.r,s=Bt.g,r=Bt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=Pt){ct.fromWorkingColorSpace(Bt.copy(this),e);let t=Bt.r,n=Bt.g,s=Bt.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL($s);let n=sa(Zn.h,$s.h,t),s=sa(Zn.s,$s.s,t),r=sa(Zn.l,$s.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bt=new tt;tt.NAMES=pc;var Qh=0,ns=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=Ji,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pa,this.blendDst=Tn,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pa&&(n.blendSrc=this.blendSrc),this.blendDst!==Tn&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ur&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},is=class extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},On=jh();function jh(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function eu(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Lt(i,-65504,65504),On.floatView[0]=i;let e=On.uint32View[0],t=e>>23&511;return On.baseTable[t]+((e&8388607)>>On.shiftTable[t])}function tu(i){let e=i>>10;return On.uint32View[0]=On.mantissaTable[On.offsetTable[e]+(i&1023)]+On.exponentTable[e],On.floatView[0]}var Nr={toHalfFloat:eu,fromHalfFloat:tu},xt=new U,Js=new qe,Ye=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Js.fromBufferAttribute(this,t),Js.applyMatrix3(e),this.setXY(t,Js.x,Js.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=vs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Zt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),s=Zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pl&&(e.usage=this.usage),e}};var wr=class extends Ye{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Er=class extends Ye{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var cn=class extends Ye{constructor(e,t,n){super(new Float32Array(e),t,n)}};var nu=0,on=new It,_a=new xn,zi=new U,nn=new yi,Ms=new yi,Tt=new U,St=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fc(e)?Er:wr)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return on.makeRotationFromQuaternion(e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,t,n){return on.makeTranslation(e,t,n),this.applyMatrix4(on),this}scale(e,t,n){return on.makeScale(e,t,n),this.applyMatrix4(on),this}lookAt(e){return _a.lookAt(e),_a.updateMatrix(),this.applyMatrix4(_a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new cn(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ws);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ms.setFromBufferAttribute(a),this.morphTargetsRelative?(Tt.addVectors(nn.min,Ms.min),nn.expandByPoint(Tt),Tt.addVectors(nn.max,Ms.max),nn.expandByPoint(Tt)):(nn.expandByPoint(Ms.min),nn.expandByPoint(Ms.max))}nn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Tt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Tt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Tt.fromBufferAttribute(a,c),l&&(zi.fromBufferAttribute(e,c),Tt.add(zi)),s=Math.max(s,n.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let b=0;b<a;b++)c[b]=new U,h[b]=new U;let d=new U,f=new U,m=new U,g=new qe,_=new qe,p=new qe,u=new U,w=new U;function v(b,B,te){d.fromArray(s,b*3),f.fromArray(s,B*3),m.fromArray(s,te*3),g.fromArray(o,b*2),_.fromArray(o,B*2),p.fromArray(o,te*2),f.sub(d),m.sub(d),_.sub(g),p.sub(g);let pe=1/(_.x*p.y-p.x*_.y);isFinite(pe)&&(u.copy(f).multiplyScalar(p.y).addScaledVector(m,-_.y).multiplyScalar(pe),w.copy(m).multiplyScalar(_.x).addScaledVector(f,-p.x).multiplyScalar(pe),c[b].add(u),c[B].add(u),c[te].add(u),h[b].add(w),h[B].add(w),h[te].add(w))}let A=this.groups;A.length===0&&(A=[{start:0,count:n.length}]);for(let b=0,B=A.length;b<B;++b){let te=A[b],pe=te.start,I=te.count;for(let O=pe,W=pe+I;O<W;O+=3)v(n[O+0],n[O+1],n[O+2])}let L=new U,C=new U,R=new U,Z=new U;function M(b){R.fromArray(r,b*3),Z.copy(R);let B=c[b];L.copy(B),L.sub(R.multiplyScalar(R.dot(B))).normalize(),C.crossVectors(Z,B);let pe=C.dot(h[b])<0?-1:1;l[b*4]=L.x,l[b*4+1]=L.y,l[b*4+2]=L.z,l[b*4+3]=pe}for(let b=0,B=A.length;b<B;++b){let te=A[b],pe=te.start,I=te.count;for(let O=pe,W=pe+I;O<W;O+=3)M(n[O+0]),M(n[O+1]),M(n[O+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,d=new U;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),m=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?m=l[_]*a.data.stride+a.offset:m=l[_]*h;for(let u=0;u<h;u++)f[g++]=c[m++]}return new Ye(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],m=e(f,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let m=c[d];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rl=new It,di=new Va,Ks=new ws,Cl=new U,Vi=new U,Hi=new U,ki=new U,ya=new U,Qs=new U,js=new qe,er=new qe,tr=new qe,Pl=new U,Ll=new U,Il=new U,nr=new U,ir=new U,at=class extends xn{constructor(e=new St,t=new is){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Qs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(ya.fromBufferAttribute(d,e),o?Qs.addScaledVector(ya,h):Qs.addScaledVector(ya.sub(t),h))}t.add(Qs)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(r),di.copy(e.ray).recast(e.near),!(Ks.containsPoint(di.origin)===!1&&(di.intersectSphere(Ks,Cl)===null||di.origin.distanceToSquared(Cl)>(e.far-e.near)**2))&&(Rl.copy(r).invert(),di.copy(e.ray).applyMatrix4(Rl),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,di)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],u=o[p.materialIndex],w=Math.max(p.start,m.start),v=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let A=w,L=v;A<L;A+=3){let C=a.getX(A),R=a.getX(A+1),Z=a.getX(A+2);s=sr(this,u,e,n,c,h,d,C,R,Z),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=g,u=_;p<u;p+=3){let w=a.getX(p),v=a.getX(p+1),A=a.getX(p+2);s=sr(this,o,e,n,c,h,d,w,v,A),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],u=o[p.materialIndex],w=Math.max(p.start,m.start),v=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let A=w,L=v;A<L;A+=3){let C=A,R=A+1,Z=A+2;s=sr(this,u,e,n,c,h,d,C,R,Z),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=g,u=_;p<u;p+=3){let w=p,v=p+1,A=p+2;s=sr(this,o,e,n,c,h,d,w,v,A),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function iu(i,e,t,n,s,r,o,a){let l;if(e.side===Jt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===jn,a),l===null)return null;ir.copy(a),ir.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ir);return c<t.near||c>t.far?null:{distance:c,point:ir.clone(),object:i}}function sr(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Vi),i.getVertexPosition(l,Hi),i.getVertexPosition(c,ki);let h=iu(i,e,t,n,Vi,Hi,ki,nr);if(h){s&&(js.fromBufferAttribute(s,a),er.fromBufferAttribute(s,l),tr.fromBufferAttribute(s,c),h.uv=qi.getInterpolation(nr,Vi,Hi,ki,js,er,tr,new qe)),r&&(js.fromBufferAttribute(r,a),er.fromBufferAttribute(r,l),tr.fromBufferAttribute(r,c),h.uv1=qi.getInterpolation(nr,Vi,Hi,ki,js,er,tr,new qe),h.uv2=h.uv1),o&&(Pl.fromBufferAttribute(o,a),Ll.fromBufferAttribute(o,l),Il.fromBufferAttribute(o,c),h.normal=qi.getInterpolation(nr,Vi,Hi,ki,Pl,Ll,Il,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};qi.getNormal(Vi,Hi,ki,d.normal),h.face=d}return h}var Es=class i extends St{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,m=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new cn(c,3)),this.setAttribute("normal",new cn(h,3)),this.setAttribute("uv",new cn(d,2));function g(_,p,u,w,v,A,L,C,R,Z,M){let b=A/R,B=L/Z,te=A/2,pe=L/2,I=C/2,O=R+1,W=Z+1,ne=0,K=0,X=new U;for(let ae=0;ae<W;ae++){let ue=ae*B-pe;for(let Ee=0;Ee<O;Ee++){let k=Ee*b-te;X[_]=k*w,X[p]=ue*v,X[u]=I,c.push(X.x,X.y,X.z),X[_]=0,X[p]=0,X[u]=C>0?1:-1,h.push(X.x,X.y,X.z),d.push(Ee/R),d.push(1-ae/Z),ne+=1}}for(let ae=0;ae<Z;ae++)for(let ue=0;ue<R;ue++){let Ee=f+ue+O*ae,k=f+ue+O*(ae+1),ie=f+(ue+1)+O*(ae+1),ye=f+(ue+1)+O*ae;l.push(Ee,k,ye),l.push(k,ie,ye),K+=6}a.addGroup(m,K,M),m+=K,f+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ss(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function kt(i){let e={};for(let t=0;t<i.length;t++){let n=ss(i[t]);for(let s in n)e[s]=n[s]}return e}function su(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function mc(i){return i.getRenderTarget()===null?i.outputColorSpace:ct.workingColorSpace}var as={clone:ss,merge:kt},ru=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,au=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,it=class extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ru,this.fragmentShader=au,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=su(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Tr=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Bn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gt=class extends Tr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Na*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ia*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gi=-90,Wi=1,Ha=class extends xn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gt(Gi,Wi,e,t);s.layers=this.layers,this.add(s);let r=new Gt(Gi,Wi,e,t);r.layers=this.layers,this.add(r);let o=new Gt(Gi,Wi,e,t);o.layers=this.layers,this.add(o);let a=new Gt(Gi,Wi,e,t);a.layers=this.layers,this.add(a);let l=new Gt(Gi,Wi,e,t);l.layers=this.layers,this.add(l);let c=new Gt(Gi,Wi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ar=class extends Xt{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ji,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ka=class extends Dt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(Ss("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===_i?Pt:Wt),this.texture=new Ar(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$t}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Es(5,5,5),r=new it({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:ln});r.uniforms.tEquirect.value=t;let o=new at(s,r),a=t.minFilter;return t.minFilter===ei&&(t.minFilter=$t),new Ha(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ma=new U,ou=new U,lu=new Ke,Nn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ma.subVectors(n,t).cross(ou.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ma),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||lu.getNormalMatrix(e),s=this.coplanarPoint(Ma).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fi=new ws,rr=new U,Rr=class{constructor(e=new Nn,t=new Nn,n=new Nn,s=new Nn,r=new Nn,o=new Nn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],m=s[8],g=s[9],_=s[10],p=s[11],u=s[12],w=s[13],v=s[14],A=s[15];if(n[0].setComponents(l-r,f-c,p-m,A-u).normalize(),n[1].setComponents(l+r,f+c,p+m,A+u).normalize(),n[2].setComponents(l+o,f+h,p+g,A+w).normalize(),n[3].setComponents(l-o,f-h,p-g,A-w).normalize(),n[4].setComponents(l-a,f-d,p-_,A-v).normalize(),t===Bn)n[5].setComponents(l+a,f+d,p+_,A+v).normalize();else if(t===vr)n[5].setComponents(a,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){return fi.center.set(0,0,0),fi.radius=.7071067811865476,fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(rr.x=s.normal.x>0?e.max.x:e.min.x,rr.y=s.normal.y>0?e.max.y:e.min.y,rr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(rr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function gc(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function cu(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let d=c.array,f=c.usage,m=d.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,d,f),c.onUploadCallback();let _;if(d instanceof Float32Array)_=i.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=i.SHORT;else if(d instanceof Uint32Array)_=i.UNSIGNED_INT;else if(d instanceof Int32Array)_=i.INT;else if(d instanceof Int8Array)_=i.BYTE;else if(d instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:m}}function r(c,h,d){let f=h.array,m=h._updateRange,g=h.updateRanges;if(i.bindBuffer(d,c),m.count===-1&&g.length===0&&i.bufferSubData(d,0,f),g.length!==0){for(let _=0,p=g.length;_<p;_++){let u=g[_];t?i.bufferSubData(d,u.start*f.BYTES_PER_ELEMENT,f,u.start,u.count):i.bufferSubData(d,u.start*f.BYTES_PER_ELEMENT,f.subarray(u.start,u.start+u.count))}h.clearUpdateRanges()}m.count!==-1&&(t?i.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):i.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=n.get(c);if(d===void 0)n.set(c,s(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,h),d.version=c.version}}return{get:o,remove:a,update:l}}var Mi=class i extends St{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,f=t/l,m=[],g=[],_=[],p=[];for(let u=0;u<h;u++){let w=u*f-o;for(let v=0;v<c;v++){let A=v*d-r;g.push(A,-w,0),_.push(0,0,1),p.push(v/a),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let w=0;w<a;w++){let v=w+c*u,A=w+c*(u+1),L=w+1+c*(u+1),C=w+1+c*u;m.push(v,A,C),m.push(A,L,C)}this.setIndex(m),this.setAttribute("position",new cn(g,3)),this.setAttribute("normal",new cn(_,3)),this.setAttribute("uv",new cn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},hu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,du=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pu=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,mu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,vu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xu=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,_u=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,yu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Su=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,bu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,wu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Eu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,Tu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Au=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ru=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Iu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Du=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Uu=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Fu=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Nu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ou=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hu=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,ku=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Gu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wu=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Xu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Yu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$u=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ju=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ku=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Qu=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,ju=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ed=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,td=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,id=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,sd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ad=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,od=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ld=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,cd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,hd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ud=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,md=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,gd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,vd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_d=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,yd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Md=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bd=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Ed=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Td=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Ad=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Rd=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ld=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Id=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Dd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ud=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Od=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,zd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,qd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Yd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Zd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$d=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jd=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Kd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qd=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,jd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ef=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,sf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,rf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,af=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,cf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uf=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ff=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,vf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,xf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,_f=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sf=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ef=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tf=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Af=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rf=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Cf=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pf=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Lf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,If=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Df=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ff=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Of=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bf=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,zf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vf=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,kf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Je={alphahash_fragment:hu,alphahash_pars_fragment:uu,alphamap_fragment:du,alphamap_pars_fragment:fu,alphatest_fragment:pu,alphatest_pars_fragment:mu,aomap_fragment:gu,aomap_pars_fragment:vu,batching_pars_vertex:xu,batching_vertex:_u,begin_vertex:yu,beginnormal_vertex:Mu,bsdfs:Su,iridescence_fragment:bu,bumpmap_pars_fragment:wu,clipping_planes_fragment:Eu,clipping_planes_pars_fragment:Tu,clipping_planes_pars_vertex:Au,clipping_planes_vertex:Ru,color_fragment:Cu,color_pars_fragment:Pu,color_pars_vertex:Lu,color_vertex:Iu,common:Du,cube_uv_reflection_fragment:Uu,defaultnormal_vertex:Fu,displacementmap_pars_vertex:Nu,displacementmap_vertex:Ou,emissivemap_fragment:Bu,emissivemap_pars_fragment:zu,colorspace_fragment:Vu,colorspace_pars_fragment:Hu,envmap_fragment:ku,envmap_common_pars_fragment:Gu,envmap_pars_fragment:Wu,envmap_pars_vertex:Xu,envmap_physical_pars_fragment:id,envmap_vertex:qu,fog_vertex:Yu,fog_pars_vertex:Zu,fog_fragment:$u,fog_pars_fragment:Ju,gradientmap_pars_fragment:Ku,lightmap_fragment:Qu,lightmap_pars_fragment:ju,lights_lambert_fragment:ed,lights_lambert_pars_fragment:td,lights_pars_begin:nd,lights_toon_fragment:sd,lights_toon_pars_fragment:rd,lights_phong_fragment:ad,lights_phong_pars_fragment:od,lights_physical_fragment:ld,lights_physical_pars_fragment:cd,lights_fragment_begin:hd,lights_fragment_maps:ud,lights_fragment_end:dd,logdepthbuf_fragment:fd,logdepthbuf_pars_fragment:pd,logdepthbuf_pars_vertex:md,logdepthbuf_vertex:gd,map_fragment:vd,map_pars_fragment:xd,map_particle_fragment:_d,map_particle_pars_fragment:yd,metalnessmap_fragment:Md,metalnessmap_pars_fragment:Sd,morphcolor_vertex:bd,morphnormal_vertex:wd,morphtarget_pars_vertex:Ed,morphtarget_vertex:Td,normal_fragment_begin:Ad,normal_fragment_maps:Rd,normal_pars_fragment:Cd,normal_pars_vertex:Pd,normal_vertex:Ld,normalmap_pars_fragment:Id,clearcoat_normal_fragment_begin:Dd,clearcoat_normal_fragment_maps:Ud,clearcoat_pars_fragment:Fd,iridescence_pars_fragment:Nd,opaque_fragment:Od,packing:Bd,premultiplied_alpha_fragment:zd,project_vertex:Vd,dithering_fragment:Hd,dithering_pars_fragment:kd,roughnessmap_fragment:Gd,roughnessmap_pars_fragment:Wd,shadowmap_pars_fragment:Xd,shadowmap_pars_vertex:qd,shadowmap_vertex:Yd,shadowmask_pars_fragment:Zd,skinbase_vertex:$d,skinning_pars_vertex:Jd,skinning_vertex:Kd,skinnormal_vertex:Qd,specularmap_fragment:jd,specularmap_pars_fragment:ef,tonemapping_fragment:tf,tonemapping_pars_fragment:nf,transmission_fragment:sf,transmission_pars_fragment:rf,uv_pars_fragment:af,uv_pars_vertex:of,uv_vertex:lf,worldpos_vertex:cf,background_vert:hf,background_frag:uf,backgroundCube_vert:df,backgroundCube_frag:ff,cube_vert:pf,cube_frag:mf,depth_vert:gf,depth_frag:vf,distanceRGBA_vert:xf,distanceRGBA_frag:_f,equirect_vert:yf,equirect_frag:Mf,linedashed_vert:Sf,linedashed_frag:bf,meshbasic_vert:wf,meshbasic_frag:Ef,meshlambert_vert:Tf,meshlambert_frag:Af,meshmatcap_vert:Rf,meshmatcap_frag:Cf,meshnormal_vert:Pf,meshnormal_frag:Lf,meshphong_vert:If,meshphong_frag:Df,meshphysical_vert:Uf,meshphysical_frag:Ff,meshtoon_vert:Nf,meshtoon_frag:Of,points_vert:Bf,points_frag:zf,shadow_vert:Vf,shadow_frag:Hf,sprite_vert:kf,sprite_frag:Gf},Me={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},En={basic:{uniforms:kt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:kt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new tt(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:kt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:kt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:kt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new tt(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:kt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:kt([Me.points,Me.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:kt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:kt([Me.common,Me.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:kt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:kt([Me.sprite,Me.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:kt([Me.common,Me.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:kt([Me.lights,Me.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};En.physical={uniforms:kt([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var ar={r:0,b:0,g:0};function Wf(i,e,t,n,s,r,o){let a=new tt(0),l=r===!0?0:1,c,h,d=null,f=0,m=null;function g(p,u){let w=!1,v=u.isScene===!0?u.background:null;v&&v.isTexture&&(v=(u.backgroundBlurriness>0?t:e).get(v)),v===null?_(a,l):v&&v.isColor&&(_(v,1),w=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Ur)?(h===void 0&&(h=new at(new Es(1,1,1),new it({name:"BackgroundCubeMaterial",uniforms:ss(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,h.material.toneMapped=ct.getTransfer(v.colorSpace)!==ft,(d!==v||f!==v.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=v,f=v.version,m=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new at(new Mi(2,2),new it({name:"BackgroundMaterial",uniforms:ss(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,c.material.toneMapped=ct.getTransfer(v.colorSpace)!==ft,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||f!==v.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=v,f=v.version,m=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function _(p,u){p.getRGB(ar,mc(i)),n.buffers.color.setClear(ar.r,ar.g,ar.b,u,o)}return{getClearColor:function(){return a},setClearColor:function(p,u=1){a.set(p),l=u,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,_(a,l)},render:g}}function Xf(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=p(null),c=l,h=!1;function d(I,O,W,ne,K){let X=!1;if(o){let ae=_(ne,W,O);c!==ae&&(c=ae,m(c.object)),X=u(I,ne,W,K),X&&w(I,ne,W,K)}else{let ae=O.wireframe===!0;(c.geometry!==ne.id||c.program!==W.id||c.wireframe!==ae)&&(c.geometry=ne.id,c.program=W.id,c.wireframe=ae,X=!0)}K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(X||h)&&(h=!1,Z(I,O,W,ne),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(I){return n.isWebGL2?i.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return n.isWebGL2?i.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function _(I,O,W){let ne=W.wireframe===!0,K=a[I.id];K===void 0&&(K={},a[I.id]=K);let X=K[O.id];X===void 0&&(X={},K[O.id]=X);let ae=X[ne];return ae===void 0&&(ae=p(f()),X[ne]=ae),ae}function p(I){let O=[],W=[],ne=[];for(let K=0;K<s;K++)O[K]=0,W[K]=0,ne[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:W,attributeDivisors:ne,object:I,attributes:{},index:null}}function u(I,O,W,ne){let K=c.attributes,X=O.attributes,ae=0,ue=W.getAttributes();for(let Ee in ue)if(ue[Ee].location>=0){let ie=K[Ee],ye=X[Ee];if(ye===void 0&&(Ee==="instanceMatrix"&&I.instanceMatrix&&(ye=I.instanceMatrix),Ee==="instanceColor"&&I.instanceColor&&(ye=I.instanceColor)),ie===void 0||ie.attribute!==ye||ye&&ie.data!==ye.data)return!0;ae++}return c.attributesNum!==ae||c.index!==ne}function w(I,O,W,ne){let K={},X=O.attributes,ae=0,ue=W.getAttributes();for(let Ee in ue)if(ue[Ee].location>=0){let ie=X[Ee];ie===void 0&&(Ee==="instanceMatrix"&&I.instanceMatrix&&(ie=I.instanceMatrix),Ee==="instanceColor"&&I.instanceColor&&(ie=I.instanceColor));let ye={};ye.attribute=ie,ie&&ie.data&&(ye.data=ie.data),K[Ee]=ye,ae++}c.attributes=K,c.attributesNum=ae,c.index=ne}function v(){let I=c.newAttributes;for(let O=0,W=I.length;O<W;O++)I[O]=0}function A(I){L(I,0)}function L(I,O){let W=c.newAttributes,ne=c.enabledAttributes,K=c.attributeDivisors;W[I]=1,ne[I]===0&&(i.enableVertexAttribArray(I),ne[I]=1),K[I]!==O&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,O),K[I]=O)}function C(){let I=c.newAttributes,O=c.enabledAttributes;for(let W=0,ne=O.length;W<ne;W++)O[W]!==I[W]&&(i.disableVertexAttribArray(W),O[W]=0)}function R(I,O,W,ne,K,X,ae){ae===!0?i.vertexAttribIPointer(I,O,W,K,X):i.vertexAttribPointer(I,O,W,ne,K,X)}function Z(I,O,W,ne){if(n.isWebGL2===!1&&(I.isInstancedMesh||ne.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let K=ne.attributes,X=W.getAttributes(),ae=O.defaultAttributeValues;for(let ue in X){let Ee=X[ue];if(Ee.location>=0){let k=K[ue];if(k===void 0&&(ue==="instanceMatrix"&&I.instanceMatrix&&(k=I.instanceMatrix),ue==="instanceColor"&&I.instanceColor&&(k=I.instanceColor)),k!==void 0){let ie=k.normalized,ye=k.itemSize,Le=t.get(k);if(Le===void 0)continue;let Ue=Le.buffer,Fe=Le.type,Xe=Le.bytesPerElement,Be=n.isWebGL2===!0&&(Fe===i.INT||Fe===i.UNSIGNED_INT||k.gpuType===sc);if(k.isInterleavedBufferAttribute){let $e=k.data,N=$e.stride,dt=k.offset;if($e.isInstancedInterleavedBuffer){for(let ze=0;ze<Ee.locationSize;ze++)L(Ee.location+ze,$e.meshPerAttribute);I.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=$e.meshPerAttribute*$e.count)}else for(let ze=0;ze<Ee.locationSize;ze++)A(Ee.location+ze);i.bindBuffer(i.ARRAY_BUFFER,Ue);for(let ze=0;ze<Ee.locationSize;ze++)R(Ee.location+ze,ye/Ee.locationSize,Fe,ie,N*Xe,(dt+ye/Ee.locationSize*ze)*Xe,Be)}else{if(k.isInstancedBufferAttribute){for(let $e=0;$e<Ee.locationSize;$e++)L(Ee.location+$e,k.meshPerAttribute);I.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let $e=0;$e<Ee.locationSize;$e++)A(Ee.location+$e);i.bindBuffer(i.ARRAY_BUFFER,Ue);for(let $e=0;$e<Ee.locationSize;$e++)R(Ee.location+$e,ye/Ee.locationSize,Fe,ie,ye*Xe,ye/Ee.locationSize*$e*Xe,Be)}}else if(ae!==void 0){let ie=ae[ue];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(Ee.location,ie);break;case 3:i.vertexAttrib3fv(Ee.location,ie);break;case 4:i.vertexAttrib4fv(Ee.location,ie);break;default:i.vertexAttrib1fv(Ee.location,ie)}}}}C()}function M(){te();for(let I in a){let O=a[I];for(let W in O){let ne=O[W];for(let K in ne)g(ne[K].object),delete ne[K];delete O[W]}delete a[I]}}function b(I){if(a[I.id]===void 0)return;let O=a[I.id];for(let W in O){let ne=O[W];for(let K in ne)g(ne[K].object),delete ne[K];delete O[W]}delete a[I.id]}function B(I){for(let O in a){let W=a[O];if(W[I.id]===void 0)continue;let ne=W[I.id];for(let K in ne)g(ne[K].object),delete ne[K];delete W[I.id]}}function te(){pe(),h=!0,c!==l&&(c=l,m(c.object))}function pe(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:te,resetDefaultState:pe,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:B,initAttributes:v,enableAttribute:A,disableUnusedAttributes:C}}function qf(i,e,t,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,d){i.drawArrays(r,h,d),t.update(d,r,1)}function l(h,d,f){if(f===0)return;let m,g;if(s)m=i,g="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,h,d,f),t.update(d,r,f)}function c(h,d,f){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f;g++)this.render(h[g],d[g]);else{m.multiDrawArraysWEBGL(r,h,0,d,0,f);let g=0;for(let _=0;_<f;_++)g+=d[_];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Yf(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),u=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=f>0,A=o||e.has("OES_texture_float"),L=v&&A,C=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:p,maxVaryings:u,maxFragmentUniforms:w,vertexTextures:v,floatFragmentTextures:A,floatVertexTextures:L,maxSamples:C}}function Zf(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Nn,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,m){let g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let w=r?0:n,v=w*4,A=u.clippingState||null;l.value=A,A=h(g,f,v,m);for(let L=0;L!==v;++L)A[L]=t[L];u.clippingState=A,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,m,g){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let u=m+_*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<u)&&(p=new Float32Array(u));for(let v=0,A=m;v!==_;++v,A+=4)o.copy(d[v]).applyMatrix4(w,a),o.normal.toArray(p,A),p[A+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function $f(i){let e=new WeakMap;function t(o,a){return a===La?o.mapping=ji:a===Ia&&(o.mapping=es),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===La||a===Ia)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ka(l.height/2);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ts=class extends Tr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yi=4,Dl=[.125,.215,.35,.446,.526,.582],gi=20,Sa=new Ts,Ul=new tt,ba=null,wa=0,Ea=0,pi=(1+Math.sqrt(5))/2,Xi=1/pi,Fl=[new U(1,1,1),new U(-1,1,1),new U(1,1,-1),new U(-1,1,-1),new U(0,pi,Xi),new U(0,pi,-Xi),new U(Xi,0,pi),new U(-Xi,0,pi),new U(pi,Xi,0),new U(-pi,Xi,0)],Cr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ba=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),Ea=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ol(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ba,wa,Ea),e.scissorTest=!1,or(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ji||e.mapping===es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ba=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),Ea=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:Kt,format:gn,colorSpace:vn,depthBuffer:!1},s=Nl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nl(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jf(r)),this._blurMaterial=Kf(r,e,t)}return s}_compileMaterial(e){let t=new at(this._lodPlanes[0],e);this._renderer.compile(t,Sa)}_sceneToCubeUV(e,t,n,s){let a=new Gt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Ul),h.toneMapping=Kn,h.autoClear=!1;let m=new is({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),g=new at(new Es,m),_=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,_=!0):(m.color.copy(Ul),_=!0);for(let u=0;u<6;u++){let w=u%3;w===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):w===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));let v=this._cubeSize;or(s,w*v,u>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ji||e.mapping===es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ol());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new at(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;or(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Sa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Fl[(s-1)%Fl.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new at(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*gi-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):gi;p>gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${gi}`);let u=[],w=0;for(let R=0;R<gi;++R){let Z=R/_,M=Math.exp(-Z*Z/2);u.push(M),R===0?w+=M:R<p&&(w+=2*M)}for(let R=0;R<u.length;R++)u[R]=u[R]/w;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let A=this._sizeLods[s],L=3*A*(s>v-Yi?s-v+Yi:0),C=4*(this._cubeSize-A);or(t,L,C,3*A,2*A),l.setRenderTarget(t),l.render(d,Sa)}};function Jf(i){let e=[],t=[],n=[],s=i,r=i-Yi+1+Dl.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Yi?l=Dl[o-i+Yi-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,g=6,_=3,p=2,u=1,w=new Float32Array(_*g*m),v=new Float32Array(p*g*m),A=new Float32Array(u*g*m);for(let C=0;C<m;C++){let R=C%3*2/3-1,Z=C>2?0:-1,M=[R,Z,0,R+2/3,Z,0,R+2/3,Z+1,0,R,Z,0,R+2/3,Z+1,0,R,Z+1,0];w.set(M,_*g*C),v.set(f,p*g*C);let b=[C,C,C,C,C,C];A.set(b,u*g*C)}let L=new St;L.setAttribute("position",new Ye(w,_)),L.setAttribute("uv",new Ye(v,p)),L.setAttribute("faceIndex",new Ye(A,u)),e.push(L),s>Yi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Nl(i,e,t){let n=new Dt(i,e,t);return n.texture.mapping=Ur,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function or(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Kf(i,e,t){let n=new Float32Array(gi),s=new U(0,1,0);return new it({name:"SphericalGaussianBlur",defines:{n:gi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:go(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ln,depthTest:!1,depthWrite:!1})}function Ol(){return new it({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:go(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ln,depthTest:!1,depthWrite:!1})}function Bl(){return new it({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:go(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ln,depthTest:!1,depthWrite:!1})}function go(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Qf(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===La||l===Ia,h=l===ji||l===es;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=e.get(a);return t===null&&(t=new Cr(i)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),e.set(a,d),d.texture}else{if(e.has(a))return e.get(a).texture;{let d=a.image;if(c&&d&&d.height>0||h&&d&&s(d)){t===null&&(t=new Cr(i));let f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function jf(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ep(i,e,t,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let p=0,u=_.length;p<u;p++)e.remove(_[p])}f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(d){let f=d.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let m=d.morphAttributes;for(let g in m){let _=m[g];for(let p=0,u=_.length;p<u;p++)e.update(_[p],i.ARRAY_BUFFER)}}function c(d){let f=[],m=d.index,g=d.attributes.position,_=0;if(m!==null){let w=m.array;_=m.version;for(let v=0,A=w.length;v<A;v+=3){let L=w[v+0],C=w[v+1],R=w[v+2];f.push(L,C,C,R,R,L)}}else if(g!==void 0){let w=g.array;_=g.version;for(let v=0,A=w.length/3-1;v<A;v+=3){let L=v+0,C=v+1,R=v+2;f.push(L,C,C,R,R,L)}}else return;let p=new(fc(f)?Er:wr)(f,1);p.version=_;let u=r.get(d);u&&e.remove(u),r.set(d,p)}function h(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function tp(i,e,t,n){let s=n.isWebGL2,r;function o(m){r=m}let a,l;function c(m){a=m.type,l=m.bytesPerElement}function h(m,g){i.drawElements(r,g,a,m*l),t.update(g,r,1)}function d(m,g,_){if(_===0)return;let p,u;if(s)p=i,u="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[u](r,g,a,m*l,_),t.update(g,r,_)}function f(m,g,_){if(_===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<_;u++)this.render(m[u]/l,g[u]);else{p.multiDrawElementsWEBGL(r,g,0,a,m,0,_);let u=0;for(let w=0;w<_;w++)u+=g[w];t.update(u,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=f}function np(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ip(i,e){return i[0]-e[0]}function sp(i,e){return Math.abs(e[1])-Math.abs(i[1])}function rp(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,o=new rt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,d){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0,_=r.get(h);if(_===void 0||_.count!==g){let I=function(){te.dispose(),r.delete(h),h.removeEventListener("dispose",I)};_!==void 0&&_.texture.dispose();let w=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,A=h.morphAttributes.color!==void 0,L=h.morphAttributes.position||[],C=h.morphAttributes.normal||[],R=h.morphAttributes.color||[],Z=0;w===!0&&(Z=1),v===!0&&(Z=2),A===!0&&(Z=3);let M=h.attributes.position.count*Z,b=1;M>e.maxTextureSize&&(b=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let B=new Float32Array(M*b*4*g),te=new Mr(B,M,b,g);te.type=Jn,te.needsUpdate=!0;let pe=Z*4;for(let O=0;O<g;O++){let W=L[O],ne=C[O],K=R[O],X=M*b*4*O;for(let ae=0;ae<W.count;ae++){let ue=ae*pe;w===!0&&(o.fromBufferAttribute(W,ae),B[X+ue+0]=o.x,B[X+ue+1]=o.y,B[X+ue+2]=o.z,B[X+ue+3]=0),v===!0&&(o.fromBufferAttribute(ne,ae),B[X+ue+4]=o.x,B[X+ue+5]=o.y,B[X+ue+6]=o.z,B[X+ue+7]=0),A===!0&&(o.fromBufferAttribute(K,ae),B[X+ue+8]=o.x,B[X+ue+9]=o.y,B[X+ue+10]=o.z,B[X+ue+11]=K.itemSize===4?o.w:1)}}_={count:g,texture:te,size:new qe(M,b)},r.set(h,_),h.addEventListener("dispose",I)}let p=0;for(let w=0;w<f.length;w++)p+=f[w];let u=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(i,"morphTargetBaseInfluence",u),d.getUniforms().setValue(i,"morphTargetInfluences",f),d.getUniforms().setValue(i,"morphTargetsTexture",_.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let m=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==m){g=[];for(let v=0;v<m;v++)g[v]=[v,0];n[h.id]=g}for(let v=0;v<m;v++){let A=g[v];A[0]=v,A[1]=f[v]}g.sort(sp);for(let v=0;v<8;v++)v<m&&g[v][1]?(a[v][0]=g[v][0],a[v][1]=g[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(ip);let _=h.morphAttributes.position,p=h.morphAttributes.normal,u=0;for(let v=0;v<8;v++){let A=a[v],L=A[0],C=A[1];L!==Number.MAX_SAFE_INTEGER&&C?(_&&h.getAttribute("morphTarget"+v)!==_[L]&&h.setAttribute("morphTarget"+v,_[L]),p&&h.getAttribute("morphNormal"+v)!==p[L]&&h.setAttribute("morphNormal"+v,p[L]),s[v]=C,u+=C):(_&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),p&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let w=h.morphTargetsRelative?1:1-u;d.getUniforms().setValue(i,"morphTargetBaseInfluence",w),d.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function ap(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Pr=class extends Xt{constructor(e,t,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:xi,h!==xi&&h!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===xi&&(n=$n),n===void 0&&h===ts&&(n=vi),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Ct,this.minFilter=l!==void 0?l:Ct,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},vc=new Xt,xc=new Pr(1,1);xc.compareFunction=dc;var _c=new Mr,yc=new za,Mc=new Ar,zl=[],Vl=[],Hl=new Float32Array(16),kl=new Float32Array(9),Gl=new Float32Array(4);function os(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=zl[s];if(r===void 0&&(r=new Float32Array(s),zl[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Or(i,e){let t=Vl[e];t===void 0&&(t=new Int32Array(e),Vl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function op(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2fv(this.addr,e),wt(t,e)}}function cp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;i.uniform3fv(this.addr,e),wt(t,e)}}function hp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4fv(this.addr,e),wt(t,e)}}function up(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(bt(t,n))return;Gl.set(n),i.uniformMatrix2fv(this.addr,!1,Gl),wt(t,n)}}function dp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(bt(t,n))return;kl.set(n),i.uniformMatrix3fv(this.addr,!1,kl),wt(t,n)}}function fp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(bt(t,n))return;Hl.set(n),i.uniformMatrix4fv(this.addr,!1,Hl),wt(t,n)}}function pp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function mp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2iv(this.addr,e),wt(t,e)}}function gp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3iv(this.addr,e),wt(t,e)}}function vp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4iv(this.addr,e),wt(t,e)}}function xp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _p(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2uiv(this.addr,e),wt(t,e)}}function yp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3uiv(this.addr,e),wt(t,e)}}function Mp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4uiv(this.addr,e),wt(t,e)}}function Sp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?xc:vc;t.setTexture2D(e||r,s)}function bp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||yc,s)}function wp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Mc,s)}function Ep(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||_c,s)}function Tp(i){switch(i){case 5126:return op;case 35664:return lp;case 35665:return cp;case 35666:return hp;case 35674:return up;case 35675:return dp;case 35676:return fp;case 5124:case 35670:return pp;case 35667:case 35671:return mp;case 35668:case 35672:return gp;case 35669:case 35673:return vp;case 5125:return xp;case 36294:return _p;case 36295:return yp;case 36296:return Mp;case 35678:case 36198:case 36298:case 36306:case 35682:return Sp;case 35679:case 36299:case 36307:return bp;case 35680:case 36300:case 36308:case 36293:return wp;case 36289:case 36303:case 36311:case 36292:return Ep}}function Ap(i,e){i.uniform1fv(this.addr,e)}function Rp(i,e){let t=os(e,this.size,2);i.uniform2fv(this.addr,t)}function Cp(i,e){let t=os(e,this.size,3);i.uniform3fv(this.addr,t)}function Pp(i,e){let t=os(e,this.size,4);i.uniform4fv(this.addr,t)}function Lp(i,e){let t=os(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ip(i,e){let t=os(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Dp(i,e){let t=os(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Up(i,e){i.uniform1iv(this.addr,e)}function Fp(i,e){i.uniform2iv(this.addr,e)}function Np(i,e){i.uniform3iv(this.addr,e)}function Op(i,e){i.uniform4iv(this.addr,e)}function Bp(i,e){i.uniform1uiv(this.addr,e)}function zp(i,e){i.uniform2uiv(this.addr,e)}function Vp(i,e){i.uniform3uiv(this.addr,e)}function Hp(i,e){i.uniform4uiv(this.addr,e)}function kp(i,e,t){let n=this.cache,s=e.length,r=Or(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||vc,r[o])}function Gp(i,e,t){let n=this.cache,s=e.length,r=Or(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||yc,r[o])}function Wp(i,e,t){let n=this.cache,s=e.length,r=Or(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Mc,r[o])}function Xp(i,e,t){let n=this.cache,s=e.length,r=Or(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||_c,r[o])}function qp(i){switch(i){case 5126:return Ap;case 35664:return Rp;case 35665:return Cp;case 35666:return Pp;case 35674:return Lp;case 35675:return Ip;case 35676:return Dp;case 5124:case 35670:return Up;case 35667:case 35671:return Fp;case 35668:case 35672:return Np;case 35669:case 35673:return Op;case 5125:return Bp;case 36294:return zp;case 36295:return Vp;case 36296:return Hp;case 35678:case 36198:case 36298:case 36306:case 35682:return kp;case 35679:case 36299:case 36307:return Gp;case 35680:case 36300:case 36308:case 36293:return Wp;case 36289:case 36303:case 36311:case 36292:return Xp}}var Ga=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tp(t.type)}},Wa=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qp(t.type)}},Xa=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ta=/(\w+)(\])?(\[|\.)?/g;function Wl(i,e){i.seq.push(e),i.map[e.id]=e}function Yp(i,e,t){let n=i.name,s=n.length;for(Ta.lastIndex=0;;){let r=Ta.exec(n),o=Ta.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Wl(t,c===void 0?new Ga(a,i,e):new Wa(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Xa(a),Wl(t,d)),t=d}}}var Qi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Yp(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Xl(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Zp=37297,$p=0;function Jp(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Kp(i){let e=ct.getPrimaries(ct.workingColorSpace),t=ct.getPrimaries(i),n;switch(e===t?n="":e===gr&&t===mr?n="LinearDisplayP3ToLinearSRGB":e===mr&&t===gr&&(n="LinearSRGBToLinearDisplayP3"),i){case vn:case Fr:return[n,"LinearTransferOETF"];case Pt:case mo:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function ql(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Jp(i.getShaderSource(e),o)}else return s}function Qp(i,e){let t=Kp(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function jp(i,e){let t;switch(e){case mh:t="Linear";break;case gh:t="Reinhard";break;case vh:t="OptimizedCineon";break;case xh:t="ACESFilmic";break;case yh:t="AgX";break;case _h:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function em(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Zi).join(`
`)}function tm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Zi).join(`
`)}function nm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function im(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Zi(i){return i!==""}function Yl(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sm=/^[ \t]*#include +<([\w\d./]+)>/gm;function qa(i){return i.replace(sm,am)}var rm=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function am(i,e){let t=Je[e];if(t===void 0){let n=rm.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return qa(t)}var om=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $l(i){return i.replace(om,lm)}function lm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jl(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function cm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===tc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Xc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fn&&(e="SHADOWMAP_TYPE_VSM"),e}function hm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ji:case es:e="ENVMAP_TYPE_CUBE";break;case Ur:e="ENVMAP_TYPE_CUBE_UV";break}return e}function um(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===es&&(e="ENVMAP_MODE_REFRACTION"),e}function dm(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nc:e="ENVMAP_BLENDING_MULTIPLY";break;case fh:e="ENVMAP_BLENDING_MIX";break;case ph:e="ENVMAP_BLENDING_ADD";break}return e}function fm(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function pm(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=cm(t),c=hm(t),h=um(t),d=dm(t),f=fm(t),m=t.isWebGL2?"":em(t),g=tm(t),_=nm(r),p=s.createProgram(),u,w,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Zi).join(`
`),u.length>0&&(u+=`
`),w=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Zi).join(`
`),w.length>0&&(w+=`
`)):(u=[Jl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zi).join(`
`),w=[m,Jl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kn?"#define TONE_MAPPING":"",t.toneMapping!==Kn?Je.tonemapping_pars_fragment:"",t.toneMapping!==Kn?jp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Qp("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zi).join(`
`)),o=qa(o),o=Yl(o,t),o=Zl(o,t),a=qa(a),a=Yl(a,t),a=Zl(a,t),o=$l(o),a=$l(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,u=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,w=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===ml?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ml?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+w);let A=v+u+o,L=v+w+a,C=Xl(s,s.VERTEX_SHADER,A),R=Xl(s,s.FRAGMENT_SHADER,L);s.attachShader(p,C),s.attachShader(p,R),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function Z(te){if(i.debug.checkShaderErrors){let pe=s.getProgramInfoLog(p).trim(),I=s.getShaderInfoLog(C).trim(),O=s.getShaderInfoLog(R).trim(),W=!0,ne=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,C,R);else{let K=ql(s,C,"vertex"),X=ql(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+pe+`
`+K+`
`+X)}else pe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",pe):(I===""||O==="")&&(ne=!1);ne&&(te.diagnostics={runnable:W,programLog:pe,vertexShader:{log:I,prefix:u},fragmentShader:{log:O,prefix:w}})}s.deleteShader(C),s.deleteShader(R),M=new Qi(s,p),b=im(s,p)}let M;this.getUniforms=function(){return M===void 0&&Z(this),M};let b;this.getAttributes=function(){return b===void 0&&Z(this),b};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(p,Zp)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$p++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=C,this.fragmentShader=R,this}var mm=0,Ya=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Za(e),t.set(e,n)),n}},Za=class{constructor(e){this.id=mm++,this.code=e,this.usedTimes=0}};function gm(i,e,t,n,s,r,o){let a=new br,l=new Ya,c=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return M===0?"uv":`uv${M}`}function p(M,b,B,te,pe){let I=te.fog,O=pe.geometry,W=M.isMeshStandardMaterial?te.environment:null,ne=(M.isMeshStandardMaterial?t:e).get(M.envMap||W),K=ne&&ne.mapping===Ur?ne.image.height:null,X=g[M.type];M.precision!==null&&(m=s.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));let ae=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ue=ae!==void 0?ae.length:0,Ee=0;O.morphAttributes.position!==void 0&&(Ee=1),O.morphAttributes.normal!==void 0&&(Ee=2),O.morphAttributes.color!==void 0&&(Ee=3);let k,ie,ye,Le;if(X){let De=En[X];k=De.vertexShader,ie=De.fragmentShader}else k=M.vertexShader,ie=M.fragmentShader,l.update(M),ye=l.getVertexShaderID(M),Le=l.getFragmentShaderID(M);let Ue=i.getRenderTarget(),Fe=pe.isInstancedMesh===!0,Xe=pe.isBatchedMesh===!0,Be=!!M.map,$e=!!M.matcap,N=!!ne,dt=!!M.aoMap,ze=!!M.lightMap,Ge=!!M.bumpMap,Ie=!!M.normalMap,ot=!!M.displacementMap,fe=!!M.emissiveMap,y=!!M.metalnessMap,x=!!M.roughnessMap,D=M.anisotropy>0,q=M.clearcoat>0,Y=M.iridescence>0,se=M.sheen>0,Re=M.transmission>0,Se=D&&!!M.anisotropyMap,Ce=q&&!!M.clearcoatMap,Ve=q&&!!M.clearcoatNormalMap,Ze=q&&!!M.clearcoatRoughnessMap,re=Y&&!!M.iridescenceMap,G=Y&&!!M.iridescenceThicknessMap,j=se&&!!M.sheenColorMap,le=se&&!!M.sheenRoughnessMap,de=!!M.specularMap,ee=!!M.specularColorMap,me=!!M.specularIntensityMap,_e=Re&&!!M.transmissionMap,be=Re&&!!M.thicknessMap,Te=!!M.gradientMap,z=!!M.alphaMap,E=M.alphaTest>0,J=!!M.alphaHash,H=!!M.extensions,he=!!O.attributes.uv1,ce=!!O.attributes.uv2,He=!!O.attributes.uv3,Ne=Kn;return M.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(Ne=i.toneMapping),{isWebGL2:h,shaderID:X,shaderType:M.type,shaderName:M.name,vertexShader:k,fragmentShader:ie,defines:M.defines,customVertexShaderID:ye,customFragmentShaderID:Le,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:Xe,instancing:Fe,instancingColor:Fe&&pe.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Ue===null?i.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:vn,map:Be,matcap:$e,envMap:N,envMapMode:N&&ne.mapping,envMapCubeUVHeight:K,aoMap:dt,lightMap:ze,bumpMap:Ge,normalMap:Ie,displacementMap:f&&ot,emissiveMap:fe,normalMapObjectSpace:Ie&&M.normalMapType===Lh,normalMapTangentSpace:Ie&&M.normalMapType===Ph,metalnessMap:y,roughnessMap:x,anisotropy:D,anisotropyMap:Se,clearcoat:q,clearcoatMap:Ce,clearcoatNormalMap:Ve,clearcoatRoughnessMap:Ze,iridescence:Y,iridescenceMap:re,iridescenceThicknessMap:G,sheen:se,sheenColorMap:j,sheenRoughnessMap:le,specularMap:de,specularColorMap:ee,specularIntensityMap:me,transmission:Re,transmissionMap:_e,thicknessMap:be,gradientMap:Te,opaque:M.transparent===!1&&M.blending===Ji,alphaMap:z,alphaTest:E,alphaHash:J,combine:M.combine,mapUv:Be&&_(M.map.channel),aoMapUv:dt&&_(M.aoMap.channel),lightMapUv:ze&&_(M.lightMap.channel),bumpMapUv:Ge&&_(M.bumpMap.channel),normalMapUv:Ie&&_(M.normalMap.channel),displacementMapUv:ot&&_(M.displacementMap.channel),emissiveMapUv:fe&&_(M.emissiveMap.channel),metalnessMapUv:y&&_(M.metalnessMap.channel),roughnessMapUv:x&&_(M.roughnessMap.channel),anisotropyMapUv:Se&&_(M.anisotropyMap.channel),clearcoatMapUv:Ce&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ze&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:re&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:G&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:j&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:le&&_(M.sheenRoughnessMap.channel),specularMapUv:de&&_(M.specularMap.channel),specularColorMapUv:ee&&_(M.specularColorMap.channel),specularIntensityMapUv:me&&_(M.specularIntensityMap.channel),transmissionMapUv:_e&&_(M.transmissionMap.channel),thicknessMapUv:be&&_(M.thicknessMap.channel),alphaMapUv:z&&_(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ie||D),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vertexUv1s:he,vertexUv2s:ce,vertexUv3s:He,pointsUvs:pe.isPoints===!0&&!!O.attributes.uv&&(Be||z),fog:!!I,useFog:M.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:pe.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Ee,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ne,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Be&&M.map.isVideoTexture===!0&&ct.getTransfer(M.map.colorSpace)===ft,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===vt,flipSided:M.side===Jt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:H&&M.extensions.derivatives===!0,extensionFragDepth:H&&M.extensions.fragDepth===!0,extensionDrawBuffers:H&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:H&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:H&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function u(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let B in M.defines)b.push(B),b.push(M.defines[B]);return M.isRawShaderMaterial===!1&&(w(b,M),v(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function w(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function A(M){let b=g[M.type],B;if(b){let te=En[b];B=as.clone(te.uniforms)}else B=M.uniforms;return B}function L(M,b){let B;for(let te=0,pe=c.length;te<pe;te++){let I=c[te];if(I.cacheKey===b){B=I,++B.usedTimes;break}}return B===void 0&&(B=new pm(i,b,M,r),c.push(B)),B}function C(M){if(--M.usedTimes===0){let b=c.indexOf(M);c[b]=c[c.length-1],c.pop(),M.destroy()}}function R(M){l.remove(M)}function Z(){l.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:A,acquireProgram:L,releaseProgram:C,releaseShaderCache:R,programs:c,dispose:Z}}function vm(){let i=new WeakMap;function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function t(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function xm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Kl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ql(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,f,m,g,_,p){let u=i[e];return u===void 0?(u={id:d.id,object:d,geometry:f,material:m,groupOrder:g,renderOrder:d.renderOrder,z:_,group:p},i[e]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=m,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=_,u.group=p),e++,u}function a(d,f,m,g,_,p){let u=o(d,f,m,g,_,p);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):t.push(u)}function l(d,f,m,g,_,p){let u=o(d,f,m,g,_,p);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):t.unshift(u)}function c(d,f){t.length>1&&t.sort(d||xm),n.length>1&&n.sort(f||Kl),s.length>1&&s.sort(f||Kl)}function h(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function _m(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Ql,i.set(n,[o])):s>=r.length?(o=new Ql,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function ym(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new tt};break;case"SpotLight":t={position:new U,direction:new U,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Mm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Sm=0;function bm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function wm(i,e){let t=new ym,n=Mm(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new U);let r=new U,o=new It,a=new It;function l(h,d){let f=0,m=0,g=0;for(let te=0;te<9;te++)s.probe[te].set(0,0,0);let _=0,p=0,u=0,w=0,v=0,A=0,L=0,C=0,R=0,Z=0,M=0;h.sort(bm);let b=d===!0?Math.PI:1;for(let te=0,pe=h.length;te<pe;te++){let I=h[te],O=I.color,W=I.intensity,ne=I.distance,K=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)f+=O.r*W*b,m+=O.g*W*b,g+=O.b*W*b;else if(I.isLightProbe){for(let X=0;X<9;X++)s.probe[X].addScaledVector(I.sh.coefficients[X],W);M++}else if(I.isDirectionalLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity*b),I.castShadow){let ae=I.shadow,ue=n.get(I);ue.shadowBias=ae.bias,ue.shadowNormalBias=ae.normalBias,ue.shadowRadius=ae.radius,ue.shadowMapSize=ae.mapSize,s.directionalShadow[_]=ue,s.directionalShadowMap[_]=K,s.directionalShadowMatrix[_]=I.shadow.matrix,A++}s.directional[_]=X,_++}else if(I.isSpotLight){let X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(O).multiplyScalar(W*b),X.distance=ne,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,s.spot[u]=X;let ae=I.shadow;if(I.map&&(s.spotLightMap[R]=I.map,R++,ae.updateMatrices(I),I.castShadow&&Z++),s.spotLightMatrix[u]=ae.matrix,I.castShadow){let ue=n.get(I);ue.shadowBias=ae.bias,ue.shadowNormalBias=ae.normalBias,ue.shadowRadius=ae.radius,ue.shadowMapSize=ae.mapSize,s.spotShadow[u]=ue,s.spotShadowMap[u]=K,C++}u++}else if(I.isRectAreaLight){let X=t.get(I);X.color.copy(O).multiplyScalar(W),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),s.rectArea[w]=X,w++}else if(I.isPointLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity*b),X.distance=I.distance,X.decay=I.decay,I.castShadow){let ae=I.shadow,ue=n.get(I);ue.shadowBias=ae.bias,ue.shadowNormalBias=ae.normalBias,ue.shadowRadius=ae.radius,ue.shadowMapSize=ae.mapSize,ue.shadowCameraNear=ae.camera.near,ue.shadowCameraFar=ae.camera.far,s.pointShadow[p]=ue,s.pointShadowMap[p]=K,s.pointShadowMatrix[p]=I.shadow.matrix,L++}s.point[p]=X,p++}else if(I.isHemisphereLight){let X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(W*b),X.groundColor.copy(I.groundColor).multiplyScalar(W*b),s.hemi[v]=X,v++}}w>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Me.LTC_FLOAT_1,s.rectAreaLTC2=Me.LTC_FLOAT_2):(s.rectAreaLTC1=Me.LTC_HALF_1,s.rectAreaLTC2=Me.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Me.LTC_FLOAT_1,s.rectAreaLTC2=Me.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Me.LTC_HALF_1,s.rectAreaLTC2=Me.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=m,s.ambient[2]=g;let B=s.hash;(B.directionalLength!==_||B.pointLength!==p||B.spotLength!==u||B.rectAreaLength!==w||B.hemiLength!==v||B.numDirectionalShadows!==A||B.numPointShadows!==L||B.numSpotShadows!==C||B.numSpotMaps!==R||B.numLightProbes!==M)&&(s.directional.length=_,s.spot.length=u,s.rectArea.length=w,s.point.length=p,s.hemi.length=v,s.directionalShadow.length=A,s.directionalShadowMap.length=A,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=A,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=C+R-Z,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=Z,s.numLightProbes=M,B.directionalLength=_,B.pointLength=p,B.spotLength=u,B.rectAreaLength=w,B.hemiLength=v,B.numDirectionalShadows=A,B.numPointShadows=L,B.numSpotShadows=C,B.numSpotMaps=R,B.numLightProbes=M,s.version=Sm++)}function c(h,d){let f=0,m=0,g=0,_=0,p=0,u=d.matrixWorldInverse;for(let w=0,v=h.length;w<v;w++){let A=h[w];if(A.isDirectionalLight){let L=s.directional[f];L.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(u),f++}else if(A.isSpotLight){let L=s.spot[g];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(u),L.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(u),g++}else if(A.isRectAreaLight){let L=s.rectArea[_];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(u),a.identity(),o.copy(A.matrixWorld),o.premultiply(u),a.extractRotation(o),L.halfWidth.set(A.width*.5,0,0),L.halfHeight.set(0,A.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),_++}else if(A.isPointLight){let L=s.point[m];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(u),m++}else if(A.isHemisphereLight){let L=s.hemi[p];L.direction.setFromMatrixPosition(A.matrixWorld),L.direction.transformDirection(u),p++}}}return{setup:l,setupView:c,state:s}}function jl(i,e){let t=new wm(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function o(d){n.push(d)}function a(d){s.push(d)}function l(d){t.setup(n,d)}function c(d){t.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Em(i,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),l;return a===void 0?(l=new jl(i,e),t.set(r,[l])):o>=a.length?(l=new jl(i,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var $a=class extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ja=class extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Tm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Am=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Rm(i,e,t){let n=new Rr,s=new qe,r=new qe,o=new rt,a=new $a({depthPacking:Ch}),l=new Ja,c={},h=t.maxTextureSize,d={[jn]:Jt,[Jt]:jn,[vt]:vt},f=new it({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:Tm,fragmentShader:Am}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new St;g.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new at(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tc;let u=this.type;this.render=function(C,R,Z){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),te=i.state;te.setBlending(ln),te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);let pe=u!==Fn&&this.type===Fn,I=u===Fn&&this.type!==Fn;for(let O=0,W=C.length;O<W;O++){let ne=C[O],K=ne.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let X=K.getFrameExtents();if(s.multiply(X),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,K.mapSize.y=r.y)),K.map===null||pe===!0||I===!0){let ue=this.type!==Fn?{minFilter:Ct,magFilter:Ct}:{};K.map!==null&&K.map.dispose(),K.map=new Dt(s.x,s.y,ue),K.map.texture.name=ne.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();let ae=K.getViewportCount();for(let ue=0;ue<ae;ue++){let Ee=K.getViewport(ue);o.set(r.x*Ee.x,r.y*Ee.y,r.x*Ee.z,r.y*Ee.w),te.viewport(o),K.updateMatrices(ne,ue),n=K.getFrustum(),A(R,Z,K.camera,ne,this.type)}K.isPointLightShadow!==!0&&this.type===Fn&&w(K,Z),K.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(M,b,B)};function w(C,R){let Z=e.update(_);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Dt(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(R,null,Z,f,_,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(R,null,Z,m,_,null)}function v(C,R,Z,M){let b=null,B=Z.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(B!==void 0)b=B;else if(b=Z.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let te=b.uuid,pe=R.uuid,I=c[te];I===void 0&&(I={},c[te]=I);let O=I[pe];O===void 0&&(O=b.clone(),I[pe]=O,R.addEventListener("dispose",L)),b=O}if(b.visible=R.visible,b.wireframe=R.wireframe,M===Fn?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:d[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,Z.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let te=i.properties.get(b);te.light=Z}return b}function A(C,R,Z,M,b){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===Fn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,C.matrixWorld);let pe=e.update(C),I=C.material;if(Array.isArray(I)){let O=pe.groups;for(let W=0,ne=O.length;W<ne;W++){let K=O[W],X=I[K.materialIndex];if(X&&X.visible){let ae=v(C,X,M,b);C.onBeforeShadow(i,C,R,Z,pe,ae,K),i.renderBufferDirect(Z,null,pe,ae,C,K),C.onAfterShadow(i,C,R,Z,pe,ae,K)}}}else if(I.visible){let O=v(C,I,M,b);C.onBeforeShadow(i,C,R,Z,pe,O,null),i.renderBufferDirect(Z,null,pe,O,C,null),C.onAfterShadow(i,C,R,Z,pe,O,null)}}let te=C.children;for(let pe=0,I=te.length;pe<I;pe++)A(te[pe],R,Z,M,b)}function L(C){C.target.removeEventListener("dispose",L);for(let Z in c){let M=c[Z],b=C.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}function Cm(i,e,t){let n=t.isWebGL2;function s(){let E=!1,J=new rt,H=null,he=new rt(0,0,0,0);return{setMask:function(ce){H!==ce&&!E&&(i.colorMask(ce,ce,ce,ce),H=ce)},setLocked:function(ce){E=ce},setClear:function(ce,He,Ne,et,De){De===!0&&(ce*=et,He*=et,Ne*=et),J.set(ce,He,Ne,et),he.equals(J)===!1&&(i.clearColor(ce,He,Ne,et),he.copy(J))},reset:function(){E=!1,H=null,he.set(-1,0,0,0)}}}function r(){let E=!1,J=null,H=null,he=null;return{setTest:function(ce){ce?Xe(i.DEPTH_TEST):Be(i.DEPTH_TEST)},setMask:function(ce){J!==ce&&!E&&(i.depthMask(ce),J=ce)},setFunc:function(ce){if(H!==ce){switch(ce){case ah:i.depthFunc(i.NEVER);break;case oh:i.depthFunc(i.ALWAYS);break;case lh:i.depthFunc(i.LESS);break;case ur:i.depthFunc(i.LEQUAL);break;case ch:i.depthFunc(i.EQUAL);break;case hh:i.depthFunc(i.GEQUAL);break;case uh:i.depthFunc(i.GREATER);break;case dh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}H=ce}},setLocked:function(ce){E=ce},setClear:function(ce){he!==ce&&(i.clearDepth(ce),he=ce)},reset:function(){E=!1,J=null,H=null,he=null}}}function o(){let E=!1,J=null,H=null,he=null,ce=null,He=null,Ne=null,et=null,De=null;return{setTest:function(ke){E||(ke?Xe(i.STENCIL_TEST):Be(i.STENCIL_TEST))},setMask:function(ke){J!==ke&&!E&&(i.stencilMask(ke),J=ke)},setFunc:function(ke,gt,Mt){(H!==ke||he!==gt||ce!==Mt)&&(i.stencilFunc(ke,gt,Mt),H=ke,he=gt,ce=Mt)},setOp:function(ke,gt,Mt){(He!==ke||Ne!==gt||et!==Mt)&&(i.stencilOp(ke,gt,Mt),He=ke,Ne=gt,et=Mt)},setLocked:function(ke){E=ke},setClear:function(ke){De!==ke&&(i.clearStencil(ke),De=ke)},reset:function(){E=!1,J=null,H=null,he=null,ce=null,He=null,Ne=null,et=null,De=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,d=new WeakMap,f={},m={},g=new WeakMap,_=[],p=null,u=!1,w=null,v=null,A=null,L=null,C=null,R=null,Z=null,M=new tt(0,0,0),b=0,B=!1,te=null,pe=null,I=null,O=null,W=null,ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,X=0,ae=i.getParameter(i.VERSION);ae.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(ae)[1]),K=X>=1):ae.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),K=X>=2);let ue=null,Ee={},k=i.getParameter(i.SCISSOR_BOX),ie=i.getParameter(i.VIEWPORT),ye=new rt().fromArray(k),Le=new rt().fromArray(ie);function Ue(E,J,H,he){let ce=new Uint8Array(4),He=i.createTexture();i.bindTexture(E,He),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<H;Ne++)n&&(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)?i.texImage3D(J,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(J+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return He}let Fe={};Fe[i.TEXTURE_2D]=Ue(i.TEXTURE_2D,i.TEXTURE_2D,1),Fe[i.TEXTURE_CUBE_MAP]=Ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Fe[i.TEXTURE_2D_ARRAY]=Ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Fe[i.TEXTURE_3D]=Ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Xe(i.DEPTH_TEST),l.setFunc(ur),fe(!1),y(Do),Xe(i.CULL_FACE),Ie(ln);function Xe(E){f[E]!==!0&&(i.enable(E),f[E]=!0)}function Be(E){f[E]!==!1&&(i.disable(E),f[E]=!1)}function $e(E,J){return m[E]!==J?(i.bindFramebuffer(E,J),m[E]=J,n&&(E===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=J),E===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=J)),!0):!1}function N(E,J){let H=_,he=!1;if(E)if(H=g.get(J),H===void 0&&(H=[],g.set(J,H)),E.isWebGLMultipleRenderTargets){let ce=E.texture;if(H.length!==ce.length||H[0]!==i.COLOR_ATTACHMENT0){for(let He=0,Ne=ce.length;He<Ne;He++)H[He]=i.COLOR_ATTACHMENT0+He;H.length=ce.length,he=!0}}else H[0]!==i.COLOR_ATTACHMENT0&&(H[0]=i.COLOR_ATTACHMENT0,he=!0);else H[0]!==i.BACK&&(H[0]=i.BACK,he=!0);he&&(t.isWebGL2?i.drawBuffers(H):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(H))}function dt(E){return p!==E?(i.useProgram(E),p=E,!0):!1}let ze={[mi]:i.FUNC_ADD,[qc]:i.FUNC_SUBTRACT,[Yc]:i.FUNC_REVERSE_SUBTRACT};if(n)ze[No]=i.MIN,ze[Oo]=i.MAX;else{let E=e.get("EXT_blend_minmax");E!==null&&(ze[No]=E.MIN_EXT,ze[Oo]=E.MAX_EXT)}let Ge={[Zc]:i.ZERO,[Rn]:i.ONE,[$c]:i.SRC_COLOR,[Pa]:i.SRC_ALPHA,[th]:i.SRC_ALPHA_SATURATE,[jc]:i.DST_COLOR,[Kc]:i.DST_ALPHA,[Jc]:i.ONE_MINUS_SRC_COLOR,[Tn]:i.ONE_MINUS_SRC_ALPHA,[eh]:i.ONE_MINUS_DST_COLOR,[Qc]:i.ONE_MINUS_DST_ALPHA,[nh]:i.CONSTANT_COLOR,[ih]:i.ONE_MINUS_CONSTANT_COLOR,[sh]:i.CONSTANT_ALPHA,[rh]:i.ONE_MINUS_CONSTANT_ALPHA};function Ie(E,J,H,he,ce,He,Ne,et,De,ke){if(E===ln){u===!0&&(Be(i.BLEND),u=!1);return}if(u===!1&&(Xe(i.BLEND),u=!0),E!==Vn){if(E!==w||ke!==B){if((v!==mi||C!==mi)&&(i.blendEquation(i.FUNC_ADD),v=mi,C=mi),ke)switch(E){case Ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hr:i.blendFunc(i.ONE,i.ONE);break;case Uo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}else switch(E){case Ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Uo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}A=null,L=null,R=null,Z=null,M.set(0,0,0),b=0,w=E,B=ke}return}ce=ce||J,He=He||H,Ne=Ne||he,(J!==v||ce!==C)&&(i.blendEquationSeparate(ze[J],ze[ce]),v=J,C=ce),(H!==A||he!==L||He!==R||Ne!==Z)&&(i.blendFuncSeparate(Ge[H],Ge[he],Ge[He],Ge[Ne]),A=H,L=he,R=He,Z=Ne),(et.equals(M)===!1||De!==b)&&(i.blendColor(et.r,et.g,et.b,De),M.copy(et),b=De),w=E,B=!1}function ot(E,J){E.side===vt?Be(i.CULL_FACE):Xe(i.CULL_FACE);let H=E.side===Jt;J&&(H=!H),fe(H),E.blending===Ji&&E.transparent===!1?Ie(ln):Ie(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),l.setFunc(E.depthFunc),l.setTest(E.depthTest),l.setMask(E.depthWrite),a.setMask(E.colorWrite);let he=E.stencilWrite;c.setTest(he),he&&(c.setMask(E.stencilWriteMask),c.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),c.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),D(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?Xe(i.SAMPLE_ALPHA_TO_COVERAGE):Be(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(E){te!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),te=E)}function y(E){E!==Gc?(Xe(i.CULL_FACE),E!==pe&&(E===Do?i.cullFace(i.BACK):E===Wc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Be(i.CULL_FACE),pe=E}function x(E){E!==I&&(K&&i.lineWidth(E),I=E)}function D(E,J,H){E?(Xe(i.POLYGON_OFFSET_FILL),(O!==J||W!==H)&&(i.polygonOffset(J,H),O=J,W=H)):Be(i.POLYGON_OFFSET_FILL)}function q(E){E?Xe(i.SCISSOR_TEST):Be(i.SCISSOR_TEST)}function Y(E){E===void 0&&(E=i.TEXTURE0+ne-1),ue!==E&&(i.activeTexture(E),ue=E)}function se(E,J,H){H===void 0&&(ue===null?H=i.TEXTURE0+ne-1:H=ue);let he=Ee[H];he===void 0&&(he={type:void 0,texture:void 0},Ee[H]=he),(he.type!==E||he.texture!==J)&&(ue!==H&&(i.activeTexture(H),ue=H),i.bindTexture(E,J||Fe[E]),he.type=E,he.texture=J)}function Re(){let E=Ee[ue];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function Se(){try{i.compressedTexImage2D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Ce(){try{i.compressedTexImage3D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Ve(){try{i.texSubImage2D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Ze(){try{i.texSubImage3D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function re(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function G(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function j(){try{i.texStorage2D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function le(){try{i.texStorage3D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function de(){try{i.texImage2D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function ee(){try{i.texImage3D.apply(i,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function me(E){ye.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),ye.copy(E))}function _e(E){Le.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),Le.copy(E))}function be(E,J){let H=d.get(J);H===void 0&&(H=new WeakMap,d.set(J,H));let he=H.get(E);he===void 0&&(he=i.getUniformBlockIndex(J,E.name),H.set(E,he))}function Te(E,J){let he=d.get(J).get(E);h.get(J)!==he&&(i.uniformBlockBinding(J,he,E.__bindingPointIndex),h.set(J,he))}function z(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},ue=null,Ee={},m={},g=new WeakMap,_=[],p=null,u=!1,w=null,v=null,A=null,L=null,C=null,R=null,Z=null,M=new tt(0,0,0),b=0,B=!1,te=null,pe=null,I=null,O=null,W=null,ye.set(0,0,i.canvas.width,i.canvas.height),Le.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Xe,disable:Be,bindFramebuffer:$e,drawBuffers:N,useProgram:dt,setBlending:Ie,setMaterial:ot,setFlipSided:fe,setCullFace:y,setLineWidth:x,setPolygonOffset:D,setScissorTest:q,activeTexture:Y,bindTexture:se,unbindTexture:Re,compressedTexImage2D:Se,compressedTexImage3D:Ce,texImage2D:de,texImage3D:ee,updateUBOMapping:be,uniformBlockBinding:Te,texStorage2D:j,texStorage3D:le,texSubImage2D:Ve,texSubImage3D:Ze,compressedTexSubImage2D:re,compressedTexSubImage3D:G,scissor:me,viewport:_e,reset:z}}function Pm(i,e,t,n,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,x){return m?new OffscreenCanvas(y,x):xr("canvas")}function _(y,x,D,q){let Y=1;if((y.width>q||y.height>q)&&(Y=q/Math.max(y.width,y.height)),Y<1||x===!0)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap){let se=x?Oa:Math.floor,Re=se(Y*y.width),Se=se(Y*y.height);d===void 0&&(d=g(Re,Se));let Ce=D?g(Re,Se):d;return Ce.width=Re,Ce.height=Se,Ce.getContext("2d").drawImage(y,0,0,Re,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+y.width+"x"+y.height+") to ("+Re+"x"+Se+")."),Ce}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+y.width+"x"+y.height+")."),y;return y}function p(y){return gl(y.width)&&gl(y.height)}function u(y){return a?!1:y.wrapS!==mn||y.wrapT!==mn||y.minFilter!==Ct&&y.minFilter!==$t}function w(y,x){return y.generateMipmaps&&x&&y.minFilter!==Ct&&y.minFilter!==$t}function v(y){i.generateMipmap(y)}function A(y,x,D,q,Y=!1){if(a===!1)return x;if(y!==null){if(i[y]!==void 0)return i[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let se=x;if(x===i.RED&&(D===i.FLOAT&&(se=i.R32F),D===i.HALF_FLOAT&&(se=i.R16F),D===i.UNSIGNED_BYTE&&(se=i.R8)),x===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(se=i.R8UI),D===i.UNSIGNED_SHORT&&(se=i.R16UI),D===i.UNSIGNED_INT&&(se=i.R32UI),D===i.BYTE&&(se=i.R8I),D===i.SHORT&&(se=i.R16I),D===i.INT&&(se=i.R32I)),x===i.RG&&(D===i.FLOAT&&(se=i.RG32F),D===i.HALF_FLOAT&&(se=i.RG16F),D===i.UNSIGNED_BYTE&&(se=i.RG8)),x===i.RGBA){let Re=Y?pr:ct.getTransfer(q);D===i.FLOAT&&(se=i.RGBA32F),D===i.HALF_FLOAT&&(se=i.RGBA16F),D===i.UNSIGNED_BYTE&&(se=Re===ft?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function L(y,x,D){return w(y,D)===!0||y.isFramebufferTexture&&y.minFilter!==Ct&&y.minFilter!==$t?Math.log2(Math.max(x.width,x.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?x.mipmaps.length:1}function C(y){return y===Ct||y===Bo||y===Jr?i.NEAREST:i.LINEAR}function R(y){let x=y.target;x.removeEventListener("dispose",R),M(x),x.isVideoTexture&&h.delete(x)}function Z(y){let x=y.target;x.removeEventListener("dispose",Z),B(x)}function M(y){let x=n.get(y);if(x.__webglInit===void 0)return;let D=y.source,q=f.get(D);if(q){let Y=q[x.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&b(y),Object.keys(q).length===0&&f.delete(D)}n.remove(y)}function b(y){let x=n.get(y);i.deleteTexture(x.__webglTexture);let D=y.source,q=f.get(D);delete q[x.__cacheKey],o.memory.textures--}function B(y){let x=y.texture,D=n.get(y),q=n.get(x);if(q.__webglTexture!==void 0&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),y.depthTexture&&y.depthTexture.dispose(),y.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(D.__webglFramebuffer[Y]))for(let se=0;se<D.__webglFramebuffer[Y].length;se++)i.deleteFramebuffer(D.__webglFramebuffer[Y][se]);else i.deleteFramebuffer(D.__webglFramebuffer[Y]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[Y])}else{if(Array.isArray(D.__webglFramebuffer))for(let Y=0;Y<D.__webglFramebuffer.length;Y++)i.deleteFramebuffer(D.__webglFramebuffer[Y]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let Y=0;Y<D.__webglColorRenderbuffer.length;Y++)D.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[Y]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}if(y.isWebGLMultipleRenderTargets)for(let Y=0,se=x.length;Y<se;Y++){let Re=n.get(x[Y]);Re.__webglTexture&&(i.deleteTexture(Re.__webglTexture),o.memory.textures--),n.remove(x[Y])}n.remove(x),n.remove(y)}let te=0;function pe(){te=0}function I(){let y=te;return y>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),te+=1,y}function O(y){let x=[];return x.push(y.wrapS),x.push(y.wrapT),x.push(y.wrapR||0),x.push(y.magFilter),x.push(y.minFilter),x.push(y.anisotropy),x.push(y.internalFormat),x.push(y.format),x.push(y.type),x.push(y.generateMipmaps),x.push(y.premultiplyAlpha),x.push(y.flipY),x.push(y.unpackAlignment),x.push(y.colorSpace),x.join()}function W(y,x){let D=n.get(y);if(y.isVideoTexture&&ot(y),y.isRenderTargetTexture===!1&&y.version>0&&D.__version!==y.version){let q=y.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ye(D,y,x);return}}t.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+x)}function ne(y,x){let D=n.get(y);if(y.version>0&&D.__version!==y.version){ye(D,y,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+x)}function K(y,x){let D=n.get(y);if(y.version>0&&D.__version!==y.version){ye(D,y,x);return}t.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+x)}function X(y,x){let D=n.get(y);if(y.version>0&&D.__version!==y.version){Le(D,y,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+x)}let ae={[Da]:i.REPEAT,[mn]:i.CLAMP_TO_EDGE,[Ua]:i.MIRRORED_REPEAT},ue={[Ct]:i.NEAREST,[Bo]:i.NEAREST_MIPMAP_NEAREST,[Jr]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[Mh]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},Ee={[Ih]:i.NEVER,[Bh]:i.ALWAYS,[Dh]:i.LESS,[dc]:i.LEQUAL,[Uh]:i.EQUAL,[Oh]:i.GEQUAL,[Fh]:i.GREATER,[Nh]:i.NOTEQUAL};function k(y,x,D){if(D?(i.texParameteri(y,i.TEXTURE_WRAP_S,ae[x.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,ae[x.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,ae[x.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,ue[x.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,ue[x.minFilter])):(i.texParameteri(y,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(y,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(x.wrapS!==mn||x.wrapT!==mn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(y,i.TEXTURE_MAG_FILTER,C(x.magFilter)),i.texParameteri(y,i.TEXTURE_MIN_FILTER,C(x.minFilter)),x.minFilter!==Ct&&x.minFilter!==$t&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),x.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,Ee[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let q=e.get("EXT_texture_filter_anisotropic");if(x.magFilter===Ct||x.minFilter!==Jr&&x.minFilter!==ei||x.type===Jn&&e.has("OES_texture_float_linear")===!1||a===!1&&x.type===Kt&&e.has("OES_texture_half_float_linear")===!1)return;(x.anisotropy>1||n.get(x).__currentAnisotropy)&&(i.texParameterf(y,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy)}}function ie(y,x){let D=!1;y.__webglInit===void 0&&(y.__webglInit=!0,x.addEventListener("dispose",R));let q=x.source,Y=f.get(q);Y===void 0&&(Y={},f.set(q,Y));let se=O(x);if(se!==y.__cacheKey){Y[se]===void 0&&(Y[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,D=!0),Y[se].usedTimes++;let Re=Y[y.__cacheKey];Re!==void 0&&(Y[y.__cacheKey].usedTimes--,Re.usedTimes===0&&b(x)),y.__cacheKey=se,y.__webglTexture=Y[se].texture}return D}function ye(y,x,D){let q=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(q=i.TEXTURE_3D);let Y=ie(y,x),se=x.source;t.bindTexture(q,y.__webglTexture,i.TEXTURE0+D);let Re=n.get(se);if(se.version!==Re.__version||Y===!0){t.activeTexture(i.TEXTURE0+D);let Se=ct.getPrimaries(ct.workingColorSpace),Ce=x.colorSpace===Wt?null:ct.getPrimaries(x.colorSpace),Ve=x.colorSpace===Wt||Se===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let Ze=u(x)&&p(x.image)===!1,re=_(x.image,Ze,!1,s.maxTextureSize);re=fe(x,re);let G=p(re)||a,j=r.convert(x.format,x.colorSpace),le=r.convert(x.type),de=A(x.internalFormat,j,le,x.colorSpace,x.isVideoTexture);k(q,x,G);let ee,me=x.mipmaps,_e=a&&x.isVideoTexture!==!0&&de!==hc,be=Re.__version===void 0||Y===!0,Te=L(x,re,G);if(x.isDepthTexture)de=i.DEPTH_COMPONENT,a?x.type===Jn?de=i.DEPTH_COMPONENT32F:x.type===$n?de=i.DEPTH_COMPONENT24:x.type===vi?de=i.DEPTH24_STENCIL8:de=i.DEPTH_COMPONENT16:x.type===Jn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),x.format===xi&&de===i.DEPTH_COMPONENT&&x.type!==uo&&x.type!==$n&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),x.type=$n,le=r.convert(x.type)),x.format===ts&&de===i.DEPTH_COMPONENT&&(de=i.DEPTH_STENCIL,x.type!==vi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),x.type=vi,le=r.convert(x.type))),be&&(_e?t.texStorage2D(i.TEXTURE_2D,1,de,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,de,re.width,re.height,0,j,le,null));else if(x.isDataTexture)if(me.length>0&&G){_e&&be&&t.texStorage2D(i.TEXTURE_2D,Te,de,me[0].width,me[0].height);for(let z=0,E=me.length;z<E;z++)ee=me[z],_e?t.texSubImage2D(i.TEXTURE_2D,z,0,0,ee.width,ee.height,j,le,ee.data):t.texImage2D(i.TEXTURE_2D,z,de,ee.width,ee.height,0,j,le,ee.data);x.generateMipmaps=!1}else _e?(be&&t.texStorage2D(i.TEXTURE_2D,Te,de,re.width,re.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,re.width,re.height,j,le,re.data)):t.texImage2D(i.TEXTURE_2D,0,de,re.width,re.height,0,j,le,re.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){_e&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,de,me[0].width,me[0].height,re.depth);for(let z=0,E=me.length;z<E;z++)ee=me[z],x.format!==gn?j!==null?_e?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,ee.width,ee.height,re.depth,j,ee.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,z,de,ee.width,ee.height,re.depth,0,ee.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?t.texSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,ee.width,ee.height,re.depth,j,le,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,z,de,ee.width,ee.height,re.depth,0,j,le,ee.data)}else{_e&&be&&t.texStorage2D(i.TEXTURE_2D,Te,de,me[0].width,me[0].height);for(let z=0,E=me.length;z<E;z++)ee=me[z],x.format!==gn?j!==null?_e?t.compressedTexSubImage2D(i.TEXTURE_2D,z,0,0,ee.width,ee.height,j,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,z,de,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?t.texSubImage2D(i.TEXTURE_2D,z,0,0,ee.width,ee.height,j,le,ee.data):t.texImage2D(i.TEXTURE_2D,z,de,ee.width,ee.height,0,j,le,ee.data)}else if(x.isDataArrayTexture)_e?(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,de,re.width,re.height,re.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,j,le,re.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,de,re.width,re.height,re.depth,0,j,le,re.data);else if(x.isData3DTexture)_e?(be&&t.texStorage3D(i.TEXTURE_3D,Te,de,re.width,re.height,re.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,j,le,re.data)):t.texImage3D(i.TEXTURE_3D,0,de,re.width,re.height,re.depth,0,j,le,re.data);else if(x.isFramebufferTexture){if(be)if(_e)t.texStorage2D(i.TEXTURE_2D,Te,de,re.width,re.height);else{let z=re.width,E=re.height;for(let J=0;J<Te;J++)t.texImage2D(i.TEXTURE_2D,J,de,z,E,0,j,le,null),z>>=1,E>>=1}}else if(me.length>0&&G){_e&&be&&t.texStorage2D(i.TEXTURE_2D,Te,de,me[0].width,me[0].height);for(let z=0,E=me.length;z<E;z++)ee=me[z],_e?t.texSubImage2D(i.TEXTURE_2D,z,0,0,j,le,ee):t.texImage2D(i.TEXTURE_2D,z,de,j,le,ee);x.generateMipmaps=!1}else _e?(be&&t.texStorage2D(i.TEXTURE_2D,Te,de,re.width,re.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,j,le,re)):t.texImage2D(i.TEXTURE_2D,0,de,j,le,re);w(x,G)&&v(q),Re.__version=se.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function Le(y,x,D){if(x.image.length!==6)return;let q=ie(y,x),Y=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+D);let se=n.get(Y);if(Y.version!==se.__version||q===!0){t.activeTexture(i.TEXTURE0+D);let Re=ct.getPrimaries(ct.workingColorSpace),Se=x.colorSpace===Wt?null:ct.getPrimaries(x.colorSpace),Ce=x.colorSpace===Wt||Re===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Ve=x.isCompressedTexture||x.image[0].isCompressedTexture,Ze=x.image[0]&&x.image[0].isDataTexture,re=[];for(let z=0;z<6;z++)!Ve&&!Ze?re[z]=_(x.image[z],!1,!0,s.maxCubemapSize):re[z]=Ze?x.image[z].image:x.image[z],re[z]=fe(x,re[z]);let G=re[0],j=p(G)||a,le=r.convert(x.format,x.colorSpace),de=r.convert(x.type),ee=A(x.internalFormat,le,de,x.colorSpace),me=a&&x.isVideoTexture!==!0,_e=se.__version===void 0||q===!0,be=L(x,G,j);k(i.TEXTURE_CUBE_MAP,x,j);let Te;if(Ve){me&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,ee,G.width,G.height);for(let z=0;z<6;z++){Te=re[z].mipmaps;for(let E=0;E<Te.length;E++){let J=Te[E];x.format!==gn?le!==null?me?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,E,0,0,J.width,J.height,le,J.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,E,ee,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,E,0,0,J.width,J.height,le,de,J.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,E,ee,J.width,J.height,0,le,de,J.data)}}}else{Te=x.mipmaps,me&&_e&&(Te.length>0&&be++,t.texStorage2D(i.TEXTURE_CUBE_MAP,be,ee,re[0].width,re[0].height));for(let z=0;z<6;z++)if(Ze){me?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,re[z].width,re[z].height,le,de,re[z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,ee,re[z].width,re[z].height,0,le,de,re[z].data);for(let E=0;E<Te.length;E++){let H=Te[E].image[z].image;me?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,E+1,0,0,H.width,H.height,le,de,H.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,E+1,ee,H.width,H.height,0,le,de,H.data)}}else{me?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,le,de,re[z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,ee,le,de,re[z]);for(let E=0;E<Te.length;E++){let J=Te[E];me?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,E+1,0,0,le,de,J.image[z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,E+1,ee,le,de,J.image[z])}}}w(x,j)&&v(i.TEXTURE_CUBE_MAP),se.__version=Y.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function Ue(y,x,D,q,Y,se){let Re=r.convert(D.format,D.colorSpace),Se=r.convert(D.type),Ce=A(D.internalFormat,Re,Se,D.colorSpace);if(!n.get(x).__hasExternalTextures){let Ze=Math.max(1,x.width>>se),re=Math.max(1,x.height>>se);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?t.texImage3D(Y,se,Ce,Ze,re,x.depth,0,Re,Se,null):t.texImage2D(Y,se,Ce,Ze,re,0,Re,Se,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),Ie(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,Y,n.get(D).__webglTexture,0,Ge(x)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,Y,n.get(D).__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(y,x,D){if(i.bindRenderbuffer(i.RENDERBUFFER,y),x.depthBuffer&&!x.stencilBuffer){let q=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(D||Ie(x)){let Y=x.depthTexture;Y&&Y.isDepthTexture&&(Y.type===Jn?q=i.DEPTH_COMPONENT32F:Y.type===$n&&(q=i.DEPTH_COMPONENT24));let se=Ge(x);Ie(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,q,x.width,x.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,se,q,x.width,x.height)}else i.renderbufferStorage(i.RENDERBUFFER,q,x.width,x.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,y)}else if(x.depthBuffer&&x.stencilBuffer){let q=Ge(x);D&&Ie(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,q,i.DEPTH24_STENCIL8,x.width,x.height):Ie(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q,i.DEPTH24_STENCIL8,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,y)}else{let q=x.isWebGLMultipleRenderTargets===!0?x.texture:[x.texture];for(let Y=0;Y<q.length;Y++){let se=q[Y],Re=r.convert(se.format,se.colorSpace),Se=r.convert(se.type),Ce=A(se.internalFormat,Re,Se,se.colorSpace),Ve=Ge(x);D&&Ie(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,Ce,x.width,x.height):Ie(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve,Ce,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xe(y,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),W(x.depthTexture,0);let q=n.get(x.depthTexture).__webglTexture,Y=Ge(x);if(x.depthTexture.format===xi)Ie(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,q,0);else if(x.depthTexture.format===ts)Ie(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,q,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function Be(y){let x=n.get(y),D=y.isWebGLCubeRenderTarget===!0;if(y.depthTexture&&!x.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");Xe(x.__webglFramebuffer,y)}else if(D){x.__webglDepthbuffer=[];for(let q=0;q<6;q++)t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[q]),x.__webglDepthbuffer[q]=i.createRenderbuffer(),Fe(x.__webglDepthbuffer[q],y,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer=i.createRenderbuffer(),Fe(x.__webglDepthbuffer,y,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(y,x,D){let q=n.get(y);x!==void 0&&Ue(q.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&Be(y)}function N(y){let x=y.texture,D=n.get(y),q=n.get(x);y.addEventListener("dispose",Z),y.isWebGLMultipleRenderTargets!==!0&&(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=x.version,o.memory.textures++);let Y=y.isWebGLCubeRenderTarget===!0,se=y.isWebGLMultipleRenderTargets===!0,Re=p(y)||a;if(Y){D.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(a&&x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer[Se]=[];for(let Ce=0;Ce<x.mipmaps.length;Ce++)D.__webglFramebuffer[Se][Ce]=i.createFramebuffer()}else D.__webglFramebuffer[Se]=i.createFramebuffer()}else{if(a&&x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer=[];for(let Se=0;Se<x.mipmaps.length;Se++)D.__webglFramebuffer[Se]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(se)if(s.drawBuffers){let Se=y.texture;for(let Ce=0,Ve=Se.length;Ce<Ve;Ce++){let Ze=n.get(Se[Ce]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&y.samples>0&&Ie(y)===!1){let Se=se?x:[x];D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let Ce=0;Ce<Se.length;Ce++){let Ve=Se[Ce];D.__webglColorRenderbuffer[Ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[Ce]);let Ze=r.convert(Ve.format,Ve.colorSpace),re=r.convert(Ve.type),G=A(Ve.internalFormat,Ze,re,Ve.colorSpace,y.isXRRenderTarget===!0),j=Ge(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,G,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,D.__webglColorRenderbuffer[Ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),Fe(D.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),k(i.TEXTURE_CUBE_MAP,x,Re);for(let Se=0;Se<6;Se++)if(a&&x.mipmaps&&x.mipmaps.length>0)for(let Ce=0;Ce<x.mipmaps.length;Ce++)Ue(D.__webglFramebuffer[Se][Ce],y,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ce);else Ue(D.__webglFramebuffer[Se],y,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);w(x,Re)&&v(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){let Se=y.texture;for(let Ce=0,Ve=Se.length;Ce<Ve;Ce++){let Ze=Se[Ce],re=n.get(Ze);t.bindTexture(i.TEXTURE_2D,re.__webglTexture),k(i.TEXTURE_2D,Ze,Re),Ue(D.__webglFramebuffer,y,Ze,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,0),w(Ze,Re)&&v(i.TEXTURE_2D)}t.unbindTexture()}else{let Se=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(a?Se=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Se,q.__webglTexture),k(Se,x,Re),a&&x.mipmaps&&x.mipmaps.length>0)for(let Ce=0;Ce<x.mipmaps.length;Ce++)Ue(D.__webglFramebuffer[Ce],y,x,i.COLOR_ATTACHMENT0,Se,Ce);else Ue(D.__webglFramebuffer,y,x,i.COLOR_ATTACHMENT0,Se,0);w(x,Re)&&v(Se),t.unbindTexture()}y.depthBuffer&&Be(y)}function dt(y){let x=p(y)||a,D=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let q=0,Y=D.length;q<Y;q++){let se=D[q];if(w(se,x)){let Re=y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Se=n.get(se).__webglTexture;t.bindTexture(Re,Se),v(Re),t.unbindTexture()}}}function ze(y){if(a&&y.samples>0&&Ie(y)===!1){let x=y.isWebGLMultipleRenderTargets?y.texture:[y.texture],D=y.width,q=y.height,Y=i.COLOR_BUFFER_BIT,se=[],Re=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(y),Ce=y.isWebGLMultipleRenderTargets===!0;if(Ce)for(let Ve=0;Ve<x.length;Ve++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Ve=0;Ve<x.length;Ve++){se.push(i.COLOR_ATTACHMENT0+Ve),y.depthBuffer&&se.push(Re);let Ze=Se.__ignoreDepthValues!==void 0?Se.__ignoreDepthValues:!1;if(Ze===!1&&(y.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),Ce&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Ve]),Ze===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Re]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Re])),Ce){let re=n.get(x[Ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,D,q,0,0,D,q,Y,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ce)for(let Ve=0;Ve<x.length;Ve++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Ve]);let Ze=n.get(x[Ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}}function Ge(y){return Math.min(s.maxSamples,y.samples)}function Ie(y){let x=n.get(y);return a&&y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ot(y){let x=o.render.frame;h.get(y)!==x&&(h.set(y,x),y.update())}function fe(y,x){let D=y.colorSpace,q=y.format,Y=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||y.format===Fa||D!==vn&&D!==Wt&&(ct.getTransfer(D)===ft?a===!1?e.has("EXT_sRGB")===!0&&q===gn?(y.format=Fa,y.minFilter=$t,y.generateMipmaps=!1):x=_r.sRGBToLinear(x):(q!==gn||Y!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),x}this.allocateTextureUnit=I,this.resetTextureUnits=pe,this.setTexture2D=W,this.setTexture2DArray=ne,this.setTexture3D=K,this.setTextureCube=X,this.rebindTextures=$e,this.setupRenderTarget=N,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=Ie}function Lm(i,e,t){let n=t.isWebGL2;function s(r,o=Wt){let a,l=ct.getTransfer(o);if(r===Qn)return i.UNSIGNED_BYTE;if(r===rc)return i.UNSIGNED_SHORT_4_4_4_4;if(r===ac)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Sh)return i.BYTE;if(r===bh)return i.SHORT;if(r===uo)return i.UNSIGNED_SHORT;if(r===sc)return i.INT;if(r===$n)return i.UNSIGNED_INT;if(r===Jn)return i.FLOAT;if(r===Kt)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===wh)return i.ALPHA;if(r===gn)return i.RGBA;if(r===Eh)return i.LUMINANCE;if(r===Th)return i.LUMINANCE_ALPHA;if(r===xi)return i.DEPTH_COMPONENT;if(r===ts)return i.DEPTH_STENCIL;if(r===Fa)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===fo)return i.RED;if(r===oc)return i.RED_INTEGER;if(r===po)return i.RG;if(r===lc)return i.RG_INTEGER;if(r===cc)return i.RGBA_INTEGER;if(r===Kr||r===Qr||r===jr||r===ea)if(l===ft)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Kr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Qr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===jr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ea)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Kr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Qr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===jr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ea)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===zo||r===Vo||r===Ho||r===ko)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===zo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Vo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ho)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ko)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===hc)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Go||r===Wo)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Go)return l===ft?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Wo)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Xo||r===qo||r===Yo||r===Zo||r===$o||r===Jo||r===Ko||r===Qo||r===jo||r===el||r===tl||r===nl||r===il||r===sl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Xo)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===qo)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Yo)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Zo)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===$o)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Jo)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ko)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Qo)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===jo)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===el)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===tl)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===nl)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===il)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===sl)return l===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ta||r===rl||r===al)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===ta)return l===ft?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===rl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===al)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ah||r===ol||r===ll||r===cl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===ta)return a.COMPRESSED_RED_RGTC1_EXT;if(r===ol)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ll)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===cl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===vi?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Ka=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},$i=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Im={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),u=this._getHandJoint(c,_);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Im)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $i;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qa=class extends ti{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,m=null,g=null,_=t.getContextAttributes(),p=null,u=null,w=[],v=[],A=new qe,L=null,C=new Gt;C.layers.enable(1),C.viewport=new rt;let R=new Gt;R.layers.enable(2),R.viewport=new rt;let Z=[C,R],M=new Ka;M.layers.enable(1),M.layers.enable(2);let b=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let ie=w[k];return ie===void 0&&(ie=new bs,w[k]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(k){let ie=w[k];return ie===void 0&&(ie=new bs,w[k]=ie),ie.getGripSpace()},this.getHand=function(k){let ie=w[k];return ie===void 0&&(ie=new bs,w[k]=ie),ie.getHandSpace()};function te(k){let ie=v.indexOf(k.inputSource);if(ie===-1)return;let ye=w[ie];ye!==void 0&&(ye.update(k.inputSource,k.frame,c||o),ye.dispatchEvent({type:k.type,data:k.inputSource}))}function pe(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",pe),s.removeEventListener("inputsourceschange",I);for(let k=0;k<w.length;k++){let ie=v[k];ie!==null&&(v[k]=null,w[k].disconnect(ie))}b=null,B=null,e.setRenderTarget(p),m=null,f=null,d=null,s=null,u=null,Ee.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",pe),s.addEventListener("inputsourceschange",I),_.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ie={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),u=new Dt(m.framebufferWidth,m.framebufferHeight,{format:gn,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let ie=null,ye=null,Le=null;_.depth&&(Le=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=_.stencil?ts:xi,ye=_.stencil?vi:$n);let Ue={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(Ue),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),u=new Dt(f.textureWidth,f.textureHeight,{format:gn,type:Qn,depthTexture:new Pr(f.textureWidth,f.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});let Fe=e.properties.get(u);Fe.__ignoreDepthValues=f.ignoreDepthValues}u.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ee.setContext(s),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function I(k){for(let ie=0;ie<k.removed.length;ie++){let ye=k.removed[ie],Le=v.indexOf(ye);Le>=0&&(v[Le]=null,w[Le].disconnect(ye))}for(let ie=0;ie<k.added.length;ie++){let ye=k.added[ie],Le=v.indexOf(ye);if(Le===-1){for(let Fe=0;Fe<w.length;Fe++)if(Fe>=v.length){v.push(ye),Le=Fe;break}else if(v[Fe]===null){v[Fe]=ye,Le=Fe;break}if(Le===-1)break}let Ue=w[Le];Ue&&Ue.connect(ye)}}let O=new U,W=new U;function ne(k,ie,ye){O.setFromMatrixPosition(ie.matrixWorld),W.setFromMatrixPosition(ye.matrixWorld);let Le=O.distanceTo(W),Ue=ie.projectionMatrix.elements,Fe=ye.projectionMatrix.elements,Xe=Ue[14]/(Ue[10]-1),Be=Ue[14]/(Ue[10]+1),$e=(Ue[9]+1)/Ue[5],N=(Ue[9]-1)/Ue[5],dt=(Ue[8]-1)/Ue[0],ze=(Fe[8]+1)/Fe[0],Ge=Xe*dt,Ie=Xe*ze,ot=Le/(-dt+ze),fe=ot*-dt;ie.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(fe),k.translateZ(ot),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert();let y=Xe+ot,x=Be+ot,D=Ge-fe,q=Ie+(Le-fe),Y=$e*Be/x*y,se=N*Be/x*y;k.projectionMatrix.makePerspective(D,q,Y,se,y,x),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}function K(k,ie){ie===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(ie.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;M.near=R.near=C.near=k.near,M.far=R.far=C.far=k.far,(b!==M.near||B!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),b=M.near,B=M.far);let ie=k.parent,ye=M.cameras;K(M,ie);for(let Le=0;Le<ye.length;Le++)K(ye[Le],ie);ye.length===2?ne(M,C,R):M.projectionMatrix.copy(C.projectionMatrix),X(k,M,ie)};function X(k,ie,ye){ye===null?k.matrix.copy(ie.matrixWorld):(k.matrix.copy(ye.matrixWorld),k.matrix.invert(),k.matrix.multiply(ie.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(ie.projectionMatrix),k.projectionMatrixInverse.copy(ie.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Na*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(k){l=k,f!==null&&(f.fixedFoveation=k),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=k)};let ae=null;function ue(k,ie){if(h=ie.getViewerPose(c||o),g=ie,h!==null){let ye=h.views;m!==null&&(e.setRenderTargetFramebuffer(u,m.framebuffer),e.setRenderTarget(u));let Le=!1;ye.length!==M.cameras.length&&(M.cameras.length=0,Le=!0);for(let Ue=0;Ue<ye.length;Ue++){let Fe=ye[Ue],Xe=null;if(m!==null)Xe=m.getViewport(Fe);else{let $e=d.getViewSubImage(f,Fe);Xe=$e.viewport,Ue===0&&(e.setRenderTargetTextures(u,$e.colorTexture,f.ignoreDepthValues?void 0:$e.depthStencilTexture),e.setRenderTarget(u))}let Be=Z[Ue];Be===void 0&&(Be=new Gt,Be.layers.enable(Ue),Be.viewport=new rt,Z[Ue]=Be),Be.matrix.fromArray(Fe.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Fe.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Ue===0&&(M.matrix.copy(Be.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Le===!0&&M.cameras.push(Be)}}for(let ye=0;ye<w.length;ye++){let Le=v[ye],Ue=w[ye];Le!==null&&Ue!==void 0&&Ue.update(Le,ie,c||o)}ae&&ae(k,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}let Ee=new gc;Ee.setAnimationLoop(ue),this.setAnimationLoop=function(k){ae=k},this.dispose=function(){}}};function Dm(i,e){function t(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,mc(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,w,v,A){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),d(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u)):u.isMeshStandardMaterial?(r(p,u),f(p,u),u.isMeshPhysicalMaterial&&m(p,u,A)):u.isMeshMatcapMaterial?(r(p,u),g(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),_(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(o(p,u),u.isLineDashedMaterial&&a(p,u)):u.isPointsMaterial?l(p,u,w,v):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,t(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===Jt&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,t(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===Jt&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,t(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,t(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let w=e.get(u).envMap;if(w&&(p.envMap.value=w,p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap){p.lightMap.value=u.lightMap;let v=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=u.lightMapIntensity*v,t(u.lightMap,p.lightMapTransform)}u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,p.aoMapTransform))}function o(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform))}function a(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,w,v){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*w,p.scale.value=v*.5,u.map&&(p.map.value=u.map,t(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function d(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function f(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,p.roughnessMapTransform)),e.get(u).envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,w){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Jt&&p.clearcoatNormalScale.value.negate())),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,u){u.matcap&&(p.matcap.value=u.matcap)}function _(p,u){let w=e.get(u).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Um(i,e,t,n){let s={},r={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(w,v){let A=v.program;n.uniformBlockBinding(w,A)}function c(w,v){let A=s[w.id];A===void 0&&(g(w),A=h(w),s[w.id]=A,w.addEventListener("dispose",p));let L=v.program;n.updateUBOMapping(w,L);let C=e.render.frame;r[w.id]!==C&&(f(w),r[w.id]=C)}function h(w){let v=d();w.__bindingPointIndex=v;let A=i.createBuffer(),L=w.__size,C=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,L,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,A),A}function d(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let v=s[w.id],A=w.uniforms,L=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let C=0,R=A.length;C<R;C++){let Z=Array.isArray(A[C])?A[C]:[A[C]];for(let M=0,b=Z.length;M<b;M++){let B=Z[M];if(m(B,C,M,L)===!0){let te=B.__offset,pe=Array.isArray(B.value)?B.value:[B.value],I=0;for(let O=0;O<pe.length;O++){let W=pe[O],ne=_(W);typeof W=="number"||typeof W=="boolean"?(B.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,te+I,B.__data)):W.isMatrix3?(B.__data[0]=W.elements[0],B.__data[1]=W.elements[1],B.__data[2]=W.elements[2],B.__data[3]=0,B.__data[4]=W.elements[3],B.__data[5]=W.elements[4],B.__data[6]=W.elements[5],B.__data[7]=0,B.__data[8]=W.elements[6],B.__data[9]=W.elements[7],B.__data[10]=W.elements[8],B.__data[11]=0):(W.toArray(B.__data,I),I+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,te,B.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(w,v,A,L){let C=w.value,R=v+"_"+A;if(L[R]===void 0)return typeof C=="number"||typeof C=="boolean"?L[R]=C:L[R]=C.clone(),!0;{let Z=L[R];if(typeof C=="number"||typeof C=="boolean"){if(Z!==C)return L[R]=C,!0}else if(Z.equals(C)===!1)return Z.copy(C),!0}return!1}function g(w){let v=w.uniforms,A=0,L=16;for(let R=0,Z=v.length;R<Z;R++){let M=Array.isArray(v[R])?v[R]:[v[R]];for(let b=0,B=M.length;b<B;b++){let te=M[b],pe=Array.isArray(te.value)?te.value:[te.value];for(let I=0,O=pe.length;I<O;I++){let W=pe[I],ne=_(W),K=A%L;K!==0&&L-K<ne.boundary&&(A+=L-K),te.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),te.__offset=A,A+=ne.storage}}}let C=A%L;return C>0&&(A+=L-C),w.__size=A,w.__cache={},this}function _(w){let v={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(v.boundary=4,v.storage=4):w.isVector2?(v.boundary=8,v.storage=8):w.isVector3||w.isColor?(v.boundary=16,v.storage=12):w.isVector4?(v.boundary=16,v.storage=16):w.isMatrix3?(v.boundary=48,v.storage=48):w.isMatrix4?(v.boundary=64,v.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),v}function p(w){let v=w.target;v.removeEventListener("dispose",p);let A=o.indexOf(v.__bindingPointIndex);o.splice(A,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function u(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var As=class{constructor(e={}){let{canvas:t=Vh(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let m=new Uint32Array(4),g=new Int32Array(4),_=null,p=null,u=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pt,this._useLegacyLights=!1,this.toneMapping=Kn,this.toneMappingExposure=1;let v=this,A=!1,L=0,C=0,R=null,Z=-1,M=null,b=new rt,B=new rt,te=null,pe=new tt(0),I=0,O=t.width,W=t.height,ne=1,K=null,X=null,ae=new rt(0,0,O,W),ue=new rt(0,0,O,W),Ee=!1,k=new Rr,ie=!1,ye=!1,Le=null,Ue=new It,Fe=new qe,Xe=new U,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function $e(){return R===null?ne:1}let N=n;function dt(S,F){for(let V=0;V<S.length;V++){let P=S[V],T=t.getContext(P,F);if(T!==null)return T}return null}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",z,!1),t.addEventListener("webglcontextrestored",E,!1),t.addEventListener("webglcontextcreationerror",J,!1),N===null){let F=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&F.shift(),N=dt(F,S),N===null)throw dt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&N instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),N.getShaderPrecisionFormat===void 0&&(N.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let ze,Ge,Ie,ot,fe,y,x,D,q,Y,se,Re,Se,Ce,Ve,Ze,re,G,j,le,de,ee,me,_e;function be(){ze=new jf(N),Ge=new Yf(N,ze,e),ze.init(Ge),ee=new Lm(N,ze,Ge),Ie=new Cm(N,ze,Ge),ot=new np(N),fe=new vm,y=new Pm(N,ze,Ie,fe,Ge,ee,ot),x=new $f(v),D=new Qf(v),q=new cu(N,Ge),me=new Xf(N,ze,q,Ge),Y=new ep(N,q,ot,me),se=new ap(N,Y,q,ot),j=new rp(N,Ge,y),Ze=new Zf(fe),Re=new gm(v,x,D,ze,Ge,me,Ze),Se=new Dm(v,fe),Ce=new _m,Ve=new Em(ze,Ge),G=new Wf(v,x,D,Ie,se,f,l),re=new Rm(v,se,Ge),_e=new Um(N,ot,Ge,Ie),le=new qf(N,ze,ot,Ge),de=new tp(N,ze,ot,Ge),ot.programs=Re.programs,v.capabilities=Ge,v.extensions=ze,v.properties=fe,v.renderLists=Ce,v.shadowMap=re,v.state=Ie,v.info=ot}be();let Te=new Qa(v,N);this.xr=Te,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let S=ze.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ze.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(S){S!==void 0&&(ne=S,this.setSize(O,W,!1))},this.getSize=function(S){return S.set(O,W)},this.setSize=function(S,F,V=!0){if(Te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=S,W=F,t.width=Math.floor(S*ne),t.height=Math.floor(F*ne),V===!0&&(t.style.width=S+"px",t.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(O*ne,W*ne).floor()},this.setDrawingBufferSize=function(S,F,V){O=S,W=F,ne=V,t.width=Math.floor(S*V),t.height=Math.floor(F*V),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(b)},this.getViewport=function(S){return S.copy(ae)},this.setViewport=function(S,F,V,P){S.isVector4?ae.set(S.x,S.y,S.z,S.w):ae.set(S,F,V,P),Ie.viewport(b.copy(ae).multiplyScalar(ne).floor())},this.getScissor=function(S){return S.copy(ue)},this.setScissor=function(S,F,V,P){S.isVector4?ue.set(S.x,S.y,S.z,S.w):ue.set(S,F,V,P),Ie.scissor(B.copy(ue).multiplyScalar(ne).floor())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(S){Ie.setScissorTest(Ee=S)},this.setOpaqueSort=function(S){K=S},this.setTransparentSort=function(S){X=S},this.getClearColor=function(S){return S.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor.apply(G,arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha.apply(G,arguments)},this.clear=function(S=!0,F=!0,V=!0){let P=0;if(S){let T=!1;if(R!==null){let Q=R.texture.format;T=Q===cc||Q===lc||Q===oc}if(T){let Q=R.texture.type,oe=Q===Qn||Q===$n||Q===uo||Q===vi||Q===rc||Q===ac,ge=G.getClearColor(),xe=G.getClearAlpha(),ve=ge.r,Ae=ge.g,we=ge.b;oe?(m[0]=ve,m[1]=Ae,m[2]=we,m[3]=xe,N.clearBufferuiv(N.COLOR,0,m)):(g[0]=ve,g[1]=Ae,g[2]=we,g[3]=xe,N.clearBufferiv(N.COLOR,0,g))}else P|=N.COLOR_BUFFER_BIT}F&&(P|=N.DEPTH_BUFFER_BIT),V&&(P|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(P)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",z,!1),t.removeEventListener("webglcontextrestored",E,!1),t.removeEventListener("webglcontextcreationerror",J,!1),Ce.dispose(),Ve.dispose(),fe.dispose(),x.dispose(),D.dispose(),se.dispose(),me.dispose(),_e.dispose(),Re.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",De),Te.removeEventListener("sessionend",ke),Le&&(Le.dispose(),Le=null),gt.stop()};function z(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function E(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let S=ot.autoReset,F=re.enabled,V=re.autoUpdate,P=re.needsUpdate,T=re.type;be(),ot.autoReset=S,re.enabled=F,re.autoUpdate=V,re.needsUpdate=P,re.type=T}function J(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function H(S){let F=S.target;F.removeEventListener("dispose",H),he(F)}function he(S){ce(S),fe.remove(S)}function ce(S){let F=fe.get(S).programs;F!==void 0&&(F.forEach(function(V){Re.releaseProgram(V)}),S.isShaderMaterial&&Re.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,V,P,T,Q){F===null&&(F=Be);let oe=T.isMesh&&T.matrixWorld.determinant()<0,ge=qr(S,F,V,P,T);Ie.setMaterial(P,oe);let xe=V.index,ve=1;if(P.wireframe===!0){if(xe=Y.getWireframeAttribute(V),xe===void 0)return;ve=2}let Ae=V.drawRange,we=V.attributes.position,Oe=Ae.start*ve,Qe=(Ae.start+Ae.count)*ve;Q!==null&&(Oe=Math.max(Oe,Q.start*ve),Qe=Math.min(Qe,(Q.start+Q.count)*ve)),xe!==null?(Oe=Math.max(Oe,0),Qe=Math.min(Qe,xe.count)):we!=null&&(Oe=Math.max(Oe,0),Qe=Math.min(Qe,we.count));let nt=Qe-Oe;if(nt<0||nt===1/0)return;me.setup(T,P,ge,V,xe);let je,We=le;if(xe!==null&&(je=q.get(xe),We=de,We.setIndex(je)),T.isMesh)P.wireframe===!0?(Ie.setLineWidth(P.wireframeLinewidth*$e()),We.setMode(N.LINES)):We.setMode(N.TRIANGLES);else if(T.isLine){let Pe=P.linewidth;Pe===void 0&&(Pe=1),Ie.setLineWidth(Pe*$e()),T.isLineSegments?We.setMode(N.LINES):T.isLineLoop?We.setMode(N.LINE_LOOP):We.setMode(N.LINE_STRIP)}else T.isPoints?We.setMode(N.POINTS):T.isSprite&&We.setMode(N.TRIANGLES);if(T.isBatchedMesh)We.renderMultiDraw(T._multiDrawStarts,T._multiDrawCounts,T._multiDrawCount);else if(T.isInstancedMesh)We.renderInstances(Oe,nt,T.count);else if(V.isInstancedBufferGeometry){let Pe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,rn=Math.min(V.instanceCount,Pe);We.renderInstances(Oe,nt,rn)}else We.render(Oe,nt)};function He(S,F,V){S.transparent===!0&&S.side===vt&&S.forceSinglePass===!1?(S.side=Jt,S.needsUpdate=!0,bn(S,F,V),S.side=jn,S.needsUpdate=!0,bn(S,F,V),S.side=vt):bn(S,F,V)}this.compile=function(S,F,V=null){V===null&&(V=S),p=Ve.get(V),p.init(),w.push(p),V.traverseVisible(function(T){T.isLight&&T.layers.test(F.layers)&&(p.pushLight(T),T.castShadow&&p.pushShadow(T))}),S!==V&&S.traverseVisible(function(T){T.isLight&&T.layers.test(F.layers)&&(p.pushLight(T),T.castShadow&&p.pushShadow(T))}),p.setupLights(v._useLegacyLights);let P=new Set;return S.traverse(function(T){let Q=T.material;if(Q)if(Array.isArray(Q))for(let oe=0;oe<Q.length;oe++){let ge=Q[oe];He(ge,V,T),P.add(ge)}else He(Q,V,T),P.add(Q)}),w.pop(),p=null,P},this.compileAsync=function(S,F,V=null){let P=this.compile(S,F,V);return new Promise(T=>{function Q(){if(P.forEach(function(oe){fe.get(oe).currentProgram.isReady()&&P.delete(oe)}),P.size===0){T(S);return}setTimeout(Q,10)}ze.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let Ne=null;function et(S){Ne&&Ne(S)}function De(){gt.stop()}function ke(){gt.start()}let gt=new gc;gt.setAnimationLoop(et),typeof self<"u"&&gt.setContext(self),this.setAnimationLoop=function(S){Ne=S,Te.setAnimationLoop(S),S===null?gt.stop():gt.start()},Te.addEventListener("sessionstart",De),Te.addEventListener("sessionend",ke),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(F),F=Te.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,F,R),p=Ve.get(S,w.length),p.init(),w.push(p),Ue.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),k.setFromProjectionMatrix(Ue),ye=this.localClippingEnabled,ie=Ze.init(this.clippingPlanes,ye),_=Ce.get(S,u.length),_.init(),u.push(_),Mt(S,F,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(K,X),this.info.render.frame++,ie===!0&&Ze.beginShadows();let V=p.state.shadowsArray;if(re.render(V,S,F),ie===!0&&Ze.endShadows(),this.info.autoReset===!0&&this.info.reset(),G.render(_,S),p.setupLights(v._useLegacyLights),F.isArrayCamera){let P=F.cameras;for(let T=0,Q=P.length;T<Q;T++){let oe=P[T];Ri(_,S,oe,oe.viewport)}}else Ri(_,S,F);R!==null&&(y.updateMultisampleRenderTarget(R),y.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(v,S,F),me.resetDefaultState(),Z=-1,M=null,w.pop(),w.length>0?p=w[w.length-1]:p=null,u.pop(),u.length>0?_=u[u.length-1]:_=null};function Mt(S,F,V,P){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||k.intersectsSprite(S)){P&&Xe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ue);let oe=se.update(S),ge=S.material;ge.visible&&_.push(S,oe,ge,V,Xe.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||k.intersectsObject(S))){let oe=se.update(S),ge=S.material;if(P&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Xe.copy(S.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),Xe.copy(oe.boundingSphere.center)),Xe.applyMatrix4(S.matrixWorld).applyMatrix4(Ue)),Array.isArray(ge)){let xe=oe.groups;for(let ve=0,Ae=xe.length;ve<Ae;ve++){let we=xe[ve],Oe=ge[we.materialIndex];Oe&&Oe.visible&&_.push(S,oe,Oe,V,Xe.z,we)}}else ge.visible&&_.push(S,oe,ge,V,Xe.z,null)}}let Q=S.children;for(let oe=0,ge=Q.length;oe<ge;oe++)Mt(Q[oe],F,V,P)}function Ri(S,F,V,P){let T=S.opaque,Q=S.transmissive,oe=S.transparent;p.setupLightsView(V),ie===!0&&Ze.setGlobalState(v.clippingPlanes,V),Q.length>0&&oi(T,Q,F,V),P&&Ie.viewport(b.copy(P)),T.length>0&&sn(T,F,V),Q.length>0&&sn(Q,F,V),oe.length>0&&sn(oe,F,V),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function oi(S,F,V,P){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;let Q=Ge.isWebGL2;Le===null&&(Le=new Dt(1,1,{generateMipmaps:!0,type:ze.has("EXT_color_buffer_half_float")?Kt:Qn,minFilter:ei,samples:Q?4:0})),v.getDrawingBufferSize(Fe),Q?Le.setSize(Fe.x,Fe.y):Le.setSize(Oa(Fe.x),Oa(Fe.y));let oe=v.getRenderTarget();v.setRenderTarget(Le),v.getClearColor(pe),I=v.getClearAlpha(),I<1&&v.setClearColor(16777215,.5),v.clear();let ge=v.toneMapping;v.toneMapping=Kn,sn(S,V,P),y.updateMultisampleRenderTarget(Le),y.updateRenderTargetMipmap(Le);let xe=!1;for(let ve=0,Ae=F.length;ve<Ae;ve++){let we=F[ve],Oe=we.object,Qe=we.geometry,nt=we.material,je=we.group;if(nt.side===vt&&Oe.layers.test(P.layers)){let We=nt.side;nt.side=Jt,nt.needsUpdate=!0,Yt(Oe,V,P,Qe,nt,je),nt.side=We,nt.needsUpdate=!0,xe=!0}}xe===!0&&(y.updateMultisampleRenderTarget(Le),y.updateRenderTargetMipmap(Le)),v.setRenderTarget(oe),v.setClearColor(pe,I),v.toneMapping=ge}function sn(S,F,V){let P=F.isScene===!0?F.overrideMaterial:null;for(let T=0,Q=S.length;T<Q;T++){let oe=S[T],ge=oe.object,xe=oe.geometry,ve=P===null?oe.material:P,Ae=oe.group;ge.layers.test(V.layers)&&Yt(ge,F,V,xe,ve,Ae)}}function Yt(S,F,V,P,T,Q){S.onBeforeRender(v,F,V,P,T,Q),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),T.onBeforeRender(v,F,V,P,S,Q),T.transparent===!0&&T.side===vt&&T.forceSinglePass===!1?(T.side=Jt,T.needsUpdate=!0,v.renderBufferDirect(V,F,P,T,S,Q),T.side=jn,T.needsUpdate=!0,v.renderBufferDirect(V,F,P,T,S,Q),T.side=vt):v.renderBufferDirect(V,F,P,T,S,Q),S.onAfterRender(v,F,V,P,T,Q)}function bn(S,F,V){F.isScene!==!0&&(F=Be);let P=fe.get(S),T=p.state.lights,Q=p.state.shadowsArray,oe=T.state.version,ge=Re.getParameters(S,T.state,Q,F,V),xe=Re.getProgramCacheKey(ge),ve=P.programs;P.environment=S.isMeshStandardMaterial?F.environment:null,P.fog=F.fog,P.envMap=(S.isMeshStandardMaterial?D:x).get(S.envMap||P.environment),ve===void 0&&(S.addEventListener("dispose",H),ve=new Map,P.programs=ve);let Ae=ve.get(xe);if(Ae!==void 0){if(P.currentProgram===Ae&&P.lightsStateVersion===oe)return li(S,ge),Ae}else ge.uniforms=Re.getUniforms(S),S.onBuild(V,ge,v),S.onBeforeCompile(ge,v),Ae=Re.acquireProgram(ge,xe),ve.set(xe,Ae),P.uniforms=ge.uniforms;let we=P.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(we.clippingPlanes=Ze.uniform),li(S,ge),P.needsLights=zs(S),P.lightsStateVersion=oe,P.needsLights&&(we.ambientLightColor.value=T.state.ambient,we.lightProbe.value=T.state.probe,we.directionalLights.value=T.state.directional,we.directionalLightShadows.value=T.state.directionalShadow,we.spotLights.value=T.state.spot,we.spotLightShadows.value=T.state.spotShadow,we.rectAreaLights.value=T.state.rectArea,we.ltc_1.value=T.state.rectAreaLTC1,we.ltc_2.value=T.state.rectAreaLTC2,we.pointLights.value=T.state.point,we.pointLightShadows.value=T.state.pointShadow,we.hemisphereLights.value=T.state.hemi,we.directionalShadowMap.value=T.state.directionalShadowMap,we.directionalShadowMatrix.value=T.state.directionalShadowMatrix,we.spotShadowMap.value=T.state.spotShadowMap,we.spotLightMatrix.value=T.state.spotLightMatrix,we.spotLightMap.value=T.state.spotLightMap,we.pointShadowMap.value=T.state.pointShadowMap,we.pointShadowMatrix.value=T.state.pointShadowMatrix),P.currentProgram=Ae,P.uniformsList=null,Ae}function en(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=Qi.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function li(S,F){let V=fe.get(S);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function qr(S,F,V,P,T){F.isScene!==!0&&(F=Be),y.resetTextureUnits();let Q=F.fog,oe=P.isMeshStandardMaterial?F.environment:null,ge=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:vn,xe=(P.isMeshStandardMaterial?D:x).get(P.envMap||oe),ve=P.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ae=!!V.attributes.tangent&&(!!P.normalMap||P.anisotropy>0),we=!!V.morphAttributes.position,Oe=!!V.morphAttributes.normal,Qe=!!V.morphAttributes.color,nt=Kn;P.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(nt=v.toneMapping);let je=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,We=je!==void 0?je.length:0,Pe=fe.get(P),rn=p.state.lights;if(ie===!0&&(ye===!0||S!==M)){let an=S===M&&P.id===Z;Ze.setState(P,S,an)}let lt=!1;P.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==rn.state.version||Pe.outputColorSpace!==ge||T.isBatchedMesh&&Pe.batching===!1||!T.isBatchedMesh&&Pe.batching===!0||T.isInstancedMesh&&Pe.instancing===!1||!T.isInstancedMesh&&Pe.instancing===!0||T.isSkinnedMesh&&Pe.skinning===!1||!T.isSkinnedMesh&&Pe.skinning===!0||T.isInstancedMesh&&Pe.instancingColor===!0&&T.instanceColor===null||T.isInstancedMesh&&Pe.instancingColor===!1&&T.instanceColor!==null||Pe.envMap!==xe||P.fog===!0&&Pe.fog!==Q||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==Ze.numPlanes||Pe.numIntersection!==Ze.numIntersection)||Pe.vertexAlphas!==ve||Pe.vertexTangents!==Ae||Pe.morphTargets!==we||Pe.morphNormals!==Oe||Pe.morphColors!==Qe||Pe.toneMapping!==nt||Ge.isWebGL2===!0&&Pe.morphTargetsCount!==We)&&(lt=!0):(lt=!0,Pe.__version=P.version);let wn=Pe.currentProgram;lt===!0&&(wn=bn(P,F,T));let Lo=!1,gs=!1,Yr=!1,Nt=wn.getUniforms(),ci=Pe.uniforms;if(Ie.useProgram(wn.program)&&(Lo=!0,gs=!0,Yr=!0),P.id!==Z&&(Z=P.id,gs=!0),Lo||M!==S){Nt.setValue(N,"projectionMatrix",S.projectionMatrix),Nt.setValue(N,"viewMatrix",S.matrixWorldInverse);let an=Nt.map.cameraPosition;an!==void 0&&an.setValue(N,Xe.setFromMatrixPosition(S.matrixWorld)),Ge.logarithmicDepthBuffer&&Nt.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(P.isMeshPhongMaterial||P.isMeshToonMaterial||P.isMeshLambertMaterial||P.isMeshBasicMaterial||P.isMeshStandardMaterial||P.isShaderMaterial)&&Nt.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,gs=!0,Yr=!0)}if(T.isSkinnedMesh){Nt.setOptional(N,T,"bindMatrix"),Nt.setOptional(N,T,"bindMatrixInverse");let an=T.skeleton;an&&(Ge.floatVertexTextures?(an.boneTexture===null&&an.computeBoneTexture(),Nt.setValue(N,"boneTexture",an.boneTexture,y)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}T.isBatchedMesh&&(Nt.setOptional(N,T,"batchingTexture"),Nt.setValue(N,"batchingTexture",T._matricesTexture,y));let Zr=V.morphAttributes;if((Zr.position!==void 0||Zr.normal!==void 0||Zr.color!==void 0&&Ge.isWebGL2===!0)&&j.update(T,V,wn),(gs||Pe.receiveShadow!==T.receiveShadow)&&(Pe.receiveShadow=T.receiveShadow,Nt.setValue(N,"receiveShadow",T.receiveShadow)),P.isMeshGouraudMaterial&&P.envMap!==null&&(ci.envMap.value=xe,ci.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),gs&&(Nt.setValue(N,"toneMappingExposure",v.toneMappingExposure),Pe.needsLights&&Ci(ci,Yr),Q&&P.fog===!0&&Se.refreshFogUniforms(ci,Q),Se.refreshMaterialUniforms(ci,P,ne,W,Le),Qi.upload(N,en(Pe),ci,y)),P.isShaderMaterial&&P.uniformsNeedUpdate===!0&&(Qi.upload(N,en(Pe),ci,y),P.uniformsNeedUpdate=!1),P.isSpriteMaterial&&Nt.setValue(N,"center",T.center),Nt.setValue(N,"modelViewMatrix",T.modelViewMatrix),Nt.setValue(N,"normalMatrix",T.normalMatrix),Nt.setValue(N,"modelMatrix",T.matrixWorld),P.isShaderMaterial||P.isRawShaderMaterial){let an=P.uniformsGroups;for(let $r=0,kc=an.length;$r<kc;$r++)if(Ge.isWebGL2){let Io=an[$r];_e.update(Io,wn),_e.bind(Io,wn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return wn}function Ci(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function zs(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,F,V){fe.get(S.texture).__webglTexture=F,fe.get(S.depthTexture).__webglTexture=V;let P=fe.get(S);P.__hasExternalTextures=!0,P.__hasExternalTextures&&(P.__autoAllocateDepthBuffer=V===void 0,P.__autoAllocateDepthBuffer||ze.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),P.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,F){let V=fe.get(S);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,V=0){R=S,L=F,C=V;let P=!0,T=null,Q=!1,oe=!1;if(S){let xe=fe.get(S);xe.__useDefaultFramebuffer!==void 0?(Ie.bindFramebuffer(N.FRAMEBUFFER,null),P=!1):xe.__webglFramebuffer===void 0?y.setupRenderTarget(S):xe.__hasExternalTextures&&y.rebindTextures(S,fe.get(S.texture).__webglTexture,fe.get(S.depthTexture).__webglTexture);let ve=S.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(oe=!0);let Ae=fe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ae[F])?T=Ae[F][V]:T=Ae[F],Q=!0):Ge.isWebGL2&&S.samples>0&&y.useMultisampledRTT(S)===!1?T=fe.get(S).__webglMultisampledFramebuffer:Array.isArray(Ae)?T=Ae[V]:T=Ae,b.copy(S.viewport),B.copy(S.scissor),te=S.scissorTest}else b.copy(ae).multiplyScalar(ne).floor(),B.copy(ue).multiplyScalar(ne).floor(),te=Ee;if(Ie.bindFramebuffer(N.FRAMEBUFFER,T)&&Ge.drawBuffers&&P&&Ie.drawBuffers(S,T),Ie.viewport(b),Ie.scissor(B),Ie.setScissorTest(te),Q){let xe=fe.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,xe.__webglTexture,V)}else if(oe){let xe=fe.get(S.texture),ve=F||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,xe.__webglTexture,V||0,ve)}Z=-1},this.readRenderTargetPixels=function(S,F,V,P,T,Q,oe){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=fe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&oe!==void 0&&(ge=ge[oe]),ge){Ie.bindFramebuffer(N.FRAMEBUFFER,ge);try{let xe=S.texture,ve=xe.format,Ae=xe.type;if(ve!==gn&&ee.convert(ve)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let we=Ae===Kt&&(ze.has("EXT_color_buffer_half_float")||Ge.isWebGL2&&ze.has("EXT_color_buffer_float"));if(Ae!==Qn&&ee.convert(Ae)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ae===Jn&&(Ge.isWebGL2||ze.has("OES_texture_float")||ze.has("WEBGL_color_buffer_float")))&&!we){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-P&&V>=0&&V<=S.height-T&&N.readPixels(F,V,P,T,ee.convert(ve),ee.convert(Ae),Q)}finally{let xe=R!==null?fe.get(R).__webglFramebuffer:null;Ie.bindFramebuffer(N.FRAMEBUFFER,xe)}}},this.copyFramebufferToTexture=function(S,F,V=0){let P=Math.pow(2,-V),T=Math.floor(F.image.width*P),Q=Math.floor(F.image.height*P);y.setTexture2D(F,0),N.copyTexSubImage2D(N.TEXTURE_2D,V,0,0,S.x,S.y,T,Q),Ie.unbindTexture()},this.copyTextureToTexture=function(S,F,V,P=0){let T=F.image.width,Q=F.image.height,oe=ee.convert(V.format),ge=ee.convert(V.type);y.setTexture2D(V,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,V.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,V.unpackAlignment),F.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,P,S.x,S.y,T,Q,oe,ge,F.image.data):F.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,P,S.x,S.y,F.mipmaps[0].width,F.mipmaps[0].height,oe,F.mipmaps[0].data):N.texSubImage2D(N.TEXTURE_2D,P,S.x,S.y,oe,ge,F.image),P===0&&V.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),Ie.unbindTexture()},this.copyTextureToTexture3D=function(S,F,V,P,T=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Q=S.max.x-S.min.x+1,oe=S.max.y-S.min.y+1,ge=S.max.z-S.min.z+1,xe=ee.convert(P.format),ve=ee.convert(P.type),Ae;if(P.isData3DTexture)y.setTexture3D(P,0),Ae=N.TEXTURE_3D;else if(P.isDataArrayTexture||P.isCompressedArrayTexture)y.setTexture2DArray(P,0),Ae=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,P.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,P.unpackAlignment);let we=N.getParameter(N.UNPACK_ROW_LENGTH),Oe=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Qe=N.getParameter(N.UNPACK_SKIP_PIXELS),nt=N.getParameter(N.UNPACK_SKIP_ROWS),je=N.getParameter(N.UNPACK_SKIP_IMAGES),We=V.isCompressedTexture?V.mipmaps[T]:V.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,We.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,We.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,S.min.x),N.pixelStorei(N.UNPACK_SKIP_ROWS,S.min.y),N.pixelStorei(N.UNPACK_SKIP_IMAGES,S.min.z),V.isDataTexture||V.isData3DTexture?N.texSubImage3D(Ae,T,F.x,F.y,F.z,Q,oe,ge,xe,ve,We.data):V.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),N.compressedTexSubImage3D(Ae,T,F.x,F.y,F.z,Q,oe,ge,xe,We.data)):N.texSubImage3D(Ae,T,F.x,F.y,F.z,Q,oe,ge,xe,ve,We),N.pixelStorei(N.UNPACK_ROW_LENGTH,we),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Oe),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Qe),N.pixelStorei(N.UNPACK_SKIP_ROWS,nt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,je),T===0&&P.generateMipmaps&&N.generateMipmap(Ae),Ie.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?y.setTextureCube(S,0):S.isData3DTexture?y.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?y.setTexture2DArray(S,0):y.setTexture2D(S,0),Ie.unbindTexture()},this.resetState=function(){L=0,C=0,R=null,Ie.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===mo?"display-p3":"srgb",t.unpackColorSpace=ct.workingColorSpace===Fr?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Pt?_i:uc}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===_i?Pt:vn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},ja=class extends As{};ja.prototype.isWebGL1Renderer=!0;var Lr=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var Ir=class extends Xt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Ct,h=Ct,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mt=class extends Ye{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var eo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,m=(o-h)/f;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new qe:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,s=[],r=[],o=[],a=new U,l=new It;for(let m=0;m<=e;m++){let g=m/e;s[m]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Lt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Lt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function vo(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,m*=h,s(o,a,f,m)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var lr=new U,Aa=new vo,Ra=new vo,Ca=new vo,zn=class extends eo{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(lr.subVectors(s[0],s[1]).add(s[0]),c=lr);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(lr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=lr),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),m),_=Math.pow(d.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(h),m);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Aa.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,_,p),Ra.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,_,p),Ca.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Aa.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Ra.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Ca.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Aa.calc(l),Ra.calc(l),Ca.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Fm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var rs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},to=class extends rs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hl,endingEnd:hl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ul:r=e,a=2*t-n;break;case dl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ul:o=e,l=2*n-t;break;case dl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),_=g*g,p=_*g,u=-f*p+2*f*_-f*g,w=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*g+1,v=(-1-m)*p+(1.5+m)*_+.5*g,A=m*p-m*_;for(let L=0;L!==a;++L)r[L]=u*o[h+L]+w*o[c+L]+v*o[l+L]+A*o[d+L];return r}},no=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},io=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_n=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cr(t,this.TimeBufferType),this.values=cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cr(e.times,Array),values:cr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new no(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new to(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case dr:t=this.InterpolantFactoryMethodDiscrete;break;case fr:t=this.InterpolantFactoryMethodLinear;break;case na:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return fr;case this.InterpolantFactoryMethodSmooth:return na}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Fm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===na,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,f=d-n,m=d+n;for(let g=0;g!==n;++g){let _=t[d+g];if(_!==t[f+g]||_!==t[m+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let m=0;m!==n;++m)t[f+m]=t[d+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=fr;var Si=class extends _n{};Si.prototype.ValueTypeName="bool";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=dr;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends _n{};so.prototype.ValueTypeName="color";var ro=class extends _n{};ro.prototype.ValueTypeName="number";var ao=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)ni.slerpFlat(r,0,o,c-a,o,c,l);return r}},Rs=class extends _n{InterpolantFactoryMethodLinear(e){return new ao(this.times,this.values,this.getValueSize(),e)}};Rs.prototype.ValueTypeName="quaternion";Rs.prototype.DefaultInterpolation=fr;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends _n{};bi.prototype.ValueTypeName="string";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=dr;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends _n{};oo.prototype.ValueTypeName="vector";var lo=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let m=c[d],g=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},Nm=new lo,co=class{constructor(e){this.manager=e!==void 0?e:Nm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};co.DEFAULT_MATERIAL_NAME="__DEFAULT";var An=class extends St{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Dr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ec(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=ec();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function ec(){return(typeof performance>"u"?Date:performance).now()}var xo="\\[\\]\\.:\\/",Om=new RegExp("["+xo+"]","g"),_o="[^"+xo+"]",Bm="[^"+xo.replace("\\.","")+"]",zm=/((?:WC+[\/:])*)/.source.replace("WC",_o),Vm=/(WCOD+)?/.source.replace("WCOD",Bm),Hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_o),km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_o),Gm=new RegExp("^"+zm+Vm+Hm+km+"$"),Wm=["material","materials","bones","map"],ho=class{constructor(e,t,n){let s=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Om,"")}static parseTrackName(e){let t=Gm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=ho;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ug=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Br={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var yn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},qm=new Ts(-1,1,1,-1,0,1),yo=class extends St{constructor(){super(),this.setAttribute("position",new cn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new cn([0,2,0,0,2,0],2))}},Ym=new yo,ls=class{constructor(e){this._mesh=new at(Ym,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,qm)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var wi=class extends yn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof it?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=as.clone(e.uniforms),this.material=new it({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ls(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ls=class extends yn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},zr=class extends yn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Vr=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new qe);this._width=n.width,this._height=n.height,t=new Dt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Kt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new wi(Br),this.copyPass.material.blending=ln,this.clock=new Dr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ls!==void 0&&(o instanceof Ls?n=!0:o instanceof zr&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new qe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Hr=class extends yn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new tt}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Sc={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new tt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var cs=class i extends yn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new qe(e.x,e.y):new qe(256,256),this.clearColor=new tt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Dt(r,o,{type:Kt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let f=new Dt(r,o,{type:Kt});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let m=new Dt(r,o,{type:Kt});m.texture.name="UnrealBloomPass.v"+d,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),o=Math.round(o/2)}let a=Sc;this.highPassUniforms=as.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new it({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new qe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Br;this.copyUniforms=as.clone(h.uniforms),this.blendMaterial=new it({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:hr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new tt,this.oldClearAlpha=1,this.basic=new is,this.fsQuad=new ls(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new qe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new it({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new qe(.5,.5)},direction:{value:new qe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new it({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};cs.BlurDirectionX=new qe(1,0);cs.BlurDirectionY=new qe(0,1);var jt=window.KOI_EMBED||null,Sn=new URLSearchParams(jt?jt.query||"":location.search),ri=Sn.has("film"),Dc=()=>jt&&jt.el.clientWidth||innerWidth,Uc=()=>jt&&jt.el.clientHeight||innerHeight,At=ri?+(Sn.get("w")||1920):Dc(),Rt=ri?+(Sn.get("h")||1080):Uc(),$=(i,e)=>Sn.has(i)?+Sn.get(i):e;Sn.has("shpts")&&(window.SHOALPTS=Sn.get("shpts").split(";").map(i=>i.split(",").map(Number)));var ps=(Sn.get("cam")||"0,0,2.2,33,-3,18").split(",").map(Number),ms=18/ps[5],bo=6,Eo=1.2*ms,To=.675*ms,Gn=new As({antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:ri}),Ao=()=>jt&&jt.full?Math.min(devicePixelRatio,Math.max(1920/At,1080/Rt)):0,Et=ri?1:Math.max(Math.min(devicePixelRatio,1.5),Ao());Gn.setPixelRatio(Et);Gn.setSize(At,Rt);Gn.outputColorSpace=vn;(jt?jt.el:document.body).appendChild(Gn.domElement);var yt=new Lr,Ft=new Gt(60,At/Rt,1,4e3),Ti=new U(ps[0],ps[1],ps[2]);Ft.rotation.set((90+ps[3])*Math.PI/180,0,ps[4]*Math.PI/180,"ZYX");Ft.position.copy(Ti);Ft.updateMatrixWorld();var Ht=new U(1,0,0).applyQuaternion(Ft.quaternion),qt=new U(0,1,0).applyQuaternion(Ft.quaternion),ii=new U(0,0,-1).applyQuaternion(Ft.quaternion),Ro=Ft.matrixWorld.clone().invert(),Zm=window.ASSETS||{},Fc=i=>Zm[i]||`${Sn.get("assets")||"assets"}/${i}`,Co=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=t,n.src=Fc(i)});async function Is(i){let e=new Xt(await Co(i));return e.colorSpace=Wt,e.premultiplyAlpha=!1,e.generateMipmaps=!0,e.minFilter=ei,e.anisotropy=4,e.needsUpdate=!0,e}async function $m(i){let e=await Co(i),t=document.createElement("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(e,0,0);let s=n.getImageData(0,0,t.width,t.height).data,r=t.width*t.height,o=new Uint16Array(r*2),a=t.width,l=t.height;for(let h=0;h<l;h++)for(let d=0;d<a;d++){let f=(h*a+d)*4,m=((l-1-h)*a+d)*2;o[m]=Nr.toHalfFloat((s[f]*256+s[f+1])/65535),o[m+1]=Nr.toHalfFloat(s[f+2]/40)}let c=new Ir(o,a,l,po,Kt);return c.minFilter=c.magFilter=$t,c.needsUpdate=!0,c}async function bc(i){let e=new Xt(await Co(i));return e.format=fo,e.colorSpace=Wt,e.generateMipmaps=!0,e.minFilter=ei,e.anisotropy=4,e.needsUpdate=!0,e}var wc=["far","mid","near","fg"],Ai=$("tone",+window.TONE||0),Po=$("v9",+window.V9||0),si=$("v10",+window.V10||0),Nc=$("v11",+window.V11||0),[Mn,un,Jm,Km,Qm,Ec,Tc,Ac,hn]=await Promise.all([Promise.all(wc.map(i=>Is(i+".webp"))),Promise.all(wc.map(i=>$m(i+"_g.png"))),Promise.all(["far","mid","near"].map(i=>Is(i+"_n.webp"))),Is("koi.webp"),Ai>1.5&&Ai<2.5?Is("moon.webp"):null,Po&&!si?Is("dancer.webp"):null,si?bc("dancer_a.webp"):null,si?bc("dancer_b.webp"):null,si?fetch(Fc("willow.json")).then(i=>i.json()):null]),st={uWin:{value:Array.from({length:12},()=>new rt)},uWinC:{value:Array.from({length:12},()=>new rt)},uWinP:{value:new U(0,.2025,.053)},uPar:{value:new qe},uCov:{value:new qe(1,1)},uRes:{value:new qe(At*Et,Rt*Et)},uT:{value:0},uKL:{value:Array.from({length:6},()=>new rt)},uKoiCol:{value:new U(1,.42,.26)},uRip:{value:Array.from({length:16},()=>new rt(0,0,-9999,-99))},uRipA:{value:new Float32Array(16)},uNV:{value:new Ke().setFromMatrix4(Ro)},uCamW:{value:Ft.matrixWorld.clone()},uFar:{value:Mn[0]},uFarGeo:{value:un[0]},uRain:{value:$("rain",1)},uMist:{value:$("mist",.7)},uWob:{value:$("wob",.8)},uRipD:{value:$("ripd",1.1)},uRipB:{value:$("ripb",.65)},uCau:{value:$("cau",.4)},uSky:{value:$("sky",1)},uLit:{value:$("lit",.5)},uFog:{value:$("fog",1)},uDeep:{value:$("deep",window.DEEP?1:0)},uTone:{value:Ai},uV9:{value:Po&&!si?1:0},uV10:{value:si},uSL:{value:Array.from({length:8},()=>new rt)},tMoon:{value:Qm},uMoon:{value:new U($("moonx",.834),$("moony",.84),$("moonr",.031))},uFg:{value:new rt($("fgl",.92),$("fgh",.56),$("fgw",.6),$("fgn",.3))},uFg2:{value:new rt($("fgc",.5),$("fgf",.0026),$("fgs",.0072),$("fgo",.35))},uFg3:{value:new rt($("fz0",60),$("fz1",28),$("fhf",2.6),$("fhs",2.1))}},ht=`
uniform vec2 uPar,uCov,uRes;uniform float uT,uFog,uTone,uV9;uniform sampler2D uFar,uFarGeo;uniform vec4 uFg,uFg2,uFg3;
// tone=2 (V7): the air is cold. The haze every layer takes from the far plate is bright purple (that plate holds the storm and its fog): here it is teal mist, a little brighter
// where the plate is bright, and only next to the lit towers does it take some of their colour
vec3 air(vec3 h){if(uTone<1.5)return h;float l=dot(h,vec3(.333));return mix(vec3(.36,.8,.84)*(.2+.34*smoothstep(.3,.8,l)),h*.6,.45*smoothstep(.56,.86,l));}
const float ZREF=${bo.toFixed(1)};const vec2 TP=vec2(${Eo},${To});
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
`,Bs="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",jm=`uniform vec4 uKL[6];uniform vec3 uKoiCol;uniform mat3 uNV;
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
  return vec3(.22,.78,1.)*(kl*alb*.34*dark+gl*.011);}`;function Xr(i,e,t){let n=new it({uniforms:{...st,tCol:{value:Mn[i]},tGeo:{value:un[i]},tNrm:{value:Jm[Math.min(i,2)]}},vertexShader:Bs,depthTest:!1,depthWrite:!1,transparent:i>0,blending:i>0?Vn:ln,blendSrc:Rn,blendDst:Tn,fragmentShader:`varying vec2 vUv;uniform sampler2D tCol,tGeo,tNrm;uniform mat4 uCamW;uniform float uWob,uRipD,uRipB,uCau,uSky,uLit,uDeep;uniform sampler2D tMoon;uniform vec3 uMoon;${ht}${jm}${eg}
void main(){vec3 pa=plateAt(tGeo,vUv);vec2 s=pa.xy;float d=pa.z;vec4 t=texture2D(tCol,s);vec3 c=t.rgb;float al=t.a;float id=texture2D(tGeo,s).g;
  vec3 P=viewPos(s,d);float Z=-P.z;vec3 N=normalize(uNV*(texture2D(tNrm,s).rgb*2.-1.));
  ${t}
  gl_FragColor=vec4(c*al,al);}`}),s=new at(new Mi(2,2),n);return s.frustumCulled=!1,s.renderOrder=e,yt.add(s),s}var eg=`uniform vec4 uRip[16];uniform float uRipA[16];uniform vec4 uWin[12],uWinC[12];uniform vec3 uWinP;
vec4 rings(vec3 w){vec4 o=vec4(0.);float jit=1.+.3*(n3(w*.045)-.5);for(int i=0;i<16;i++){vec3 dv=w-uRip[i].xyz;float r=length(dv)*jit,age=uT-uRip[i].w,x=r-age*8.;
    float a=uRipA[i]*exp(-age*.28)*smoothstep(0.,.7,age)*smoothstep(5.6,4.2,age)/(1.+r*.025);float wv=sin(x*.6)*exp(-x*x*.02)*a;o+=vec4(dv/max(r,.01)*wv,wv);}return o;}`,Oc=`
  float sw=max(smoothstep(.5,.9,id)*smoothstep(1.5,1.1,id),smoothstep(3.5,3.9,id)*smoothstep(4.5,4.1,id));
  if(sw>0.){vec3 w=(uCamW*vec4(P,1.)).xyz;vec4 rp=rings(w);vec3 q=w*vec3(.07,.07,.05);
    vec3 push=(vec3(n3(q+vec3(0.,uT*.06,uT*.1)),n3(q+vec3(31.,-uT*.05,uT*.08)),n3(q+vec3(57.,uT*.04,-uT*.09)))-.5)*uWob+rp.xyz*uRipD;
    vec2 s2=s+(uNV*push).xy/(2.*TP*Z);float i2=texture2D(tGeo,s2).g;float ok=max(smoothstep(.5,.9,i2)*smoothstep(1.5,1.1,i2),smoothstep(3.5,3.9,i2)*smoothstep(4.5,4.1,i2));
    c=mix(c,texture2D(tCol,s2).rgb,sw*ok);
    float r1=1.-abs(2.*n3(q*1.9+vec3(0.,uT*.13,uT*.21))-1.),r2=1.-abs(2.*n3(q*3.1+vec3(9.,-uT*.17,uT*.12))-1.);float cau=r1*r1*r2;           // light lines crawling over the water
    float dim=1.-.8*smoothstep(.55,.95,dot(c,vec3(.333)));c*=1.+sw*dim*(uCau*(cau-.2)+rp.w*uRipB);c+=sw*vec3(.5,.82,1.)*(pow(max(rp.w,0.),2.)*uRipB*.5+pow(cau,3.)*.1*uCau);
    float kr=0.;for(int i=0;i<6;i++){vec3 Lv=uKL[i].xyz-P;kr+=uKL[i].w/(1.+dot(Lv,Lv)/160.);}c+=sw*uKoiCol*kr*.05;}                                 // and it mirrors the fish, faintly`;Xr(0,0,`
${Oc}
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
  c+=(koiLight(P,N,c)+shoalLight(P,N,c))*smoothstep(1e-3,6e-3,d);`);{let i=new it({uniforms:st,vertexShader:Bs,depthTest:!1,depthWrite:!1,transparent:!0,blending:Vn,blendSrc:Rn,blendDst:Tn,fragmentShader:`varying vec2 vUv;uniform float uMist;${ht}void main(){vec2 q=.5+(vUv-.5)*uCov+uPar*.07;vec3 hz=uTone>2.5?fogCol(q)*1.1:air(texture2D(uFar,q,7.).rgb)*(uTone>1.5?1.5:1.);
      float n=fbm(q*vec2(2.2,1.3)+vec2(uT*.011,-uT*.006))*fbm(q*vec2(5.,3.)-vec2(uT*.017,0.)+3.);float a=smoothstep(.14,.5,n)*.2*uFog*smoothstep(1.,.3,q.y);
      float gm=fbm(q*vec2(3.,5.)+vec2(uT*.02,uT*.004));a=min(.85,a+uFog*uMist*smoothstep(.46,.1,q.y+(gm-.5)*.22)*(.35+.9*gm));       // ground fog: the towers stand in it
      gl_FragColor=vec4((hz*.8+.01)*a,a);}`}),e=new at(new Mi(2,2),i);e.frustumCulled=!1,e.renderOrder=20,yt.add(e)}var tg=`
  if(uWinP.x>.5){for(int i=0;i<12;i++){if(uWinC[i].a<=0.)continue;vec2 q=s-uWin[i].xy;q=vec2(q.x+uWinP.y*q.y,q.y+uWinP.z*q.x);vec2 e=q/uWin[i].zw;float mx=max(abs(e.x),abs(e.y));if(mx>4.)continue;
      float m=smoothstep(1.,.84,mx)*uWinC[i].a,L=dot(c,vec3(.333)),fr=smoothstep(.1,.2,L)*(1.-smoothstep(.36,.52,L));vec2 lp=e-vec2(.15,-.35);
      vec3 room=uWinC[i].rgb*(.74+.42*exp(-dot(lp,lp)*1.6));
      c=mix(c,mix(room,c*uWinC[i].rgb*.45,fr*.8),m);c+=uWinC[i].rgb*uWinC[i].a*.045*exp(-max(mx-1.,0.)*2.4)*step(.84,mx);}}`,Bc=i=>`
  float t3=0.;if(uV9>.5){vec2 gs3=vec2(textureSize(tGeo,0)),f3q=s*gs3-.5,i3=floor(f3q),w3=f3q-i3;ivec2 m3=ivec2(gs3)-1;                 // V9: how much of this pixel is the willow (material id 3), read texel by texel: ids must not be blended at edges
    for(int q=0;q<4;q++){ivec2 o=ivec2(q&1,q>>1);float g=texelFetch(tGeo,clamp(ivec2(i3)+o,ivec2(0),m3),0).g;t3+=(o.x==1?w3.x:1.-w3.x)*(o.y==1?w3.y:1.-w3.y)*step(2.5,g)*step(g,3.5);}}
${Oc.replace("if(sw>0.){",`if(t3>0.)sw=0.;          // (at the edge of a thin string of lamps the blended id passes for a water screen: that put dark specks along every string)
    if(sw>0.){`)}
  if(uTone>2.5){float pk=max(min(c.r,c.b)-c.g,0.);c.r-=pk*.85;c.b-=pk*.35;c.r=min(c.r,c.g*1.6+.02);                                 // V8: warm windows are wanted, so only what is PINK goes cold (the centre's light on the side walls)
    vec3 w=(uCamW*vec4(P,1.)).xyz;vec4 gl=texture2D(tCol,s,5.5);float f3=fogAmt(Z,w.z,uFg3.y,uFg2.z,40.,170.,uFg3.w,c);c=mix(c,fogCol(s)+gl.rgb*gl.a*.3,f3*uFog);}else{
  if(uTone>1.5){c.r=mix(c.r,min(c.r,c.g*.94),.9);c*=vec3(.94,1.03,.97);}                                                       // V7: pink lives only on the centre. What the centre throws on the side walls, and anything red on them, goes cold
  vec3 hz=air(texture2D(uFar,s,6.).rgb);float f=1.-exp(-Z*${i}*(uTone>1.5?1.5:1.));c=mix(c,hz*.9+.01,f*uFog*(uTone>1.5?1.-.6*smoothstep(.45,.9,max(c.g,c.b)):1.));   // (lit screens and windows cut through the mist)                       // air between us and this layer
  }
  float lb=smoothstep(4.5,4.9,id)*smoothstep(5.5,5.1,id);float cellx=floor(s.x*40.)+floor(s.y*30.)*7.;                   // shop signs: a few flicker
  c*=1.+lb*(.06*sin(uT*1.3+cellx)-.5*step(.965,h11(cellx))*step(.6,h11(floor(uT*.4)+cellx))*step(.4,h11(floor(uT*19.)+cellx)));
  float tk=smoothstep(2.5,2.9,id)*smoothstep(3.5,3.1,id);
  if(uV9>.5){vec3 ww=(uCamW*vec4(P,1.)).xyz;c*=1.+t3*(.5*n3(vec3(ww.xy*1.1,ww.z*.45+uT*.55))-.27);}else c*=1.+tk*.12*sin(uT*6.+s.x*300.);     // V9: the strings of the willow shimmer: soft waves of brighter and dimmer run slowly down them (material id 3 on the sides)
  c+=(koiLight(P,N,c)+shoalLight(P,N,c))*.8*al;`;Xr(1,30,Bc(".0022"));Xr(2,40,Bc(".0014")+tg);Xr(3,50,"c=mix(c,air(texture2D(uFar,s,6.).rgb)*.5,.04);");{let i=new it({uniforms:st,vertexShader:Bs,depthTest:!1,depthWrite:!1,transparent:!0,blending:Vn,blendSrc:Rn,blendDst:Rn,fragmentShader:`varying vec2 vUv;uniform float uRain;${ht}
    void main(){vec2 q=(vUv-.5)*2.*uCov*TP;                // tan-space position on screen
      vec2 zen=vec2(.0807,1.538);vec2 r=q-zen;float ang=atan(r.x,-r.y),rad=length(r);       // streaks radiate from straight overhead
      vec3 lit=texture2D(uFar,.5+(vUv-.5)*uCov,5.).rgb;float a=0.;
      for(int i=0;i<3;i++){float fi=float(i);float n=260.+fi*210.;float col=floor(ang*n);float h=h11(col+fi*71.);
        float v=log(rad)*(3.5-fi*.7)-uT*(1.5+h*.9)*(1.-fi*.22)+h*31.;float f=fract(v);float seed=h21(vec2(col,floor(v)+fi*13.));
        float len=.05+.07*seed;float streak=smoothstep(len,0.,f)*smoothstep(0.,.012,f)*step(.55+fi*.08,seed);
        float w=abs(fract(ang*n)-.5);streak*=smoothstep(.3,.0,w);a+=streak*(.5-fi*.13);}
      gl_FragColor=vec4((lit*.9+.06)*a*.22*uRain,0.);}`}),e=new at(new Mi(2,2),i);e.frustumCulled=!1,e.renderOrder=60,yt.add(e)}var Ut=110,zt=44,Ds=.03,Mo=.99,Rc=.07,ng=.93,hs=[.054,.07,.1,.2,.35,.5,.65,.75,.8,1],So=[0,.03,.045,.052,.0575,.047,.03,.017,.012,.01],Cc=i=>{if(i<=hs[0])return 0;for(let e=1;e<hs.length;e++)if(i<=hs[e]){let t=(i-hs[e-1])/(hs[e]-hs[e-1]);return So[e-1]+(So[e]-So[e-1])*t}return .01},kn=(i,e,t)=>{let n=Math.min(1,Math.max(0,(i-e)/(t-e)));return n*n*(3-2*n)},Pc=`attribute float aSide;attribute float aBody;attribute float aT;varying float vT;varying vec2 vUv;varying vec3 vN;varying vec3 vW;varying float vSide;varying float vBody;
void main(){vUv=uv;vSide=aSide;vBody=aBody;vT=aT;vN=normal;vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,ig=`uniform sampler2D tKoi,tG1,tG2,tG3,tC1,tC2,tC3;uniform float uOp;varying float vT;varying vec2 vUv;varying vec3 vN;varying vec3 vW;varying float vSide;varying float vBody;${ht}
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
  gl_FragColor=vec4(col*al,al*(uTone>2.5?mix(.9,1.,vBody):.9));}`,sg="uniform sampler2D tKoi;varying vec2 vUv;varying float vSide;varying float vBody;void main(){if(texture2D(tKoi,vUv).a<.5||(vSide<0.&&vBody<.5))discard;gl_FragColor=vec4(0.);}",kr=class{constructor(e){Object.assign(this,{len:120,th0:5.7,om:.09,warp:.6,swim:1.5,cx:16,cy:132,rx:88,ry:66,z0:150,tilt:10,dip:55},e);let t=this.KS=this.len/.92;this.uOp={value:1};let n=Ut*zt,s=n*2,r=new Float32Array(s*2),o=new Float32Array(s),a=new Float32Array(s),l=new Float32Array(s),c=[];this.lat=new Float32Array(n),this.hg=new Float32Array(n),this.fx=new Float32Array(Ut);for(let p=0;p<Ut;p++){let u=Ds+(Mo-Ds)*p/(Ut-1),w=Cc(u)*t;this.fx[p]=u;for(let v=0;v<zt;v++){let A=Rc+(ng-Rc)*v/(zt-1),L=p*zt+v,C=(A-.5)*t/2,R=Math.abs(C)/Math.max(w,.001);this.lat[L]=C,this.hg[L]=R<1?.9*w*Math.sqrt(1-R*R):0;for(let Z of[0,n])r[(L+Z)*2]=u,r[(L+Z)*2+1]=1-A,o[L+Z]=Z?-1:1,a[L+Z]=Math.min(1,Math.max(0,1.6-R*.9)),l[L+Z]=Math.min(R,3);if(p<Ut-1&&v<zt-1){let Z=L,M=L+zt;c.push(Z,M,Z+1,Z+1,M,M+1,n+Z,n+Z+1,n+M,n+Z+1,n+M+1,n+M)}}}let h=this.g=new St;h.setAttribute("position",new Ye(new Float32Array(s*3),3)),h.setAttribute("normal",new Ye(new Float32Array(s*3),3)),h.setAttribute("uv",new Ye(r,2)),h.setAttribute("aSide",new Ye(o,1)),h.setAttribute("aBody",new Ye(a,1)),h.setAttribute("aT",new Ye(l,1)),h.setIndex(c);let d={...st,tKoi:{value:Km},uOp:this.uOp,tG1:{value:un[1]},tG2:{value:un[2]},tG3:{value:un[3]},tC1:{value:Mn[1]},tC2:{value:Mn[2]},tC3:{value:Mn[3]}},f=new it({uniforms:d,vertexShader:Pc,fragmentShader:sg,colorWrite:!1,side:vt}),m=new it({uniforms:d,vertexShader:Pc,fragmentShader:ig,side:vt,transparent:!0,depthWrite:!1,blending:Vn,blendSrc:Rn,blendDst:Tn}),g=e.order||54;for(let[p,u]of[[f,g],[m,g+1]]){let w=new at(h,p);w.renderOrder=u,w.frustumCulled=!1,yt.add(w)}let _=()=>new U;this.P=Array.from({length:Ut},_),this.T=this.P.map(_),this.S=this.P.map(_),this.Up=this.P.map(_),this.a=_(),this.b=_(),this.c=_()}pathAt(e,t){let n=Math.sin(e),s=Math.cos(e);return t.set(this.cx+this.rx*s,this.cy-this.ry*n,this.z0+this.tilt*s-this.dip*n+this.len*.04*Math.sin(e*2+.8))}update(e,t){let{P:n,T:s,S:r,Up:o,a,b:l,c,KS:h,len:d}=this,f=h*(Mo-Ds)/(Ut-1),m=this.th0+this.om*e,g=m-this.warp*Math.sin(m-1.5);for(let v=0;v<Ut;v++)this.pathAt(g,n[v]),this.pathAt(g+.002,a),this.pathAt(g-.002,l),g-=f/(a.distanceTo(l)/.004);let _=Math.sin(-e*this.swim)*d*.006;for(let v=0;v<Ut;v++)s[v].copy(n[Math.max(0,v-1)]).sub(n[Math.min(Ut-1,v+1)]).normalize(),c.copy(t).sub(n[v]).normalize(),o[v].copy(c).multiplyScalar(rg),o[v].z+=ag,o[v].addScaledVector(s[v],-o[v].dot(s[v])).normalize(),r[v].crossVectors(o[v],s[v]).normalize();for(let v=0;v<Ut;v++){let A=(this.fx[v]-.054)/.92;n[v].addScaledVector(r[v],Math.sin(A*5.5-e*this.swim)*d*(.006+.05*A*A)-_)}let p=this.g.attributes.position.array,u=this.g.attributes.normal.array,w=Ut*zt;for(let v=0;v<Ut;v++){let A=this.fx[v],L=n[v],C=r[v],R=o[v],Z=Cc(A)*h,M=kn(A,.16,.22)*(1-kn(A,.56,.62)),b=kn(A,.74,.92);for(let B=0;B<zt;B++){let te=v*zt+B,pe=this.lat[te],I=Math.max(0,Math.abs(pe)-Z),O=Math.sign(pe),W=this.hg[te],ne=-M*I*(.3+.3*Math.sin(e+O*.7-A*6))+b*Math.sin(pe/h*11+A*9-e*1.5)*d*.02,K=te*3,X=(te+w)*3;p[K]=L.x+C.x*pe+R.x*(W+ne),p[K+1]=L.y+C.y*pe+R.y*(W+ne),p[K+2]=L.z+C.z*pe+R.z*(W+ne),p[X]=L.x+C.x*pe+R.x*(ne-W*.8),p[X+1]=L.y+C.y*pe+R.y*(ne-W*.8),p[X+2]=L.z+C.z*pe+R.z*(ne-W*.8)}}for(let v=0;v<2;v++)for(let A=0;A<Ut;A++)for(let L=0;L<zt;L++){let C=(A*zt+L+v*w)*3,R=(Math.max(0,A-1)*zt+L+v*w)*3,Z=(Math.min(Ut-1,A+1)*zt+L+v*w)*3,M=(A*zt+Math.max(0,L-1)+v*w)*3,b=(A*zt+Math.min(zt-1,L+1)+v*w)*3;a.set(p[Z]-p[R],p[Z+1]-p[R+1],p[Z+2]-p[R+2]),l.set(p[b]-p[M],p[b+1]-p[M+1],p[b+2]-p[M+2]),a.cross(l).normalize(),a.dot(o[A])*(v?-1:1)<0&&a.negate(),u[C]=a.x,u[C+1]=a.y,u[C+2]=a.z}this.g.attributes.position.needsUpdate=!0,this.g.attributes.normal.needsUpdate=!0}headAt(e,t){let n=this.th0+this.om*e;return this.pathAt(n-this.warp*Math.sin(n-1.5),t)}at(e,t){let n=Math.min(Ut-1.001,Math.max(0,(.054+.92*e-Ds)/(Mo-Ds)*(Ut-1))),s=Math.floor(n);return t.copy(this.P[s]).lerp(this.P[s+1],n-s)}},rg=$("upc",.8),ag=$("upz",.45),Cn=new kr({len:$("klen",120),th0:$("th0",5.7),om:$("om",.09),rx:$("rx",88),ry:$("ry",66),z0:$("z0",150),tilt:$("tilt",10),dip:$("dip",55)}),Us=Sn.get("k2")==="0"?null:new kr({len:$("k2len",66),th0:$("k2th",2.4),om:.075,warp:.3,swim:1.7,cx:-95,cy:235,rx:-$("k2rx",64),ry:$("k2ry",52),z0:$("k2z",222),tilt:-10,dip:16,order:52});window.KOI=Cn;var Gr=null,Hn=null,ut=null;if(Po&&!si){let i=`uniform sampler2D tG1,tG2,tG3,tC1,tC2,tC3;
float hid(vec2 suv,float Zv){float kd=ZREF/Zv;vec3 pa=plateAt(uFarGeo,suv);float o=pa.z<1e-4?1.:smoothstep(-.05,.015,kd/pa.z-1.);
  vec3 p1=plateAt(tG1,suv);o*=1.-texture2D(tC1,p1.xy).a*(1.-smoothstep(-.05,.015,kd/max(p1.z,1e-4)-1.));
  vec3 p2=plateAt(tG2,suv);o*=1.-texture2D(tC2,p2.xy).a*(1.-smoothstep(-.05,.015,kd/max(p2.z,1e-4)-1.));
  vec3 p3=plateAt(tG3,suv);o*=1.-texture2D(tC3,p3.xy).a*(1.-smoothstep(-.05,.015,kd/max(p3.z,1e-4)-1.));return o;}`,e={tG1:{value:un[1]},tG2:{value:un[2]},tG3:{value:un[3]},tC1:{value:Mn[1]},tC2:{value:Mn[2]},tC3:{value:Mn[3]}},t="varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",n=(fe,y,x,D)=>new it({uniforms:{...st,...e,...y},vertexShader:t,fragmentShader:fe,side:D||vt,transparent:!0,depthWrite:!1,depthTest:!1,blending:Vn,blendSrc:Rn,blendDst:Tn}),s=(fe,y,x,D,q)=>{let Y=new St;Y.setAttribute("position",new Ye(new Float32Array(fe.flatMap(Re=>[Re.x,Re.y,Re.z])),3)),Y.setAttribute("uv",new Ye(new Float32Array(y.flat()),2)),Y.setIndex(x);let se=new at(Y,D);return se.frustumCulled=!1,se.renderOrder=q,yt.add(se),se},r=(fe,y,x)=>new U(fe,y,x),o=$("vw",23),a=$("vh",31),l=$("va",18)*Math.PI/180,c=r($("vx",-50.6),$("vy",64.7),$("vz",43)),h=$("ph",25),d=$("pw",h*1.715*$("pst",.82)),f=$("py",2.5),m=7,g=o+2*m,_=r($("lx",-55),$("ly",79),$("lz",60)),p=r(Math.cos(l),Math.sin(l),0),u=r(-Math.sin(l),Math.cos(l),0),w=r(0,0,1),v=(fe,y)=>c.clone().addScaledVector(p,fe).addScaledVector(w,y),A=8,L=14,C=108,R=8*$("dsp",.6),Z=$("d0",27.6),M=(()=>{let fe=document.createElement("canvas");fe.width=A*8,fe.height=L*8;let y=fe.getContext("2d",{willReadFrequently:!0});y.imageSmoothingQuality="high",y.drawImage(Ec.image,0,0,fe.width,fe.height);let x=y.getImageData(0,0,fe.width,fe.height).data,D=new Float32Array(C);for(let q=0;q<C;q++){let Y=0;for(let se=0;se<8;se++)for(let Re=0;Re<8;Re++)Y+=x[(((q/A|0)*8+se)*fe.width+q%A*8+Re)*4];D[q]=Y/64/255}return D})(),b={tD:{value:Ec},uDan:{value:new rt(A,L,C,R)},uD0:{value:Z},uVeil:{value:new rt(g,a,d,h)},uBar:{value:o},uPy:{value:f},uHot:{value:new U},uPicL:{value:.13},uDGain:{value:$("dg",1)},uVG:{value:new rt($("vg",2.3),$("vgh",1),$("vma",.22),$("vml",.75))},uLens:{value:_},uFwd:{value:ii},uPl:{value:Array.from({length:5},()=>new U)},uPd:{value:new Float32Array(5)}},B=16;s([v(-o/2-B,-B*.6),v(o/2+B,-B*.6),v(o/2+B,a+B),v(-o/2-B,a+B)],[[0,0],[1,0],[1,1],[0,1]],[0,1,2,0,2,3],n(`varying vec2 vUv;varying vec3 vW;uniform vec4 uVeil;uniform float uPy,uPicL,uDGain,uBar;${ht}${i}
void main(){vec2 q=(vUv-.5)*vec2(uBar+${(2*B).toFixed(1)},uVeil.y+${(1.6*B).toFixed(1)})-vec2(0.,${(B*.2).toFixed(1)}-.08*uVeil.y);vec2 d=q/vec2(uBar*.7,uVeil.y*.5);float g=exp(-dot(d,d)*1.1);
  vec2 suv=gl_FragCoord.xy/uRes;float n=.7+.6*fbm(vW.xz*.06+vec2(uT*.03,-uT*.05));float o=hid(suv,1./gl_FragCoord.w);
  gl_FragColor=vec4(vec3(.32,.78,.9)*g*n*(.25+3.2*uPicL)*.2*uDGain*o,0.);}`,b),56);let te=[v(-o/2,0),v(o/2,0),v(o/2,a),v(-o/2,a)],pe=v(0,a/2);for(let fe=0;fe<4;fe++){let y=te[fe].clone().sub(_).cross(te[(fe+1)%4].clone().sub(_)).normalize();y.dot(pe.clone().sub(_))<0&&y.negate(),b.uPl.value[fe].copy(y),b.uPd.value[fe]=-y.dot(_)}{let fe=u.clone();fe.dot(_.clone().sub(c))<0&&fe.negate(),b.uPl.value[4].copy(fe),b.uPd.value[4]=-fe.dot(c)}s([_,...te],[[0,0],[0,0],[1,0],[1,1],[0,1]],[0,1,2,0,2,3,0,3,4,0,4,1,1,2,3,1,3,4],n(`varying vec3 vW;uniform vec3 uLens,uFwd,uPl[5];uniform float uPd[5],uPicL,uDGain;${ht}${i.split("float hid")[0]}
void main(){vec3 ro=cameraPosition,rd=normalize(vW-ro);float t0=0.,t1=1e5;
  for(int i=0;i<5;i++){float dn=dot(uPl[i],rd),d0=dot(uPl[i],ro)+uPd[i];if(dn>1e-6)t0=max(t0,-d0/dn);else if(dn<-1e-6)t1=min(t1,-d0/dn);else if(d0<0.)t1=-1.;}
  float len=t1-t0;if(len<=0.)discard;
  float cf=dot(rd,uFwd),Zi=t0*cf,Zo=t1*cf;vec2 suv=gl_FragCoord.xy/uRes;float vis=1.;
  vec3 pa=plateAt(uFarGeo,suv);if(pa.z>1e-4)vis*=clamp((ZREF/pa.z-Zi)/(Zo-Zi),0.,1.);
  vec3 p1=plateAt(tG1,suv);vis*=1.-texture2D(tC1,p1.xy).a*(1.-clamp((ZREF/max(p1.z,1e-4)-Zi)/(Zo-Zi),0.,1.));
  vec3 p2=plateAt(tG2,suv);vis*=1.-texture2D(tC2,p2.xy).a*(1.-clamp((ZREF/max(p2.z,1e-4)-Zi)/(Zo-Zi),0.,1.));
  vec3 p3=plateAt(tG3,suv);vis*=1.-texture2D(tC3,p3.xy).a*(1.-clamp((ZREF/max(p3.z,1e-4)-Zi)/(Zo-Zi),0.,1.));
  vec3 pm=ro+rd*(t0+t1)*.5;float dl=length(pm-uLens),n=.6+.8*n3(pm*.2+vec3(uT*.1,0.,-uT*.22));
  gl_FragColor=vec4(vec3(.5,.86,1.)*len/(dl*dl+5.)*n*(.35+2.6*uPicL)*.5*.75*uDGain*vis,0.);}`,b),57),s([v(-g/2,0),v(g/2,0),v(g/2,a),v(-g/2,a)],[[0,0],[1,0],[1,1],[0,1]],[0,1,2,0,2,3],n(`varying vec2 vUv;varying vec3 vW;uniform sampler2D tD;uniform vec4 uDan,uVeil;uniform vec3 uHot;uniform vec4 uVG;uniform float uPy,uDGain,uD0,uBar,uPicL;${ht}${i}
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
  gl_FragColor=vec4(col*o,clamp(M*(uVG.z+uVG.w*smoothstep(.02,.3,L)),0.,.92)*o);}`,b),58),s([_.clone().addScaledVector(Ht,-9).addScaledVector(qt,-9),_.clone().addScaledVector(Ht,9).addScaledVector(qt,-9),_.clone().addScaledVector(Ht,9).addScaledVector(qt,9),_.clone().addScaledVector(Ht,-9).addScaledVector(qt,9)],[[0,0],[1,0],[1,1],[0,1]],[0,1,2,0,2,3],n(`varying vec2 vUv;uniform float uPicL,uDGain;${ht}${i}
void main(){vec2 d=(vUv-.5)*2.;float r=length(d);float g=exp(-r*r*2600.)*5.+exp(-r*r*160.)*.7+exp(-r*7.)*.16+exp(-abs(d.y)*70.)*exp(-abs(d.x)*3.2)*.22;
  gl_FragColor=vec4(vec3(.8,.95,1.)*g*(.55+2.*uPicL)*(.9+.1*h11(floor(uT*16.)))*uDGain*hid(gl_FragCoord.xy/uRes,1./gl_FragCoord.w),0.);}`,b),59);let I=$("shn",900),O=6,W=$("shl",270),ne=$("shr",4.5),K=$("shs",11),X=new zn((window.SHOALPTS||[[-22,58,15],[0,54,13],[22,58,15],[30,72,19],[32,92,24],[54,110,28],[63,132,30],[50,166,34],[16,181,36],[-18,166,34],[-31,132,30],[-25,106,26],[-28,90,23],[-28,72,19]]).map(fe=>r(fe[0],fe[1],fe[2]+$("shlift",0))),!0,"centripetal");X.arcLengthDivisions=2400;let ae=1400,ue=X.getSpacedPoints(ae),Ee=X.getLength(),k=Ee*$("sh0",.36)-33*K;window.SHOALLEN=Ee;let ie=new An;{let fe=[],y=[];for(let x=0;x<=O;x++)if(fe.push(x/O-.5,-.5,0,x/O-.5,.5,0),x<O){let D=x*2;y.push(D,D+2,D+1,D+1,D+2,D+3)}ie.setAttribute("position",new Ye(new Float32Array(fe),3)),ie.setIndex(y)}let ye=new mt(new Float32Array(I*3),3),Le=new mt(new Float32Array(I*3),3),Ue=new mt(new Float32Array(I*4),4);ye.setUsage(Cs),Le.setUsage(Cs),ie.setAttribute("aP",ye),ie.setAttribute("aT",Le),ie.setAttribute("aD",Ue),ie.instanceCount=I;let Fe=(fe,y)=>{let x=Math.sin(fe*127.1+y*311.7)*43758.5453;return x-Math.floor(x)},Xe=Array.from({length:I},(fe,y)=>{let x=Fe(y,1)<.94?Math.pow((Fe(y,2)+Fe(y,3)+Fe(y,13))/3,1.15):Fe(y,2);x+=.03*Math.sin(25.1*x+1);let D=Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,x))),.55),q=Fe(y,4)*6.283,Y=Math.sqrt(Fe(y,5))*(.3+.7*D);return Ue.setXYZW(y,1+1.4*Math.pow(Fe(y,6),2),x*9+Fe(y,7)*1.2,.5+.5*Fe(y,8),Fe(y,9)),{d:x*W,a:Math.cos(q)*Y*ne*1.5,b:Math.sin(q)*Y*ne*.75,w:.15+.35*Fe(y,10),ph:Fe(y,11)*6.283,w2:.11+.2*Fe(y,12)}}),Be=new it({uniforms:{...st,...e,uCamUp:{value:qt},uSGain:{value:$("sg",1)}},side:vt,transparent:!0,depthWrite:!1,blending:Vn,blendSrc:Rn,blendDst:Tn,vertexShader:`attribute vec3 aP,aT;attribute vec4 aD;uniform vec3 uCamUp;uniform float uT;varying vec2 vQ;varying vec4 vD;
void main(){vec3 Vd=normalize(cameraPosition-aP),T=normalize(aT),B=cross(Vd,T);float bl=length(B);B=bl>1e-3?B/bl:vec3(0.,0.,1.);if(dot(B,uCamUp)<0.)B=-B;
  float x=position.x,tl=.5-x,wg=sin(x*6.+uT*(5.+4.*aD.w)+aD.y)*.075*tl*tl;                                    // the body swings, most at the tail
  vQ=vec2(x*2.,position.y*2.);vD=aD;gl_Position=projectionMatrix*viewMatrix*vec4(aP+T*(x*aD.x)+B*((position.y*.44+wg)*aD.x),1.);}`,fragmentShader:`varying vec2 vQ;varying vec4 vD;uniform float uSGain;${ht}${i}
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
  gl_FragColor=vec4(c*I,min(a,1.)*.08*o);}`}),$e=new at(ie,Be);$e.frustumCulled=!1,$e.renderOrder=57.5,yt.add($e);let N=r(),dt=r(),ze=r(),Ge=r(),Ie=r(),ot=(fe,y,x)=>{let D=(fe%Ee+Ee)%Ee/Ee*ae,q=Math.min(ae-1,Math.floor(D)),Y=D-q;y.copy(ue[q]).lerp(ue[q+1],Y);let se=(q+1)%ae,Re=(q+ae-1)%ae;x.copy(ue[q+1]).sub(ue[q]).multiplyScalar(1-Math.abs(Y-.5)).addScaledVector(ze.copy(ue[Y<.5?q:se+1]).sub(ue[Y<.5?Re:se]),Math.abs(Y-.5)).normalize()};Gr=(fe,y)=>{let x=_.clone().sub(y),D=c.clone().sub(y).dot(u)/x.dot(u),q=y.clone().addScaledVector(x,D),Y=q.clone().sub(c).dot(p)+g/2,se=q.z-c.z;b.uHot.value.set(Y,se,Y>0&&Y<g&&se>0&&se<a?1:0);let Re=fe*R+Z,Se=(Math.floor(Re)%C+C)%C,Ce=Re-Math.floor(Re),Ve=Ce*Ce*(3-2*Ce);b.uPicL.value=M[Se]*(1-Ve)+M[(Se+1)%C]*Ve;let Ze=k+fe*K;for(let re=0;re<I;re++){let G=Xe[re],j=Ze-G.d+3*Math.sin(fe*G.w2+G.ph);ot(j,N,dt);let le=ye.array,de=Le.array;Ge.set(dt.y,-dt.x,0).normalize(),Ie.crossVectors(dt,Ge);let ee=G.a+1.6*Math.sin(fe*G.w+G.ph),me=G.b+1.1*Math.sin(fe*G.w*1.31+G.ph*2);le[re*3]=N.x+Ge.x*ee+Ie.x*me,le[re*3+1]=N.y+Ge.y*ee+Ie.y*me,le[re*3+2]=N.z+Ge.z*ee+Ie.z*me,de[re*3]=dt.x,de[re*3+1]=dt.y,de[re*3+2]=dt.z}ye.needsUpdate=!0,Le.needsUpdate=!0}}if(si){let i=`uniform sampler2D tG1,tG2,tG3,tC1,tC2,tC3;
float hid(vec2 suv,float Zv){float kd=ZREF/Zv;vec3 pa=plateAt(uFarGeo,suv);float o=pa.z<1e-4?1.:smoothstep(-.05,.015,kd/pa.z-1.);
  vec3 p1=plateAt(tG1,suv);o*=1.-texture2D(tC1,p1.xy).a*(1.-smoothstep(-.05,.015,kd/max(p1.z,1e-4)-1.));
  vec3 p2=plateAt(tG2,suv);o*=1.-texture2D(tC2,p2.xy).a*(1.-smoothstep(-.05,.015,kd/max(p2.z,1e-4)-1.));
  vec3 p3=plateAt(tG3,suv);o*=1.-texture2D(tC3,p3.xy).a*(1.-smoothstep(-.05,.015,kd/max(p3.z,1e-4)-1.));return o;}`,e={tG1:{value:un[1]},tG2:{value:un[2]},tG3:{value:un[3]},tC1:{value:Mn[1]},tC2:{value:Mn[2]},tC3:{value:Mn[3]}},t="varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",n={transparent:!0,depthWrite:!1,blending:Vn,blendSrc:Rn,blendDst:Tn},s=(G,j,le)=>new it({uniforms:{...st,...e,...j},vertexShader:le||t,fragmentShader:G,side:vt,depthTest:!1,...n}),r=(G,j,le,de,ee)=>{let me=new St;me.setAttribute("position",new Ye(new Float32Array(G.flatMap(be=>[be.x,be.y,be.z])),3)),me.setAttribute("uv",new Ye(new Float32Array(j.flat()),2)),me.setIndex(le);let _e=new at(me,de);return _e.frustumCulled=!1,_e.renderOrder=ee,yt.add(_e),_e},o=(G,j,le)=>new U(G,j,le),a=(G,j)=>{let le=Math.sin(G*127.1+j*311.7)*43758.5453;return le-Math.floor(le)},l=$("vw",26),c=$("vh",31),h=$("va",18)*Math.PI/180,d=o($("vx",-50.6),$("vy",64.7),$("vz",43)),f=$("ph",46),m=f*640/448,g=$("py",.3),_=7,p=l+2*_,u=o($("lx",-47),$("ly",79),$("lz",58)),w=o(Math.cos(h),Math.sin(h),0),v=o(-Math.sin(h),Math.cos(h),0),A=o(0,0,1),L=(G,j,le)=>d.clone().addScaledVector(w,G).addScaledVector(A,j).addScaledVector(v,le||0),C=108,R=8*$("dsp",.6),Z=$("d0",0),M=5,b=$("vdeep",.15),B=(()=>{let G=new Float32Array(C);return[Tc,Ac].forEach((j,le)=>{let de=document.createElement("canvas");de.width=48,de.height=72;let ee=de.getContext("2d",{willReadFrequently:!0});ee.imageSmoothingQuality="high",ee.drawImage(j.image,0,0,48,72);let me=ee.getImageData(0,0,48,72).data;for(let _e=0;_e<54;_e++){let be=0;for(let Te=0;Te<8;Te++)for(let z=0;z<8;z++)be+=me[(((_e/6|0)*8+Te)*48+_e%6*8+z)*4];G[le*54+_e]=be/64/255}}),G})(),te={tDa:{value:Tc},tDb:{value:Ac},uDan:{value:new rt(C,R,Z,0)},uVeil:{value:new rt(p,c,m,f)},uBar:{value:l},uPy:{value:g},uPicL:{value:.1},uDGain:{value:$("dg",1)},uVG:{value:new rt($("vg",2.9),$("vgh",.7),$("vma",.2),$("vml",.9))},uRay:{value:new U($("rayb",1),$("rayf",.45),$("rayl",3))},uVB:{value:d},uVu:{value:w},uVn:{value:v},uLens:{value:u},uFwd:{value:ii},uPl:{value:Array.from({length:5},()=>new U)},uPd:{value:new Float32Array(5)}},pe=`uniform sampler2D tDa,tDb;uniform vec4 uDan,uVeil;uniform vec3 uVB,uVu,uVn,uLens;uniform float uPy;
vec2 cuv(vec2 p,float i){float k=mod(i,54.);return vec2((mod(k,6.)+p.x)/6.,1.-(floor(k/6.)+1.-p.y)/9.);}
float picG(vec2 p,float blur){float inb=step(0.,p.x)*step(p.x,1.)*step(0.,p.y)*step(p.y,1.);p=clamp(p,.003,.997);vec2 gx=dFdx(p)/vec2(6.,9.)*blur,gy=dFdy(p)/vec2(6.,9.)*blur;
  float f=uT*uDan.y+uDan.z,i0=mod(floor(f),uDan.x),i1=mod(i0+1.,uDan.x),w=fract(f);w=w*w*(3.-2.*w);
  float a=i0<53.5?textureGrad(tDa,cuv(p,i0),gx,gy).r:textureGrad(tDb,cuv(p,i0),gx,gy).r,b=i1<53.5?textureGrad(tDa,cuv(p,i1),gx,gy).r:textureGrad(tDb,cuv(p,i1),gx,gy).r;return mix(a,b,w)*inb;}
float picL(vec2 p,float lod){float inb=step(0.,p.x)*step(p.x,1.)*step(0.,p.y)*step(p.y,1.);p=clamp(p,.02,.98);
  float f=uT*uDan.y+uDan.z,i0=mod(floor(f),uDan.x),i1=mod(i0+1.,uDan.x),w=fract(f);w=w*w*(3.-2.*w);
  float a=i0<53.5?textureLod(tDa,cuv(p,i0),lod).r:textureLod(tDb,cuv(p,i0),lod).r,b=i1<53.5?textureLod(tDa,cuv(p,i1),lod).r:textureLod(tDb,cuv(p,i1),lod).r;return mix(a,b,w)*inb;}
vec2 onFilm(vec3 X){vec3 d=X-uLens;vec3 F=uLens+d*(dot(uVB-uLens,uVn)/dot(d,uVn));return vec2(dot(F-uVB,uVu)/uVeil.z+.5,(F.z-uVB.z-uPy)/uVeil.w);}          // where the light that reaches X left the film: straight lines from the lamp`,I=16;r([L(-l/2-I,-I*.6),L(l/2+I,-I*.6),L(l/2+I,c+I),L(-l/2-I,c+I)],[[0,0],[1,0],[1,1],[0,1]],[0,1,2,0,2,3],s(`varying vec2 vUv;varying vec3 vW;uniform float uPicL,uDGain,uBar;${ht}${i}uniform vec4 uVeil;
void main(){vec2 q=(vUv-.5)*vec2(uBar+${(2*I).toFixed(1)},uVeil.y+${(1.6*I).toFixed(1)})-vec2(0.,${(I*.2).toFixed(1)}-.08*uVeil.y);vec2 d=q/vec2(uBar*.7,uVeil.y*.5);float g=exp(-dot(d,d)*1.1);
  vec2 suv=gl_FragCoord.xy/uRes;float n=.7+.6*fbm(vW.xz*.06+vec2(uT*.03,-uT*.05));float o=hid(suv,1./gl_FragCoord.w);
  gl_FragColor=vec4(vec3(.32,.78,.9)*g*n*(.25+3.2*uPicL)*.2*uDGain*o,0.);}`,te),56);let O=$("rext",2.5),W=[L(-m/2,g),L(m/2,g),L(m/2,g+f),L(-m/2,g+f)],ne=W.map(G=>u.clone().addScaledVector(G.clone().sub(u),O)),K=L(0,g+f/2);for(let G=0;G<4;G++){let j=W[G].clone().sub(u).cross(W[(G+1)%4].clone().sub(u)).normalize();j.dot(K.clone().sub(u))<0&&j.negate(),te.uPl.value[G].copy(j),te.uPd.value[G]=-j.dot(u)}{let G=v.clone();G.dot(u.clone().sub(d))<0&&G.negate(),te.uPl.value[4].copy(G),te.uPd.value[4]=-G.dot(ne[0])}r([u,...ne],[[0,0],[0,0],[1,0],[1,1],[0,1]],[0,1,2,0,2,3,0,3,4,0,4,1,1,2,3,1,3,4],s(`varying vec3 vW;uniform vec3 uFwd,uPl[5],uRay;uniform float uPd[5],uDGain;${ht}${i.split("float hid")[0]}${pe}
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
  gl_FragColor=vec4(vec3(.5,.86,1.)*acc*(t1-t0)/14.*.05*uDGain,0.);}`,te),57);for(let G=0;G<M;G++){let j=(.5-G/(M-1))*b;r([L(-p/2,0,j),L(p/2,0,j),L(p/2,c,j),L(-p/2,c,j)],[[0,0],[1,0],[1,1],[0,1]],[0,1,2,0,2,3],s(`varying vec2 vUv;varying vec3 vW;uniform vec4 uVG;uniform float uDGain,uBar,uPicL,uLay;${ht}${i}${pe}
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
  vec3 vd=normalize(vW-cameraPosition);float sl=${(b/(M-1)).toFixed(3)}/max(abs(dot(vd,uVn)),.2);vec2 pw=(vec2(s2,s1)-.5)*.004,p=onFilm(vW)+pw;float L=0.;
  for(int q=0;q<3;q++)L+=picG(onFilm(vW+vd*((float(q)-1.)/3.*sl))+pw,1.+1.2*dn*dn);L=pow(L/3.,1.5);float Lg=picL(p,4.5);          // (the power opens the silk up: its folds and the places where it lies double stand out from the single sheer layer)
  vec3 e=cameraPosition,de=uLens-e;vec3 hp=e+de*(dot(vW-e,uVn)/dot(de,uVn));float r=length(vW-hp),fl=.93+.07*h11(floor(uT*16.));       // where the eye looks straight at the lamp through this sheet
  vec3 tint=mix(mix(vec3(.10,.74,.92),vec3(.26,.58,1.),.5+.5*sin(uT*.07+y*.05)),vec3(.92,1.,1.),smoothstep(.22,.8,L));          // sheer silk is teal to blue; her body and the folds where the silk lies double are white light
  vec3 col=(tint*L+vec3(.2,.62,.8)*Lg*.12)*M*(uVG.x+uVG.y*exp(-r*.14))*fl*mix(1.15,.8,smoothstep(.06,.22,uPicL));
  col+=vec3(.72,.94,1.)*M*step(r,40.)*(exp(-r*r*.6)*.55+exp(-r*.7)*.14)*fl;                                       // the lamp glares through
  vec2 suv=gl_FragCoord.xy/uRes;float Zv=1./gl_FragCoord.w;col+=fogCol(.5+(suv-.5)*uCov)*M*.16;
  float fg=1.-exp(-max(Zv-28.,0.)*.009);col*=(1.-.4*fg)*uDGain;col=1.08*(1.-exp(-col*.9));float o=hid(suv,Zv);
  float A=clamp(M*(uVG.z+uVG.w*smoothstep(.02,.3,L)),0.,.96),al=1.-pow(1.-A,1./${M.toFixed(1)});
  gl_FragColor=vec4(col*al/max(A,.001)*o,al*o);}`,{...te,uLay:{value:G}}),58+G*.05)}r([u.clone().addScaledVector(Ht,-9).addScaledVector(qt,-9),u.clone().addScaledVector(Ht,9).addScaledVector(qt,-9),u.clone().addScaledVector(Ht,9).addScaledVector(qt,9),u.clone().addScaledVector(Ht,-9).addScaledVector(qt,9)],[[0,0],[1,0],[1,1],[0,1]],[0,1,2,0,2,3],s(`varying vec2 vUv;uniform float uPicL,uDGain;${ht}${i}
void main(){vec2 d=(vUv-.5)*2.;float r=length(d);float g=exp(-r*r*2600.)*4.+exp(-r*r*160.)*.4+exp(-r*7.)*.08+exp(-abs(d.y)*70.)*exp(-abs(d.x)*3.2)*.16;
  gl_FragColor=vec4(vec3(.8,.95,1.)*g*(.55+2.*uPicL)*(.93+.07*h11(floor(uT*16.)))*uDGain*hid(gl_FragCoord.xy/uRes,1./gl_FragCoord.w),0.);}`,te),59);let X=$("shn",720),ae=$("shl",270),ue=$("shr",4.5),Ee=$("shs",10),k=new zn((window.SHOALPTS||[[-22,58,15],[0,54,13],[22,58,15],[30,72,19],[32,92,24],[54,110,28],[63,132,30],[50,166,34],[16,181,36],[-18,166,34],[-31,132,30],[-25,106,26],[-28,90,23],[-28,72,19]]).map(G=>o(G[0],G[1],G[2]+$("shlift",0))),!0,"centripetal");k.arcLengthDivisions=2400;let ie=1400,ye=k.getSpacedPoints(ie),Le=k.getLength(),Ue=Le*$("sh0",.36)-33*Ee,Fe=G=>{let j=[],le=[],de=[],ee=[],me=[],_e=(J,H,he,ce,He)=>(j.push(...J),le.push(...H),de.push(he),ee.push(ce,He),j.length/3-1),be=(J,H,he)=>{let ce=j.length/3;for(let He=0;He<=J;He++)for(let Ne=0;Ne<=H;Ne++)he(He/J,Ne/H);for(let He=0;He<J;He++)for(let Ne=0;Ne<H;Ne++){let et=ce+He*(H+1)+Ne;me.push(et,et+H+1,et+1,et+1,et+H+1,et+H+2)}},Te=J=>.028+.1*Math.pow(Math.sin(Math.PI*Math.pow(J,.6)),.9),z=J=>Te(J)*.8;if(!G)be(13,10,(J,H)=>{let he=H*6.2832,ce=Math.cos(he),He=Math.sin(he),Ne=[0,ce/z(J),He/Te(J)],et=Math.hypot(Ne[1],Ne[2]);_e([.5-.8*J,z(J)*ce,Te(J)*He*(He>0?1:.85)],[0,Ne[1]/et,Ne[2]/et],0,J,H)});else{be(8,6,(J,H)=>{let he=(H-.5)*1.25,ce=.3+.4*Math.pow(Math.abs(2*H-1),.7);_e([-.3-ce*J*Math.cos(he),0,ce*J*Math.sin(he)],[0,1,0],1,J,H)}),be(6,2,(J,H)=>{let he=.2-.38*J,ce=(.5-he)/.8;_e([he-.09*H,0,Te(ce)*.95+.14*H*(.35+.65*Math.sin(Math.PI*J))],[0,1,0],2,H,J)});for(let J of[-1,1])be(4,3,(H,he)=>_e([.25-H*(.42-.12*(he-.5)),J*(.07+H*(.3+.18*(he-.5))),-.04-H*(.1+.04*(he-.5))],[0,0,1],3,H,he))}let E=new An;return E.setAttribute("position",new Ye(new Float32Array(j),3)),E.setAttribute("normal",new Ye(new Float32Array(le),3)),E.setAttribute("aPart",new Ye(new Float32Array(de),1)),E.setAttribute("aFin",new Ye(new Float32Array(ee),2)),E.setIndex(me),E},Xe=new mt(new Float32Array(X*3),3),Be=new mt(new Float32Array(X*4),4),$e=new mt(new Float32Array(X*4),4);Xe.setUsage(Cs),Be.setUsage(Cs);let N=G=>Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,G))),.55),dt=Array.from({length:X},(G,j)=>{let le=a(j,1)<.94?(a(j,2)+a(j,3))/2:a(j,2);le+=.03*Math.sin(25.1*le+1);let de=N(le),ee=a(j,4)*6.283,me=Math.sqrt(a(j,5))*(.35+.65*de);return $e.setXYZW(j,1.5+1.7*Math.pow(a(j,6),2),le*9+a(j,7)*1.2,.55+.45*a(j,8),a(j,9)),{d:le*ae,a:Math.cos(ee)*me*ue*1.4,b:Math.sin(ee)*me*ue*.75,w:.15+.35*a(j,10),ph:a(j,11)*6.283,w2:.11+.2*a(j,12)}}),ze=`uniform float uT;attribute vec3 aP;attribute vec4 aT,aD;attribute float aPart;attribute vec2 aFin;varying vec3 vN,vW,vL;varying vec2 vFin;varying float vPart;varying vec4 vD;
void main(){vec3 p=position;float x=p.x,sw=uT*(3.6+2.4*aD.w)+aD.y*7.;
  float amp=.01+.1*pow(clamp(.5-x,0.,1.4),2.);p.y+=amp*sin(x*7.+sw)*(aPart>2.5?.3:1.);                         // it swims: a wave runs down the body and grows toward the tail
  if(aPart>.5&&aPart<1.5)p.y+=.09*aFin.x*aFin.x*sin(x*9.+sw-1.7);                                              // the sheer end of the tail trails after it
  if(aPart>2.5){float fl=sin(sw*.45+sign(position.y)*.7);p.z+=aFin.x*.09*fl;p.y+=sign(position.y)*aFin.x*.04*fl;}  // the side fins row
  vec3 f=normalize(aT.xyz),r=normalize(cross(vec3(0.,0.,1.),f)),u=cross(f,r);float cr=cos(aT.w),sr=sin(aT.w);vec3 r2=r*cr+u*sr,u2=u*cr-r*sr;   // it points where it goes and leans into the turn
  vW=aP+(f*p.x+r2*p.y+u2*p.z)*aD.x;vN=f*normal.x+r2*normal.y+u2*normal.z;vL=position;vPart=aPart;vFin=aFin;vD=aD;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,Ge=`varying vec3 vN,vW,vL;varying vec2 vFin;varying float vPart;varying vec4 vD;uniform float uSGain;${ht}${i}
void main(){vec3 Vd=normalize(cameraPosition-vW),N=normalize(vN);float ndv=min(abs(dot(N,Vd)),1.),fr=pow(1.-ndv,1.5);vec3 cold=mix(vec3(.08,.6,1.),vec3(.62,.95,1.),vD.w*vD.w),c;float a;
  if(vPart<.5){float pt=smoothstep(.5,.6,n3(vec3(vL.x*4.5+vD.y*3.,vL.y*4.,vL.z*5.+vD.w*19.)))*smoothstep(-.05,.03,vL.z);                 // where the big koi is red, these are white light
    float sc=1.,eye=smoothstep(.03,.014,length(vec3(vL.x-.4,abs(vL.y)-.055,vL.z-.02)));
    c=cold*(.5+1.*fr)*sc+vec3(.8,.95,1.)*pt*(.45+.3*fr)+vec3(1.)*eye*1.4;a=(.5+.4*fr+.2*pt)*smoothstep(0.,.3,ndv);}                 // (it fades out where its surface turns away from the eye: a soft outline, no jagged pixels)
  else{float rays=.5+.5*smoothstep(.15,.85,abs(fract(vFin.y*(vPart<1.5?11.:7.)+.4*vFin.x)-.5)*2.),edge=smoothstep(.7,1.,vFin.x);
    float eb=min(min(vFin.y,1.-vFin.y),1.-vFin.x);c=cold*(.3+.5*rays+.5*edge)*(1.-.3*vFin.x);a=(.26+.2*rays+.25*edge)*(1.-.45*vFin.x*vFin.x)*smoothstep(0.,max(fwidth(eb)*2.,.05),eb);}
  vec2 suv=gl_FragCoord.xy/uRes;float Zv=1./gl_FragCoord.w,fg=1.-exp(-max(Zv-45.,0.)*.0065),o=hid(suv,Zv);
  float I=vD.z*(.72+.4*pow(.5+.5*sin(vD.y*2.2-uT*1.7),4.))*(1.-.55*fg)*.85*uSGain;                              // a flash runs down the ribbon as the fish turn
  c=mix(c,fogCol(.5+(suv-.5)*uCov),.35*fg);a*=o;if(a<.01)discard;
  gl_FragColor=vec4(c*I*a,a*(vPart<.5?.42:.2));}`;for(let G of[0,1]){let j=Fe(G);j.setAttribute("aP",Xe),j.setAttribute("aT",Be),j.setAttribute("aD",$e),j.instanceCount=X;let le=new at(j,new it({uniforms:{...st,...e,uSGain:{value:$("sg",1)}},vertexShader:ze,fragmentShader:Ge,side:vt,...n,depthTest:!0,depthWrite:!G}));le.frustumCulled=!1,le.renderOrder=57.4+G*.2,yt.add(le)}let Ie=o(),ot=o(),fe=o(),y=o(),x=o(),D=o(),q=o(),Y=o(),se=(G,j,le)=>{let de=(G%Le+Le)%Le/Le*ie,ee=Math.min(ie-1,Math.floor(de)),me=de-ee;j.copy(ye[ee]).lerp(ye[ee+1],me);let _e=(ee+1)%ie,be=(ee+ie-1)%ie;le.copy(ye[ee+1]).sub(ye[ee]).multiplyScalar(1-Math.abs(me-.5)).addScaledVector(fe.copy(ye[me<.5?ee:_e+1]).sub(ye[me<.5?be:_e]),Math.abs(me-.5)).normalize()},Re=(G,j,le,de,ee)=>{let me=Ue+de*Ee-G;se(me,Ie,ot),y.set(ot.y,-ot.x,0).normalize(),x.crossVectors(ot,y);let _e=2.6*Math.sin(.045*me-.5*de)+1.2*Math.sin(.11*me+.33*de+1.3),be=1.4*Math.sin(.06*me-.41*de+.7);return ee.copy(Ie).addScaledVector(y,j+_e).addScaledVector(x,le+be)},Se=(G,j,le)=>Re(G.d-3*Math.sin(j*G.w2+G.ph),G.a+1.6*Math.sin(j*G.w+G.ph),G.b+1.1*Math.sin(j*G.w*1.31+G.ph*2),j,le),Ce={uWind:{value:new qe(hn.wind[0],hn.wind[1])},uSway:{value:$("sway",1)},uWGain:{value:$("wg",1)},uWc:{value:o(...hn.c)}},Ve=`uniform vec2 uWind;uniform float uSway;
vec3 strandPos(vec3 root,float L,float d,vec2 k,float ph){float u=d/max(L,.1);vec2 off=k*pow(d,1.6);                       // how it hangs: nearly straight down, held a little to one side
  float g=.6*sin(uT*.42+root.x*.21+root.y*.16)+.4*sin(uT*.19+root.y*.33+1.7),w0=2.6/sqrt(L+1.);                          // gusts cross the tree; a long string swings slowly
  off+=(uWind*(g*.9+.45*sin(uT*w0+ph))+vec2(-uWind.y,uWind.x)*.5*sin(uT*w0*1.31+ph*2.3))*uSway*d*(.35+.65*u)*.06;
  return root+vec3(off,-d+dot(off,off)/(2.*max(d,.5)));}`,Ze=hn.col.map(G=>new U(...G));{let G=hn.s.reduce((De,ke)=>De+ke.length-9,0)+hn.w.length,j=new Float32Array(G*3),le=new Float32Array(G*4),de=new Float32Array(G*4),ee=0;for(let De of hn.s)for(let ke=9;ke<De.length;ke++,ee++){j.set([De[0],De[1],De[2]],ee*3),le.set([De[3],De[ke],De[4],De[5]],ee*4);let gt=Ze[De[7]];de.set([De[6],De[7],De[8]*(.3+1.5*Math.pow(a(ee,3),3)),a(ee,1)],ee*4)}for(let De of hn.w)j.set([De[0],De[1],De[2]],ee*3),le.set([1,0,0,0],ee*4),de.set([0,De[3],.8,a(ee,1)],ee*4),ee++;let me=new An;me.setAttribute("position",new Ye(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),me.setIndex([0,1,2,0,2,3]),me.setAttribute("aRoot",new mt(j,3)),me.setAttribute("aS",new mt(le,4)),me.setAttribute("aQ",new mt(de,4)),me.instanceCount=G;let _e=new at(me,s(`varying vec2 vQ;varying vec4 vC;varying float vI;uniform float uWGain;uniform vec3 uWcol[3];${ht}${i}
void main(){float r2=dot(vQ,vQ),g=exp(-r2*1.15)+.03*exp(-sqrt(r2)*1.2);if(g<.004)discard;vec2 suv=gl_FragCoord.xy/uRes;float Zv=1./gl_FragCoord.w,fg=1.-exp(-max(Zv-45.,0.)*.0065);
  vec3 c=mix(uWcol[int(vC.y+.5)],vec3(1.),.35*exp(-r2*3.));float tw=.8+.2*sin(uT*(1.2+2.2*vC.w)+vC.w*40.);                // each lamp flickers a little, at its own pace
  gl_FragColor=vec4(c*g*vI*vC.z*tw*(1.-.45*fg)*1.1*uWGain*hid(suv,Zv),0.);}`,{...Ce,uWcol:{value:Ze}},`attribute vec3 aRoot;attribute vec4 aS,aQ;varying vec2 vQ;varying vec4 vC;varying float vI;${ht.split("vec3 air(")[0]}${Ve}
void main(){vec4 mv=viewMatrix*vec4(strandPos(aRoot,aS.x,aS.y,aS.zw,aQ.x),1.);float px=-mv.z*2./(projectionMatrix[1][1]*uRes.y),s=.08,se=max(s,.85*px);           // never smaller than a pixel: a lamp too small to see is drawn a pixel wide and that much dimmer
  vI=s*s/(se*se);vQ=position.xy*4.5;vC=aQ;mv.xy+=position.xy*se*4.5;gl_Position=projectionMatrix*mv;}`));_e.frustumCulled=!1,_e.renderOrder=57.9,yt.add(_e);let be=12,Te=[],z=[];for(let De=0;De<=be;De++)if(Te.push(De/be,-1,0,De/be,1,0),De<be){let ke=De*2;z.push(ke,ke+2,ke+1,ke+1,ke+2,ke+3)}let E=hn.s.length,J=new Float32Array(E*3),H=new Float32Array(E*4),he=new Float32Array(E*4);hn.s.forEach((De,ke)=>{J.set([De[0],De[1],De[2]],ke*3),H.set([De[3],0,De[4],De[5]],ke*4),he.set([De[6],De[7],De[8],0],ke*4)});let ce=new An;ce.setAttribute("position",new Ye(new Float32Array(Te),3)),ce.setIndex(z),ce.setAttribute("aRoot",new mt(J,3)),ce.setAttribute("aS",new mt(H,4)),ce.setAttribute("aQ",new mt(he,4)),ce.instanceCount=E;let He=new at(ce,s(`varying vec2 vQ;varying vec4 vC;varying float vI;uniform float uWGain;uniform vec3 uWcol[3];${ht}${i}
void main(){vec2 suv=gl_FragCoord.xy/uRes;float Zv=1./gl_FragCoord.w;gl_FragColor=vec4(uWcol[int(vC.y+.5)]*(1.-vQ.y*vQ.y)*vI*vC.z*.28*uWGain*(1.-.4*(1.-exp(-max(Zv-45.,0.)*.0065)))*hid(suv,Zv),0.);}`,{...Ce,uWcol:{value:Ze}},`attribute vec3 aRoot;attribute vec4 aS,aQ;varying vec2 vQ;varying vec4 vC;varying float vI;${ht.split("vec3 air(")[0]}${Ve}
void main(){vec4 mv=viewMatrix*vec4(strandPos(aRoot,aS.x,position.x*aS.x,aS.zw,aQ.x),1.);float px=-mv.z*2./(projectionMatrix[1][1]*uRes.y),hw=max(.035,.7*px);vI=.035/hw;vQ=position.xy;vC=aQ;mv.x+=position.y*hw;gl_Position=projectionMatrix*mv;}`));He.frustumCulled=!1,He.renderOrder=57.85,yt.add(He);let Ne=o(...hn.c),et=hn.R+9;r([[-1,-1.25],[1,-1.25],[1,.75],[-1,.75]].map(([De,ke])=>Ne.clone().addScaledVector(Ht,De*et).addScaledVector(qt,ke*et)),[[0,0],[1,0],[1,1],[0,1]],[0,1,2,0,2,3],s(`varying vec2 vUv;varying vec3 vW;uniform float uWGain;${ht}${i}
void main(){vec2 d=(vUv-vec2(.5,.6))*vec2(2.,2.3);float g=exp(-dot(d,d)*2.6),n=.65+.7*fbm(vW.xz*.07+vec2(uT*.025,-uT*.04));gl_FragColor=vec4(vec3(.42,.8,.95)*g*n*.08*uWGain*hid(gl_FragCoord.xy/uRes,1./gl_FragCoord.w),0.);}`,Ce),57.8)}let re=Array.from({length:8},(G,j)=>(j+.5)/8);if(Gr=(G,j)=>{let le=G*R+Z,de=(Math.floor(le)%C+C)%C,ee=le-Math.floor(le),me=ee*ee*(3-2*ee);te.uPicL.value=B[de]*(1-me)+B[(de+1)%C]*me;let _e=Xe.array,be=Be.array,Te=.3;for(let z=0;z<X;z++){let E=dt[z];Se(E,G,D),Se(E,G+Te,q),Se(E,G+2*Te,Y),Y.sub(q).normalize(),q.sub(D).normalize();let J=Math.max(-.7,Math.min(.7,-(q.x*Y.y-q.y*Y.x)/Te*1.6));if(ut&&z<ut.n){let H=Math.min(1,Math.max(0,ut.k*1.7-.7*a(z,21)));H=H*H*(3-2*H),Y.set(ut.p[z*3],ut.p[z*3+1],ut.p[z*3+2]).addScaledVector(Ht,.3*Math.sin(G*(.8+E.w)+E.ph)).addScaledVector(qt,.2*Math.sin(G*(.6+E.w2)+E.ph*2)),D.lerp(Y,H),q.lerp(fe.copy(Ht).multiplyScalar(a(z,22)<.5?-.55:.55).addScaledVector(qt,.1).addScaledVector(ii,-.8),H).normalize(),J*=1-H;let he=$e.array,ce=ut.d0||(ut.d0=he.slice());he[z*4]=ce[z*4]*(1-ut.small*H),he[z*4+2]=ce[z*4+2]+(ut.bright-ce[z*4+2])*H}_e[z*3]=D.x,_e[z*3+1]=D.y,_e[z*3+2]=D.z,be[z*4]=q.x,be[z*4+1]=q.y,be[z*4+2]=q.z,be[z*4+3]=J}Xe.needsUpdate=!0,Be.needsUpdate=!0,ut&&($e.needsUpdate=!0);for(let z=0;z<8;z++)Re(re[z]*ae,0,0,G,D).applyMatrix4(Ro),st.uSL.value[z].set(D.x,D.y,D.z,N(re[z])*Cn.uOp.value)},Nc){let G=(P,T,Q)=>Ti.clone().addScaledVector(Ht,P*Q).addScaledVector(qt,T*Q).addScaledVector(ii,Q),j=(P,T)=>{let Q=new zn(P.map(xe=>G(...xe)),!1,"centripetal"),oe=Q.getLength(),ge=Math.ceil(oe/2);return{P:Q.getSpacedPoints(ge),len:oe,d:oe/ge,col:new U(...T)}},le=(P,T,Q,oe)=>{let ge=Math.min(P.P.length-1.001,Math.max(0,T/P.d)),xe=Math.floor(ge);return Q.copy(P.P[xe]).lerp(P.P[xe+1],ge-xe),oe&&oe.copy(P.P[xe+1]).sub(P.P[xe]).normalize(),Q},de=[j([[-1.45,.52,560],[-.8,.44,470],[-.4,.37,430],[0,.3,410],[.4,.24,400],[.8,.17,410],[1.45,.05,470]],[.2,1,.72]),j([[1.5,.27,330],[.78,.2,270],[.42,.12,250],[.1,.06,240],[-.25,.02,235],[-.6,-.02,225],[-1.45,-.12,215]],[.8,.3,1]),j([[-1.5,-.413,150],[-.9,-.349,118],[-.45,-.301,102],[-.1,-.28,96],[.2,-.2835,97],[.5,-.3145,106],[.9,-.372,128],[1.5,-.44,170]],[1,.6,.14])],ee=`varying vec2 vUv;varying float vC;uniform vec3 uCol;${ht}${i}
void main(){float v=abs(vUv.y),core=smoothstep(vC*1.7,vC*.5,v),halo=(1.-v)*(1.-v),pulse=pow(.5+.5*sin(vUv.x*.045-uT*2.2),10.);
  float Zv=1./gl_FragCoord.w,fa=exp(-Zv*.0021),o=hid(gl_FragCoord.xy/uRes,Zv);
  gl_FragColor=vec4((uCol*(core*(.5+1.3*pulse)+halo*(.08+.3*pulse))+vec3(1.)*core*pulse*.5)*fa*o,0.);}`,me="varying vec2 vUv;varying float vC;attribute float aC;void main(){vUv=uv;vC=aC;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",_e=o(),be=o(),Te=o(),z=o(),E=o(0,0,1);for(let P of de){let T=P.P.length,Q=new Float32Array(T*6),oe=new Float32Array(T*4),ge=new Float32Array(T*2),xe=[];for(let we=0;we<T;we++){let Oe=P.P[we];_e.copy(P.P[Math.min(T-1,we+1)]).sub(P.P[Math.max(0,we-1)]).normalize(),be.copy(Oe).sub(Ti);let Qe=be.dot(ii),nt=Math.max(1.1,4.5*Qe/960);Te.crossVectors(_e,be).normalize();for(let je=0;je<2;je++){let We=we*2+je,Pe=je?1:-1;Q[We*3]=Oe.x+Te.x*nt*Pe,Q[We*3+1]=Oe.y+Te.y*nt*Pe,Q[We*3+2]=Oe.z+Te.z*nt*Pe,oe[We*2]=we*P.d,oe[We*2+1]=Pe,ge[We]=Math.max(.22,1.1*Qe/960)/nt}if(we<T-1){let je=we*2;xe.push(je,je+2,je+1,je+1,je+2,je+3)}}let ve=new St;ve.setAttribute("position",new Ye(Q,3)),ve.setAttribute("uv",new Ye(oe,2)),ve.setAttribute("aC",new Ye(ge,1)),ve.setIndex(xe);let Ae=new at(ve,new it({uniforms:{...st,...e,uCol:{value:P.col}},vertexShader:me,fragmentShader:ee,side:vt,...n,depthTest:!0}));Ae.frustumCulled=!1,Ae.renderOrder=56,yt.add(Ae)}let J=[[-.4,0],[-.5,.18],[-.5,.42],[-.47,.72],[-.3,1],[.3,1],[.47,.72],[.5,.42],[.5,.18],[.4,0],[-.4,0]],H=`varying vec2 vUv;varying vec3 vW;uniform vec3 uCol;uniform float uLen,uCar,uSeed;${ht}${i}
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
  float fa=exp(-Zv*.0024);gl_FragColor=vec4((mix(fc,body,fa)+em*mix(.5,1.,fa))*o,o);}`,he=(P,T)=>{let Q=0,oe=1e9;return P.P.forEach((ge,xe)=>{be.copy(ge).sub(Ti);let ve=Math.abs(be.dot(Ht)/be.dot(ii)-T);ve<oe&&(oe=ve,Q=xe)}),Q*P.d},ce=(P,T)=>{let Q=T.cars*T.car,oe=Math.round(Q/3),ge=new St,xe=new Float32Array((oe+1)*33),ve=new Float32Array((oe+1)*22),Ae=[];for(let nt=0;nt<=oe;nt++)for(let je=0;je<11;je++){let We=nt*11+je;ve[We*2]=nt/oe*Q,ve[We*2+1]=je/10,nt<oe&&je<10&&Ae.push(We,We+11,We+1,We+1,We+11,We+12)}ge.setAttribute("position",new Ye(xe,3)),ge.setAttribute("uv",new Ye(ve,2)),ge.setIndex(Ae);let we=new at(ge,new it({uniforms:{...st,...e,uCol:{value:P.col},uLen:{value:Q},uCar:{value:T.car},uSeed:{value:T.seed||0}},vertexShader:t,fragmentShader:H,side:vt,...n,depthTest:!0,depthWrite:!0}));we.frustumCulled=!1,we.renderOrder=56.5,yt.add(we);let Oe={L:P,g:ge,pos:xe,NS:oe,len:Q,...T},Qe=he(P,T.at);return Oe.off=(T.dir>0?Qe+Q/2:P.len-Qe+Q/2)-33*T.v,Oe},He=[ce(de[0],{cars:9,car:26,v:58,dir:1,at:-.55,gap:300,w:6,h:7,seed:1}),ce(de[1],{cars:5,car:22,v:40,dir:-1,at:-.35,gap:200,w:3.7,h:4.3,seed:2}),ce(de[2],{cars:3,car:18,v:24,dir:1,at:.02,gap:250,w:3.4,h:3.9,seed:3})];Hn=P=>{for(let T of He){let Q=T.L,oe=Q.len+T.len+T.gap,ge=((P*T.v+T.off)%oe+oe)%oe,xe=T.dir>0?ge:Q.len-ge,ve=T.pos;for(let Ae=0;Ae<=T.NS;Ae++){let we=Ae/T.NS*T.len,Oe=Math.min(we,T.len-we);le(Q,xe-T.dir*we,_e,be),T.dir<0&&be.negate(),Te.crossVectors(be,E).normalize(),z.crossVectors(Te,be);let Qe=.45+.55*kn(Oe,0,7),nt=.3+.7*kn(Oe,0,12);for(let je=0;je<11;je++){let We=J[je][0]*T.w*Qe,Pe=.9+J[je][1]*T.h*nt,rn=(Ae*11+je)*3;ve[rn]=_e.x+Te.x*We+z.x*Pe,ve[rn+1]=_e.y+Te.y*We+z.y*Pe,ve[rn+2]=_e.z+Te.z*We+z.z*Pe}}T.g.attributes.position.needsUpdate=!0}};let Ne=P=>{let T=new zn(P.map(Q=>G(...Q)),!1,"centripetal");return{c:T,len:T.getLength()}},et=[[Ne([[-.62,.6,150],[-.44,.42,250],[-.31,.31,420],[-.23,.25,760]]),64,34],[Ne([[.8,.6,160],[.64,.43,270],[.53,.34,450],[.47,.29,800]]),64,30],[Ne([[-1.5,.3,720],[-.5,.36,650],[.3,.41,630],[1.5,.5,700]]),80,50],[Ne([[1.5,0,300],[.62,.1,335],[0,.2,385],[-.6,.27,410],[-1.5,.31,450]]),60,38],[Ne([[-1.5,.08,190],[-.8,.13,205],[-.2,.2,230],[.3,.3,280],[.6,.42,380],[.75,.5,600]]),56,28]],De=et.reduce((P,T)=>P+T[1],0),ke=new mt(new Float32Array(De*4),4),gt=new mt(new Float32Array(De*3),3),Mt=new mt(new Float32Array(De*3),3);{let P=new An;P.setAttribute("position",new Ye(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),P.setIndex([0,1,2,0,2,3]),P.setAttribute("aP",ke),P.setAttribute("aC",gt),P.setAttribute("aT",Mt),P.instanceCount=De;let T=[[1,.2,.6],[.3,1,.5],[.2,.9,1],[.7,.35,1]],Q=0;et.forEach((ge,xe)=>{for(let ve=0;ve<ge[1];ve++,Q++)gt.array.set(a(ve,xe+3)<.16?T[Math.floor(a(ve,xe+9)*4)]:ve%2?[1,.1,.06]:[1,.93,.8],Q*3)});let oe=new at(P,new it({uniforms:{...st,...e},vertexShader:`attribute vec4 aP;attribute vec3 aC,aT;varying vec2 vQ;varying vec3 vC;uniform vec2 uRes;
void main(){vec4 mv=viewMatrix*vec4(aP.xyz,1.);float px=-mv.z*2./(projectionMatrix[1][1]*uRes.y),r=max(aP.w,px*1.5);vQ=position.xy;vC=aC*max(.3,aP.w/r);
  vec3 tv=mat3(viewMatrix)*aT;vec2 d=length(tv.xy)>1e-3?normalize(tv.xy):vec2(1.,0.);float st=1.+4.*length(tv.xy);mv.xy+=(d*position.x*st+vec2(-d.y,d.x)*position.y)*r*3.;gl_Position=projectionMatrix*mv;}`,fragmentShader:`varying vec2 vQ;varying vec3 vC;${ht}${i}
void main(){float d2=dot(vQ,vQ),g=exp(-d2*11.)*1.6+exp(-d2*2.2)*.22,Zv=1./gl_FragCoord.w;gl_FragColor=vec4(vC*g*hid(gl_FragCoord.xy/uRes,Zv)*exp(-Zv*.0017),0.);}`,...n,depthTest:!0}));oe.frustumCulled=!1,oe.renderOrder=56.2,yt.add(oe)}let Ri=P=>{let T=0;et.forEach((Q,oe)=>{let[ge,xe,ve]=Q;for(let Ae=0;Ae<xe;Ae++,T++){let we=Ae%2?1:-1,Oe=((a(Ae,oe)+we*P*ve*(.75+.5*a(Ae,oe+5))/ge.len)%1+1)%1;ge.c.getPointAt(Oe,_e);let Qe=ke.array;Qe[T*4]=_e.x+(a(Ae,oe+1)-.5)*5+we*3,Qe[T*4+1]=_e.y,Qe[T*4+2]=_e.z+(a(Ae,oe+2)-.5)*5+we*2.5,Qe[T*4+3]=.001+.9*kn(Oe,0,.06)*kn(Oe,1,.94),ge.c.getTangentAt(Oe,be),Mt.array[T*3]=be.x,Mt.array[T*3+1]=be.y,Mt.array[T*3+2]=be.z}}),ke.needsUpdate=!0,Mt.needsUpdate=!0},oi=[[-120,300,150,.3,[.6,.9,1]],[170,330,140,1.7,[1,.3,.7]],[-20,520,120,2.9,[.7,.95,1]],[70,560,130,4.2,[.5,1,.7]],[-230,380,170,5.1,[.7,.5,1]],[260,420,160,.9,[.6,.9,1]]],sn=new Float32Array(oi.length*12),Yt=new St;{let P=[],T=[],Q=[];oi.forEach((ge,xe)=>{P.push(0,-1,0,1,1,-1,1,1);for(let Ae=0;Ae<4;Ae++)T.push(...ge[4]);let ve=xe*4;Q.push(ve,ve+2,ve+1,ve+1,ve+2,ve+3)}),Yt.setAttribute("position",new Ye(sn,3)),Yt.setAttribute("uv",new Ye(new Float32Array(P),2)),Yt.setAttribute("aC",new Ye(new Float32Array(T),3)),Yt.setIndex(Q);let oe=new at(Yt,new it({uniforms:{...st,...e,uBG:{value:$("beam",1)}},vertexShader:"attribute vec3 aC;varying vec2 vUv;varying vec3 vW,vC;void main(){vUv=uv;vW=position;vC=aC;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vUv;varying vec3 vW,vC;uniform float uBG;${ht}${i}
void main(){float a=1.-vUv.x,e=1.-abs(vUv.y);e=e*e*(3.-2.*e);float n=.5+fbm(vW.xz*.018+vec2(uT*.04,-uT*.02)),Zv=1./gl_FragCoord.w;
  gl_FragColor=vec4(vC*pow(a,1.4)*e*n*.95*uBG*hid(gl_FragCoord.xy/uRes,Zv)*smoothstep(0.,.02,vUv.x),0.);}`,side:vt,...n,depthTest:!0}));oe.frustumCulled=!1,oe.renderOrder=56.1,yt.add(oe)}let bn=P=>{oi.forEach((T,Q)=>{let oe=1.57+1.1*Math.sin(P*.11+T[3])+.5*Math.sin(P*.047+T[3]*2),ge=1.05+.3*Math.sin(P*.083+T[3]*1.7);be.set(Math.cos(ge)*Math.cos(oe),-Math.cos(ge)*Math.sin(oe)*.6,Math.sin(ge)).normalize(),_e.set(T[0],T[1],T[2]),Te.copy(_e).addScaledVector(be,230).sub(Ti),z.crossVectors(be,Te).normalize();let xe=Q*12;for(let ve=0;ve<4;ve++){let Ae=ve>1,we=ve%2?1:-1,Oe=Ae?20:2,Qe=Ae?560:0;sn[xe+ve*3]=_e.x+be.x*Qe+z.x*Oe*we,sn[xe+ve*3+1]=_e.y+be.y*Qe+z.y*Oe*we,sn[xe+ve*3+2]=_e.z+be.z*Qe+z.z*Oe*we}}),Yt.attributes.position.needsUpdate=!0},en={L:170,R:24,c:G(.74,.44,560)},li=Ht.clone().multiplyScalar(-1).addScaledVector(ii,.25).normalize();{let Q=[],oe=[],ge=[],xe=o().crossVectors(li,E).normalize(),ve=o().crossVectors(xe,li);for(let we=0;we<=40;we++)for(let Oe=0;Oe<=20;Oe++){let Qe=we/40,nt=Oe/20*2*Math.PI,je=en.R*Math.pow(Math.sin(Math.PI*Math.pow(Qe,.85)),.55),We=li.clone().multiplyScalar((.5-Qe)*en.L).addScaledVector(xe,Math.cos(nt)*je).addScaledVector(ve,Math.sin(nt)*je);if(Q.push(We.x,We.y,We.z),oe.push(Qe,Oe/20),we<40&&Oe<20){let Pe=we*21+Oe;ge.push(Pe,Pe+20+1,Pe+1,Pe+1,Pe+20+1,Pe+20+2)}}let Ae=new St;Ae.setAttribute("position",new Ye(new Float32Array(Q),3)),Ae.setAttribute("uv",new Ye(new Float32Array(oe),2)),Ae.setIndex(ge),en.m=new at(Ae,new it({uniforms:{...st,...e},vertexShader:"varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:`varying vec2 vUv;varying vec3 vW;${ht}${i}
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
  float fa=exp(-Zv*.0021);gl_FragColor=vec4((mix(fc,body,fa)+em*mix(.45,1.,fa))*o,o);}`,side:vt,...n,depthTest:!0,depthWrite:!0})),en.m.frustumCulled=!1,en.m.renderOrder=56.3,yt.add(en.m)}let qr=P=>{en.m.position.copy(en.c).addScaledVector(li,(P-33)*2.2),en.m.position.z+=3*Math.sin(P*.2),en.m.updateMatrixWorld()},Ci=[];[[51,13,1.8,9,0,0],[53.5,27,2.2,12,5,2],[56,8,1.6,6,3,3],[58.5,36,2.4,14,4,1],[61.5,17,1.8,8,2,4],[64,46,2,10,1,5],[68,22,2.2,10,0,3],[70,40,1.8,8,3,0],[75,55,2.6,15,4,4],[79,25,2,10,5,5],[82,12,1.6,7,2,2],[85,34,2.4,12,0,1],[87.5,50,1.8,9,1,3]].forEach(P=>Ci.push([-36,...P])),[[50,11,1.8,8,4,3],[53,24,2,10,2,0],[56,34,1.6,7,1,4],[60,14,2.2,11,5,1],[66,26,2,10,0,2],[70,38,1.8,8,3,5],[74,16,2.2,12,4,0],[81,30,2,9,2,3],[86,20,1.8,10,0,4],[88,40,2.2,12,5,1]].forEach(P=>Ci.push([37-P[2],...P])),Ci.push([-76,150,60,14,22,2,1],[56,165,48,12,20,0,3],[-150,230,112,22,18,4,2],[150,240,98,16,26,1,0],[-62,116,34,3,16,5,4]);let zs="attribute vec4 aS;varying vec2 vUv;varying vec4 vS;void main(){vUv=uv;vS=aS;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",S="vec3 pal(float i){return i<.5?vec3(1.,.12,.55):i<1.5?vec3(.62,.3,1.):i<2.5?vec3(.25,1.,.45):i<3.5?vec3(1.,.62,.1):i<4.5?vec3(.15,.9,1.):vec3(1.,.14,.12);}",F=P=>{let T=[],Q=[],oe=[],ge=[];Ci.forEach(([ve,Ae,we,Oe,Qe,nt,je],We)=>{let Pe=P*Math.min(Oe,5),rn=Ae+(P?.15:0);T.push(ve-Pe,rn,we-Pe,ve+Oe+Pe,rn,we-Pe,ve-Pe,rn,we+Qe+Pe,ve+Oe+Pe,rn,we+Qe+Pe),Q.push(0,0,1,0,0,1,1,1);for(let wn=0;wn<4;wn++)oe.push(a(We,77),nt,je,P?Pe/(Oe+2*Pe):Qe/Oe);let lt=We*4;ge.push(lt,lt+1,lt+2,lt+1,lt+3,lt+2)});let xe=new St;return xe.setAttribute("position",new Ye(new Float32Array(T),3)),xe.setAttribute("uv",new Ye(new Float32Array(Q),2)),xe.setAttribute("aS",new Ye(new Float32Array(oe),4)),xe.setIndex(ge),xe};{let P=new at(F(1.6),new it({uniforms:{...st,...e},vertexShader:zs,fragmentShader:`varying vec2 vUv;varying vec4 vS;${ht}${i}${S}
void main(){vec2 d=max(abs(vUv-.5)-(.5-vS.w),0.)/vS.w;float g=max(0.,1.-length(d));g=g*g*g;float Zv=1./gl_FragCoord.w;
  gl_FragColor=vec4(pal(vS.z)*g*.42*hid(gl_FragCoord.xy/uRes,Zv)*exp(-Zv*.002)*(.85+.15*step(.08,h11(floor(uT*9.)+vS.x*31.))),0.);}`,side:vt,...n,depthTest:!0}));P.frustumCulled=!1,P.renderOrder=56.35,yt.add(P);let T=new at(F(0),new it({uniforms:{...st,...e},vertexShader:zs,fragmentShader:`varying vec2 vUv;varying vec4 vS;${ht}${i}${S}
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
  gl_FragColor=vec4((mix(fc*.55,vec3(.02,.025,.035)+c*.03,fa)+em*mix(.5,1.,fa))*o,o*.9);}`,side:vt,...n,depthTest:!0}));T.frustumCulled=!1,T.renderOrder=56.4,yt.add(T)}let V=Hn;Hn=P=>{V(P),Ri(P),bn(P),qr(P)}}if($("roads",0)){let G=H=>{let he=new zn(H.map(ce=>o(ce[0],ce[1],ce[2]+1.9)),!1,"catmullrom",.5);return{c:he,len:he.getLength()}},j=[[G([[-120,-140,26],[-70,-70,24],[-36,-10,22],[-20,35,20],[-8,70,17],[2,88,15],[8,96,14]]),120],[G([[330,120,30],[220,96,26],[150,90,22],[105,92,18],[72,101,16],[52,109,15]]),80],[G([[-20,110,15],[-50,104,16],[-90,99,18],[-125,95,21],[-200,98,25],[-330,120,30]]),80]],le=j.reduce((H,he)=>H+he[1],0),de=new mt(new Float32Array(le*4),4),ee=new mt(new Float32Array(le*3),3),me=new mt(new Float32Array(le*3),3),_e=[-5.6,-2.4,2.4,5.6],be=o(),Te=o(),z=new An;z.setAttribute("position",new Ye(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),z.setIndex([0,1,2,0,2,3]),z.setAttribute("aP",de),z.setAttribute("aC",ee),z.setAttribute("aT",me),z.instanceCount=le;{let H=0;j.forEach(he=>{for(let ce=0;ce<he[1];ce++,H++)ee.array.set(_e[(ce>>1)%4]>0?[1,.08,.04]:[1,.9,.74],H*3)})}let E=new at(z,new it({uniforms:{...st,...e},vertexShader:`attribute vec4 aP;attribute vec3 aC,aT;varying vec2 vQ;varying vec3 vC;uniform vec2 uRes;
void main(){vec4 mv=viewMatrix*vec4(aP.xyz,1.);float px=-mv.z*2./(projectionMatrix[1][1]*uRes.y),r=max(aP.w,px*1.5);vQ=position.xy;vC=aC*max(.3,aP.w/r);
  vec3 tv=mat3(viewMatrix)*aT;vec2 d=length(tv.xy)>1e-3?normalize(tv.xy):vec2(1.,0.);float st=1.+4.*length(tv.xy);mv.xy+=(d*position.x*st+vec2(-d.y,d.x)*position.y)*r*3.;gl_Position=projectionMatrix*mv;}`,fragmentShader:`varying vec2 vQ;varying vec3 vC;${ht}${i}
void main(){float d2=dot(vQ,vQ),g=exp(-d2*11.)*1.6+exp(-d2*2.2)*.22,Zv=1./gl_FragCoord.w;gl_FragColor=vec4(vC*g*hid(gl_FragCoord.xy/uRes,Zv)*exp(-Zv*.0017),0.);}`,...n,depthTest:!0}));E.frustumCulled=!1,E.renderOrder=56.2,yt.add(E);let J=Hn;Hn=H=>{J&&J(H);let he=0;j.forEach((ce,He)=>{let[Ne,et]=ce;for(let De=0;De<et;De++,he++){let ke=De>>1,gt=_e[ke%4],Mt=gt+(De&1?.75:-.75),Ri=gt>0?1:-1,oi=13+5*a(ke,He+5),sn=((a(ke,He)+Ri*H*oi/Ne.len)%1+1)%1;Ne.c.getPointAt(sn,be),Ne.c.getTangentAt(sn,Te);let Yt=de.array,bn=me.array;Yt[he*4]=be.x-Te.y*Mt,Yt[he*4+1]=be.y+Te.x*Mt,Yt[he*4+2]=be.z,Yt[he*4+3]=.2,bn[he*3]=Te.x*.25,bn[he*3+1]=Te.y*.25,bn[he*3+2]=Te.z*.25}}),de.needsUpdate=!0,me.needsUpdate=!0}}if($("lant",0)){let G=new zn([[95,215,150],[90,165,100],[82,105,72],[72,50,58],[61,12,50],[56,-14,47]].map(H=>o(...H)),!1,"catmullrom",.5),j=G.getLength(),le=Math.round(80*$("lant",1)),de=new mt(new Float32Array(le),1),ee=new mt(new Float32Array(le*4),4),me=new mt(new Float32Array(le*4),4),_e=o(),be=o(),Te=[[1,.95,.9],[1,.86,.78],[.92,.9,.86],[1,1,.94]];for(let H=0;H<le;H++){let he=Te[Math.floor(a(H,71)*4)];me.array.set([he[0],he[1],he[2],a(H,72)*6.283],H*4)}let z=new An;z.setAttribute("position",new Ye(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),z.setIndex([0,1,2,0,2,3]),z.setAttribute("aP",ee),z.setAttribute("aC",me),z.setAttribute("aF",de),z.instanceCount=le;let E=new at(z,new it({uniforms:{...st,...e},vertexShader:`attribute vec4 aP,aC;attribute float aF;varying vec2 vQ;varying vec3 vC;varying float vF;uniform vec2 uRes;uniform float uT;
void main(){vec4 mv=viewMatrix*vec4(aP.xyz,1.);float px=-mv.z*2./(projectionMatrix[1][1]*uRes.y),r=max(aP.w,px*1.6),k=aP.w/r;vQ=position.xy;vF=aF;vC=aC.rgb*k*k*aF*(.86+.14*sin(uT*2.3+aC.a));
  mv.xy+=position.xy*r*3.;gl_Position=projectionMatrix*mv;}`,fragmentShader:`varying vec2 vQ;varying vec3 vC;varying float vF;${ht}${i}
void main(){vec2 b=vQ/vec2(.25,.36);float w=1.-.24*b.y*b.y,x=b.x/w,sh=smoothstep(1.,.84,abs(x))*smoothstep(1.,.92,abs(b.y)),limb=sqrt(max(0.,1.-x*x));          // a barrel of paper, lit from inside: bright in the middle, dark at its sides
  float fl=exp(-(x*x*2.4+(b.y+.28)*(b.y+.28)*2.8)),rib=.8+.2*smoothstep(0.,.3,abs(fract((b.y+.12*limb)*4.5)-.5)),cap=1.-.92*smoothstep(.76,.85,abs(b.y));          // the flame sits low; ribs bend with the body; dark caps
  vec3 pc=mix(vec3(1.,.27,.06),vec3(1.,.84,.52),clamp(fl*1.25,0.,1.))*(.16+.5*limb*limb+1.45*fl)*rib*cap+vec3(.05,.2,.24)*(1.-limb)*.5;                              // deep orange paper, a pale core, a faint teal rim from the city's light
  float Zv=1./gl_FragCoord.w,vis=hid(gl_FragCoord.xy/uRes,Zv)*exp(-Zv*.0032);vec3 lc=vC*(pc*sh*1.25+vec3(1.,.45,.15)*exp(-dot(vQ,vQ)*5.)*.07);gl_FragColor=vec4(lc*vis,sh*vis*.9*vF);}`,...n,depthTest:!0}));E.frustumCulled=!1,E.renderOrder=56.2,yt.add(E);let J=Hn;Hn=H=>{J&&J(H);let he=ee.array;for(let ce=0;ce<le;ce++){let He=(a(ce,73)+H*(1.3+.9*a(ce,74))/j)%1;G.getPointAt(He,_e),G.getTangentAt(He,be),de.array[ce]=Math.min(1,He/.12);let Ne=(a(ce,75)-.5)*26;he[ce*4]=_e.x-be.y*Ne,he[ce*4+1]=_e.y+be.x*Ne,he[ce*4+2]=_e.z+(a(ce,76)-.5)*16+Math.sin(H*.6+ce*1.7)*.5,he[ce*4+3]=.55+.4*a(ce,77)}ee.needsUpdate=!0,de.needsUpdate=!0}}}var ai=new Vr(Gn,new Dt(At*Et,Rt*Et,{type:Kt,samples:$("aa",0)}));ai.addPass(new Hr(yt,Ft));var zc=new cs(new qe(At,Rt),$("bloom",Ai>2.5?.17:.12),Ai>2.5?.8:.7,$("bth",Ai>2.5?.8:.86));ai.addPass(zc);window.BLOOM=zc;var Wr=new wi({uniforms:{tDiffuse:{value:null},uT:{value:0},uIntro:{value:0},uAsp:{value:At/Rt},uBlack:{value:$("black",.11)},uSat:{value:$("sat",1.35)},uCA:{value:$("ca",Ai>2.5?.0015:.004)}},vertexShader:Bs,fragmentShader:`uniform sampler2D tDiffuse;uniform float uT,uIntro,uAsp,uBlack,uSat,uCA;varying vec2 vUv;
  float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  void main(){vec2 c=vUv-.5;float r2=dot(c*vec2(uAsp,1.),c*vec2(uAsp,1.));vec2 o=c*r2*uCA;
    vec3 a=vec3(texture2D(tDiffuse,vUv+o).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv-o).b);
    a=clamp((a-uBlack)/(1.-uBlack),0.,1.);float l=dot(a,vec3(.3333));a=clamp(l+(a-l)*uSat,0.,1.);a=pow(a,vec3(1.12));a=a*a*(3.-2.*a)*.55+a*.45;
    float sh=1.-clamp(dot(a,vec3(.3333))*2.2,0.,1.);a+=sh*vec3(-.4,.35,.55)*.05;
    float r=length(c*2.);a*=1.-.35*pow(clamp(r-.45,0.,1.),2.);a*=uIntro;
    a+=(h(gl_FragCoord.xy+fract(uT)*91.7)-.5)*.03*(.35+a);
    gl_FragColor=vec4(max(a,0.),1.);}`}),Os=null;Nc&&(Os=new wi({uniforms:{tDiffuse:{value:null},uT:{value:0},uAsp:{value:At/Rt},uK:{value:$("lw",1)}},vertexShader:Bs,fragmentShader:`uniform sampler2D tDiffuse;uniform float uT,uAsp,uK;varying vec2 vUv;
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
    gl_FragColor=vec4(col,1.);}`}),ai.addPass(Os));ai.addPass(Wr);var _t=0,wo=0,fs=1,Ei=.5625*ms,Qt={x:0,y:0,sx:0,sy:0};window.PTR=Qt;var og=Sn.has("drift");function Vc(i,e){let t=i/e;Ei=.5625*ms,fs=Ei*t,fs>1.02*ms&&(fs=1.02*ms,Ei=fs/t),st.uCov.value.set(fs/Eo,Ei/To),Ft.aspect=t,Ft.fov=2*Math.atan(Ei)*180/Math.PI,Ft.updateProjectionMatrix(),Wr.uniforms.uAsp.value=t}Vc(At,Rt);jt||addEventListener("pointermove",i=>{Qt.x=i.clientX/innerWidth*2-1,Qt.y=i.clientY/innerHeight*2-1});jt||addEventListener("keydown",i=>{(i.key==="f"||i.key==="F")&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())});var Hc=()=>{At=Dc(),Rt=Uc();let i=Ao();Et<i&&(Et=i,Gn.setPixelRatio(Et),ai.setPixelRatio(Et)),Gn.setSize(At,Rt),ai.setSize(At,Rt),st.uRes.value.set(At*Et,Rt*Et),Vc(At,Rt)};ri||addEventListener("resize",Hc);var Lc=.7,lg=[[16,132,33],[-95,235,27],[118,250,24],[-250,420,36],[250,430,32]],Vt=new U,cg=[.04,.2,.38,.56,.76,1],hg=[1,1,.9,.8,.6,.5];function Fs(i){_t+=i,st.uT.value=_t,Wr.uniforms.uT.value=_t,Os&&(Os.uniforms.uT.value=_t,Os.uniforms.uAsp.value=At/Rt),wo+=i,Wr.uniforms.uIntro.value=ri?Math.min(1,_t/4)**2:Math.min(1,wo/3)**2;let e=1-Math.exp(-i*1.6);Qt.sx+=(Qt.x-Qt.sx)*e,Qt.sy+=(Qt.y-Qt.sy)*e,og&&(Qt.sx=.7*Math.sin(_t*.19+.4),Qt.sy=.55*Math.sin(_t*.15+1.3));let t=Qt.sx*1.1+Math.sin(_t*.13)*.3,n=-Qt.sy*.7+Math.sin(_t*.1+1)*.2;Ft.position.copy(Ti).addScaledVector(Ht,t).addScaledVector(qt,n),Ft.updateMatrixWorld(),st.uPar.value.set(t*.5/(Eo*bo),n*.5/(To*bo)),Cn.uOp.value=ri?kn(_t,1,6):1,Cn.update(_t,Ft.position),Us&&(Us.uOp.value=Cn.uOp.value,Us.update(_t,Ft.position));let s=Math.floor(_t/Lc),r=0;for(let o of Us?[Cn,Us]:[Cn])for(let a=0;a<8;a++,r++){let l=(s-a)*Lc;o.headAt(l,Vt);let c=1e9,h=null;for(let m of lg){let g=Math.hypot(Vt.x-m[0],Vt.y-m[1])-m[2];g<c&&(c=g,h=m)}let d=Math.hypot(Vt.x-h[0],Vt.y-h[1])||1,f=kn(Math.abs(c),75,20)*o.uOp.value*(o===Cn?1:.8);st.uRip.value[r].set(h[0]+(Vt.x-h[0])/d*h[2],h[1]+(Vt.y-h[1])/d*h[2],Vt.z,l),st.uRipA.value[r]=f}Gr&&Gr(_t,Ft.position),Hn&&Hn(_t);for(let o=0;o<6;o++)Cn.at(cg[o],Vt).applyMatrix4(Ro),st.uKL.value[o].set(Vt.x,Vt.y,Vt.z,hg[o]*Cn.uOp.value)}var us=()=>ai.render(),ds=0,Ns=0,Ic=i=>{if(document.visibilityState==="visible"&&i<1&&(ds++,Ns+=i),ds>=30){let e=Ns/ds>.08333333333333333?.45:Math.max(.45,Ao());Ns/ds>1/28&&Et>e&&(Et=Math.max(e,Et*(Ns/ds>.1?.6:.8)),Gn.setPixelRatio(Et),ai.setPixelRatio(Et),st.uRes.value.set(At*Et,Rt*Et)),ds=0,Ns=0}};if(ri)window.STEP=i=>{Fs(i),us()},window.SEEK=i=>{_t=i-.001,Fs(.001),us()},window.SEEK($("t",0)),window.READY=!0;else if(jt){_t=$("t",17),wo=9;let i={write(s,{sx:r=.5,sy:o=.8,h:a=.24,depth:l=58,small:c=.55,bright:h=1.15}={}){let d=s.length>>1;(!ut||ut.p.length<d*3)&&(ut={p:new Float32Array(d*3),n:0,k:ut?ut.k:0,d0:ut?ut.d0:null}),ut.small=c,ut.bright=h;let f=2*Ei*l*a,m=(r-.5)*2*fs*l,g=-(o-.5)*2*Ei*l;for(let _=0;_<d;_++)Vt.copy(Ti).addScaledVector(ii,l).addScaledVector(Ht,m+s[_*2]*f).addScaledVector(qt,g+s[_*2+1]*f),ut.p[_*3]=Vt.x,ut.p[_*3+1]=Vt.y,ut.p[_*3+2]=Vt.z;ut.n=d},get k(){return ut?ut.k:0},set k(s){ut&&(ut.k=s)}},e=un[2].image,t=[],n={rect(s,r,o,a,l){let c=e.width,h=e.height;st.uWin.value[s].set(r/c,1-o/h,a/2/c,l/2/h),st.uWinP.value.x=1,t[s]=Nr.fromHalfFloat(e.data[((h-1-Math.round(o))*c+Math.round(r))*2])},light(s,r,o,a,l){st.uWinC.value[s].set(r,o,a,l)},at(s){let r=st.uWin.value[s],o=t[s]||0,a=st.uCov.value,l=st.uPar.value;return[(.5+(r.x-l.x*o-.5)/a.x)*At,(.5-(r.y-l.y*o-.5)/a.y)*Rt,r.z*2/a.x*At,r.w*2/a.y*Rt]},shear(s,r){st.uWinP.value.y=s,st.uWinP.value.z=r}};jt.api={canvas:Gn.domElement,ptr:Qt,shoal:i,win:n,step(s,r=s){Fs(s),us(),Ic(r)},seek(s){_t=s-.001,Fs(.001),us()},draw:us,resize:Hc,get t(){return _t},get dpr(){return Et}}}else{_t=$("t",17);let i=performance.now(),e=t=>{let n=(t-i)/1e3,s=Math.min(.25,n);i=t,Fs(s),us(),Ic(n),requestAnimationFrame(e)};requestAnimationFrame(e)}
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
