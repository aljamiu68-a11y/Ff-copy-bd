/* BANGLA FIRE · js/game/19-lobby-widgets.js
 * HUD editor, MORE menu, squad slots, mode selector, crosshair tools.
 * Classic script (shared global scope, loaded in order from index.html).
 * Declares: updSqBtn, micOn, HUD_IDS, applyHudPos(), openHudEditor(), openClBuilder(), defPrompt
 */
const updSqBtn=()=>{const b=$('sqInvBtn');if(b)b.textContent='👥 +SQUAD ('+(1+(sv.sqCount||0))+'/4)';};
updSqBtn();
if($('sqInvBtn'))$('sqInvBtn').onclick=()=>{sv.sqCount=((sv.sqCount||0)+1)%4;if(sv.sqCount>0)sv.mode=sv.sqCount===1?1:2;save();setOutfit();updSqBtn();refreshLobby();toast(sv.sqCount?'👥 Squad: '+(1+sv.sqCount)+'/4 Ready!':'👤 Solo Lobby');};
if($('custBtn'))$('custBtn').onclick=()=>openM('🏠 Custom Room Lobby',c=>{
 head(c,'Room #BF-7749 · Host: '+sv.name);
 row(c,'Room Mode',sv.mode===3?'Clash Squad (4v4)':'Battle Royale','Switch',()=>{sv.mode=sv.mode===3?2:3;save();rerender();});
 tgl(c,'Low Gravity','Moon jump physics','cl_grav');
 tgl(c,'Infinite Ammo & Gloo','Unlimited bullets & walls','cl_inf');
 tgl(c,'1-Hit KO','999x instant elimination','cl_ohko');
 tgl(c,'Turbo Speed x2','Double movement speed','cl_spd');
 row(c,'🏗️ Craftland Map Builder','Design 12×12 custom walls & crates','OPEN BUILDER',()=>{closeM();openClBuilder();});
 row(c,'🚀 Launch Custom Room','Start match with Room #BF-7749 rules','START ROOM',()=>{closeM();$('play').click();});
});
if($('loBtn'))$('loBtn').onclick=()=>openM('🎒 Pre-Match Loadout',c=>{
 head(c,'Select Match Bonus');
 [{n:'🎯 Bounty Token',d:'+250 Tokens & +50 Armor on first bounty kill'},{n:'🛡 Armor Crate',d:'Start match with +50 Armor'},{n:'📦 Supply Crate',d:'Start match with +2 Medkits & +2 Gloo Walls'},{n:'📡 Scanner',d:'Reveal nearby enemies on radar for 12s'}].forEach((it,i)=>{
  const eq=(sv.loadout||0)===i;row(c,it.n,it.d,eq?'Equipped':'Equip',()=>{sv.loadout=i;save();toast('🎒 Equipped '+it.n);rerender();},eq);
 });
});
if($('pingBtn'))$('pingBtn').onclick=()=>{if(state!=='play'||me.dead)return;const px=me.x+Math.sin(yaw)*14,pz=me.z+Math.cos(yaw)*14;shockwave(px,.2,pz,0xfde047,3);feed('📍 '+sv.name+': Enemy / Loot Ahead!');snd(980,.08,.12,'sine');};
let micOn=true;
window.sqFollow=false;
if($('sqCmdBtn'))$('sqCmdBtn').onclick=()=>{window.sqFollow=!window.sqFollow;$('sqCmdBtn').textContent=window.sqFollow?'👥 FOLLOWING':'👥 FOLLOW';say(window.sqFollow?'👥 Squad: Follow Me!':'👥 Squad: Free Roam');};
if($('nitroBtn'))$('nitroBtn').onclick=()=>{if(!me.car||me.car._nitro)return;const c=me.car;c._nitro=1;c.spd=c.baseSpd*1.7;say('🔥 NITRO BOOST!');snd(220,.3,.18,'sawtooth');puff(c.x,1,c.z,0xf97316,14);setTimeout(()=>{c.spd=c.baseSpd;c._nitro=0;},3000);};
if($('hornBtn'))$('hornBtn').onclick=()=>{if(!me.car)return;snd(440,.14,.2,'square');setTimeout(()=>snd(554,.2,.2,'square'),110);};
if($('skipSpawn'))$('skipSpawn').onclick=()=>{if(window.spawnT>0&&pl){window.spawnT=0;$('skipSpawn').style.display='none';me.onPlane=true;me.x=pl.sx;me.z=pl.sz;me.y=70;say('✈ Boarding Plane! Tap JUMP to Eject');}};
if($('akimboBtn'))$('akimboBtn').onclick=()=>{if(state!=='play'||!me)return;me.akimbo=!me.akimbo;$('akimboBtn').classList.toggle('on',!!me.akimbo);say(me.akimbo?'🔫🔫 DUAL VECTOR AKIMBO ON! (2x Bullets)':'🔫 Single Weapon Mode');};
if($('micBtn'))$('micBtn').onclick=()=>{micOn=!micOn;$('micBtn').textContent=micOn?'🎙️':'🔇';toast(micOn?'🎙️ Squad Mic ON':'🔇 Squad Mic Muted');};
const HUD_IDS=[['fire','FIRE'],['jump','JUMP'],['wall','GLOO'],['scope','SCOPE'],['rel','RELOAD'],['med','MEDKIT']];
function applyHudPos(){const p=sv.hudPos||{};HUD_IDS.forEach(([id])=>{const el=$(id);if(el&&p[id]){el.style.left=p[id].x+'px';el.style.top=p[id].y+'px';el.style.right='auto';el.style.bottom='auto';}});}
function openHudEditor(){
 const ed=$('hudEditor');ed.style.display='block';ed.querySelectorAll('.he-btn').forEach(e=>e.remove());
 const cur=Object.assign({},sv.hudPos||{});
 HUD_IDS.forEach(([id,lbl],idx)=>{
  const el=$(id),r=el?el.getBoundingClientRect():null;
  const x=(cur[id]?cur[id].x:(r&&r.width?r.left:40+idx*72)),y=(cur[id]?cur[id].y:(r&&r.height?r.top:innerHeight-110));
  const b=document.createElement('div');b.className='he-btn';b.textContent=lbl;b.style.left=x+'px';b.style.top=y+'px';
  let dr=false,ox=0,oy=0;
  b.onpointerdown=e=>{dr=true;ox=e.clientX-b.offsetLeft;oy=e.clientY-b.offsetTop;b.setPointerCapture(e.pointerId);};
  b.onpointermove=e=>{if(!dr)return;const nx=Math.max(0,Math.min(innerWidth-64,e.clientX-ox)),ny=Math.max(54,Math.min(innerHeight-64,e.clientY-oy));b.style.left=nx+'px';b.style.top=ny+'px';cur[id]={x:nx,y:ny};};
  b.onpointerup=()=>{dr=false;};
  ed.appendChild(b);
 });
 $('heSave').onclick=()=>{sv.hudPos=cur;save();applyHudPos();ed.style.display='none';toast('🎛️ Custom HUD Saved!');};
 $('heReset').onclick=()=>{sv.hudPos={};save();HUD_IDS.forEach(([id])=>{const el=$(id);if(el)el.style.left=el.style.top=el.style.right=el.style.bottom='';});ed.style.display='none';toast('🎛️ Custom HUD Reset to Default!');};
 $('heClose').onclick=()=>{ed.style.display='none';};
}

