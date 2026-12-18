/* BANGLA FIRE · js/game/15-menus-progress.js
 * Events, battle pass, vault, trophies, profile and NAV.
 * Classic script (shared global scope, loaded in order from index.html).
 * Declares: misR(), DAY, nextDay, PT, GN, passR(), eventsR(), bar, vTab, vaultR(), TIPS, TRO, troR(), profR(), NAV, colR()
 */
function misR(c){MIS.forEach(m=>{const ok=sv.mp[m.k]>=m.t;
 row(c,m.n+' ('+Math.min(sv.mp[m.k],m.t)+'/'+m.t+')','Reward: 🪙 '+m.g+(m.d?' + 💎 '+m.d:'')+' · progress is spent when you claim',ok?'Claim':'In progress',()=>{sv.mp[m.k]-=m.t;sv.gold+=m.g;sv.dia+=m.d;save();rerender();},!ok);});}
const DAY=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/864e5),DR=[[50,0],[75,0],[100,0],[150,0],[200,0],[300,0],[500,20]];
const nextDay=()=>((sv.dl===DAY()-1||sv.dl===DAY())?(sv.ds||0):0)%7;
const PT=Array.from({length:15},(_,i)=>({f:[50+i*25,(i+1)%5===0?10:0],p:[100+i*50,(i+1)%5===0?20:0,i===9?6:i===14?5:-1]}));
const GN=['Pistol','Rifle','Shotgun','Sniper','SMG'];
function passR(c){sv.pp=sv.pp||0;sv.pc=sv.pc||{};sv.pq=sv.pq||{};const tier=Math.min(15,Math.floor(sv.pp/100));
 head(c,'Elite Pass · Tier '+tier+'/15 · '+(sv.pp%100)+'/100 pts');
 if(!sv.pv)row(c,'Premium Pass','Unlock bonus coins, gems and gun skins on every tier<br>Earn points: 10 per kill, +25 per match, +60 per win','💎 100',()=>{if(pay(0,100)){sv.pv=1;save();toast('Premium Pass unlocked!');rerender();}});
 else row(c,'Premium Pass ✓','Premium rewards are active','',()=>{},true);
 PT.forEach((t,i)=>{const reached=i<tier,needF=!sv.pc[i],needP=sv.pv&&!sv.pq[i],can=reached&&(needF||needP);
  const prem='🪙 '+t.p[0]+(t.p[1]?' + 💎 '+t.p[1]:'')+(t.p[2]>=0?' + skin '+SKN[t.p[2]]:'');
  row(c,'Tier '+(i+1)+(reached&&!needF&&!needP?' ✓':''),'Free: 🪙 '+t.f[0]+(t.f[1]?' + 💎 '+t.f[1]:'')+'<br>Premium'+(sv.pv?'':' 🔒')+': '+prem,reached?(can?'Claim':'Claimed'):'Locked',()=>{
   if(needF){sv.pc[i]=1;sv.gold+=t.f[0];sv.dia+=t.f[1];}
   if(needP){sv.pq[i]=1;sv.gold+=t.p[0];sv.dia+=t.p[1];if(t.p[2]>=0){sv.go=sv.go||[1,0,0,0,0];sv.go[t.p[2]]=1;}}
   save();toast('Pass tier '+(i+1)+' claimed');rerender();},!can);});}
