/* BANGLA FIRE · js/game/13-menus-store.js
 * Icons, store, pets and hero menus.
 * Classic script (shared global scope, loaded in order from index.html).
 * Declares: QCM, hx, svg, person, GI, ICONS, head(), row(), hsh(), hslc(), camoSvg(), finishSvg(), petSvg(), emoTile(), autoIcon(), pay(), shopR(), mkPet(), stepPet(), petR(), heroR(), setTab, TABS
 */
const QCM=['Enemy spotted!','Need help!',"Let's go!",'Thanks!','Hold position','Nice shot!'],QCR=['Roger!','On my way!','Copy that!','Got you!'];
{const qp=$('qcp');QCM.forEach((m,i)=>{const d=document.createElement('div');d.dataset.m=i;d.textContent=m;qp.appendChild(d);});
 $('qc').addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();qp.classList.toggle('on');});
 qp.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();const i=e.target.dataset.m;qp.classList.remove('on');if(i===undefined||state!=='play')return;
  feed('Team · '+sv.name+': '+QCM[i],'tm');
  if(sv.mode>0){const al=chars.filter(k=>k!==me&&!k.dead&&k.team===me.team);if(al.length)setTimeout(()=>{const k=al[Math.floor(R()*al.length)];if(state==='play'&&!k.dead)feed('Team · '+k.name.replace(/ \((bot|ally)\)/,'')+': '+QCR[Math.floor(R()*QCR.length)],'tm');},1100+R()*900);}});}
$('vbox').addEventListener('pointerdown',e=>{e.stopPropagation();const v=e.target.dataset&&e.target.dataset.v;if(v===undefined)return;const idx=+v;if(idx<0){$('vbox').style.display='none';return;}const costs=[200,100,100,300,250,200,180,400,250,120,110,140,130,160];if((me.tok||0)<costs[idx])return say('Not enough FF Tokens!');if(idx===5&&(me.gunLv||0)>=3)return say('Gun already max Lv.3!');me.tok-=costs[idx];if(idx===0){me.armorLv=3;me.armorMax=130;me.armor=130;say('Bought Vest Lv.3!');}else if(idx===6){me.hlmLv=3;me.hlmMax=120;me.hlm=120;say('Bought Helmet Lv.3!');}else if(idx===7){giveGun(9);giveGun(12);me.spare+=120;say('Bought AWM + GROZA!');}else if(idx===8){me.flr=(me.flr||0)+1;say('Bought Airdrop Flare!');}else if(idx===9){me.mlt=(me.mlt||0)+2;say('Bought 2x Gloo Melter!');}else if(idx===10){me.plt=(me.plt||0)+3;say('Bought 3x Armor Plates!');}else if(idx===11){me.adr=(me.adr||0)+2;say('Bought 2x Adrenaline!');}else if(idx===12){me.emp=(me.emp||0)+2;say('Bought 2x EMP Grenades!');}else if(idx===13){me.radCd=0;uav.active=10;say('Bought Portable Radar Scan!');}else if(idx===1){me.walls+=3;say('Bought +3 Walls!');}else if(idx===2){me.med=Math.min(5,me.med+2);say('Bought +2 Medkits!');}else if(idx===3){giveGun(3);me.spare+=30;say('Bought Sniper!');}else if(idx===4){me.keys=(me.keys||0)+1;say('Bought Arsenal Key!');}else{me.gunLv=(me.gunLv||0)+1;say('Gun Upgraded to Lv.'+me.gunLv+'!');}$('vtok').textContent='🪙 '+me.tok+' FF Tokens';snd(800,.1,.15,'triangle');});
$('pr').onclick=()=>setPause(false);
$('pq').onclick=()=>{const b=$('pq');if(!b._c){b._c=1;b.textContent='TAP AGAIN TO CONFIRM';return;}$('pause').style.display='none';state='menu';showLobby('Match left - no rewards');};
document.addEventListener('visibilitychange',()=>{if(document.hidden)setPause(true);});
$('rb').onclick=()=>{$('result').style.display='none';showLobby('');};
$('mx').onclick=closeModal;modal.addEventListener('click',e=>{if(e.target===modal)closeModal();});
const hx=c=>'#'+c.toString(16).padStart(6,'0');
const svg=b=>'<svg viewBox="0 0 48 48">'+b+'</svg>';
const person=(c,x)=>svg('<ellipse cx="24" cy="44" rx="14" ry="3" fill="#0006"/><rect x="12" y="24" width="24" height="18" rx="8" fill="'+c+'"/><circle cx="24" cy="15" r="9" fill="#d59a6c"/><path d="M14 14a10 10 0 0120 0z" fill="#39452f"/><circle cx="20" cy="16" r="1.3" fill="#111"/><circle cx="28" cy="16" r="1.3" fill="#111"/>'+(x||''));
const GI={
 Pistol:'<path d="M6 15h30v8H25l-2 13h-9l2-13H6z" fill="#d9dde2"/><rect x="8" y="17" width="24" height="3" fill="#9aa3ad"/><path d="M36 17h6v4h-6z" fill="#6b727b"/>',
 Rifle:'<path d="M2 22h14l3-3h19v6H20l-2 3H8l-6 4z" fill="#d9dde2"/><rect x="38" y="20" width="8" height="3" fill="#6b727b"/><path d="M22 28h7l-1 10h-6z" fill="#8b929b"/><rect x="18" y="17" width="12" height="3" fill="#6b727b"/>',
 Shotgun:'<rect x="14" y="19" width="32" height="5" fill="#d9dde2"/><rect x="14" y="25" width="26" height="4" fill="#9aa3ad"/><path d="M2 22h12v10l-4 3H2z" fill="#8a5a33"/><rect x="24" y="24" width="9" height="6" fill="#6b4226"/>',
 Sniper:'<path d="M2 24h12l2-3h28v4H16l-2 3H6z" fill="#d9dde2"/><rect x="18" y="13" width="14" height="6" rx="2" fill="#4a5058"/><circle cx="19" cy="16" r="3" fill="#6bd2ff"/><rect x="34" y="21" width="12" height="2.500" fill="#6b727b"/><path d="M12 29h4l2 9h-4z" fill="#8b929b"/>',
 SMG:'<path d="M6 19h30v7H22l-3 3H10z" fill="#d9dde2"/><rect x="30" y="20" width="12" height="3" fill="#6b727b"/><path d="M18 26h6l-1 14h-6z" fill="#8b929b"/><path d="M10 26h6v8h-6z" fill="#6b727b"/>',
 Marksman:'<path d="M2 23h12l3-3h25v5H17l-2 3H6z" fill="#d9dde2"/><rect x="20" y="14" width="10" height="5" rx="2" fill="#4a5058"/><rect x="36" y="21" width="10" height="3" fill="#6b727b"/><path d="M22 28h6l-1 9h-5z" fill="#8b929b"/>'};
