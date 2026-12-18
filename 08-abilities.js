/* BANGLA FIRE · js/game/08-abilities.js
 * Skills, grenades, gear, emotes and other player actions.
 * Classic script (shared global scope, loaded in order from index.html).
 * Declares: useSkill(), magCap, reload(), swap(), heal(), inhale(), placeMine(), throwFrost(), throwFlash(), useMelter(), useFlare(), usePlate(), useAdren(), useEmp(), useHook(), useRadar(), QCHAT, qcIdx, useQChat(), useDome(), throwDecoy(), melee(), useZip(), placeBonfire(), openArsenal(), toggleVend(), crouch(), throwGren(), throwSmoke(), botGren() …
 */
function useSkill(){if(state!=='play'||me.dead||me.down||me.onPlane||me.y>.05||me.skCd>0)return;const H=HEROES[sv.hero];
 if(H.sk==='RUSH'){me.dash=3;me.dm=1.3;}else if(H.sk==='DASH'){me.dash=2.5;me.dm=1.8;}
 else if(H.sk==='SHIELD'){me.armor=Math.min(100,me.armor+50);}
 else if(H.sk==='PULSE'){me.hp=Math.min(me.maxhp,me.hp+45);}
 else if(H.sk==='FORT'){for(const[ox,oz,ax]of[[0,3,1],[0,-3,1],[3,0,0],[-3,0,0]])wallAt(me.x+ox,me.z+oz,ax);}else if(H.sk==='BEAT'){me.aura=8;say('🎵 DJ ALOK BEAT! +HP/s & Speed');}else if(H.sk==='SWIFT'){me.dash=4;me.dm=1.6;}else if(H.sk==='MASTER'){me.ep=Math.min(me.maxep,me.ep+60);me.hp=Math.min(me.maxhp,me.hp+35);}else if(H.sk==='RIPTIDE'){me.hp=Math.min(me.maxhp,me.hp+35);for(let i=walls.length-1;i>=0;i--)if(Math.hypot(walls[i].x-me.x,walls[i].z-me.z)<18){scene.remove(walls[i].m);walls.splice(i,1);}say('🌊 RIPTIDE! Gloo Walls shattered');}else if(H.sk==='BUSH'){me.bush=6;say('🌿 WUKONG BUSH! Stealth active');}else if(H.sk==='BUSHIDO'){me.fury=6;say('⚔ BUSHIDO! +35% Damage');}else if(H.sk==='REBEL'){me.dash=1.5;me.dm=2.4;}else if(H.sk==='TIME'){useDome();me.dash=3;me.dm=1.2;}else if(H.sk==='TRACING'){uav.active=8;say('📡 CLU TRACING! Enemies revealed');}else if(H.sk==='PARTY'){me.dash=3;me.dm=1.25;me.fury=3;}else if(H.sk==='GLUTTONY'){me.hp=Math.min(me.maxhp,me.hp+40);me.ep=Math.min(me.maxep,me.ep+40);}else if(H.sk==='EYE'){uav.active=6;say('👁 MOCO EYE! Targets marked');}else if(H.sk==='SHARP'){me.fury=5;say('🎯 LAURA SHARP! +35% DMG');}else if(H.sk==='DEAD'){me.sil=true;me.fury=4;say('🔇 RAFAEL SILENT! Silencer + DMG');}else if(H.sk==='GRAFFITI'){me.armor=Math.min(me.armorMax,me.armor+60);say('🎨 STEFFIE! +60 Armor');}else if(H.sk==='THRILL'){const conv=Math.min(me.ep,60);me.ep-=conv;me.hp=Math.min(me.maxhp,me.hp+conv+25);}else if(H.sk==='RECYCLE'){me.armor=Math.min(me.armorMax,me.armor+45);me.hlm=Math.min(me.hlmMax,me.hlm+45);}else if(H.sk==='NUTTY'){me.dash=4;me.dm=1.45;}else if(H.sk==='GANGSTER'){me.maxhp=Math.max(me.maxhp,140);me.hp=Math.min(me.maxhp,me.hp+35);}else if(H.sk==='SLAYER'){me.ep=Math.min(me.maxep,me.ep+80);}else if(H.sk==='AGILITY'){me.dash=3.5;me.dm=1.35;}else if(H.sk==='EXPERT'){me.ammo=magCap(me.gun);say('🔫 NIKITA! Instant Reload');}else if(H.sk==='MUAY'){me.fury=6;me.dash=2.5;me.dm=1.3;}else if(H.sk==='RAIDS'){me.hp=Math.min(me.maxhp,me.hp+50);}else if(H.sk==='HEALSONG'){me.aura=7;say('🎶 KAPELLA! Healing Song');}
 me.skCd=H.cd*(sv.pet===11?.9:1);say(H.sk+'!');snd(520,.15,.12,'triangle');}
