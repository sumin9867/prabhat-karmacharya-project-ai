import * as St from './stage.js';import {A} from './shots_a.js';
const q=new URLSearchParams(location.search);
const mods=[['./shots_b.js','B1'],['./shots_b.js','B2'],['./shots_c.js','C1'],['./shots_c.js','C2'],['./shots_c.js','C3'],['./shots_d.js','D1'],['./shots_d.js','D2']];
await Promise.all([document.fonts.load('40px Londrina'),document.fonts.load('40px LondrinaB'),document.fonts.load('40px Playfair')]);
const cv=document.createElement('canvas');document.body.appendChild(cv);St.init(cv,+(q.get('s')||1));
const shots=[A];for(const[f,n]of mods){try{shots.push((await import(f))[n])}catch(e){if(!/Failed to fetch/.test(e.message))throw e}}
export const FPS=24,TOTAL=shots.at(-1).t1;let live=null;
window.shoot=async(f,quality)=>{const t=f/FPS+1e-4,s=shots.find(s=>s&&t>=s.t0&&t<s.t1)||shots.at(-1);if(live!==s){if(live){live.group.traverse(o=>{if(o.geometry)o.geometry.dispose();const M=o.material?[].concat(o.material):[];for(const m of M){m.uniforms?.map?.value?.dispose();m.dispose()}});St.scene.remove(live.group)}s.group=new St.THREE.Group();St.scene.add(s.group);St.setGroup(s.group);s.bun=null;s.cur=null;s.build();live=s}
 St.begin(f);s.at(t);St.draw();const b=await new Promise(r=>cv.toBlob(r,quality?'image/jpeg':'image/png',quality||1));await fetch('/frame?f='+f,{method:'POST',body:b});return t};
{const gl=St.renderer.getContext(),e=gl.getExtension('WEBGL_debug_renderer_info');window.gpu=e?gl.getParameter(e.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER)}
window.total=Math.round(TOTAL*FPS);window.ready=true;
