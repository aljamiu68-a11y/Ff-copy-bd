/* BANGLA FIRE · js/ui/style-picker.js
 * Opens/closes the outfit style picker in the lobby. */
(function(){const g=id=>document.getElementById(id);
 const sb=g('styleBtn'),sw=g('sw');
 if(sb&&sw){sb.onclick=e=>{e.stopPropagation();sw.classList.toggle('open');};
  document.addEventListener('pointerdown',e=>{if(sw.classList.contains('open')&&!sw.contains(e.target)&&e.target!==sb)sw.classList.remove('open');});
  const pl=g('play');if(pl)pl.addEventListener('click',()=>sw.classList.remove('open'));}

 /* tap the character -> round emote slots (runs after the main game script) */
 const wheelInit=()=>{const menu=g('menu');if(menu){
  const EM=[['💃','নাচো'],['🙇','নত হও'],['💪','পেশি'],['🌀','ঘোরো'],['🎉','বিজয় লাফ'],['😊','লাজুক']];
  const ang=[150,190,230,-50,-10,30];
  const w=document.createElement('div');w.id='emoWheel';menu.appendChild(w);
  const place=()=>{const R=Math.min(138,innerHeight*.34);ang.forEach((a,i)=>{const b=w.children[i];if(!b)return;const r=a*Math.PI/180;b.style.setProperty('--x',(Math.cos(r)*R*1.0).toFixed(1)+'px');b.style.setProperty('--y',(Math.sin(r)*R*.95).toFixed(1)+'px');});};
  EM.forEach((e,i)=>{const b=document.createElement('button');b.innerHTML='<i>'+e[0]+'</i><b>'+e[1]+'</b>';b.style.transitionDelay=(i*25)+'ms';
   b.onclick=ev=>{ev.stopPropagation();window.lbEmo={t:2.8,k:i};w.classList.remove('on');};w.appendChild(b);});
  place();addEventListener('resize',place);
  const open=v=>{place();w.classList.toggle('on',v===undefined?!w.classList.contains('on'):v);menu.classList.toggle('ew',w.classList.contains('on'));};
  const eb=g('lbEmoBtn');if(eb)eb.onclick=ev=>{ev.stopPropagation();open();};
  const pl=g('play');if(pl)pl.addEventListener('click',()=>open(false));
  let d0=null;
  addEventListener('pointerdown',e=>{if(menu.style.display==='none'||!(e.target===menu||(e.target.tagName==='CANVAS'&&e.target.id!=='map')))return;d0={x:e.clientX,y:e.clientY,t:performance.now()};},true);
  addEventListener('pointerup',e=>{if(!d0)return;const m=Math.hypot(e.clientX-d0.x,e.clientY-d0.y),dt=performance.now()-d0.t;d0=null;
   if(m>10||dt>450)return;
   const nx=e.clientX/innerWidth,ny=e.clientY/innerHeight;
   if(Math.abs(nx-.5)<.16&&ny>.12&&ny<.92)open();else open(false);},true);
  addEventListener('pointerdown',e=>{if(w.classList.contains('on')&&!w.contains(e.target)&&e.target.tagName!=='CANVAS'&&e.target!==menu&&e.target!==eb)open(false);},true);
 }};
 if(document.readyState==='complete')setTimeout(wheelInit,0);else addEventListener('load',wheelInit);
 const shop=()=>{const b=document.querySelector('.nb[data-s="Shop"]');if(b)b.click();};
 ['gold','dia'].forEach(id=>{const e=g(id);if(e)e.onclick=shop;});
})();