const magCap=g=>Math.round(GUNS[g].mag*(me&&me.ext?1.35:1));
function reload(){
 if(state!=='play'||me.down||me.rel>0||me.ammo>=magCap(me.gun))return;
 if(me.spare<=0)return say('Out of ammo! Find a yellow box');
 me.rel=1.4;say('Reloading...');
}
function swap(){
 if(state!=='play'||me.down)return;
 if(me.inv[1]===null)return say('Pick up another gun from a yellow box');
 me.mags[me.gun]=me.ammo;me.gun=me.gun===me.inv[0]?me.inv[1]:me.inv[0];me.ammo=me.mags[me.gun];me.rel=0;me.cd=.3;
}
function heal(){
 if(state!=='play'||me.down||me.healing>0)return;
 if(!me.med)return say('No medkit');
 if(me.hp>=me.maxhp)return say('HP is full');
 me.healing=2;say('Healing...');
}
function inhale(){
 if(state!=='play'||me.dead||me.down||me.onPlane)return;
 if(!(me.inh>0))return say('No inhalers left!');
 if(me.hp>=me.maxhp&&me.ep>=me.maxep)return say('HP & EP are full');
 me.inh--;me.hp=Math.min(me.maxhp,me.hp+25);me.ep=Math.min(me.maxep,me.ep+25);say('💨 Inhaler: +25 HP & +25 EP');snd(660,.12,.14,'sine');
}
function placeMine(){
 if(state!=='play'||me.dead||me.down||me.car||me.onPlane||me.y>.2)return;
 if(!(me.mines>0))return say('No landmines left!');
 me.mines--;const gm=new T.Group(),d=new T.Mesh(new T.CylinderGeometry(.35,.38,.1,10),mat(0x365314));d.position.y=.05;gm.add(d);const rd=new T.Mesh(new T.SphereGeometry(.08,6,4),mat(0xef4444));rd.position.y=.12;gm.add(rd);gm.position.set(me.x,0,me.z);scene.add(gm);mines.push({x:me.x,z:me.z,o:me,m:gm});say('💣 Landmine planted!');snd(220,.08,.12,'square');
}
function throwFrost(){if(state!=='play'||me.dead||me.down||me.car||me.onPlane||me.y>.05||gcd>0||!(me.frz>0))return;
 me.frz--;gcd=.6;me.emo=null;me.kick=1;const look=new T.Vector3();cam.getWorldDirection(look);
 const m=new T.Mesh(new T.SphereGeometry(.14,8,6),mat(0x67e8f9));scene.add(m);
 grens.push({m,o:me,frost:1,x:me.x,y:me.y+1.6,z:me.z,vx:look.x*15,vy:look.y*15+4,vz:look.z*15,t:0});snd(420,.08,.1,'sine');}
function throwFlash(){if(state!=='play'||me.dead||me.down||me.car||me.onPlane||me.y>.05||gcd>0||!(me.fls>0))return;
 me.fls--;gcd=.6;me.emo=null;me.kick=1;const look=new T.Vector3();cam.getWorldDirection(look);
 const m=new T.Mesh(new T.SphereGeometry(.14,8,6),mat(0xfef08a));scene.add(m);
 grens.push({m,o:me,flash:1,x:me.x,y:me.y+1.6,z:me.z,vx:look.x*15,vy:look.y*15+4,vz:look.z*15,t:0});snd(340,.08,.1,'square');}