function eventsR(c){
 head(c,'🎁 7-Day Daily Login Rewards');
 sv.d7=sv.d7||{st:0,last:''};const today=String(DAY()),claimedToday=sv.d7.last===today;
 const D7=[{l:'Day 1',r:'🪙 500',g:500,d:0},{l:'Day 2',r:'💎 25',g:0,d:25},{l:'Day 3',r:'🪙 1,000',g:1000,d:0},{l:'Day 4',r:'💎 50',g:0,d:50},{l:'Day 5',r:'🪙 2,000',g:2000,d:0},{l:'Day 6',r:'💎 75',g:0,d:75},{l:'Day 7',r:'💎 150 + 🪙 2.5K',g:2500,d:150}];
 const grid=document.createElement('div');grid.className='d7-grid';
 const curIdx=sv.d7.st%7;
 D7.forEach((it,i)=>{const card=document.createElement('div');card.className='d7-card'+(i<curIdx?' done':(i===curIdx&&!claimedToday?' now':''));card.innerHTML='<b>'+it.l+'</b><div style="margin-top:3px;color:#fde047">'+it.r+'</div>';grid.appendChild(card);});
 c.appendChild(grid);
 row(c,'Daily Check-In',claimedToday?'Today\'s reward claimed! Come back tomorrow':'Tap to claim '+D7[curIdx].l+' ('+D7[curIdx].r+')',claimedToday?'Claimed':'CLAIM',()=>{
  if(sv.d7.last===today)return;const rw=D7[curIdx];sv.gold+=rw.g;sv.dia+=rw.d;sv.d7.st=(sv.d7.st+1)%7;sv.d7.last=today;save();toast('🎁 Claimed '+rw.r+'!');rerender();
 },claimedToday);
 head(c,'🎟️ Redeem Code');
 {const rw=document.createElement('div');rw.className='row';rw.innerHTML='<input id="redInp" placeholder="Enter code (e.g. BANGLA2026)" style="flex:1;padding:7px 10px;border-radius:7px;border:1px solid #fff3;background:#0006;color:#fff;font-size:12px;text-transform:uppercase"><button class="tb on" style="margin-left:8px">REDEEM</button>';
 const ri=rw.querySelector('input'),rb=rw.querySelector('button');
 rb.onclick=()=>{const code=ri.value.trim().toUpperCase();const CODES={BANGLA2026:{g:1500,d:80,xp:200},BOOYAH777:{g:1000,d:77,xp:150},FFMAX:{g:2000,d:100,xp:300},DHAKA100:{g:1200,d:50,xp:100}};
  sv.red=sv.red||{};if(!CODES[code]){toast('❌ Invalid code! Try BANGLA2026, BOOYAH777, FFMAX, DHAKA100');return;}
  if(sv.red[code]){toast('⚠ Code already redeemed on this account');return;}
  const prize=CODES[code];sv.gold+=prize.g;sv.dia+=prize.d;sv.xp+=prize.xp;sv.red[code]=1;save();toast('🎉 Redeemed '+code+': +🪙'+prize.g+' +💎'+prize.d+'!');rerender();
 };c.appendChild(rw);}
 passR(c);head(c,'Lucky spin');{const used=sv.sp===DAY();row(c,'Daily lucky spin','One free spin every day: coins or gems',used?'Come back tomorrow':'SPIN',()=>{const r2=R(),W=r2<.45?['🪙',30+Math.floor(R()*5)*10,0]:r2<.8?['🪙',100+Math.floor(R()*5)*25,0]:r2<.95?['💎',0,2+Math.floor(R()*3)]:['💎',0,8];sv.gold+=W[1];sv.dia+=W[2];sv.sp=DAY();save();toast('Lucky spin: '+(W[1]?'🪙 '+W[1]:'💎 '+W[2]));rerender();refreshLobby();},used);}
 head(c,'Daily login rewards');const claimed=sv.dl===DAY(),cur=claimed?((sv.ds||1)-1)%7:nextDay();
 DR.forEach((r2,i)=>{const done=claimed?i<=cur:i<cur,now=!claimed&&i===cur;
  row(c,'Day '+(i+1),'🪙 '+r2[0]+(r2[1]?' + 💎 '+r2[1]:''),done?'Claimed':now?'Claim':'Locked',()=>{sv.gold+=r2[0];sv.dia+=r2[1];sv.ds=(((sv.dl===DAY()-1)?sv.ds||0:0)%7)+1;sv.dl=DAY();save();toast('Reward claimed: 🪙 '+r2[0]);rerender();},!now);});}
