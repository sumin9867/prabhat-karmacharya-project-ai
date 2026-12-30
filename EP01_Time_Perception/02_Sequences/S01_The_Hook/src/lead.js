// Lead 01, traced from the model sheet (pages 19-25). age 0 = eight years old, age 1 = adult.
// Units: turnaround-sheet pixels. Origin is the ground between the feet, y points down, facing right.
import {C,lerp,mixA,clamp,P,oval,fill,trace,ink,echo,shade,hatch,rad,TAU,key,E,noise,BOIL,grain,rng} from './pencil.js';
const D=[{hip:128,torso:128,half:41,neck:26,nw:12,ua:74,fa:66,aw:[15,18],fw:[10.5,9],hand:.76,th:66,sh:58,lw:[22,14],hs:.272,foot:.72,cuff:14},{hip:346,torso:206,half:48,neck:80,nw:15,ua:138,fa:104,aw:[19,22],fw:[13,11],hand:1.0,th:166,sh:152,lw:[25,11.5],hs:.288,foot:1,cuff:18}];
export function dims(a){const o={};for(const k in D[0])o[k]=Array.isArray(D[0][k])?mixA(D[0][k],D[1][k],a):lerp(D[0][k],D[1][k],a);return o}
// ul,uc,c,lc,ll = upper lip, its curve, mouth corner, lower curve, lower lip; ch,jb = chin, back of jaw; fc = how far the open front caves in
const MOUTH={
 smile:{ul:[660,672],uc:[612,684],c:[572,676],lc:[592,718],ll:[643,712],ch:[532,812],jb:[455,728],fc:[650,690],dark:0,teeth:1,line:0},
 flat:{ul:[660,684],uc:[640,687],c:[618,688],lc:[640,690],ll:[655,692],ch:[540,816],jb:[455,728],fc:[657,688],dark:1,teeth:0,line:1},
 frown:{ul:[660,682],uc:[632,680],c:[600,712],lc:[634,688],ll:[654,692],ch:[545,822],jb:[457,732],fc:[656,687],dark:1,teeth:0,line:1},
 shock:{ul:[676,628],uc:[588,652],c:[566,772],lc:[632,746],ll:[694,734],ch:[590,880],jb:[485,780],fc:[612,676],dark:1,teeth:0,line:0},
 grin:{ul:[676,660],uc:[610,672],c:[536,634],lc:[548,770],ll:[655,742],ch:[566,852],jb:[466,752],fc:[668,700],dark:1,teeth:.42,line:0},
 worry:{ul:[676,664],uc:[590,634],c:[506,730],lc:[585,692],ll:[672,694],ch:[585,856],jb:[498,772],fc:[674,680],dark:1,teeth:1,line:0},
 ooh:{ul:[668,664],uc:[628,662],c:[616,692],lc:[628,722],ll:[660,716],ch:[552,830],jb:[460,738],fc:[640,690],dark:1,teeth:0,line:0}};
// the bundle of red strokes trailing off the back of the hair
function flyaway(g,h,wind){const r=rng(63),N=h.length;g.lineCap='round';for(const[c,n,lw]of[[C.red,58,3.2],[C.ink,16,2.6]]){g.strokeStyle=c;g.lineWidth=lw;g.globalAlpha=.9;g.beginPath();for(let i=0;i<n;i++){const a=(r()**.8*N*.36+N*.035)|0,len=8+r()*17|0,off=5+r()*(a<N*.3?44:20)+wind*r()*50,sl=(r()-.35)*20;for(let k=0;k<=len;k++){const q=h[Math.min(N-2,a+k)],b=h[Math.min(N-1,a+k+1)],p=h[Math.max(0,a+k-1)],dx=b[0]-p[0],dy=b[1]-p[1],l=Math.hypot(dx,dy)||1,e=off+sl*k/len+(noise(i*9+k*.25,BOIL)-.5)*5;g[k?'lineTo':'moveTo'](q[0]+dy/l*e,q[1]-dx/l*e)}}g.stroke()}g.globalAlpha=1}
const mixM=(a,b,k)=>{const o={};for(const q in a)o[q]=Array.isArray(a[q])?mixA(a[q],b[q],k):lerp(a[q],b[q],k);return o};
const getM=m=>Array.isArray(m)?mixM(MOUTH[m[0]],MOUTH[m[1]],clamp(m[2])):MOUTH[m];
const rot=(p,c,a)=>{const s=Math.sin(a),k=Math.cos(a),x=p[0]-c[0],y=p[1]-c[1];return[c[0]+x*k-y*s,c[1]+x*s+y*k]};