function useMelter(){if(state!=='play'||me.dead||me.down||me.car||me.onPlane)return;if(!(me.mlt>0))return say('No Gloo Melters left!');me.mlt--;let hitW=0;for(let i=walls.length-1;i>=0;i--)if(Math.hypot(walls[i].x-me.x,walls[i].z-me.z)<12){scene.remove(walls[i].m);walls.splice(i,1);hitW++;}for(const c of chars)if(!c.dead&&c.team!==me.team&&Math.hypot(c.x-me.x,c.z-me.z)<10)hurt(c,25,me);say('🧪 GLOO MELTER! '+hitW+' walls melted');snd(420,.2,.16,'sawtooth');}
function useFlare(){if(state!=='play'||me.dead||me.down||me.car||me.onPlane)return;if(!(me.flr>0))return say('No Airdrop Flares left!');me.flr--;drop('gun',me.x+2,me.z);drop('arm',me.x-2,me.z);drop('hlm',me.x,me.z+2);drop('chip',me.x,me.z-2);say('📡 AIRDROP FLARE! Supply drop arrived!');snd(880,.3,.2,'triangle');}
function usePlate(){if(state!=='play'||me.dead||me.down||me.onPlane)return;if(!(me.plt>0))return say('No Armor Plates left!');if(!me.armorLv){me.armorLv=1;me.armorMax=60;}if(me.armor>=me.armorMax)return say('Vest is already full!');me.plt--;me.armor=Math.min(me.armorMax,me.armor+50);say('🛡 Armor Plate applied!');snd(620,.15,.15,'triangle');}
function useAdren(){if(state!=='play'||me.dead||me.down||me.onPlane)return;if(!(me.adr>0))return say('No Adrenaline Syringes!');me.adr--;me.ep=Math.min(me.maxep,me.ep+100);me.dash=5;me.dm=1.25;say('💉 ADRENALINE! +100 EP & +25% Speed');snd(720,.2,.18,'sine');}
function useEmp(){if(state!=='play'||me.dead||me.down||me.car||me.onPlane)return;if(!(me.emp>0))return say('No EMP Grenades!');me.emp--;for(let i=domes.length-1;i>=0;i--)if(Math.hypot(domes[i].x-me.x,domes[i].z-me.z)<18){scene.remove(domes[i].m);domes.splice(i,1);}for(const c of chars)if(!c.dead&&c.team!==me.team&&Math.hypot(c.x-me.x,c.z-me.z)<12){c.armor=Math.max(0,c.armor-40);hurt(c,20,me);}say('⚡ EMP BLAST! Shields & Domes disabled');snd(260,.25,.2,'sawtooth');}
function useHook(){if(state!=='play'||me.dead||me.down||me.car||me.onPlane||me.hookCd>0)return;me.hookCd=12;const fx=Math.sin(yaw),fz=Math.cos(yaw);me.x+=fx*14;me.z+=fz*14;me.y=Math.max(me.y,3);me.vy=6;say('🪝 GRAPPLE HOOK!');snd(820,.14,.15,'triangle');}
function useRadar(){if(state!=='play'||me.dead||me.down||me.onPlane||me.radCd>0)return;me.radCd=25;uav.active=Math.max(uav.active,7);say('📡 PORTABLE RADAR! Enemies pinged 7s');snd(960,.18,.16,'sine');}
const QCHAT=['Enemy Spotted!','Need Medkit!','Rush Together!','Fall Back!','Get to Safe Zone!','Booyah Incoming!','Nice Shot!','Watch Out!','Need Ammo!','Follow Me!'];let qcIdx=0;
function useQChat(){if(state!=='play')return;const msg=QCHAT[qcIdx++%QCHAT.length];say('📻 ['+sv.name+']: '+msg);snd(660,.08,.1,'sine');}
function useDome(){if(state!=='play'||me.dead||me.down||me.car||me.onPlane||me.domeCd>0)return;
 me.domeCd=28;const sm=new T.Mesh(new T.SphereGeometry(3.2,20,14),new T.MeshBasicMaterial({color:0x22d3ee,transparent:true,opacity:.26,side:T.DoubleSide,depthWrite:false}));sm.position.set(me.x,1.2,me.z);scene.add(sm);domes.push({x:me.x,z:me.z,r:3.1,team:me.team,t:6,m:sm});say('🔵 CHRONO SHIELD DOME!');snd(580,.25,.18,'sine');}
function throwDecoy(){if(state!=='play'||me.dead||me.down||me.car||me.onPlane||me.y>.05||gcd>0||!(me.dec>0))return;
 me.dec--;gcd=.6;me.emo=null;me.kick=1;const look=new T.Vector3();cam.getWorldDirection(look);
 const m=new T.Mesh(new T.SphereGeometry(.14,8,6),mat(0xc084fc));scene.add(m);
 grens.push({m,o:me,decoy:1,x:me.x,y:me.y+1.6,z:me.z,vx:look.x*14,vy:look.y*14+4,vz:look.z*14,t:0});snd(380,.08,.1,'triangle');}
