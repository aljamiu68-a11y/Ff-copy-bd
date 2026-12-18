/* BANGLA FIRE · js/ui/ui-motion.js
 * Menu motion helpers (works together with css/ff-motion.css and js/ui/ui-sfx.js):
 *  - tap ripple under the finger / mouse on every menu button
 *  - modal rows slide in one by one when a menu opens
 *  - coins / diamonds count up, bump, and show a floating +N
 *  - shake the menu when an action is refused (not enough coins, locked ...)
 *  - quick fade when a match starts
 */
(function(){
 'use strict';
 const $=id=>document.getElementById(id);
 const reduce=()=>{try{return matchMedia('(prefers-reduced-motion:reduce)').matches;}catch(e){return false;}};
 const sfx=k=>{try{window.bfSfxPlay&&window.bfSfxPlay(k);}catch(e){}};
 const inMatch=()=>{try{return typeof state!=='undefined'&&state==='play';}catch(e){return false;}};

 /* ---------- ripple ---------- */
 document.addEventListener('pointerdown',e=>{
  if(reduce()||inMatch())return;
  const t=e.target&&e.target.closest?e.target.closest('button,.nb,.ffb,.row,.mo,.mp,.pill'):null;
  if(!t||t.disabled)return;
  if(!t.closest('#menu,#modal,#ffBn,#loginScr'))return;
  const r=document.createElement('div');r.className='bf-rip';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';
  document.body.appendChild(r);setTimeout(()=>r.remove(),520);
 },true);

 function onReady(fn){if(document.readyState==='complete')setTimeout(fn,0);else addEventListener('load',fn);}
 onReady(()=>{
  /* ---------- modal rows stagger (only when the modal opens, not on every re-render) ---------- */
  const modal=$('modal'),mb=$('mb'),mbox=$('mbox');
  if(modal&&mb){
   let was=getComputedStyle(modal).display!=='none';
   new MutationObserver(()=>{
    const now=getComputedStyle(modal).display!=='none';
    if(now&&!was&&!reduce()){
     const rows=mb.children;for(let i=0;i<rows.length&&i<14;i++)rows[i].style.setProperty('--i',i);
     mb.classList.add('bf-stg');clearTimeout(mb._t);mb._t=setTimeout(()=>mb.classList.remove('bf-stg'),900);
    }
    was=now;
   }).observe(modal,{attributes:true,attributeFilter:['style','class']});
  }

  /* ---------- shake when something is refused ---------- */
  const toast=$('toast');
  if(toast&&mbox){
   new MutationObserver(()=>{
    const t=toast.textContent||'';
    if(toast.style.display!=='none'&&/not enough|locked|need |invalid|যথেষ্ট.*নেই|তালাবদ্ধ|লাগবে|ভুল/i.test(t)&&getComputedStyle($('modal')).display!=='none'){
     mbox.classList.remove('bf-shake');void mbox.offsetWidth;mbox.classList.add('bf-shake');
    }
   }).observe(toast,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['style']});
  }

  /* the lobby fills in the first numbers right after login: no effects during that settle time */
  const menu=$('menu');let t0=0;
  const seen=()=>{if(!t0&&menu&&getComputedStyle(menu).display!=='none')t0=performance.now();return t0&&performance.now()-t0>1500;};
  if(menu)new MutationObserver(seen).observe(menu,{attributes:true,attributeFilter:['style']});
  seen();
  /* ---------- currency count-up ---------- */
  ['gold','dia'].forEach(id=>{
   const el=$(id);if(!el)return;
   const num=s=>parseInt(((s||'').match(/\d+/)||[0])[0],10);
   let shown=num(el.textContent),raf=0,busy=false;
   new MutationObserver(()=>{
    if(busy)return;
    const target=num(el.textContent),prefix=(el.textContent.match(/^[^\d]*/)||[''])[0];
    if(target===shown)return;
    if(!seen()){shown=target;return;}
    const from=shown,diff=target-from;
    if(diff>0){
     sfx('coin');
     if(!reduce()){
      const r=el.getBoundingClientRect(),f=document.createElement('div');f.className='bf-float';f.textContent='+'+diff;
      f.style.left=(r.left+r.width/2-12)+'px';f.style.top=(r.bottom+2)+'px';document.body.appendChild(f);setTimeout(()=>f.remove(),1000);
      el.classList.remove('bf-bump');void el.offsetWidth;el.classList.add('bf-bump');
     }
    }
    if(reduce()||Math.abs(diff)<2){shown=target;return;}
    cancelAnimationFrame(raf);const t0=performance.now(),D=Math.min(900,300+Math.abs(diff)*3);
    busy=true;
    const step=now=>{
     const k=Math.min(1,(now-t0)/D),e=1-Math.pow(1-k,3),v=Math.round(from+diff*e);
     el.textContent=prefix+v;
     if(k<1)raf=requestAnimationFrame(step);else{shown=target;el.textContent=prefix+target;setTimeout(()=>{busy=false;},0);}
    };
    raf=requestAnimationFrame(step);
    /* observer callbacks for our own writes arrive as microtasks; keep the guard until the tween ends */
    const rel=()=>{if(shown===target)busy=false;else setTimeout(rel,60);};setTimeout(rel,D+120);
   }).observe(el,{childList:true,characterData:true,subtree:true});
  });

  /* ---------- fade when a match starts ---------- */
  const play=$('play');
  if(play)play.addEventListener('click',()=>{if(reduce())return;document.body.classList.add('bf-fade');setTimeout(()=>document.body.classList.remove('bf-fade'),520);});
 });
})();
