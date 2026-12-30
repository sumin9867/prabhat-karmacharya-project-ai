// Pencil-over-screen-print drawing kit. Everything is drawn in design pixels (1920x1080 frame).
export const C={skin:'#FB5429',sweater:'#FFAE13',band:'#81401F',ink:'#1B171C',navy:'#202033',paper:'#FFE7BC',teal:'#06465B',tealL:'#0E5F75',tealM:'#2E8391',tealD:'#043544',red:'#DD3F27',coral:'#F2684A',indigo:'#454C9E',cream:'#FFF1D2',brownD:'#54260F',ice:'#BFE3E2',iceD:'#7DBEC6'};
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), lerp=(a,b,k)=>a+(b-a)*k, TAU=Math.PI*2, rad=d=>d*Math.PI/180;
export const mixA=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k));
export function rng(s){s=(s*2654435761)>>>0||1;return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const h1=(i,s)=>{let x=Math.imul(i|0,374761393)+Math.imul(s|0,668265263)|0;x=Math.imul(x^x>>>13,1274126177);return((x^x>>>16)>>>0)/4294967296};
export function noise(x,s=0){const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return lerp(h1(i,s),h1(i+1,s),u)}
// easing
export const E={lin:x=>x,in2:x=>x*x,out2:x=>1-(1-x)**2,io2:x=>x<.5?2*x*x:1-(-2*x+2)**2/2,in3:x=>x**3,out3:x=>1-(1-x)**3,io3:x=>x<.5?4*x**3:1-(-2*x+2)**3/2,in4:x=>x**4,out4:x=>1-(1-x)**4,io4:x=>x<.5?8*x**4:1-(-2*x+2)**4/2,outExpo:x=>x>=1?1:1-2**(-10*x),
 back:x=>1+2.9*(x-1)**3+1.9*(x-1)**2,inBack:x=>2.7*x**3-1.7*x*x,elastic:x=>x<=0?0:x>=1?1:2**(-9*x)*Math.sin((x*9-.75)*TAU/3.2)+1};
export const seg=(t,a,b,e=E.io3)=>e(clamp((t-a)/(b-a)));
// keyframes: [[time,value,ease into this key],...]; values are numbers or arrays
export function key(t,K){if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0]){const a=K[i-1],b=K[i],k=(b[2]||E.io3)((t-a[0])/(b[0]-a[0]));return typeof a[1]==='number'?lerp(a[1],b[1],k):mixA(a[1],b[1],k)}return K.at(-1)[1]}
// decaying wobble after a hit at t0
export const ring=(t,t0,amp=1,f=3.2,d=5)=>t<t0?0:amp*Math.exp(-d*(t-t0))*Math.sin((t-t0)*f*TAU);
export const pop=(t,t0,d=.55)=>t<t0?0:E.elastic(clamp((t-t0)/d));
export let BOIL=0; export const setBoil=b=>{BOIL=b};

export class Path{constructor(step=7){this.p=[];this.s=step}
 M(x,y){this.p.push([x,y]);return this}
 L(...a){for(let i=0;i<a.length;i+=2){const[x0,y0]=this.p.at(-1),x=a[i],y=a[i+1],n=Math.max(1,Math.ceil(Math.hypot(x-x0,y-y0)/this.s));for(let k=1;k<=n;k++)this.p.push([lerp(x0,x,k/n),lerp(y0,y,k/n)])}return this}
 Q(cx,cy,x,y){const[x0,y0]=this.p.at(-1),n=Math.max(2,Math.ceil((Math.hypot(cx-x0,cy-y0)+Math.hypot(x-cx,y-cy))/this.s));for(let k=1;k<=n;k++){const t=k/n,u=1-t;this.p.push([u*u*x0+2*u*t*cx+t*t*x,u*u*y0+2*u*t*cy+t*t*y])}return this}
 S(list){const P=[this.p.at(-1),...list];for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],d=P[i+2]||c,n=Math.max(2,Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])/this.s));for(let k=1;k<=n;k++){const t=k/n,t2=t*t,t3=t2*t,f=(j)=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(3*b[j]-a[j]-3*c[j]+d[j])*t3);this.p.push([f(0),f(1)])}}return this}
 A(cx,cy,rx,ry,a0,a1,rot=0){const n=Math.max(4,Math.ceil(Math.abs(a1-a0)*Math.max(rx,ry)/this.s)),c=Math.cos(rot),s=Math.sin(rot);for(let k=0;k<=n;k++){const a=lerp(a0,a1,k/n),x=Math.cos(a)*rx,y=Math.sin(a)*ry;this.p.push([cx+x*c-y*s,cy+x*s+y*c])}return this}
 Z(){const[x,y]=this.p[0];return this.L(x,y)}}
