/* BANGLA FIRE · js/game/23-ff-extras.js
 * Free Fire style extras (classic script, loaded after 22-smooth-move.js):
 *  1. Kill cam      - when you are eliminated, the camera orbits the killer and a card shows who,
 *                     with which gun, from how far, and how much health they had left.
 *  2. Match history - the last 30 matches with kills, headshots, damage, time, RP and coins.
 *  3. Achievements  - 21 goals with progress bars; unlock pop-up in the match result, reward on claim.
 * Screens are opened from the lobby  ⋯ (More)  menu. Saved inside the normal save (sv.hx, sv.achC).
 */
(function(){
 'use strict';
 const $=id=>document.getElementById(id);
 const MODE_BN=['BR সোলো','BR ডুও','BR স্কোয়াড','CS র‍্যাংকড','লোন উলফ','জম্বি','ট্রেনিং','বিগ হেড'];
 const fmtT=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
 const ago=t=>{const m=Math.max(1,Math.round((Date.now()-t)/60000));return m<60?m+' মিনিট আগে':m<1440?Math.round(m/60)+' ঘণ্টা আগে':Math.round(m/1440)+' দিন আগে';};
 const say=t=>{try{toast(t);}catch(e){}};
 const sfx=k=>{try{window.bfSfxPlay&&window.bfSfxPlay(k);}catch(e){}};

 /* ================= 1. kill cam ================= */
 let kc=null,kcTimer=0;
 function hideKc(){clearTimeout(kcTimer);if(kc){kc.remove();kc=null;}}
 function showKc(info){
  hideKc();
  kc=document.createElement('div');kc.id='bfKc';
  const hp=Math.max(0,Math.min(100,Math.round(info.hp/Math.max(1,info.maxhp)*100)));
  kc.innerHTML='<div class="kt">☠ কিল ক্যাম</div><div class="kn"></div><div class="kd"></div>'+
   '<div class="kb"><i style="width:'+hp+'%"></i></div><div class="kh"></div>';
  kc.querySelector('.kn').textContent=info.name;                         // textContent: names are never HTML
  kc.querySelector('.kd').textContent=info.gun+' · '+info.dist+' মিটার দূর থেকে'+(info.head?' · হেডশট':'');
  kc.querySelector('.kh').textContent='ওর জীবন বাকি: '+Math.round(info.hp)+' HP';
  document.body.appendChild(kc);sfx('pop');
  kcTimer=setTimeout(hideKc,3400);
 }

 /* ================= 2. match history  +  3. achievements ================= */
 const GOALS=[
  ['m1','🎮','প্রথম ম্যাচ','১টা ম্যাচ খেলো',s=>[s.matches,1],{g:50}],
  ['m10','🎮','নিয়মিত খেলোয়াড়','১০টা ম্যাচ খেলো',s=>[s.matches,10],{g:150}],
  ['m50','🎮','ম্যাচ মাস্টার','৫০টা ম্যাচ খেলো',s=>[s.matches,50],{g:400,d:10}],
  ['w1','👑','প্রথম বুইয়া','১টা ম্যাচ জেতো',s=>[s.wins,1],{g:100,d:5}],
  ['w10','👑','বুইয়া কিং','১০টা ম্যাচ জেতো',s=>[s.wins,10],{g:400,d:15}],
  ['w50','👑','চ্যাম্পিয়ন','৫০টা ম্যাচ জেতো',s=>[s.wins,50],{g:1200,d:40}],
  ['k10','🎯','শিকারি','মোট ১০ কিল',s=>[s.kills,10],{g:100}],
  ['k100','🎯','স্লেয়ার','মোট ১০০ কিল',s=>[s.kills,100],{g:400,d:10}],
  ['k500','🎯','কিলিং মেশিন','মোট ৫০০ কিল',s=>[s.kills,500],{g:1200,d:30}],
  ['h25','🤯','হেডশট শিকারি','মোট ২৫ হেডশট',s=>[s.hst,25],{g:150}],
  ['h200','🤯','হেডশট মাস্টার','মোট ২০০ হেডশট',s=>[s.hst,200],{g:600,d:20}],
  ['d5k','💥','ড্যামেজ ডিলার','মোট ৫,০০০ ড্যামেজ',s=>[s.dmg,5000],{g:200}],
  ['d50k','💥','ধ্বংসযজ্ঞ','মোট ৫০,০০০ ড্যামেজ',s=>[s.dmg,50000],{g:800,d:25}],
  ['b5','🔥','৫ কিল রেকর্ড','এক ম্যাচে ৫ কিল',s=>[s.bk,5],{g:200,d:5}],
  ['b10','🔥','১০ কিল রেকর্ড','এক ম্যাচে ১০ কিল',s=>[s.bk,10],{g:600,d:20}],
  ['t5','🏁','টপ ৫','একবার টপ ৫-এ শেষ করো',s=>[s.best&&s.best<=5?1:0,1],{g:100}],
  ['t1','🏆','সেরা','র‍্যাংক #১ পাও',s=>[s.best===1?1:0,1],{g:200,d:5}],
  ['rp100','🎖','র‍্যাংকড শুরু','সিজনে ১০০ RP',s=>[s.sh,100],{g:150}],
  ['rp500','🎖','র‍্যাংকড ওস্তাদ','সিজনে ৫০০ RP',s=>[s.sh,500],{g:500,d:15}],
  ['lv5','⭐','লেভেল ৫','লেভেল ৫ এ ওঠো',s=>[1+Math.floor(s.xp/100),5],{g:150}],
  ['lv20','⭐','লেভেল ২০','লেভেল ২০ এ ওঠো',s=>[1+Math.floor(s.xp/100),20],{g:600,d:20}]
 ];
 const stats=()=>({matches:sv.matches||0,wins:sv.wins||0,kills:sv.kills||0,hst:sv.hst||0,dmg:sv.dmg||0,bk:sv.bk||0,best:sv.best||0,sh:sv.sh||0,xp:sv.xp||0});
 const done=g=>{const [a,b]=g[4](stats());return a>=b;};

 function checkUnlocks(silent){
  sv.achU=sv.achU||{};let fresh=[];
  for(const g of GOALS)if(!sv.achU[g[0]]&&done(g)){sv.achU[g[0]]=Date.now();fresh.push(g);}
  if(fresh.length){try{save();}catch(e){}if(!silent)fresh.forEach((g,i)=>setTimeout(()=>{say('🏅 অ্যাচিভমেন্ট আনলক: '+g[2]);sfx('unlock');},900+i*1700));}
  return fresh;
 }
 const claimable=()=>GOALS.filter(g=>done(g)&&!(sv.achC||{})[g[0]]).length;

 /* ---------- hook the end of a match ---------- */
 const orig=window.end;
 if(typeof orig==='function'){
  window.end=function(win,rank){
   let kcInfo=null;
   try{
    const k=me&&me.kbo;
    if(!win&&k&&!k.dead&&state==='play')
     kcInfo={name:(me.kby||k.name||'শত্রু').replace(/ \((bot|ally)\)/,''),gun:(GUNS[me.kgun||0]||{}).n||'অস্ত্র',
      dist:Math.round(Math.hypot(k.x-me.x,k.z-me.z)),hp:k.hp,maxhp:k.maxhp||100,head:!!me.hsK};
   }catch(e){}
   const was=state,rp0=sv.rp||0,gold0=sv.gold||0;
   const r=orig.apply(this,arguments);
   try{
    if(was==='play'&&state==='over'){
     if(kcInfo)showKc(kcInfo);
     const rec={t:Date.now(),w:win?1:0,r:rank,k:me.kills||0,h:me.hsn||0,d:Math.round(me.dmg||0),s:Math.round(time||0),
      mode:sv.mode||0,map:(MAPS[mapI()]||{}).n||'',kb:kcInfo?kcInfo.name:'',kg:kcInfo?kcInfo.gun:'',
      rp:(sv.rp||0)-rp0,g:(sv.gold||0)-gold0};
     sv.hx=[rec].concat(sv.hx||[]).slice(0,30);
     save();checkUnlocks(false);
    }
   }catch(e){console.error('[ff-extras]',e);}
   return r;
  };
 }
 /* the result screen hides the kill-cam card */
 const res=$('result');
 if(res)new MutationObserver(()=>{if(res.style.display!=='none'&&res.style.display!=='')hideKc();}).observe(res,{attributes:true,attributeFilter:['style']});

 /* ---------- screens ---------- */
 function histR(c){
  head(c,'📜 ম্যাচ হিস্ট্রি');
  const h=sv.hx||[];
  if(!h.length){row(c,'এখনো কোনো ম্যাচ নেই','একটা ম্যাচ খেললে এখানে দেখা যাবে','',()=>{},true);return;}
  const n=h.length,w=h.filter(m=>m.w).length,k=h.reduce((a,m)=>a+m.k,0),hs=h.reduce((a,m)=>a+m.h,0),d=h.reduce((a,m)=>a+m.d,0);
  row(c,'📊 শেষ '+n+'টা ম্যাচ','জয় '+w+' ('+Math.round(w/n*100)+'%) · কিল '+k+' · হেডশট '+hs+' · গড় ড্যামেজ '+Math.round(d/n)+' · K/D '+(k/Math.max(1,n-w)).toFixed(2),'',()=>{},true);
  h.forEach(m=>{
   const nm=(m.w?'👑 বুইয়া':'#'+m.r)+' · '+(MODE_BN[m.mode]||'ম্যাচ')+(m.map?' · '+m.map:'');
   const ds='কিল '+m.k+' · হেডশট '+m.h+' · ড্যামেজ '+m.d+' · '+fmtT(m.s)+' · RP '+(m.rp>=0?'+':'')+m.rp+' · +'+m.g+' 🪙'+
    (!m.w&&m.kb?' · '+m.kb+' ('+m.kg+') মেরেছে':'')+' · '+ago(m.t);
   row(c,nm,ds,'',()=>{},true);
  });
 }
 function achR(c){
  checkUnlocks(true);
  const total=GOALS.length,got=GOALS.filter(done).length;
  head(c,'🏅 অ্যাচিভমেন্ট  '+got+'/'+total);
  sv.achC=sv.achC||{};
  GOALS.slice().sort((a,b)=>(done(b)&&!sv.achC[b[0]])-(done(a)&&!sv.achC[a[0]])||(done(a)-done(b))).forEach(g=>{
   const [cur,max]=g[4](stats()),ok=cur>=max,cl=!!sv.achC[g[0]],pct=Math.min(100,Math.round(cur/max*100));
   const rw=(g[5].g?g[5].g+' 🪙':'')+(g[5].d?' '+g[5].d+' 💎':'');
   const desc=g[3]+' · পুরস্কার '+rw+'<div class="bfpb"><i style="width:'+pct+'%"></i></div><small>'+Math.min(cur,max).toLocaleString('en')+' / '+max.toLocaleString('en')+'</small>';
   row(c,g[1]+' '+g[2],desc,cl?'নেওয়া হয়েছে':ok?'নাও':pct+'%',()=>{
    sv.gold+=g[5].g||0;sv.dia+=g[5].d||0;sv.achC[g[0]]=1;save();say('🏅 +'+rw);rerender();refreshLobby();
   },!ok||cl);
  });
 }
 function mk(id,fn,title){
  const b=document.createElement('button');b.id=id;b.style.display='none';b.textContent=title;
  b.onclick=()=>openM(title,fn);document.body.appendChild(b);return b;
 }
 mk('histBtn',histR,'📜 ম্যাচ হিস্ট্রি');
 mk('achBtn',achR,'🏅 অ্যাচিভমেন্ট');
 window.bfExtras={goals:GOALS,check:checkUnlocks,claimable:claimable};
})();
