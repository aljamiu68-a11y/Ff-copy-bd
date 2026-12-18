/* BANGLA FIRE · js/game/21-stability.js
 * Keeps the game alive on real phones:
 *  1. WebGL context lost / restored (low memory, app switching): pause, then rebuild the materials
 *  2. audio keep-alive: iOS/Android suspend or "interrupt" the AudioContext (calls, lock screen,
 *     switching apps). It is resumed on the next touch and when the page comes back.
 *  3. the Back gesture / accidental swipe-away asks before leaving a running match
 * Classic script, loaded after 20-sound-extra.js.
 */
(function(){
 'use strict';
 const say2=t=>{try{toast(t);}catch(e){}};

 /* ---- 1. graphics context ---- */
 try{
  const cv=ren.domElement;
  cv.addEventListener('webglcontextlost',e=>{
   e.preventDefault();                                   // lets the browser give the context back
   try{if(state==='play')setPause(true);}catch(_){}
   say2('🔄 গ্রাফিক্স রিফ্রেশ হচ্ছে… একটু অপেক্ষা করো');
  },false);
  cv.addEventListener('webglcontextrestored',()=>{
   try{applyGfx();}catch(_){}                            // recompiles every material
   say2('✅ গ্রাফিক্স ঠিক হয়েছে, আবার শুরু করো');
  },false);
 }catch(e){}

 /* ---- 2. audio keep-alive ---- */
 function wake(){
  try{
   if(typeof ac==='undefined'||!ac){if(typeof ensureAudio==='function')ensureAudio();return;}
   if(ac.state!=='running'&&ac.state!=='closed')ac.resume();   // 'suspended' or iOS 'interrupted'
  }catch(e){}
 }
 ['touchend','pointerup','click','keydown'].forEach(t=>document.addEventListener(t,wake,{passive:true,capture:true}));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake();});
 window.addEventListener('pageshow',wake);
 window.addEventListener('focus',wake);

 /* ---- 3. do not lose a running match by accident ---- */
 window.addEventListener('beforeunload',e=>{
  try{if(state==='play'){e.preventDefault();e.returnValue='';}}catch(_){}
 });
})();