export const P=s=>new Path(s);
export const oval=(cx,cy,rx,ry=rx,rot=0,s=7)=>P(s).A(cx,cy,rx,ry,0,TAU,rot).p;
export const rect=(x,y,w,h,s=9)=>P(s).M(x,y).L(x+w,y,x+w,y+h,x,y+h).Z().p;
export const rrect=(x,y,w,h,r)=>P(6).M(x+r,y).L(x+w-r,y).Q(x+w,y,x+w,y+r).L(x+w,y+h-r).Q(x+w,y+h,x+w-r,y+h).L(x+r,y+h).Q(x,y+h,x,y+h-r).L(x,y+r).Q(x,y,x+r,y).p;
export const poly=(...a)=>P(9).M(a[0],a[1]).L(...a.slice(2)).Z().p;
export function trace(g,pts){g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)g.lineTo(pts[i][0],pts[i][1])}
export function fill(g,pts,c){trace(g,pts);g.closePath();g.fillStyle=c;g.fill()}
const area=p=>{let a=0;for(let i=0;i<p.length;i++){const q=p[(i+1)%p.length];a+=p[i][0]*q[1]-q[0]*p[i][1]}return a};
const nrm=(p,i,cl)=>{const n=p.length,a=p[cl?(i-1+n)%n:Math.max(0,i-1)],b=p[cl?(i+1)%n:Math.min(n-1,i+1)],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1;return[y/l,-x/l]};
// a pencil contour: uneven pressure, slight wander, optional second loose stroke
export function ink(g,p,w=5,o={}){const{color=C.ink,seed=1,rough=1.3,loose=1,gaps=.0,taper=true,alpha=1}=o,passes=loose?2:1;
 for(let q=0;q<passes;q++){const s0=seed*17+q*101+(BOIL*7),ww=q?w*.42:w,j=q?rough*2.3+w*.25:rough;let d=0,run=[];const L=[];for(let i=0;i<p.length;i++){if(i)d+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);const n=nrm(p,i,false),off=(noise(d/46,s0)-.5)*2*j+(noise(d/11,s0+5)-.5)*rough*.7,hw=ww/2*(.62+.76*noise(d/21,seed*31+q*7)),keep=q?noise(d/38,seed*13+9)>.3:(gaps?noise(d/30,seed*19+3)>gaps:true);
   if(keep)run.push([p[i][0]+n[0]*off,p[i][1]+n[1]*off,n,hw]);else{if(run.length>1)L.push(run);run=[]}}if(run.length>1)L.push(run);
  g.globalAlpha=alpha*(q?.72:1);g.fillStyle=color;g.beginPath();for(const r of L){const m=r.length,tp=Math.min(4,m/3),k=i=>taper?Math.min(1,.3+.7*Math.min(i,m-1-i)/tp):1;for(let i=0;i<m;i++){const a=r[i],h=a[3]*k(i);g[i?'lineTo':'moveTo'](a[0]+a[2][0]*h,a[1]+a[2][1]*h)}for(let i=m-1;i>=0;i--){const a=r[i],h=a[3]*k(i);g.lineTo(a[0]-a[2][0]*h,a[1]-a[2][1]*h)}g.closePath()}g.fill('nonzero')}g.globalAlpha=1}
// broken red/black sketch strokes floating just outside a closed shape
export function echo(g,p,dist=7,o={}){const{seed=3,red=C.red,w=1.5,dens=.5,alpha=.85}=o,r=rng(seed),sg=area(p)>0?1:-1,by=[[red,[]],[C.ink,[]]];let i=0;while(i<p.length-3){const n=4+(r()*9|0),use=r()<dens,k=r()<.62?0:1,dd=dist*(.35+r()*.95),sk=(r()-.5)*5;if(use)by[k][1].push([i,Math.min(p.length-1,i+n),dd,sk]);i+=n-1+(r()*3|0)}
 g.lineWidth=w;g.lineCap='round';for(const[c,S]of by){g.strokeStyle=c;g.globalAlpha=alpha*(c===red?1:.75);g.beginPath();for(const[a,b,dd,sk]of S)for(let k=a;k<=b;k++){const n=nrm(p,k,false),e=dd+sk*(k-a)/(b-a)+(noise(k*.7,BOIL*3+seed)-.5)*1.6,x=p[k][0]+n[0]*e*sg,y=p[k][1]+n[1]*e*sg;g[k===a?'moveTo':'lineTo'](x,y)}g.stroke()}g.globalAlpha=1}