const bar=(v,m)=>{const n=Math.max(1,Math.min(10,Math.round(v/m*10)));return '▰'.repeat(n)+'▱'.repeat(10-n);};
let vTab=0;
function vaultR(c){
 const tabs=['👕 Bundles','🧢 Head & Face','🎨 Styles','🐾 Pets','🧱 Gloo & Grenade'];
 const barEl=document.createElement('div');barEl.className='tabs';
 tabs.forEach((t,i)=>{const b=document.createElement('button');b.textContent=t;b.className='tb'+(i===vTab?' on':'');b.onclick=()=>{vTab=i;rerender();};barEl.appendChild(b);});
 c.appendChild(barEl);
 if(vTab===0){
  head(c,'Fashion Bundles ('+OUT_N.length+')');
  OUT_N.slice(0,40).forEach((n,i)=>{
   const own=!!(sv.oc&&sv.oc[i]),eq=sv.color===i,col='#'+OUTFITS[i].toString(16).padStart(6,'0');
   row(c,'<span style="display:inline-block;width:11px;height:11px;border-radius:3px;background:'+col+';border:1px solid #fff8;margin-right:6px"></span>'+n,eq?'Equipped in Lobby':(own?'Owned · Tap to Equip':'Unlock Bundle · 300 🪙'),eq?'Equipped':(own?'Equip':'300 🪙'),()=>{
    if(own){sv.color=i;save();setOutfit();toast('👕 Equipped '+n);rerender();}
    else if(pay(300,0)){(sv.oc=sv.oc||{})[i]=1;sv.color=i;save();setOutfit();toast('🎉 Unlocked & Equipped '+n);rerender();}
   },eq||(!own&&sv.gold<300));
  });
 }else if(vTab===1){
  head(c,'Headgear & Face Presets');
  const HEAD_N=['None','Tactical Cap','Combat Helmet','Royal Crown','Ninja Bandana','Cyber Visor'];
  HEAD_N.forEach((hn,i)=>{const eq=(sv.head||0)===i;row(c,'🧢 '+hn,eq?'Equipped':'Equip Headgear',eq?'Equipped':'Equip',()=>{sv.head=i;save();setOutfit();toast('🧢 '+hn+' equipped');rerender();},eq);});
  head(c,'Character Face Preset (1–24)');
  row(c,'😎 Current Face: #'+(1+(sv.face||0)),'Cycle through 24 Free Fire face styles','Next Face',()=>{sv.face=((sv.face||0)+1)%24;save();setOutfit();toast('😎 Face #'+(sv.face+1));rerender();});
 }else if(vTab===2){
  head(c,'Tactical Camo Styles ('+STN.length+')');
  STN.slice(0,30).forEach((sn,i)=>{
   const own=!!(sv.so&&sv.so[i]),eq=sv.st===i;
   row(c,'🎨 '+sn,eq?'Active Style':(own?'Owned · Tap to Equip':'Unlock Style · 250 🪙'),eq?'Equipped':(own?'Equip':'250 🪙'),()=>{
    if(own){sv.st=i;save();setOutfit();toast('🎨 Style: '+sn);rerender();}
    else if(pay(250,0)){(sv.so=sv.so||{})[i]=1;sv.st=i;save();setOutfit();toast('🎉 Unlocked '+sn);rerender();}
   },eq||(!own&&sv.gold<250));
  });
 }else if(vTab===3){
  head(c,'Battle Pets ('+PETS.length+')');
  PETS.slice(0,25).forEach((p,i)=>{
   const own=!p.cost||!!(sv.po&&sv.po[i]),eq=sv.pet===i;
   row(c,'🐾 '+p.n,p.d,eq?'Equipped':(own?'Equip':p.cost+' 🪙'),()=>{
    if(own){sv.pet=i;save();setOutfit();toast('🐾 Pet: '+p.n);rerender();}
    else if(pay(p.cost,0)){(sv.po=sv.po||{})[i]=1;sv.pet=i;save();setOutfit();toast('🎉 Adopted '+p.n);rerender();}
   },eq||(!own&&sv.gold<p.cost));
  });
 }else{
  head(c,'🧱 Gloo Wall Skins');
  ['Classic Ice Cyan','Crimson Dragon','Golden Cobra','Emerald Cyber','Violet Shadow'].forEach((gn,i)=>{
   const eq=(sv.glooSkin||0)===i;row(c,'🧱 '+gn,eq?'Equipped in Match':'Equip Gloo Wall Skin',eq?'Equipped':'Equip',()=>{sv.glooSkin=i;save();toast('🧱 Gloo Skin: '+gn);rerender();},eq);
  });
  head(c,'💣 Grenade Blast Skins');
  ['Classic Fireball','Frost Nova','Plasma Purple','Golden Blast'].forEach((gn,i)=>{
   const eq=(sv.grenSkin||0)===i;row(c,'💣 '+gn,eq?'Equipped in Match':'Equip Grenade Skin',eq?'Equipped':'Equip',()=>{sv.grenSkin=i;save();toast('💣 Grenade Skin: '+gn);rerender();},eq);
  });
 }
}
const TIPS=['টিপ: হেডশটে দ্বিগুণ ড্যামেজ হয়','টিপ: জোনের বৃত্তের ভেতরে থাকো','টিপ: এয়ারড্রপে সেরা গিয়ার থাকে','টিপ: গ্রেনেড দিয়ে ক্যাম্পার সরাও','টিপ: প্রতি কিলে ১৫ HP হিল হয়','টিপ: হিরো স্কিল ঠিক সময়ে ব্যবহার করো','টিপ: শহরের কাছে নামলে দ্রুত লুট পাবে','টিপ: বাইকই সবচেয়ে দ্রুত যাওয়ার উপায়'];
const TRO=[['First Blood','Get 1 kill',()=>sv.kills,1,30],['Hunter','Get 25 total kills',()=>sv.kills,25,100],['Slayer','Get 100 total kills',()=>sv.kills,100,400],['Rookie','Play 3 matches',()=>sv.matches,3,50],['Veteran','Play 20 matches',()=>sv.matches,20,250],['Champion','Win 1 match',()=>sv.wins,1,150],['Dominator','Win 5 matches',()=>sv.wins,5,500],['Top 3','Finish in the top 3',()=>sv.best&&sv.best<=3?1:0,1,100],['Level 5','Reach level 5',()=>1+Math.floor(sv.xp/100),5,100],['Level 10','Reach level 10',()=>1+Math.floor(sv.xp/100),10,300],['Sharpshooter','Land 10 headshots in total',()=>sv.hst||0,10,150],['Headhunter','Land 50 headshots in total',()=>sv.hst||0,50,400],['Medic','Revive 3 teammates',()=>sv.rvt||0,3,200],['Clash Victor','Win 2 Clash Squad or Lone Wolf matches',()=>sv.cw||0,2,250],['Rank Climber','Reach Silver rank (300 RP)',()=>sv.sh||0,300,300],['Booyah Legend','Win 10 matches',()=>sv.wins,10,800],['Destroyer','Get 250 total kills',()=>sv.kills,250,700],['Survivor','Play 50 matches',()=>sv.matches,50,500],['Rich Player','Hold 5000 Coins',()=>sv.gold,5000,400],['Diamond Collector','Hold 100 Diamonds',()=>sv.dia,100,350]];for(let i=1;i<=150;i++){TRO.push(['Slayer Rank '+i,'Reach '+(i*25)+' total kills',()=>sv.kills,i*25,100+i*20]);TRO.push(['Survivor Rank '+i,'Play '+(i*10)+' matches',()=>sv.matches,i*10,80+i*15]);TRO.push(['Booyah Master '+i,'Win '+(i*3)+' matches',()=>sv.wins,i*3,150+i*30]);TRO.push(['Headshot Ace '+i,'Land '+(i*10)+' headshots',()=>sv.hst||0,i*10,120+i*25]);TRO.push(['Damage King '+i,'Deal '+(i*2500)+' total damage',()=>sv.dmg||0,i*2500,150+i*20]);TRO.push(['Gold Baron '+i,'Earn '+(i*1000)+' coins',()=>sv.gold,i*1000,100+i*15]);TRO.push(['Evo Collector '+i,'Reach '+(i*5)+' total Evo XP',()=>Object.values(sv.gxp||{}).reduce((a,b)=>a+b,0),i*5,200+i*25]);}
function troR(c){sv.ta=sv.ta||{};head(c,'Trophies '+Object.keys(sv.ta).length+'/'+TRO.length);
 TRO.forEach((t,i)=>{const v=Math.min(t[2](),t[3]),ok=t[2]()>=t[3],got=!!sv.ta[i];
  row(c,(got?'🏆 ':'🔒 ')+t[0]+' ('+v+'/'+t[3]+')',t[1]+' · Reward: 🪙 '+t[4],got?'Claimed':ok?'Claim':'Locked',()=>{sv.ta[i]=1;sv.gold+=t[4];save();toast('Trophy: '+t[0]+' +'+t[4]+' 🪙');rerender();},got||!ok);});}
