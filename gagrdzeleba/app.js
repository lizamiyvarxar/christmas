const stage=document.getElementById('stage'), C=CONFIG;
let portrait=false, current='cover', timers=[];

const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
/* element with entrance animation */
const el=(cls,inner='',d=0,anim='fade',t=.9,style='')=>`<div class="${cls} in" style="--d:${d}s;--a:${anim};--t:${t}s;${style}">${inner}</div>`;
const next=(to,d)=>`<button class="next in" data-go="${to}" style="--d:${d}s">Next</button>`;
const tile=(cls,to,art,label,d)=>`<button class="tile ${cls} in" data-go="${to}" style="--a:pop;--d:${d}s"><i>${art}</i><span class="in" style="--a:rise;--d:${d+.3}s">${label}</span></button>`;
const typed=text=>`<p class="typed" aria-label="${esc(text)}">${[...text].map(c=>`<span>${esc(c)}</span>`).join('')}</p>`;

/* tree photo positions: [x, y, tilt] */
const TREE={
 wide:[[883,152,0],[815,276,-10],[941,277,11],[754,398,5],[874,396,-3],[998,390,3],[698,536,-2],[829,527,3],[956,527,-1],[1084,529,4],[634,656,8],[765,673,-1],[887,662,3],[1022,660,-3],[1153,652,2]],
 tall:[[388,400,0],[298,556,-8],[478,556,8],[208,722,5],[388,718,-3],[568,722,3],[118,888,-3],[298,884,3],[478,884,-2],[658,888,4],[20,1060,7],[204,1070,-1],[388,1064,3],[572,1070,-3],[756,1058,3]]
};

const SCENES={
 cover:()=>el('abs hang',ART.hang)+el('abs corner',ART.corner,.2)+
   el('center script cover-t',`<h1 class="script">${C.coverTitle}</h1>`,0,'drop',.9,'top:0')+
   `<button class="gift in" data-go="gifts" aria-label="Open the gift" style="--d:.4s;--a:pop">${ART.box}</button>`+
   el('center hint',C.coverHint,.9),
 gifts:()=>el('center menu-t',`<h1 class="script">${C.giftsTitle}</h1>`,0,'fade')+
   tile('t1','letter',ART.envelope,'Message',.15)+tile('t2','memory',ART.bear,'Memories',.3)+tile('t3','flowers',ART.posy,'Flowers',.45),
 letter:()=>el('flk1',ART.flakes)+el('flk2',ART.flakes)+
   el('paper back','',0,'rise')+el('paper mid','',.12,'rise')+el('paper','',.24,'rise')+
   el('note',`<h2>${C.letterTitle}</h2><p>${C.letter}</p>`,.8)+el('pbow',ART.plaidBow,.5,'pop')+
   el('cat',ART.cat,1.1,'up')+next('gifts',1.4),
 memory:()=>el('card',`<div class="lb">${ART.lineBow}</div><p class="in" style="--d:1s">${C.memory}</p>`,0,'fromTL',1.1)+
   el('film','<b>MEMORIES 400</b><img src="images/memory.jpg" alt="Our memory">',.35,'fromR',1.1)+
   el('bs',ART.bigString,.8,'drop')+el('st1',ART.goldStar,1.2,'pop')+el('st2',ART.goldStar,1.35,'pop')+next('wish',1.6),
 wish:()=>el('str',ART.string,0,'drop')+el('center',`<h1 class="script">${C.wishTitle}</h1>`,.1,'drop',.9,'top:0')+
   [1,2,3,4].map(i=>el('pola p'+i,`<img src="images/photo${i}.jpg" alt="Photo ${i}">`,i*.3,'rise')).join('')+
   typed(C.wish)+next('gifts',3.5),
 flowers:()=>el('center',`<h1 class="script">${C.flowersTitle}</h1>`,0,'fade',.9,'top:0')+el('bq',ART.bouquet,.3,'pop')+
   el('sp sp1',ART.sparkle,.8)+el('sp sp2',ART.sparkle,1)+typed(C.flowers)+next('song',.8),
 song:()=>{
   const id=encodeURIComponent(C.youtubeId);
   /* YouTube only plays inside a page served over http(s); opened as a local file we link out instead */
   const video=location.protocol.startsWith('http')
     ?`<div class="screen"><iframe src="https://www.youtube.com/embed/${id}?playsinline=1" title="Christmas song" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`
     :`<a class="screen" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener" aria-label="Play the song on YouTube"><img src="https://img.youtube.com/vi/${id}/hqdefault.jpg" alt="" onerror="this.style.visibility='hidden'"><em></em></a>`;
   return el('center h','CHRISTMAS',0,'drop')+el('center s','song for you',.25)+
     el('player',video,.4,'fromTL',1.1)+el('gbow',ART.ginghamBow,1.2,'pop')+el('disc','<i></i>',1.2,'pop')+
     `<p class="in" style="--d:1.4s;--a:rise">${C.song}</p>`+next('final',1.8)},
 final:()=>{
   const pos=portrait?TREE.tall:TREE.wide;
   return `<button class="top in" data-go="gifts" aria-label="Back to your gifts" style="--a:pop">${ART.glowStar}</button>`+
     pos.map(([x,y,r],i)=>`<img class="ph in" src="images/tree${String(i+1).padStart(2,'0')}.jpg" alt="" style="left:${x}px;top:${y}px;rotate:${r}deg;--a:pop;--d:${.25+i*.16}s">`).join('')+
     el('center final-title',C.finalTitle,2.9,'rise',1.2)}
};
/* which class the page gets, for styling */
const KIND={cover:'cover',gifts:'menu',letter:'letter',memory:'memory',wish:'wish',flowers:'flowers',song:'song',final:'tree'};

