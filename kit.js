// Ortak zemin: her hücrede bir tuval, bir işaretçi durumu, tek saat.
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,smooth=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},out=t=>1-Math.pow(1-clamp(t),3),TAU=Math.PI*2;
export const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
export const col={};
export function theme(el=document.documentElement,dark=el.dataset.ui==='dark',pre='--'){const c=getComputedStyle(el);for(const k of['ink','mut','dim','paper','panel','card','line','thin','sec','acc','onacc'])col[k]=c.getPropertyValue(pre+k).trim();col.dark=dark;col.ice=col.dark?'#dcecff':'#5f8fc4'}
export const clock={T:0};
export class Cell{
  constructor(el){this.el=el;this.s=el.querySelector('.s');this.cv=document.createElement('canvas');this.s.append(this.cv);this.g=this.cv.getContext('2d');this.p={x:-999,y:-999,vx:0,vy:0,in:false,down:false,still:0};this.waits=[];this.awake=2;
    this.gh=document.createElement('div');this.gh.className='gh';this.gh.innerHTML='<svg width="18" height="22" viewBox="0 0 18 22"><path d="M1.5 1.5v15.2l3.9-3.6 2.6 6 3-1.3-2.6-5.9h5.4z" fill="#111" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/></svg>';this.s.append(this.gh);
    const at=e=>{const r=this.s.getBoundingClientRect();return[(e.clientX-r.left)/this.k,(e.clientY-r.top)/this.k]};
    this.s.addEventListener('pointermove',e=>{this.stop();this.move(...at(e))});this.s.addEventListener('pointerleave',()=>{if(!this.demoing)this.leave()});this.s.addEventListener('pointerdown',e=>{this.stop();this.move(...at(e));this.p.down=true;this.on.down?.();this.wake()});for(const end of['pointerup','pointercancel'])addEventListener(end,()=>{if(this.p.down&&!this.demoing){this.p.down=false;this.on.up?.();this.wake()}});
    this.on={};new ResizeObserver(()=>this.size()).observe(this.s);this.size()}
  size(){this.W=this.s.clientWidth;this.k=this.s.getBoundingClientRect().width/this.W||1;const d=Math.min((devicePixelRatio||1)*this.k,3);this.H=this.s.clientHeight;this.cv.width=this.W*d;this.cv.height=this.H*d;this.g.setTransform(d,0,0,d,0,0);this.on.size?.();this.wake()}
  wake(){this.awake=2}
  box(e){const a=e.getBoundingClientRect(),b=this.s.getBoundingClientRect();const k=this.k||1;return{x:(a.left-b.left)/k,y:(a.top-b.top)/k,w:a.width/k,h:a.height/k}}
  over(b,m=0){const p=this.p;return p.in&&p.x>b.x-m&&p.x<b.x+b.w+m&&p.y>b.y-m&&p.y<b.y+b.h+m}
  move(x,y){const p=this.p;if(p.in){p.vx+=x-p.x;p.vy+=y-p.y;if(Math.hypot(x-p.x,y-p.y)>1.2){p.still=0;this.on.move?.()}}p.x=x;p.y=y;p.in=true;this.wake()}
  leave(){this.p.in=false;this.p.still=0;this.on.leave?.();this.wake()}
  frame(dt){for(const w of[...this.waits])if(clock.T>=w.t){this.waits.splice(this.waits.indexOf(w),1);w.r()}
    const tw=this.tw;if(tw){const t=clamp((clock.T-tw.t)/tw.d),e=t*t*(3-2*t);this.move(mix(tw.x,tw.X,e)+Math.sin(e*3.14)*tw.b,mix(tw.y,tw.Y,e)-Math.sin(e*3.14)*tw.b*.6);if(t>=1){this.tw=null;tw.r()}}
    if(this.demoing){this.gh.style.transform=`translate(${this.p.x-1}px,${this.p.y-1}px)`}
    if(this.p.in){this.p.still+=dt;this.wake()}
    if(this.awake<=0)return;this.g.clearRect(0,0,this.W,this.H);if(this.draw(dt,this.g))this.awake=2;else this.awake--;this.p.vx*=.7;this.p.vy*=.7}
  wait(ms){return new Promise(r=>this.waits.push({t:clock.T+ms/1000,r}))}
  go(X,Y,ms=500,b=10){return new Promise(r=>{this.tw={t:clock.T,d:ms/1000,x:this.p.x,y:this.p.y,X,Y,b,r}})}
  async play(){this.stop();const id=this.demoing={};this.p.x=this.W*.86;this.p.y=this.H*.9;this.p.in=true;this.gh.style.opacity=1;const ok=()=>{if(this.demoing!==id)throw id};try{await this.demo(async p=>{await p;ok()})}catch(e){if(e!==id)throw e;return}this.stop();this.leave()}
  stop(){if(!this.demoing)return;this.demoing=null;const pending=this.tw;this.tw=null;pending?.r();this.waits.splice(0).forEach(w=>w.r());this.gh.style.opacity=0;this.p.down=false;this.on.stop?.()}
}
export function rrect(g,x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
// Tek çizgiyle çizilen çam; tik ve buğu aynı biçimi kullanır
export const TREE=[[9,.6],[8.2,2.6],[6.2,4.9],[8.6,5.7],[12,5.1],[9.6,7.2],[4.7,9.1],[8.4,10.2],[13.4,9.2],[10,11.6],[3.1,13.6],[8.8,15.2],[15,13.5],[11.4,14.9],[9.1,15.2],[9,18]];
export function resample(p,n){const L=[0];for(let i=1;i<p.length;i++)L.push(L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const o=[];for(let k=0;k<n;k++){const d=L.at(-1)*k/(n-1);let i=1;while(i<p.length-1&&L[i]<d)i++;const t=(d-L[i-1])/(L[i]-L[i-1]||1);o.push([mix(p[i-1][0],p[i][0],t),mix(p[i-1][1],p[i][1],t)])}return o}

export const hex=h=>{if(h.length<7)h='#'+h.slice(1).replace(/./g,'$&$&');return[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))};
export const rgba=(h,a=1)=>{const c=typeof h==='string'?hex(h):h;return`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`};
export const blend=(a,b,t)=>{a=typeof a==='string'?hex(a):a;b=typeof b==='string'?hex(b):b;return a.map((v,i)=>mix(v,b[i],t))};
// Halkası görünmeyen, çan eğrisiyle sönen ışık
export function glow(g,x,y,r,c,a,sy=1){if(a<=.002)return;g.save();g.translate(x,y);g.scale(1,sy);const G=g.createRadialGradient(0,0,0,0,0,r);for(let i=0;i<=10;i++){const t=i/10;G.addColorStop(t,rgba(c,a*(Math.exp(-t*t*4.2)-.015)*(i<10?1:0)))}g.fillStyle=G;g.fillRect(-r,-r,2*r,2*r);g.restore()}
export const soft=(p,n=3)=>{for(let k=0;k<n;k++){const o=[p[0]];for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1];if(i)o.push([mix(a[0],b[0],.25),mix(a[1],b[1],.25)]);if(i<p.length-2)o.push([mix(a[0],b[0],.75),mix(a[1],b[1],.75)])}o.push(p.at(-1));p=o}return p};