function profR(c){head(c,sv.name+' - Profile');const lv=1+Math.floor(sv.xp/100),dm=Math.max(1,sv.matches-sv.wins),tp=Object.keys(sv.ta||{}).length;
 [['Level',lv+' ('+(sv.xp%100)+'/100 XP)'],['Matches',sv.matches],['Wins',sv.wins+' ('+(sv.matches?Math.round(sv.wins/sv.matches*100):0)+'% win rate)'],['Total kills',sv.kills],['K/D ratio',(sv.kills/dm).toFixed(2)],['Rank',rkN(sv.rp||0)+' · '+(sv.rp||0)+' RP'],['Season best',rkN(sv.sh||0)],['Season ends in',(SDAYS-DAY()%SDAYS)+' days'],['Best kills in a match',sv.bk||0],['Kills per match',(sv.matches?sv.kills/sv.matches:0).toFixed(1)],['Best rank',sv.best?'#'+sv.best:'-'],['Trophies',tp+'/'+TRO.length],['Coins / Gems',sv.gold+' / '+sv.dia]].forEach(a=>row(c,a[0],String(a[1]),'',()=>{},true));
 head(c,'Recent matches');if(!(sv.mh||[]).length)row(c,'No matches yet','Play a match and it will show here','',()=>{},true);(sv.mh||[]).forEach(m=>{const ago=Math.max(1,Math.round((Date.now()-m.t)/60000)),tt=ago<60?ago+' min ago':ago<1440?Math.round(ago/60)+' h ago':Math.round(ago/1440)+' d ago';row(c,(m.w?'🏆 Victory':'Rank #'+m.r)+' · '+m.m,m.k+' kills · '+tt,'',()=>{},true);});}