function melee(){if(state!=='play'||me.dead||me.down||me.car||me.onPlane||me.cd>0)return;
 me.cd=.45;me.kick=1;snd(1900,.13,.16,'sawtooth');setTimeout(()=>snd(920,.16,.14,'triangle'),45);
 const sfx=$('slashFx');if(sfx){sfx.classList.remove('go');void sfx.offsetWidth;sfx.classList.add('go');}
 const arc=new T.Mesh(new T.RingGeometry(.85,1.5,24,1,0,Math.PI*1.15),new T.MeshBasicMaterial({color:0xfde047,side:T.DoubleSide,transparent:true,opacity:.9}));
 arc.position.set(me.x+Math.sin(yaw)*.9,me.y+1.25,me.z+Math.cos(yaw)*.9);arc.rotation.set(Math.PI/2+.35,yaw,.45);scene.add(arc);
 let st=0;const siv=setInterval(()=>{st+=.016;arc.rotation.z+=.38;arc.scale.setScalar(1+st*1.4);arc.material.opacity=Math.max(0,.9-st*3.8);if(st>=.24){clearInterval(siv);scene.remove(arc);arc.geometry.dispose();arc.material.dispose();}},16);const fx=Math.sin(yaw),fz=Math.cos(yaw),dash=me.run;if(dash)move(me,fx*3,fz*3);let hit=false;
 for(const k of chars){if(k===me||k.dead||k.team===me.team)continue;const dx=k.x-me.x,dz=k.z-me.z,d=Math.hypot(dx,dz);if(d<(dash?3.4:2.8)&&(dx*fx+dz*fz)/(d||1)>.15){hurt(k,dash?85:65,me);puff(k.x,k.y+1.2,k.z,0xfacc15,7);hit=true;}}
 if(hit)say(dash?'⚔️ DASH SLASH!':'🍳 PAN SMASH!');}
function useZip(){if(state!=='play'||me.dead||me.down||me.car||me.onPlane||me.zip)return;for(const z of zips){if(Math.hypot(z.x1-me.x,z.z1-me.z)<3.5){me.zip={sx:z.x1,sz:z.z1,ex:z.x2,ez:z.z2,t:0,dur:Math.max(1.5,Math.hypot(z.x2-z.x1,z.z2-z.z1)/24)};say('🧗 Ziplining!');snd(420,.2,.14,'triangle');return;}if(Math.hypot(z.x2-me.x,z.z2-me.z)<3.5){me.zip={sx:z.x2,sz:z.z2,ex:z.x1,ez:z.z1,t:0,dur:Math.max(1.5,Math.hypot(z.x2-z.x1,z.z2-z.z1)/24)};say('🧗 Ziplining!');snd(420,.2,.14,'triangle');return;}}}
function placeBonfire(){if(state!=='play'||me.dead||me.down||me.car||me.onPlane||me.y>.2)return;if(!(me.bon>0))return say('No Bonfires left!');me.bon--;const bm=new T.Group();box(bm,.7,.18,.2,0x78350f,0,.09,0);box(bm,.2,.18,.7,0x78350f,0,.09,0);const fl=new T.Mesh(new T.ConeGeometry(.32,.8,7),new T.MeshBasicMaterial({color:0xf97316,transparent:true,opacity:.9}));fl.position.y=.5;bm.add(fl);bm.position.set(me.x,0,me.z);scene.add(bm);bonfires.push({x:me.x,z:me.z,t:10,m:bm,fl});say('🔥 Bonfire lit! (+HP & +EP nearby)');snd(280,.15,.14,'sine');}
function openArsenal(){if(state!=='play'||me.dead||me.down||me.car)return;const a=arsenals.find(q=>!q.open&&Math.hypot(q.x-me.x,q.z-me.z)<4.5);if(!a)return;if(!(me.keys>0))return say('Need an Arsenal Key! (Find or buy in Shop)');me.keys--;a.open=true;a.m.scale.y=.35;giveGun(6);me.spare+=120;me.armorLv=3;me.armorMax=130;me.armor=130;me.sil=true;me.ext=true;me.med=Math.min(5,me.med+2);me.walls+=3;me.tok=(me.tok||0)+200;say('🔓 ARSENAL UNLOCKED! LMG + Lv.3 Vest + Attachments!');snd(740,.22,.22,'triangle');}
function toggleVend(){
 if(state!=='play'||me.dead)return;const vb=$('vbox');if(vb.style.display==='flex'){vb.style.display='none';return;}
 if(!vends.some(v=>Math.hypot(v.x-me.x,v.z-me.z)<4))return;
 $('vtok').textContent='🪙 '+(me.tok||0)+' FF Tokens';vb.style.display='flex';
}
function crouch(){if(state==='play'&&!me.down&&!me.car&&me.y===0)me.crouch=!me.crouch;}
function throwGren(){if(state!=='play'||me.dead||me.down||me.car||me.onPlane||me.y>.05||gcd>0||me.gren<=0)return;
 me.gren--;gcd=.7;me.emo=null;me.kick=1;const look=new T.Vector3();cam.getWorldDirection(look);
 const m=new T.Mesh(new T.SphereGeometry(.14,8,6),mat(0x2f4a2a));m.castShadow=true;scene.add(m);
 grens.push({m,o:me,x:me.x,y:me.y+1.6,z:me.z,vx:look.x*15,vy:look.y*15+4.5,vz:look.z*15,t:0});snd(300,.08,.1,'square');}
