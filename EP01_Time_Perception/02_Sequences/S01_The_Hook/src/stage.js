// 2.5D stage: hand-drawn canvases on planes in a real perspective scene. At rest, z=0 is 1 unit = 1 design pixel.
import * as THREE from 'three';
import {C,clamp,lerp,noise,setBoil,grain,rng} from './pencil.js';
export {THREE};
export const FOV=34,D=540/Math.tan(FOV/2*Math.PI/180);
export let S=1,renderer,scene,camera,frameNo=0;
export const cam={x:0,y:0,z:0,roll:0,tx:0,ty:0,shake:0,fov:FOV};
const VS=`varying vec2 vUv;varying float vSh;uniform float curl;uniform vec2 px;void main(){vUv=uv;vec3 p=position;vSh=0.;if(curl!=0.){float u=uv.y-1.;float a=curl*u*u*2.2;p.z+=sin(a)*px.y*.42;p.y+=(1.-cos(a))*px.y*.35;vSh=sin(a+uv.x*1.3);}gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
const FS=`precision highp float;varying vec2 vUv;varying float vSh;uniform sampler2D map;uniform vec2 px;uniform float op,amp,seed,flash,back,gray;uniform vec3 tint,flashC;uniform vec4 crop;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 u=vUv;if(back>.5&&!gl_FrontFacing)u.x=1.-u.x;vec2 q=u*px;vec2 w=vec2(n(q/19.+seed*7.3)-.5,n(q/19.+31.+seed*5.1)-.5)*2.+vec2(n(q/5.+seed*3.)-.5,n(q/5.+17.+seed)-.5)*.8;vec4 c=texture2D(map,crop.xy+(u+w*amp/px)*crop.zw);
if(back>.5&&!gl_FrontFacing)c.rgb=mix(c.rgb,vec3(.93,.80,.60)*c.a,.72);c.rgb*=tint*(1.-.28*clamp(vSh,0.,1.));c.rgb=mix(c.rgb,flashC*c.a,flash);gl_FragColor=c*op;}`;
export function mat(tex,w,h,amp=0){return new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:FS,transparent:true,depthTest:false,depthWrite:false,premultipliedAlpha:true,side:THREE.DoubleSide,uniforms:{map:{value:tex},px:{value:new THREE.Vector2(w,h)},op:{value:1},amp:{value:amp},seed:{value:0},flash:{value:0},back:{value:0},gray:{value:0},curl:{value:0},tint:{value:new THREE.Color(1,1,1)},flashC:{value:new THREE.Color(1,.9,.74)},crop:{value:new THREE.Vector4(0,0,1,1)}}})}
export function texOf(cv,mip=true){const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.NoColorSpace;t.premultiplyAlpha=true;t.generateMipmaps=mip;t.minFilter=mip?THREE.LinearMipmapLinearFilter:THREE.LinearFilter;t.anisotropy=8;return t}
// draw once into a canvas of w x h design px; res = extra sharpness for things the camera gets close to
export function canvas(w,h,draw,res=1,gr=.45){const k=S*res,c=document.createElement('canvas');c.width=Math.ceil(w*k);c.height=Math.ceil(h*k);const g=c.getContext('2d');g.scale(k,k);draw(g,w,h);if(gr)grain(g,gr,k);return c}
let group;export const setGroup=g=>{group=g};
// Spr: x,y in frame pixels (y down) when pos='px' and the camera is at rest; depth z only adds parallax
export class Spr{constructor(w,h,draw,o={}){Object.assign(this,{w,h,draw,x:960,y:540,z:0,rot:0,sx:1,sy:1,op:1,ax:.5,ay:.5,res:1,gr:.45,boil:0,dyn:false,fit:true,order:null,vis:true},o);this.k=S*this.res;
  if(o.tex){this.tex=o.tex}else{this.cv=canvas(w,h,this.dyn?()=>{}:draw,this.res,this.dyn?0:this.gr);this.g=this.cv.getContext('2d');this.tex=texOf(this.cv,!this.dyn)}
  const G=new THREE.PlaneGeometry(w,h,o.segs?1:1,o.segs||1);G.translate((.5-this.ax)*w,(this.ay-.5)*h,0);this.m=new THREE.Mesh(G,mat(this.tex,w,h,this.boil));this.m.frustumCulled=false;this.u=this.m.material.uniforms;(o.parent||group).add(this.m);this.up()}
 redraw(...a){const g=this.g;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,this.cv.width,this.cv.height);g.setTransform(this.k,0,0,this.k,0,0);this.draw(g,...a);if(this.gr)grain(g,this.gr,this.k);this.tex.needsUpdate=true}
 up(o){if(o)Object.assign(this,o);const f=this.fit?(D-this.z)/D:1,m=this.m;m.position.set((this.x-960)*f,(540-this.y)*f,this.z);m.rotation.set(this.rx||0,this.ry||0,-this.rot);m.scale.set(this.sx*f||1e-5,this.sy*f||1e-5,1);m.visible=this.vis&&this.op>.002;this.u.op.value=this.op;this.u.seed.value=this.boil?Math.floor(frameNo/3)%5:0;if(this.order!==null)m.renderOrder=this.order;return this}
 tint(r,g=r,b=r){this.u.tint.value.setRGB(r,g,b);return this}}
// flat ground (or wall) in true 3D
export function floor(w,d,draw,y,z,o={}){const c=canvas(w,d,draw,o.res||1,o.gr??.4),t=texOf(c),m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat(t,w,d));m.rotation.x=-Math.PI/2;m.position.set(o.x||0,y,z);m.renderOrder=o.order??-50;m.frustumCulled=false;(o.parent||group).add(m);return m}
export function wallPlane(w,h,draw,o={}){const c=canvas(w,h,draw,o.res||1,o.gr??.4),t=texOf(c),m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat(t,w,h,o.boil||0));m.renderOrder=o.order??-60;m.frustumCulled=false;(o.parent||group).add(m);return m}
let rt,post,postCam,buf;
export function init(cv,s){S=s;renderer=new THREE.WebGLRenderer({canvas:cv,antialias:false,preserveDrawingBuffer:true});renderer.setPixelRatio(1);renderer.setSize(1920*S,1080*S,false);renderer.outputColorSpace=THREE.LinearSRGBColorSpace;renderer.toneMapping=THREE.NoToneMapping;scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(FOV,16/9,10,20000);
 rt=new THREE.WebGLRenderTarget(1920*S,1080*S,{samples:4});rt.texture.colorSpace=THREE.NoColorSpace;
 const paper=canvas(1024,1024,g=>{const im=g.getImageData(0,0,g.canvas.width,g.canvas.height),r=rng(5),W=g.canvas.width;for(let i=0;i<im.data.length;i+=4){const x=i/4%W,y=i/4/W|0,f=noise(x*.045+y*.013,y>>1)*.5+noise(y*.05+3,x>>1)*.5,v=118+f*26+(r()-.5)*44;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255}g.putImageData(im,0,0)},1,0),pt=texOf(paper,false);pt.wrapS=pt.wrapT=THREE.RepeatWrapping;
 post=new THREE.Scene();postCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);post.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({depthTest:false,uniforms:{t:{value:rt.texture},p:{value:pt},cold:{value:0},white:{value:0},speed:{value:0},whip:{value:new THREE.Vector2()},ctr:{value:new THREE.Vector2(.5,.5)}},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`varying vec2 v;uniform sampler2D t,p;uniform float cold,white,speed;uniform vec2 whip,ctr;void main(){vec3 c=vec3(0.);if(abs(whip.x)+abs(whip.y)+speed>.0005){for(int i=0;i<18;i++){float k=(float(i)/17.-.5);c+=texture2D(t,clamp(v+whip*k+(v-ctr)*speed*k,.001,.999)).rgb;}c/=18.;}else c=texture2D(t,v).rgb;
  float g=texture2D(p,v*vec2(1.875,1.0547)).r;float l=dot(c,vec3(.3,.59,.11));c=mix(c,mix(vec3(.02,.20,.29),vec3(.86,.97,.97),l*1.12),cold);c*=.90+.2*g;c+=vec3(1.,.88,.68)*smoothstep(.565,.62,g)*(1.-l)*.13;vec2 q=v-.5;c*=1.-dot(q,q)*.34;c=mix(c,vec3(1.,.93,.79),white);gl_FragColor=vec4(c,1.);}`})));fx=post.children[0].material.uniforms}
export let fx;
export function begin(f){frameNo=f;setBoil(Math.floor(f/3)%4);Object.assign(cam,{x:0,y:0,z:0,roll:0,tx:0,ty:0,shake:0,fov:FOV});fx.cold.value=0;fx.white.value=0;fx.speed.value=0;fx.whip.value.set(0,0);fx.ctr.value.set(.5,.5)}
export function draw(){const s=cam.shake,sx=s?(noise(frameNo*1.7,1)-.5)*2*s:0,sy=s?(noise(frameNo*1.9,2)-.5)*2*s:0;camera.fov=cam.fov;camera.updateProjectionMatrix();camera.position.set(cam.x+sx,cam.y+sy,D+cam.z);camera.lookAt(cam.x+cam.tx+sx,cam.y+cam.ty+sy,D+cam.z-D);camera.rotateZ(cam.roll+(s?sx*.0006:0));renderer.setRenderTarget(rt);renderer.setClearColor(0x06465b,1);renderer.clear();renderer.render(scene,camera);renderer.setRenderTarget(null);renderer.render(post,postCam)}
export const bg=c=>{};
