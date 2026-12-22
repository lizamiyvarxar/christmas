/* All drawings, as inline SVG */
const svg=(vb,body,cls='')=>`<svg class="${cls}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const star4=(x,y,r,c='#f6e6cf')=>`<path fill="${c}" d="M${x} ${y-r}Q${x+r*.15} ${y-r*.15} ${x+r} ${y}Q${x+r*.15} ${y+r*.15} ${x} ${y+r}Q${x-r*.15} ${y+r*.15} ${x-r} ${y}Q${x-r*.15} ${y-r*.15} ${x} ${y-r}Z"/>`;
const star5=(x,y,r,fill)=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.48:r;p+=(x+q*Math.cos(a)).toFixed(1)+','+(y+q*Math.sin(a)).toFixed(1)+' ';}return `<polygon points="${p}" fill="${fill}" stroke="${fill}" stroke-width="${r*.18}" stroke-linejoin="round"/>`};

const ART={};

/* hanging line ornaments */
(()=>{
 const s='fill="none" stroke="#e9d3b8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
 const str=(x,y)=>`<path ${s} d="M${x} 0V${y}"/>`;
 const tree=(x,y,k)=>`<path ${s} transform="translate(${x} ${y}) scale(${k})" d="M0 0L-18 28H-9L-30 55H-17L-42 88Q0 96 44 86L18 56H30L9 28H18Z"/>`;
 const box=(x,y,k)=>`<g ${s} transform="translate(${x} ${y}) scale(${k})"><path d="M-50 22L-8 12L52 22L8 36ZM-50 22V40L8 56L52 40V22M8 36V56M-42 39L-32 98L10 108L46 94L46 42M10 56V108M-27 17L26 30V50M28 16L-22 31L-22 48"/><path d="M0 13C-35-15-12-25 0 10C8-24 40-12 0 13"/></g>`;
 const sock=(x,y,r)=>`<g ${s} transform="translate(${x} ${y}) rotate(${r})"><path d="M-14 0H18V16H-14ZM-12 16L-8 62Q-42 76-38 92Q-30 108-4 98Q20 86 19 72L16 16"/>${star5(2,38,4,'#e9d3b8')}${star5(-2,62,4,'#e9d3b8')}${star5(-18,86,4,'#e9d3b8')}</g>`;
 ART.hang=svg('0 0 380 480',
  str(46,112)+tree(46,112,.65)+str(92,192)+sock(90,192,14)+str(152,318)+box(152,318,1.05)+str(218,200)+tree(218,200,1)+str(272,140)+box(272,140,.68)+str(342,46)+sock(338,46,8)+
  [[127,40,9],[250,56,5],[303,108,13],[47,212,8],[72,300,11],[215,322,14],[72,402,11],[240,443,9],[162,460,7],[320,272,5],[180,168,7],[261,354,5]].map(a=>star4(...a)).join(''));
})();

/* line tree with dots, bottom right */
ART.corner=svg('0 0 520 240',
 `<g fill="none" stroke="#b98d7c" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M425 15C405 25 440 30 420 8L390 70L405 66L375 120L392 114L355 180L376 172L348 215Q330 240 420 238T508 225L468 160L482 162L450 110L464 112L438 65L448 66Z"/><path d="M10 185L100 180Q125 190 90 215L80 238"/></g>`+
 [[80,40],[102,68],[128,42],[180,68],[230,92],[250,104],[305,34],[322,46],[312,76],[360,76],[345,120],[145,120],[278,152]].map(([x,y],i)=>i%3?`<circle cx="${x}" cy="${y}" r="3" fill="#b98d7c"/>`:star5(x,y,7,'#b98d7c')).join(''));