function show(name){
  timers.forEach(clearTimeout); timers=[];
  current=name;
  stage.querySelectorAll('.scene').forEach(o=>{o.classList.add('out');o.querySelectorAll('iframe').forEach(f=>f.remove());setTimeout(()=>o.remove(),600)});
  const s=document.createElement('section');
  s.className='scene '+KIND[name]; s.innerHTML=SCENES[name]();
  /* titles are wrapped in a full-width holder; let the CSS position the heading itself */
  s.querySelectorAll('.center>h1').forEach(h=>{h.parentNode.style.position='static';h.style.cssText='position:absolute;left:0;width:100%;text-align:center'});
  stage.appendChild(s);
  document.body.classList.toggle('final',name==='final');
  fitTitles(s); document.fonts&&document.fonts.ready.then(()=>fitTitles(s));
  /* typewriter */
  s.querySelectorAll('.typed span').forEach((c,i)=>timers.push(setTimeout(()=>c.classList.add('on'),900+i*14)));
}

/* shrink long titles so they always stay on one line (wide screens) */
function fitTitles(scene){
  if(portrait) return;
  [['.cover h1',960],['.menu h1',1100],['.wish h1',960],['.note h2',780],['.flowers h1',1100],['.final-title',1500]].forEach(([q,max])=>{
    const t=scene.matches(q.split(' ')[0])?scene.querySelector(q.split(' ')[1]||q):scene.querySelector(q);
    if(!t) return;
    t.style.fontSize=''; t.style.whiteSpace='nowrap';
    const r=document.createRange(); r.selectNodeContents(t);
    const w=r.getBoundingClientRect().width/(stage.getBoundingClientRect().width/1920);
    if(w>max) t.style.fontSize=parseFloat(getComputedStyle(t).fontSize)*max/w+'px';
  });
}

function fit(){
  const p=innerHeight>innerWidth*1.05, changed=p!==portrait; portrait=p;
  stage.classList.toggle('portrait',p);
  const w=p?960:1920, h=p?1700:960, k=Math.min(innerWidth/w,innerHeight/h);
  stage.style.transform=`scale(${k}) translate(-50%,-50%)`;
  if(changed&&current==='final') show('final');
  const c=document.getElementById('snow'); c.width=innerWidth; c.height=innerHeight;
}

stage.addEventListener('click',e=>{const b=e.target.closest('[data-go]'); if(b&&!b.closest('.out')) show(b.dataset.go)});

/* snow on the last page */
const flakes=Array.from({length:170},()=>({x:Math.random(),y:Math.random(),r:Math.random()*2.6+.6,v:Math.random()*.0006+.00025,p:Math.random()*6}));
function snow(t){
  const c=document.getElementById('snow'), g=c.getContext('2d');
  g.clearRect(0,0,c.width,c.height); g.fillStyle='#ffe9d6';
  if(current==='final') for(const f of flakes){
    f.y=(f.y+f.v)%1; g.globalAlpha=.35+f.r/6;
    g.beginPath(); g.arc(f.x*c.width+Math.sin(t/1400+f.p)*8,f.y*c.height,f.r,0,7); g.fill();
  }
  requestAnimationFrame(snow);
}

addEventListener('resize',fit);
fit(); show(location.hash.slice(1) in SCENES?location.hash.slice(1):'cover'); requestAnimationFrame(snow);
