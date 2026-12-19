'use strict';
// Editorial content. English is the default, with an explicit language choice saved on the visitor's device.
const films = [
  {cover:'tattoo',id:'2QKhDbN2pbk',ig:'DgsEVrwPwGZ',time:'0:31',title:['What happens to your skin when you get a tattoo?','¿Qué pasa en tu piel cuando te haces un tatuaje?','O que acontece na pele quando você faz uma tatuagem?']},
  {cover:'mosquito',id:'uOWT7jSzvyg',ig:'DgnkQl2Kllx',time:'0:33',title:['Why do mosquito bites itch?','¿Por qué pican tanto las picaduras de mosquito?','Por que as picadas de mosquito coçam?']},
  {cover:'foot',id:'FYNtEvfniqU',ig:'DgqOzixNxGH',time:'0:33',title:['Why does your foot fall asleep?','¿Por qué se te duerme el pie?','Por que o pé fica dormente?']}
];
const words = {
  home:['Home','Inicio','Início'], channels:['Channels','Canales','Canais'], shorts:['Shorts','Shorts','Shorts'], studio:['Studio','Estudio','Estúdio'],
  contact:['Contact','Contacto','Contato'], touch:['Get in touch','Contacto','Fale conosco'], language:['Language','Idioma','Idioma'], menu:['Menu','Menú','Menu'],
  our:['Our channels','Nuestros canales','Nossos canais'], discover:['Explore channel','Explorar canal','Explorar canal'],
  atlasType:['Geography & history','Geografía e historia','Geografia e história'],pixelType:['Science in pixel art','Ciencia en pixel art','Ciência em pixel art'],
  intro:['Play studio intro','Ver presentación','Ver vinheta'],prev:['Previous scene','Escena anterior','Cena anterior'],next:['Next scene','Siguiente escena','Próxima cena'],
  off:['Sound off','Sin sonido','Som desligado'], on:['Sound on','Con sonido','Som ligado'],
  selected:['Selected shorts','Cortos destacados','Curtas em destaque'],all:['More on YouTube','Más en YouTube','Mais no YouTube'],es:['Spanish','Español','Espanhol'],
  about:['The studio','El estudio','O estúdio'],
  bio1:["VHS Studio is an independent animation studio in Valencia, Spain. We make films about things you can’t see from where you’re standing.","VHS Studio es un estudio de animación independiente en Valencia, España. Hacemos películas sobre lo que escapa a simple vista.","O VHS Studio é um estúdio independente de animação em Valência, na Espanha. Fazemos filmes sobre o que escapa ao nosso olhar."],
  bio2:['On VHS Atlas, we trace borders through towns and across time. On VHS Pixel, we go beneath the skin, rebuilding the science of everyday life one pixel at a time.','En VHS Atlas seguimos las fronteras a través de las ciudades y del tiempo. En VHS Pixel nos metemos bajo la piel para contar la ciencia de lo cotidiano, píxel a píxel.','No VHS Atlas, seguimos as fronteiras pelas cidades e pela história. No VHS Pixel, entramos por baixo da pele para mostrar a ciência do cotidiano, pixel por pixel.'],
  work:['Collaborations, sponsorships and licensing','Colaboraciones, patrocinios y licencias','Parcerias, patrocínios e licenciamento'], top:['Back to top','Volver arriba','Voltar ao topo'],
  copy:['Copy email','Copiar correo','Copiar e-mail'],copied:['Email copied','Correo copiado','E-mail copiado'], close:['Close','Cerrar','Fechar'], skip:['Skip to channels','Ir a los canales','Ir aos canais'],
  label:['Independent film studio','Estudio independiente','Estúdio independente'],main1:['Stories in','Historias en','Histórias em'],main2:['motion','movimiento','movimento'],
  desc:['Original documentaries and animated shorts that reveal how the world works.','Documentales y cortos de animación originales que revelan cómo funciona el mundo.','Documentários e curtas de animação originais que revelam como o mundo funciona.'],
  atlasDesc:['3D maps bring the stories behind borders, cities and countries to life.','Mapas en 3D que dan vida a las historias detrás de fronteras, ciudades y países.','Mapas em 3D dão vida às histórias por trás de fronteiras, cidades e países.'],
  pixelDesc:['A closer look at everyday science through the lens of retro pixel animation.','La ciencia del día a día, vista de cerca a través de la animación en pixel art.','A ciência do dia a dia vista de perto em animações de pixel art.'],
  atlasText:['What happens when an international border runs right through your home? In Baarle, even the position of a front door matters. In Samoa, an entire day disappeared from the calendar. Our first films explore how lines drawn on maps change everyday life.','¿Qué pasa cuando una frontera atraviesa tu casa? En Baarle, hasta la posición de la puerta importa. En Samoa, un día entero desapareció del calendario. Nuestros primeros cortos exploran cómo las líneas de un mapa cambian la vida cotidiana.','O que acontece quando uma fronteira passa no meio da sua casa? Em Baarle, até a posição da porta importa. Em Samoa, um dia inteiro sumiu do calendário. Nossos primeiros curtas exploram como as linhas no mapa mudam o dia a dia.'],
  pixelText:['Why does a tattoo last? What makes a mosquito bite itch? VHS Pixel follows the ink and the insect beneath the surface in animated science shorts told in Spanish.','¿Por qué dura un tatuaje? ¿Por qué pica la picadura de un mosquito? VHS Pixel sigue la tinta y al insecto bajo la piel en cortos de ciencia animados en español.','Por que uma tatuagem dura? Por que a picada do mosquito coça? O VHS Pixel segue a tinta e o inseto por baixo da pele em curtas animados de ciência em espanhol.'],
  inprod:['In production','En producción','Em produção'],website:['Visit VHS Pixel','Visitar VHS Pixel','Visitar VHS Pixel'],
  playYT:['Watch on YouTube','Ver en YouTube','Ver no YouTube'],video:['VHS Studio intro','Presentación de VHS Studio','Vinheta do VHS Studio']
};
const $ = s=>document.querySelector(s);
const $$ = s=>[...document.querySelectorAll(s)];
const langCodes=['en','es','pt'];
let language=0,scene=0;
try {language=Math.max(0,langCodes.indexOf(localStorage.getItem('vhs-language')))} catch{}
const tr = k=>words[k][language];
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const feature=$('#feature'),panel=$('#panel'),inside=$('#inside'),hero=$('.hero'),head=$('#head');
const playIcon=$('#feature .play').outerHTML;
const tracks=$$('.tracks button'),shots=$$('.shot');
const anim=(el,frames,options)=>{if(!reduce.matches && el.animate) el.animate(frames, options)};
function showScene(index,transition=true) {
  scene=(index+3)%3;
  hero.dataset.scene=scene;
  tracks.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===scene)));
  shots.forEach((s,i)=>s.classList.toggle('live',i===scene));
  $('#over').textContent=tr(['label','atlasType','pixelType'][scene]);
  $('#line1').textContent=scene?'VHS':tr('main1');
  $('#line2').textContent=scene?['','Atlas','Pixel'][scene]:tr('main2');
  $('#description').textContent=tr(['desc','atlasDesc','pixelDesc'][scene]);
  feature.querySelector('span').textContent=tr(scene?'discover':'intro');
  feature.querySelector('small').hidden=scene!==0;
  feature.querySelector('svg').style.display=scene?'none':'';
  if(transition) anim($('.copy'),[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:480,easing:'ease-out'});
}
$('#prev').onclick=()=>showScene(scene-1);
$('#next').onclick=()=>showScene(scene+1);
tracks.forEach((b,i)=>b.onclick=()=>showScene(i));
let point=null;
hero.addEventListener('touchstart',ev=>{
  if(ev.touches.length===1 && !ev.target.closest('button'))point=ev.touches[0];
},{passive:true});
hero.addEventListener('touchend',ev=>{
  if(!point)return;
  const dx=ev.changedTouches[0].clientX-point.clientX,dy=ev.changedTouches[0].clientY-point.clientY;
  if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.6)showScene(scene+(dx<0?1:-1));
  point=null;
},{passive:true});
hero.addEventListener('touchcancel',()=>point=null);
// A restrained, user-initiated sound bed. Never plays at page load.
const audio=new Audio();
audio.preload='none';audio.loop=true;audio.volume=.32;audio.src='assets/ambience.m4a';
let wantsAudio=false;
function setSound(){
  const playing=!audio.paused;
  $('#ambience').setAttribute('aria-pressed',String(playing));
  $('#sound').textContent=tr(playing?'on':'off');
}
function syncSound(){
  if(!wantsAudio || panel.open || document.hidden)audio.pause();
  else audio.play().catch(()=>{wantsAudio=false;setSound()});
}
audio.onplaying=audio.onpause=setSound;
$('#ambience').onclick=()=>{wantsAudio=!wantsAudio;syncSound()};
document.addEventListener('visibilitychange',syncSound);
function languageMenu(open){
  $('#languages').hidden=!open;
  $('#lang').setAttribute('aria-expanded',String(open));
}
function mobileMenu(open){
  head.classList.toggle('open',open);
  $('#toggle').setAttribute('aria-expanded',String(open));
}
$('#lang').onclick=()=>{mobileMenu(false);languageMenu($('#languages').hidden)};
$('#toggle').onclick=()=>{languageMenu(false);mobileMenu(!head.classList.contains('open'))};
document.addEventListener('click',e=>{
  if(!e.target.closest('.lang'))languageMenu(false);
  if(!e.target.closest('#toggle'))mobileMenu(false);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(!$('#languages').hidden)$('#lang').focus();
    if(head.classList.contains('open'))$('#toggle').focus();
    languageMenu(false);mobileMenu(false);
  }
  if(panel.open || !hero.contains(document.activeElement))return;
  if(e.key==='ArrowRight')showScene(scene+1);
  if(e.key==='ArrowLeft')showScene(scene-1);
});
function setLanguage(i){
  language=i;
  document.documentElement.lang=langCodes[i];
  $$('[data-i]').forEach(el=>el.textContent=tr(el.dataset.i));
  $$('[data-label]').forEach(el=>el.setAttribute('aria-label',tr(el.dataset.label)));
  $('#lang span').textContent=langCodes[i].toUpperCase();
  $$('#languages button').forEach((el,k)=>el.setAttribute('aria-pressed',String(i===k)));
  $('#selection').innerHTML=films.map((film,n)=>`<button class="film" data-film="${n}" aria-haspopup="dialog"><span class="thumbnail"><img loading="lazy" src="assets/${film.cover}.webp" width="420" height="747" alt=""><span class="round">${playIcon}</span><span class="duration">${film.time}</span></span><span><h3>${film.title[i]}</h3><p>VHS Pixel · ${tr('es')}</p></span></button>`).join('');
  showScene(scene,false);setSound();navState();
}
$$('#languages button').forEach((el,i)=>el.onclick=()=>{
  setLanguage(i);languageMenu(false);$('#lang').focus();
  try{localStorage.setItem('vhs-language',langCodes[i])}catch{}
});
const nav=$$('nav a');
function navState(){
  head.classList.toggle('scrolled',scrollY>30);
  const idx=window.innerHeight+scrollY>=document.documentElement.scrollHeight-4 ? 4 :
    nav.reduce((k,link,i)=>$(link.hash).getBoundingClientRect().top<=Math.max(120,window.innerHeight*.28)?i:k,0);
  nav.forEach((el,i)=>i===idx?el.setAttribute('aria-current','location'):el.removeAttribute('aria-current'));
}
window.addEventListener('scroll',navState,{passive:true});
window.addEventListener('resize',()=>{if(innerWidth>760)mobileMenu(false);navState()});
function display(type,body) {
  panel.className=type;inside.innerHTML=body;
  if(!panel.open)panel.showModal();
  panel.scrollTop=0;syncSound();$('.close').focus({preventScroll:true});
  anim(panel,[{opacity:.1,transform:'scale(.97)'},{opacity:1,transform:'scale(1)'}],{duration:210,easing:'ease-out'});
}
function intro(){
  display('reel',`<span id="modal-title" hidden>${tr('video')}</span><video src="assets/ident.mp4" controls playsinline preload="auto" aria-label="${tr('video')}" poster="assets/cover.jpg"></video>`);
  $('video').play().catch(()=>{});
}
function external(href,txt){return `<a href="${href}" target="_blank" rel="noopener noreferrer">${txt}</a>`}
function channel(name){
  const atlas=name==='atlas';
  const actions=atlas?`<button data-intro>${tr('intro')}</button>`:
    `<button data-selection>${tr('selected')}</button>${external('https://vhspixel.com/',tr('website'))}${external('https://www.youtube.com/@vhspixel','YouTube')}${external('https://www.instagram.com/vhs.pixel/','Instagram')}${external('https://www.tiktok.com/@vhs.pixel','TikTok')}`;
  display('detail',`<img alt="" src="assets/${name}.webp"><article><div class="subline">${tr(name+'Type')}${atlas?' · '+tr('inprod'):''}</div><h2 id="modal-title">VHS ${atlas?'Atlas':'Pixel'}</h2><p>${tr(name+'Text')}</p><div class="network">${actions}</div></article>`);
}
function watch(n) {
  const film=films[n], title=film.title[language];
  display('watch',`<h2 id="modal-title">${title}</h2><iframe allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${title}" referrerpolicy="strict-origin-when-cross-origin" src="https://www.youtube-nocookie.com/embed/${film.id}?autoplay=1&amp;playsinline=1&amp;rel=0"></iframe><div class="video-actions">${external('https://www.youtube.com/watch?v='+film.id,tr('playYT'))}${external('https://www.instagram.com/reel/'+film.ig+'/','Instagram')}</div>`);
}
feature.onclick=()=>scene?channel(scene===1?'atlas':'pixel'):intro();
document.addEventListener('click',({target})=>{
  const b=target.closest('button');
  if(!b)return;
  if(b.hasAttribute('data-intro'))intro();
  if(b.dataset.channel)channel(b.dataset.channel);
  if(b.dataset.film!==undefined)watch(Number(b.dataset.film));
  if(b.hasAttribute('data-selection')){panel.close();location.hash='shorts';$('#shorts').scrollIntoView()}
});
$('.close').onclick=()=>panel.close();
panel.addEventListener('close',()=>{inside.replaceChildren();syncSound()});
panel.onclick=ev=>{if(ev.target===panel)panel.close()};
let copyTimer;
$('#copy').onclick=async()=>{
  const link=$('.mail a');
  try{await navigator.clipboard.writeText(link.textContent);$('#copied').textContent=tr('copied')}
  catch{const range=document.createRange();range.selectNodeContents(link);getSelection().removeAllRanges();getSelection().addRange(range);$('#copied').textContent=tr('copy')}
  clearTimeout(copyTimer);copyTimer=setTimeout(()=>$('#copied').textContent='',2500);
};
setLanguage(language);
// Depth-dependent particles stay clear of the text and stop when the stage is out of view.
const dust=$('#dust'),ctx=dust.getContext('2d');
const particles=Array.from({length:92},()=>({x:Math.random(),y:Math.random(),z:.25+Math.random()*.75,phase:Math.random()*6.28}));
let onscreen=false,frame=0,lastPaint=0;
function resizeDust(){dust.width=Math.round(dust.clientWidth*Math.min(devicePixelRatio,2));dust.height=Math.round(dust.clientHeight*Math.min(devicePixelRatio,2))}
function draw(t){
  if(!onscreen||reduce.matches||document.hidden)return;
  frame=requestAnimationFrame(draw);if(t-lastPaint<32)return;lastPaint=t;
  const w=dust.width,h=dust.height;
  ctx.clearRect(0,0,w,h);
  for(const p of particles){
    const x=(p.x+.000006*t*p.z)%1,y=(p.y+1-(.000017*t*p.z)%1)%1;
    const r=(.35+p.z*.8)*Math.min(1.7,w/1280);
    ctx.globalAlpha=(.28+.18*Math.sin(t*.001+p.phase))*p.z*(x<.3?.5:1);
    ctx.fillStyle=p.phase<4?'#ffbc5f':'#eefaff';
    ctx.beginPath();ctx.arc(w*x,h*y,r,0,Math.PI*2);ctx.fill();
  }
}
function restart(){cancelAnimationFrame(frame);resizeDust();draw(performance.now())}
if(ctx && 'IntersectionObserver' in window){
  new IntersectionObserver(([entry])=>{onscreen=entry.isIntersecting;restart()}).observe(hero);
  window.addEventListener('resize',restart);
  document.addEventListener('visibilitychange',restart);
  reduce.addEventListener?.('change',restart);
}