function openClBuilder(){
 const cb=$('clBuilder'),cg=$('clGrid');cb.style.display='flex';cg.innerHTML='';
 const map=Array.isArray(sv.clMap)&&sv.clMap.length===144?sv.clMap.slice():Array(144).fill(0);
 const draw=()=>{cg.innerHTML='';map.forEach((v,i)=>{const d=document.createElement('div');d.className='cl-cell'+(v===1?' w':v===2?' c':'');d.textContent=v===1?'🧱':v===2?'📦':'';d.onclick=()=>{map[i]=(map[i]+1)%3;draw();};cg.appendChild(d);});};
 draw();
 $('clSave').onclick=()=>{sv.clMap=map;save();cb.style.display='none';toast('🏗️ Craftland Map Saved!');$('play').click();};
 $('clClear').onclick=()=>{map.fill(0);draw();};
 $('clClose').onclick=()=>{cb.style.display='none';};
}

let defPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();defPrompt=e;});
if($('appBtn'))$('appBtn').onclick=()=>{
 if(defPrompt){defPrompt.prompt();defPrompt.userChoice.then(()=>{defPrompt=null;});return;}
 openModal('📲 Install BANGLA FIRE App',c=>{
  head(c,'Install as Mobile / Desktop App (PWA)');
  row(c,'🤖 Android (Chrome)','Tap browser Menu (⋮) → "Add to Home screen" or "Install app"','OK',()=>closeModal());
  row(c,'🍎 iPhone / iPad (Safari)','Tap Share (⬆️) → "Add to Home Screen"','OK',()=>closeModal());
  row(c,'🖥️ Fullscreen Mode','Launch BANGLA FIRE in full app screen','FULLSCREEN',()=>{try{document.documentElement.requestFullscreen().catch(()=>{});}catch(e){}closeModal();});
 });
};
addEventListener('blur',()=>{keys={};firing=false;});
$('play').addEventListener('click',()=>{try{const d=document.documentElement;(d.requestFullscreen?d.requestFullscreen():Promise.resolve()).then(()=>screen.orientation&&screen.orientation.lock('landscape')).catch(()=>{});}catch(e){}try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.connect(ac.destination);}master.gain.value=sv.vol;ac.resume();}catch(e){}for(const k in pts)delete pts[k];joy.x=joy.y=0;firing=false;K.style.transform='';yaw=R()*6.28;pitch=-.25;start();});