function throwSmoke(){if(state!=='play'||me.dead||me.down||me.car||me.onPlane||me.y>.05||gcd>0||!(me.smk>0))return;
 me.smk--;gcd=.7;me.emo=null;me.kick=1;const look=new T.Vector3();cam.getWorldDirection(look);
 const m=new T.Mesh(new T.SphereGeometry(.14,8,6),mat(0xbfc5cc));scene.add(m);
 grens.push({m,o:me,smoke:1,x:me.x,y:me.y+1.6,z:me.z,vx:look.x*13,vy:look.y*13+4,vz:look.z*13,t:0});snd(260,.08,.1,'square');}
function botGren(b,t){const dx=t.x-b.x,dz=t.z-b.z,d=Math.hypot(dx,dz),ft=Math.max(.7,d/14),m=new T.Mesh(new T.SphereGeometry(.14,8,6),mat(0x2f4a2a));scene.add(m);grens.push({m,o:b,x:b.x,y:b.y+1.5,z:b.z,vx:dx/ft,vz:dz/ft,vy:(-1.5+9*ft*ft)/ft,t:0});b.kick=1;}
function stepGren(dt){gcd=Math.max(0,gcd-dt);if(me.skCd>0)me.skCd-=dt;if(me.domeCd>0)me.domeCd-=dt;if(me.hookCd>0)me.hookCd-=dt;if(me.radCd>0)me.radCd-=dt;if(me.dash>0)me.dash-=dt;
 for(let i=grens.length-1;i>=0;i--){const g=grens[i];g.t+=dt;g.vy-=18*dt;g.x+=g.vx*dt;g.y+=g.vy*dt;g.z+=g.vz*dt;
  if(g.y<.15){g.y=.15;g.vy*=-.35;g.vx*=.6;g.vz*=.6;if(Math.abs(g.vy)<1)g.vy=0;}
  if(solids.some(s2=>!s2.water&&g.x>s2.x0&&g.x<s2.x1&&g.z>s2.z0&&g.z<s2.z1&&g.y<(s2.h===undefined?3:s2.h))){g.x-=g.vx*dt;g.z-=g.vz*dt;g.vx*=-.4;g.vz*=-.4;}
  g.m.position.set(g.x,g.y,g.z);
  if(g.decoy&&g.t>1.1){scene.remove(g.m);grens.splice(i,1);const dm=new T.Group();box(dm,.55,1.1,.35,0xc084fc,0,1.15,0);box(dm,.35,.35,.35,0xe9d5ff,0,1.9,0);box(dm,.45,.6,.3,0x7e22ce,0,.3,0);dm.position.set(g.x,0,g.z);scene.add(dm);decoys.push({x:g.x,z:g.z,y:0,team:g.o.team,t:8,m:dm,dead:false});say('🎭 Decoy deployed!');continue;}
  if(g.frost&&g.t>1.4){scene.remove(g.m);grens.splice(i,1);const fm=new T.Mesh(new T.CylinderGeometry(5,5,.15,24),new T.MeshBasicMaterial({color:0x67e8f9,transparent:true,opacity:.45,depthWrite:false}));fm.position.set(g.x,.08,g.z);scene.add(fm);frosts.push({x:g.x,z:g.z,r:5,t:8,o:g.o,m:fm});snd(520,.3,.18,'sine');say('❄️ Frost Zone!');continue;}
  if(g.flash&&g.t>1.5){scene.remove(g.m);grens.splice(i,1);const f=new T.Mesh(new T.SphereGeometry(1,12,8),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.95,depthWrite:false}));f.position.set(g.x,g.y+.5,g.z);scene.add(f);expl.push({m:f,t:0});snd(1600,.35,.22,'sine');for(const k of chars){if(k===me||k.dead||k.team===g.o.team)continue;if(Math.hypot(k.x-g.x,k.z-g.z)<10)k.stun=3.5;}if(Math.hypot(me.x-g.x,me.z-g.z)<5)$('flscr').style.opacity=.85;say('⚡ FLASHBANG!');continue;}
  if(g.smoke&&g.t>1.4){scene.remove(g.m);grens.splice(i,1);const sm=new T.Mesh(new T.SphereGeometry(1,16,12),new T.MeshBasicMaterial({color:0xd5dae0,transparent:true,opacity:.92,depthWrite:false}));sm.position.set(g.x,2.2,g.z);sm.scale.setScalar(.5);scene.add(sm);smokes.push({x:g.x,z:g.z,r:5.5,t:13,m:sm,a:0});snd(120,.5,.2,'sawtooth');say('Smoke deployed');continue;}
  if(g.t>2.2&&!g.smoke){scene.remove(g.m);grens.splice(i,1);
   const f=new T.Mesh(new T.SphereGeometry(1,14,10),new T.MeshBasicMaterial({color:0xff9a2e,transparent:true,opacity:.85,depthWrite:false}));f.position.set(g.x,g.y+.5,g.z);scene.add(f);expl.push({m:f,t:0});
   puff(g.x,g.y+.5,g.z,0xffb347,14);puff(g.x,g.y+.5,g.z,0x555555,14);snd(70,.6,.35,'sawtooth');
   for(const c of chars){if(c.dead)continue;const d=Math.hypot(c.x-g.x,(c.y+1)-g.y,c.z-g.z);if(d<8){let dm=95*(1-d/8);if(c===g.o)dm*=.5;hurt(c,dm,g.o||me);}}
   if(Math.hypot(me.x-g.x,me.z-g.z)<14){me.shake=.5;}}}
 for(let i=smokes.length-1;i>=0;i--){const q=smokes[i];q.t-=dt;q.a+=dt;q.m.scale.setScalar(Math.min(q.r,.5+q.a*7));q.m.scale.y=Math.min(q.r*.8,.5+q.a*6);q.m.material.opacity=Math.min(.92,q.t*.4);if(q.t<=0){scene.remove(q.m);q.m.geometry.dispose();q.m.material.dispose();smokes.splice(i,1);}}
 for(let i=frosts.length-1;i>=0;i--){const fr=frosts[i];fr.t-=dt;fr.m.material.opacity=Math.min(.45,fr.t*.15);for(const k of chars){if(k.dead||k.team===fr.o.team)continue;if(Math.hypot(k.x-fr.x,k.z-fr.z)<fr.r){k.chill=Math.max(k.chill||0,.4);hurt(k,6*dt,fr.o);}}if(fr.t<=0){scene.remove(fr.m);frosts.splice(i,1);}}
 for(let i=expl.length-1;i>=0;i--){const e=expl[i];e.t+=dt;e.m.scale.setScalar(.5+e.t*14);e.m.material.opacity=Math.max(0,.85-e.t*2.2);if(e.t>.4){scene.remove(e.m);expl.splice(i,1);}}}
function setPause(on){if(on){if(state!=='play')return;state='pause';firing=false;$('pause').style.display='flex';$('pq').textContent='QUIT MATCH';$('pq')._c=0;}else if(state==='pause'){state='play';$('pause').style.display='none';}}
let emoK=0;function emote(){if(state!=='play'||me.dead||me.down||me.car||me.y>.05||me.onPlane)return;me.emo={t:0,k:emoK%6};say(['Dance!','Bow','Flex','Spin!','Victory hop','Shy sway'][emoK%6]);emoK++;}