export function drawHead(g,o,age){ // drawn in the facial sheet's own grid; pivot (390,650) is the top of the neck
 const m={...getM(o.mouth||'flat')},K=1-age,ck=lerp(.80,1,age);for(const k of['ch','jb'])m[k]=[lerp(600,m[k][0],lerp(.92,1,age)),lerp(690,m[k][1],ck)];
 const tip=mixA([866,540],[990,555],age),under=mixA([742,582],[738,584],age),lk=o.look||[.9,0],e2=o.e2||0,cu=o.curl||0,wind=o.wind||0,W=6.5;
 const cv=(x,y)=>{const w=clamp((x-640)/240)**1.2;const q=rot([x,y],[700,210],cu*w);const b=clamp((420-x)/360);return[q[0]-wind*34*b,q[1]+wind*10*b*Math.sin(x*.05+BOIL)]};
 const hair=P(9).M(322,694).S([[296,636],[200,560],[104,474],[62,392],[76,330],[132,284],[198,240],[240,182],[300,142],[370,128],[432,150],[490,184]].map(q=>cv(...q))).S([[540,158],[602,100],[680,62],[744,76],[782,122],[796,184],[804,240],[832,266],[870,256],[891,226],[884,184]].map(q=>cv(...q))).S([[912,216],[906,272],[880,320],[830,354],[775,362],[722,346],[688,306],[645,262]].map(q=>cv(...q))).L(482,275).S([[486,380],[503,506]]).L(440,600,400,612).S([[352,650],[322,694]]).p;
 // hair sits behind the face; the loose red flyaways are its signature
 flyaway(g,hair,wind);echo(g,hair,11,{seed:61,dens:.6,w:3});
 const face=P(7).M(470,268).L(640,258,732,420,...tip,...under).L(680,628,...m.ul).Q(...m.uc,...m.c).Q(...m.lc,...m.ll).L(...m.ch,...m.jb).L(415,700,330,692,400,600,440,520).Z().p;
 fill(g,face,C.skin);shade(g,face,{seed:8,dir:[-.5,.85],ang:-48,len:64,n:46,colors:[C.red,'#c22e1c'],w:3,alpha:.55});
 fill(g,hair,'#1d1a26');hatch(g,hair,{seed:21,ang:-54,len:170,n:210,colors:[C.indigo,C.indigo,'#0f0d14',C.red],w:3.4,alpha:.8,curve:.12});ink(g,hair,W+1,{seed:4,rough:3});
 // face contour: two open strokes so the edge stays broken like the sheet
 ink(g,P(7).M(645,262).L(732,420,...tip,...under,650,592).p,W+2,{seed:9,rough:2});
 // mouth
 const mp=P(5).M(...m.ul).Q(...m.uc,...m.c).Q(...m.lc,...m.ll).Q(...m.fc,...m.ul).p;
 if(m.line<.6){fill(g,mp,m.dark>.5?C.ink:C.cream);if(m.teeth>.02&&m.dark>.5){g.save();trace(g,mp);g.clip();const h=lerp(0,95,m.teeth);fill(g,P(5).M(m.ul[0]+20,m.ul[1]-6).Q(m.uc[0],m.uc[1]-6,m.c[0]-8,m.c[1]-4).L(m.c[0]+6,m.c[1]+h).Q(m.uc[0]+6,m.uc[1]+h,m.ul[0]+20,m.ul[1]+h*.8).p,C.cream);if(m.teeth>.8){g.strokeStyle=C.ink;g.lineWidth=4;for(const k of[.25,.5,.75]){const x=lerp(m.c[0],m.ul[0],k);g.beginPath();g.moveTo(x,560);g.lineTo(x-5,800);g.stroke()}}g.restore()}ink(g,P(5).M(...m.ul).Q(...m.uc,...m.c).Q(...m.lc,...m.ll).p,W,{seed:14,loose:0})}
 else ink(g,P(5).M(...m.ul).Q(...m.uc,m.c[0]-10,m.c[1]).p,W,{seed:15,loose:0});
 ink(g,P(7).M(676,632).L(...m.ul).p,W,{seed:16,loose:0});ink(g,P(7).M(...m.ll).L(...m.ch,m.jb[0]-8,m.jb[1]-6).p,W+1.5,{seed:17,rough:2});
 // ear
 const ear=oval(385,517,83,83);fill(g,ear,C.skin);ink(g,P(6).A(385,517,83,83,-.35,-5.55).p,W+1,{seed:18});ink(g,P(6).A(392,540,58,66,-2.75,-.25).p,W-2,{seed:19,loose:0});shade(g,ear,{seed:20,dir:[-.3,-.7],len:50,n:14,colors:[C.ink],w:2.4,alpha:.55});
 // eyes
 const big=1+.14*K,ex=668-58*e2,lid=o.lid||0,sq=o.wide?1+.12*o.wide:1;
 const eye=(cx,cy,rx,ry,s)=>{if(s<=.01)return;rx*=s*big*sq;ry*=big*sq;if(lid>.92&&!o.shut){ink(g,P(4).A(cx,cy-6,rx*.92,ry*.34,.12,Math.PI-.12).p,W+4,{seed:25,loose:0});return}if(o.shut){ink(g,o.shut==='happy'?P(4).A(cx,cy+22,rx*.95,ry*.5,-Math.PI+.1,-.1).p:P(4).M(cx-rx*.8,cy-26).L(cx+rx*.5,cy+6,cx-rx*.8,cy+34).p,W+5,{seed:25,loose:0});return}const e=oval(cx,cy,rx,ry,-.06,5);fill(g,e,C.cream);g.save();trace(g,e);g.clip();fill(g,oval(cx+lk[0]*(rx-16),cy+6+lk[1]*(ry-34),14.5*(1+.1*K),28*(1+.05*K),0,3),C.ink);if(lid>0){const y=cy-ry+lid*ry*2;fill(g,[[cx-rx-9,cy-ry-9],[cx+rx+9,cy-ry-9],[cx+rx+9,y-6],[cx-rx-9,y+4]],C.skin);ink(g,P(5).M(cx-rx-2,y+4).L(cx+rx+2,y-6).p,W+2,{seed:26,loose:0})}g.restore()};
 eye(701,430,38,72,e2);eye(ex,440,57,81,1);
 // wedge brows
 const br=o.brow||[0,0],bw=(cx,cy,a,s)=>{const q=[[-58,46],[-12,-44],[48,-22],[4,2]].map(p=>rot([cx+p[0]*s,cy+p[1]*Math.abs(s)],[cx,cy],a));fill(g,P(6).M(...q[0]).Q(cx-45*s,cy-20,...q[1]).L(...q[2]).Q(...q[3],...q[0]).p,C.ink)};
 bw(ex-70+0,326+br[0]-14*K,br[1],1-.18*K);if(e2>.5)bw(712,322+br[0],-br[1]*1-.1,.62);
 // moustache arrives with adulthood
 const ms=o.moust??clamp(age*3-2);if(ms>.01){const cx=655,cy=596,f=(x,y)=>[cx+(x-cx)*ms,cy+(y-cy)*ms+(o.mdy||0)];fill(g,P(5).M(...f(566,634)).Q(...f(592,596),...f(636,586)).L(...f(724,582),...f(736,634),...f(706,618),...f(694,650),...f(672,622),...f(650,646),...f(640,622),...f(616,644),...f(618,622)).Z().p,C.ink)}
 if(age<.6){g.fillStyle='#b8301b';g.globalAlpha=1-age/.6;for(const[x,y]of[[560,585],[590,602],[548,612]]){g.beginPath();g.arc(x,y,5.5,0,TAU);g.fill()}g.globalAlpha=1}
 if(o.shades){const s=o.shades,y=(1-s)*-200;g.save();g.translate(0,y);fill(g,P(6).M(500,395).L(770,380).Q(775,500,690,512).Q(610,515,596,420).L(500,425).Z().p,C.ink);g.strokeStyle='#6fb6c0';g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(650,415);g.lineTo(628,455);g.moveTo(684,412);g.lineTo(650,474);g.stroke();g.restore()}
 if(o.hat){const h=o.hat;g.save();g.translate(560,120);g.rotate(-.12+(o.hatRot||0));g.scale(1,h);const q=P(7).M(-120,18).Q(0,52,120,8).L(6,-270).Z().p;fill(g,q,C.coral);g.save();trace(g,q);g.clip();g.strokeStyle=C.paper;g.lineWidth=30;for(let i=0;i<5;i++){g.beginPath();g.moveTo(-160,10-i*76);g.lineTo(160,-70-i*76);g.stroke()}g.restore();shade(g,q,{seed:33,dir:[-.9,.2],len:60,n:26,w:3});ink(g,q,W+1,{seed:34});fill(g,oval(6,-276,30,28),C.sweater);ink(g,oval(6,-276,30,28),W,{seed:35});g.restore()}}