const ICONS={
 Pistol:()=>svg(GI.Pistol),LMG:()=>svg(GI.Rifle),Shotgun:()=>svg(GI.Shotgun),Sniper:()=>svg(GI.Sniper),SMG:()=>svg(GI.SMG),Marksman:()=>svg(GI.Marksman),
 Sunset:()=>person(hx(OUTFITS[0])),Ocean:()=>person(hx(OUTFITS[1])),Crimson:()=>person(hx(OUTFITS[2])),Forest:()=>person(hx(OUTFITS[3])),Violet:()=>person(hx(OUTFITS[4])),
 'Medkit pack':()=>svg('<rect x="6" y="12" width="36" height="28" rx="6" fill="#f4f4f4"/><rect x="17" y="7" width="14" height="7" rx="2" fill="#bbb"/><rect x="20" y="17" width="8" height="18" fill="#e53935"/><rect x="15" y="22" width="18" height="8" fill="#e53935"/>'),
 'Wall pack':()=>svg('<rect x="6" y="10" width="36" height="30" rx="3" fill="#9fe8ff" fill-opacity=".75" stroke="#d8f8ff" stroke-width="2"/><path d="M6 25h36M24 10v15M15 25v15M33 25v15" stroke="#5fc4e0" stroke-width="2"/>'),
 'Ammo pack':()=>svg([10,20,30].map(x=>'<rect x="'+x+'" y="14" width="8" height="24" rx="2" fill="#d4a017"/><path d="M'+x+' 14a4 6 0 018 0z" fill="#b87333"/>').join('')),
 Rifle:()=>svg(GI.Rifle),RifleOld:()=>svg('<path d="M4 26h30l4-3h6v6h-8l-4 3H20l-3 8h-6l2-8H4z" fill="#2b2b2b"/><rect x="20" y="20" width="10" height="4" fill="#555"/>'),
 '20 💎 → 300 🪙':()=>svg('<path d="M8 14l7-8h12l7 8-13 18z" fill="#37c8ff" stroke="#bff" stroke-width="1.5"/><circle cx="33" cy="33" r="11" fill="#ffc83d" stroke="#b8860b" stroke-width="2"/><text x="33" y="38" font-size="13" font-weight="900" text-anchor="middle" fill="#7a5200">$</text>'),
 Rookie:()=>person('#ff8c1a'),
 Scout:()=>person('#2f80ed','<path d="M30 30l-6 8h5l-2 6 8-10h-5l3-4z" fill="#ffe14a"/>'),
 Tank:()=>person('#7a8a99','<path d="M24 28l8 3v6c0 4-4 6-8 8-4-2-8-4-8-8v-6z" fill="#cfd8dc" stroke="#546e7a" stroke-width="1.5"/>'),
 Medic:()=>person('#f5f5f5','<rect x="22" y="28" width="4" height="12" fill="#e53935"/><rect x="18" y="32" width="12" height="4" fill="#e53935"/>'),
 Builder:()=>person('#e0a030','<rect x="16" y="31" width="16" height="9" fill="#9fe8ff" stroke="#fff" stroke-width="1.2"/>')
};
function head(c,t){const h=document.createElement('div');h.className='sh';h.textContent=t;c.appendChild(h);}
function row(c,name,desc,label,fn,off){const d=document.createElement('div');d.className='row';
 const t=document.createElement('div');t.style.flex=1;t.innerHTML='<b>'+name+'</b><div class="d">'+desc+'</div>';
 const b=document.createElement('button');b.textContent=label;b.disabled=!!off;b.onclick=fn;if(!label)b.style.display='none';
 const ic=ICONS[name.replace(' ✓','')];
 if(ic){const i=document.createElement('div');i.className='ic';i.innerHTML=ic();d.appendChild(i);}
 else{let h=null;try{h=autoIcon(name.replace(' ✓',''));}catch(e){}if(h){const i=document.createElement('div');i.className='ic';i.innerHTML=h;d.appendChild(i);if(h.indexOf('<span')===0){const b0=t.querySelector('b');if(b0)b0.innerHTML=b0.innerHTML.replace(/^\S+\s+/,'');}}}
 d.append(t,b);c.appendChild(d);}

