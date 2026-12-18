/* BANGLA FIRE · js/game/09-movement-ai.js
 * Movement, line of sight, bot AI, air drops and the zone.
 * Classic script (shared global scope, loaded in order from index.html).
 * Declares: jump(), move(), sees(), bot(), playerFire(), giveGun(), spawnAir(), stepAir(), stepZone()
 */
function jump(){if(state!=='play'||!me)return;if(me.emo)me.emo=null;if(me.onPlane){me.onPlane=false;say('Skydiving! Steer with the stick');return;}if(me.y===0&&!me.car&&!me.down){me.crouch=false;const nearLow=solids.some(s=>s.h<=2.2&&Math.hypot((s.x0+s.x1)/2-me.x,(s.z0+s.z1)/2-me.z)<3);me.vy=nearLow?8.8:7;if(nearLow)move(me,Math.sin(yaw)*1.25,Math.cos(yaw)*1.25);}}

function move(c,dx,dz){
 const ok=(x,z)=>Math.abs(x)<HALF-1&&Math.abs(z)<HALF-1&&!solids.some(s=>c.y<s.h&&x>s.x0-.45&&x<s.x1+.45&&z>s.z0-.45&&z<s.z1+.45&&!(c.x>s.x0-.45&&c.x<s.x1+.45&&c.z>s.z0-.45&&c.z<s.z1+.45));
 let moved=false;
 if(ok(c.x+dx,c.z)){c.x+=dx;moved=!!dx;}
 if(ok(c.x,c.z+dz)){c.z+=dz;moved=moved||!!dz;}
 return moved;
}
function sees(a,b){
 const o=new T.Vector3(a.x,a.y+1.7,a.z),d=new T.Vector3(b.x-a.x,b.y-a.y-.3,b.z-a.z),len=d.length();d.normalize();
 if(smokes.length){const ax=a.x,az=a.z,bx=b.x,bz=b.z,dx=bx-ax,dz=bz-az,L2=dx*dx+dz*dz||1;for(const q of smokes){if(q.a<.8)continue;const t=Math.max(0,Math.min(1,((q.x-ax)*dx+(q.z-az)*dz)/L2)),px=ax+dx*t-q.x,pz=az+dz*t-q.z;if(px*px+pz*pz<q.r*q.r*.8)return false;}}
 return !solids.some(s=>rayBox(o,d,s)<len);
}
function bot(b,dt){
 if(b.down)return false;
 if(b.stun>0){b.stun-=dt;return false;}
 b.think-=dt;if(b.gren===undefined)b.gren=R()<.5?1:0;b.gcd=(b.gcd===undefined?rnd(4,8):b.gcd)-dt;
 if(b.think<=0){
  b.think=rnd(.4,.9);
  let best=null,bd=Math.min(48,GUNS[b.gun].range);
  for(const c of chars){if(c===b||c.dead||c.y>3||c.team===b.team||(c===me&&me.bush>0))continue;const d=Math.hypot(c.x-b.x,c.z-b.z);if(d<bd&&sees(b,c)){bd=d;best=c;}}
  for(const dc of decoys){if(dc.team===b.team)continue;const d=Math.hypot(dc.x-b.x,dc.z-b.z);if(d<bd&&sees(b,dc)){bd=d;best=dc;}}
  if(best&&best!==b.target)b.aim=rnd(.6,1.3)*DIF[sv.diff].aim;
  b.target=best;
  const out=Math.hypot(b.x-zone.x,b.z-zone.z)>zone.r*.85;
  if(out){b.tx=zone.x+rnd(-8,8);b.tz=zone.z+rnd(-8,8);}
  else if(best){const ex=best.x-b.x,ez=best.z-b.z,el=Math.hypot(ex,ez)||1,ux=ex/el,uz=ez/el,sd=R()<.5?1:-1;
   if(b.hp<35){b.tx=b.x-ux*14;b.tz=b.z-uz*14;}
   else if(el>26){b.tx=b.x+ux*9-uz*sd*3;b.tz=b.z+uz*9+ux*sd*3;}
   else if(el<9){b.tx=b.x-ux*5-uz*sd*5;b.tz=b.z-uz*5+ux*sd*5;}
   else{b.tx=b.x-uz*sd*7;b.tz=b.z+ux*sd*7;if(R()<.22&&b.y===0)b.vy=7.2;}}
  else if(chars.some(k=>k.down&&!k.dead&&k.team===b.team&&k!==b)){const k=chars.find(k=>k.down&&!k.dead&&k.team===b.team&&k!==b);b.tx=k.x;b.tz=k.z;}
  else if(b.ally&&!me.dead&&Math.hypot(me.x-b.x,me.z-b.z)>8){b.tx=me.x+rnd(-4,4);b.tz=me.z+rnd(-4,4);}
  else if(Math.hypot(b.tx-b.x,b.tz-b.z)<2||R()<.08){b.tx=zone.nx+rnd(-zone.nr,zone.nr)*.7;b.tz=zone.nz+rnd(-zone.nr,zone.nr)*.7;}
 }

 if(!b.target&&b.hp<100)b.hp=Math.min(100,b.hp+dt*2.5);
 const dx=b.tx-b.x,dz=b.tz-b.z,l=Math.hypot(dx,dz);
 let moving=false;
 if(b.chill>0)b.chill-=dt;const bsp=(b.chill>0?2.1:4.2);
 if(l>1){moving=move(b,dx/l*bsp*dt,dz/l*bsp*dt);if(!moving){b.tx=b.x+rnd(-12,12);b.tz=b.z+rnd(-12,12);}b.face=Math.atan2(dx,dz);}
 const t=b.target;
 if(t&&!t.dead&&b.gren>0&&b.gcd<=0&&t.y<1){const d=Math.hypot(t.x-b.x,t.z-b.z);if(d>11&&d<30){b.gren--;b.gcd=rnd(6,10);botGren(b,t);}else b.gcd=1;}
 if(t&&!t.dead){
  b.face=Math.atan2(t.x-b.x,t.z-b.z);b.aim-=dt;
  if(b.aim<=0&&b.cd<=0&&sees(b,t)){
   const d=new T.Vector3(t.x-b.x,t.y-b.y-.3,t.z-b.z),len=d.length();d.normalize();
   const e=(.045+len*.0004)*DIF[sv.diff].err;d.x+=rnd(-e,e);d.y+=rnd(-e,e)*.5;d.z+=rnd(-e,e);d.normalize();
   shoot(b,d);b.cd*=1.8;
   if(b.ammo<=0){b.ammo=GUNS[b.gun].mag;b.cd=2;}
  }
 }
 return moving;
}
function playerFire(){if(me.onPlane||me.down)return;
 if(me.cd>0||me.rel>0||me.y>0)return;
 if(me.ammo<=0)return reload();
 me.healing=0;
 const look=new T.Vector3();cam.getWorldDirection(look);
 const r=cast(cam.position,look,250,me);
 const point=cam.position.clone().addScaledVector(look,r.t);
 const o=new T.Vector3(me.x,me.y+1.55,me.z);
 /* aim assist: nearest visible enemy close to the crosshair */
 let best=sv.assist?.994:2;
 for(const c of chars){if(c===me||c.dead||c.team===me.team)continue;
  const p=new T.Vector3(c.x,c.y+1.4,c.z),v=p.clone().sub(cam.position).normalize(),k=v.dot(look);
  if(k>best&&sees(me,c)){best=k;point.copy(p);}}
 me.face=yaw;
 shoot(me,point.sub(o).normalize());
 {const rc=([.006,.005,.03,.05,.004,.02,.012,.005,.035,.055,.014,.008,.009,.032,.006,.009,.022,.013,.025,.015][me.gun]||.01)*(me.grp?.7:1);pitch=Math.min(.6,pitch+rc);yaw+=rnd(-1,1)*rc*.5;}
}
function giveGun(g){me.spare+=40;if(me.inv[0]!==g&&me.inv[1]!==g){me.mags[me.gun]=me.ammo;const slot=me.inv[1]===null?1:me.inv.indexOf(me.gun);me.inv[slot]=g;me.gun=g;me.ammo=Math.round(GUNS[g].mag*(1+((sv.att&&sv.att.mag)||0)*.2));me.rel=0;}}
function spawnAir(){
 let x,z,kk=0;do{[x,z]=spot();}while(Math.hypot(x-zone.x,z-zone.z)>zone.r*.85&&++kk<40);
 const g=new T.Group();box(g,1.4,1.1,1.4,0xc0392b,0,.55,0);box(g,1.45,.2,1.45,0xf1c40f,0,1.1,0);
 const ch=new T.Mesh(new T.SphereGeometry(1.8,14,6,0,Math.PI*2,0,Math.PI/2),new T.MeshLambertMaterial({color:0xffffff,side:T.DoubleSide}));ch.position.y=3.6;g.add(ch);
 const bm=new T.Mesh(new T.CylinderGeometry(.25,.25,90,8,1,true),new T.MeshBasicMaterial({color:0xff3b30,transparent:true,opacity:.35,depthWrite:false}));bm.position.y=45;g.add(bm);
 g.position.set(x,70,z);scene.add(g);airs.push({g,ch,x,z,y:70,landed:false});say('Airdrop incoming! Check the map');feed('✈ Airdrop dropped');
}
function stepAir(dt){
 airT-=dt;if(airT<=0){airT=55;spawnAir();}
 for(let i=airs.length-1;i>=0;i--){const a=airs[i];
  if(!a.landed){a.y=Math.max(0,a.y-7*dt);a.g.position.y=a.y;if(a.y===0){a.landed=true;a.ch.visible=false;}}
  else if(!me.dead&&me.y<1&&Math.hypot(a.x-me.x,a.z-me.z)<2.3){const g=R()<.5?3:2;giveGun(g);me.armor=100;me.med=Math.min(5,me.med+2);me.walls+=2;me.spare+=60;say('Airdrop: '+GUNS[g].n+' + full armor!');scene.remove(a.g);airs.splice(i,1);}
 }
}
function stepZone(dt){
 const z=zone;
 if(z.wait>0){const w0=z.wait;z.wait-=dt;if(w0>10&&z.wait<=10&&z.wait>0){say('Zone shrinks in 10 seconds!');snd(440,.2,.4,'square');}if(z.wait<=0){z.shrink=25;z.from={x:z.x,z:z.z,r:z.r};say('The zone is shrinking!');}}
 else if(z.shrink>0){
  z.shrink=Math.max(0,z.shrink-dt);const k=1-z.shrink/25,f=z.from;
  z.x=f.x+(z.nx-f.x)*k;z.z=f.z+(z.nz-f.z)*k;z.r=f.r+(z.nr-f.r)*k;
  if(z.shrink===0){z.stage++;z.wait=18;const nr=z.r*.55,a=R()*6.28,o=R()*(z.r-nr);z.nx=z.x+Math.cos(a)*o;z.nz=z.z+Math.sin(a)*o;z.nr=nr<6?1:nr;}
 }
 zoneMesh.position.set(z.x,20,z.z);zoneMesh.scale.set(z.r,1,z.r);
}
