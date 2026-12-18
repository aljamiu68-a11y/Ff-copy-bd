/* BANGLA FIRE · js/game/17-input.js
 * Joystick, keyboard and touch input.
 * Classic script (shared global scope, loaded in order from index.html).
 * Declares: tips, look, pts, joyMove(), up()
 */
window.BF={NAV:NAV,getSv:()=>sv,toast:toast};
document.querySelectorAll('.nb').forEach(b=>b.onclick=()=>NAV[b.dataset.s]());
MAPS.forEach((m,i)=>{if(m.sp)return;const b=document.createElement('button');b.className='mp';b.textContent=m.i+' '+m.n;b.onclick=()=>{sv.map=i;save();refreshLobby();};$('maps').appendChild(b);});
document.querySelectorAll('.sqs').forEach(b=>b.onclick=()=>{sv.mode=2;save();refreshLobby();toast('Squad mode: bot teammates join you');});
document.querySelectorAll('.mo').forEach((b,i)=>b.onclick=()=>{sv.mode=i;save();refreshLobby();});
$('pname').addEventListener('input',e=>{sv.name=e.target.value.trim().slice(0,12)||'Player';save();$('av').textContent=sv.name[0].toUpperCase();});
buildLobby();applySet();
const tips=['Stay inside the blue zone or you lose HP.','Yellow boxes = guns, green boxes = medkits.','Tap WALL to block bullets.','Snipers do big damage but fire slowly.','Hop in a jeep to cross the island fast.','Use SCOPE for steadier shots.'];
{let pr=0,ti=0;$('tip').textContent=tips[0];
 const iv=setInterval(()=>{pr+=Math.random()*9+3;$('lfill').style.width=Math.min(100,pr)+'%';if(pr>35*(ti+1)&&ti<tips.length-1)$('tip').textContent=tips[++ti];
  if(pr>=100){clearInterval(iv);$('load').style.opacity=0;setTimeout(()=>$('load').style.display='none',500);openLoginScreen(false);}},180);}

/* controls */
const look=(dx,dy)=>{const k=cam.fov/68*sv.sens*(scoped?sv.ssens:1);dx*=k;dy*=k;yaw-=dx*.006;pitch=Math.max(-.9,Math.min(.6,pitch-dy*.004*(sv.inv?-1:1)));};
const pts={},J=$('joy'),K=$('knob');
function joyMove(e){const r=J.getBoundingClientRect();let x=(e.clientX-r.left-60)/45,y=(e.clientY-r.top-60)/45;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l;}joy.x=x;joy.y=-y;K.style.transform=`translate(${x*37}px,${y*37}px)`;}
addEventListener('pointerdown',e=>{
 if(state!=='play')return;
 e.preventDefault();
 const id=e.target.id;let role='look';
 if(id==='joy'||id==='knob'){role='joy';joyMove(e);}
 else if(id==='fire'){role='fire';firing=true;}
 else if(id==='spr'){me.run=!me.run;$('spr').classList.toggle('on',me.run);say(me.run?'Sprint ON':'Sprint OFF');}else if(id==='skill')useSkill();else if(id==='gren')throwGren();else if(id==='smk')throwSmoke();else if(id==='inh')inhale();else if(id==='mine')placeMine();else if(id==='vend')toggleVend();else if(id==='fls')throwFlash();else if(id==='pan')melee();else if(id==='zip')useZip();else if(id==='ars')openArsenal();else if(id==='bon')placeBonfire();else if(id==='frz')throwFrost();else if(id==='dec')throwDecoy();else if(id==='dome')useDome();else if(id==='mlt')useMelter();else if(id==='flr')useFlare();else if(id==='plt')usePlate();else if(id==='adr')useAdren();else if(id==='emp')useEmp();else if(id==='grpB')useHook();else if(id==='rad')useRadar();else if(id==='qchat')useQChat();else if(id==='bagBtn')$('hud').classList.toggle('bagOpen');else if(id==='emo')emote();else if(id==='jump')jump();else if(id==='wall')buildWall();else if(id==='rel')reload();else if(id==='med')heal();else if(id==='swap')swap();else if(id==='car')toggleCar();else if(id==='scope')scoped=!scoped;else if(id==='crouch')crouch();else if(id==='pick')me.pick=true;
 else if(e.pointerType==='mouse'&&e.button===2){scoped=!scoped;return;}else if(e.pointerType==='mouse'&&e.button===0){role='fire';firing=true;if(document.pointerLockElement!==ren.domElement&&ren.domElement.requestPointerLock)try{ren.domElement.requestPointerLock();}catch(er){}}
 pts[e.pointerId]={role,x:e.clientX,y:e.clientY};
},{passive:false});
addEventListener('mousemove',e=>{if(state==='play'&&document.pointerLockElement===ren.domElement)look(e.movementX,e.movementY);});
addEventListener('pointermove',e=>{
 const p=pts[e.pointerId];if(!p)return;
 if(p.role==='joy')joyMove(e);else look(e.clientX-p.x,e.clientY-p.y);
 p.x=e.clientX;p.y=e.clientY;
});
function up(e){const p=pts[e.pointerId];if(!p)return;if(p.role==='joy'){joy.x=joy.y=0;K.style.transform='';}if(p.role==='fire')firing=false;delete pts[e.pointerId];}
addEventListener('pointerup',up);addEventListener('pointercancel',up);
addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{if(e.target&&(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA'))return;keys[e.code]=true;if(e.repeat)return;
 if(e.code==='Escape'||e.code==='KeyP'){state==='pause'?setPause(false):setPause(true);return;}if(state!=='play'||!me)return;if(e.code==='Space'){e.preventDefault();jump();}if(e.code==='KeyH')throwGren();if(e.code==='ShiftLeft'){me.run=!me.run;$('spr').classList.toggle('on',me.run);}if(e.code==='KeyQ')buildWall();if(e.code==='KeyR')reload();if(e.code==='KeyE')heal();if(e.code==='KeyX')inhale();if(e.code==='KeyM')placeMine();if(e.code==='KeyB')toggleVend();if(e.code==='KeyT')throwFlash();if(e.code==='KeyK')melee();if(e.code==='KeyU')useZip();if(e.code==='KeyO')openArsenal();if(e.code==='KeyN')placeBonfire();if(e.code==='KeyY')throwFrost();if(e.code==='KeyJ')throwDecoy();if(e.code==='KeyL')useDome();if(e.code==='Digit2')useMelter();if(e.code==='Digit3')useFlare();if(e.code==='Digit4')usePlate();if(e.code==='Digit5')useAdren();if(e.code==='Digit6')useEmp();if(e.code==='Digit7')useHook();if(e.code==='Digit8')useRadar();if(e.code==='Digit9')useQChat();if(e.code==='Digit1')swap();if(e.code==='KeyG')toggleCar();if(e.code==='KeyV')scoped=!scoped;if(e.code==='KeyC')crouch();if(e.code==='KeyZ')me.pick=true;});
addEventListener('keyup',e=>keys[e.code]=false);