/* auto item pictures for store / menu rows */
function hsh(str){let h=7;for(let i=0;i<str.length;i++)h=(h*31+str.charCodeAt(i))>>>0;return h;}
function hslc(h,sat,l){return 'hsl('+(h%360)+','+sat+'%,'+l+'%)';}
function camoSvg(i){const base=i<4?PAL[i].map(hx):[0,1,2,3].map(k=>hslc(i*47+k*23,45,k%2?32:22));let r=i*7919+13;const rnd=()=>(r=(r*1103515245+12345)&0x7fffffff)/0x7fffffff;
 let b='<rect width="48" height="48" rx="8" fill="'+base[0]+'"/>';for(let k=0;k<12;k++)b+='<ellipse cx="'+(rnd()*48).toFixed(1)+'" cy="'+(rnd()*48).toFixed(1)+'" rx="'+(5+rnd()*8).toFixed(1)+'" ry="'+(3+rnd()*6).toFixed(1)+'" transform="rotate('+(rnd()*180|0)+' 24 24)" fill="'+base[1+k%3]+'"/>';return svg(b);}
function finishSvg(i){const c=i<SK.length&&SK[i]?hx(SK[i]):i===0?'#8a8f99':hslc(i*53,80,55);return svg('<rect width="48" height="48" rx="8" fill="'+c+'" opacity=".35"/><circle cx="24" cy="24" r="17" fill="'+c+'" opacity=".25"/>'+GI.Rifle.replace(/fill="#[0-9a-fA-F]{3,6}"/g,function(m,off){return off%2?m:'fill="'+c+'"';}));}
function petSvg(P){const c=P.c?hx(P.c):'#9aa4b2',w=P.w?hx(P.w):'#fff';return svg('<ellipse cx="24" cy="43" rx="13" ry="3" fill="#0006"/><path d="M10 22L8 6l10 8zM38 22l2-16-10 8z" fill="'+c+'"/><ellipse cx="24" cy="27" rx="15" ry="13" fill="'+c+'"/><ellipse cx="24" cy="32" rx="8" ry="6" fill="'+w+'"/><circle cx="18" cy="24" r="2" fill="#111"/><circle cx="30" cy="24" r="2" fill="#111"/><ellipse cx="24" cy="30" rx="2.4" ry="1.7" fill="#222"/>');}
function emoTile(e,bg){return '<span style="font-size:30px;line-height:1;filter:drop-shadow(0 2px 2px #0008)">'+e+'</span>';}
function autoIcon(n){
 let m;
 if(typeof OUT_N!=='undefined'&&(m=OUT_N.indexOf(n))>0)return person(hx(OUTFITS[m]));
 if(/ camo$/.test(n)){const k=STN.indexOf(n.replace(/ camo$/,''));if(k>=0)return camoSvg(k);}
 if(/ finish$/.test(n)){const k=SKN.indexOf(n.replace(/ finish$/,''));if(k>=0)return finishSvg(k);}
 if(n==='Grenade pack')return svg('<circle cx="22" cy="29" r="13" fill="#4f6b3a" stroke="#2e4220" stroke-width="2"/><rect x="17" y="10" width="10" height="7" rx="2" fill="#9aa4b2"/><path d="M27 12h10M33 8v8" stroke="#d4af37" stroke-width="3" fill="none"/><path d="M14 26c3-4 8-5 12-4" stroke="#8fb36e" stroke-width="2" fill="none"/>');
 let h=PETS.find(x=>x.n===n);if(h)return h.c?petSvg(h):emoTile('🚫');
 h=HEROES.find(x=>x.n===n);if(h)return person(hslc(hsh(n),55,48));
 if((m=/^Passive Slot \d+: (.+)$/.exec(n)))return person(hslc(hsh(m[1]),55,48),'<path d="M30 30l-6 8h5l-2 6 8-10h-5l3-4z" fill="#ffe14a"/>');
 if((m=/^[\u2600-\u27BF\u{1F000}-\u{1FAFF}]\uFE0F?/u.exec(n)))return emoTile(m[0]);
 return null;
}
function pay(g,d){if(sv.gold<g||sv.dia<d){toast('Not enough '+(sv.gold<g?'gold':'gems'));return false;}sv.gold-=g;sv.dia-=d;save();return true;}
function shopR(c){
 head(c,'💎 Mystery Shop (Up to 90% OFF)');
 sv.mysDisc=sv.mysDisc||0;
 if(!sv.mysDisc){
  row(c,'🎰 Roll Your Mystery Discount!','Spin for 50%–90% OFF bundles & diamonds','TRY LUCK',()=>{sv.mysDisc=50+Math.floor(R()*41);save();toast('🎉 Mystery Discount: '+sv.mysDisc+'% OFF!');rerender();});
 }else{
  const dCost=Math.max(5,Math.round(50*(1-sv.mysDisc/100)));
  row(c,'🔥 Mystery Bundle ('+sv.mysDisc+'% OFF)','Random Mythic Outfit + 500 Coins','Buy ('+dCost+' 💎)',()=>{if(pay(0,dCost)){const ci=Math.floor(R()*OUTFITS.length);(sv.oc=sv.oc||{})[ci]=1;sv.color=ci;sv.gold+=500;save();setOutfit();toast('🔥 Mystery Bundle Unlocked!');rerender();}},sv.dia<dCost);
 }
 head(c,'Booyah Pass & 1,000,000+ Codex');
const bpLv=Math.min(100,1+Math.floor((sv.kills+sv.wins*5)/2));
row(c,'🎖 Booyah Pass Tier '+bpLv+'/100','Claim Tier '+bpLv+' Pass Rewards','Claim',()=>{sv.bpC=sv.bpC||0;if(sv.bpC>=bpLv)return toast('Play more to reach next tier!');sv.bpC=bpLv;sv.gold+=bpLv*50;sv.dia+=5;save();toast('🎖 Booyah Pass Tier '+bpLv+': +'+(bpLv*50)+' 🪙 +5 💎');rerender();refreshLobby();}, (sv.bpC||0)>=bpLv);
const totalCombos=GUNS.length*SKN.length*HEROES.length*PETS.length*OUTFITS.length*STN.length;
row(c,'♾ 1B+ Billion-Feature Matrix ('+totalCombos.toLocaleString()+'+ Loadouts)','100 Guns × 100 Skins × 100 Heroes × 50 Pets × 100 Outfits × 100 Camos','Randomize',()=>{sv.hero=Math.floor(R()*HEROES.length);sv.pet=Math.floor(R()*PETS.length);sv.color=Math.floor(R()*OUTFITS.length);sv.gs=Math.floor(R()*SKN.length);sv.st=Math.floor(R()*STN.length);(sv.hs=sv.hs||[1])[sv.hero]=1;(sv.ps=sv.ps||[1,1])[sv.pet]=1;(sv.oc=sv.oc||[1])[sv.color]=1;(sv.go=sv.go||[1])[sv.gs]=1;(sv.so=sv.so||[1])[sv.st]=1;save();setOutfit();toast('🎲 Randomized 1-of-'+totalCombos.toLocaleString()+' Loadout!');rerender();refreshLobby();});
head(c,'Lucky Royale & Crates');
row(c,'🎰 Lucky Spin (100 🪙)','Win 50–1000 Coins or 5–25 Diamonds','Spin',()=>{if(pay(100,0)){const r=R();if(r<.2){const d=5+Math.floor(R()*20);sv.dia+=d;toast('🎰 Jackpot! +'+d+' 💎');}else{const g=50+Math.floor(R()*300);sv.gold+=g;toast('🎰 Won +'+g+' 🪙');}save();rerender();refreshLobby();}},sv.gold<100);
row(c,'📦 Evo Weapon Crate (5 💎)','Unlock random Gun XP & Coins','Open',()=>{if(pay(0,5)){sv.gxp=sv.gxp||{};const gi=Math.floor(R()*GUNS.length);sv.gxp[gi]=(sv.gxp[gi]||0)+5;sv.gold+=150;toast('📦 '+GUNS[gi].n+' +5 Evo XP & +150 🪙');save();rerender();refreshLobby();}},sv.dia<5);
head(c,'Gem exchange');
 [[1,50],[5,300],[10,650]].forEach(x=>row(c,'💎 '+x[0]+' → 🪙 '+x[1],'Swap gems for coins','Exchange',()=>{if(pay(0,x[0])){sv.gold+=x[1];save();toast('Exchanged: +'+x[1]+' 🪙');rerender();refreshLobby();}},sv.dia<x[0]));
 head(c,'Outfits');
 OUT_N.forEach((n,i)=>{if(!i)return;row(c,n,'Character colour',sv.oc[i]?'Owned':'🪙 200',()=>{if(pay(200,0)){sv.oc[i]=1;sv.color=i;save();setOutfit();rerender();}},sv.oc[i]);});
 head(c,'Camo outfits');
 if(!sv.so)sv.so=[1,0,0,0];
 STN.forEach((n,i)=>{const own=sv.so[i];row(c,n+' camo','Changes your clothes colour',own?((sv.st||0)===i?'Equipped':'Equip'):'🪙 300',()=>{if(!own&&!pay(300,0))return;sv.so[i]=1;sv.st=i;save();setOutfit();rerender();},own&&(sv.st||0)===i);});
 head(c,'Weapon skins');
 if(!sv.go)sv.go=[1,0,0,0,0];
 SKN.forEach((n,i)=>{const own=sv.go[i];row(c,n+' finish',(i>=5?'Premium gem finish · ':'')+'Changes how your guns look',own?((sv.gs||0)===i?'Equipped':'Equip'):(i>=5?'💎 '+(i===5?20:30):'🪙 250'),()=>{if(!own&&!(i>=5?pay(0,i===5?20:30):pay(250,0)))return;sv.go[i]=1;sv.gs=i;save();setOutfit();rerender();},own&&(sv.gs||0)===i);});
 head(c,'Next-match perks');
 row(c,'Grenade pack','+2 grenades at start (queued: '+(sv.pk.gren||0)+')','🪙 70',()=>{if(pay(70,0)){sv.pk.gren=(sv.pk.gren||0)+2;save();rerender();}});
 row(c,'Medkit pack','+1 medkit at start (queued: '+sv.pk.med+')','🪙 100',()=>{if(pay(100,0)){sv.pk.med++;save();rerender();}});
 row(c,'Wall pack','+3 walls at start (queued: '+sv.pk.wall+')','🪙 80',()=>{if(pay(80,0)){sv.pk.wall+=3;save();rerender();}});
 row(c,'Ammo pack','+60 spare ammo at start (queued: '+sv.pk.ammo+')','🪙 60',()=>{if(pay(60,0)){sv.pk.ammo+=60;save();rerender();}});
 head(c,'Starting weapons (permanent)');
 row(c,'Rifle','Start every match with a Rifle',sv.own.rifle?'Owned':'🪙 400',()=>{if(pay(400,0)){sv.own.rifle=1;save();rerender();}},sv.own.rifle);
 row(c,'Sniper','Start every match with a Sniper',sv.own.sniper?'Owned':'💎 40',()=>{if(pay(0,40)){sv.own.sniper=1;save();rerender();}},sv.own.sniper);
}
function mkPet(){petO=null;const P=PETS[sv.pet];if(!sv.pet||!P||!P.c)return;
 const g=new T.Group();box(g,.34,.3,.62,P.c,0,.38,0);box(g,.28,.26,.26,P.c,0,.55,.38);box(g,.16,.1,.14,P.w,0,.5,.54);
 box(g,.07,.14,.07,P.c,-.1,.74,.36);box(g,.07,.14,.07,P.c,.1,.74,.36);box(g,.09,.09,.34,sv.pet===1?P.w:P.c,0,.42,-.45);
 for(const[x,z]of[[-.11,.2],[.11,.2],[-.11,-.2],[.11,-.2]])box(g,.08,.26,.08,P.c,x,.13,z);
 g.position.set(me.x+1.2,0,me.z-1.2);scene.add(g);petO={g,ph:0,x:g.position.x,z:g.position.z};}
