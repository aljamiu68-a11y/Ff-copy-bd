/* BANGLA FIRE · js/ui/daily-banner.js
 * Daily event banner shown once a day. */
(function(){
 const $=id=>document.getElementById(id);
 const SL=[
  {bg:'linear-gradient(120deg,#7c2d12,#ea580c 55%,#fbbf24)',ic:'🎖',tag:'নতুন সিজন',t:'বুয়াহ পাস',p:'১০০ টিয়ার পুরস্কার জিতে নাও। প্রতি ম্যাচে বাড়ছে তোমার লেভেল!',b:'পাস দেখো',go:()=>{const e=$('bpBtn');if(e)e.click();}},
  {bg:'linear-gradient(120deg,#4c1d95,#7c3aed 55%,#f0abfc)',ic:'🎰',tag:'লাক রয়্যাল',t:'লাক রয়্যাল স্পিন',p:'ঘুরিয়ে জিতে নাও দুর্লভ স্কিন, ইমোট আর বান্ডেল।',b:'স্পিন করো',go:()=>{const e=document.querySelector('.nb[data-s="Royale"]');if(e)e.click();}},
  {bg:'linear-gradient(120deg,#064e3b,#059669 55%,#fde047)',ic:'🎁',tag:'ইভেন্ট',t:'দৈনিক ইভেন্ট ও লগইন গিফট',p:'আজকের পুরস্কার এখনই ক্লেইম করো, কাল আবার এসো!',b:'ইভেন্ট দেখো',go:()=>{const e=document.querySelector('.nb[data-s="Events"]');if(e)e.click();}},
  {bg:'linear-gradient(120deg,#7f1d1d,#dc2626 55%,#fb923c)',ic:'🎯',tag:'মিশন',t:'ডেইলি মিশন',p:'মিশন শেষ করে কয়েন আর ডায়মন্ড কামাও।',b:'মিশন দেখো',go:()=>{const e=document.querySelector('.nb[data-s="Missions"]');if(e)e.click();}}
 ];
 let idx=0,timer=null;
 const sl=$('ffBnSl'),dots=$('ffBnDots');
 SL.forEach((d,i)=>{
  const s=document.createElement('div');s.className='ffBs';s.style.background=d.bg;
  s.innerHTML='<div class="big">'+d.ic+'</div><span class="tag">'+d.tag+'</span><h2>'+d.t+'</h2><p>'+d.p+'</p><button>'+d.b+'</button>';
  s.querySelector('button').onclick=()=>{close();setTimeout(d.go,120);};
  sl.appendChild(s);
  const k=document.createElement('i');k.onclick=()=>{go(i);auto();};dots.appendChild(k);
 });
 function go(i){idx=(i+SL.length)%SL.length;[...sl.children].forEach((e,j)=>e.classList.toggle('on',j===idx));[...dots.children].forEach((e,j)=>e.classList.toggle('on',j===idx));}
 function auto(){clearInterval(timer);timer=setInterval(()=>go(idx+1),3500);}
 function today(){return new Date().toISOString().slice(0,10);}
 function suppressed(){try{return localStorage.getItem('bfBannerDay')===today();}catch(e){return false;}}
 function close(){
  clearInterval(timer);$('ffBn').classList.remove('on');
  try{if($('ffBnChk').checked)localStorage.setItem('bfBannerDay',today());}catch(e){}
 }
 function show(){if(suppressed())return;$('ffBnChk').checked=false;go(0);auto();$('ffBn').classList.add('on');}
 $('ffBnX').onclick=close;
 $('ffBn').addEventListener('pointerdown',e=>{if(e.target===$('ffBn'))close();});
 const ls=$('loginScr');
 if(ls){let was=getComputedStyle(ls).display!=='none';
  new MutationObserver(()=>{const now=getComputedStyle(ls).display!=='none';if(was&&!now)setTimeout(show,500);was=now;}).observe(ls,{attributes:true,attributeFilter:['style','class']});}
 window.ffShowBanner=show;
})();
