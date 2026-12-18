/* BANGLA FIRE · js/ui/leaderboard-client.js
 * Talks to the C++ leaderboard server (server/leaderboard.cpp).
 *  - after every match the result is sent to the server (only if a server address is saved)
 *  - the 🌐 button in the top bar opens the "Global Top" list and lets you save the server address
 * The address is stored on this device only:  localStorage.bfServer  e.g.  http://192.168.0.5:8081
 * Nothing is sent when no address is saved, so the game still works fully offline.
 */
(function(){
 'use strict';
 const KEY='bfServer';
 const base=()=>{try{return (localStorage.getItem(KEY)||'').replace(/\/+$/,'');}catch(e){return '';}};
 const MODES=['BR Solo','BR Duo','BR Squad','CS Ranked','Lone Wolf','Zombie','Training','Big Head'];

 function call(path,opt){
  const b=base();if(!b)return Promise.reject(new Error('no server'));
  const ctl=typeof AbortController==='function'?new AbortController():null;
  const t=setTimeout(()=>ctl&&ctl.abort(),4000);
  return fetch(b+path,Object.assign({signal:ctl?ctl.signal:undefined},opt||{}))
   .then(r=>{clearTimeout(t);if(!r.ok)throw new Error('HTTP '+r.status);return r.json();})
   .catch(e=>{clearTimeout(t);throw e;});
 }
 const post=o=>call('/api/score',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)});
 const top=n=>call('/api/top?limit='+(n||20));

 /* ---- send the result when a match ends ---- */
 if(typeof window.end==='function'){
  const orig=window.end;
  window.end=function(win,rank){
   const r=orig.apply(this,arguments);
   try{
    if(base()&&typeof sv!=='undefined'&&typeof me!=='undefined'&&me)
     post({name:sv.name||'Player',score:sv.rp||0,kills:me.kills||0,win:!!win,mode:MODES[sv.mode]||'BR'}).catch(()=>{});
   }catch(e){}
   return r;
  };
 }

 /* ---- "Global Top" screen ---- */
 function render(c){
  head(c,'🌐 গ্লোবাল টপ প্লেয়ার');
  const b=base();
  if(!b){
   row(c,'সার্ভার সেট করা নেই','নিচে সার্ভারের ঠিকানা বসাও (যেমন http://192.168.0.5:8081)','',()=>{},true);
  }else{
   row(c,'সার্ভার',b,'বদলাও',()=>askServer(c));
   const wait=document.createElement('div');wait.className='sh';wait.textContent='লোড হচ্ছে…';c.appendChild(wait);
   top(20).then(list=>{
    wait.remove();
    if(!list.length){row(c,'এখনো কেউ নেই','প্রথম ম্যাচ খেলে তালিকায় ওঠো','',()=>{},true);return;}
    list.forEach((e,i)=>row(c,(i<3?['🥇','🥈','🥉'][i]:'#'+(i+1))+' '+e.name,
      'RP '+e.score+' · '+e.kills+' কিল · '+e.wins+' জয় · '+e.mode,'',()=>{},true));
   }).catch(()=>{wait.textContent='সার্ভারে যোগ হয়নি। সার্ভার চালু আছে কিনা আর ঠিকানা ঠিক কিনা দেখো।';});
  }
  if(!b){
   const inp=document.createElement('input');inp.type='text';inp.placeholder='http://192.168.0.5:8081';
   inp.style.cssText='width:100%;box-sizing:border-box;margin:8px 0;padding:10px;border-radius:10px;border:1px solid rgba(255,255,255,.3);background:rgba(0,0,0,.35);color:#fff;font:600 14px system-ui';
   c.appendChild(inp);
   row(c,'সেভ করো','','সেভ',()=>{const v=inp.value.trim();if(/^https?:\/\//.test(v)){try{localStorage.setItem(KEY,v);}catch(e){}toast('✅ সার্ভার সেভ হয়েছে');openModal('🌐 গ্লোবাল টপ',render);}else toast('http:// দিয়ে শুরু হওয়া ঠিকানা দাও');});
  }
 }
 function askServer(){const v=prompt('সার্ভারের ঠিকানা (খালি রাখলে বন্ধ হবে):',base());if(v===null)return;try{if(v.trim())localStorage.setItem(KEY,v.trim());else localStorage.removeItem(KEY);}catch(e){}openModal('🌐 গ্লোবাল টপ',render);}

 const bar=document.getElementById('lcur');
 if(bar&&typeof openModal==='function'){
  const b=document.createElement('button');b.id='ffGlobal';b.textContent='🌐';b.title='গ্লোবাল টপ';
  b.onclick=()=>openModal('🌐 গ্লোবাল টপ',render);
  bar.appendChild(b);
 }
 window.bfLeaderboard={post:post,top:top,setServer:v=>{try{localStorage.setItem(KEY,v);}catch(e){}},show:()=>openModal('🌐 গ্লোবাল টপ',render)};
})();