const NAV={Trophies:()=>openModal('Trophies',troR),Events:()=>openModal('Events',eventsR),Vault:()=>openModal('Weapon vault',vaultR),Shop:()=>openModal('Store',shopR),Royale:()=>openModal('🎰 Luck Royale',c=>{ head(c,'Diamond & Gold Royale');
 row(c,'🎰 Gold Royale Spin (100 🪙)','Win 50–350 Coins or +5 Evo XP','Spin',()=>{if(pay(100,0)){const g=50+Math.floor(R()*300);sv.gold+=g;toast('🎰 Won +'+g+' 🪙!');save();rerender();refreshLobby();}},sv.gold<100);
 row(c,'💎 Diamond Royale Spin (10 💎)','Win Random Outfit + Camo + 200 Coins','Spin',()=>{if(pay(0,10)){const ci=Math.floor(R()*OUTFITS.length),si=Math.floor(R()*STN.length);(sv.oc=sv.oc||[1])[ci]=1;(sv.so=sv.so||[1])[si]=1;sv.color=ci;sv.st=si;sv.gold+=200;save();setOutfit();toast('💎 Won '+OUT_N[ci]+' + '+STN[si]+'!');rerender();refreshLobby();}},sv.dia<10);
 row(c,'🔥 Evo Gun Royale (5 💎)','+10 Evo XP for a random weapon','Spin',()=>{if(pay(0,5)){sv.gxp=sv.gxp||{};const gi=Math.floor(R()*GUNS.length);sv.gxp[gi]=(sv.gxp[gi]||0)+10;save();toast('🔥 '+GUNS[gi].n+' +10 Evo XP!');rerender();}},sv.dia<5);
}),Weapon:()=>openModal('🔫 FF Weapon Armory & Evo Lab',c=>{
 window._wTab=window._wTab||0;
 const wt=['All Guns','AR / Rifle','SMG / Pistol','Sniper / SG','🔧 Gunsmith & Skins'];
 const wbar=document.createElement('div');wbar.className='tabs';
 wt.forEach((t,i)=>{const b=document.createElement('button');b.textContent=t;b.className='tb'+(i===window._wTab?' on':'');b.onclick=()=>{window._wTab=i;rerender();};wbar.appendChild(b);});
 c.appendChild(wbar);
 if(window._wTab<4){
  row(c,'👁 Show Weapon in Lobby',sv.showGun?'Lobby character holds your display gun':'Hidden in Lobby',sv.showGun?'ON':'OFF',()=>{sv.showGun=sv.showGun?0:1;save();setOutfit();rerender();});
  head(c,'Armory ('+GUNS.length+' Weapons)');
  GUNS.slice(0,50).forEach((g,i)=>{
   const isSmg=g.rate<=.11&&g.pel===1&&g.range<95,isSnp=g.range>=140||g.pel>1;
   if(window._wTab===1&&(isSmg||isSnp))return;
   if(window._wTab===2&&!isSmg)return;
   if(window._wTab===3&&!isSnp)return;
   const d=g.dmg*g.pel,xp=(sv.gxp&&sv.gxp[i])||0,lv=Math.min(10,1+Math.floor(xp/5)),eq=(sv.lweap||0)===i&&sv.showGun;
   row(c,'🔫 '+g.n+' · Evo Lv.'+lv+(eq?' ★':''),'DMG '+bar(d,100)+' '+d+' · RNG '+bar(g.range,220)+' '+g.range+'m · Mag '+g.mag,lv>=10?'MAX':'Evo +5 (50🪙)',()=>{if(pay(50,0)){sv.gxp=sv.gxp||{};sv.gxp[i]=(sv.gxp[i]||0)+5;sv.lweap=i;sv.showGun=1;save();setOutfit();toast('⚡ '+g.n+' Evo Lv.'+Math.min(10,1+Math.floor(sv.gxp[i]/5))+'!');rerender();}},sv.gold<50||lv>=10);
  });
 }else{
  head(c,'🔧 Gunsmith Attachments (Applies to All Guns)');
  sv.att=sv.att||{muz:0,grip:0,mag:0};
  [{k:'muz',n:'Muzzle (Damage)',d:'+8% Damage per level'},{k:'grip',n:'Foregrip (Accuracy)',d:'Tighter spray per level'},{k:'mag',n:'Extended Mag (Ammo)',d:'+20% Magazine size per level'}].forEach(a=>{
   const lv=sv.att[a.k]||0,cost=(lv+1)*400;
   row(c,'🔧 '+a.n+' · Lv.'+lv+'/3',a.d,lv>=3?'MAX':'Upgrade ('+cost+' 🪙)',()=>{if(lv<3&&pay(cost,0)){sv.att[a.k]=lv+1;save();toast('🔧 '+a.n+' upgraded to Lv.'+(lv+1)+'!');rerender();}},lv>=3||sv.gold<cost);
  });
  head(c,'✨ Weapon Skins ('+SKN.length+')');
  SKN.slice(0,25).forEach((sk,i)=>{
   const own=!!(sv.gso&&sv.gso[i]),eq=sv.gs===i;
   row(c,'✨ '+sk,eq?'Equipped':(own?'Owned · Tap to Equip':'Unlock Skin · 200 🪙'),eq?'Equipped':(own?'Equip':'200 🪙'),()=>{
    if(own){sv.gs=i;save();setOutfit();toast('✨ Equipped '+sk);rerender();}
    else if(pay(200,0)){(sv.gso=sv.gso||{})[i]=1;sv.gs=i;save();setOutfit();toast('🎉 Unlocked '+sk);rerender();}
   },eq||(!own&&sv.gold<200));
  });
 }
}),Heroes:()=>openModal('Heroes',heroR),Settings:()=>openModal('Settings',setR),Missions:()=>openModal('Missions',misR)};
$('av').onclick=()=>openModal('Profile',profR);
function colR(c){
 const cnt=(a,n)=>{let k=0;if(a)for(let i=0;i<n;i++)if(a[i])k++;return k;};
 head(c,'🗂 আমার কালেকশন');
 [['👕','পোশাক',cnt(sv.oc,OUTFITS.length),OUTFITS.length,()=>{vTab=0;NAV.Vault();}],
  ['🎨','ক্যামো ও স্টাইল',cnt(sv.so,STN.length),STN.length,()=>{vTab=2;NAV.Vault();}],
  ['🐾','পেট',cnt(sv.ps,PETS.length),PETS.length,()=>NAV.Pets()],
  ['🧑‍🚀','ক্যারেক্টার',cnt(sv.hs,HEROES.length),HEROES.length,()=>NAV.Heroes()]
 ].forEach(([ic,n,k,t,fn])=>row(c,ic+' '+n,k+' / '+t+' পেয়েছো','খোলো',()=>fn()));
}
NAV.Pets=()=>openModal('🐾 পেট',petR);
NAV.Collection=()=>openModal('🗂 কালেকশন',colR);
