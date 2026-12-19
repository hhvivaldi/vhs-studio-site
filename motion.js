'use strict';
// Composite three textured planes around the center of the cassette. Coordinates use
// the native 1962 x 802 camera frame. The full poster is also a no-motion fallback.
(()=>{
const orbit=$('.orbit'), dust=$('#dust'), ink=dust.getContext('2d');
const width=1962,height=802,pi=Math.PI,{sin,cos}=Math;
const node=(tag,cls,into)=>{const el=document.createElement(tag);el.className=cls;into.append(el);return el};
const xy=(el,x,y)=>{el.style.left=x/width*100+'%';el.style.top=y/height*100+'%'};
const layer=node('div','layer',orbit), plate=node('img','plate',layer);
plate.alt='';plate.src='assets/horizon.webp';
const flare=node('div','flare',layer);
xy(flare,967,565);
const tape=node('canvas','tape',layer);
tape.width=1120;tape.height=420;
Object.assign(tape.style,{width:1120/width*100+'%',height:420/height*100+'%'});xy(tape,1000,365);
const brush=tape.getContext('2d');
function plane(points,dx,dy,x,y){
  const element=node('div','face',layer);
  element.style.clipPath='polygon('+points.map(([u,v])=>u/width*100+'% '+v/height*100+'%').join(',')+')';
  return {element,dx,dy,x,y};
}
const base=plane([[956,590],[980,561],[1739,425],[1785,501],[1779,513],[1767,519],[1019,640],[1008,639]],.175,-1,956,590);
const side=plane([[1754,76],[1760,79],[1796,155],[1796,208],[1792,213],[1787,212],[1793,234],[1785,500],[1779,512],[1767,519],[1731,450],[1720,381]],-1,-.04,1758,76);
const front=plane([[955,589],[1034,326],[1045,321],[1039,308],[1051,269],[1057,265],[1751,76],[1759,77],[1758,127],[1755,127],[1755,141],[1748,145],[1744,443],[1737,453],[1720,457],[958,595]],0,0,0,0);
const surfaces=[base,side,front];
const glass=node('div','glass',front.element);
function spindle(x,y,r,angle,ratio,cls){
 const el=node('div','spindle '+cls,glass);el.style.width=2*r/width*100+'%';
 xy(el,x-r,y-r);el.style.transform='rotate('+angle+'deg) scaleY('+ratio+')';
}
spindle(1178,403,71,-43,.65,'a');spindle(1546,321,82,-33,.68,'b');
front.element.append($('.orbit>.emblem').cloneNode(true));
const sheen=node('div','sheen',front.element),star=node('div','glint',layer),rim=node('div','glint cool',layer);
const beam=node('div','sweep',$('.visual'));
const rail=node('div','rail',$('.deck')),pause=node('button','',rail);pause.id='motion';
pause.innerHTML='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="2" width="3.5" height="12" rx="1"/><rect x="9.5" y="2" width="3.5" height="12" rx="1"/></svg><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1 15 8 3 15Z"/></svg>';
rail.append($('#ambience'));
let frozen=reduce.matches;
try{frozen=frozen||localStorage.getItem('vhs-motion')==='off'}catch{}
function labelPause(){
 const txt=(frozen?['Resume motion','Reanudar movimiento','Retomar movimento']:['Pause motion','Pausar movimiento','Pausar movimento'])[language];
 pause.setAttribute('aria-label',txt);pause.title=txt;pause.setAttribute('aria-pressed',String(frozen));
}
hero.addEventListener('languagechange',labelPause);
let t=0,last=0,raf=0,onStage=true,ratio=1,scroll=0,tx=0,ty=0,mx=0,my=0,focus=0,ready=false;
const pivot=[1360,355];
function camera(rx,ry,rz,scale,offX,offY){
 const [cx,cy]=pivot;
 // Rotation about the object pivot, followed by a perspective projection.
 const sx=sin(rx),cxr=cos(rx),sy=sin(ry),cyr=cos(ry),sz=sin(rz),cz=cos(rz);
 const point=(x,y,d)=>{
   const a=x-cx,b=y-cy,z=a*.34+b*.48+d;
   const h=cxr*b-sx*z,q=sx*b+cxr*z,u=cyr*a+sy*q,v=cyr*q-sy*a;
   const w=1-(v-z)/1880;
   return [(cx+offX)*w+scale*(cz*u-sz*h),(cy+offY)*w+scale*(sz*u+cz*h),w];
 };
 for(const f of surfaces){
   const proj=(x,y)=>point(x,y,1.34*(f.dx*(x-f.x)+f.dy*(y-f.y)));
   const o=proj(0,0);
   const basis=(x,y)=>{const a=proj(x,y);return [(a[0]-o[0])/100,(a[1]-o[1])/100,0,(a[2]-o[2])/(100*ratio)]};
   f.element.style.transform='matrix3d('+[...basis(100,0),...basis(0,100),0,0,1,0,o[0]*ratio,o[1]*ratio,0,o[2]].join(',')+')';
 }
 return (x,y,z=0)=>{const p=point(x,y,z);return [p[0]/p[2],p[1]/p[2]]};
}
// A twisting strip of magnetic tape leaves the underside slot. Each cross-section
// has a depth, a twist angle, and a travelling specular band along its near edge.
function ribbon(point){
 const ctx=brush,[ox,oy]=point(1280,539,-34);
 ctx.clearRect(0,0,1120,420);
 let prev;
 for(let i=0;i<=205;i++){
   const k=i/205, x=ox+k*866, angle=k*13.8-1.6*t+.3;
   const y=oy+(634-oy)*(1-Math.exp(-7*k))+30*sin(angle)*Math.min(1,k*6)-165*k**4+17*sin(t*.74+k*7)*k;
   const roll=angle*.63-1.2+.65*sin(k*13-t*.48), r=11*cos(roll);
   const z=80*sin(angle*.6-t*.25),f=1550/(1550-z);
   const dx=1+3*sin(roll),dy=(r<0?-1:1)*(.85+Math.abs(r)*f);
   const a=x-1000+dx,b=y-365-dy,c=x-1000-dx,d=y-365+dy;
   const g=Math.pow(Math.max(0,cos(roll*2-.5)),13),h=Math.pow(Math.max(0,cos(roll*2+.24)),6);
   if(prev){
    const [e,j,l,m]=prev;
    const gradient=ctx.createLinearGradient(a,b,c,d);
    const metal=(r,g,b)=>'rgb('+r+' '+g+' '+b+')';
    gradient.addColorStop(0,metal(58+190*h,35+128*h,17+54*h));
    gradient.addColorStop(.24,metal(15+121*g,9+74*g,9+36*g));
    gradient.addColorStop(.93,metal(22+55*g,13+25*g,10+19*g));
    gradient.addColorStop(1,metal(131+121*g,63+124*g,18+67*g));
    ctx.beginPath();ctx.moveTo(e,j);ctx.lineTo(a+1,b);ctx.lineTo(c+1,d);ctx.lineTo(l,m);ctx.closePath();
    ctx.fillStyle=gradient;ctx.fill();
    ctx.beginPath();ctx.moveTo(l,m);ctx.lineTo(c,d);ctx.lineWidth=1.5;ctx.strokeStyle=metal(100+150*h,49+142*h,17+70*h);ctx.stroke();
   }
   prev=[a,b,c,d];
 }
}
function light(el,pos,power,scale){
 xy(el,...pos);el.style.opacity=power;el.style.transform='translate(-50%,-50%) scale('+scale+')';
}
function flight(){
 const entry=Math.exp(-2.2*t),u=.88*t;
 const move=cos(t*.67)*15-32*entry+mx*22;
 const rise=-25*sin(u)+12*cos(t*.46)+75*entry+my*18-scroll*64;
 const point=camera(.046*sin(u)-.095*my-.12*entry,.086*sin(.78*t-.9)+.12*mx+.08*entry,.037*sin(u+.5)+.024*mx-.11*entry,1+.018*sin(.77*t)+.21*entry+.035*focus,move,rise);
 ribbon(point);
 plate.style.transform='translate3d('+(-mx*9)+'px,'+((scroll*54-my*13)*ratio)+'px,0) scale('+(1.025+.021*sin(t*.42)+.05*scroll)+')';
 const progress=((t+1.6)%7)/7;
 sheen.style.transform='translate3d('+(-18+progress*92)+'%,0,0)';
 const glint=Math.pow(Math.max(0,1-Math.abs(progress-.498)*10),2);
 light(star,point(1392,335),glint,.41+.52*glint);
 const edge=.5+.5*cos(1.33*t),x=1290+390*edge;
 light(rim,point(x,265-(x-1055)*.272),.14+.68*edge**3,1+.56*edge);
 flare.style.opacity=.56+.25*sin(t*1.72);
}
const sparks=Array.from({length:156},()=>({u:Math.random(),k:Math.random()**2,phase:Math.random()*pi*2,spread:Math.random()-.5}));
function scatter(){
 const w=dust.width,h=dust.height;
 ink.clearRect(0,0,w,h);
 const cell=innerWidth<=760,ax=cell?.21:.49,ay=cell?.69:.66;
 const unit=Math.min(1.7,w/1200);
 ink.globalCompositeOperation='lighter';
 for(const p of sparks){
   const f=(p.u+t*(.036+.096*p.k))%1;
   let x=ax+(p.spread*1.65+.08)*f-mx*p.k*.023;
   let y=ay-f*(.28+.57*p.k)+.05*sin(t*.4+p.phase)-my*p.k*.035;
   if(scene){x=(p.u+t*.022+1)%1;y=(p.phase/6.29+1-t*.042%1)%1}
   const r=(.55+p.k*1.75)*unit;
   ink.globalAlpha=(.37+.22*sin(t*2.7+p.phase))*sin(f*pi)**.65*(x<.34&&!cell?.32:1);
   ink.fillStyle=scene===2?(p.k>.4?'#fb7faa':'#71f7ff'):(p.k<.25?'#fff1c8':'#ffaf45');
   ink.beginPath();ink.ellipse(x*w,y*h,r*.82,r*(1+.46*p.k),p.spread,0,2*pi);ink.fill();
 }
 // One short meteor traverses the background sky between light sweeps.
 if(!scene){
  const k=(t+4)%8.6;
  if(k<1.38){
   const f=k/1.38,x=w*((cell?.69:.64)-.32*f),y=h*(.045+.32*f);
   const length=w*.096,tail=ink.createLinearGradient(x,y,x+length,y-h*.096);
   tail.addColorStop(0,'#fffae8');tail.addColorStop(.13,'#c6ebffbd');tail.addColorStop(1,'#5892ff00');
   ink.globalAlpha=.74*sin(f*pi);ink.strokeStyle=tail;ink.lineWidth=1.5*unit;
   ink.beginPath();ink.moveTo(x,y);ink.lineTo(x+length,y-h*.096);ink.stroke();
  }
 }
}
const clips=[];
function preview(parent,name,id){
 const clip=node('video','clip',parent);
 clip.setAttribute('aria-hidden','true');clip.setAttribute('muted','');clip.setAttribute('playsinline','');
 clip.loop=clip.muted=clip.defaultMuted=true;clip.preload='none';
 const obj={clip,name,id,active:false,hot:false,visible:false};clips.push(obj);
 const host=parent.closest('button');
 if(host){
  parent.insertBefore(clip,parent.querySelector('.world-copy'));
  host.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){obj.hot=true;syncClips()}});
  host.addEventListener('pointerleave',()=>{obj.hot=false;syncClips()});
  host.addEventListener('focus',()=>{obj.hot=host.matches(':focus-visible');syncClips()});
  host.addEventListener('blur',()=>{obj.hot=false;syncClips()});
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{obj.visible=entry.intersectionRatio>.57;syncClips()},{threshold:[0,.58]}).observe(host);
  else obj.visible=true;
 }
 clip.onplaying=()=>{if(obj.active)clip.classList.add('playing')};
 clip.onerror=()=>clip.classList.remove('playing');
}
function syncClips(){
 for(const p of clips){
  const active=!document.hidden&&!frozen&&!panel.open&&(p.id?(onStage&&scene===p.id):p.visible&&(p.hot||matchMedia('(hover: none)').matches&&!navigator.connection?.saveData));
  if(active===p.active)continue;
  p.active=active;
  if(active){
    if(!p.clip.hasAttribute('src'))p.clip.src='assets/'+p.name+'-loop.mp4';
    p.clip.play().catch(()=>{if(p.clip.paused)p.clip.classList.remove('playing')});
  }else{
    p.clip.pause();p.clip.classList.remove('playing');
  }
 }
}
for(const [i,name] of ['atlas','pixel'].entries()){
 preview(shots[i+1].querySelector('.art'),name,i+1);
 preview($('[data-channel="'+name+'"]'),name,0);
}
function tick(now){
 raf=requestAnimationFrame(tick);
 if(now-last<1000/32)return;
 const dt=last?Math.min((now-last)/1000,.085):.001;last=now;t+=dt;
 const blend=1-Math.exp(-dt*5.7);
 mx+=(tx-mx)*blend;my+=(ty-my)*blend;
 focus+=((feature.matches(':hover')?1:0)-focus)*blend;
 if(!scene&&ready)flight();
 if(ink)scatter();
}
function update(){
 cancelAnimationFrame(raf);last=0;
 const stop=frozen||document.hidden||panel.open||!onStage;
 document.documentElement.classList.toggle('frozen',frozen);
 hero.classList.toggle('away',stop);
 labelPause();syncClips();if(!stop)raf=requestAnimationFrame(tick);
}
function resize(){
 ratio=orbit.clientWidth/width;
 dust.width=Math.round(dust.clientWidth*Math.min(devicePixelRatio,1.5));dust.height=Math.round(dust.clientHeight*Math.min(devicePixelRatio,1.5));
 if(ready&&(!frozen||orbit.classList.contains('ready')))flight();
}
function trackScroll(){scroll=Math.min(1,Math.max(0,scrollY/hero.clientHeight))}
hero.addEventListener('pointermove',ev=>{
 if(ev.pointerType!=='mouse'||frozen)return;
 tx=2*ev.clientX/innerWidth-1;ty=2*(ev.clientY+scrollY)/hero.clientHeight-1;
},{passive:true});
hero.addEventListener('pointerleave',()=>{tx=ty=0});
pause.onclick=()=>{
 frozen=!frozen;
 try{localStorage.setItem('vhs-motion',frozen?'off':'on')}catch{}
 if(!frozen&&ready&&!orbit.classList.contains('ready')){t=2;flight();orbit.classList.add('ready')}
 if(frozen)hero.getAnimations?.({subtree:true}).forEach(a=>{if(!a.animationName&&a.playState==='running')a.finish()});
 update();
};
window.addEventListener('resize',resize);
window.addEventListener('scroll',trackScroll,{passive:true});
document.addEventListener('visibilitychange',update);
new MutationObserver(update).observe(panel,{attributes:true,attributeFilter:['open']});
reduce.addEventListener?.('change',()=>{frozen=reduce.matches;if(frozen)orbit.classList.remove('ready');else if(ready)orbit.classList.add('ready');update()});
if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{onStage=e.isIntersecting;update()}).observe(hero);
function titleSequence(start){
 if(frozen)return;
 const list=[$('.kicker'),$('#line1'),$('#line2'),$('.stop'),$('#description'),feature];
 list.forEach((el,i)=>{
  const title=i>0&&i<4;
  anim(el,[{opacity:start?.4:0,transform:'translateY('+(title?25:12)+'px)',clipPath:'inset(0 0 '+(title?'35%':'0')+' 0)'},{opacity:1,transform:'translateY(0px)',clipPath:'inset(0 0 0% 0)'}],{delay:[0,50,118,148,174,225][i],duration:start?830:570,easing:'cubic-bezier(.16,.76,.28,1)',fill:'backwards'});
 });
}
hero.addEventListener('scenechange',()=>{
 if(!frozen){
  anim(beam,[{opacity:0,transform:'translateX(-70%)'},{opacity:.69,offset:.46},{opacity:0,transform:'translateX(65%)'}],{duration:790,easing:'ease-in-out'});
  titleSequence(false);
 }
 update();
});
if('IntersectionObserver' in window){
 const enter=new IntersectionObserver(events=>events.forEach(e=>{
   if(!e.isIntersecting)return;
   enter.unobserve(e.target);
   if(frozen)return;
   anim(e.target,[{opacity:.42,translate:'0 24px'},{opacity:1,translate:'0 0'}],{duration:710,delay:innerWidth>760?Number(e.target.dataset.stagger)*85:0,easing:'cubic-bezier(.21,.62,.22,1)',fill:'backwards'});
 }),{threshold:.12});
 $$('.world,.film,.studio-copy,.sign,#contact').forEach(el=>{
  el.dataset.stagger=Array.from(el.parentElement.children).indexOf(el);enter.observe(el);
 });
}
resize();trackScroll();update();titleSequence(true);
Promise.all([plate,$('.orbit>.scene')].map(img=>img.decode())).then(()=>{
 ready=!!brush;
 if(ready&&!frozen){flight();orbit.classList.add('ready')}
}).catch(()=>{ /* The static poster remains available while offline. */ });
})();