{const MR=[['📲 Get the app','appBtn'],['🔊 Sound on/off','sndBtn'],['✉ Mail','mailBtn'],['🛡 Guild','guildBtn'],['👥 Friends','frBtn'],['🎨 UI Studio','uiBtn'],['🔥 EVO Access','evoBtn'],['💬 World chat','wchatBtn'],['🏆 Ranking','lbBtn'],['🏠 Custom room','custBtn'],['🎒 Loadout','loBtn'],['🎫 Pass','bpBtn'],['📜 ম্যাচ হিস্ট্রি','histBtn'],['🏅 অ্যাচিভমেন্ট','achBtn'],['🌐 অনলাইন অ্যারেনা','onlineBtn']];
 const mb=document.createElement('button');mb.id='moreBtn';mb.textContent='⋯';$('menu').appendChild(mb);
 mb.onclick=()=>openM('More',c=>{MR.forEach(([n,id])=>{const el=$(id);if(!el)return;row(c,n,'','Open',()=>{closeM();setTimeout(()=>el.click(),60);});});});}
{const TB=[['✉','mailBtn'],['👥','frBtn'],['🛡','guildBtn'],['💬','wchatBtn'],['⚙','set']];
 const bar=document.createElement('div');bar.id='trBar';$('menu').appendChild(bar);
 TB.forEach(([ic,id])=>{const b=document.createElement('button');b.textContent=ic;b.onclick=()=>{const el=id==='set'?document.querySelector('.nb[data-s="Settings"]'):$(id);if(el)el.click();};bar.appendChild(b);});}
{$('av').onclick=()=>openModal('Profile',profR);
 let sqn=0;const sq=$('sq');
 function drawSq(){sq.innerHTML='';for(let i=0;i<Math.min(3,sqn+1);i++){const b=document.createElement('div');b.className='sqs';if(i<sqn){b.textContent='🤖';b.style.borderStyle='solid';b.onclick=()=>{sqn--;setSqMode();drawSq();};}else{b.textContent='+';b.onclick=()=>{sqn++;setSqMode();drawSq();toast('Teammate '+sqn+'/3 added');};}sq.appendChild(b);}}
 function setSqMode(){if([0,1,2].includes(sv.mode)||sqn>0){sv.mode=sqn===0?0:sqn===1?1:2;save();refreshLobby();}}
 drawSq();}
{let rnd=true;const old=$('modeBar');if(old)old.remove();
 const wrap=document.createElement('div');wrap.id='modeBar';wrap.style.cssText='display:flex;gap:6px;cursor:default;padding:0;border:0;background:none;box-shadow:none';
 const cb=document.createElement('button'),sb=document.createElement('button');
 [cb,sb].forEach(b=>b.style.cssText='padding:11px 10px;border-radius:12px;border:1px solid rgba(251,191,36,.6);background:linear-gradient(135deg,rgba(15,23,42,.9),rgba(30,41,59,.9));color:#fff;font:800 13px system-ui;cursor:pointer;text-align:left');
 cb.style.flex='1';wrap.appendChild(cb);wrap.appendChild(sb);$('play').parentNode.insertBefore(wrap,$('play'));
 const CAT=[['ব্যাটল রয়্যাল',0],['ক্ল্যাশ স্কোয়াড',3],['লোন উলফ',4],['জম্বি',5],['ট্রেনিং',6],['বিগ হেড',7]],SZ=['একক','ডুয়ো','স্কোয়াড'];
 const upd=()=>{const br=sv.mode<=2;cb.innerHTML='<div>'+(br?'ব্যাটল রয়্যাল':CAT.find(x=>x[1]===sv.mode)[0])+'</div><small style="font:600 10px system-ui;color:#fde68a">'+(rnd?'🎲 যেকোনো ম্যাপ':MAPS[mapI()].n)+' ▾</small>';sb.style.display=br?'':'none';sb.textContent=SZ[sv.mode]+' ▾';};setInterval(upd,300);upd();
 $('play').addEventListener('click',()=>{if(rnd)sv.map=Math.floor(Math.random()*BASEN());},true);
 sb.onclick=()=>openM('Team size',c=>{SZ.forEach((n,i)=>row(c,(i===sv.mode?'✅ ':'')+n,'','Select',()=>{sv.mode=i;save();refreshLobby();upd();closeM();}));});
 cb.onclick=()=>openM('Select mode',c=>{head(c,'Mode');CAT.forEach(([n,m])=>row(c,((m===0?sv.mode<=2:sv.mode===m)?'✅ ':'')+n,'','Select',()=>{sv.mode=m===0?Math.min(sv.mode,2):m;save();refreshLobby();upd();closeM();}));
  head(c,'Map');row(c,(rnd?'✅ ':'')+'🎲 Random','Different map every match','Select',()=>{rnd=true;upd();closeM();});
  MAPS.forEach((m,i)=>m.sp?0:row(c,(!rnd&&i===sv.map?'✅ ':'')+m.i+' '+m.n,'','Select',()=>{rnd=false;sv.map=i;save();refreshLobby();upd();closeM();}));});}
