/* BANGLA FIRE - lobby extras: pet & collection tiles, news card,
   quick buttons (squad invite / mic / chat) and clan badge. */
(function(){
 'use strict';
 const $=id=>document.getElementById(id);
 const menu=$('menu');if(!menu)return;
 const BF=()=>window.BF||null;
 const click=el=>{if(el)el.click();};

 /* ---- pet + collection tiles (same look as the other bottom tiles) ---- */
 function tile(id,ic,label,fn){
  const b=document.createElement('button');b.id=id;b.className='ffb';b.setAttribute('data-ic',ic);b.textContent=label;
  b.onclick=()=>{const x=BF();if(x&&x.NAV[fn])x.NAV[fn]();};menu.appendChild(b);
 }
 tile('ffPetBtn','🐾','পেট','Pets');
 tile('ffColBtn','🗂','কালেকশন','Collection');

 /* ---- news card (rotating event slides) ---- */
 const NEWS=[
  {bg:'linear-gradient(120deg,#7c2d12,#ea580c)',ic:'🎖',t:'বুয়াহ পাস',s:'১০০ টিয়ার পুরস্কার',go:()=>click($('bpBtn'))},
  {bg:'linear-gradient(120deg,#4c1d95,#7c3aed)',ic:'🎰',t:'লাক রয়্যাল',s:'স্পিন করে স্কিন জিতো',go:()=>{const x=BF();x&&x.NAV.Royale();}},
  {bg:'linear-gradient(120deg,#064e3b,#059669)',ic:'🎁',t:'দৈনিক ইভেন্ট',s:'আজকের গিফট নাও',go:()=>{const x=BF();x&&x.NAV.Events();}},
  {bg:'linear-gradient(120deg,#7f1d1d,#dc2626)',ic:'🎯',t:'ডেইলি মিশন',s:'কয়েন আর ডায়মন্ড কামাও',go:()=>{const x=BF();x&&x.NAV.Missions();}}
 ];
 const card=document.createElement('div');card.id='ffNews';
 const dots=document.createElement('div');dots.className='nd';
 NEWS.forEach(d=>{
  const s=document.createElement('div');s.className='ns';s.style.background=d.bg;
  s.innerHTML='<i>'+d.ic+'</i><div><b>'+d.t+'</b><small>'+d.s+'</small></div>';card.appendChild(s);
  dots.appendChild(document.createElement('u'));
 });
 card.appendChild(dots);menu.appendChild(card);
 let ni=0,nt=null;
 function show(i){ni=(i+NEWS.length)%NEWS.length;[...card.querySelectorAll('.ns')].forEach((e,j)=>e.classList.toggle('on',j===ni));[...dots.children].forEach((e,j)=>e.classList.toggle('on',j===ni));}
 show(0);
 card.onclick=()=>NEWS[ni].go();
 function run(){clearInterval(nt);nt=setInterval(()=>{if(getComputedStyle(menu).display!=='none')show(ni+1);},3500);}
 run();

 /* ---- quick buttons ---- */
 const q=document.createElement('div');q.id='ffQuick';
 const inv=document.createElement('button');inv.textContent='👥';inv.title='স্কোয়াড ইনভাইট';
 inv.onclick=()=>{const s=document.querySelector('#sq .sqs');if(s)s.click();};
 const mic=document.createElement('button');mic.textContent='🎤';mic.title='মাইক';
 mic.onclick=()=>{const off=mic.classList.toggle('off');mic.textContent=off?'🎤':'🎤';const x=BF();if(x)x.toast(off?'🎤 মাইক বন্ধ':'🎤 মাইক চালু (ভয়েস সার্ভার চালু হলে কাজ করবে)');};
 const cht=document.createElement('button');cht.textContent='💬';cht.title='চ্যাট';
 cht.onclick=()=>{const b=document.querySelectorAll('#trBar button')[3];click(b);};
 q.appendChild(inv);q.appendChild(mic);q.appendChild(cht);menu.appendChild(q);

 /* ---- clan badge on the profile card ---- */
 const top=$('ltop');
 if(top){
  const cb=document.createElement('div');cb.id='ffClan';cb.className='none';cb.textContent='🛡 ক্লান নেই';
  cb.onclick=()=>click($('guildBtn'));top.appendChild(cb);
  const upd=()=>{
   const x=BF();if(!x)return;const sv=x.getSv();const g=sv&&sv.guild;
   cb.className=g?'':'none';cb.textContent=g?('🛡 '+g.split(' ').map(w=>w[0]).join('').slice(0,3)):'🛡 ক্লান নেই';
  };
  upd();setInterval(upd,1500);
 }
})();