const ik=(a,b,l1,l2,bend)=>{let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||.01,L=l1+l2,s=d>L*.999?d/(L*.999):1;l1*=s;l2*=s;const q=clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1),A=Math.atan2(dy,dx)+bend*Math.acos(q);return[a[0]+Math.cos(A)*l1,a[1]+Math.sin(A)*l1]};
const band=(a,b,w0,w1)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,n=[-dy/l,dx/l];return[[a[0]+n[0]*w0,a[1]+n[1]*w0],[b[0]+n[0]*w1,b[1]+n[1]*w1],[b[0]-n[0]*w1,b[1]-n[1]*w1],[a[0]-n[0]*w0,a[1]-n[1]*w0]]};
// three fingers and a thumb. wrist at 0,0, hand points along +x
const F=13;const HAND={
 open:[[[18,-8],[24,-26],[36,-46]],[[34,9],[58,10],[80,5]],[[36,1],[62,0],[90,-7]],[[36,-7],[60,-10],[84,-18]]],
 relax:[[[14,8],[26,22],[28,40]],[[34,-10],[62,-8],[82,14]],[[34,-3],[60,2],[76,26]],[[32,5],[54,12],[64,34]]],
 point:[[[14,8],[26,20],[42,18]],[[34,12],[46,16],[44,22]],[[36,4],[54,8],[50,15]],[[34,-8],[62,-13],[96,-15]]],
 fist:[[[16,12],[34,18],[46,8]],[[32,12],[46,14],[42,16]],[[36,2],[52,3],[46,5]],[[32,-9],[48,-9],[44,-7]]],
 splay:[[[14,10],[26,26],[42,40]],[[34,10],[60,16],[84,24]],[[38,0],[64,-6],[92,-8]],[[32,-10],[52,-28],[76,-44]]],
 pinch:[[[14,8],[40,20],[70,12]],[[30,6],[50,12],[56,22]],[[34,0],[56,2],[64,14]],[[32,-9],[60,-16],[78,4]]],
 up:[[[14,8],[26,18],[38,14]],[[34,12],[46,16],[44,20]],[[36,4],[54,8],[50,13]],[[34,-8],[64,-10],[96,-9]]]};
