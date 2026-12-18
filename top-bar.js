/* BANGLA FIRE · js/ui/top-bar.js
 * Top-right bar: membership + offline download center. File list below must match sw.js. */
(function(){
 const $=id=>document.getElementById(id);
 const bar=$('lcur');if(!bar)return;
 const mem=document.createElement('button');mem.id='ffMem';mem.textContent='👑';mem.title='মেম্বারশিপ';
 const dl=document.createElement('button');dl.id='ffDl';dl.textContent='⬇';dl.title='ডাউনলোড';
 bar.appendChild(mem);bar.appendChild(dl);
 const FILES=[['index.html',15215],['css/base.css',4776],['css/hud.css',5377],['css/screens.css',16581],['css/lobby.css',42732],['css/ff-lobby.css',9995],['css/ff-banner.css',2336],['css/ff-top.css',1757],['css/animation.css',8896],['css/hud-polish.css',1326],['js/game/00-setup.js',959],['js/game/01-data-maps.js',11075],['js/game/02-world.js',24612],['js/game/03-character-assets.js',9215],['js/game/04-character.js',10490],['js/game/05-match.js',10561],['js/game/06-audio-fx.js',4446],['js/game/07-combat.js',14867],['js/game/08-abilities.js',17069],['js/game/09-movement-ai.js',6752],['js/game/10-game-loop.js',37156],['js/game/11-save-data.js',9423],['js/game/12-lobby-scene.js',17613],['js/game/13-menus-store.js',17653],['js/game/14-settings.js',10931],['js/game/15-menus-progress.js',17374],['js/game/16-game-modes.js',5148],['js/game/17-input.js',5605],['js/game/18-login-social.js',5066],['js/game/19-lobby-widgets.js',10931],['js/game/20-sound-extra.js',9964],['js/ui/style-picker.js',2752],['js/ui/i18n-bn.js',52951],['js/pwa/register-sw.js',221],['js/ui/daily-banner.js',3287],['js/ui/top-bar.js',7546],['js/ui/lobby-extra.js',3823],['lib/three.min.js',603445],['manifest.json',865],['icon-192.png',88001],['icon-512.png',550537],['js/ui/leaderboard-client.js',4460],['about.html',4048],['css/about.css',2331],['js/game/21-stability.js',2007],['js/game/22-smooth-move.js',1206],['css/ff-motion.css',4398],['css/ff-online.css',2145],['js/net/api.js',3037],['js/net/mp.js',11169],['js/ui/ui-motion.js',4891],['js/ui/ui-sfx.js',8512],['css/ff-extras.css',1374],['js/game/23-ff-extras.js',9259]];
 const TOTAL=FILES.reduce((a,f)=>a+f[1],0),CN='bangla-fire-v13';
 const mb=n=>(n/1048576).toFixed(1)+' MB';
 const css1='display:flex;gap:10px;align-items:center;padding:8px 10px;margin-bottom:6px;text-align:left;border-radius:10px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);color:#fff';
 const btnCss='flex:none;min-width:96px;padding:9px 12px;border:0;border-radius:10px;background:linear-gradient(#ffd04a,#ff8a1a);color:#1a1000;font:900 13px system-ui;cursor:pointer';
 function item(ic,t,d){const r=document.createElement('div');r.style.cssText=css1;r.innerHTML='<span style="font-size:24px">'+ic+'</span><div style="flex:1;min-width:0"><b style="font:800 14px system-ui">'+t+'</b><div class="dd" style="font:600 11px system-ui;opacity:.78">'+d+'</div></div>';return r;}
 async function isCached(){try{const c=await caches.open(CN);for(const f of FILES){if(!(await c.match(f[0])))return false;}return true;}catch(e){return false;}}
 async function download(btn,desc,bar,fill){
  if(!('caches' in window)||location.protocol==='file:'){desc.textContent='এই গেম http/https লিংক থেকে খুললে অফলাইন ডাউনলোড চলে (ফাইল থেকে সরাসরি খুললে নয়)';return;}
  btn.disabled=true;btn.style.opacity='.6';bar.style.display='block';let got=0;
  try{
   const c=await caches.open(CN);
   for(const [f,sz] of FILES){
    const r=await fetch(f,{cache:'reload'});if(!r.ok)throw new Error(f);
    await c.put(f,r);got+=sz;fill.style.width=Math.round(got/TOTAL*100)+'%';desc.textContent='ডাউনলোড হচ্ছে… '+mb(got)+' / '+mb(TOTAL);
    await new Promise(z=>setTimeout(z,120));
   }
   desc.textContent='✓ ডাউনলোড সম্পূর্ণ ('+mb(TOTAL)+') — এখন ইন্টারনেট ছাড়াও খেলা যাবে';btn.textContent='আপডেট';
  }catch(e){desc.textContent='ডাউনলোড হয়নি, ইন্টারনেট দেখে আবার চেষ্টা করো';fill.style.width='0%';}
  btn.disabled=false;btn.style.opacity='1';
 }
 dl.onclick=async()=>{
  const m=$('modal'),b=$('mb');if(!m||!b)return;
  $('mt').textContent='⬇ ডাউনলোড সেন্টার';b.innerHTML='';
  const a1=item('📲','গেম অ্যাপ','ফোনের হোম স্ক্রিনে ইনস্টল করো');
  const ib=document.createElement('button');ib.textContent='ইনস্টল';ib.style.cssText=btnCss;
  ib.onclick=()=>{$('mx').click();setTimeout(()=>{const a=$('appBtn');if(a)a.click();},120);};a1.appendChild(ib);b.appendChild(a1);
  const a2=item('📦','অফলাইন গেম ডেটা','ম্যাপ, অস্ত্র, স্কিন, ক্যারেক্টার ('+mb(TOTAL)+')');
  const desc=a2.querySelector('.dd');
  const bar=document.createElement('div');bar.style.cssText='display:none;height:6px;border-radius:4px;background:rgba(255,255,255,.2);margin-top:6px;overflow:hidden';
  const fill=document.createElement('div');fill.style.cssText='height:100%;width:0;background:linear-gradient(90deg,#22c55e,#fde047);transition:width .2s';bar.appendChild(fill);a2.children[1].appendChild(bar);
  const db=document.createElement('button');db.textContent='ডাউনলোড';db.style.cssText=btnCss;
  db.onclick=()=>download(db,desc,bar,fill);a2.appendChild(db);b.appendChild(a2);
  const a3=item('🗺','ম্যাপ ও গেম মোড','বারমুডা, কালাহারি, আলপাইন সহ সব ম্যাপ — অফলাইন ডেটার ভেতরেই আছে');
  const ok=document.createElement('span');ok.textContent='✓';ok.style.cssText='font:900 20px system-ui;color:#22c55e;flex:none';a3.appendChild(ok);b.appendChild(a3);
  m.style.display='flex';
  if(await isCached()){desc.textContent='✓ ডাউনলোড সম্পূর্ণ ('+mb(TOTAL)+') — ইন্টারনেট ছাড়াও খেলা যায়';db.textContent='আপডেট';}
 };
 mem.onclick=()=>{
  const m=$('modal'),b=$('mb');if(!m||!b)return;
  $('mt').textContent='👑 মাসিক মেম্বারশিপ';
  const L=[['💎','প্রতিদিন ৫০ ডায়মন্ড','লগইন করলেই বোনাস'],['🪙','২x কয়েন','প্রতি ম্যাচ শেষে বেশি কয়েন'],['🎖','পাস বুস্ট','বুয়াহ পাসে দ্রুত টিয়ার আপ'],['✨','এক্সক্লুসিভ ফ্রেম ও ব্যাজ','শুধু মেম্বারদের জন্য']];
  b.innerHTML=''
   +L.map(x=>'<div style="display:flex;gap:10px;align-items:center;padding:6px 10px;margin-bottom:5px;text-align:left;border-radius:10px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12)"><span style="font-size:22px">'+x[0]+'</span><div style="flex:1"><b style="font:800 14px system-ui;color:#fff">'+x[1]+'</b><div style="font:600 11px system-ui;opacity:.75;color:#fff">'+x[2]+'</div></div></div>').join('')
   +'<button disabled style="width:100%;margin-top:4px;padding:9px;border:0;border-radius:10px;background:#475569;color:#cbd5e1;font:900 14px system-ui">শীঘ্রই আসছে</button>';
  m.style.display='flex';
 };
})();