function stepPet(dt){const q=petO;if(!q)return;q.g.visible=!me.dead&&!me.onPlane&&me.y<3&&!me.car;
 const a=me.face+Math.PI*.75,tx=me.x+Math.sin(a)*1.6,tz=me.z+Math.cos(a)*1.6,dx=tx-q.x,dz=tz-q.z,d=Math.hypot(dx,dz);
 if(d>14){q.x=tx;q.z=tz;}else if(d>.4){const sp=Math.min(d*3,9)*dt;q.x+=dx/d*sp;q.z+=dz/d*sp;q.g.rotation.y=Math.atan2(dx,dz);q.ph+=dt*14;}
 q.g.position.set(q.x,Math.abs(Math.sin(q.ph))*(d>.4?.12:0),q.z);
 if(sv.pet===2&&!me.dead&&!me.down&&me.hp<me.maxhp&&time-me.lht>5)me.hp=Math.min(me.maxhp,me.hp+dt);}
function petR(c){head(c,'Pets');PETS.forEach((h,i)=>{const own=sv.ps[i],cur=sv.pet===i;row(c,h.n+(cur?' ✓':''),h.d,own?(cur?'Selected':'Select'):'🪙 '+h.cost,()=>{if(own){sv.pet=i;save();rerender();}else if(pay(h.cost,0)){sv.ps[i]=1;sv.pet=i;save();rerender();}},cur);});}
function heroR(c){
 head(c,'🔥 FF 4-Skill Combination (1 Active + 3 Passive)');
 sv.sk3=sv.sk3||[1,2,3];
 const PASSIVES=[{n:'Kelly Dash',d:'+12% Sprint Speed'},{n:'Jota Leech',d:'+15 HP on every kill'},{n:'Andrew Armor',d:'-15% Armor & HP damage taken'},{n:'Hayato Bushido',d:'+15% Bullet Damage'},{n:'Moco Hacker Eye',d:'+20% Headshot Damage'},{n:'Maxim Gluttony',d:'+40% Faster Medkit Heal'},{n:'Luqueta Hat Trick',d:'+35 Max HP'}];
 [0,1,2].forEach(slot=>{
  const pid=sv.sk3[slot]%PASSIVES.length,P=PASSIVES[pid];
  row(c,'Passive Slot '+(slot+1)+': '+P.n,P.d,'Switch',()=>{sv.sk3[slot]=(sv.sk3[slot]+1)%PASSIVES.length;save();toast('⚡ Slot '+(slot+1)+': '+PASSIVES[sv.sk3[slot]].n);rerender();});
 });HEROES.forEach((h,i)=>{const own=sv.hs[i],cur=sv.hero===i;
 row(c,h.n+(cur?' ✓':''),h.d,own?(cur?'Selected':'Select'):'🪙 '+h.cost,()=>{if(own){sv.hero=i;save();rerender();}else if(pay(h.cost,0)){sv.hs[i]=1;sv.hero=i;save();rerender();}},cur);});petR(c);}
let setTab=0;const TABS=['Basic','Sensitivity','Controls','Display','Sound','Account'];
