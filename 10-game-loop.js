/* BANGLA FIRE · js/game/10-game-loop.js
 * update(), HUD refresh, camera and the main loop.
 * Classic script (shared global scope, loaded in order from index.html).
 * Declares: update(), mc, wp, hud(), camera(), last, lastR, loop()
 */
function update(dt){
 stepGren(dt);
 if(rainM){const b=rainM.userData.b,a=rainM.geometry.attributes.position.array;for(let i=0;i<b.length;i++){const q=b[i];q[1]-=38*dt;if(q[1]<0)q[1]+=30;a[i*6]=q[0];a[i*6+1]=q[1];a[i*6+2]=q[2];a[i*6+3]=q[0]-.08;a[i*6+4]=q[1]+.9;a[i*6+5]=q[2];}rainM.geometry.attributes.position.needsUpdate=true;rainM.position.set(me.x,0,me.z);}
 if(wxMode===1&&wxHemi){wxT-=dt;if(wxT<0){wxT=rnd(10,25);wxFlash=.12;setTimeout(()=>snd(55,.9,.3,'sawtooth'),500+R()*800);}wxFlash=Math.max(0,wxFlash-dt);wxHemi.intensity=wxBase*(wxFlash>0?3:1);}
 if(wtx)for(const t of wtx){t.offset.x+=dt*.02;t.offset.y+=dt*.012;}
 if(window.spawnT>0){window.spawnT=Math.max(0,window.spawnT-dt);const ss=$('skipSpawn');if(ss){ss.style.display='block';ss.textContent='🏝️ স্পন আইল্যান্ড · '+Math.ceil(window.spawnT)+'সে · প্লেনে ওঠো ⏭';}if(window.spawnT===0&&pl){if(ss)ss.style.display='none';me.onPlane=true;me.x=pl.sx;me.z=pl.sz;me.y=70;say('✈ Boarding Plane! Tap JUMP to Eject');}}else{const ss=$('skipSpawn');if(ss)ss.style.display='none';}
 time+=dt;stepZone(dt);stepAir(dt);stepPet(dt);
 if(revPts&&revPts.length&&!me.dead&&me.y<.5){
  for(const rp of revPts){
   if(rp.cd>0){rp.cd-=dt;rp.m.material.opacity=.2;continue;}
   rp.m.material.opacity=.65+Math.sin(performance.now()/220)*.25;
   if(Math.hypot(me.x-rp.x,me.z-rp.z)<2.8){
    rp.prog+=dt;
    if(rp.prog>=3){rp.prog=0;rp.cd=45;me.armor=Math.min(me.armorMax||100,(me.armor||0)+50);me.med=Math.min(5,me.med+2);
     const deadAlly=chars.find(k=>k.dead&&k.team===me.team&&k!==me);
     if(deadAlly){deadAlly.dead=false;deadAlly.hp=deadAlly.maxhp;deadAlly.x=me.x+2;deadAlly.z=me.z+2;if(deadAlly.g)deadAlly.g.visible=true;say('💚 TEAMMATE REVIVED at Revival Point!');}
     else{say('💚 REVIVAL POINT SECURED! +50 Armor & +2 Medkits');}
     shockwave(rp.x,.1,rp.z,0x22c55e,5);snd(740,.18,.2,'triangle');
    }
   }else{rp.prog=Math.max(0,rp.prog-dt*.5);}
  }
 }
 if(!cs){uav.t-=dt;if(uav.t<=0){uav.t=50;uav.active=10;say('📡 UAV Radar active! Enemies shown on map');}if(uav.active>0)uav.active=Math.max(0,uav.active-dt);
  dz.t-=dt;if(dz.t<=0&&dz.active<=0){const a=R()*6.28,d=R()*Math.max(20,zone.r*.55);dz.x=zone.x+Math.cos(a)*d;dz.z=zone.z+Math.sin(a)*d;dz.r=28;dz.active=11;dz.bt=3;dz.t=65;say('⚠ DANGER ZONE! Take cover!');}
  if(dz.active>0){dz.active-=dt;dz.bt-=dt;if(dz.bt<=0&&dz.active>0){dz.bt=1.2;const a=R()*6.28,d=R()*dz.r,bx=dz.x+Math.cos(a)*d,bz=dz.z+Math.sin(a)*d;const f=new T.Mesh(new T.SphereGeometry(1,12,8),new T.MeshBasicMaterial({color:0xff6a1a,transparent:true,opacity:.85,depthWrite:false}));f.position.set(bx,.8,bz);scene.add(f);expl.push({m:f,t:0});puff(bx,.8,bz,0xffb347,12);snd(65,.5,.3,'sawtooth');for(const k of chars){if(k.dead)continue;const dd=Math.hypot(k.x-bx,k.y,k.z-bz);if(dd<7)hurt(k,70*(1-dd/7),null);}}}}
 if(me&&!me.dead&&!me.down&&!me.car&&!me.onPlane&&me.y<.5){for(const pd of pads)if(Math.hypot(pd.x-me.x,pd.z-me.z)<1.8){me.y=28;me.vy=6;me.crouch=false;say('🚀 LAUNCHED! Glide with parachute');snd(480,.25,.2,'triangle');break;}}
 if(me&&!me.dead&&!me.down&&me.ep>0&&me.hp<me.maxhp){const cv=Math.min(me.ep,me.maxhp-me.hp,2.5*dt);me.ep-=cv;me.hp+=cv;}if(scene&&scene.fog&&zone&&!cs){const zp=Math.max(0,Math.min(1,1-zone.r/130));if(zp>.65){scene.fog.color.setHex(0x4c1d95);if(sunL)sunL.color.setHex(0xf97316);}else if(zp>.3){scene.fog.color.setHex(0xf59e0b);if(sunL)sunL.color.setHex(0xfde047);}}if(me&&!me.dead){if(me.aura>0){me.aura-=dt;me.hp=Math.min(me.maxhp,me.hp+5*dt);}if(me.bush>0)me.bush-=dt;if(me.fury>0)me.fury-=dt;if(!me.skRing){const rm=new T.Mesh(new T.RingGeometry(1.1,1.35,28),new T.MeshBasicMaterial({color:0xfbbf24,transparent:true,opacity:.75,side:T.DoubleSide}));rm.rotation.x=-Math.PI/2;rm.position.y=.05;me.g.add(rm);me.skRing=rm;}me.skRing.visible=(me.aura>0||me.fury>0||me.bush>0);if(me.skRing.visible){me.skRing.material.color.setHex(me.fury>0?0xef4444:me.bush>0?0x22c55e:0xfbbf24);me.skRing.rotation.z+=3*dt;}if(sv.pet===6){me.wagT=(me.wagT||35)-dt;if(me.wagT<=0){me.wagT=35;me.walls++;say('🐧 Mr. Waggor: +1 Gloo Wall!');}}if(sv.cl_inf||sv.mode===6){me.spare=999;me.ammo=Math.max(me.ammo,magCap(me.gun));me.walls=Math.max(me.walls,10);me.gren=Math.max(me.gren,5);me.med=Math.max(me.med,5);me.mlt=Math.max(me.mlt||0,3);me.flr=Math.max(me.flr||0,2);me.plt=Math.max(me.plt||0,3);me.adr=Math.max(me.adr||0,2);me.emp=Math.max(me.emp||0,2);}if(sv.cl_grav&&me.vy<0&&me.y>0&&me.y<20)me.vy+=11*dt;if(sv.autorel&&me.ammo===0&&me.rel<=0&&me.spare>0&&!me.down)reload();if(window.POIS){let np='';for(const po of POIS)if(Math.hypot(me.x-po.x,me.z-po.z)<24){np=po.n;break;}if(np&&np!==me.lastPoi){me.lastPoi=np;const pe=$('poi');pe.textContent='📍 '+np.toUpperCase();pe.classList.add('on');clearTimeout(pe._t);pe._t=setTimeout(()=>pe.classList.remove('on'),2400);}else if(!np)me.lastPoi='';}}
 if(!cs&&sv.mode>0&&!me.dead&&!me.down&&!me.car){for(const rp of revPts){if(rp.used)continue;if(Math.hypot(rp.x-me.x,rp.z-me.z)<2.7&&chars.some(k=>k.dead&&k.team===0)){rp.t+=dt;if(rp.t>=4){rp.used=true;rp.m.material.color.setHex(0x64748b);for(const k of chars)if(k.dead&&k.team===0){k.dead=false;k.down=false;k.hp=80;k.x=rp.x+rnd(-2,2);k.z=rp.z+rnd(-2,2);k.y=0;k.g.visible=true;k.body.rotation.x=0;scene.add(k.g);}say('💚 TEAM REVIVED!');snd(700,.25,.25,'triangle');}}else rp.t=Math.max(0,rp.t-dt);}}
 for(let i=domes.length-1;i>=0;i--){const dm=domes[i];dm.t-=dt;dm.m.material.opacity=Math.min(.28,dm.t*.15);if(dm.t<=0){scene.remove(dm.m);domes.splice(i,1);}}
 if(me&&!me.dead&&!me.down&&!me.car&&!me.onPlane&&me.y<.4&&me.vy<=0){for(const tr of tires)if(Math.hypot(tr.x-me.x,tr.z-me.z)<1.2){me.vy=14;me.crouch=false;say('🛞 BOING!');snd(360,.15,.15,'sine');break;}}
 for(let i=decoys.length-1;i>=0;i--){const dc=decoys[i];dc.t-=dt;dc.m.rotation.y+=dt*2;if(dc.t<=0){scene.remove(dc.m);decoys.splice(i,1);}}
 if(!me.dead&&!me.down&&!me.car){for(const ch of chests){if(ch.open)continue;if(Math.hypot(ch.x-me.x,ch.z-me.z)<2.3){ch.t+=dt;if(ch.t>=1.5){ch.open=true;ch.m.scale.y=.4;me.tok=(me.tok||0)+150;me.spare+=40;me.walls+=2;me.med=Math.min(5,me.med+1);say('📦 WAR CHEST OPENED! +150 Tokens, +40 Ammo, +2 Walls!');snd(720,.2,.2,'triangle');}}else ch.t=Math.max(0,ch.t-dt);}}
 for(let i=bonfires.length-1;i>=0;i--){const b=bonfires[i];b.t-=dt;b.fl.scale.y=.8+Math.sin(time*14+i)*.25;for(const k of chars){if(!k.dead&&!k.down&&k.team===0&&Math.hypot(k.x-b.x,k.z-b.z)<4){k.hp=Math.min(k.maxhp||100,k.hp+8*dt);if(k===me)me.ep=Math.min(me.maxep,me.ep+8*dt);}}if(b.t<=0){scene.remove(b.m);bonfires.splice(i,1);}}
 if(cs&&!cs.brk){cs.t+=dt;if(cs.t>100)clashEnd(true);}
 if(pl){pl.t+=dt;const d=pl.t*22;pl.m.position.set(pl.sx+pl.dx*d,70,pl.sz+pl.dz*d);if(d>460&&me.onPlane){me.onPlane=false;say('Skydiving! Steer with the stick');}if(d>560){scene.remove(pl.m);pl=null;}}
 for(const c of chars){
  if(!c.down||c.dead)continue;
  let rv=null;for(const k of chars)if(k!==c&&!k.dead&&!k.down&&k.team===c.team&&k.y<2&&!k.car&&Math.hypot(k.x-c.x,k.z-c.z)<2.4){rv=k;break;}
  c.rvr=rv;
  if(rv||c.selfRv){c.rv+=dt*(c.selfRv?1.35:1);if(c.rv>=4){c.down=false;c.hp=c.selfRv?50:45;c.rv=0;c.rvr=null;c.selfRv=false;if(c===me)say('You were revived!');else if(rv===me){say('Teammate revived!');sv.rvt=(sv.rvt||0)+1;}}}
  else{c.rv=Math.max(0,c.rv-dt*.5);hurt(c,2.5*dt,null);}
 }
 for(const c of chars){
  if(c.dead)continue;
  c.cd-=dt;let moving=false;
  if(c===me&&c.zip){const z=c.zip;z.t+=dt/z.dur;const k=Math.min(1,z.t);c.x=z.sx+(z.ex-z.sx)*k;c.z=z.sz+(z.ez-z.sz)*k;c.y=3.2;c.vy=0;c.face=Math.atan2(z.ex-z.sx,z.ez-z.sz);if(k>=1){c.zip=null;c.y=0;}continue;}
  if(c===me){
   let ix=joy.x+(keys.KeyD?1:0)-(keys.KeyA?1:0),iy=joy.y+(keys.KeyW?1:0)-(keys.KeyS?1:0);
   const l=Math.hypot(ix,iy);if(l>1){ix/=l;iy/=l;}
   const sp=(c.y>3?(c===me&&sv.pet===4?20:14):c.car?c.car.spd:c.healing>0?3:7)*dt*(c===me&&sv.cl_spd?2:1)*(c.spd||1)*(c===me&&me.dash>0?me.dm:1)*(c===me&&me.aura>0?1.15:1)*(c===me&&me.stk?1.18:1)*(c.crouch?.55:1)*(c.down?.3:1)*(c===me&&me.run&&!c.crouch&&!c.car&&!c.down?1.35:1),s=Math.sin(yaw),k=Math.cos(yaw);
   if(c.car||c.y>3||c.down){            /* vehicles, skydiving and crawling keep the original controls */
    if(l>.1){moving=move(c,(s*iy-k*ix)*sp,(k*iy+s*ix)*sp);c.face=yaw-Math.atan2(ix,iy);}
    c.vx=c.vz=0;c.sm=false;
   }else{                               /* walking / running: speed eases in and out, body turns smoothly */
    c.sm=true;
    const inv=1/Math.max(dt,.001);
    const tvx=l>.1?(s*iy-k*ix)*sp*inv:0,tvz=l>.1?(k*iy+s*ix)*sp*inv:0;
    const ea=1-Math.exp(-dt*(l>.1?15:20));
    c.vx=(c.vx||0)+(tvx-(c.vx||0))*ea;c.vz=(c.vz||0)+(tvz-(c.vz||0))*ea;
    if(Math.hypot(c.vx,c.vz)>.25){const mvd=move(c,c.vx*dt,c.vz*dt);moving=mvd||l<=.1;}else{c.vx=c.vz=0;}
    if(l>.1)c.face=angLerp(c.face,yaw-Math.atan2(ix,iy),1-Math.exp(-dt*16));
   }
   if(c.y>3){c.y=Math.max(0,c.y-(c===me&&sv.pet===4?17:11)*dt);c.vy=0;}
   else{c.vy-=20*dt;c.y=Math.max(0,c.y+c.vy*dt);if(c.y===0)c.vy=0;}
   if(c.onPlane&&pl){c.x=pl.m.position.x;c.z=pl.m.position.z;c.y=70;c.vy=0;c.face=pl.f;}
   c.stp=moving&&c.y===0&&!c.car;
   if(c.rel>0){c.rel-=dt;if(c.rel<=0){const n=Math.min(magCap(c.gun)-c.ammo,c.spare);c.ammo+=n;c.spare-=n;if(c===me)snd(760,.08,.12,'triangle');}}
   if(c.healing>0){c.healing-=dt;if(c.healing<=0){c.med--;c.hp=Math.min(c.maxhp,c.hp+c.healAmt*(c===me&&sv.pet===8?1.08:1));if(c===me&&sv.pet===5){me.ep=Math.min(me.maxep,me.ep+35);}}}
   if(c.car){const j=c.car;j.x=c.x;j.z=c.z;j.g.position.set(c.x,0,c.z);
    if(l>.1){j.g.rotation.y=c.face;if(Math.random()<.5)puff(c.x-Math.sin(c.face)*1.6,.2,c.z-Math.cos(c.face)*1.6,0xb5a58a,1);
     if(moving)for(const b of chars)if(b!==me&&!b.dead&&b.team!==0&&Math.hypot(b.x-c.x,b.z-c.z)<(c.car.type===2?3.2:2.2)){hurt(b,100,me);if(b.dead)me.road++;}}}
   else if(firing||keys.KeyF){c.face=yaw;playerFire();}
  }else if(time>5)moving=bot(c,dt);
  if(Math.hypot(c.x-zone.x,c.z-zone.z)>zone.r)hurt(c,(2+zone.stage*2)*dt,null);
  if(moving){
   c.walk+=dt*10*(c===me&&c.sm?Math.max(.55,Math.min(1.7,Math.hypot(c.vx||0,c.vz||0)/7)):1);
   if(c===me&&c.stp){const ph=Math.floor((c.walk+Math.PI/2)/Math.PI);if(ph!==c.lph){const first=c.lph===undefined;c.lph=ph;if(!first)footstep(c);}}
  }
  c.mv=(c.mv||0)+((moving?1:0)-(c.mv||0))*Math.min(1,dt*9);const mv=c.mv;
  const rs=c===me&&c.sm?Math.max(0,Math.min(1,(Math.hypot(c.vx||0,c.vz||0)-6)/4)):0;   /* 0 = walking, 1 = full sprint */
  const sw=Math.sin(c.walk)*(.85+.45*rs)*mv;c.legs[0].rotation.x=sw;c.legs[1].rotation.x=-sw;
  {const kb=1.2+.6*rs,kk=[Math.max(0,-Math.cos(c.walk))*kb*mv,Math.max(0,Math.cos(c.walk))*kb*mv];for(let li=0;li<2;li++){const L=c.legs[li],kn=L.userData&&L.userData.kn;if(kn){kn.rotation.x=kk[li];if(L.userData.bt)L.userData.bt.rotation.x=-(L.rotation.x+kk[li])*.5;}}}
  c.kick=Math.max(0,(c.kick||0)-dt*8);c.body.rotation.x=-c.kick*.08+(.06+.14*rs)*mv;c.body.rotation.z=Math.sin(c.walk)*(.035+.03*rs)*mv;c.body.position.y=Math.abs(Math.sin(c.walk))*(.07+.06*rs)*mv+Math.sin((time||0)*1.8+c.x)*.006*(1-mv);
  if(c.down){c.body.rotation.x=-1.3;c.body.rotation.z=0;c.body.position.y=0;c.legs[0].rotation.x=c.legs[1].rotation.x=0;c.legs.forEach(L=>{if(L.userData&&L.userData.kn)L.userData.kn.rotation.x=.2;});}
  c.cs=(c.cs||1)+((c.crouch?.82:1)-(c.cs||1))*Math.min(1,dt*12);
  if(c.chute)c.chute.visible=c.y>3&&!c.onPlane;if(c.rifle&&c._gn!==c.gun){c._gn=c.gun;const k=[[.8,.8,.5],[1,1,1],[1.4,1.25,.95],[1,1,1.2],[.9,1,.72],[1,1,1.05],[1.25,1.35,1.3]][c.gun]||[1,1,1];c.rifle.scale.set(...k);c.scope.visible=c.gun===3||c.gun===5;}c.g.scale.y=c.cs;c.g.position.set(c.x,c.y,c.z);c.g.rotation.y=c.face;if(c===me&&c.car&&c.car.type===3){c.g.position.x-=Math.sin(c.face)*.4;c.g.position.z-=Math.cos(c.face)*.4;c.legs.forEach(q=>q.rotation.x=-.85);}
  if(c.emo){const e=c.emo,t=(e.t+=dt);if(moving||c.car||c.y>.05||c.dead||t>7||firing){c.emo=null;c.g.scale.x=c.g.scale.z=1;}else{
   if(e.k===0){c.g.position.y+=Math.abs(Math.sin(t*7))*.22;c.g.rotation.y+=t*3;c.legs.forEach((q,i)=>q.rotation.x=Math.sin(t*14+i*3.14)*.7);}
   else if(e.k===1){c.body.rotation.x=Math.sin(Math.min(t,1.6)*Math.PI/1.6)*.7;}
   else if(e.k===3){c.g.rotation.y+=t*t*2.2+t*4;c.g.position.y+=Math.max(0,Math.sin(t*6))*.12;}
   else if(e.k===4){const h=Math.abs(Math.sin(t*5));c.g.position.y+=h*.55;c.legs.forEach(q=>q.rotation.x=-h*.9);c.body.rotation.x=-.15*h;}
   else if(e.k===5){c.body.rotation.z=Math.sin(t*3)*.22;c.g.rotation.y+=Math.sin(t*3)*.03;c.legs[0].rotation.x=Math.sin(t*3)*.25;c.legs[1].rotation.x=-Math.sin(t*3)*.25;}
   else{const z=1+Math.sin(t*10)*.06;c.g.scale.x=c.g.scale.z=z;c.body.rotation.z=Math.sin(t*6)*.12;}}}
  if(c!==me)c.g.visible=Math.hypot(c.x-me.x,c.z-me.z)<130;
 }
 for(let i=loot.length-1;i>=0;i--){
  const p=loot[i];p.m.rotation.y+=dt*2;
  if(me.dead||me.y>1||Math.hypot(p.x-me.x,p.z-me.z)>1.6)continue;
  if(!sv.auto&&!sv.autoloot&&!me.pick)continue;
  if(p.type==='med'){if(me.med>=5)continue;me.med++;me.walls++;say('+1 Medkit, +1 Wall');}
  else if(p.type==='inh'){if(me.inh>=5)continue;me.inh++;say('+1 Inhaler');}
  else if(p.type==='tok'){me.tok=(me.tok||0)+100;say('+100 FF Tokens');}
  else if(p.type==='mine'){if(me.mines>=3)continue;me.mines++;say('+1 Landmine');}
  else if(p.type==='rep'){if(!me.armorLv||me.armor>=me.armorMax)continue;me.armor=me.armorMax;say('Vest repaired to full!');}else if(p.type==='hlm'){const lv=p.lv||1,mx=[0,60,90,120][lv];if(me.hlm>=mx&&(me.hlmLv||0)>=lv)continue;me.hlmLv=Math.max(me.hlmLv||0,lv);me.hlmMax=[0,60,90,120][me.hlmLv];me.hlm=me.hlmMax;say('🪖 Helmet Lv.'+me.hlmLv+' equipped!');}else if(p.type==='mlt'){if((me.mlt||0)>=3)continue;me.mlt=(me.mlt||0)+1;say('🧪 +1 Gloo Melter');}else if(p.type==='flr'){if((me.flr||0)>=2)continue;me.flr=(me.flr||0)+1;say('📡 +1 Airdrop Flare');}else if(p.type==='plt'){if((me.plt||0)>=5)continue;me.plt=(me.plt||0)+1;say('🛡 +1 Armor Plate');}else if(p.type==='adr'){if((me.adr||0)>=3)continue;me.adr=(me.adr||0)+1;say('💉 +1 Adrenaline');}else if(p.type==='emp'){if((me.emp||0)>=3)continue;me.emp=(me.emp||0)+1;say('⚡ +1 EMP Grenade');}else if(p.type==='rad'){me.radCd=0;uav.active=Math.max(uav.active,6);say('📡 Radar Pickup! Scan active');}else if(p.type==='att'){if(p.att==='sil'){if(me.sil)continue;me.sil=true;say('🔇 Silencer equipped!');}else if(p.att==='ext'){if(me.ext)continue;me.ext=true;say('📦 Extended Mag equipped!');}else if(p.att==='muz'){if(me.muz)continue;me.muz=true;say('🔥 Muzzle (+15% DMG)!');}else if(p.att==='grp'){if(me.grp)continue;me.grp=true;say('🎯 Foregrip (-30% Recoil)!');}else if(p.att==='stk'){if(me.stk)continue;me.stk=true;say('⚡ Tactical Stock (+18% SPD)!');}}
  else if(p.type==='fls'){if(me.fls>=4)continue;me.fls++;say('+1 Flashbang');}
  else if(p.type==='rev'){if(me.srev>=2)continue;me.srev++;say('+1 Self-Revive Kit');}
  else if(p.type==='key'){if(me.keys>=2)continue;me.keys++;say('🔑 +1 Arsenal Key');}
  else if(p.type==='bon'){if(me.bon>=3)continue;me.bon++;say('🔥 +1 Bonfire');}
  else if(p.type==='smed'){if(me.hp>=me.maxhp&&me.med>=5)continue;if(me.hp<me.maxhp){me.hp=me.maxhp;say('💊 Super Medkit: Full HP!');}else{me.med++;say('💊 +1 Medkit');}}
  else if(p.type==='frz'){if(me.frz>=4)continue;me.frz++;say('❄️ +1 Frost Grenade');}
  else if(p.type==='dec'){if(me.dec>=4)continue;me.dec++;say('🎭 +1 Decoy Grenade');}
  else if(p.type==='chip'){if(me.gunLv>=3)continue;me.gunLv++;say('⚙ Gun Upgraded to Lv.'+me.gunLv+' (+'+me.gunLv*15+'% DMG)');}
  else if(p.type==='hlist'){let bt=null,bd=1e9;for(const k of chars){if(k===me||k.dead||k.team===me.team)continue;const d=Math.hypot(k.x-me.x,k.z-me.z);if(d<bd){bd=d;bt=k;}}if(!bt)continue;me.bounty=bt;say('🎯 HIT LIST: '+bt.name.replace(/ \((bot|ally)\)/,'')+' ('+Math.round(bd)+'m)');}
  else if(p.type==='mush'){if(me.ep>=me.maxep)continue;me.ep=Math.min(me.maxep,me.ep+50);say('+50 EP (Mushroom)');}
  else if(p.type==='att'){if(p.att==='sil'){if(me.sil)continue;me.sil=true;say('Silencer equipped!');}else{if(me.ext)continue;me.ext=true;say('Extended Mag (+35% mag)!');}}
  else if(p.type==='gre'){if(me.gren>=6)continue;me.gren=Math.min(6,me.gren+2);say('+2 Grenades');}
  else if(p.type==='arm'){const lv=p.lv||1,mx=[0,60,90,130][lv];if(me.armor>=mx&&(me.armorLv||0)>=lv)continue;me.armorLv=Math.max(me.armorLv||0,lv);me.armorMax=[0,60,90,130][me.armorLv];me.armor=me.armorMax;say('Vest Lv.'+me.armorLv+' equipped!');}
  else{
   me.spare+=40;
   if(me.inv[0]!==p.g&&me.inv[1]!==p.g){
    me.mags[me.gun]=me.ammo;
    const slot=me.inv[1]===null?1:me.inv.indexOf(me.gun);
    me.inv[slot]=p.g;me.gun=p.g;me.ammo=GUNS[p.g].mag;me.rel=0;say(GUNS[p.g].n+' picked up!');
   }else say('+40 ammo');
  }
  scene.remove(p.m);loot.splice(i,1);
 }
 me.pick=false;
 for(const s of walls.slice()){s.life-=dt;if(s.life<=0)breakWall(s);}
 for(let i=mines.length-1;i>=0;i--){const mn=mines[i];for(const k of chars){if(k.dead||k.team===mn.o.team||k.y>1.2)continue;if(Math.hypot(k.x-mn.x,k.z-mn.z)<1.8){scene.remove(mn.m);mines.splice(i,1);const f=new T.Mesh(new T.SphereGeometry(1,12,8),new T.MeshBasicMaterial({color:0xff7a18,transparent:true,opacity:.9,depthWrite:false}));f.position.set(mn.x,.6,mn.z);scene.add(f);expl.push({m:f,t:0});puff(mn.x,.5,mn.z,0xffb347,14);snd(70,.5,.35,'sawtooth');for(const q of chars)if(!q.dead){const dd=Math.hypot(q.x-mn.x,q.y,q.z-mn.z);if(dd<6)hurt(q,95*(1-dd/6),mn.o);}break;}}}
}
const mc=$('map').getContext('2d');let wp=null;
$('map').addEventListener('pointerdown',e=>{if(state!=='play')return;e.stopPropagation();const rc=$('map').getBoundingClientRect(),x=((e.clientX-rc.left)/rc.width)*HALF*2-HALF,z=((e.clientY-rc.top)/rc.height)*HALF*2-HALF;
 if(wp&&Math.hypot(wp.x-x,wp.z-z)<HALF*.1){wp=null;say('Waypoint removed');}else{wp={x,z};say('Waypoint set');}});
