/* BANGLA FIRE · js/game/16-game-modes.js
 * Zombie waves, Lone Wolf duel, Training drills, Big Head (mode pack).
 * Classic script (shared global scope, loaded in order from index.html).
 * Declares: ZS, zRevive(), zWave(), zKill()
 */
/* ===== MODE PACK: Lone Wolf duel, Zombie waves, Training drills, Big Head ===== */
const ZS={m:null,w:1,k:0,gap:0};
function zRevive(c){for(let i=corpses.length-1;i>=0;i--)if(corpses[i].c===c)corpses.splice(i,1);c.dead=false;c.down=false;c.rv=0;c.target=null;c.armor=0;c.y=0;c.g.visible=true;if(!c.g.parent)scene.add(c.g);c.body.rotation.x=0;c.body.position.y=0;c.ammo=GUNS[c.gun].mag;c.cd=0;c.rel=0;if(c.hpBar)c.hpBar.scale.x=1;}
function zWave(){if(state!=='play'||sv.mode!==5||ZS.m!==me)return;ZS.w++;ZS.gap=0;const pool=chars.filter(k=>k!==me),n=Math.min(pool.length,5+ZS.w*2);
 for(let i=0;i<pool.length;i++){const c=pool[i];if(i>=n)continue;zRevive(c);c.maxhp=100+ZS.w*14;c.hp=c.maxhp;c.team=1;c.spd=Math.min(1.9,1.15+ZS.w*.06);
  let x,z,t=0;do{const a=Math.random()*6.283,d=30+Math.random()*16;x=me.x+Math.cos(a)*d;z=me.z+Math.sin(a)*d;}while(!free(x,z,1.5)&&t++<25);c.x=x;c.z=z;c.tx=x;c.tz=z;}
 say('🧟 WAVE '+ZS.w+' - '+n+' ZOMBIES!');snd(180,.4,.5,'sawtooth');setTimeout(()=>snd(140,.5,.5,'sawtooth'),220);}
function zKill(c){ZS.k++;const left=chars.filter(k=>k!==me&&!k.dead).length;if(left===0&&!ZS.gap){ZS.gap=1;const b=ZS.w*20;sv.gold+=b;save();say('✅ WAVE '+ZS.w+' CLEARED! +'+b+' 🪙 · next wave in 5s');me.hp=Math.min(me.maxhp,me.hp+35);setTimeout(zWave,5000);}}
{const hud=document.createElement('div');hud.id='mpHud';document.body.appendChild(hud);
 const st=document.createElement('style');st.textContent='#mpHud{position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:9;display:none;pointer-events:none;text-align:center;font:900 13px system-ui;color:#fff;text-shadow:0 1px 3px #000}#mpHud .mpb{display:inline-block;padding:5px 16px;border-radius:12px;background:linear-gradient(135deg,rgba(15,23,42,.88),rgba(30,41,59,.88));border:1px solid rgba(251,191,36,.7)}#mpHud .mpb small{display:block;font:700 10px system-ui;color:#fde68a;letter-spacing:1px}#mpHud .eb{width:170px;height:7px;border-radius:4px;background:#0009;margin:4px auto 0;overflow:hidden;border:1px solid #fff4}#mpHud .eb i{display:block;height:100%;background:linear-gradient(90deg,#ef4444,#f97316)}';document.head.appendChild(st);
 let last=null,rou=0,drill={t:0,k:0,h0:0,s0:0,h:0},bhDone=null;
 const TB='bf_train_best';
 function tick(){if(state!=='play'||!me){hud.style.display='none';return;}const m=sv.mode;
  if(last!==me){last=me;rou=0;ZS.m=me;ZS.w=1;ZS.k=0;ZS.gap=0;drill={t:Date.now(),k:me.kills||0,hs:me.hsn||0};bhDone=null;
   if(m===5)for(const c of chars)if(c!==me){c.team=1;}}
  if(m<4){hud.style.display='none';return;}hud.style.display='block';
  if(m===4&&cs){const e=chars.find(k=>k!==me);
   if(!cs.brk){const r=Math.max(20,50-cs.t*.45);zone.r=r;zone.nr=r;}
   if(cs.r!==rou&&!cs.brk&&e){rou=cs.r;const pool=[1,2,3,4,5,7,8,9,10,11],g=pool[Math.floor(Math.random()*pool.length)];
    me.inv=[g,0];me.gun=g;me.mags[0]=12;me.mags[g]=GUNS[g].mag;me.ammo=GUNS[g].mag;me.spare=140;me.rel=0;e.gun=g;e.ammo=GUNS[g].mag;say('🎲 ROUND '+cs.r+' WEAPON: '+GUNS[g].n.toUpperCase());}
   const ehp=e?Math.max(0,Math.round(e.hp/(e.maxhp||100)*100)):0;
   hud.innerHTML='<div class="mpb">YOU '+cs.a+' : '+cs.b+' '+(e?e.name:'ENEMY')+'<small>LONE WOLF · ROUND '+cs.r+' · FIRST TO '+cs.w+' · ARENA '+Math.round(zone.r)+'m</small><div class="eb"><i style="width:'+ehp+'%"></i></div></div>';}
  else if(m===5){zone.r=140;zone.nr=140;zone.wait=1e9;const left=chars.filter(k=>k!==me&&!k.dead).length;
   hud.innerHTML='<div class="mpb">🧟 WAVE '+ZS.w+' · '+left+' LEFT<small>ZOMBIE HUNT · KILLS '+ZS.k+' · BEST WAVE '+(+localStorage.getItem('bf_zb')||0)+'</small></div>';
   if(ZS.w>(+localStorage.getItem('bf_zb')||0))try{localStorage.setItem('bf_zb',ZS.w);}catch(e){}}
  else if(m===6){if(me.onPlane||me.y>3)drill.t=Date.now();const sec=(Date.now()-drill.t)/1000,left=Math.max(0,60-sec),k=(me.kills||0)-drill.k,h=(me.hsn||0)-drill.hs,acc=me.shots?Math.min(100,Math.round(me.hits/me.shots*100)):0;
   let best=0;try{best=+localStorage.getItem(TB)||0;}catch(e){}
   if(left<=0){const sc=k*10+h*5;if(sc>best){try{localStorage.setItem(TB,sc);}catch(e){}}say('🎯 DRILL DONE: '+k+' kills · '+h+' headshots · score '+sc+(sc>best?' ★ NEW BEST':''));drill={t:Date.now(),k:me.kills||0,hs:me.hsn||0};}
   hud.innerHTML='<div class="mpb">🎯 DRILL '+Math.ceil(left)+'s · KILLS '+k+' · HS '+h+' · ACC '+acc+'%<small>TRAINING · SCORE '+(k*10+h*5)+' · BEST '+best+'</small></div>';}
  else if(m===7){if(bhDone!==me){bhDone=me;me.maxhp=200;me.hp=200;me.spd*=1.3;for(const c of chars){const hg=c.body&&c.body.children.find(o=>o.type==='Group'&&Math.abs(o.position.y-1.885)<.02);if(hg){hg.scale.multiplyScalar(2.1);hg.position.y=2.0;}}}
   const left=chars.filter(k=>k!==me&&!k.dead).length;
   hud.innerHTML='<div class="mpb">🤪 BIG HEAD · '+left+' LEFT<small>200 HP · TURBO SPEED · KILLS '+(me.kills||0)+'</small></div>';}
 }
 setInterval(()=>{try{tick();}catch(e){console.warn(e);}},250);}