/* gift box */
ART.box=svg('0 0 420 440',
 `<defs><linearGradient id="rd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a6242a"/><stop offset="1" stop-color="#710b10"/></linearGradient><linearGradient id="cr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbf0da"/><stop offset="1" stop-color="#d5bc99"/></linearGradient></defs>
 <path d="M28 185L392 172L396 410Q396 418 388 419L48 431Q38 431 37 421Z" fill="url(#rd)"/>
 <path d="M18 100L40 34L372 18L396 90Z" fill="#aa2b30"/><path d="M18 100L396 90L398 170L22 188Z" fill="#8f161c"/><path d="M19 101L396 91" stroke="#c94a4c" stroke-width="3"/>
 <path d="M172 25L237 22L250 93L250 176L260 420L196 423L188 180L178 95Z" fill="url(#cr)"/>
 <path d="M28 196L394 182V252L33 268Z" fill="url(#cr)"/>
 <g fill="url(#cr)" stroke="#bfa27c" stroke-width="2" stroke-linejoin="round">
 <path d="M205 215L75 385L125 370L140 418L225 235Z"/><path d="M230 215L360 355L312 355L298 405L210 235Z"/>
 <path d="M205 210C150 150 100 130 80 170C60 220 55 245 90 248C130 255 180 232 205 225Z"/>
 <path d="M228 210C270 145 325 125 340 155C360 195 385 230 350 240C310 255 250 232 228 225Z"/>
 <rect x="197" y="197" width="40" height="38" rx="12"/></g>`);

ART.envelope=svg('0 0 240 170',
 `<rect x="4" y="6" width="232" height="158" rx="6" fill="#e9d5ac"/><path d="M6 162L98 82M234 162L142 82" stroke="#bfa06c" stroke-width="2.5" fill="none"/><path d="M5 8L120 108L235 8" fill="#f1e1bd" stroke="#bfa06c" stroke-width="2.5"/>
 <path d="M120 68c12-4 20 6 26 9 10 5 6 17 8 26-6 6-6 17-17 18-9 8-20 0-28-1-10-4-10-14-14-22 4-9 1-18 12-22 2-7 8-6 13-8Z" fill="#6d1414"/><circle cx="120" cy="97" r="19" fill="#832020" stroke="#4f0b0b" stroke-width="3"/>${star5(120,97,10,'#5c0e0e')}`);

const heart=(x,y,k,c)=>`<path transform="translate(${x} ${y}) scale(${k})" fill="${c}" d="M0 30C-50-5-30-45 0-18C30-45 50-5 0 30Z"/>`;
ART.bear=svg('0 0 200 240',
 `<g fill="#b97f55"><circle cx="62" cy="38" r="24"/><circle cx="148" cy="38" r="24"/><ellipse cx="105" cy="165" rx="62" ry="62"/><ellipse cx="55" cy="208" rx="38" ry="28"/><ellipse cx="158" cy="208" rx="38" ry="28"/><circle cx="105" cy="78" r="58"/></g>
 <g fill="#e7c29c"><circle cx="62" cy="38" r="11"/><circle cx="148" cy="38" r="11"/><ellipse cx="105" cy="100" rx="28" ry="22"/><ellipse cx="46" cy="212" rx="17" ry="15"/><ellipse cx="166" cy="212" rx="17" ry="15"/></g>
 <g fill="#3b1c10"><circle cx="82" cy="76" r="6"/><circle cx="128" cy="76" r="6"/><ellipse cx="105" cy="91" rx="9" ry="6"/></g><path d="M105 96v8m-10 3q10 8 20 0" stroke="#3b1c10" stroke-width="3" fill="none"/>
 ${heart(105,160,1.55,'#f27d98')}<g fill="#b97f55"><ellipse cx="58" cy="155" rx="20" ry="15" transform="rotate(30 58 155)"/><ellipse cx="152" cy="155" rx="20" ry="15" transform="rotate(-30 152 155)"/></g>
 ${heart(27,92,.45,'#ee6c88')}${heart(17,62,.28,'#f7a1b4')}`);