function hud(dt){
 const k=224/(HALF*2),P=v=>(v+HALF)*k;
 mc.fillStyle=MAPS[mapI()].mm;mc.fillRect(0,0,224,224);
 for(const s of solids)if(s.x1-s.x0>4){mc.fillStyle=s.water?'#3b82f6':'#bbb';mc.fillRect(P(s.x0),P(s.z0),(s.x1-s.x0)*k,(s.z1-s.z0)*k);}
 const ring=(x,z,r,c)=>{mc.strokeStyle=c;mc.lineWidth=3;mc.beginPath();mc.arc(P(x),P(z),r*k,0,7);mc.stroke();};
 ring(zone.x,zone.z,zone.r,'#39f');ring(zone.nx,zone.nz,zone.nr,'#fff');
 mc.strokeStyle='#38bdf8';mc.lineWidth=2;for(const z of zips){mc.beginPath();mc.moveTo(P(z.x1),P(z.z1));mc.lineTo(P(z.x2),P(z.z2));mc.stroke();}
 mc.fillStyle='#facc15';for(const a of arsenals)if(!a.open)mc.fillRect(P(a.x)-5,P(a.z)-5,10,10);
 mc.fillStyle='#22c55e';for(const rp of revPts)if(!rp.used){mc.fillRect(P(rp.x)-4,P(rp.z)-1.5,8,3);mc.fillRect(P(rp.x)-1.5,P(rp.z)-4,3,8);}
 mc.fillStyle='#f97316';for(const ch of chests)if(!ch.open)mc.fillRect(P(ch.x)-3.5,P(ch.z)-3.5,7,7);
 mc.fillStyle='#a855f7';for(const v of vends)mc.fillRect(P(v.x)-4,P(v.z)-4,8,8);
 if(me.bounty&&!me.bounty.dead){ring(me.bounty.x,me.bounty.z,6,'#c084fc');mc.fillStyle='#c084fc';mc.beginPath();mc.arc(P(me.bounty.x),P(me.bounty.z),4.5,0,7);mc.fill();}
 mc.fillStyle='#06b6d4';for(const pd of pads){mc.beginPath();mc.arc(P(pd.x),P(pd.z),3.5,0,7);mc.fill();}
 if(dz.active>0){mc.fillStyle='rgba(239,68,68,.32)';mc.beginPath();mc.arc(P(dz.x),P(dz.z),dz.r*k,0,7);mc.fill();ring(dz.x,dz.z,dz.r,'#ef4444');}
 mc.fillStyle='#ffd23f';for(const a of airs)mc.fillRect(P(a.x)-4,P(a.z)-4,8,8);
 mc.fillStyle='#37d67a';for(const c of chars)if(c.ally&&!c.dead){mc.beginPath();mc.arc(P(c.x),P(c.z),4,0,7);mc.fill();}
 if(window.hotZone&&!cs){mc.strokeStyle='rgba(249,115,22,.8)';mc.fillStyle='rgba(249,115,22,.16)';mc.lineWidth=1.5;mc.beginPath();mc.arc(P(hotZone.x),P(hotZone.z),hotZone.r*224/280,0,7);mc.fill();mc.stroke();}if(window.POIS&&!cs){mc.fillStyle='rgba(255,255,255,.55)';mc.font='700 7px system-ui';mc.textAlign='center';for(const po of POIS)mc.fillText(po.n,P(po.x),P(po.z));}if(uav.active>0){mc.strokeStyle='rgba(250,204,21,.55)';mc.lineWidth=2;mc.beginPath();mc.arc(112,112,((10-uav.active)*28)%112,0,7);mc.stroke();mc.fillStyle='#ff3b30';for(const c of chars)if(!c.dead&&c.team!==me.team){mc.beginPath();mc.arc(P(c.x),P(c.z),3.5,0,7);mc.fill();}}
 if(wp){const wx=P(wp.x),wz=P(wp.z);mc.fillStyle='#ff3b30';mc.beginPath();mc.moveTo(wx,wz-9);mc.lineTo(wx+7,wz);mc.lineTo(wx,wz+9);mc.lineTo(wx-7,wz);mc.fill();mc.strokeStyle='#fff';mc.lineWidth=2;mc.stroke();mc.fillStyle='#fff';mc.font='bold 18px system-ui';mc.fillText(Math.round(Math.hypot(wp.x-me.x,wp.z-me.z))+'m',6,218);if(Math.hypot(wp.x-me.x,wp.z-me.z)<6){wp=null;say('Waypoint reached');}}
 mc.save();mc.translate(P(me.x),P(me.z));mc.rotate(-yaw);mc.fillStyle='#ffb02e';mc.beginPath();mc.moveTo(0,10);mc.lineTo(-7,-7);mc.lineTo(7,-7);mc.fill();mc.restore();
 const alive=chars.filter(c=>!c.dead).length,out=Math.hypot(me.x-zone.x,me.z-zone.z)>zone.r;
 $('top').innerHTML=(cs?'<b>ROUND '+cs.r+' · '+cs.a+' - '+cs.b+'</b> · ':'')+'👤 '+alive+' · 💀 '+me.kills+(sv.mode?' · 🤝 '+chars.filter(c=>!c.dead&&c.team===0).length:'')+'<br>'+(me.y>3?'ALT '+Math.round(me.y)+'m · ':'')+(wxMode?['','🌧 ','🌫 '][wxMode]:'')+'⏱ '+Math.floor(time/60)+':'+String(Math.floor(time%60)).padStart(2,'0')+' · 🧭 '+Math.round(Math.hypot(me.x-zone.nx,me.z-zone.nz))+'m<br>'+(out?'<span style="color:#f87171">জোনের বাইরে!</span>':zone.wait>0?(cs?'ক্ল্যাশ স্কোয়াড':sv.mode===5?'জম্বি হান্ট':'জোন '+Math.ceil(zone.wait)+'সে'):'জোন ছোট হচ্ছে')+(me.bounty&&!me.bounty.dead?' · 🎯 '+Math.round(Math.hypot(me.bounty.x-me.x,me.bounty.z-me.z))+'m':'');
 {const g_=GUNS[me.gun],low=me.ammo<=Math.max(1,Math.floor(g_.mag*.25));$('gun').classList.toggle('lowa',low&&me.spare>0);$('rel').classList.toggle('lowa',low&&me.spare>0);}
 const _evo=sv.gxp?Math.min(10,1+Math.floor((sv.gxp[me.gun]||0)/5)):1;$('gun').textContent=GUNS[me.gun].n+(_evo>1?' [Evo'+_evo+']':'')+(me.gunLv?' ★Lv.'+me.gunLv:'')+' '+me.ammo+'/'+me.spare+(me.sil?' [SIL]':'')+(me.ext?' [MAG+]':'')+(me.muz?' [MUZ]':'')+(me.grp?' [GRP]':'')+(me.stk?' [STK]':'')+'   ❤ '+Math.ceil(me.hp)+(me.ep>0?'  ⚡'+Math.ceil(me.ep):'')+(me.armor>0?'  🛡 Lv.'+(me.armorLv||1)+' '+Math.ceil(me.armor):'')+(me.hlm>0?'  🪖 Lv.'+(me.hlmLv||1)+' '+Math.ceil(me.hlm):'')+(me.hits>0?'  🎯'+Math.round((me.hsn||0)*100/me.hits)+'%':'')+(me.dmg>0?'  💥'+Math.round(me.dmg):'');
 {const D=(yaw!==undefined?(((180-yaw*180/Math.PI)%360)+360)%360:0),ci=$('cmpi');
  if(!ci.firstChild){const N=['N','NE','E','SE','S','SW','W','NW'];for(let i=0;i<24;i++){const e=document.createElement('span');e.textContent=N[i%8];if(i%8===0)e.className='n';ci.appendChild(e);}}
  ci.style.transform='translateX('+(95-(384+D/45*48+24))+'px)';
  const sl=$('slots');if(!sl._b){sl._b=1;for(let i=0;i<2;i++){const d=document.createElement('div');d.className='sl';d.onclick=()=>{if(me.inv[i]!=null&&me.inv[i]!==me.gun)swap();};sl.appendChild(d);}}
  [...sl.children].forEach((d,i)=>{const g=me.inv[i];d.style.display=g==null?'none':'block';if(g!=null){d.className='sl'+(g===me.gun?' on':'');d.textContent=(i+1)+' · '+GUNS[g].n+' '+(g===me.gun?me.ammo:me.mags[g])+'/'+magCap(g);}});
  {const gs=$('gsi');if(gsh&&gsh.t>0&&!me.dead){gsh.t-=dt*1.6;const dx=gsh.x-me.x,dz=gsh.z-me.z,fw=dx*Math.sin(yaw)+dz*Math.cos(yaw),rt=-dx*Math.cos(yaw)+dz*Math.sin(yaw);gs.style.transform='rotate('+Math.atan2(rt,fw)+'rad)';gs.style.opacity=Math.max(0,gsh.t)*.95;}else gs.style.opacity=0;}
  {const lt=$('ltl');let nb=null,nd=6;if(state==='play'&&!me.dead&&!me.car&&me.y<2)for(const l of loot){if(l.type!=='gun')continue;const d=Math.hypot(l.x-me.x,l.z-me.z);if(d<nd){nd=d;nb=l;}}
   if(nb){const q=RAR[nb.g];lt.style.display='block';lt.style.color='#'+q[1].toString(16).padStart(6,'0');lt.textContent=GUNS[nb.g].n+' · '+q[0];}else lt.style.display='none';}
  const dm=$('dmgi');if(lastHit&&lastHit.t>0){lastHit.t-=dt*1.2;const dx=lastHit.x-me.x,dz=lastHit.z-me.z,fw=dx*Math.sin(yaw)+dz*Math.cos(yaw),rt=-dx*Math.cos(yaw)+dz*Math.sin(yaw);dm.style.transform='rotate('+Math.atan2(rt,fw)+'rad)';dm.style.opacity=Math.max(0,lastHit.t);}else dm.style.opacity=0;
  const sp=$('spd');if(me.car){const tgt=Math.hypot(joy.x,joy.y)>.1?me.car.spd*3.6:0;me._s=(me._s||0)+(tgt-(me._s||0))*Math.min(1,dt*3);sp.style.display='block';sp.textContent=Math.round(me._s)+' km/h';}else sp.style.display='none';}
 $('ar').style.width=Math.min(100,me.armor/(me.armorMax||100)*100)+'%';$('ep').style.width=(me.ep/me.maxep*100)+'%';
 {const rb=$('rvb');let tx='',pc=0,dn=false;if(state==='play'&&!me.dead){if(me.down){dn=true;pc=me.rv/4*100;tx=(me.rvr||me.selfRv)?(me.selfRv?'SELF-REVIVING...':'BEING REVIVED...'):'DOWN - waiting for a teammate';if(!me.rvr&&!me.selfRv)pc=Math.max(0,me.hp/60*100);}else{const k=chars.find(k=>k.down&&!k.dead&&k.rvr===me);if(k){tx='REVIVING '+k.name.replace(/ \((bot|ally)\)/,'');pc=k.rv/4*100;}}}rb.style.display=tx?'block':'none';rb.className=dn?'dn':'';if(tx){rb.firstChild.textContent=tx;rb.lastChild.firstChild.style.width=pc+'%';}}
 {const tg=$('tgi');let best=null,bd=1e9;if(state==='play'&&!me.dead&&!me.onPlane){const fx=Math.sin(yaw)*Math.cos(pitch),fz=Math.cos(yaw)*Math.cos(pitch);for(const k of chars){if(k===me||k.dead||k.team===me.team)continue;const dx=k.x-me.x,dz=k.z-me.z,d=Math.hypot(dx,dz);if(d>55||d<1)continue;const dot=(dx*fx+dz*fz)/d;if(dot>.985&&d<bd&&sees(me,k)){bd=d;best=k;}}}
  if(best){tg.className='on';tg.firstChild.textContent=best.name.replace(/ \((bot|ally)\)/,'')+'  '+Math.round(bd)+'m';tg.lastChild.firstChild.style.width=Math.max(0,Math.min(100,best.hp/(best.maxhp||100)*100))+'%';}else tg.className='';}
 $('pick').style.display=(!sv.auto&&!me.car&&me.y<1&&loot.some(p=>Math.hypot(p.x-me.x,p.z-me.z)<1.6))?'flex':'none';
 for(let i=dns.length-1;i>=0;i--){const n=dns[i];n.t+=dt;const v=new T.Vector3(n.x,n.y+n.t*1.5,n.z).project(cam);if(n.t>1||v.z>1){n.e.remove();dns.splice(i,1);continue;}n.e.style.left=((v.x*.5+.5)*innerWidth)+'px';n.e.style.top=((-v.y*.5+.5)*innerHeight)+'px';n.e.style.opacity=1-n.t;}
 if(sv.mode>0)for(const c of chars){if(c===me||c.team!==me.team)continue;
  if(!c.am){c.am=document.createElement('div');c.am.className='am';$('hud').appendChild(c.am);}
  const e=c.am,dd=Math.hypot(c.x-me.x,c.z-me.z),v=new T.Vector3(c.x,c.y+2.4,c.z).project(cam);
  if(c.dead||v.z>1||dd<4||state!=='play'){e.style.display='none';continue;}
  e.style.display='block';e.className='am'+(c.down?' dn2':'');e.style.left=((v.x*.5+.5)*innerWidth)+'px';e.style.top=((-v.y*.5+.5)*innerHeight)+'px';
  e.textContent=(c.down?'DOWN ':'')+c.name.replace(/ \((bot|ally)\)/,'')+' '+Math.round(dd)+'m';}
 $('hp').style.width=(me.hp/me.maxhp*100)+'%';const lv=$('lowHpVig'),svig=$('spdVig');if(lv)lv.classList.toggle('on',me.hp>0&&me.hp<=30&&!me.dead);if(svig)svig.classList.toggle('on',!me.dead&&(me.run||me.rush>0)&&Math.hypot(joy.x,joy.y)>.4||(keys.KeyW&&(keys.ShiftLeft||me.rush>0)));
 const near=me.car||(me.y===0&&jeeps.some(j=>Math.hypot(j.x-me.x,j.z-me.z)<4));$('car').style.display=near?'flex':'none';$('car').textContent=me.car?'EXIT':'DRIVE';
 const nb=$('nitroBtn'),hb=$('hornBtn'),sqb=$('sqCmdBtn');
 if(nb)nb.style.display=me.car?'flex':'none';if(hb)hb.style.display=me.car?'flex':'none';
 if(sqb)sqb.style.display=(sv.mode===1||sv.mode===2)?'flex':'none';
 for(const k of chars)if(k.wallCd>0)k.wallCd=Math.max(0,k.wallCd-dt);
 if(window.sqFollow&&!me.dead){for(const k of chars)if(k!==me&&!k.dead&&k.team===me.team){k.tx=me.x+rnd(-3,3);k.tz=me.z+rnd(-3,3);}}
 $('gren').textContent='গ্রেনেড '+me.gren;$('smk').textContent='স্মোক '+(me.smk||0);$('inh').textContent='ইনহা '+(me.inh||0);$('mine').textContent='মাইন '+(me.mines||0);$('fls').textContent='ফ্ল্যাশ '+(me.fls||0);$('bon').textContent='বন '+(me.bon||0);$('frz').textContent='ফ্রস্ট '+(me.frz||0);$('dec').textContent='ডেকয় '+(me.dec||0);{const db=$('dome');db.textContent=me.domeCd>0?Math.ceil(me.domeCd)+'s':'ডোম';db.style.opacity=me.domeCd>0?.5:1;}$('mlt').textContent='মেল্ট '+(me.mlt||0);$('flr').textContent='ফ্লেয়ার '+(me.flr||0);$('plt').textContent='প্লেট '+(me.plt||0);$('adr').textContent='অ্যাড্র '+(me.adr||0);$('emp').textContent='EMP '+(me.emp||0);$('grpB').textContent=me.hookCd>0?Math.ceil(me.hookCd)+'s':'HOOK';$('rad').textContent=me.radCd>0?Math.ceil(me.radCd)+'s':'RADAR';$('flscr').style.opacity=Math.max(0,(+$('flscr').style.opacity||0)-dt*1.6);
 $('vend').style.display=(!me.car&&me.y<1&&vends.some(v=>Math.hypot(v.x-me.x,v.z-me.z)<4))?'flex':'none';if($('vend').style.display==='none')$('vbox').style.display='none';
 $('zip').style.display=(!me.car&&!me.zip&&me.y<1&&zips.some(z=>Math.hypot(z.x1-me.x,z.z1-me.z)<3.5||Math.hypot(z.x2-me.x,z.z2-me.z)<3.5))?'flex':'none';
 $('ars').style.display=(!me.car&&me.y<1&&arsenals.some(a=>!a.open&&Math.hypot(a.x-me.x,a.z-me.z)<4.5))?'flex':'none';{const H=HEROES[sv.hero],b=$('skill');b.textContent=me.skCd>0?Math.ceil(me.skCd)+'s':H.sk;b.style.opacity=me.skCd>0?.5:1;b.style.boxShadow=me.skCd>0?'none':'0 0 14px #fbbf24aa';b.style.borderColor=me.skCd>0?'#fff4':'#fbbf24';}$('med').textContent='মেড '+me.med;$('wall').textContent='ওয়াল '+me.walls;
 const h=$('hurt');h.style.opacity=Math.max(0,h.style.opacity-dt*2);
 if(state==='play')for(const l of loot){l.m.rotation.y+=dt*1.6;}
 {const zo=state==='play'&&me&&!me.dead&&!me.onPlane&&zone&&Math.hypot(me.x-zone.x,me.z-zone.z)>zone.r;$('zn').classList.toggle('on',!!zo);if(state==='play'&&me&&!me.dead&&!me.onPlane){let locked=false;const lk=new T.Vector3();cam.getWorldDirection(lk);{const rc=cast(cam.position,lk,Math.min(GUNS[me.gun].range,150),me);locked=!!(rc.hit&&!rc.hit.dead&&!rc.hit.down&&rc.hit.team!==me.team);}document.documentElement.style.setProperty('--cc',(locked&&sv.xlock!==0)?'#ff1e1e':(sv.xc===0?'#ffffff':XC[sv.xc]));document.documentElement.style.setProperty('--cs',locked?'1.22':'1');if(me.y>3&&!me.car){$('spd').textContent='🪂 ALT '+Math.round(me.y)+'m · SKYDIVING';$('spd').style.display='block';}}}
 {const lw=$('low');if(state==='play'&&me&&!me.dead&&me.hp<35){const ph=performance.now()/1000*(me.hp<20?2.6:1.8);lw.style.opacity=(.25+.35*Math.abs(Math.sin(ph*Math.PI)))*(1-me.hp/45);
  const bt=Math.floor(ph);if(bt!==me.hbt){me.hbt=bt;snd(70,.12,.5,'sine');setTimeout(()=>snd(60,.12,.4,'sine'),160);}}else lw.style.opacity=0;}
 msgT-=dt;if(msgT<=0)$('msg').textContent='';
}
function camera(){
 if(me.car||me.dead||me.y>3)scoped=false;
 const fov=scoped?(me.gun===3?16:me.gun===5?24:32):68;
 const tfov=fov+(me&&me.run&&!scoped?6:0);if(Math.abs(cam.fov-tfov)>.1){cam.fov+=(tfov-cam.fov)*.25;cam.updateProjectionMatrix();}
 $('lens').style.display=scoped?'block':'none';me.g.visible=!scoped&&!me.onPlane&&(!me.car||me.car.type===3);
 if(me.g&&!me.skywing){const sw=new T.Group();const sb=new T.Mesh(boxG,new T.MeshStandardMaterial({color:0x0ea5e9,metalness:.6,roughness:.25}));sb.scale.set(.52,.07,1.45);sw.add(sb);const st=new T.Mesh(boxG,new T.MeshBasicMaterial({color:0xfde047}));st.scale.set(.85,.03,.28);sw.add(st);sw.position.y=-.08;me.g.add(sw);me.skywing=sw;}
 if(me.skywing)me.skywing.visible=me.y>.5&&!me.onPlane&&!me.dead;
 const f=new T.Vector3(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch));
 const head=new T.Vector3(me.x-Math.cos(yaw)*.9,me.y+(me.crouch?2:2.3)+(me.mv?Math.sin(time*10)*.03:0),me.z+Math.sin(yaw)*.9);
 const back=f.clone().negate();
 let d=5.5;for(const s of solids)d=Math.min(d,rayBox(head,back,s)-.3);
 cam.position.copy(head).addScaledVector(back,Math.max(.6,d));
 if(me.onPlane){cam.position.copy(head).addScaledVector(back,30);cam.position.y=me.y+9;}
 if(scoped){head.set(me.x,me.y+1.9,me.z);cam.position.copy(head);}
 cam.position.y=Math.max(.4,cam.position.y);
 cam.lookAt(head.addScaledVector(f,20));
}
let last=performance.now();
let lastR=0,fN=0,fT=0,aqT=0,aqN=0,aqLvl=0;
/* The frame loop reschedules itself FIRST and every frame runs inside try/catch, so one
   unexpected error can no longer freeze the whole game. update() is isolated separately so the
   picture, HUD, pause and quit buttons keep working even if the simulation hits a bad frame. */