export function drawHand(g,x,y,a,name,s=1,fy=1,col=C.skin,ol=C.ink){const H=Array.isArray(name)?HAND[name[0]].map((f,i)=>f.map((p,j)=>mixA(p,HAND[name[1]][i][j],clamp(name[2])))):HAND[name];g.save();g.translate(x,y);g.rotate(a);g.scale(s,s*fy);g.lineCap='round';g.lineJoin='round';
 const cap=(f,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(...f[0]);g.quadraticCurveTo(...f[1],...f[2]);g.stroke()},palm=(w,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(24,0,25+w,17+w,0,0,TAU);g.fill()};
 palm(3.4,ol);for(const f of H){cap(f,F+6.6,ol);cap(f,F,col)}palm(-.6,col);g.strokeStyle=col;g.lineWidth=19;g.beginPath();g.moveTo(-10,0);g.lineTo(18,0);g.stroke();
 g.strokeStyle=C.red;g.lineWidth=1.3;g.globalAlpha=.6;g.beginPath();for(let i=0;i<7;i++){g.moveTo(4+i*5,14-i*.6);g.lineTo(12+i*5,4-i*.6)}g.stroke();g.globalAlpha=1;g.restore()}

// pose: hip,neck (points), headRot, armN/armF {w:[x,y],b:bend,h:hand,a:angle,fy}, legN/legF {a:[x,y],b:bend,r:foot angle}
export function drawLead(g,o){const age=o.age??1,d=dims(age),hip=o.hip||[0,-d.hip],nk=o.neck||[hip[0]+4,hip[1]-d.torso],ax=[nk[0]-hip[0],nk[1]-hip[1]],al=Math.hypot(...ax)||1,u=[ax[0]/al,ax[1]/al],n=[-u[1],u[0]],bd=o.bend||0;
 const sp=t=>{const b=Math.sin(t*Math.PI)*bd;return[hip[0]+ax[0]*t+n[0]*b,hip[1]+ax[1]*t+n[1]*b]},sq=clamp(Math.sqrt(d.torso/al),.8,1.25);
 const side=(t,s)=>{const c=sp(t),w=(t>.93?lerp(d.half*.94,d.nw*1.75,(t-.93)/.07):lerp(d.half,d.half*.96,t))*sq;return[c[0]+n[0]*w*s,c[1]+n[1]*w*s]};
 const limbC=o.sil?null:1,leg=(L,far)=>{const h=[hip[0]+(far?1:-1)*d.half*.42*(L.dx??1)*(u[1]<0?1:-1),hip[1]-8],an=L.a,kn=ik(h,an,d.th,d.sh,L.b??-1),sk=C.skin,kid=1-age,sl=lerp(.30,.93,clamp(age*1.6)),low=mixA(kn,an,clamp((sl-.5)*2)),r=L.r||0;
  // bare shin and ankle
  const shin=band(kn,an,lerp(9.5,8,age),lerp(7.5,6.5,age)).map(q=>q),sh=poly2(shin);if(kid>.35){const thigh=poly2(band(mixA(h,kn,.4),kn,12,9.5));fill(g,thigh,sk);ink(g,thigh,4,{seed:70});g.fillStyle=sk;circ(g,kn,9)}fill(g,sh,sk);ink(g,sh,4,{seed:71});if(kid>.35){g.fillStyle=sk;circ(g,kn,8)}
  const f=d.foot;g.save();g.translate(...an);g.rotate(r);g.scale(f,f);const sock=[[-8,-2],[7,-2],[28,16],[-10,18]];fill(g,sock,sk);const shoe=P(6).M(-13,14).L(-16,38,92,38).Q(62,26,30,15).Q(14,22,-13,14).p;echo(g,shoe,5,{seed:72+far,dens:.35});fill(g,shoe,'#19161d');ink(g,shoe,4,{seed:73});g.restore();
  const w0=d.lw[0],w1=d.lw[1],wk=lerp(w0,w1,.5);let tr;if(age>.55){const A=band(h,kn,w0,wk),B=band(kn,low,wk,w1);tr=P(7).M(...A[0]).L(...A[1],...B[0],...B[1],...B[2],...B[3],...A[2],...A[3]).Z().p}else{const e=mixA(h,kn,lerp(.62,1,age/.55)),A=band(h,e,w0*1.05,w0*.98);tr=poly2(A)}
  echo(g,tr,6,{seed:74+far*3,dens:.42});fill(g,tr,far?'#1a1a2b':C.navy);hatch(g,tr,{seed:75+far,ang:-58,len:34,n:lerp(40,110,age)|0,colors:[C.indigo,C.indigo,'#0f0e18',C.red],w:1.5,alpha:.62});ink(g,tr,4.5,{seed:76+far})};
 const arm=(A,far)=>{const s=sp(.9),sh=[s[0]+n[0]*d.half*.62*(far?1:-1)*(o.sw??1),s[1]+n[1]*d.half*.62*(far?1:-1)*(o.sw??1)+6],w=A.w,el=ik(sh,w,d.ua,d.fa,A.b??1),ha=A.a??Math.atan2(w[1]-el[1],w[0]-el[0]);
  const fo=poly2(band(el,w,d.fw[0],d.fw[1]));echo(g,fo,5,{seed:80+far,dens:.4});fill(g,fo,C.skin);shade(g,fo,{seed:81,len:18,n:20,w:1.4});ink(g,fo,4.2,{seed:82+far});
  const front=()=>drawHand(g,w[0],w[1],ha,A.h||'relax',d.hand,A.fy??1);front();if(A.prop)A.prop(g,w,ha,()=>front());
  const up=band(sh,el,d.aw[0],d.aw[1]),c=[sh[0],sh[1]],slv=P(7).M(...up[1]).L(...up[0]).Q(c[0]-(el[0]-sh[0])*.22,c[1]-(el[1]-sh[1])*.22,...up[3]).L(...up[2]).Z().p;
  echo(g,slv,5,{seed:83+far,dens:.4});fill(g,slv,far?'#EE9A10':C.sweater);shade(g,slv,{seed:84,len:24,n:34,colors:[C.band,C.red,C.indigo],w:1.4,alpha:.55});ink(g,slv,4.4,{seed:85+far});
  const dx=el[0]-sh[0],dy=el[1]-sh[1],l=Math.hypot(dx,dy)||1,e0=[el[0]-dx/l*d.cuff*.9,el[1]-dy/l*d.cuff*.9],e1=[el[0]+dx/l*d.cuff*.9,el[1]+dy/l*d.cuff*.9],cu=poly2(band(e0,e1,d.aw[1]+4,d.aw[1]+6));fill(g,cu,far?'#EE9A10':C.sweater);shade(g,cu,{seed:86,len:18,n:22,colors:[C.band,C.red],w:1.4,alpha:.6});ink(g,cu,4.4,{seed:87+far})};
 if(o.armF)arm(o.armF,1);if(o.legF)leg(o.legF,1);if(o.legN)leg(o.legN,0);
 // neck (behind the sweater)
 const hr=o.headRot||0,nl=d.neck*(o.nl??1),na=o.neckA??(.24+hr*.5),hp=[nk[0]+Math.sin(na)*nl,nk[1]-Math.cos(na)*nl],nb=[nk[0]-u[0]*14,nk[1]-u[1]*14],mid=[(nb[0]+hp[0])/2-(o.nb||0),(nb[1]+hp[1])/2],w=d.nw,nc=P(6).M(nb[0]-w,nb[1]).Q(mid[0]-w,mid[1],hp[0]-w,hp[1]-6).L(hp[0]+w,hp[1]-6).Q(mid[0]+w,mid[1],nb[0]+w,nb[1]).Z().p;
 echo(g,nc,5,{seed:90,dens:.4});fill(g,nc,C.skin);shade(g,nc,{seed:91,len:22,n:26,w:1.5});ink(g,P(6).M(nb[0]-w,nb[1]).Q(mid[0]-w,mid[1],hp[0]-w,hp[1]-8).p,4.4,{seed:92});ink(g,P(6).M(hp[0]+w,hp[1]-6).Q(mid[0]+w,mid[1],nb[0]+w,nb[1]).p,4.4,{seed:93});
 // sweater with its three even bands
 const T=[0,.08,.16,.24,.32,.4,.48,.56,.64,.72,.8,.88,.93,1],sw=P(7).M(...side(0,-1));for(const t of T.slice(1))sw.L(...side(t,-1));sw.L(...side(1,1));for(const t of[...T].reverse().slice(1))sw.L(...side(t,1));sw.Z();
 echo(g,sw.p,6,{seed:94,dens:.45});fill(g,sw.p,C.sweater);for(const[a,b]of[[.17,.295],[.43,.555],[.68,.805]]){const m=(a+b)/2;fill(g,[side(a,-1),side(m,-1),side(b,-1),side(b,1),side(m,1),side(a,1)],C.band)}
 shade(g,sw.p,{seed:95,len:38,n:70,colors:[C.band,C.indigo,C.red],w:1.5,alpha:.5});hatch(g,sw.p,{seed:96,len:24,n:30,colors:[C.band],w:1.2,alpha:.4});ink(g,sw.p,4.8,{seed:97});
 g.save();g.translate(...hp);g.rotate(hr);const hs=d.hs*(o.hs||1);g.scale(hs*(o.hsx||1),hs*(o.hsy||1));g.translate(-390,-650);drawHead(g,o.head||{},age);g.restore();
 if(o.armN)arm(o.armN,0);
 if(o.sil>0){g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.globalAlpha=o.sil;g.fillStyle=o.silC||'#17131b';g.fillRect(0,0,g.canvas.width,g.canvas.height);g.restore()}
 return{hp,hip,nk}}
const poly2=q=>{const p=P(7).M(...q[0]);for(const v of q.slice(1))p.L(...v);return p.Z().p};
const circ=(g,p,r)=>{g.beginPath();g.arc(p[0],p[1],r,0,TAU);g.fill()};
// a relaxed default stance to build on
export const stand=(age=1)=>{const d=dims(age);return{age,hip:[0,-d.hip],neck:[3,-d.hip-d.torso],legN:{a:[-16-8*age,-38*d.foot],b:-1},legF:{a:[20+10*age,-38*d.foot],b:-1},armN:{w:[-d.half*1.7,-d.hip+lerp(8,32,age)],b:.35,h:'relax',a:1.75,fy:-1},armF:{w:[d.half*1.95,-d.hip+lerp(4,26,age)],b:-.35,h:'relax',a:1.35},head:{mouth:'flat',look:[.7,0]}}};
