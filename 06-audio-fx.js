/* BANGLA FIRE · js/game/06-audio-fx.js
 * Sound effects, particles, kill feed and on-screen messages.
 * Classic script (shared global scope, loaded in order from index.html).
 * Declares: noiseHit(), gunSnd(), stepSnd(), ensureAudio(), uiClick(), bgmStep, BGM_NOTES, snd(), puff(), shockwave(), popDmg(), say(), feed()
 */
let noiseBuf;
function noiseHit(freq,dur,vol){try{if(!ac||!sv.sound)return;const t=ac.currentTime;if(!noiseBuf){noiseBuf=ac.createBuffer(1,ac.sampleRate*.5,ac.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
 const src=ac.createBufferSource();src.buffer=noiseBuf;const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=freq;const e=ac.createGain();e.gain.setValueAtTime(vol,t);e.gain.exponentialRampToValueAtTime(.001,t+dur);src.connect(f).connect(e).connect(master);src.start(t);src.stop(t+dur);}catch(e){}}
function gunSnd(g,vol){noiseHit([3200,2600,1400,1800,3400,2000,2400,3500,1300,1700,2500,2700,2400,1500,3300,2800,2100,2300,1900,1200][g]||2600,[.12,.1,.3,.45,.08,.2,.1,.06,.35,.5,.12,.1,.11,.28,.09,.1,.18,.1,.22,.15][g]||.1,vol*3);snd(160,.14,vol*2,'sine');}
function stepSnd(){noiseHit(500,.06,.05);}
function ensureAudio(){try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.connect(ac.destination);}master.gain.value=sv.vol;if(ac.state==='suspended')ac.resume();}catch(e){}}
function uiClick(){ensureAudio();try{if(!ac||!sv.sound)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type='sine';o.frequency.setValueAtTime(760,t);o.frequency.exponentialRampToValueAtTime(1180,t+.045);g.gain.setValueAtTime(.07,t);g.gain.exponentialRampToValueAtTime(.001,t+.05);o.connect(g).connect(master);o.start(t);o.stop(t+.055);}catch(e){}}
let bgmStep=0;const BGM_NOTES=[146.83,174.61,220,196,146.83,261.63,220,174.61];
setInterval(()=>{
 if(state!=='menu'||!sv.sound||!ac||ac.state!=='running')return;
 try{const t=ac.currentTime,f=BGM_NOTES[bgmStep%BGM_NOTES.length];
  const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(f,t);
  g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.035,t+.04);g.gain.exponentialRampToValueAtTime(.001,t+.44);
  o.connect(g).connect(master);o.start(t);o.stop(t+.46);
  if(bgmStep%2===0){const b=ac.createOscillator(),bg=ac.createGain();b.type='sine';b.frequency.setValueAtTime(f*.5,t);b.frequency.exponentialRampToValueAtTime(f*.25,t+.16);bg.gain.setValueAtTime(.045,t);bg.gain.exponentialRampToValueAtTime(.001,t+.18);b.connect(bg).connect(master);b.start(t);b.stop(t+.2);}
  bgmStep++;
 }catch(e){}
},520);
document.addEventListener('pointerdown',e=>{ensureAudio();if(state==='menu'&&e.target.closest('button'))uiClick();},{passive:true});
function snd(f,dur,vol,type){try{if(!ac||!sv.sound)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type||'sawtooth';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.25,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(master);o.start(t);o.stop(t+dur);}catch(e){}}
function puff(x,y,z,col,n){for(let i=0;i<n&&parts.length<80;i++){const m=new T.Mesh(boxG,mat(col));m.scale.setScalar(.06+R()*.08);m.position.set(x,y,z);scene.add(m);parts.push({m,vx:rnd(-2,2),vy:rnd(1,4),vz:rnd(-2,2),t:.5+R()*.3});}}
function shockwave(x,y,z,col=0xf59e0b,maxR=8){const m=new T.Mesh(new T.RingGeometry(.4,.9,24),new T.MeshBasicMaterial({color:col,transparent:true,opacity:.85,side:T.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.set(x,y+.12,z);scene.add(m);let t=0;const iv=setInterval(()=>{t+=.04;const k=1+t*maxR*2.5;m.scale.set(k,k,1);m.material.opacity=Math.max(0,.85-t*2.2);if(t>=.4||state!=='play'){clearInterval(iv);scene.remove(m);}},25);}
function popDmg(x,y,z,txt,h){const e=document.createElement('div');e.className='dn'+(h?' h':'');e.textContent=txt;$('hud').appendChild(e);dns.push({e,x,y,z,t:0});}
function say(t){$('msg').textContent=t;msgT=2.5;}
function feed(t,cl,ik){const d=document.createElement('div');const q=t.split(' ▸ ');if(q.length===2){const a=document.createElement('span'),b=document.createElement('span'),ic=document.createElement('i');a.textContent=q[0];b.textContent=q[1];ic.className=ik||(q[0]==='Zone'?'ico z':'ico');d.append(a,ic,b);}else d.textContent=t;if(cl)d.className=cl;$('feed').prepend(d);setTimeout(()=>d.remove(),4500);}
