/* BANGLA FIRE · js/game/05-match.js
 * Match start, team placement, Clash Squad rounds.
 * Classic script (shared global scope, loaded in order from index.html).
 * Declares: start(), placeTeams(), newRound(), clashEnd()
 */
function start(){
 $('qcp').classList.remove('on');
 document.querySelectorAll('.am').forEach(e=>e.remove());
 cs=(sv.mode===3||sv.mode===4)?{r:1,a:0,b:0,brk:0,t:0,w:sv.mode===4?3:4}:null;
 applyGfx();world();time=0;airs=[];airT=20;revPts=[];if(!cs&&sv.mode!==6){for(let ri=0;ri<3;ri++){const a=ri*2.09+.4,d=28+ri*14,rx=Math.cos(a)*d,rz=Math.sin(a)*d;const rg=new T.Mesh(new T.RingGeometry(2.2,2.7,24),new T.MeshBasicMaterial({color:0x22c55e,side:T.DoubleSide,transparent:true,opacity:.75}));rg.rotation.x=-Math.PI/2;rg.position.set(rx,.06,rz);scene.add(rg);revPts.push({x:rx,z:rz,m:rg,prog:0,cd:0});}}dns=[];parts=[];corpses=[];
 me=makeChar(...spot(),OUTFITS[sv.color],sv.name,sv.head||0,sv.gs||0,sv.st||0,sv.face||0);
 me.y=cs?0:45;me.inv=[0,null];me.mags=Array(100).fill(0);me.mags[0]=12;me.plt=2;me.adr=1;me.emp=1;me.radCd=0;me.hookCd=0;me.combo=0;me.comboT=0;me.spare=90;me.med=1;me.walls=4;me.kills=0;me.shots=0;me.hits=0;me.far=0;me.healing=0;me.road=0;me.team=0;me.dmg=0;me.hsn=0;me.armor=0;me.armorMax=100;me.armorLv=0;me.hlm=0;me.hlmMax=100;me.hlmLv=0;me.ep=0;me.maxep=200;me.inh=2;me.mines=1;me.fls=2;me.srev=1;me.selfRv=false;me.keys=0;me.zip=null;me.bon=1;me.frz=2;me.dec=2;me.mlt=1;me.flr=1;me.domeCd=0;me.gunLv=0;me.bounty=null;me.tok=200;me.sil=false;me.ext=false;me.muz=false;me.grp=false;me.stk=false;me.aura=0;me.bush=0;me.fury=0;me.wagT=35;me.lastPoi='';uav={t:45,active:0};dz={t:55,active:0,x:0,z:0,r:28,bt:0};firstBlood=false;window.POIS=[{n:'Clock Tower',x:0,z:0},{n:'Peak',x:55,z:-60},{n:'Factory',x:-75,z:55},{n:'Pochinok',x:-60,z:-70},{n:'Bimasakti',x:70,z:50},{n:'Mill',x:95,z:-15},{n:'Shipyard',x:-95,z:-10},{n:'Observatory',x:10,z:95},{n:'Katulistiwa',x:-30,z:25},{n:'Mars Electric',x:30,z:95},{n:'Sentosa',x:110,z:95},{n:'Cape Town',x:115,z:15},{n:'Kota Tua',x:85,z:-85},{n:'Keraton',x:25,z:-95},{n:'Graveyard',x:-85,z:-45},{n:'Bullseye',x:-110,z:-90},{n:'Rim Nam Village',x:-110,z:40},{n:'Hangar',x:-35,z:-25},{n:'Plantation',x:40,z:-20},{n:'Riverside',x:15,z:-45},{n:'Forge',x:-50,z:85},{n:'Lumber Mill',x:-15,z:-110},{n:'Moathouse',x:-105,z:80},{n:'Crossroads',x:45,z:20},{n:'Ski Lodge',x:75,z:-115},{n:'Central',x:0,z:-15},{n:'Bayfront',x:-120,z:15},{n:'Campsite',x:115,z:-55},{n:'Refinery',x:-65,z:105},{n:'Outpost',x:80,z:110}];for(let i=31;i<=100;i++){const a=i*2.399,d=35+(i%7)*14;POIS.push({n:'Sector '+i,x:Math.round(Math.cos(a)*d),z:Math.round(Math.sin(a)*d)});}const hp2=POIS[Math.floor(R()*POIS.length)];window.hotZone={x:hp2.x,z:hp2.z,r:32};if(!cs){box(scene,5.2,13,5.2,0x94a3b8,0,6.5,0);box(scene,5.6,1.2,5.6,0x7f1d1d,0,13.5,0);box(scene,3.2,4,3.2,0x475569,0,16,0);box(scene,1.8,1.8,.2,0xfde047,0,10.5,2.65);box(scene,1.8,1.8,.2,0xfde047,0,10.5,-2.65);solid(0,0,5.2,5.2,14);box(scene,12,6,9,0x64748b,55,3,-60);box(scene,13,1,10,0x991b1b,55,6.5,-60);solid(55,-60,12,9,7);box(scene,16,8,11,0x334155,-75,4,55);box(scene,16.5,.8,11.5,0xf59e0b,-75,8.4,55);solid(-75,55,16,11,9);box(scene,4,16,4,0x1e293b,70,8,50);box(scene,4.4,.5,4.4,0x38bdf8,70,16.2,50);solid(70,50,4,4,16);for(let ci=0;ci<4;ci++){const cx=-95+(ci%2)*6,cz=-10+Math.floor(ci/2)*8;box(scene,4.5,2.8,2.6,[0xdc2626,0x2563eb,0x16a34a,0xeab308][ci],cx,1.4,cz);solid(cx,cz,4.5,2.6,3);}for(let i=0;i<14;i++){const a=R()*6.28,d=R()*26;drop(['gun','arm','hlm','att','chip','tok'][i%6],hotZone.x+Math.cos(a)*d,hotZone.z+Math.sin(a)*d);}for(let i=0;i<10;i++)drop('hlm',rnd(-120,120),rnd(-120,120));}me.crouch=false;$('vbox').style.display='none';if(sv.mode===5){me.tok=500;me.walls+=6;me.med=4;say('🧟 ZOMBIE HUNT! Survive the rush!');}if(sv.mode===6){giveGun(9);giveGun(7);me.spare=999;me.walls=20;me.armorLv=3;me.armorMax=130;me.armor=130;me.onPlane=false;me.y=0;say('🎯 TRAINING GROUND! Practice your aim!');
 for(let ti=0;ti<6;ti++){const tx=me.x-15+ti*6,tz=me.z+16;const tb=makeChar(tx,tz,0xef4444,'Target '+(ti+1),0,0,0,0);tb.team=9;tb.maxhp=150;tb.hp=150;tb.isTarget=1;tb.y=0;}
 }if(sv.mode===7){me.maxhp=200;me.hp=200;me.spd*=1.35;for(const k of chars)if(k.g&&k.g.children[0]){k.g.children[0].scale.set(1.15,1.25,1.15);}say('🤪 BIG HEAD CHAOS! 200 HP & Turbo!');}if(sv.mode===5){for(const k of chars)if(k!==me)k.spd=(k.spd||1)*1.28;}
 const pSet=new Set((sv.sk3||[1,2,3]).map(x=>x%7));
 if(pSet.has(0))me.spd*=1.12;
 if(pSet.has(6)){me.maxhp+=35;me.hp=me.maxhp;}
 me._pSet=pSet;
 const lo=sv.loadout||0;
 if(lo===1){me.armor=Math.min(me.armorMax||100,(me.armor||0)+50);say('🛡 Armor Crate: +50 Armor!');}
 else if(lo===2){me.med=Math.min(5,me.med+2);me.walls+=2;say('📦 Supply Crate: +2 Medkits & +2 Gloo!');}
 else if(lo===3&&!cs){uav.active=12;say('📡 Scanner Active: Enemies revealed 12s!');}
 applyHudPos();

 const H=HEROES[sv.hero];me.maxhp=H.hp||100;me.hp=me.maxhp;me.spd=(H.spd||1)*(sv.pet===1?1.06:1);me.dr=sv.pet===3?.92:1;me.lht=-99;me.healAmt=H.heal||60;me.wlife=H.wlife||25;me.walls+=H.walls||0;
 for(const q of smokes){scene.remove(q.m);}smokes=[];me.smk=2;mkPet();me.med+=sv.pk.med;me.walls+=sv.pk.wall;me.spare+=sv.pk.ammo;me.gren=3+(sv.pk.gren||0);me.skCd=8;me.dash=0;grens=[];expl=[];gcd=0;sv.pk={med:0,wall:0,ammo:0,gren:0};
 const sg=[sv.own.rifle?1:-1,sv.own.sniper?3:-1].filter(g=>g>=0);
 if(sg.length){me.inv=[sg[0],sg.length>1?sg[1]:null];me.gun=sg[0];for(const g of sg)me.mags[g]=GUNS[g].mag;me.ammo=me.mags[me.gun];}
 save();
 {const o=[[3,1],[-3,1],[1,3],[1,-3]].find(([a,b])=>free(me.x+a,me.z+b,1))||[3,1];makeJeep(me.x+o[0],me.z+o[1]);}for(let i=0;i<12;i++)makeJeep(...spot(),i%4);
 {const ch=new T.Group(),can=new T.Mesh(new T.SphereGeometry(2.4,18,8,0,Math.PI*2,0,Math.PI/2),new T.MeshLambertMaterial({color:0xff6a1a,side:T.DoubleSide}));can.position.y=4.6;can.scale.y=.8;ch.add(can);
  const st=new T.Mesh(new T.TorusGeometry(2.0,.07,6,24),mat(0xffffff));st.rotation.x=Math.PI/2;st.position.y=5.2;ch.add(st);
  for(let k=0;k<6;k++){const a=k*1.047,q=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(Math.cos(a)*2.3,4.6,Math.sin(a)*2.3),new T.Vector3(0,2.1,0)]),new T.LineBasicMaterial({color:0xffffff}));ch.add(q);}
  me.g.add(ch);me.chute=ch;}
 const names=['Rakib','Sakib','Nila','Tanvir','Mim','Arif','Joy','Ritu','Sabbir','Rana','Shuvo','Tuli','Fahim','Nayeem','Puja','Hasib','Lamia','Rifat','Sumon','Anik','Dipu','Samia','Rony','Tonmoy','Orin','Nabil','Kabir','Sadia'];names.sort(()=>R()-.5);const TG=['','','ZS','PRO','BD','X','KING','','ACE'];
 const ts=[1,2,4,4,1,1,1,1][sv.mode];
 names.slice(0,cs?(sv.mode===4?1:7):(sv.mode===1||sv.mode===2)?19:20).forEach((n,i)=>{const team=Math.floor((i+1)/ts),ally=team===0;let x,z,k=0;
  do{if(ally){x=me.x+rnd(-6,6);z=me.z+rnd(-6,6);}else[x,z]=spot();k++;}while((ally?!free(x,z,1.5):Math.hypot(x-me.x,z-me.z)<35)&&k<60);
  const b=makeChar(x,z,ally?0x37d67a:[0x8e44ad,0x34495e,0xc0392b,0x2980b9][i%4],(ally?'':((tg)=>tg?'['+tg+'] ':'')(TG[Math.floor(R()*TG.length)]))+n+(ally?' (ally)':' (bot)'),i%6,0,i%4,(i*5+7)%24);
  b.team=team;b.ally=ally;
  b.gun=cs?1:i%5<2?0:i%5===4?2:1;b.ammo=GUNS[b.gun].mag;});
 if(!cs){const a=R()*6.28,dx=Math.cos(a),dz=Math.sin(a),off=rnd(-70,70),m=new T.Group(),B=(w,h,d,c,x,y,z)=>box(m,w,h,d,c,x,y,z);
  B(3,3,15,0xe8ecef,0,0,0);B(3.1,.5,5,0xc0392b,0,.5,-2);B(20,.4,3.4,0xd5dade,0,-.3,.5);B(8,.3,2.2,0xd5dade,0,.2,-7);B(.3,3,2.2,0xc0392b,0,1.8,-7.2);B(2.6,.9,2,0x6fa8c8,0,1,5.4);
  for(const sx of[-5,5]){const e=new T.Mesh(new T.CylinderGeometry(.8,.8,2.2,10),mat(0x555a60));e.rotation.x=Math.PI/2;e.position.set(sx,-.3,1.2);m.add(e);}
  const f=Math.atan2(dx,dz);m.rotation.y=f;scene.add(m);pl={m,dx,dz,sx:-dx*230-dz*off,sz:-dz*230+dx*off,t:0,f};me.onPlane=true;me.x=pl.sx;me.z=pl.sz;me.y=70;yaw=f;
 if(!cs&&sv.mode!==6){window.spawnT=8;me.onPlane=false;me.y=0;me.x=rnd(-8,8);me.z=rnd(-8,8);say('🏝️ SPAWN ISLAND! Warmup before boarding');}else{window.spawnT=0;say('Tap JUMP to leave the plane');}}
 if(cs){zone.r=sv.mode===4?50:85;zone.wait=1e9;zone.nx=zone.nz=0;zone.nr=zone.r;me.inv=[1,0];me.gun=1;me.mags[0]=12;me.mags[1]=GUNS[1].mag;me.ammo=GUNS[1].mag;me.spare=150;me.med=Math.max(me.med,2);me.onPlane=false;placeTeams();yaw=Math.PI/2;}
 scoped=false;state='play';wp=null;me.run=false;$('spr').classList.remove('on');$('menu').style.display='none';$('hud').style.display='block';$('feed').innerHTML='';
 say(cs?(sv.mode===4?'LONE WOLF':'CLASH SQUAD')+' - ROUND 1 - FIGHT!':'Tap JUMP to leave the plane');
 if(!sv.tut){sv.tut=1;save();const TT=['টিপ: বাঁ স্টিক দিয়ে চলো','টিপ: ডান পাশে সোয়াইপ করে চারদিকে দেখো','টিপ: ফায়ার চাপলে গুলি হয়, রিলোডে ম্যাগাজিন ভরে','টিপ: হলুদ বাক্সে অস্ত্র আছে, ওপর দিয়ে হেঁটে নাও','টিপ: নীল জোনের বৃত্তের ভেতরে থাকো'];TT.forEach((t,i)=>setTimeout(()=>{if(state==='play'&&time<60)say(t);},4500+i*3200));}
}
function placeTeams(){const idx=[0,0];for(const c of chars){const t=c.team===0?0:1,side=t?1:-1,k=idx[t]++;const D=sv.mode===4?20:38;let x=side*D,z=(k-1.5)*6,n=0;while(!free(x,z,1.5)&&n++<30){x=side*(D+rnd(-6,6));z=rnd(-14,14);}c.x=x;c.z=z;c.tx=x;c.tz=z;c.y=0;c.vy=0;c.face=side>0?-Math.PI/2:Math.PI/2;c.g.position.set(x,0,z);}}
function newRound(){if(!cs||state!=='play')return;cs.r++;cs.brk=0;cs.t=0;corpses.length=0;
 for(const c of chars){c.dead=false;c.down=false;c.rv=0;c.hp=c.maxhp||100;c.armor=0;c.target=null;c.healing=0;c.crouch=false;c.emo=null;c.car=null;c.rel=0;c.cd=0;c.g.visible=true;if(!c.g.parent)scene.add(c.g);c.body.rotation.x=0;c.body.position.y=0;c.ammo=GUNS[c.gun].mag;if(c===me){me.mags[me.inv[0]]=GUNS[me.inv[0]].mag;me.ammo=GUNS[me.gun].mag;me.spare=Math.max(me.spare,150);me.med=Math.max(me.med,2);me.kt=0;me.smk=Math.max(me.smk||0,2);}}
 placeTeams();yaw=Math.PI/2;me.lht=-99;say('ROUND '+cs.r+' - FIGHT!');snd(600,.2,.4,'square');}
function clashEnd(timeout){if(!cs||cs.brk||state!=='play')return;const a=chars.filter(k=>!k.dead&&k.team===0).length,b=chars.filter(k=>!k.dead&&k.team!==0).length;
 if(!timeout&&a>0&&b>0)return;const w=a>b?0:b>a?1:(timeout?1:0);if(w===0)cs.a++;else cs.b++;cs.brk=1;
 say((w===0?'🔥 BANGLA BOOYAH! ':'ROUND LOST. ')+cs.a+' - '+cs.b);
 if(cs.a>=cs.w||cs.b>=cs.w){setTimeout(()=>{if(state==='play')end(cs.a>=cs.w,cs.a>=cs.w?1:2);},1800);}else setTimeout(newRound,3000);}
