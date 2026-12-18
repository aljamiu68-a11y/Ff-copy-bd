/* BANGLA FIRE · js/game/14-settings.js
 * Graphics apply and the Settings menu.
 * Classic script (shared global scope, loaded in order from index.html).
 * Declares: applyGfx(), applySet(), tgl, cyc, sld(), copyText(), setR()
 */
function applyGfx(){
 aqLvl=0;aqT=0;aqN=0; const pr=[1,1.25,Math.min(devicePixelRatio,2)][sv.gfx];ren.setPixelRatio(pr);ren.setSize(innerWidth,innerHeight);ren.shadowMap.enabled=!!sv.shadows;
 for(const k in mats)mats[k].needsUpdate=true;for(const k in CG)if(CG[k]&&CG[k].isMaterial)CG[k].needsUpdate=true;
}
function applySet(){
 const rt=document.documentElement.style;rt.setProperty('--cc',XC[sv.xc]);rt.setProperty('--cs',sv.xsz);rt.setProperty('--hs',sv.hud);
 $('cross').className='xh xs-'+XSN[sv.xs];const br=sv.bright||1,sa=sv.sat||1;ren.domElement.style.filter=(br===1&&sa===1)?'':'brightness('+br+') saturate('+sa+')';
 if($('feed'))$('feed').style.display=sv.kfeed===0?'none':'flex';
 if($('map'))$('map').style.display=sv.showmm===0?'none':'block';
 if($('hud'))$('hud').classList.toggle('bagOpen',!!sv.bagOpen);
 $('fpsd').style.display=sv.showfps?'block':'none';if(master)master.gain.value=sv.vol;
 const UI_TH=['#fbbf24','#22d3ee','#ef4444','#a855f7','#10b981','#f97316','#ec4899','#38bdf8','#eab308','#84cc16','#f43f5e','#6366f1','#14b8a6','#e2e8f0','#d946ef','#06b6d4','#f59e0b','#4ade80','#fb7185','#818cf8','#2dd4bf','#facc15','#c084fc','#fb923c'];
 rt.setProperty('--ui-acc',sv.uiAcc||UI_TH[(sv.uiTh||0)%UI_TH.length]);
 rt.setProperty('--ui-rad',['2px','8px','14px','24px'][sv.uiRad||1]);
 rt.setProperty('--ui-op',String(sv.uiOp||1));
}
const tgl=(c,n,d,k)=>row(c,n,d,sv[k]?'ON':'OFF',()=>{sv[k]^=1;save();applySet();rerender();});
const cyc=(c,n,d,k,o)=>row(c,n,d,o[sv[k]],()=>{sv[k]=(sv[k]+1)%o.length;save();applySet();rerender();});
function sld(c,n,d,k,mn,mx,st,fmt){const e=document.createElement('div');e.className='row';
 e.innerHTML='<div style="flex:1;text-align:left"><b>'+n+'</b><div class="d">'+d+'</div></div><span class="sv"></span><input type="range" min="'+mn+'" max="'+mx+'" step="'+st+'">';
 const i=e.querySelector('input'),v=e.querySelector('.sv'),f=x=>fmt?fmt(x):x;i.value=sv[k];v.textContent=f(sv[k]);
 i.oninput=()=>{sv[k]=+i.value;v.textContent=f(sv[k]);save();applySet();};c.appendChild(e);}
