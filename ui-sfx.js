/* BANGLA FIRE · js/ui/ui-sfx.js
 * Free Fire style menu sound pack (replaces ui-sound.js).
 * Every lobby / menu action gets its own synthesized sound: tap, tab, nav tile, modal open/close,
 * claim (coins), buy, equip, unlock, toggle on/off, slider tick, spin tick + win, error,
 * banner swipe, emote pop, level up, match start, toast (success / info / error).
 * No audio files: Web Audio only. Silent while a match is running (the match has its own
 * sound pack in js/game/20-sound-extra.js) and when the in-game sound switch is muted.
 */
(function(){
 'use strict';
 let ac=null,master=null,nb=null,last=0,lastKind='',lastKindT=0;

 /* ---------- audio plumbing ---------- */
 function ctx(){
  if(!ac){try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;
   ac=new A();master=ac.createGain();master.gain.value=.55;
   const comp=ac.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=5;
   master.connect(comp);comp.connect(ac.destination);}catch(e){return null;}}
  if(ac.state==='suspended')ac.resume().catch(()=>{});
  return ac;
 }
 function muted(){
  try{if(typeof sv!=='undefined'&&sv&&sv.sound===0)return true;}catch(e){}
  const s=document.getElementById('sndBtn');
  return !!(s&&s.textContent.indexOf('\uD83D\uDD07')>-1);
 }
 function inMatch(){try{return typeof state!=='undefined'&&state==='play';}catch(e){return false;}}
 function nbuf(){if(!nb){nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}return nb;}
 function tone(f1,f2,dur,type,vol,delay){
  const c=ctx();if(!c)return;
  const t=c.currentTime+(delay||0),o=c.createOscillator(),g=c.createGain();
  o.type=type||'sine';o.frequency.setValueAtTime(f1,t);
  if(f2&&f2!==f1)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.02);
 }
 function noise(freq,dur,vol,delay,type,q,f2){
  const c=ctx();if(!c)return;
  const t=c.currentTime+(delay||0),s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();
  s.buffer=nbuf();s.loop=true;f.type=type||'lowpass';f.frequency.setValueAtTime(freq,t);
  if(f2)f.frequency.exponentialRampToValueAtTime(f2,t+dur);
  if(q)f.Q.value=q;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+dur+.02);
 }
 const chord=(fs,dur,type,vol,gap)=>fs.forEach((f,i)=>tone(f,f*1.004,dur,type,vol,i*(gap||.06)));

 /* ---------- the sound pack ---------- */
 const S={
  tap(){tone(1250,800,.06,'triangle',.17);tone(2400,1800,.03,'sine',.05);},
  nav(){tone(520,780,.09,'triangle',.15);tone(1040,1560,.07,'sine',.07,.03);noise(2600,.05,.05,0,'highpass');},
  tab(){tone(900,1350,.07,'square',.06);tone(1350,1350,.05,'sine',.08,.04);},
  open(){noise(500,.22,.12,0,'bandpass',.9,2600);tone(330,660,.18,'triangle',.1);tone(660,990,.12,'sine',.07,.08);},
  close(){noise(2200,.18,.1,0,'bandpass',.9,420);tone(560,300,.14,'triangle',.1);},
  back(){tone(700,420,.09,'triangle',.15);},
  claim(){chord([988,1319,1760],.16,'triangle',.13,.055);noise(6000,.2,.05,.02,'highpass');tone(2093,2093,.25,'sine',.06,.18);},
  coin(){tone(1568,1568,.08,'square',.06);tone(2093,2093,.18,'triangle',.1,.07);},
  buy(){noise(3200,.05,.1);tone(180,120,.09,'square',.1);chord([784,1047,1319],.14,'triangle',.12,.07);},
  equip(){tone(150,90,.09,'sine',.22);noise(1200,.05,.12);chord([523,784],.12,'triangle',.1,.07);},
  unlock(){tone(330,330,.08,'square',.07);chord([523,659,784,1047],.14,'triangle',.12,.07);noise(5000,.3,.05,.2,'highpass');},
  error(){tone(190,150,.12,'sawtooth',.13);tone(170,130,.16,'sawtooth',.12,.12);},
  on(){tone(600,900,.07,'triangle',.13);tone(900,1200,.07,'triangle',.11,.06);},
  off(){tone(900,600,.07,'triangle',.13);tone(600,420,.08,'triangle',.11,.06);},
  slide(){tone(1500,1500,.025,'square',.04);},
  spin(){tone(1800,900,.035,'square',.07);noise(3500,.025,.05);},
  win(){chord([523,659,784,1047,1319],.2,'triangle',.14,.07);chord([1047,1319,1568],.5,'sine',.09,.0);noise(6500,.5,.06,.1,'highpass');},
  swipe(){noise(1800,.12,.07,0,'bandpass',.8,900);},
  pop(){tone(300,900,.09,'sine',.18);tone(1200,1200,.04,'triangle',.07,.07);},
  level(){chord([392,523,659,784,1047],.22,'triangle',.14,.08);chord([784,1047,1319],.6,'sine',.09,0);},
  start(){tone(110,220,.3,'sawtooth',.1);tone(440,880,.16,'square',.08);tone(660,1320,.26,'triangle',.16,.08);noise(900,.35,.1,0,'bandpass',.8,3200);},
  info(){tone(880,1100,.09,'sine',.1);},
  ok(){chord([880,1175],.12,'triangle',.11,.06);}
 };
 window.bfUiSfx=S;
 window.bfUiSound=S; /* old name kept for any code that still calls it */
 function play(kind){
  if(muted()||inMatch())return;
  const n=performance.now();
  if(kind===lastKind&&n-lastKindT<45)return;
  lastKind=kind;lastKindT=n;
  const f=S[kind];if(f)f();
 }
 window.bfSfxPlay=play;

 /* ---------- which sound does an element make? ---------- */
 const RE={
  claim:/claim|collect|redeem|নাও|রিডিম/i,
  buy:/buy|কেনো|🪙\s*\d|💎\s*\d/i,
  equip:/equip|select|use|পরো|বাছাই/i,
  spin:/spin|roll|try luck|ঘোরাও|ভাগ্য/i,
  on:/^\s*(on|চালু)\s*$/i,
  off:/^\s*(off|বন্ধ)\s*$/i
 };
 function kindFor(b){
  if(b.closest('#play'))return 'start';
  if(b.closest('#mx,#ffBnX,.bf-close'))return 'close';
  if(b.closest('#ffBnPrev,#ffBnNext,.nv'))return 'swipe';
  if(b.closest('#emoWheel,#lbEmoBtn,#styleBtn'))return 'pop';
  if(b.closest('.tb,[role=tab]'))return 'tab';
  if(b.closest('#lnav,#ffBar,.nb,.ffb,#trBar'))return 'nav';
  if(b.matches('.row button,#mb button')){
   const t=(b.textContent||'').trim();
   if(RE.on.test(t))return 'off';   /* it is ON now, the tap turns it OFF */
   if(RE.off.test(t))return 'on';
   if(RE.spin.test(t))return 'spin';
   if(RE.claim.test(t))return 'claim';
   if(RE.equip.test(t))return 'equip';
   if(RE.buy.test(t))return 'buy';
   return 'tap';
  }
  return 'tap';
 }
 function active(t){
  if(t.closest('#modal,#ffBn,#loginScr,#trBar,#emoWheel'))return true;
  const m=document.getElementById('menu');
  return !!(m&&getComputedStyle(m).display!=='none'&&t.closest('#menu'));
 }
 document.addEventListener('pointerdown',e=>{
  const t=e.target&&e.target.closest?e.target:null;if(!t)return;
  const b=t.closest('button,.nb,.ffb,.pill,.row,.mo,.mp,.sw,.hd,label,input[type=checkbox]');
  if(!b||!active(b))return;
  if(b.disabled){play('error');return;}
  const now=performance.now();if(now-last<35)return;last=now;
  play(kindFor(b));
 },true);

 /* sliders: soft tick while dragging */
 let sl=0;
 document.addEventListener('input',e=>{
  const t=e.target;if(!t||t.type!=='range'||!active(t))return;
  const n=performance.now();if(n-sl<70)return;sl=n;play('slide');
 },true);

 /* ---------- watchers ---------- */
 function onReady(fn){if(document.readyState==='complete')setTimeout(fn,0);else addEventListener('load',fn);}
 onReady(()=>{
  const modal=document.getElementById('modal');
  if(modal){let was=getComputedStyle(modal).display!=='none';
   new MutationObserver(()=>{const now=getComputedStyle(modal).display!=='none';if(now&&!was)play('open');else if(!now&&was)play('close');was=now;})
    .observe(modal,{attributes:true,attributeFilter:['style','class']});}
  const toast=document.getElementById('toast');
  if(toast){new MutationObserver(()=>{
    if(toast.style.display==='none'||!toast.textContent)return;
    const t=toast.textContent;
    if(/not enough|locked|need |invalid|already|যথেষ্ট.*নেই|তালাবদ্ধ|লাগবে|ভুল|আগেই|নেই!/i.test(t))play('error');
    else if(/jackpot|won |জ্যাকপট|জিতেছো/i.test(t))play('win');
    else if(/level up|লেভেল আপ/i.test(t))play('level');
    else if(/unlock|আনলক/i.test(t))play('unlock');
    else if(/claim|\+\d+|পেয়েছো|নেওয়া হয়েছে|যোগ দিয়েছো|সেভ হয়েছে|প্রয়োগ/i.test(t))play('ok');
    else play('info');
   }).observe(toast,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['style']});}
  /* coin sound for rising currency is played by js/ui/ui-motion.js together with the count-up animation */
 });
})();
