/* BANGLA FIRE · js/game/12-lobby-scene.js
 * 3D lobby scene, lobby refresh and modal helpers.
 * Classic script (shared global scope, loaded in order from index.html).
 * Declares: lobbyScene,lobbyChar,lobbyPet, setOutfit(), buildLobby(), toast(), RT, rkI(), rkN(), seasonId(), seasonCheck(), refreshLobby(), showLobby(), modal, openModal(), rerender(), closeModal(), openM
 */
let lobbyScene,lobbyChar,lobbyPet=null,lobbyYaw=0,lDrag=false,lDragX=0;
function setOutfit(){
 if(lobbyChar)lobbyScene.remove(lobbyChar.g);if(lobbyPet){lobbyScene.remove(lobbyPet);lobbyPet=null;}
 scene=lobbyScene;chars=[];lobbyChar=makeChar(0,0,OUTFITS[sv.color],sv.name,sv.head||0,sv.gs||0,sv.st||0,sv.face||0);chars=[];
 if(window.lbSquad&&window.lbSquad.length){
  window.lbSquad.forEach(m=>{lobbyScene.remove(m);});
 }
 window.lbSquad=[];
 const sqNames=['Rahim','Sadia','Karim'],sqPos=[[-1.18,0,-.45],[1.18,0,-.45],[-2.05,0,-.95]];
 const sqCnt=Math.min(3,sv.sqCount||0);
 for(let si=0;si<sqCnt;si++){
  const sc=makeChar(sqPos[si][0],sqPos[si][2],OUTFITS[(sv.color+si*3+2)%OUTFITS.length],sqNames[si],(si+1)%6,0,(si+1)%5,(si*5+3)%24);
  if(sc&&sc.g){sc.g.rotation.y=(si===1?-.25:.25);lobbyScene.add(sc.g);window.lbSquad.push(sc.g);}
 }chars=[];
 if(sv.showGun&&lobbyChar&&lobbyChar.g){
  const wm=new T.Group(),gm=new T.MeshStandardMaterial({color:sv.gs?0xfde047:0x334155,metalness:.7,roughness:.25});
  const b1=new T.Mesh(boxG,gm);b1.scale.set(.06,.09,.58);wm.add(b1);
  const b2=new T.Mesh(boxG,new T.MeshBasicMaterial({color:0x38bdf8}));b2.scale.set(.07,.025,.32);b2.position.set(0,.04,.06);wm.add(b2);
  wm.position.set(.33,1.12,.22);wm.rotation.set(-.35,-.2,0);lobbyChar.g.add(wm);
 }
 const P=PETS[sv.pet];if(sv.pet&&P&&P.c){const pg=new T.Group();box(pg,.34,.3,.62,P.c,0,.38,0);box(pg,.28,.26,.26,P.c,0,.55,.28);box(pg,.2,.16,.14,P.w,0,.5,.42);box(pg,.08,.14,.08,P.c,-.1,.72,.24);box(pg,.08,.14,.08,P.c,.1,.72,.24);pg.position.set(.75,0,.2);pg.rotation.y=-.35;lobbyScene.add(pg);lobbyPet=pg;}
}
function buildLobby(){
 scene=new T.Scene();scene.background=new T.Color(0xf3cf9c);scene.fog=new T.Fog(0xf3cf9c,20,110);
 scene.add(new T.HemisphereLight(0xfff0d8,0x4a5a3a,1));
 const l=new T.DirectionalLight(0xffe2b0,1.1);l.position.set(3,6,5);l.target.position.set(0,1,0);l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.camera.left=-3;l.shadow.camera.right=3;l.shadow.camera.top=3;l.shadow.camera.bottom=-1;l.shadow.camera.near=1;l.shadow.camera.far=15;l.shadow.bias=-.0004;scene.add(l,l.target);
 {const sk=new T.SphereGeometry(300,24,12),cl=[],c1=new T.Color(0xf6c98e),c2=new T.Color(0x5b8fd0),q=sk.attributes.position;
  for(let i=0;i<q.count;i++){const c=c1.clone().lerp(c2,Math.max(0,Math.min(1,q.getY(i)/160)));cl.push(c.r,c.g,c.b);}
  sk.setAttribute('color',new T.Float32BufferAttribute(cl,3));
  const ffSkyCv=document.createElement('canvas');ffSkyCv.width=4;ffSkyCv.height=256;const fsg=ffSkyCv.getContext('2d');const fgrd=fsg.createLinearGradient(0,0,0,256);fgrd.addColorStop(0,'#090414');fgrd.addColorStop(.32,'#2e1065');fgrd.addColorStop(.55,'#9a3412');fgrd.addColorStop(.72,'#f59e0b');fgrd.addColorStop(1,'#1e1b4b');fsg.fillStyle=fgrd;fsg.fillRect(0,0,4,256);scene.background=new T.CanvasTexture(ffSkyCv);scene.fog=new T.FogExp2(0x2e1065,.014);const sun=new T.Mesh(new T.SphereGeometry(9,20,16),new T.MeshBasicMaterial({color:0xfde047,fog:false}));sun.position.set(18,12,-110);scene.add(sun);const gr=new T.Mesh(new T.PlaneGeometry(500,500),new T.MeshStandardMaterial({color:0x140d26,roughness:.35,metalness:.55}));gr.rotation.x=-Math.PI/2;gr.position.y=-.02;scene.add(gr);
  for(let i=0;i<10;i++){const a=(i/10)*Math.PI*1.3-Math.PI*.65,d=16+(i%2)*8,px=Math.sin(a)*d,pz=-Math.cos(a)*d-4;box(scene,1.4,7+(i%3)*3,1.4,0x1e1438,px,(7+(i%3)*3)/2,pz);box(scene,1.5,.22,1.5,i%2?0xf59e0b:0xa855f7,px,5.5+(i%3)*2,pz);}  const r2=new T.Mesh(new T.RingGeometry(4.2,4.45,64),new T.MeshBasicMaterial({color:0xf59e0b,transparent:true,opacity:.35,side:T.DoubleSide}));r2.rotation.x=-Math.PI/2;r2.position.set(0,.01,0);scene.add(r2);}
 {const L1=new T.PointLight(0xa855f7,1.4,12);L1.position.set(-4,2.8,-2.5);scene.add(L1);const L2=new T.PointLight(0xff7a18,1.5,12);L2.position.set(1.8,2.6,-2.5);scene.add(L2);
  const d=new T.BufferGeometry(),pp=[];for(let i=0;i<120;i++)pp.push((R()-.5)*5,R()*3.2,(R()-.5)*4-.5);d.setAttribute('position',new T.Float32BufferAttribute(pp,3));
  scene.dust=new T.Points(d,new T.PointsMaterial({color:0xfff2c8,size:.035,transparent:true,opacity:.7,fog:false}));scene.add(scene.dust);
  const cone=new T.Mesh(new T.CylinderGeometry(.9,1.5,3.4,32,1,true),new T.MeshBasicMaterial({color:0xfbbf24,transparent:true,opacity:.11,side:T.DoubleSide,depthWrite:false,fog:false}));cone.position.set(0,1.7,0);scene.add(cone);}
 const pad=new T.Mesh(new T.CylinderGeometry(1.5,1.7,.15,48),new T.MeshStandardMaterial({color:0x1a2433,roughness:.28,metalness:.6}));pad.position.set(0,-.08,0);pad.receiveShadow=true;scene.add(pad);
 {const g=new T.Mesh(new T.RingGeometry(1.1,1.5,48),new T.MeshBasicMaterial({color:0xf59e0b,transparent:true,opacity:.6,side:T.DoubleSide,depthWrite:false}));g.rotation.x=-Math.PI/2;g.position.set(0,.0,0);scene.add(g);scene.glow=g;}
 const ring=new T.Mesh(new T.TorusGeometry(1.5,.035,8,48),new T.MeshBasicMaterial({color:0xfbbf24}));ring.rotation.x=Math.PI/2;ring.position.set(0,.02,0);scene.add(ring);
 const halo=new T.Mesh(new T.TorusGeometry(1.65,.045,10,48,Math.PI*1.35),new T.MeshBasicMaterial({color:0xf59e0b,transparent:true,opacity:.75}));halo.position.set(0,1.45,-.85);halo.rotation.z=-Math.PI*.175;scene.add(halo);const halo2=new T.Mesh(new T.TorusGeometry(2.05,.03,10,48,Math.PI*1.1),new T.MeshBasicMaterial({color:0xa855f7,transparent:true,opacity:.65}));halo2.position.set(0,1.45,-1.05);halo2.rotation.z=-Math.PI*.05;scene.add(halo2);const r1=new T.Mesh(new T.RingGeometry(1.02,1.12,32),new T.MeshBasicMaterial({color:0xfde047,side:T.DoubleSide,transparent:true,opacity:.65}));r1.rotation.x=-Math.PI/2;r1.position.y=.02;scene.add(r1);
const r2=new T.Mesh(new T.RingGeometry(1.22,1.28,8),new T.MeshBasicMaterial({color:0xa855f7,side:T.DoubleSide,transparent:true,opacity:.55}));r2.rotation.x=-Math.PI/2;r2.position.y=.015;scene.add(r2);
lobbyScene=scene;lobbyScene.halo=halo;lobbyScene.halo2=halo2;lobbyScene.ring=r1;lobbyScene.ring2=r2;setOutfit();addEventListener('pointerdown',e=>{if(state==='menu'&&e.target===ren.domElement){lDrag=true;lDragX=e.clientX;}});addEventListener('pointermove',e=>{if(lDrag&&state==='menu'){lobbyYaw+=(e.clientX-lDragX)*.012;lDragX=e.clientX;}});addEventListener('pointerup',()=>{lDrag=false;});const sb=$('sndBtn');if(sb){sb.textContent=sv.sound?'🔊':'🔇';sb.onclick=()=>{sv.sound^=1;save();applySet();sb.textContent=sv.sound?'🔊':'🔇';toast(sv.sound?'🔊 Sound ON':'🔇 Sound OFF');};}
const mb=$('mailBtn');if(mb)mb.onclick=()=>openM('✉ Free Fire Mailbox',c=>{
 sv.mailC=sv.mailC||{};
 const MAILS=[{id:'m1',t:'🇧🇩 Bangla Fire Launch Gift',d:'500 Coins + 20 Diamonds',g:500,di:20},{id:'m2',t:'🔥 OB-Master Supply Crate',d:'300 Coins + 10 Diamonds',g:300,di:10},{id:'m3',t:'🏆 Ranked Season Bonus',d:'250 Coins + 5 Diamonds',g:250,di:5}];
 head(c,'System Mail ('+MAILS.filter(m=>!sv.mailC[m.id]).length+' unread)');
 row(c,'📩 Claim All Mail','Collect all unclaimed gifts at once','Claim All',()=>{let cg=0,cd=0;MAILS.forEach(m=>{if(!sv.mailC[m.id]){sv.mailC[m.id]=1;cg+=m.g;cd+=m.di;}});if(!cg&&!cd)return toast('No unclaimed mail!');sv.gold+=cg;sv.dia+=cd;save();toast('Claimed +'+cg+' 🪙 +'+cd+' 💎!');rerender();refreshLobby();});
 MAILS.forEach(m=>{const got=!!sv.mailC[m.id];row(c,(got?'📭 ':'📩 ')+m.t,m.d,got?'Claimed':'Claim',()=>{sv.mailC[m.id]=1;sv.gold+=m.g;sv.dia+=m.di;save();toast('Claimed +'+m.g+' 🪙 +'+m.di+' 💎!');rerender();refreshLobby();},got);});
});
const gb=$('guildBtn');if(gb)gb.onclick=()=>openM('🛡 Guild — '+(sv.guild||'No Guild'),c=>{
 sv.glory=sv.glory||0;const glv=Math.min(6,1+Math.floor(sv.glory/100));
 head(c,sv.guild?('🛡 '+sv.guild+' · Lv.'+glv+' ('+sv.glory+' Glory)'):'Join or Create a Guild');
 if(!sv.guild){['BANGLA LEGENDS','DHAKA DRAGONS','ROYAL TIGERS','BOOYAH SQUAD'].forEach(gn=>row(c,'🛡 '+gn,'Official Bangladesh Guild · Lv.4','Join',()=>{sv.guild=gn;sv.glory+=50;save();toast('Joined '+gn+'! +50 Glory');rerender();}));}
 else{
  row(c,'📅 Guild Daily Sign-In','+100 Coins & +25 Guild Glory','Sign In',()=>{if(sv.gday===DAY())return toast('Already signed in today!');sv.gday=DAY();sv.gold+=100;sv.glory+=25;save();toast('Guild Sign-In: +100 🪙 +25 Glory!');rerender();refreshLobby();},sv.gday===DAY());
  row(c,'🏆 Guild Glory Tournament','Earn +100 Coins per 50 Glory','Exchange',()=>{if(sv.glory<50)return toast('Need 50 Glory!');sv.glory-=50;sv.gold+=100;save();toast('+100 🪙 from Guild Glory!');rerender();refreshLobby();},sv.glory<50);
  row(c,'🚪 Leave Guild','Switch to another guild','Leave',()=>{sv.guild='';save();toast('Left guild');rerender();});
 }
});
const frb=$('frBtn');if(frb)frb.onclick=()=>openM('👥 Friends & Squad',c=>{
 head(c,'Online Friends (5)');
 [['Arif_FF','Heroic · Online'],['Nabil_OP','Diamond II · Online'],['Rafi_Sniper','Platinum I · In Lobby'],['Tanvir_Pro','Gold III · Online'],['Sajib_BD','Heroic · Online']].forEach(([fn,fd])=>row(c,'🟢 '+fn,fd,'Send 🎁',()=>{toast('Sent 10 🪙 gift to '+fn+'!');}));
});
const wcb=$('wchatBtn');if(wcb)wcb.onclick=()=>openM('💬 Bangladesh World Chat',c=>{
 head(c,'Global / BD Region Chat');
 const inp=document.createElement('div');inp.className='row';inp.innerHTML='<input id="wci" placeholder="Type a message..." style="flex:1;background:#0006;border:1px solid #fff3;border-radius:8px;color:#fff;padding:6px 10px"><button id="wcs">Send</button>';c.appendChild(inp);
 sv.wchat=sv.wchat||[{u:'Arif_FF',m:'Anyone for BR Ranked Bermuda?'},{u:'Nabil_OP',m:'Need 1 rusher for Clash Squad!'},{u:'Rafi_Sniper',m:'Booyah streak x5 🔥'}];
 inp.querySelector('#wcs').onclick=()=>{const v=inp.querySelector('#wci').value.trim();if(!v)return;sv.wchat.unshift({u:sv.name,m:v});sv.wchat=sv.wchat.slice(0,12);save();rerender();};
 sv.wchat.forEach(x=>row(c,'💬 '+x.u,x.m,'Reply',()=>{toast('Replied to '+x.u);}));
});
const lbb=$('lbBtn');if(lbb)lbb.onclick=()=>openM('🏆 Grandmaster Leaderboard',c=>{
 head(c,'Season Top Players');
 const top=[{n:sv.name+' (You)',rp:sv.rp||0,k:sv.kills},{n:'BD_RAJU_FF',rp:2450,k:412},{n:'ARIF_KING',rp:2180,k:365},{n:'SAKIB_OP',rp:1940,k:290},{n:'TAMIM_PRO',rp:1720,k:240}].sort((a,b)=>b.rp-a.rp);
 top.forEach((p,i)=>row(c,'#'+(i+1)+' '+p.n,rkN(p.rp)+' · '+p.rp+' RP · '+p.k+' Kills',i===0?'👑 #1':'Top',()=>{},true));
});
const bpb=$('bpBtn');if(bpb)bpb.onclick=()=>openM('🎖 Booyah Pass (100 Tiers)',c=>{
 const bpLv=Math.min(100,1+Math.floor((sv.kills+sv.wins*5)/2));
 head(c,'Current Pass Tier: '+bpLv+' / 100');
 row(c,'🎖 Claim Tier '+bpLv+' Reward','+'+(bpLv*50)+' 🪙 + 5 💎','Claim',()=>{sv.bpC=sv.bpC||0;if(sv.bpC>=bpLv)return toast('Play more to reach next tier!');sv.bpC=bpLv;sv.gold+=bpLv*50;sv.dia+=5;save();toast('🎖 Claimed Tier '+bpLv+'!');rerender();refreshLobby();},(sv.bpC||0)>=bpLv);
 for(let t=Math.max(1,bpLv-2);t<=Math.min(100,bpLv+5);t++)row(c,'Tier '+t+(t<=bpLv?' ✅':' 🔒'),'Reward: '+(t*50)+' 🪙 + 5 💎',t<=bpLv?'Unlocked':'Locked',()=>{},true);
});
const ub=$('uiBtn');if(ub)ub.onclick=()=>openM('🎨 100,000,000+ UI Studio',c=>{
 head(c,'100M+ UI Theme & HUD Customizer');
 row(c,'🎲 Randomize 100,000,000+ UI','Randomizes Theme, Accent, Shape, Crosshair, Scale & Opacity','Randomize',()=>{sv.uiTh=Math.floor(R()*24);sv.uiAcc='#'+Math.floor(R()*0xffffff).toString(16).padStart(6,'0');sv.uiRad=Math.floor(R()*4);sv.uiOp=+(0.72+R()*0.28).toFixed(2);sv.xs=Math.floor(R()*XSN.length);sv.xc=Math.floor(R()*XC.length);sv.hud=+(0.85+R()*0.3).toFixed(2);save();applySet();toast('🎨 Applied 1-of-100,000,000+ UI Theme!');rerender();});
 cyc(c,'UI Theme Accent','24 curated Free Fire color themes','uiTh',['Bangla Gold','Cyber Cyan','Crimson','Royal Violet','Emerald','Inferno','Sakura','Sky','Solar','Lime','Rose','Indigo','Teal','Arctic','Magenta','Aqua','Amber','Mint','Coral','Periwinkle','Jade','Lemon','Orchid','Tangerine']);
 cyc(c,'Button Corner Style','Sharp FF, Tactical, Rounded, or Pill','uiRad',['Sharp FF','Tactical','Rounded','Pill']);
 sld(c,'HUD Opacity','Transparency of HUD & Lobby panels','uiOp',.5,1,.05,x=>Math.round(x*100)+'%');
 sld(c,'HUD Scale','Size of in-game buttons & bars','hud',.75,1.25,.05,x=>Math.round(x*100)+'%');
 row(c,'♻ Reset Default UI','Restore classic Bangla Fire Gold UI','Reset',()=>{sv.uiTh=0;sv.uiAcc='';sv.uiRad=1;sv.uiOp=1;sv.hud=1;sv.xs=0;sv.xc=0;save();applySet();toast('UI Reset to Default!');rerender();});
});
const eb=$('evoBtn');if(eb)eb.onclick=()=>openM('Evo Access · Academy Ring',c=>{head(c,'🔥 EVO ACCESS — LV.7 TRIAL & UPGRADE');row(c,'⚡ Evo Gun Spin (5 💎)','Spin for +10 Evo XP on AWM, GROZA, AK47, MP40','Spin',()=>{if(pay(0,5)){sv.gxp=sv.gxp||{};const gi=[9,12,10,7][Math.floor(R()*4)];sv.gxp[gi]=(sv.gxp[gi]||0)+10;save();toast('⚡ '+GUNS[gi].n+' +10 Evo XP!');rerender();refreshLobby();}},sv.dia<5);row(c,'🎯 Academy Ring Bundle (100 🪙)','Unlock random Outfit + Camo Skin','Spin',()=>{if(pay(100,0)){const ci=Math.floor(R()*OUTFITS.length),si=Math.floor(R()*STN.length);(sv.oc=sv.oc||[1])[ci]=1;(sv.so=sv.so||[1])[si]=1;sv.color=ci;sv.st=si;save();setOutfit();toast('🎯 Unlocked '+OUT_N[ci]+' + '+STN[si]+'!');rerender();refreshLobby();}},sv.gold<100);});
}
function toast(t){const e=$('toast');e.textContent=t;e.style.display='block';clearTimeout(e.t);e.t=setTimeout(()=>e.style.display='none',1600);}
const RT=['Bronze','Silver','Gold','Platinum','Diamond','Heroic','Grandmaster'],SDAYS=30;
function rkI(rp){return Math.min(6,Math.floor(rp/300));}
function rkN(rp){const t=rkI(rp);return RT[t]+(t<6?' '+['III','II','I'][Math.min(2,Math.floor((rp%300)/100))]:'');}
function seasonId(){return Math.floor(DAY()/SDAYS);}
function seasonCheck(){const cur=seasonId();if(sv.ss===cur)return;
 if(typeof sv.ss==='number'&&sv.ss<cur){const t=rkI(sv.sh||0),g=150*(t+1),d=t*5;sv.gold+=g;sv.dia+=d;sv.rp=Math.floor((sv.rp||0)/2);toast('Season ended! Best rank '+rkN(sv.sh||0)+' - reward 🪙 '+g+(d?' + 💎 '+d:''));}
 sv.ss=cur;sv.sh=sv.rp||0;save();}
