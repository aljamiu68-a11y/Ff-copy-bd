/* BANGLA FIRE · js/game/07-combat.js
 * Ray casting, shooting, damage (hurt) and match end (end).
 * Classic script (shared global scope, loaded in order from index.html).
 * Declares: rayBox(), cast(), tracer(), hurt(), end(), shoot(), breakWall(), boomBarrel(), buildWall(), wallAt()
 */
/* distance along ray to first solid / character */
function rayBox(o,d,s){let a=0,b=1e9;
 for(const[p,v,lo,hi]of[[o.x,d.x,s.x0,s.x1],[o.y,d.y,0,s.h],[o.z,d.z,s.z0,s.z1]]){
  if(Math.abs(v)<1e-6){if(p<lo||p>hi)return 1e9;continue;}
  let t1=(lo-p)/v,t2=(hi-p)/v;if(t1>t2)[t1,t2]=[t2,t1];a=Math.max(a,t1);b=Math.min(b,t2);if(a>b)return 1e9;}
 return a;}
function cast(o,d,range,self){
 let best=range,hit=null,wall=null,hy=0;
 for(const s of solids){const t=rayBox(o,d,s);if(t<best){best=t;wall=s;}}
 for(const dm of domes){if(self&&self.team===dm.team)continue;const t=rayBox(o,d,{x0:dm.x-dm.r,x1:dm.x+dm.r,z0:dm.z-dm.r,z1:dm.z+dm.r,h:dm.r});if(t<best){best=t;wall=null;}}
 if(d.y<0){const t=-o.y/d.y;if(t<best){best=t;wall=null;}}
 for(const c of chars){if(c===self||c.dead)continue;
  const t=rayBox(o,d,{x0:c.x-.55,x1:c.x+.55,z0:c.z-.55,z1:c.z+.55,h:c.y+2.4});
  if(t<best&&o.y+d.y*t>=c.y){best=t;hit=c;wall=null;hy=o.y+d.y*t;}}
 return{t:best,hit,wall,hy};
}
function tracer(a,b,color){
 const l=new T.Line(new T.BufferGeometry().setFromPoints([a,b]),new T.LineBasicMaterial({color}));
 scene.add(l);fx.push({o:l,t:.06});
}
function hurt(c,dmg,by){
 if(c.dead||state!=='play'||window.spawnT>0)return;
 if(by&&by!==c&&by.team===c.team)return;
 if(by===me){if(sv.att&&sv.att.muz)dmg*=1+sv.att.muz*.08;if(me._pSet&&me._pSet.has(3))dmg*=1.15;}
 if(c===me&&me._pSet&&me._pSet.has(2))dmg*=.85;
 if(c!==me&&!c.isTarget&&c.hp>0&&c.hp<65&&!(c.wallCd>0)&&by){
  c.wallCd=14;const ang=Math.atan2(by.x-c.x,by.z-c.z),wx=c.x+Math.sin(ang)*2.2,wz=c.z+Math.cos(ang)*2.2,ax=Math.abs(Math.cos(ang))>Math.abs(Math.sin(ang));
  const ws=solid(wx,wz,ax?3.6:.6,ax?.6:3.6,2.6);ws.wall=true;ws.hp=180;ws.life=16;ws.m=box(scene,ax?3.6:.6,2.6,ax?.6:3.6,0x38bdf8,wx,1.3,wz);walls.push(ws);
 }
 if(c===me){dmg*=me.dr||1;me.lht=time;if(by&&by!==c){const dx=by.x-me.x,dz=by.z-me.z,dl=Math.hypot(dx,dz)||1,dot=(dx*Math.sin(yaw)+dz*Math.cos(yaw))/dl;if(dot<-.35){dmg*=.7;snd(1100,.06,.12,'triangle');}}}
 if(c.armor>0){const a=Math.min(c.armor,dmg*.5);c.armor-=a;dmg-=a;if(c.armor<=0){snd(320,.14,.18,'sawtooth');if(by===me)say('🛡 ARMOR SHATTERED!');}}
 c.hp-=dmg;
 if(by===me&&c!==me){snd(1500,.06,.08,'square');const x=$('cross');x.classList.add('hit');clearTimeout(x.t);x.t=setTimeout(()=>x.classList.remove('hit'),120);}
 if(c===me){if(by&&by!==me){lastHit={x:by.x,z:by.z,t:1};me.kby=by.name.replace(/ \((bot|ally)\)/,'');me.kbo=by;me.kgun=by.gun;}$('hurt').style.opacity=.8;me.healing=0;if(sv.vib&&navigator.vibrate)try{navigator.vibrate(25);}catch(e){}}
 else if(by){c.target=by;c.think=0;}
 if(c.hp<=0&&!c.down&&(chars.some(k=>k!==c&&!k.dead&&!k.down&&k.team===c.team)||(c===me&&me.srev>0))){
  c.down=true;c.hp=60;c.rv=0;c.target=null;c.healing=0;c.crouch=false;c.emo=null;
  if(c.car){c.car=null;}
  feed((by?by.name:'Zone')+' ▸ '+c.name,by===me?'km':c===me?'kd':'','ico d');if(by===me&&c!==me){say('💀 KNOCKED DOWN: '+c.name);snd(660,.09,.18,'triangle');}
  if(c===me){firing=false;if(!chars.some(k=>k!==me&&!k.dead&&!k.down&&k.team===me.team)){me.selfRv=true;me.srev--;say('💉 SELF-REVIVING...');}else say('YOU ARE DOWN - a teammate can revive you');snd(180,.4,.3,'sawtooth');}
  else if(c.team===me.team)say(c.name.replace(/ \((bot|ally)\)/,'')+' is down! Go revive');
  return;}
 if(c.hp>0)return;
 c.dead=true;c.hp=0;
 feed((by?by.name:'Zone')+' ▸ '+c.name,by===me&&c!==me?'km':c===me?'kd':'',c.hsK&&by&&by!==c?'ico h':'');
 if(!firstBlood&&by&&by!==c){firstBlood=true;if(by!==me)say('🩸 FIRST BLOOD: '+by.name.replace(/ \((bot|ally)\)/,'')+'!');}
 if(by===me&&c!==me){const fb=firstBlood&&me.kills===0?'🩸 FIRST BLOOD! ':'';firstBlood=true;me.kills++;me.tok=(me.tok||0)+100;if(me.bounty===c){me.bounty=null;me.tok+=250;me.armor=Math.min(me.armorMax||100,(me.armor||0)+50);say('🎯 BOUNTY CLAIMED! +250 Tokens & +50 Armor!');}if(me.hp<me.maxhp){me.hp=Math.min(me.maxhp,me.hp+15);}if(c.isTarget){setTimeout(()=>{if(state==='play'){c.dead=false;c.hp=c.maxhp;if(c.g)c.g.visible=true;}},1600);}if(me._pSet&&me._pSet.has(1)){me.hp=Math.min(me.maxhp,me.hp+15);}const ec=$('elimCard');if(ec){ec.textContent='💀 ELIMINATED '+c.name.replace(/ \((bot|ally)\)/,'');ec.classList.remove('show');void ec.offsetWidth;ec.classList.add('show');}const nw=performance.now();me.ks=(nw-(me.kt||0)<12000)?(me.ks||0)+1:1;me.kt=nw;me.ksM=Math.max(me.ksM||0,me.ks);const KN=['','','DOUBLE KILL!','TRIPLE KILL!','QUAD KILL!','RAMPAGE!','GODLIKE!','UNSTOPPABLE!','LEGENDARY!','MYTHIC!','IMMORTAL!','TITAN!','OVERLORD!','APEX!','BEYOND!','ETERNAL!'];if(me.ks>=2){const kb=$('ksBanner');if(kb){kb.textContent='🔥 '+(KN[Math.min(me.ks,KN.length-1)]||(me.ks+'x KILL!'));kb.classList.remove('show');void kb.offsetWidth;kb.classList.add('show');}}const wipe=sv.mode>0&&!chars.some(m=>m!==c&&!m.dead&&m.team===c.team);if(wipe)me.tok+=150;if(sv.pet===7){me.hp=Math.min(me.maxhp,me.hp+12);}if(sv.hero===24){me.ep=Math.min(me.maxep,me.ep+50);}if(sv.hero===28){me.hp=Math.min(me.maxhp,me.hp+25);}sv.gxp=sv.gxp||{};sv.gxp[me.gun]=(sv.gxp[me.gun]||0)+1;snd(880,.08,.18,'triangle');setTimeout(()=>snd(1320,.14,.2,'triangle'),70);if(me.ks>=5&&me.ks%5===0){let tgt=null,bd=1e9;for(const k of chars)if(!k.dead&&k.team!==me.team){const dd=Math.hypot(k.x-me.x,k.z-me.z);if(dd<bd){bd=dd;tgt=k;}}if(tgt){const lz=new T.Mesh(new T.CylinderGeometry(.6,.6,45,10),new T.MeshBasicMaterial({color:0xfef08a,transparent:true,opacity:.85}));lz.position.set(tgt.x,22.5,tgt.z);scene.add(lz);setTimeout(()=>scene.remove(lz),450);shockwave(tgt.x,0,tgt.z,0xfde047,12);hurt(tgt,85,me);say('☄ ORBITAL STRIKE!');}}if(me.ks>=2)snd(520+Math.min(me.ks,8)*110,.18,.22,'triangle');const ktxt=(wipe?'💀 SQUAD WIPE!':fb||(c.hsK?'HEADSHOT! ':'')+(KN[Math.min(me.ks,15)]||'ELIMINATED!'));const kb=$('kban');kb.textContent=ktxt.trim();kb.classList.add('on');clearTimeout(kb._t);kb._t=setTimeout(()=>kb.classList.remove('on'),2200);
 say(fb+(c.hsK?'HEADSHOT! ':'')+(KN[Math.min(me.ks,5)]?KN[Math.min(me.ks,5)]+' ':'')+'ELIMINATED: '+c.name);}
 corpses.push({c,t:0});
 for(const k of chars)if(k.down&&!k.dead&&k.team===c.team&&!chars.some(m=>m!==k&&!m.dead&&!m.down&&m.team===k.team))hurt(k,9999,by);
 if(c!==me&&sv.mode===6){setTimeout(()=>{if(state==='play'&&sv.mode===6){c.dead=false;c.down=false;c.hp=c.maxhp||100;c.x=rnd(-45,45);c.z=rnd(-45,45);c.y=0;c.g.visible=true;if(c.hpBar)c.hpBar.scale.x=1;}},2200);}if(c!==me&&!cs){drop('tok',c.x+.8,c.z);drop(R()<.45?'gun':R()<.7?'arm':'hlm',c.x-.8,c.z);drop(R()<.5?'med':'att',c.x,c.z+.8);}
 const al=chars.filter(k=>!k.dead),tm=new Set(al.map(k=>k.team)).size;
 if(!me.dead&&!cs){const n=al.length;me.cl=me.cl||{};const CL={10:'TOP 10 REMAINING',5:'FINAL 5 - STAY SHARP!',3:'ONLY 3 LEFT!',2:'FINAL DUEL!'};if(CL[n]&&!me.cl[n]){me.cl[n]=1;setTimeout(()=>{if(state==='play'){say(CL[n]);snd(520,.15,.4,'square');setTimeout(()=>snd(780,.2,.4,'square'),160);}},1800);}}
 if(state!=='play')return;
 if(sv.mode===5&&c!==me){zKill(c);return;}
 if(cs){clashEnd(false);return;}
 if(c===me)end(false,tm+(al.some(k=>k.team===0)?0:1));else if(!me.dead&&al.every(k=>k.team===0))end(true,1);
}
function end(win,rank){
 state='over';firing=false;specK=(!win&&me.kbo&&!me.kbo.dead)?me.kbo:null;specT=specK?3:0;if(specK)say('Killed by '+(me.kby||'an enemy'));
 const D=DIF[sv.diff],bon=(me.hsn||0)*5+((me.ksM||0)>=2?Math.min(me.ksM,5)*10:0)+Math.floor(time/60)*5,g=Math.round((me.kills*10+(win?100:rank<=5?30:10))*D.rw)+bon+(sv.mode===5?ZS.w*40+ZS.k*5:0),xp=me.kills*15+(win?80:rank<=5?40:20),lv0=1+Math.floor(sv.xp/100);
 const rg=cs?(win?25:-10)+me.kills:(rank<=1?30:rank<=5?12:rank<=10?3:-8)+me.kills*2,rp0=sv.rp||0;sv.rp=Math.max(0,rp0+rg);sv.sh=Math.max(sv.sh||0,sv.rp);const rpd=sv.rp-rp0;
 sv.hst=(sv.hst||0)+(me.hsn||0);sv.dmg=(sv.dmg||0)+Math.round(me.dmg||0);if(cs&&win)sv.cw=(sv.cw||0)+1;if(win){snd(523,.12,.2,'triangle');setTimeout(()=>snd(659,.12,.2,'triangle'),110);setTimeout(()=>snd(784,.25,.24,'triangle'),220);for(let vi=0;vi<6;vi++)setTimeout(()=>{if(me)puff(me.x+rnd(-2,2),1.5,me.z+rnd(-2,2),0xfde047,12);},vi*180);}
 const pp=me.kills*10+(win?60:25);sv.pp=(sv.pp||0)+pp;sv.gold+=g;sv.xp+=xp;sv.matches++;sv.kills+=me.kills;if(win)sv.wins++;sv.best=sv.best?Math.min(sv.best,rank):rank;
 sv.mp.kills+=me.kills;sv.mp.matches++;if(win)sv.mp.wins++;const nrec=me.kills>0&&me.kills>(sv.bk||0);if(nrec)sv.bk=me.kills;sv.mp.road+=me.road;sv.mh=[{r:rank,k:me.kills,w:win?1:0,m:MAPS[mapI()].n,t:Date.now()}].concat(sv.mh||[]).slice(0,6);save();
 const lv1=1+Math.floor(sv.xp/100),lvb=lv1>lv0?(lv1-lv0)*50:0;if(lvb){sv.gold+=lvb;save();}const tm=Math.floor(time/60)+':'+String(Math.floor(time%60)).padStart(2,'0');
 setTimeout(()=>{
  if(win){snd(523,.14,.22,'triangle');setTimeout(()=>snd(659,.14,.22,'triangle'),140);setTimeout(()=>snd(784,.28,.26,'triangle'),280);}
  $('rt').textContent=sv.mode===5?'OVERRUN - WAVE '+ZS.w:win?'👑 MVP BOOYAH!':'ELIMINATED';if(win){for(let fi=0;fi<10;fi++)setTimeout(()=>{if(me)puff(me.x+rnd(-12,12),8+rnd(0,8),me.z+rnd(-12,12),[0xfde047,0x38bdf8,0xef4444,0x22c55e][fi%4],18);},fi*160);}$('rt').style.color=win?'#ffd54a':'#f87171';$('rr').textContent=sv.mode===5?'W'+ZS.w:'#'+rank;
  $('rg').innerHTML=[['Kills',me.kills],['Headshots',me.hsn],['Damage',Math.round(me.dmg)],['Survived',tm],['Accuracy',(me.shots?Math.min(100,Math.round(me.hits/me.shots*100)):0)+'%'],['Longest hit',Math.round(me.far)+'m'],sv.mode===5?['Wave',ZS.w]:['Rank','#'+rank]].concat(win||me.kills>=3?[['⭐','MVP']]:[]).map(([a,b])=>'<div class="rs"><b>'+b+'</b><span>'+a+'</span></div>').join('');
  $('rrw').textContent=(!win&&me.kby?'Eliminated by '+me.kby+' ('+GUNS[me.kgun||0].n+')   ·   ':'')+'+'+g+' 🪙'+(bon?' (bonus '+bon+')':'')+(nrec?'   ★ NEW KILL RECORD':'')+'   Pass +'+pp+'   RP '+(rpd>=0?'+':'')+rpd+'   +'+xp+' XP'+(lv1>lv0?'   ⬆ LEVEL UP! Lv '+lv1+'  (+'+lvb+' 🪙)':'');
  $('hud').style.display='none';$('result').style.display='flex';specT=0;},specK?3300:900);
}
function shoot(c,dir){if(c===me)me.shots++;else if(me&&!me.dead&&c.team!==me.team){const gd=Math.hypot(c.x-me.x,c.z-me.z);if(gd>6&&gd<80)gsh={x:c.x,z:c.z,t:1,d:gd};}
 const G=GUNS[c.gun];
 const far=Math.hypot(c.x-me.x,c.z-me.z);gunSnd(c.gun,(c===me?.12:.07/(1+far/12))*(c===me&&me.sil?.45:1));
 const o=new T.Vector3(c.x,c.y+1.55,c.z);
 if(c===me)puff(c.x+Math.cos(c.face)*.3,c.y+1.4,c.z-Math.sin(c.face)*.3,0xfde047,3);
 const sp=G.spread*(c===me&&scoped?.35:1)*(c===me&&me.crouch?.7:1)*(c===me&&me.sil?.7:1)*(c===me&&me.grp?.75:1);
 const totPel=G.pel*(c===me&&me.akimbo?2:1);for(let i=0;i<totPel;i++){
  const d=dir.clone();d.x+=rnd(-1,1)*sp;d.y+=rnd(-1,1)*sp;d.z+=rnd(-1,1)*sp;d.normalize();
  const r=cast(o,d,G.range,c);
  const evoT=c===me&&sv.gxp?Math.min(10,1+Math.floor((sv.gxp[c.gun]||0)/5)):1;const tCol=c===me?(evoT>=6?0xf43f5e:evoT>=4?0x22d3ee:evoT>=2?0xfacc15:0xffee66):0xff5533;tracer(o.clone().addScaledVector(d,1.1),o.clone().addScaledVector(d,Math.max(1.1,r.t)),tCol);
  if(far<90){const q2=o.clone().addScaledVector(d,r.t);
   if(!r.hit&&jeeps){for(const j of jeeps){if(j.hp>0&&Math.hypot(q2.x-j.x,q2.z-j.z)<2.5&&q2.y<2.3){j.hp-=G.dmg;puff(q2.x,q2.y,q2.z,0xf97316,5);if(j.hp<=0){j.hp=0;j.spd=0;j.baseSpd=0;if(me.car===j)toggleCar();shockwave(j.x,.2,j.z,0xf97316,9);puff(j.x,1.2,j.z,0xef4444,22);snd(110,.45,.3,'sawtooth');if(j.g)j.g.traverse(m=>{if(m.material&&m.material.color)m.material.color.setHex(0x1f2937);});for(const k of chars)if(!k.dead&&Math.hypot(k.x-j.x,k.z-j.z)<7)hurt(k,75,c);if(c===me)feed('💥 Vehicle Destroyed!');}break;}}}if(r.hit)puff(q2.x,q2.y,q2.z,0xb3261e,4);else if(r.t<G.range-1)puff(q2.x,Math.max(.05,q2.y),q2.z,r.wall?0xcfcfcf:0x8a7a5a,5);}
  if(r.hit){const hs=r.hy-r.hit.y>1.72;let hmul=hs?(c===me?2:1.5):1;if(hs&&r.hit.hlm>0){const rd=[0,.25,.4,.55][r.hit.hlmLv||1]||.25;const ha=Math.min(r.hit.hlm,G.dmg*.35);r.hit.hlm-=ha;hmul=Math.max(1,hmul*(1-rd));}const evoLv=c===me&&sv.gxp?Math.min(7,1+Math.floor((sv.gxp[c.gun]||0)/5)):1;const v=G.dmg*(c===me?(sv.cl_ohko?999:1)*(1+(me.gunLv||0)*.15+(evoLv-1)*.04)*(me.muz?1.15:1)*(me.fury>0?1.35:1):DIF[sv.diff].dmg)*hmul;
   r.hit.hsK=hs;hurt(r.hit,v,c);
   if(c===me){me.hits++;if(!r.hit.hpBar){const hb=new T.Mesh(new T.PlaneGeometry(1,.13),new T.MeshBasicMaterial({color:0xef4444,side:T.DoubleSide}));hb.position.y=2.35;r.hit.g.add(hb);r.hit.hpBar=hb;}r.hit.hpBar.scale.x=Math.max(.02,r.hit.hp/(r.hit.maxhp||100));snd(hs?1980:1400,hs?.07:.04,hs?.28:.22,hs?'sine':'square');me.far=Math.max(me.far,Math.hypot(r.hit.x-me.x,r.hit.z-me.z));const hm=$('hm');hm.className='on'+(hs?' h':'');void hm.offsetWidth;setTimeout(()=>hm.className='',90);me.dmg+=v;if(hs)me.hsn++;const q=o.clone().addScaledVector(d,r.t);if(sv.dnum)popDmg(q.x,q.y,q.z,(hs?'HEADSHOT ':'')+Math.round(v),hs);if(hs)snd(900,.12,.1,'square');}}
  else if(r.wall&&r.wall.wall){r.wall.hp-=G.dmg;if(r.wall.hp<=0)breakWall(r.wall);}else if(r.wall&&r.wall.barrel){const b=r.wall.barrel;b.hp-=G.dmg;if(b.hp<=0)boomBarrel(b,c);}
 }
 const fl=new T.Mesh(new T.SphereGeometry(.18,6,4),new T.MeshBasicMaterial({color:0xffd36b}));fl.position.set(o.x+dir.x*1.5,o.y+dir.y*1.5,o.z+dir.z*1.5);scene.add(fl);fx.push({o:fl,t:.05});flashL.position.copy(fl.position);flashL.intensity=far<60?2.4:0;
 c.kick=1;c.ammo--;c.cd=G.rate;
}
function breakWall(s){scene.remove(s.m);solids=solids.filter(k=>k!==s);walls=walls.filter(k=>k!==s);}
function boomBarrel(b,by){if(b.dead)return;b.dead=true;scene.remove(b.m);solids=solids.filter(k=>k!==b.s);barrels=barrels.filter(k=>k!==b);const f=new T.Mesh(new T.SphereGeometry(1,14,10),new T.MeshBasicMaterial({color:0xff7a18,transparent:true,opacity:.9,depthWrite:false}));f.position.set(b.x,.8,b.z);scene.add(f);expl.push({m:f,t:0});puff(b.x,.8,b.z,0xffb347,16);puff(b.x,.8,b.z,0x444444,14);snd(65,.65,.4,'sawtooth');for(const k of chars){if(k.dead)continue;const d=Math.hypot(k.x-b.x,k.y,k.z-b.z);if(d<8.5)hurt(k,95*(1-d/8.5),by||me);}if(Math.hypot(me.x-b.x,me.z-b.z)<14)me.shake=.5;}
function buildWall(){
 if(state!=='play'||me.y>0||me.car)return;
 if(me.walls<=0)return say('No walls left!');
 const fx_=Math.sin(yaw),fz=Math.cos(yaw),alongX=Math.abs(fz)>Math.abs(fx_);
 const x=me.x+fx_*2.4,z=me.z+fz*2.4,w=alongX?4:.6,d=alongX?.6:4;
 const s=solid(x,z,w,d,2.8);s.wall=true;s.hp=220;s.life=me.wlife;
 const GLOO_COLS=[0x9fe8ff,0xef4444,0xfde047,0x22c55e,0xa855f7];s.m=box(scene,w,2.8,d,GLOO_COLS[sv.glooSkin||0],x,1.4,z);walls.push(s);me.walls--;
}
function wallAt(x,z,ax){const w=ax?4:.6,d=ax?.6:4,s=solid(x,z,w,d,2.8);s.wall=true;s.hp=220;s.life=me.wlife;s.m=box(scene,w,2.8,d,0x38bdf8,x,1.4,z);const tr=new T.Mesh(boxG,mat(0xe0f2fe));tr.scale.set(1.02,.06,1.02);tr.position.y=.52;s.m.add(tr);walls.push(s);}