function copyText(t,ta){try{navigator.clipboard.writeText(t).then(()=>toast('Copied'),()=>{if(ta){ta.select();}toast('Select the text and copy it');});}catch(e){if(ta)ta.select();toast('Select the text and copy it');}}
function setR(c){
 const bar=document.createElement('div');bar.className='tabs';
 TABS.forEach((t,i)=>{const b=document.createElement('button');b.textContent=t;b.className='tb'+(i===setTab?' on':'');b.onclick=()=>{setTab=i;rerender();};bar.appendChild(b);});c.appendChild(bar);
 if(setTab===0){
  head(c,'Basic · Region & Match');
  cyc(c,'Server Region','Preferred matchmaking region','reg',['BANGLADESH','INDIA','GLOBAL']);
  cyc(c,'Weather','Rain and fog reduce how far you can see','wx',['AUTO','CLEAR','RAIN','FOG']);
  cyc(c,'Bot difficulty','Harder bots aim better and pay more coins','diff',['EASY','NORMAL','HARD']);
  head(c,'Craftland Custom Room');
  tgl(c,'Craftland: Low Gravity','Moon jump physics in match','cl_grav');
  tgl(c,'Craftland: Infinite Ammo & Gloo','Never run out of ammo or walls','cl_inf');
  tgl(c,'Craftland: 1-Hit KO','Every bullet deals 999x damage','cl_ohko');
  tgl(c,'Craftland: Turbo Speed x2','Double movement speed for chaos','cl_spd');
 }else if(setTab===1){
  head(c,'Free Fire Sensitivity');
  sld(c,'General','Camera turn speed (0–200 style)','sens',.3,2.5,.1,x=>Math.round(x*80));
  sld(c,'Red Dot / Scope','Extra multiplier while using SCOPE','ssens',.3,2,.1,x=>Math.round(x*100));
  tgl(c,'Invert Y axis','Drag up to look down','inv');
  row(c,'🎯 One-Tap Headshot Preset','General 144 · Red Dot 130 · Aim Assist ON','APPLY',()=>{sv.sens=1.8;sv.ssens=1.3;sv.assist=1;save();applySet();toast('🎯 One-Tap Headshot Preset applied!');rerender();});
  row(c,'🔭 Sniper Precision Preset','General 72 · Scope 60','APPLY',()=>{sv.sens=.9;sv.ssens=.6;save();applySet();toast('🔭 Sniper Precision Preset applied!');rerender();});
  row(c,'♻ Reset Sensitivity','Restore default sensitivity','Reset',()=>{sv.sens=1;sv.ssens=1;save();applySet();toast('Sensitivity Reset!');rerender();});
 }else if(setTab===2){
  head(c,'Controls & Crosshair');
  const pv=document.createElement('div');pv.className='row';pv.innerHTML='<div style="flex:1;text-align:left"><b>Crosshair Preview</b><div class="d">Your crosshair / red dot</div></div><div class="xp"><div class="xh xs-'+XSN[sv.xs]+'"></div></div>';c.appendChild(pv);
  cyc(c,'Crosshair style','Ring, red dot, cross or circle','xs',['RING','RED DOT','CROSS','CIRCLE']);
  cyc(c,'Crosshair colour','Pick what is easiest to see','xc',['RED','GREEN','CYAN','YELLOW','WHITE']);
  sld(c,'Crosshair size','Make it bigger or smaller','xsz',.6,1.8,.1,x=>x.toFixed(1));
  tgl(c,'Aim assist','Nudges shots toward enemies near your crosshair','assist');
  tgl(c,'Red Crosshair Lock','Turn crosshair red when aiming at an enemy','xlock');
  tgl(c,'Auto pick up','ON: walk over loot to take it. OFF: a PICK UP button appears','auto');
  tgl(c,'FF Auto-Loot','Automatically pick up better gear, medkits & tokens','autoloot');
  tgl(c,'Auto-reload','Automatically reload when magazine hits 0','autorel');
  tgl(c,'Always Show Bag Gadgets','Keep all 15 tactical gadgets visible without tapping BAG','bagOpen');
  tgl(c,'Damage numbers','Show numbers when you hit enemies','dnum');
  tgl(c,'Show Kill Feed','Display live elimination feed in match','kfeed');
  tgl(c,'Show Minimap','Display radar & zone minimap in match','showmm');
  sld(c,'Button size','Size of the on-screen buttons','hud',.8,1.3,.05,x=>Math.round(x*100)+'%');
  row(c,'🎛️ Custom HUD Layout','Drag & drop Fire, Jump, Gloo, Scope buttons anywhere','OPEN EDITOR',()=>{closeM();openHudEditor();});
 }else if(setTab===3){
  head(c,'Display · Graphics & UI');
  row(c,'⚡ Smooth Mode','LOW graphics, shadows OFF, 30 FPS cap','APPLY',()=>{sv.gfx=0;sv.shadows=0;sv.fps=0;sv.aq=1;save();toast('Smooth mode on - applies next match');rerender();});
  row(c,'🔥 Ultra Max Graphics','HIGH graphics, Shadows ON, MAX FPS, Vivid Colors','APPLY',()=>{sv.gfx=2;sv.shadows=1;sv.fps=3;sv.aq=0;sv.sat=1.2;save();applySet();toast('🔥 Ultra Max Mode ON!');rerender();});
  cyc(c,'Graphics','Smooth, Standard, or Ultra','gfx',['SMOOTH','STANDARD','ULTRA']);
  tgl(c,'Auto quality','Lowers resolution automatically if laggy','aq');
  tgl(c,'Shadow','Realistic shadows (applies next match)','shadows');
  cyc(c,'High FPS','Frame rate cap','fps',['30','45','60','MAX']);
  tgl(c,'Show FPS','Frame rate counter in match','showfps');
  sld(c,'Brightness','Screen brightness','bright',.7,1.4,.05,x=>Math.round(x*100)+'%');
  sld(c,'Color Vibrance','Saturation boost for vivid FF look','sat',.8,1.5,.05,x=>Math.round(x*100)+'%');
  cyc(c,'UI Theme Accent','24 Free Fire color themes','uiTh',['Bangla Gold','Cyber Cyan','Crimson','Royal Violet','Emerald','Inferno','Sakura','Sky','Solar','Lime','Rose','Indigo','Teal','Arctic','Magenta','Aqua','Amber','Mint','Coral','Periwinkle','Jade','Lemon','Orchid','Tangerine']);
  cyc(c,'Button Corner Style','Sharp FF, Tactical, Rounded, or Pill','uiRad',['Sharp FF','Tactical','Rounded','Pill']);
  sld(c,'HUD Opacity','Panel & button transparency','uiOp',.5,1,.05,x=>Math.round(x*100)+'%');
 }else if(setTab===4){
  head(c,'Sound & Haptics');
  tgl(c,'Sound Effects','Gun, hit and footstep sounds','sound');
  sld(c,'Master Volume','Overall game audio level','vol',0,1,.05,x=>Math.round(x*100)+'%');
  tgl(c,'Headshot Sound FX','Play crisp metallic ting on headshots','hmsnd');
  tgl(c,'Vibration','Phone buzzes when you take damage','vib');
 }else{
  head(c,'Login & Account Session');
  row(c,'Account Status',(auth.loggedIn?('Signed in via '+auth.provider+(auth.email?' ('+auth.email+')':'')):'Guest Session')+' · '+sv.name,auth.provider==='Guest'?'Bind / Login':'Switch / Out',()=>{closeM();openLoginScreen(true);});
  if(auth.loggedIn&&auth.provider==='Guest'){
   row(c,'🔗 Bind Guest Progress','Link this Guest save to an Email/Google account','Bind Now',()=>{closeM();openLoginScreen(true,true);});
  }
  if(auth.loggedIn){
   row(c,'🚪 Log Out','Sign out and return to login screen','Log Out',()=>{auth.loggedIn=false;saveAuth();closeM();openLoginScreen(true);toast('Logged out');});
  }
  const nm=document.createElement('div');nm.className='row';nm.innerHTML='<div style="flex:1;text-align:left"><b>Player name</b><div class="d">Shown in the lobby and above you in matches</div></div><input type="text" maxlength="12">';
  const ni=nm.querySelector('input');ni.value=sv.name;ni.oninput=()=>{sv.name=ni.value.trim().slice(0,12)||'Player';save();$('pname').value=sv.name;$('av').textContent=sv.name[0].toUpperCase();};c.appendChild(nm);
  row(c,'Player ID',sv.id+' · Level '+(1+Math.floor(sv.xp/100)),'Copy ID',()=>copyText(sv.id));
  head(c,'Backup (download) & restore (upload)');
  const code=btoa(unescape(encodeURIComponent(JSON.stringify(sv)))),w=document.createElement('div');
  w.innerHTML='<div class="d" style="margin:4px 0">Downloads are blocked inside this page, so your progress is a text code. Copy it, then paste it on another device to restore.</div>';
  const t1=document.createElement('textarea');t1.readOnly=true;t1.value=code;w.appendChild(t1);
  const b1=document.createElement('button');b1.textContent='Copy backup code';b1.className='tb on';b1.style.cssText='margin:6px 0 10px;width:100%';b1.onclick=()=>copyText(code,t1);w.appendChild(b1);
  const t2=document.createElement('textarea');t2.placeholder='Paste a backup code here';w.appendChild(t2);
  const b2=document.createElement('button');b2.textContent='Restore from code';b2.className='tb';b2.style.cssText='margin:6px 0;width:100%';
  const restore=txt=>{try{const o=JSON.parse(decodeURIComponent(escape(atob(txt.trim()))));if(!o||typeof o.gold!=='number'||typeof o.xp!=='number')throw 0;const n=D0();for(const k in o){if(o[k]&&typeof o[k]==='object'&&!Array.isArray(o[k]))Object.assign(n[k],o[k]);else n[k]=o[k];}sv=n;if(!sv.oc[sv.color])sv.oc[sv.color]=1;save();setOutfit();applySet();rerender();toast('Progress restored');}catch(e){toast('That code is not valid');}};
  b2.onclick=()=>restore(t2.value);w.appendChild(b2);
  const fi=document.createElement('input');fi.type='file';fi.accept='.txt';fi.style.cssText='width:100%;font-size:12px;margin-bottom:8px';fi.onchange=()=>{const f=fi.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>restore(String(rd.result));rd.readAsText(f);};w.appendChild(fi);
  c.appendChild(w);
  head(c,'Danger zone');
  row(c,'Reset progress','Deletes coins, unlocks and stats',resetArm?'Tap to confirm':'Reset',()=>{if(!resetArm){resetArm=1;rerender();return;}resetArm=0;sv=D0();save();setOutfit();applySet();rerender();});
 }
}