function refreshLobby(){seasonCheck();
 const lv=1+Math.floor(sv.xp/100);
 $('pname').value=sv.name;$('av').textContent=sv.name[0].toUpperCase();
 $('lvl').textContent='Lv '+lv;const frp=$('ffRankPill');if(frp)frp.textContent='🏆 '+rkN(sv.rp||0).toUpperCase();$('nbE').classList.toggle('dot',sv.dl!==DAY());$('nbT').classList.toggle('dot',TRO.some((t,i)=>!(sv.ta||{})[i]&&t[2]()>=t[3]));$('rank').textContent='RANK · '+rkN(sv.rp||0).toUpperCase()+' · '+(sv.rp||0)+' RP';
$('xpf').style.width=(sv.xp%100)+'%';
 $('gold').textContent='🪙 '+sv.gold;$('dia').textContent='💎 '+sv.dia;
 $('lst').textContent='Matches '+sv.matches+'  ·  Wins '+sv.wins+'  ·  Kills '+sv.kills+'  ·  Best rank '+(sv.best?'#'+sv.best:'-');
 [...$('sws').children].forEach((b,i)=>{b.classList.toggle('on',i===sv.color);b.style.opacity=sv.oc[i]?1:.4;b.textContent=sv.oc[i]?'':'🔒';});
 $('fcb').textContent='🙂 Face '+((sv.face||0)+1);
 [...$('hds').children].forEach((b,i)=>b.classList.toggle('on',i===(sv.head||0)));
 $('av').style.setProperty('--xp',(sv.xp%100)*3.6+'deg');
 [...document.querySelectorAll('.mo')].forEach((b,i)=>b.classList.toggle('on',i===sv.mode));
 [...$('maps').children].forEach((b,i)=>b.classList.toggle('on',i===sv.map));
 $('mapn').textContent='🗺 '+MAPS[mapI()].n+' · '+['Solo · 21 players','Duo · 10 teams of 2','Squad · 5 teams of 4','Clash Squad · 4v4 · first to 4 rounds','Lone Wolf · 1v1 duel · first to 3 rounds','Zombie Hunt · survive aggressive rushers','Training Ground · AWM + MP40 + Infinite Ammo','Big Head Chaos · 2x Speed & High HP'][sv.mode];
 $('hn').textContent='';
}
function showLobby(msg){
 const old=scene;scene=lobbyScene;chars=[];
 if(old&&old!==lobbyScene){old.traverse(o=>{if(o.geometry&&o.geometry!==boxG)o.geometry.dispose();const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];for(const m of ms)for(const k of['map','alphaMap','bumpMap','emissiveMap','roughnessMap'])if(m[k])m[k].dispose();});if(old.background&&old.background.dispose)old.background.dispose();}
 state='menu';$('hud').style.display='none';$('menu').style.display='block';$('res').textContent=msg||TIPS[Math.floor(Math.random()*TIPS.length)];refreshLobby();
}
OUTFITS.forEach((c,i)=>{const b=document.createElement('button');b.className='sw';b.style.background='#'+c.toString(16).padStart(6,'0');
 b.onclick=()=>{if(!sv.oc[i])return toast('Locked - buy it in the Shop');sv.color=i;save();setOutfit();refreshLobby();};$('sws').appendChild(b);});
$('fcb').onclick=()=>{sv.face=((sv.face||0)+1)%24;save();setOutfit();refreshLobby();};
['🪖','🧢','🧶','🏴','🥽','💇'].forEach((e,i)=>{const b=document.createElement('button');b.className='hd';b.textContent=e;b.onclick=()=>{sv.head=i;save();setOutfit();refreshLobby();};$('hds').appendChild(b);});
const modal=$('modal');
function openModal(t,fn){$('mt').textContent=t;modal._r=fn;modal.style.display='flex';rerender();}
function rerender(){if(!modal._r)return;$('mb').innerHTML='';modal._r($('mb'));refreshLobby();}
function closeModal(){modal.style.display='none';modal._r=null;resetArm=0;}
const openM=openModal,closeM=closeModal;
$('ra').onclick=()=>{$('rb').click();setTimeout(()=>{if(state==='menu')$('play').click();},350);};
$('pb').addEventListener('pointerdown',e=>{e.stopPropagation();setPause(true);});