const rose=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#c6202a"/><path d="M${x-r*.6} ${y}a${r*.6} ${r*.6} 0 1 1 ${r*.7} ${r*.6}a${r*.4} ${r*.4} 0 1 1 ${-r*.3} ${-r*.75}a${r*.18} ${r*.18} 0 1 1 ${r*.2} ${r*.3}" fill="none" stroke="#86101a" stroke-width="${r*.13}" stroke-linecap="round"/>`;
ART.posy=svg('0 0 180 240',
 [[50,45],[90,32],[130,45],[30,75],[68,68],[110,68],[150,75],[50,100],[90,95],[130,100]].map(a=>rose(...a,27)).join('')+
 `<path d="M14 105Q90 130 166 105L100 196H80Z" fill="#f4958c"/><path d="M42 135Q90 150 138 135L100 196H80Z" fill="#f7aca3"/><path d="M82 195L68 236L90 226L112 236L98 195Z" fill="#c6402e"/><path d="M90 192C60 170 40 200 66 205Q80 205 90 196C100 205 140 210 120 185Q105 178 90 192Z" fill="#d94c38"/>`);

ART.bouquet=svg('0 0 300 380',
 `<path d="M40 70L90 30L150 55L215 25L262 75L280 165L190 280H115L22 160Z" fill="#ead9bd"/>`+
 [[75,110],[115,205],[190,205]].map(([x,y])=>`<g fill="#4f7438"><ellipse cx="${x-30}" cy="${y}" rx="28" ry="12" transform="rotate(25 ${x-30} ${y})"/><ellipse cx="${x+40}" cy="${y-20}" rx="28" ry="12" transform="rotate(-35 ${x+40} ${y-20})"/></g>`).join('')+
 [[105,80],[160,72],[212,95],[75,125],[135,118],[188,135],[235,145],[100,170],[152,168],[205,185],[140,210]].map(a=>rose(...a,31)).join('')+
 `<path d="M18 150Q80 235 150 225L150 290H112Z" fill="#f3e6cd"/><path d="M282 155Q220 245 140 228L150 290H190Z" fill="#dfcaa6"/><path d="M115 285L90 375L130 348L140 290ZM180 285L218 368L180 352L160 290Z" fill="#b8151f"/><path d="M118 285H184L196 362L150 345L108 362Z" fill="#dcc7a4" opacity=".55"/><path d="M150 278C90 235 70 310 148 290C230 315 215 235 150 278Z" fill="#cf2430"/><rect x="134" y="270" width="32" height="28" rx="8" fill="#a5121d"/>`);

/* bows: plaid for letter, gingham for video */
const bow=(id,base,a,b)=>svg('0 0 200 200',
 `<defs><pattern id="${id}" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="${base}"/><rect width="11" height="22" fill="${a}" opacity=".6"/><rect width="22" height="11" fill="${a}" opacity=".6"/><path d="M0 17H22M17 0V22" stroke="${b}" stroke-width="2"/></pattern></defs>
 <g fill="url(#${id})" stroke="#7d1f1f" stroke-width="1.5"><path d="M92 75L20 150L48 148L52 180L106 82Z"/><path d="M104 75L150 196L162 165L190 175L112 75Z"/><path d="M100 70C60 20 10 5 8 40C4 90 30 105 100 78Z"/><path d="M100 70C130 20 190 12 193 45C200 90 170 100 100 78Z"/><rect x="85" y="58" width="30" height="30" rx="9"/></g>`);
ART.plaidBow=bow('plaid','#b9382e','#5f6b45','#f3d9b5');
ART.ginghamBow=bow('ging','#f4e6e0','#a3242a','#a3242a');

ART.lineBow=svg('0 0 120 90',`<g fill="none" stroke="#8e2b2b" stroke-width="4" stroke-linecap="round"><path d="M60 30C35 0 5 8 14 30S50 34 60 30C85 0 115 8 106 30S70 34 60 30M56 33Q50 60 30 80M64 33Q68 62 90 80"/></g>`);

