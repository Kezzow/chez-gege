{
/* =====================================================================
   À MODIFIER : la carte, les prix, les horaires et les sauces
   Une recette se lit de haut en bas, entre les deux pains.
   ===================================================================== */
const TEL = '01 99 00 12 34';
const MENU_PLUS = 4; // supplément frites + boisson

const BURGERS = [
  {id:'gege', name:'Le Gégé', price:8.5, bg:'#FFB4CA', rec:['sauce','oignon','salade','tomate','cheddar','steak'], txt:'Steak smashé, cheddar, salade, tomate, oignon rouge, sauce maison. Celui par lequel on commence.'},
  {id:'dede', name:'Le Double Dédé', price:11, bg:'#D9251D', fg:'#fff', rec:['sauce','pickles','cheddar','steak','bacon','cheddar','steak'], txt:'Deux steaks, deux cheddars, bacon grillé, pickles. À manger penché vers l’avant.'},
  {id:'frerot', name:'Le Frérot', price:9.5, bg:'#FFC42E', rec:['sauce:#F0641E','frites','cheddar','steak','salade'], txt:'Les frites sont dans le burger, avec steak, cheddar et sauce samouraï. Oui, dedans.'},
  {id:'cocotte', name:'La Cocotte', price:9, bg:'#FFC42E', rec:['sauce:#FFF6E6','pickles','salade','poulet'], txt:'Poulet pané qui croustille, pickles, salade et sauce blanche aux herbes.'},
  {id:'lendemain', name:'Le Lendemain', price:10.5, bg:'#FFB4CA', rec:['oeuf','bacon','cheddar','steak','sauce'], txt:'Œuf au plat, bacon, steak, cheddar. Pensé pour les dimanches difficiles.'},
  {id:'jardin', name:'Le Jardin de Mamie', price:8.5, bg:'#D9251D', fg:'#fff', rec:['sauce:#E9A91C','oignon','tomate','salade','galette'], txt:'Galette de pommes de terre dorée, tomate, oignon, salade, sauce curry. Sans viande.'}
];
const SIDES = [
  {id:'frites', name:'Frites maison', price:3.5, art:'frites'},
  {id:'fritesch', name:'Frites cheddar', price:5, art:'fritesch'},
  {id:'rings', name:'Oignons frits', price:4.5, art:'rings'},
  {id:'limo', name:'Limonade', price:2.5, art:'limo'},
  {id:'shake', name:'Milkshake fraise', price:5, art:'shake'},
  {id:'cookie', name:'Cookie tiède', price:2.5, art:'cookie'}
];
const INGS = [ // clé, nom, prix
  ['steak','Steak',2.5],['poulet','Poulet pané',2.5],['galette','Galette',2],
  ['cheddar','Cheddar',1],['bacon','Bacon',1.5],['oeuf','Œuf',1],
  ['salade','Salade',.5],['tomate','Tomate',.5],['oignon','Oignon',.5],
  ['pickles','Pickles',.5],['frites','Frites',1],['sauce','Sauce',.5]
];
const BREAD = 3, MAXI = 10;
const SAUCES = [ // nom, couleur, couleur du texte, piquant 0-4, texte
  ['Gégé','#FF8A73','#3A0B16',1,'La maison. Tomate, moutarde, cornichon et un truc que Gégé refuse de dire.'],
  ['Ketchup','#D9251D','#FFFFFF',0,'Rien à prouver. Va avec tout, surtout avec les frites.'],
  ['Moutarde','#FFC42E','#3A0B16',2,'Celle qui monte au nez pile quand quelqu’un te parle.'],
  ['Blanche','#FFF6E6','#3A0B16',0,'Yaourt, ail, herbes. Prévois un chewing-gum pour après.'],
  ['Curry','#E9A91C','#3A0B16',1,'Douce, un peu sucrée. La préférée de ceux qui disent ne pas aimer le curry.'],
  ['Samouraï','#F0641E','#2B0710',4,'Elle pique vraiment. On te l’avait dit, on te le redit.'],
  ['Barbecue','#5E1F16','#FFFFFF',1,'Fumée, collante, impossible à enlever d’un tee-shirt blanc.']
];
const DAYS = ['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'];
const MIDI = [690,840]; // minutes depuis minuit
const HOURS = [[[1080,1320]],[],[MIDI,[1110,1320]],[MIDI,[1110,1320]],[MIDI,[1110,1320]],[MIDI,[1110,1410]],[MIDI,[1110,1410]]];
const DEALS = ['Le Lendemain passe à 9 €','Gégé dort','Un cookie acheté, un cookie offert','Limonade offerte avec un Gégé','Frites cheddar au prix des frites','Le Double Dédé à 10 €','Sauces à volonté'];

/* ===== Outils ===== */
const $ = s => document.querySelector(s);
const eur = n => n.toLocaleString('fr-FR',{style:'currency',currency:'EUR',minimumFractionDigits:n%1?2:0});
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v,a=0,b=1) => Math.min(b,Math.max(a,v));
const rnd = (a,b) => a+Math.random()*(b-a);
const store = {get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const EASE = 'cubic-bezier(.23,1,.32,1)', BACK = 'cubic-bezier(.34,1.56,.64,1)';

/* ===== Illustrations : chaque couche fait 400 de large, h = place prise dans la pile ===== */
const frill = (x0,x1,n,y,a,b,f) => {const w=(x1-x0)/n;let d=`M${x0} 0H${x1}V${y}`;for(let i=0;i<n;i++)d+=`q${-w/2} ${i%2?a:b} ${-w} 0`;return `<path d="${d}Z" fill="${f}"/>`};
const seeds = [[96,62,-30],[140,38,-18],[196,24,0],[252,34,16],[306,58,30],[166,66,-10],[236,68,12],[118,92,-20],[288,94,20]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="9" ry="5" fill="#FFF0CC" transform="rotate(${r} ${x} ${y})"/>`);
const bumps = (n,y,r,f) => Array.from({length:n},(_,i)=>`<circle cx="${24+i*352/(n-1)}" cy="${y+(i%3)*2}" r="${r+(i%2)*3}" fill="${f}"/>`).join('');
const LAYER = {
  haut:{h:120,d:`<path d="M20 110C20 34 104 2 200 2s180 32 180 108q0 20-22 20H42q-22 0-22-20Z" fill="url(#gBun)"/><path d="M380 110q0 20-22 20H42q-20 0-22-17c90 20 250 14 322-68 24 16 38 37 38 65Z" fill="#B9560F" opacity=".3"/><path d="M50 84C62 56 86 38 112 28" stroke="#FFE7B8" stroke-width="11" stroke-linecap="round" fill="none"/>`},
  bas:{h:54,d:`<path d="M24 12Q24 0 38 0H362q14 0 14 12v10q0 34-46 34H70Q24 56 24 22Z" fill="url(#gBun)"/><path d="M376 16v6q0 34-46 34H70Q34 56 26 34c100 14 270 12 350-18Z" fill="#B9560F" opacity=".32"/><rect x="28" width="344" height="9" rx="4.500" fill="#FFE3AE"/>`},
  steak:{h:44,d:`<g transform="translate(0 16)">${frill(12,388,11,18,18,26,'#4A1B0B')}</g>`+`<path d="M34 0H366q24 0 24 20t-24 22H34Q10 42 10 20T34 0Z" fill="url(#gPat)"/><g fill="#B5653C">${[[46,14,9],[92,24,7],[140,12,10],[196,22,8],[246,13,9],[300,24,7],[348,14,8]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.45}"/>`).join('')}</g>`},
  poulet:{h:46,d:bumps(13,34,12,'#B9620F')+`<rect x="12" y="2" width="376" height="38" rx="19" fill="url(#gPou)"/>`+bumps(11,8,9,'#F7B850')+`<g fill="#FFD88A">${[40,96,150,210,262,330].map((x,i)=>`<circle cx="${x}" cy="${18+i%3*7}" r="${4+i%2*2}"/>`).join('')}</g>`},
  galette:{h:36,d:`<rect x="16" y="0" width="368" height="36" rx="16" fill="url(#gPou)"/><g stroke="#FFD98A" stroke-width="5" stroke-linecap="round">${[36,70,108,142,182,220,254,292,328,356].map((x,i)=>`<path d="M${x} ${10+i%3*7}l${i%2?20:-14} ${i%2?7:9}"/>`).join('')}</g>`},
  cheddar:{h:12,d:`<path d="M12 5q0-5 6-5H382q6 0 6 5v7q0 6-10 6H334q-12 0-16 16-6 26-18 26t-17-24q-4-18-20-18H172q-12 0-18 12l-24 32q-9 11-18 0L86 30Q78 18 64 18H22q-10 0-10-6Z" fill="url(#gChe)"/><path d="M20 4H378" stroke="#FFE68F" stroke-width="4" stroke-linecap="round"/>`},
  salade:{h:18,d:frill(6,394,9,10,30,20,'#4E9422')+frill(2,398,11,6,14,26,'url(#gSal)')+`<path d="M12 5H388" stroke="#CDEB8F" stroke-width="4" stroke-linecap="round"/>`},
  tomate:{h:21,d:[[26,172],[204,170]].map(([x,w])=>`<rect x="${x}" width="${w}" height="21" rx="10" fill="url(#gTom)"/><rect x="${x+12}" y="4" width="${w-40}" height="5" rx="2.500" fill="#FF9C8C"/>`).join('')},
  oignon:{h:13,d:[[30,110],[150,96],[256,116]].map(([x,w])=>`<rect x="${x}" width="${w}" height="13" rx="6.500" fill="#A62C6B"/><rect x="${x+7}" y="4" width="${w-14}" height="5" rx="2.500" fill="#FFDDEE"/>`).join('')},
  pickles:{h:14,d:[40,132,224,316].map((x,i)=>`<rect x="${x}" y="${i%2}" width="${i==3?66:82}" height="14" rx="7" fill="#5C8A1E"/><rect x="${x+8}" y="${4+i%2}" width="${i==3?48:62}" height="5" rx="2.500" fill="#B9D55B"/>`).join('')},
  bacon:{h:17,d:['#A8271F 17 9','#FFB9A6 5 7'].map(s=>{const [c,w,y]=s.split(' ');return `<path d="M10 ${y}q24-15 47.500 0t47.500 0 47.500 0 47.500 0 47.500 0 47.500 0 47.500 0 47.500 0" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`}).join('')},
  oeuf:{h:18,d:`<path d="M34 5Q70-3 130 1T270 0t100 6q24 5 14 15-9 8-30 7-12 0-16 14-5 18-18 17t-16-20q-3-12-26-11H150q-14 0-18 9-5 14-16 13t-14-14q-2-8-18-8H50Q18 26 14 16T34 5Z" fill="#FFFDF7"/><path d="M146 6q54-22 108 0v8q-4 5-12 5-9 0-12 14-4 15-13 14t-12-16q-3-12-14-12h-32q-12 0-13-6Z" fill="#FFAE0D"/>`},
  frites:{h:28,d:[[4,12,-4],[70,3,3],[140,14,-5],[214,4,4],[286,12,-3],[36,1,5],[176,0,-3],[256,16,5],[108,16,2]].map(([x,y,r])=>`<rect x="${x}" y="${y}" width="108" height="14" rx="3" fill="url(#gFri)" stroke="#E39E1D" stroke-width="1.500" transform="rotate(${r} ${x+54} ${y})"/>`).join('')},
  sauce:{h:8,d:c=>`<path d="M20 4q0-4 6-4H374q6 0 6 4v3q0 6-9 6H262q-10 0-13 12-4 20-14 20t-13-20q-3-12-14-12H96q-9 0-12 9-3 13-11 13t-11-13q-3-9-12-9H29q-9 0-9-6Z" fill="${c||'#FF8A73'}"/>`}
};
const part = k => {const [n,c]=k.split(':'),l=LAYER[n];return {h:l.h,d:typeof l.d=='function'?l.d(c):l.d+(n=='haut'?seeds.join(''):'')}};
const svg1 = (k,at='') => {const p=part(k);return `<svg viewBox="0 0 400 ${p.h}" ${at} aria-hidden="true">${p.d}</svg>`};
const stackG = (rec,cls='ly') => {
  const all=['haut',...rec,'bas'].map(part), n=all.length; let y=0;
  const out=all.map((p,i)=>{const g=`<g class="${cls}" transform="translate(0 ${y})"><g style="--o:${(i-(n-1)/2).toFixed(1)};--k:${n-1-i};--r:${i%2?9:-9}deg">${p.d}</g></g>`;y+=p.h;return g});
  return {h:y+2,g:out.reverse().join('')};
};
const burger = rec => {const s=stackG(rec);return `<svg viewBox="0 0 400 ${s.h}" aria-hidden="true">${s.g}</svg>`};

const sticks = [[52,40,-14],[70,22,-7],[88,34,-3],[104,14,3],[122,30,6],[140,22,11],[154,44,17],[62,54,-10],[96,48,0],[130,50,9]];
const cone = ch => sticks.map(([x,y,r])=>`<rect x="${x-8}" y="${y}" width="16" height="110" rx="3" fill="url(#gFri)" stroke="#E39E1D" stroke-width="1.500" transform="rotate(${r} ${x} 150)"/>`).join('')
  +(ch?`<path d="M44 74q20-20 52-14t62 8q10 12-6 18-8 2-9 18t-11 14-9-18-14-8-8 22-13 16-10-20-14-12-18-6-2-18Z" fill="url(#gChe)"/>`:'')
  +`<path d="M38 88q62 26 124 0l-16 100q-1 8-9 8H63q-8 0-9-8Z" fill="#D9251D"/><path d="M162 88l-16 100q-1 8-9 8h-22l16-98q16-3 31-10Z" fill="#A8150E" opacity=".55"/><circle cx="94" cy="146" r="21" fill="#fff"/><path d="M80 143a14 12 0 0 1 28 0Z" fill="#E88B2B"/><rect x="79" y="146" width="30" height="5" rx="2.500" fill="#57230F"/><path d="M81 154h26q0 7-9 7h-8q-9 0-9-7Z" fill="#E88B2B"/>`;
const ART = {
  frites:cone(0), fritesch:cone(1),
  rings:[[66,132,-8],[134,128,10],[100,82,0]].map(([x,y,r])=>`<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y+8}" rx="50" ry="36" fill="#B9620F"/><path fill-rule="evenodd" d="M${x-50} ${y}a50 36 0 1 0 100 0a50 36 0 1 0-100 0ZM${x-22} ${y}a22 14 0 1 1 44 0a22 14 0 1 1-44 0Z" fill="url(#gPou)"/><path d="M${x-36} ${y-10}q12-16 32-17" stroke="#FFDD9A" stroke-width="6" stroke-linecap="round" fill="none"/></g>`).join(''),
  limo:`<path d="M118 60l16-52 22-5" stroke="#D9251D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M48 48H152L140 188q-1 8-9 8H69q-8 0-9-8Z" fill="#fff"/><path d="M52 78q24-12 48 0t48 0l-9 108q-1 6-7 6H70q-6 0-7-6Z" fill="#FFE05A"/><rect x="72" y="92" width="26" height="26" rx="6" fill="#fff" opacity=".75" transform="rotate(-12 85 105)"/><rect x="104" y="116" width="26" height="26" rx="6" fill="#fff" opacity=".75" transform="rotate(14 117 129)"/><circle cx="52" cy="50" r="27" fill="#F2B90F"/><circle cx="52" cy="50" r="21" fill="#FFF3A8"/><path d="M52 32v36M36 41l32 18M68 41L36 59" stroke="#F2B90F" stroke-width="4"/>`,
  shake:`<path d="M116 48l12-42" stroke="#D9251D" stroke-width="10" stroke-linecap="round"/><path d="M50 78H150L134 176q-2 8-10 8H76q-8 0-10-8Z" fill="#FF8FB0"/><path d="M150 78l-16 98q-2 8-10 8h-18l18-106Z" fill="#D9527C" opacity=".5"/><rect x="62" y="184" width="76" height="13" rx="6" fill="#fff"/><path d="M42 80q-6-20 16-24 2-26 36-24 14-14 30 2 26 0 24 24 18 6 10 22Z" fill="#fff"/><path d="M50 80h100q-4 10-14 8t-14 12-14-6-16-2-14 8-12-10-16-10Z" fill="#FFD0DE"/><circle cx="88" cy="26" r="14" fill="#D9251D"/><circle cx="84" cy="21" r="4" fill="#FF9C8C"/>`,
  cookie:`<circle cx="102" cy="110" r="80" fill="#A85C1C"/><circle cx="98" cy="102" r="80" fill="#E3A04B"/><path d="M34 78q14-34 48-42" stroke="#F7CB86" stroke-width="9" stroke-linecap="round" fill="none"/>${[[70,74,13],[118,58,11],[144,96,14],[98,104,12],[62,122,14],[114,146,15],[152,136,9]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#4A1B0B"/><circle cx="${x-r*.3}" cy="${y-r*.3}" r="${r*.25}" fill="#A4552F"/>`).join('')}`
};
const art = k => `<svg viewBox="0 0 200 200" aria-hidden="true">${ART[k]}</svg>`;
const face = `<g class="eyes"><g><ellipse cx="158" cy="78" rx="21" ry="26" fill="#fff"/><circle class="pu" cx="160" cy="82" r="11" fill="#3A0B16"/><rect class="lid" x="135" y="50" width="46" height="56" rx="20" fill="#F0A443"/></g><g><ellipse cx="242" cy="78" rx="21" ry="26" fill="#fff"/><circle class="pu" cx="240" cy="82" r="11" fill="#3A0B16"/><rect class="lid" x="219" y="50" width="46" height="56" rx="20" fill="#F0A443"/></g></g><path d="M176 104q24 12 48 0-2 22-24 22t-24-22Z" fill="#3A0B16"/><path d="M190 119q12-9 22 0-4 6-12 6-7 0-10-6Z" fill="#FF6F86"/><ellipse cx="122" cy="102" rx="13" ry="8" fill="#F5493B" opacity=".45"/><ellipse cx="278" cy="102" rx="13" ry="8" fill="#F5493B" opacity=".45"/>`;

/* ===== Accueil : la mascotte ===== */
const hero = stackG(['salade','tomate','cheddar','steak','sauce'],'st').g.replace(/<g class="st"/g,'<g').replace(/<g style="/g,'<g class="fall" style="');
const cut = hero.lastIndexOf('</g></g>');
const glove = `<g fill="#fff"><ellipse cx="-14" cy="-24" rx="9" ry="17" transform="rotate(-18 -14 -24)"/><ellipse cx="4" cy="-29" rx="9" ry="18"/><ellipse cx="21" cy="-22" rx="9" ry="16" transform="rotate(20 21 -22)"/><ellipse cx="-27" cy="0" rx="8" ry="15" transform="rotate(-62 -27 0)"/><circle r="25"/></g><path d="M-14 20q14 9 28 0" stroke="#FFB4CA" stroke-width="5" stroke-linecap="round" fill="none"/>`;
const shoe = f => `<g transform="scale(${f} 1)"><path d="M-20-12h30q8 18 34 20 14 2 14 16H-20Z" fill="#D9251D"/><rect x="-24" y="20" width="86" height="12" rx="6" fill="#fff"/><path d="M8-2l12-7M16 8l12-8" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>`;
$('#gege').innerHTML = `<svg viewBox="0 0 560 590" aria-hidden="true">
  <ellipse cx="280" cy="576" rx="200" ry="14" fill="#C97E00" opacity=".45"/>
  <g class="squash" id="squash">
    <g class="limb" style="transform-origin:280px 400px"><path d="M212 380q-6 80-10 160M348 380q6 80 10 160" stroke="#3A0B16" stroke-width="15" stroke-linecap="round" fill="none"/><g transform="translate(202 545)">${shoe(-1)}</g><g transform="translate(358 545)">${shoe(1)}</g></g>
    <g class="breath">
      <g class="limb" style="transform-origin:98px 290px"><g class="wave"><path d="M110 292C40 312 18 252 44 190" stroke="#3A0B16" stroke-width="15" stroke-linecap="round" fill="none"/><g transform="translate(46 172)">${glove}</g></g></g>
      <g class="limb" style="transform-origin:460px 300px"><path d="M450 296c62 26 88-14 66-62" stroke="#3A0B16" stroke-width="15" stroke-linecap="round" fill="none"/><g transform="translate(420 62) rotate(8) scale(.84)">${ART.frites}</g><g transform="translate(508 222) rotate(-70) scale(.9)">${glove}</g></g>
      <g transform="translate(80 118)">${hero.slice(0,cut)+face+hero.slice(cut)}</g>
    </g>
  </g></svg>`;

const titre = $('#title'), drips = {3:['.52em','0s','46%'],7:['.34em','-2s','40%'],8:['.62em','-3.500s','50%'],22:['.44em','-1.200s','50%'],24:['.3em','-4s','38%']};
let ci = 0;
titre.innerHTML = titre.textContent.split(' ').map(w=>`<span class="w" aria-hidden="true">${[...w].map(c=>{ci++;const d=drips[ci];return `<span class="c" style="--i:${ci}">${c}${d?`<i class="d" style="--l:${d[0]};--t:${d[1]};--x:${d[2]}"></i>`:''}</span>`}).join('')}</span>`).join(' ');

const pupils = [...document.querySelectorAll('.pu')];
let eyeRaf = 0;
addEventListener('pointermove',e=>{
  if(eyeRaf||calm)return;
  eyeRaf=requestAnimationFrame(()=>{eyeRaf=0;
    const r=$('#gege').getBoundingClientRect(); if(r.bottom<0)return;
    const a=Math.atan2(e.clientY-(r.top+r.height*.33),e.clientX-(r.left+r.width/2)),d=Math.min(9,Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height*.33)/22);
    for(const p of pupils)p.style.transform=`translate(${Math.cos(a)*d}px,${Math.sin(a)*d*1.2}px)`;
  });
},{passive:true});

/* Appuyer sur Gégé : il gicle et ça tache */
const STAIN = ['#D9251D','#FF6F55','#FFC42E','#FFFFFF'];
const blob = (s,c) => {const n=9,p=Array.from({length:n},(_,i)=>{const a=i/n*6.283,r=rnd(24,40);return [50+Math.cos(a)*r,50+Math.sin(a)*r]});
  let d='';p.forEach((q,i)=>{const w=p[(i+1)%n],m=[(q[0]+w[0])/2,(q[1]+w[1])/2];d+=i?`Q${q} ${m}`:`M${[(p[n-1][0]+q[0])/2,(p[n-1][1]+q[1])/2]}Q${q} ${m}`});
  return `<svg viewBox="0 0 100 100" width="${s}" height="${s}"><path d="${d}Z" fill="${c}"/><circle cx="${rnd(0,12)}" cy="${rnd(10,90)}" r="${rnd(3,6)}" fill="${c}"/><circle cx="${rnd(88,104)}" cy="${rnd(10,90)}" r="${rnd(3,7)}" fill="${c}"/><ellipse cx="40" cy="36" rx="8" ry="4" fill="#fff" opacity=".4" transform="rotate(-30 40 36)"/></svg>`};
$('#gege').addEventListener('click',()=>{
  const st=$('#stains'),H=$('#hero').getBoundingClientRect(),r=$('#gege').getBoundingClientRect();
  if(!calm)$('#squash').animate([{transform:'none'},{transform:'scale(1.14,.74)',offset:.22},{transform:'scale(.93,1.09)',offset:.5},{transform:'scale(1.03,.97)',offset:.75},{transform:'none'}],{duration:620,easing:'ease-out'});
  const cx=r.left-H.left+r.width/2, cy=r.top-H.top+r.height*.52;
  for(let i=0;i<7;i++){
    const s=rnd(26,96),x=rnd(.03,.95)*H.width,y=rnd(.12,.84)*H.height,el=document.createElement('div');
    el.className='drop';el.style.cssText=`left:${x-s/2}px;top:${y-s/2}px`;el.innerHTML=blob(s,STAIN[Math.random()*4|0]);st.append(el);
    if(!calm)el.animate([{transform:`translate(${cx-x}px,${cy-y}px) scale(.3)`,easing:'cubic-bezier(.2,.6,.4,1)'},{transform:`translate(${(cx-x)*.45}px,${(cy-y)*.45-130}px) scale(.45)`,offset:.5,easing:'cubic-bezier(.5,0,.8,.5)'},{transform:'scale(.6)',offset:.86},{transform:'scale(1.12)',offset:.93},{transform:'none'}],{duration:rnd(480,760),fill:'backwards'});
  }
  while(st.children.length>42)st.firstChild.remove();
  $('#wipe').hidden=false;
});
$('#wipe').addEventListener('click',()=>{
  $('#wipe').hidden=true;
  const all=[...$('#stains').children];
  if(calm)return all.forEach(e=>e.remove());
  all.sort((a,b)=>a.offsetLeft-b.offsetLeft).forEach((e,i)=>{e.animate([{},{transform:'translateX(90px) scale(1.3,.5)',opacity:0}],{duration:260,delay:i*14,easing:EASE,fill:'forwards'}).onfinish=()=>e.remove()});
});

/* ===== Burger éclaté ===== */
const PARTS = [['haut','Pain brioché','Toasté au beurre'],['sauce','Sauce Gégé','Recette secrète'],['oignon','Oignon rouge','Coupé très fin'],['salade','Salade','Pour la conscience'],['tomate','Tomate','Deux tranches mûres'],['cheddar','Cheddar','Fondu sur la plaque'],['steak','Steak smashé','Bords croustillants'],['pickles','Pickles','Pour réveiller tout ça'],['bas','L’autre pain','Il encaisse, en silence']];
$('#stage').innerHTML = PARTS.map(([k,n,t],i)=>`<div class="row" style="z-index:${20-i}">${svg1(k)}<p class="lab ${i%2?'l':'r'}"><b>${n}</b><span>${t}</span></p></div>`).join('');
const rows=[...document.querySelectorAll('.row')], labs=rows.map(r=>r.querySelector('.lab')), hs=PARTS.map(p=>LAYER[p[0]].h), sumH=hs.reduce((a,b)=>a+b);
let W=0,S=0,bw=0;
const side=()=>matchMedia('(max-width:860px)').matches;
const measure=()=>{const st=$('#stage');W=st.clientWidth;S=st.clientHeight;bw=Math.min(side()?Math.min(W*.44,270):W*.4,390,S*.62);rows.forEach(r=>{r.style.width=bw+'px';r.style.marginLeft=-bw/2+'px'});boom()};
const boom=()=>{
  const r=$('#boom').getBoundingClientRect(),vh=innerHeight;
  if(r.bottom<-100||r.top>vh+100)return;
  const p=calm?1:clamp(-r.top/(r.height-vh)/.78), e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
  const s=bw/400,T=sumH*s,gap=Math.max(0,(S-T-6)/(rows.length-1));
  let y=0;
  rows.forEach((el,i)=>{
    const ty=(1-e)*((S-T)/2)+y+i*gap*e, tw=(1-e)*0+Math.sin(p*Math.PI)*(i%2?5:-5);
    el.style.transform=`translateY(${ty.toFixed(1)}px) rotate(${tw.toFixed(2)}deg)`;
    const o=clamp((e-.45-i*.03)/.25);
    labs[i].style.opacity=o;labs[i].style.transform=`translate(${(i%2&&!side()?-1:1)*(1-o)*24}px,-50%)`;
    y+=hs[i]*s;
  });
};
let sRaf=0;
addEventListener('scroll',()=>{sRaf||=requestAnimationFrame(()=>{sRaf=0;boom()})},{passive:true});
const roStage=new ResizeObserver(measure);roStage.observe($('#stage'));measure();

/* ===== Coulures ===== */
document.querySelectorAll('.drip').forEach((s,k)=>{
  let d='M0-2H1440V18',x=1440;const L=[34,74,22,52,96,28,60,18,82,40,24,68,46,88,30,58];
  for(let i=0;x>0;i++){const w=[44,34,52,38,46][(i+k)%5],g=[58,40,76,48][(i+k)%4],l=L[(i*3+k*5)%16];
    d+=`h${-g/2}q-9 0-10 12v${l}a${w/2-10} ${w/2-10} 0 0 1${-(w-20)} 0v${-l}q-1-12-10-12h${-g/2}`;x-=g+w}
  s.setAttribute('viewBox','0 0 1440 110');s.setAttribute('preserveAspectRatio','xMidYMin slice');s.setAttribute('aria-hidden','true');
  s.innerHTML=`<path d="${d}H-60V-2Z" style="fill:${s.dataset.c}"/>`;
});

/* ===== Carte ===== */
$('#burgers').innerHTML = BURGERS.map(b=>`<article class="card" style="--bg:${b.bg};--fg:${b.fg||'#3A0B16'}"><div class="art">${burger(b.rec)}</div><h3>${b.name}</h3><p>${b.txt}</p><div class="buy"><b>${eur(b.price)}</b><button class="add" type="button" data-add="${b.id}" aria-label="Ajouter ${b.name}">Ajouter</button></div></article>`).join('');
$('#sides').innerHTML = SIDES.map(s=>`<article class="side">${art(s.art)}<strong>${s.name}</strong><button class="add" type="button" data-add="${s.id}" aria-label="Ajouter ${s.name}, ${eur(s.price)}">${eur(s.price)}</button></article>`).join('');
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-add]');if(!b)return;
  const it=[...BURGERS,...SIDES].find(x=>x.id===b.dataset.add);
  addCart({key:it.id,name:it.name,price:it.price,rec:it.rec||null,art:it.art||null});
  fly(b.closest('article').querySelector('svg'));
});

/* ===== Commande ===== */
let cart = store.get('gege-cart',[]);
if(!Array.isArray(cart))cart=[];
const known = k => LAYER[String(k).split(':')[0]] && /^[a-z]+(:#[0-9A-F]{6})?$/i.test(k);
cart = cart.filter(c=>c&&c.qty>0&&c.price>=0&&(c.rec?c.rec.every(known):ART[c.art]));
const lineTot = c => (c.price+(c.menu?MENU_PLUS:0))*c.qty;
const total = () => cart.reduce((s,c)=>s+lineTot(c),0);
const count = () => cart.reduce((s,c)=>s+c.qty,0);
const save = () => {store.set('gege-cart',cart);$('#cartN').textContent=count();$('#cartBtn').setAttribute('aria-label',`Ma commande, ${count()} article${count()>1?'s':''}`)};
function addCart(o){const f=cart.find(c=>c.key===o.key);f?f.qty++:cart.push({...o,qty:1,menu:false});save()}
function fly(src){
  const b=$('#cartN'),bump=()=>b.animate([{transform:'none'},{transform:'scale(1.5)'},{transform:'none'}],{duration:320,easing:EASE});
  if(calm||!src)return;
  const a=src.getBoundingClientRect(),z=b.getBoundingClientRect(),c=src.cloneNode(true);
  c.style.cssText=`position:fixed;z-index:50;left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px;margin:0;pointer-events:none`;
  document.body.append(c);
  const dx=z.left+z.width/2-a.left-a.width/2,dy=z.top+z.height/2-a.top-a.height/2;
  c.animate([{transform:'none',easing:'cubic-bezier(.2,.7,.4,1)'},{transform:`translate(${dx*.3}px,${Math.min(dy*.35,0)-70}px) scale(.75) rotate(-14deg)`,offset:.4,easing:'cubic-bezier(.5,0,.75,.6)'},{transform:`translate(${dx}px,${dy}px) scale(.1) rotate(30deg)`}],{duration:620}).onfinish=()=>{c.remove();bump()};
}
const esc = s => String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const ingName = k => k.startsWith('sauce')?'sauce':(INGS.find(i=>i[0]===k)||[,k])[1].toLowerCase();
function draw(){
  const has=cart.length>0;
  $('#lines').hidden=false;$('#ticket').hidden=true;$('#order').hidden=!has;
  $('#lines').innerHTML = has ? cart.map((c,i)=>`<div class="line"><div class="th">${c.rec?burger(c.rec):art(c.art)}</div><div><strong>${esc(c.name)}</strong>${c.mine?`<small>${c.rec.map(ingName).join(', ')||'juste du pain'}</small>`:''}</div><b>${eur(lineTot(c))}</b><div class="ctl">${c.rec?`<label for="m${i}"><input type="checkbox" id="m${i}" data-menu="${i}" ${c.menu?'checked':''}>En menu, +${eur(MENU_PLUS)}</label>`:''}<div class="qty"><button type="button" data-q="-1" data-i="${i}" aria-label="Un de moins">−</button><span>${c.qty}</span><button type="button" data-q="1" data-i="${i}" aria-label="Un de plus">+</button></div></div></div>`).join('')
    : `<div class="empty">${burger([])}<h3>Deux pains, zéro garniture</h3><p>Ta commande est vide pour l’instant.</p><button class="btn red" type="button" data-shut>Voir la carte</button></div>`;
  $('#total').textContent=eur(total());
}
const dlg=$('#drawer');
const slots=()=>{
  const st=service(),d=new Date();d.setDate(d.getDate()+st.in);
  const from=Math.max(st.from,st.in?0:Math.ceil((st.now+15)/15)*15),o=[];
  for(let t=from;t<=st.to-15&&o.length<16;t+=15)o.push(hm(t));
  const day=st.in===0?'Aujourd’hui':st.in===1?'Demain':DAYS[d.getDay()];
  $('#slot').innerHTML=(st.open?'<option>Dès que c’est prêt</option>':'')+o.map(x=>`<option>${day} à ${x}</option>`).join('');
};
$('#cartBtn').addEventListener('click',()=>{draw();slots();dlg.showModal()});
$('#close').addEventListener('click',()=>dlg.close());
dlg.addEventListener('click',e=>{
  if(e.target===dlg)return dlg.close();
  const q=e.target.closest('[data-q]');
  if(q){const i=+q.dataset.i,c=cart[i];c.qty+=+q.dataset.q;const gone=c.qty<1;if(gone)cart.splice(i,1);save();draw();(gone?$('#close'):dlg.querySelector(`[data-i="${i}"][data-q="${q.dataset.q}"]`))?.focus()}
  if(e.target.closest('[data-shut]')){dlg.close();$('#carte').scrollIntoView()}
  if(e.target.closest('[data-back]')){draw();$('#order button').focus()}
  if(e.target.closest('[data-new]')){cart=[];save();draw()}
  const cp=e.target.closest('[data-copy]');
  if(cp)navigator.clipboard.writeText(ticketTxt()).then(()=>cp.textContent='Copié',()=>cp.textContent='Copie impossible ici');
});
dlg.addEventListener('change',e=>{if(e.target.dataset.menu){const i=e.target.dataset.menu;cart[i].menu=e.target.checked;save();dlg.querySelectorAll('.line>b')[i].textContent=eur(lineTot(cart[i]));$('#total').textContent=eur(total())}});
const lineTxt=c=>`${c.qty} × ${c.name}${c.menu?' en menu':''}${c.mine?` (${c.rec.map(ingName).join(', ')||'juste du pain'})`:''}`;
const whoName=()=>$('#who').value.trim()||'Anonyme';
const ticketTxt=()=>[`Chez Gégé, commande de ${whoName()}`,`Retrait : ${$('#slot').value}`,...cart.map(c=>`${lineTxt(c)} : ${eur(lineTot(c))}`),`Total : ${eur(total())}`].join('\n');
$('#who').value=store.get('gege-who','');
$('#who').addEventListener('input',e=>store.set('gege-who',e.target.value));
$('#order').addEventListener('submit',e=>{
  e.preventDefault();
  $('#lines').hidden=$('#order').hidden=true;
  const t=$('#ticket');t.hidden=false;
  t.innerHTML=`<div class="paper"><h3>${esc(whoName())}</h3><p class="c">${esc($('#slot').value)}</p>${cart.map(c=>`<div><span>${esc(lineTxt(c))}</span><b>${eur(lineTot(c))}</b></div>`).join('')}<div><strong>Total à payer sur place</strong><b>${eur(total())}</b></div></div>
  <p>Rien n’est encore envoyé : appelle-nous et lis ton ticket, ou montre-le au comptoir.</p>
  <a class="btn red" href="tel:+33${TEL.replace(/\s/g,'').slice(1)}">Appeler le ${TEL}</a><button class="btn white" type="button" data-copy>Copier le ticket</button><button class="btn ghost" type="button" data-back>Modifier</button><button class="btn" type="button" data-new>Vider la commande</button>`;
  dlg.scrollTop=0;
});

/* ===== Composer son burger ===== */
let mine = store.get('gege-mine',['sauce','salade','cheddar','steak']); // de haut en bas
if(!Array.isArray(mine)||!mine.every(k=>INGS.some(i=>i[0]===k)))mine=['steak'];
let uid=0, pile=mine.map(k=>({k,id:++uid}));
const els=new Map();
$('#stack').innerHTML='<div class="sw"></div>';
const sw=$('#stack .sw');
$('#ings').innerHTML=INGS.map(([k,n,p])=>`<button class="ing" type="button" data-k="${k}"><span class="pic">${svg1(k)}</span><span>${n}</span><small>${eur(p)}</small><i class="z">0</i></button>`).join('');
const mk=(k,id)=>{const b=document.createElement(id>0?'button':'div');b.className='pc';b.innerHTML=svg1(k);if(id>0){b.type='button';b.dataset.id=id;b.setAttribute('aria-label',`Retirer ${ingName(k)}`)}sw.append(b);els.set(id,b);return b};
mk('bas',-1);mk('haut',0);
const minePrice=()=>pile.reduce((s,p)=>s+INGS.find(i=>i[0]===p.k)[2],BREAD);
const words=()=>{const n=pile.length,c=k=>pile.filter(p=>p.k===k).length;
  if(!n)return 'Du pain dans du pain. Audacieux.';
  if(n>=MAXI)return 'Stop. Le pain a porté plainte.';
  if(c('steak')+c('poulet')>=4)return 'Ton cardiologue te fait coucou.';
  if(c('sauce')>=3)return 'C’est plus un burger, c’est une soupe.';
  if(c('cheddar')>=4)return 'On valide. On ne juge pas. On valide.';
  if(c('frites')>=2)return 'La friteuse a démissionné.';
  if(!c('steak')&&!c('poulet')&&!c('galette')&&n>2)return 'Pas de steak ? Techniquement, c’est une salade.';
  if(n>7)return 'Ça penche un peu, non ?';
  if(n>4)return 'Là, on commence à parler.';
  return ['Il a l’air timide.','Un bon début.','Ça prend forme.','Simple, efficace.'][n-1]};
let sayT='';
function pileUp(fresh){
  let y=0;
  const place=(el,h,z)=>{el.style.zIndex=z;el.style.transform=`translateY(${-y}px)`;y+=h};
  place(els.get(-1),LAYER.bas.h,1);
  [...pile].reverse().forEach((p,i)=>{let el=els.get(p.id);const neu=!el;if(neu)el=mk(p.k,p.id);
    place(el,LAYER[p.k].h,i+2);
    if(neu&&fresh&&!calm)el.firstChild.animate([{transform:`translate(${p.id%2?-460:460}px,-90px) rotate(${p.id%2?-28:28}deg)`},{transform:'none'}],{duration:420,easing:BACK})});
  place(els.get(0),LAYER.haut.h,30);
  if(fresh&&!calm)els.get(0).firstChild.animate([{transform:'none'},{transform:'translateY(-70px) rotate(-5deg)',offset:.4},{transform:'translateY(5px)',offset:.82},{transform:'none'}],{duration:480,easing:'ease-out'});
  const tw=$('#tower'),sc=Math.min(1.1,tw.clientWidth/430,(tw.clientHeight-165)/y);
  $('#say').style.transform=`translateY(${-Math.round(y*sc)-34}px)`;
  $('#stack').style.transform=`scale(${sc.toFixed(3)})`;
  $('#stack').classList.toggle('sway',pile.length>7);
  const w=words();if(w!==sayT){$('#say').textContent=sayT=w;if(!calm&&fresh)$('#say').animate([{scale:.94},{scale:1}],{duration:220,easing:EASE})}
  $('#minePrice').textContent=eur(minePrice());
  $('#undo').disabled=!pile.length;
  document.querySelectorAll('.ing').forEach(b=>{const n=pile.filter(p=>p.k===b.dataset.k).length,i=b.querySelector('i');if(n)i.textContent=n;i.classList.toggle('z',!n)});
  store.set('gege-mine',pile.map(p=>p.k));
}
const drop=id=>{const el=els.get(id);if(!el)return;els.delete(id);pile=pile.filter(p=>p.id!==id);el.style.pointerEvents='none';
  if(calm)el.remove();else el.firstChild.animate([{transform:'none',opacity:1},{transform:'translate(300px,60px) rotate(30deg)',opacity:0}],{duration:260,easing:EASE,fill:'forwards'}).onfinish=()=>el.remove();pileUp()};
$('#ings').addEventListener('click',e=>{const b=e.target.closest('.ing');if(!b)return;
  if(pile.length>=MAXI){if(!calm)$('#say').animate([{rotate:'0deg'},{rotate:'-3deg'},{rotate:'3deg'},{rotate:'0deg'}],{duration:240});return}
  pile.unshift({k:b.dataset.k,id:++uid});pileUp(1)});
sw.addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)drop(+b.dataset.id)});
$('#undo').addEventListener('click',()=>pile.length&&drop(pile[0].id));
$('#rand').addEventListener('click',()=>{
  pile.forEach(p=>els.get(p.id)?.remove());pile.forEach(p=>els.delete(p.id));
  const n=4+Math.random()*4|0,base=['steak','poulet','galette'][Math.random()*3|0],o=[base];
  while(o.length<n)o.unshift(INGS[3+Math.random()*9|0][0]);
  pile=o.map(k=>({k,id:++uid}));pileUp(1)});
$('#addMine').addEventListener('click',()=>{
  const rec=pile.map(p=>p.k);
  addCart({key:'mine-'+rec.join('-'),name:'Le tien',price:minePrice(),rec,mine:true});
  const h=document.createElement('div');h.innerHTML=burger(rec);h.style.cssText=`position:fixed;left:${$('#tower').getBoundingClientRect().left+60}px;top:${Math.max(120,$('#tower').getBoundingClientRect().top+160)}px;width:220px`;document.body.append(h);fly(h.firstChild);h.remove();
});
const roTower=new ResizeObserver(()=>pileUp());roTower.observe($('#tower'));pileUp();

/* ===== Sauces ===== */
const bottle=([n,c,ink])=>`<svg viewBox="0 0 90 190" aria-hidden="true"><path d="M39 4q6-6 12 0l7 40H32Z" fill="${c}" stroke="#3A0B16" stroke-width="4" stroke-linejoin="round"/><rect x="22" y="42" width="46" height="17" rx="7" fill="#fff" stroke="#3A0B16" stroke-width="4"/><path d="M20 60H70q14 10 14 30v80q0 16-16 16H22Q6 186 6 170V90q0-20 14-30Z" fill="${c}" stroke="#3A0B16" stroke-width="4"/><path d="M18 92q0-13 8-20" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".75"/><rect x="8" y="104" width="74" height="46" fill="#fff"/><text x="45" y="139" text-anchor="middle" font-family="Figtree,sans-serif" font-weight="800" font-size="33" fill="#3A0B16">${n[0]}</text></svg>`;
$('#bottles').innerHTML=SAUCES.map((s,i)=>`<button class="bot" type="button" role="radio" data-s="${i}" aria-checked="${!i}" tabindex="${i?-1:0}">${bottle(s)}<span>${s[0]}</span></button>`).join('');
const chili=on=>`<svg viewBox="0 0 26 26" class="${on?'':'off'}" aria-hidden="true"><path d="M17 8q4 0 4 5-1 10-17 11 9-5 8-12 1-4 5-4Z" fill="currentColor"/><path d="M17 8q0-4 4-6" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`;
const HEAT=['Aucun risque','Tout doux','Ça réveille','Ça chauffe','Ça pique pour de vrai'];
let cur=-1,floodA;
function pour(i,by){
  if(i===cur)return;
  const [n,c,ink,h,t]=SAUCES[i],sec=$('#sauces'),fl=$('#flood'),prev=cur<0?c:SAUCES[cur][1];cur=i;
  floodA?.cancel();
  sec.style.setProperty('--from',prev);document.documentElement.style.setProperty('--sauce',c);sec.style.setProperty('--sink',ink);
  document.querySelectorAll('.bot').forEach((b,j)=>{b.setAttribute('aria-checked',j===i);b.tabIndex=j===i?0:-1});
  $('#sName').textContent=n==='Gégé'?'Sauce Gégé':n;$('#sDesc').textContent=t;$('#sHeat').innerHTML=[1,2,3,4].map(k=>chili(k<=h)).join('')+`<span>${HEAT[h]}</span>`;
  if(by&&!calm){const r=by.getBoundingClientRect(),R=sec.getBoundingClientRect(),x=r.left-R.left+r.width/2,y=r.top-R.top+20,m=Math.hypot(Math.max(x,R.width-x),Math.max(y,R.height-y));
    floodA=fl.animate([{clipPath:`circle(0px at ${x}px ${y}px)`},{clipPath:`circle(${m}px at ${x}px ${y}px)`}],{duration:750,easing:'cubic-bezier(.77,0,.175,1)'});
    by.querySelector('svg').animate([{scale:'1 1'},{scale:'1.18 .8',offset:.3},{scale:'.94 1.08',offset:.65},{scale:'1 1'}],{duration:480,easing:'ease-out'})}
}
$('#bottles').addEventListener('click',e=>{const b=e.target.closest('.bot');if(b)pour(+b.dataset.s,b)});
$('#bottles').addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();const n=(cur+d+SAUCES.length)%SAUCES.length,b=document.querySelectorAll('.bot')[n];pour(n,b);b.focus()});
pour(0);

/* ===== Horaires ===== */
function hm(t){return `${t/60|0}h${t%60?String(t%60).padStart(2,'0'):''}`}
function service(d=new Date()){
  const now=d.getHours()*60+d.getMinutes();
  for(let k=0;k<8;k++)for(const [a,b] of HOURS[(d.getDay()+k)%7])if(k||now<b)return {in:k,from:a,to:b,now,open:!k&&now>=a,day:(d.getDay()+k)%7};
}
function clock(){
  const s=service(),d=new Date().getDay();
  $('#status').classList.toggle('open',s.open);
  $('#status span').textContent=s.open?`C’est ouvert, jusqu’à ${hm(s.to)}`:`Fermé, on rallume ${s.in?s.in===1?'demain':DAYS[s.day].toLowerCase():'aujourd’hui'} à ${hm(s.from)}`;
  $('#sticker').innerHTML=`<svg viewBox="0 0 200 200" aria-hidden="true"><path fill="#3A0B16" d="${Array.from({length:32},(_,i)=>{const a=i/32*6.2832,r=i%2?86:99;return (i?'L':'M')+(100+Math.cos(a)*r).toFixed(1)+' '+(100+Math.sin(a)*r).toFixed(1)}).join('')}Z"/></svg><div><b>${DAYS[d]}</b>${DEALS[d]}</div>`;
  $('#week').innerHTML=[1,2,3,4,5,6,0].map(i=>`<li class="${i===d?'now':''}"${i===d?' aria-current="date"':''}><b>${DAYS[i]}</b><span>${HOURS[i].map(([a,b])=>`<span>${hm(a)} à ${hm(b)}</span>`).join(', ')||'Fermé'}</span><em>${DEALS[i]}</em></li>`).join('');
  shop(s.open);
}

/* ===== Devanture ===== */
function shop(open){
  const lit=open?'#FFE38A':'#7A3B4C', sil=(x,y,w,c,n)=>`<rect x="${x}" y="${y}" width="${w}" height="${470-y}" fill="${c}"/>`+Array.from({length:n*3},(_,i)=>`<rect x="${x+w*.14+(i%3)*w*.27}" y="${y+34+(i/3|0)*74}" width="${w*.17}" height="42" rx="4" fill="#fff" opacity=".35"/>`).join('');
  const aw=Array.from({length:12},(_,i)=>`<path d="M${324+i*46} 196h46v52a23 20 0 0 1-46 0Z" fill="${i%2?'#fff':'#D9251D'}"/>`).join('');
  $('#shop').innerHTML=`${sil(-260,60,250,'#FFBFA6',5)}${sil(20,150,190,'#FFAF9C',4)}${sil(1010,120,210,'#FFAF9C',4)}${sil(1240,40,260,'#FFBFA6',5)}
  <rect x="-900" y="462" width="3000" height="58" fill="#B8475F"/><rect x="-900" y="456" width="3000" height="16" fill="#FFE3EB"/>
  <rect x="324" y="96" width="552" height="364" fill="#FFC42E"/><path d="M800 96h76v364h-76Z" fill="#E3A30F" opacity=".5"/><rect x="308" y="80" width="584" height="22" rx="6" fill="#fff"/>
  <rect x="396" y="6" width="408" height="106" rx="30" fill="#3A0B16"/><text x="600" y="82" text-anchor="middle" font-family="Bagel Fat One,Arial Black,sans-serif" font-size="66" fill="${open?'#FFB4CA':'#B0697C'}">Chez Gégé</text>
  <rect x="356" y="232" width="300" height="168" rx="10" fill="${lit}"/><g transform="translate(414 262) scale(.46)">${stackG(['salade','cheddar','steak']).g}${face}</g><rect x="342" y="392" width="328" height="22" rx="8" fill="#fff"/><path d="M380 392l60-150h26l-60 150Z" fill="#fff" opacity=".28"/>
  <rect x="356" y="414" width="300" height="46" fill="#D9251D"/>
  <rect x="696" y="232" width="132" height="228" rx="10" fill="#D9251D"/><rect x="712" y="248" width="100" height="136" rx="8" fill="${lit}"/><circle cx="806" cy="404" r="7" fill="#fff"/><g transform="rotate(-4 762 312)"><rect x="718" y="290" width="88" height="38" rx="10" fill="#fff"/><text x="762" y="316" text-anchor="middle" font-family="Figtree,sans-serif" font-weight="800" font-size="19" fill="#3A0B16">${open?'Ouvert':'Fermé'}</text></g>
  <rect x="312" y="180" width="576" height="22" rx="6" fill="#A8150E"/>${aw}
  <g><rect x="205" y="250" width="8" height="214" fill="#3A0B16"/><path d="M104 262Q120 186 209 180q89 6 105 82-18-14-35 0-17-14-35 0-17-14-35 0-17-14-35 0-17-14-35 0-17-14-35 0Z" fill="#fff"/><path d="M174 262Q180 200 209 180q29 20 35 82-17-14-35 0-18-14-35 0Z" fill="#D9251D"/><rect x="146" y="376" width="126" height="12" rx="6" fill="#D9251D"/><rect x="112" y="414" width="38" height="10" rx="5" fill="#3A0B16"/><path d="M118 424l-6 40M144 424l6 40M274 424l-6 40M300 424l6 40" stroke="#3A0B16" stroke-width="6" stroke-linecap="round"/><rect x="268" y="414" width="38" height="10" rx="5" fill="#3A0B16"/><g transform="translate(180 326) scale(.26)">${ART.frites}</g></g>
  <g transform="rotate(3 950 400)"><path d="M914 464l14-128h64l14 128Z" fill="#57230F"/><rect x="916" y="328" width="88" height="112" rx="6" fill="#3A0B16"/><g transform="translate(930 344) scale(.15)">${stackG(['salade','cheddar','steak']).g}</g><path d="M932 398h56M932 412h40M932 426h50" stroke="#FFB4CA" stroke-width="5" stroke-linecap="round"/></g>`;
}
clock();setInterval(clock,60000);save();

/* ===== Lien actif ===== */
const links=[...document.querySelectorAll('header nav a')];
const ioNav=new IntersectionObserver(es=>es.forEach(e=>{const l=links.find(a=>a.hash==='#'+e.target.id);if(l)l.classList.toggle('on',e.isIntersecting)}),{rootMargin:'-45% 0px -50%'});
links.forEach(a=>ioNav.observe($(a.hash)));
}