// hatching that hugs the shadow side of a shape
export function shade(g,p,o={}){const{seed=5,dir=[-.7,.7],ang=-52,len=34,n=60,colors=[C.red,C.indigo],w=1.6,alpha=.5,spread=.3}=o,r=rng(seed),sg=area(p)>0?1:-1,a=rad(ang),dx=Math.cos(a),dy=Math.sin(a),B=colors.map(()=>[]);let got=0,tries=0;while(got<n&&tries++<n*8){const i=r()*p.length|0,nn=nrm(p,i,false),q=nn[0]*sg*dir[0]+nn[1]*sg*dir[1],l=len*(.4+r()*.9),u=r(),c=r()*colors.length|0,z=r();if(q<spread)continue;got++;const s=(-nn[0]*sg*dx-nn[1]*sg*dy)>=0?1:-1,x=p[i][0]-nn[0]*sg*u*len*.45,y=p[i][1]-nn[1]*sg*u*len*.45,j=(h1(i,BOIL)-.5)*1.6;B[c].push([x+j,y,x+dx*l*s+j,y+dy*l*s,(z-.5)*l*.14])}
 strokes(g,p,B,colors,w,alpha)}
// hatching across a whole shape (hair, trousers, cloth)
export function hatch(g,p,o={}){const{seed=5,ang=-52,len=40,n=120,colors=[C.red,C.indigo],w=1.6,alpha=.6,curve=.1}=o,r=rng(seed),a=rad(ang),B=colors.map(()=>[]);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const q of p){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}for(let i=0;i<n;i++){const x=lerp(x0,x1,r()),y=lerp(y0,y1,r()),l=len*(.4+r()*.9),b=a+(r()-.5)*.3,j=(h1(i,BOIL)-.5)*1.6;B[r()*colors.length|0].push([x+j,y,x+Math.cos(b)*l+j,y+Math.sin(b)*l,(r()-.3)*l*curve])}strokes(g,p,B,colors,w,alpha)}
function strokes(g,p,B,colors,w,alpha){g.save();trace(g,p);g.closePath();g.clip();g.lineWidth=w;g.lineCap='round';g.globalAlpha=alpha;B.forEach((S,c)=>{g.strokeStyle=colors[c];g.beginPath();for(const[x,y,X,Y,k]of S){const nx=Y-y,ny=x-X,l=Math.hypot(nx,ny)||1;g.moveTo(x,y);g.quadraticCurveTo((x+X)/2+nx/l*k,(y+Y)/2+ny/l*k,X,Y)}g.stroke()});g.restore();g.globalAlpha=1}
// fixed screen-print fleck, painted over whatever is already on the canvas
let tile;export function grain(g,a=.5,res=1){if(!tile){tile=new OffscreenCanvas(640,640);const t=tile.getContext('2d'),r=rng(77);t.lineCap='round';for(let i=0;i<5200;i++){const x=r()*640,y=r()*640,l=2+r()*4,b=r()*TAU,lt=r()<.72;t.strokeStyle=lt?`rgba(255,236,200,${.10+r()*.34})`:`rgba(24,14,20,${.08+r()*.22})`;t.lineWidth=.6+r()*1.1;for(const ox of[0,-640])for(const oy of[0,-640]){t.beginPath();t.moveTo(x+ox,y+oy);t.quadraticCurveTo(x+ox+Math.cos(b)*l,y+oy+Math.sin(b)*l,x+ox+Math.cos(b+.9)*l*1.6,y+oy+Math.sin(b+.9)*l*1.6);t.stroke()}}}
 g.save();g.setTransform(1,0,0,1,0,0);g.scale(res,res);g.globalCompositeOperation='source-atop';g.globalAlpha=a;g.fillStyle=g.createPattern(tile,'repeat');g.fillRect(0,0,g.canvas.width/res,g.canvas.height/res);g.restore()}
// filled + shaded + outlined shape in one go
export function shape(g,p,c,o={}){if(o.echo)echo(g,p,o.echo,{seed:(o.seed||1)+40,dens:o.dens??.5});fill(g,p,c);if(o.hatch)hatch(g,p,{seed:(o.seed||1)+11,...o.hatch});if(o.shade)shade(g,p,{seed:(o.seed||1)+23,...o.shade});if(o.line!==0)ink(g,[...p,p[0],p[1]||p[0]],o.line||5,{seed:o.seed||1,loose:o.loose??1,gaps:o.gaps||0})}
export function text(g,s,x,y,size,c,o={}){const{font='Londrina',align='center',base='middle',sp=0,weight=''}=o;g.font=`${weight} ${size}px ${font}`;g.textAlign=align;g.textBaseline=base;g.letterSpacing=sp+'px';g.fillStyle=c;g.fillText(s,x+(align==='center'?sp/2:0),y);g.letterSpacing='0px'}