/* cat sticker */
ART.cat=svg('0 0 220 240',
 `<g stroke="#fff" stroke-width="16" stroke-linejoin="round" fill="#fff"><path d="M30 80L62 108Q110 90 158 108L195 78L190 150Q200 215 110 220Q22 215 32 150Z"/><path d="M62 92Q95 8 165 62L158 92Z"/></g>
 <path d="M30 80L62 108Q110 90 158 108L195 78L190 150Q200 215 110 220Q22 215 32 150Z" fill="#e8c99b"/><path d="M40 98L48 135L66 112ZM185 96L175 135L154 112Z" fill="#e59a92"/><path d="M95 103l5 28 10-25 10 25 6-29" fill="none" stroke="#8a6a48" stroke-width="6"/>
 <g fill="#2b2620"><ellipse cx="78" cy="148" rx="14" ry="16"/><ellipse cx="144" cy="148" rx="14" ry="16"/></g><g fill="#fff"><circle cx="83" cy="142" r="5"/><circle cx="149" cy="142" r="5"/></g>
 <path d="M104 168h14l-7 8zM111 176q-8 12-18 4M111 176q8 12 18 4" stroke="#6b3b30" stroke-width="3" fill="#c96a66"/><g fill="#f0503c" opacity=".85"><ellipse cx="55" cy="177" rx="15" ry="7"/><ellipse cx="168" cy="177" rx="15" ry="7"/></g>
 <path d="M62 92Q95 8 165 62L158 92Z" fill="#d5231f"/><g fill="#fff">${[[90,68],[112,50],[135,62],[115,78],[146,80]].map(([x,y])=>star5(x,y,5,'#fff')).join('')}</g><rect x="55" y="86" width="112" height="18" rx="9" fill="#b39560"/><circle cx="170" cy="62" r="12" fill="#d8c7a0"/>
 <path d="M45 195Q110 232 176 195L172 215Q110 248 50 215Z" fill="#d5231f"/><path d="M52 203l12 20 12-14 12 22 14-17 12 20 12-20 14 16 10-21 12 12 8-18" stroke="#fff" stroke-width="4" fill="none"/>`);

ART.sparkle=svg('0 0 100 100',star4(50,50,48,'#eab85a'));
ART.goldStar=svg('0 0 100 100',star5(50,52,42,'#efc968'));
ART.glowStar=svg('0 0 100 100',star5(50,52,40,'#ffe7a8'));

const lights=(w,n,bulb,cols,sag)=>{let s='',p=`M10 20`;for(let i=0;i<n;i++){const x=10+(i+.5)*(w-20)/n,y=20+Math.sin(i/(n-1)*Math.PI)*sag+(i%2)*6;p+=`L${x} ${y}`;s+=`<g transform="translate(${x} ${y}) rotate(${i%2?-12:14}) scale(${bulb})"><rect x="-6" y="-2" width="12" height="10" rx="2" fill="#56704a"/><path class="bulb" style="animation-delay:${(i%4)*.35}s" d="M-9 8H9Q16 28 0 46Q-16 28-9 8Z" fill="${cols[i%cols.length]}"/></g>`}return `<path d="${p}L${w-10} 20" fill="none" stroke="#56704a" stroke-width="4" stroke-linejoin="round"/>`+s};
ART.string=svg('0 0 420 80',lights(420,13,.55,['#e0453a','#2e9a7d','#f0c552'],14));
ART.bigString=svg('0 0 380 150',lights(380,9,1.3,['#d93a30','#f2e6c8','#0d625c'],40));

/* golden snowflakes cluster */
ART.flakes=(()=>{const f=(x,y,r)=>{let s=`<g transform="translate(${x} ${y})" stroke="#c8913f" stroke-width="${r/11}" stroke-linecap="round">`;for(let i=0;i<8;i++)s+=`<path transform="rotate(${i*45})" d="M0 0V${-r}M0 ${-r*.55}l${-r*.22} ${-r*.22}M0 ${-r*.55}l${r*.22} ${-r*.22}"/>`;return s+'</g>'};
 let s=f(130,88,32)+f(145,198,36)+f(300,20,28)+f(60,278,20)+f(38,112,17)+f(255,157,19)+f(100,348,24)+f(148,288,15);
 [[42,30],[105,58],[55,228],[0,278],[20,340],[52,365],[97,160],[182,243],[240,212],[320,102],[369,52],[215,90],[90,100],[210,30]].forEach(([x,y],i)=>s+=`<circle cx="${x}" cy="${y}" r="${2+i%3}" fill="#d9a552"/>`);
 return svg('0 0 390 390',s)})();
