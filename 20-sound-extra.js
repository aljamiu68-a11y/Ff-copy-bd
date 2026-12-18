/* BANGLA FIRE · js/game/20-sound-extra.js
 * In-match sound pack: everything that used to be silent.
 * Reload / swap / dry-fire, jump / land / crouch, damage taken + low-HP heartbeat,
 * knocked / revive / death, gloo wall, medkit, vehicle engine, plane drone,
 * skydive wind, ambient wind + birds, scope, emote, enemy footsteps, match-start horn + countdown.
 * Classic script (shares the global scope). Loaded after 19-lobby-widgets.js.
 * Respects the in-game sound switch (sv.sound) and volume (sv.vol via master gain).
 * Everything is synthesized with Web Audio, no audio files.
 */
(function(){
 'use strict';
 const ok=()=>{try{return !!(ac&&master&&sv.sound&&ac.state==='running');}catch(e){return false;}};
 let nb=null;
 function nbuf(){if(!nb){nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}return nb;}
 function tone(f1,f2,dur,type,vol,delay){
  if(!ok())return;
  try{const t=ac.currentTime+(delay||0),o=ac.createOscillator(),g=ac.createGain();
   o.type=type||'sine';o.frequency.setValueAtTime(f1,t);if(f2&&f2!==f1)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
   o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.02);}catch(e){}
 }
 function noise(freq,dur,vol,delay,type,q){
  if(!ok())return;
  try{const t=ac.currentTime+(delay||0),s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();
   s.buffer=nbuf();s.loop=true;f.type=type||'lowpass';f.frequency.value=freq;if(q)f.Q.value=q;
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
   s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+dur+.02);}catch(e){}
 }

 /* ---------- one-shot sounds ---------- */
 const S={
  reloadStart(){noise(2600,.05,.14);tone(320,160,.06,'square',.07);noise(1800,.05,.1,.28);},
  reloadDone(){noise(3000,.05,.2);tone(520,260,.07,'square',.11);noise(2200,.04,.16,.09);tone(700,380,.05,'square',.08,.09);},
  swap(){noise(1800,.13,.08,0,'bandpass',1.2);tone(480,300,.05,'square',.07,.1);},
  dry(){tone(1800,1100,.035,'square',.07);noise(4200,.02,.09);},
  jump(){tone(250,520,.12,'sine',.1);noise(900,.09,.05);},
  land(k){k=Math.max(.15,Math.min(1,k||.4));noise(320,.14,.2*k);tone(130,60,.14,'sine',.2*k);},
  crouch(){tone(320,200,.05,'triangle',.07);noise(700,.05,.04);},
  wall(){noise(650,.28,.2);tone(190,95,.26,'sawtooth',.09);tone(1500,2300,.1,'sine',.05,.03);},
  healStart(){tone(440,660,.22,'sine',.09);tone(660,990,.22,'sine',.07,.18);},
  healDone(){[660,880,1100].forEach((f,i)=>tone(f,f*1.01,.18,'triangle',.12,i*.07));},
  hurt(d){const k=Math.max(.35,Math.min(1,(d||10)/30));noise(900,.12,.3*k);tone(150,70,.18,'sawtooth',.2*k);},
  heart(){tone(70,45,.1,'sine',.38);tone(62,40,.11,'sine',.3,.17);},
  down(){tone(220,50,.55,'sawtooth',.22);noise(500,.3,.2);},
  revive(){[440,660,880].forEach((f,i)=>tone(f,f*1.02,.16,'triangle',.13,i*.08));},
  dead(){[392,311,233,175].forEach((f,i)=>tone(f,f*.97,.28,'triangle',.16,i*.2));},
  carIn(){noise(700,.1,.2);tone(140,90,.1,'square',.1);tone(70,120,.4,'sawtooth',.07,.12);},
  carOut(){noise(700,.1,.18);tone(110,70,.12,'square',.08);},
  eject(){noise(1400,.6,.12,0,'bandpass',.8);},
  scope(on){tone(on?900:700,on?1300:480,.06,'triangle',.07);noise(2400,.04,.05);},
  emote(){[523,659,784,988].forEach((f,i)=>tone(f,f*1.01,.1,'triangle',.1,i*.06));},
  horn(){tone(220,220,.5,'sawtooth',.1);tone(277,277,.5,'sawtooth',.08);tone(330,330,.5,'sawtooth',.07);},
  tick(last){tone(last?1320:880,last?1320:880,last?.28:.09,'sine',.14);},
  bird(){const b=500+Math.random()*700;tone(b,b*1.6,.08,'sine',.035);tone(b*1.5,b*.9,.09,'sine',.03,.1);if(Math.random()<.6)tone(b*1.2,b*1.9,.07,'sine',.03,.22);},
  step(v){noise(480+Math.random()*160,.06,v);}
 };
 window.bfSfx=S;

 /* ---------- continuous loops (engine / plane / wind) ---------- */
 const L={};
 function loop(name,make){
  if(L[name])return L[name];
  if(!ok())return null;
  try{L[name]=make();}catch(e){L[name]=null;}
  return L[name];
 }
 function stopLoop(name){
  const l=L[name];if(!l)return;
  try{l.g.gain.setTargetAtTime(0,ac.currentTime,.08);const t=ac.currentTime+.4;l.nodes.forEach(n=>{try{n.stop(t);}catch(e){}});}catch(e){}
  L[name]=null;
 }
 function stopLoops(){Object.keys(L).forEach(stopLoop);}
 const mkEngine=()=>{const o=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o.frequency.value=50;f.type='lowpass';f.frequency.value=420;g.gain.value=0;o.connect(f);f.connect(g);g.connect(master);o.start();return{g,o,nodes:[o]};};
 const mkPlane=()=>{const o=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o.frequency.value=64;f.type='lowpass';f.frequency.value=220;g.gain.value=0;o.connect(f);f.connect(g);g.connect(master);o.start();return{g,o,nodes:[o]};};
 const mkWind=()=>{const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nbuf();s.loop=true;f.type='bandpass';f.frequency.value=520;f.Q.value=.5;g.gain.value=0;s.connect(f);f.connect(g);g.connect(master);s.start();return{g,s,f,nodes:[s]};};
 const setG=(l,v)=>{if(l)try{l.g.gain.setTargetAtTime(v,ac.currentTime,.12);}catch(e){}};

 /* ---------- wrap the existing action functions ---------- */
 const live=()=>{try{return state==='play'&&me&&!me.dead;}catch(e){return false;}};
 function wrap(name,fn){const orig=window[name];if(typeof orig!=='function')return;window[name]=function(){return fn(orig,this,arguments);};}
 wrap('reload',(o,t,a)=>{const m=me,r0=m?m.rel:0,ex=live()&&m.ammo<=0&&m.spare<=0;const r=o.apply(t,a);if(live()&&r0<=0&&m.rel>0)S.reloadStart();else if(ex)S.dry();return r;});
 wrap('swap',(o,t,a)=>{const g0=live()?me.gun:null;const r=o.apply(t,a);if(live()&&g0!==null&&me.gun!==g0)S.swap();return r;});
 wrap('heal',(o,t,a)=>{const h0=live()?me.healing:1;const r=o.apply(t,a);if(live()&&h0<=0&&me.healing>0)S.healStart();return r;});
 wrap('jump',(o,t,a)=>{const g=live()&&me.y===0&&!me.car&&!me.down;const r=o.apply(t,a);if(g&&live()&&me.vy>.5)S.jump();return r;});
 wrap('crouch',(o,t,a)=>{const c0=live()?me.crouch:null;const r=o.apply(t,a);if(c0!==null&&live()&&me.crouch!==c0)S.crouch();return r;});
 wrap('buildWall',(o,t,a)=>{const n0=walls?walls.length:0;const r=o.apply(t,a);if(walls&&walls.length>n0)S.wall();return r;});
 wrap('emote',(o,t,a)=>{const e0=live()?me.emo:1;const r=o.apply(t,a);if(live()&&!e0&&me.emo)S.emote();return r;});
 /* the game already plays a menu click and ui-sound.js plays another: keep only one */
 window.uiClick=function(){};

 /* ---------- watcher: events that have no single function to wrap ---------- */
 const last={rel:0,ammo:0,heal:0,hp:100,y:0,vy:0,air:false,down:false,dead:false,car:false,plane:false,scoped:false,spawn:-1,state:'menu'};
 const feet=new Map();let hs=0,hb=0,birdT=6+Math.random()*8;
 function tick(){
  let st;try{st=state;}catch(e){return;}
  let m=null;try{m=me;}catch(e){}
  if(!m||!ok()||(st!=='play')){if(st!=='pause')stopLoops();else Object.keys(L).forEach(k=>setG(L[k],0));last.state=st;return;}
  const dt=.05;
  if(last.state!=='play'&&last.state!=='pause'){S.horn();last.hp=m.hp;last.rel=m.rel;last.heal=m.healing;last.down=!!m.down;last.dead=!!m.dead;feet.clear();}
  last.state=st;
  /* reload finished / medkit finished */
  if(last.rel>0&&m.rel<=0&&m.ammo>last.ammo)S.reloadDone();
  if(last.heal<=0&&m.healing>0)hs=m.hp;
  if(last.heal>0&&m.healing<=0&&m.hp>hs)S.healDone();
  /* damage taken */
  if(!m.dead&&m.hp<last.hp-.9)S.hurt(last.hp-m.hp);
  /* low HP heartbeat */
  if(!m.dead&&m.hp>0&&m.hp<30){hb-=dt;if(hb<=0){S.heart();hb=.85;}}else hb=0;
  /* knocked / revived / dead */
  if(m.down&&!last.down)S.down();
  if(!m.down&&last.down&&!m.dead)S.revive();
  if(m.dead&&!last.dead)S.dead();
  /* landing */
  const air=m.y>.3&&!m.onPlane&&!m.car;
  if(last.air&&!air&&m.y<=.3&&!m.onPlane)S.land(-last.vy/14);
  /* scope */
  let sc=false;try{sc=!!scoped;}catch(e){}
  if(sc!==last.scoped)S.scope(sc);
  /* match start countdown (last 3 seconds before boarding) */
  const sp=(typeof window.spawnT==='number')?Math.ceil(window.spawnT):-1;
  if(sp!==last.spawn&&sp>0&&sp<=3)S.tick(sp===1);
  /* vehicle */
  if(m.car&&!last.car)S.carIn();
  if(!m.car&&last.car)S.carOut();
  const eng=m.car?loop('engine',mkEngine):(stopLoop('engine'),null);
  if(eng){const sp2=Math.abs(m.car.spd||0);try{eng.o.frequency.setTargetAtTime(48+sp2*5,ac.currentTime,.1);}catch(e){}setG(eng,.05+Math.min(.07,sp2*.004));}
  /* plane drone */
  let pln=null;try{pln=pl;}catch(e){}
  const dr=pln?loop('plane',mkPlane):(stopLoop('plane'),null);
  if(dr)setG(dr,m.onPlane?.06:.025);
  if(last.plane&&!m.onPlane&&m.y>5)S.eject();
  /* ambient wind (louder while falling) + birds on the ground */
  const wd=loop('wind',mkWind);
  if(wd){const fall=air?Math.min(.07,Math.abs(m.vy||0)*.004):0;setG(wd,.012+fall);try{wd.f.frequency.setTargetAtTime(420+(air?Math.abs(m.vy||0)*18:0),ac.currentTime,.2);}catch(e){}}
  birdT-=dt;if(birdT<=0){if(m.y<3&&!m.car)S.bird();birdT=7+Math.random()*9;}
  /* enemy footsteps (only the ones close to you) */
  try{
   let n=0;
   for(const c of chars){
    if(!c||c===m||c.dead||(c.y||0)>.4)continue;
    const p=feet.get(c);
    if(!p){feet.set(c,{x:c.x,z:c.z,a:0});continue;}
    const d=Math.hypot(c.x-p.x,c.z-p.z);p.x=c.x;p.z=c.z;
    if(d<.02||d>3)continue;
    const dist=Math.hypot(c.x-m.x,c.z-m.z);if(dist>24)continue;
    p.a+=d;
    if(p.a>2.0&&n<5){p.a=0;n++;S.step(.075*Math.pow(1-dist/24,1.6));}
   }
  }catch(e){}
  /* remember for next tick */
  last.rel=m.rel;last.ammo=m.ammo;last.heal=m.healing;last.hp=m.hp;last.y=m.y;last.vy=m.vy||0;last.air=air;
  last.down=!!m.down;last.dead=!!m.dead;last.car=!!m.car;last.plane=!!m.onPlane;last.scoped=sc;last.spawn=sp;
 }
 setInterval(tick,50);
})();