let loopFails=0,updFails=0,loopWarnT=0,dtAvg=0;
function loopErr(e,tag){
 if(loopFails+updFails<=4)console.error('[BANGLA FIRE '+tag+']',e);
 const n=performance.now();
 if(n-loopWarnT>10000){loopWarnT=n;try{toast('⚠️ ছোট একটা সমস্যা হয়েছে, গেম চলছে');}catch(_){}}
}
function loop(now){
 requestAnimationFrame(loop);
 try{loopBody(now);loopFails=0;}catch(e){loopFails++;loopErr(e,'loop');}
}
function loopBody(now){
 if(FPSV[sv.fps]&&now-lastR<1000/FPSV[sv.fps]-2){return;}
 lastR=now;fN++;
 if(state==='play'&&sv.aq!==0&&!document.hidden){aqN++;if(!aqT)aqT=now;if(now-aqT>3000){const f=aqN*1000/(now-aqT);aqN=0;aqT=now;if(f<Math.min(38,(FPSV[sv.fps]||60)*.8)&&aqLvl<5){aqLvl++;const pr=Math.max(.6,Math.min(devicePixelRatio,[1,1.25,2][sv.gfx])-aqLvl*.15);ren.setPixelRatio(pr);ren.setSize(innerWidth,innerHeight);if(aqLvl>=4&&ren.shadowMap.enabled){ren.shadowMap.enabled=false;for(const k in mats)mats[k].needsUpdate=true;for(const k in CG)if(CG[k]&&CG[k].isMaterial)CG[k].needsUpdate=true;}toast('Auto quality: lowered for smoother play');}}}else if(state!=='play'){aqT=0;aqN=0;}
 if(now-fT>500){$('fpsd').textContent=Math.round(fN*1000/(now-fT))+' FPS';fN=0;fT=now;}
 const rawDt=Math.min(.05,(now-last)/1000);last=now;
 dtAvg=dtAvg?dtAvg+(rawDt-dtAvg)*.25:rawDt;
 const dt=Math.abs(rawDt-dtAvg)<dtAvg*.6?dtAvg:rawDt;
 if(state!=='menu'){
  if(state==='play'&&innerWidth>innerHeight){try{update(dt);updFails=0;}catch(e){updFails++;loopErr(e,'update');if(updFails===300){try{setPause(true);toast('⚠️ বারবার সমস্যা হচ্ছে, ম্যাচ ছেড়ে লবিতে যাও');}catch(_){}}}}
  if(flashL)flashL.intensity=Math.max(0,flashL.intensity-dt*28);
  for(let i=corpses.length-1;i>=0;i--){const q=corpses[i];q.t+=dt;q.c.body.rotation.x=-Math.min(1.5,q.t*3.5);q.c.body.position.y=0;if(q.t>6){scene.remove(q.c.g);corpses.splice(i,1);}}
  for(let i=parts.length-1;i>=0;i--){const q=parts[i];q.t-=dt;q.vy-=12*dt;q.m.position.x+=q.vx*dt;q.m.position.y+=q.vy*dt;q.m.position.z+=q.vz*dt;if(q.t<=0||q.m.position.y<0){scene.remove(q.m);parts.splice(i,1);}}
  for(let i=fx.length-1;i>=0;i--){const e=fx[i];e.t-=dt;if(e.t<=0){scene.remove(e.o);e.o.geometry.dispose();e.o.material.dispose();fx.splice(i,1);}}
   sunL.position.set(me.x+30,70,me.z+18);sunL.target.position.set(me.x,0,me.z);if(state==='over'&&specT>0&&specK){specT-=dt;const a=now/900;cam.position.set(specK.x+Math.sin(a)*5,specK.y+2.4,specK.z+Math.cos(a)*5);cam.lookAt(specK.x,specK.y+1.4,specK.z);}else if(cs&&me.dead&&state==='play'){const t=chars.find(k=>!k.dead&&k.team===0)||chars.find(k=>!k.dead);if(t){if(t!==spT){spT=t;say('Spectating '+t.name.replace(/ \((bot|ally)\)/,''));}const a=now/1400;cam.position.set(t.x-Math.sin(t.face||0)*6+Math.sin(a)*.8,t.y+3.2,t.z-Math.cos(t.face||0)*6+Math.cos(a)*.8);cam.lookAt(t.x,t.y+1.4,t.z);}else camera();}else{spT=null;camera();}hud(dt);ren.render(scene,cam);
 }else if(lobbyChar){
  if(cam.fov!==40){cam.fov=40;cam.updateProjectionMatrix();}
  lobbyChar.g.rotation.y=.35+Math.sin(now/1400)*.5;lobbyChar.body.position.y=Math.sin(now/700)*.008;lobbyChar.body.rotation.z=Math.sin(now/1100)*.012;
  if(lobbyScene.dust){const a=lobbyScene.dust.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)+.002+(i%5)*.0006;if(y>3.2)y=0;a.setY(i,y);}a.needsUpdate=true;lobbyScene.dust.rotation.y=now/9000;}
  if(lobbyScene.glow)lobbyScene.glow.material.opacity=.55+Math.sin(now/500)*.2;if(lobbyScene.halo){lobbyScene.halo.rotation.z=-Math.PI*.175+Math.sin(now/900)*.08;lobbyScene.halo2.rotation.z=-Math.PI*.05-Math.sin(now/1100)*.08;}if(lobbyScene.ring){lobbyScene.ring.rotation.z=now/2200;lobbyScene.ring2.rotation.z=-now/1600;}if(lobbyChar&&lobbyChar.g){
  let ry=lobbyYaw+Math.sin(now/1800)*.06,py=Math.sin(now/700)*.015,rx=0,rz=0;
  if(window.lbEmo&&window.lbEmo.t>0){
   window.lbEmo.t=Math.max(0,window.lbEmo.t-.016);const p=(2.8-window.lbEmo.t)*5,k=window.lbEmo.k;
   if(k===0){ry+=Math.sin(p*1.6)*.5;py+=Math.abs(Math.sin(p*2))*.18;}
   else if(k===1){rx=Math.sin(Math.min(Math.PI,p*.7))*.45;}
   else if(k===2){rz=Math.sin(p*2)*.14;py+=Math.abs(Math.sin(p))*.08;}
   else if(k===3){ry+=p*2.6;}
   else if(k===4){py+=Math.abs(Math.sin(p*2.2))*.32;}
   else{rz=Math.sin(p*1.3)*.18;ry+=Math.sin(p)*.35;}
  }
  lobbyChar.g.rotation.set(rx,ry,rz);lobbyChar.g.position.y=py;
 }if(lobbyPet){lobbyPet.position.y=Math.abs(Math.sin(now/420))*.07;lobbyPet.rotation.y=-.35+lobbyYaw*.5;}cam.position.set(0,1.4,4.7);cam.lookAt(0,1.05,0);ren.render(scene,cam);
 }
}
/* start after every script has loaded (over a real network a frame can fire while later files are still downloading) */
if(document.readyState==='complete')requestAnimationFrame(loop);else window.addEventListener('load',function(){requestAnimationFrame(loop);});
