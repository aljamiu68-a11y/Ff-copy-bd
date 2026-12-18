/* BANGLA FIRE · js/game/02-world.js
 * Procedural world builder, jeeps and loot drops.
 * Classic script (shared global scope, loaded in order from index.html).
 * Declares: world(), LM, makeJeep(), toggleCar(), RAR, drop()
 */
function world(){
 const MAP=MAPS[mapI()];
 scene=new T.Scene();scene.background=new T.Color(MAP.bg);scene.fog=new T.Fog(MAP.fog,MAP.f0||90,MAP.f1||260);
 scene.add(new T.HemisphereLight(MAP.hs,MAP.hg,MAP.hi));
 const sun=new T.DirectionalLight(MAP.sc,.6);sun.position.set(40,90,20);scene.add(sun,sun.target);sunL=sun;
 rainM=null;wxHemi=scene.children.find(o=>o.isHemisphereLight);wxBase=wxHemi.intensity;wxFlash=0;wxT=8;
 {const w=sv.wx||0;wxMode=w===0?(R()<.65?0:R()<.65?1:2):w-1;
  if(wxMode){const d=MAP.stars?.45:1,col=new T.Color(wxMode===1?0x6b7885:0xc9d1d6).multiplyScalar(d);scene.background=col;scene.fog=wxMode===1?new T.Fog(col.getHex(),25,170):new T.Fog(col.getHex(),8,85);
   wxHemi.intensity=wxBase*(wxMode===1?.7:.9);sun.intensity=wxMode===1?.25:.4;wxBase=wxHemi.intensity;}}
 sun.intensity=MAP.si;sun.castShadow=!!sv.shadows;sun.shadow.mapSize.set(QS[sv.gfx],QS[sv.gfx]);flashL=new T.PointLight(0xffc266,0,14);scene.add(flashL);Object.assign(sun.shadow.camera,{left:-45,right:45,top:45,bottom:-45,near:10,far:220});sun.shadow.bias=-.001;
 const sky=new T.SphereGeometry(450,24,12),col=[],a=new T.Color(MAP.sb),b=new T.Color(MAP.st),q=sky.attributes.position;
 for(let i=0;i<q.count;i++){const c=a.clone().lerp(b,Math.max(0,Math.min(1,q.getY(i)/250)));col.push(c.r,c.g,c.b);}
 sky.setAttribute('color',new T.Float32BufferAttribute(col,3));
 scene.add(new T.Mesh(sky,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,fog:false})));
 const puff=new T.SphereGeometry(8,8,6),white=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:MAP.cl,fog:false});
 if(MAP.stars){const sp=[];for(let i=0;i<500;i++){const u=R()*6.28,v=R()*1.3+.1,rr=420;sp.push(Math.cos(u)*Math.cos(v)*rr,Math.sin(v)*rr,Math.sin(u)*Math.cos(v)*rr);}
  const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(sp,3));scene.add(new T.Points(sg,new T.PointsMaterial({color:0xffffff,size:2.2,sizeAttenuation:false,fog:false})));
  const moon=new T.Mesh(new T.SphereGeometry(16,16,12),new T.MeshBasicMaterial({color:0xf0f4ff,fog:false}));moon.position.set(160,230,-300);scene.add(moon);}
 for(let i=0;i<18;i++){const x=rnd(-250,250),z=rnd(-250,250);for(let j=0;j<4;j++){const m=new T.Mesh(puff,white);m.position.set(x+j*8,rnd(75,80),z+rnd(-5,5));m.scale.set(rnd(.8,1.5),.5,1);scene.add(m);}}
 if(!MAP.stars){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),gr=x.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,250,220,1)');gr.addColorStop(.12,'rgba(255,240,190,.9)');gr.addColorStop(.35,'rgba(255,220,150,.25)');gr.addColorStop(1,'rgba(255,200,120,0)');x.fillStyle=gr;x.fillRect(0,0,128,128);
  const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),blending:T.AdditiveBlending,depthWrite:false,fog:false,transparent:true}));sp.position.set(160,360,80);sp.scale.set(190,190,1);scene.add(sp);}
 const sIdx=scene.children.length;
 const cv=document.createElement('canvas');cv.width=cv.height=256;const g=cv.getContext('2d');g.fillStyle=MAP.gb;g.fillRect(0,0,256,256);
 for(let i=0;i<60;i++){g.globalAlpha=.16;g.fillStyle=MAP.gd[i%5];g.beginPath();g.ellipse(R()*256,R()*256,10+R()*34,8+R()*22,R()*3,0,7);g.fill();}g.globalAlpha=1;
 for(let i=0;i<9000;i++){g.fillStyle=MAP.gd[i%5];g.fillRect(R()*256,R()*256,1+R(),rnd(2,6));}
 for(let i=0;i<300;i++){g.fillStyle='rgba(255,255,255,.06)';g.fillRect(R()*256,R()*256,3,1);}
 const tx=new T.CanvasTexture(cv);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(32,32);tx.anisotropy=8;
 const ground=new T.Mesh(new T.PlaneGeometry(HALF*2,HALF*2),new T.MeshLambertMaterial({map:tx}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
 box(scene,HALF*2+6,1,HALF*2+6,MAP.rim,0,-.56,0);
 box(scene,900,1,900,MAP.water,0,-1.6,0);
 jeeps=[];solids=[];loot=[];chars=[];fx=[];walls=[];
 [[36,36],[-36,36],[36,-36],[-36,-36]].forEach(([wx,wz])=>{
  box(scene,10,.2,10,0x475569,wx,.1,wz);box(scene,10,.3,10,0x334155,wx,3.5,wz);
  [[-4.7,0,.6,10],[4.7,0,.6,10],[-2.8,-4.7,4.2,.6],[2.8,-4.7,4.2,.6],[-2.8,4.7,4.2,.6],[2.8,4.7,4.2,.6]].forEach(([ox,oz,ww,dd])=>{
   solid(wx+ox,wz+oz,ww,dd,3.4);box(scene,ww,3.4,dd,0x64748b,wx+ox,1.7,wz+oz);
  });
  const rmp=box(scene,2.4,.2,6.5,0x94a3b8,wx+6.2,1.75,wz);rmp.rotation.x=-.52;
 });
 if(sv.clMap&&sv.clMap.length){sv.clMap.forEach((v,idx)=>{if(!v)return;const gx=(idx%12-5.5)*5,gz=(Math.floor(idx/12)-5.5)*5;if(v===1){solid(gx,gz,4.2,1.2,3);box(scene,4.2,3,1.2,0x38bdf8,gx,1.5,gz);}else if(v===2){solid(gx,gz,2.2,2.2,1.8);box(scene,2.2,1.8,2.2,0xf59e0b,gx,.9,gz);}});}
 box(scene,HALF*2,.05,7,MAP.road,0,.03,0);box(scene,7,.05,HALF*2,MAP.road,0,.035,0);
 {const wh=0xf2f2f2,sw=0xb4b2aa,pole=0x2a2d33,lampM=cg('lampg',()=>new T.MeshBasicMaterial({color:0xffe9a8}));
  for(const sd of[-1,1])for(const[a,b]of[[5.6,100],[-100,-5.6]]){const c=(a+b)/2,l=b-a;box(scene,1.6,.12,l,sw,sd*4.3,.06,c);box(scene,l,.12,1.6,sw,c,.06,sd*4.3);}
  for(let t=-96;t<=96;t+=8){if(Math.abs(t)<7)continue;box(scene,.3,.06,3.6,wh,0,.06,t);box(scene,3.6,.06,.3,wh,t,.06,0);}
  for(const sd of[-1,1])for(let k=-3;k<=3;k++){box(scene,.55,.06,2.2,wh,k*.9,.06,sd*6.4);box(scene,2.2,.06,.55,wh,sd*6.4,.06,k*.9);}
  for(const t of[-90,-66,-42,-18,18,42,66,90])for(const sd of[-1,1]){
   for(const[lx,lz]of[[sd*5.5,t],[t,sd*5.5]]){box(scene,.14,5.2,.14,pole,lx,2.6,lz);const lh=box(scene,.8,.14,.35,0xffe9a8,lx-(lx===sd*5.5?sd*.3:0),5.25,lz-(lz===sd*5.5?sd*.3:0));lh.material=lampM;solid(lx,lz,.4,.4,5);}}}
 const cols=MAP.hc,glowM=cg('glow',()=>new T.MeshBasicMaterial({color:0xffd980})),wn=(w,h,d,x,y,z)=>{const m=box(scene,w,h,d,MAP.win,x,y,z);if(MAP.glow)m.material=glowM;};
 const RZ=-110;box(scene,HALF*2,.05,20,MAP.rim,0,.04,RZ);box(scene,HALF*2,.08,14,MAP.water,0,.07,RZ);
 {let xa=-HALF;for(const[gx,gw]of[[-60,10],[70,10],[HALF+10,0]]){const xb=Math.min(HALF,gx-gw/2);if(xb>xa){solid((xa+xb)/2,RZ,xb-xa,14,.3).water=1;}xa=gx+gw/2;}}
 for(const gx of[-60,70]){box(scene,10,.25,16,0x8b6b43,gx,.14,RZ);for(const sx of[-1,1])box(scene,.2,.9,16,0x5b4326,gx+sx*5,.7,RZ);}
 const TWL=[];for(const[tx,tz]of[[45,45],[-45,50],[-48,-50],[55,-48],[0,-70]]){
  for(const sx of[-1,1])for(const sz of[-1,1])box(scene,.5,9,.5,0x5b4326,tx+sx*2,4.5,tz+sz*2);
  box(scene,6,.4,6,0x7a5a36,tx,9,tz);box(scene,5.2,2.6,5.2,0x6b4e2e,tx,10.5,tz);box(scene,6.6,.5,6.6,0x3a2a1a,tx,12.1,tz);
  box(scene,1.6,1,.1,0x9fd4ff,tx,10.8,tz+2.62);box(scene,.15,1.6,.15,0x222222,tx+2,13,tz-2);box(scene,.9,.5,.9,0xffe9a0,tx+2,13.9,tz-2);
  for(let k=0;k<5;k++)box(scene,.2,.15,1.6,0x4a361f,tx+2.6,1+k*1.7,tz);
  solid(tx,tz,5,5,13);TWL.push([tx,tz]);}
 for(const[mx,mz]of[[-140,-30],[150,60],[-120,120],[100,-160],[0,160],[-165,-150],[170,-40]]){
  const mt=new T.Mesh(new T.ConeGeometry(11,22,7),mat(MAP.rock));mt.position.set(mx,11,mz);mt.castShadow=true;scene.add(mt);
  const m2=new T.Mesh(new T.ConeGeometry(7,15,6),mat(MAP.rock));m2.position.set(mx+8,7.5,mz+5);scene.add(m2);
  if(MAP.tree==='snow'){const cap=new T.Mesh(new T.ConeGeometry(4.2,7,7),mat(0xffffff));cap.position.set(mx,19,mz);scene.add(cap);}
  solid(mx,mz,22,22,22);}
 for(let i=0;i<90;i++){
  const town=i<45,w=rnd(6,11),d=rnd(6,11);let x,z;if(town){x=rnd(-70,70);z=rnd(-70,70);}else[x,z]=spot();
  const h=town&&R()<.35?rnd(9,15):rnd(3.5,7);
  if(!free(x,z,9)||Math.abs(x)<13||Math.abs(z)<13)continue;
  box(scene,w+.4,.5,d+.4,0x8a8a86,x,.25,z);
  box(scene,w,h,d,cols[i%4],x,h/2,z).material=wallMat(cols[i%4]);box(scene,w+1,.5,d+1,MAP.roof,x,h+.25,z).material=wallMat(MAP.roof);
  if(h<8){const rg=cg('roofC',()=>{const q=new T.ConeGeometry(1,1,4);q.rotateY(Math.PI/4);return q;}),rf=new T.Mesh(rg,mat(MAP.roof));rf.scale.set((w+1.2)/1.414,2.6,(d+1.2)/1.414);rf.position.set(x,h+.5+1.3,z);rf.castShadow=true;scene.add(rf);
   box(scene,.9,2.2,.9,0x8a4b38,x+w*.28,h+2,z-d*.22);box(scene,1.1,.2,1.1,0x555555,x+w*.28,h+3.1,z-d*.22);}
  else{for(const[a,b,c2,e]of[[w+1,.9,.3,0],[w+1,.9,.3,1],[.3,.9,d+1,2],[.3,.9,d+1,3]]){const px=e===2?-(w+.85)/2:e===3?(w+.85)/2:0,pz=e===0?-(d+.85)/2:e===1?(d+.85)/2:0;box(scene,a,b,c2,0x9a9a96,x+px,h+.95,z+pz);}
   box(scene,2,1.1,1.6,0x9aa3a8,x-w*.2,h+1.05,z+d*.15);box(scene,1.8,.15,1.4,0x333333,x-w*.2,h+1.65,z+d*.15);
   const tk=new T.Mesh(cg('tank',()=>new T.CylinderGeometry(.8,.8,1.6,10)),mat(0x7a5a3a));tk.position.set(x+w*.22,h+1.4,z-d*.2);tk.castShadow=true;scene.add(tk);}
  box(scene,2,2.7,.14,0xf1ede2,x,1.35,z+d/2+.04);box(scene,1.6,2.4,.1,0x3b2a1a,x,1.2,z+d/2+.1);box(scene,.12,.12,.08,0xd4af37,x+.5,1.15,z+d/2+.17);
  box(scene,3.2,.22,1.7,0x9b9a95,x,.12,z+d/2+.85);box(scene,2.4,.14,.5,0x8a8a86,x,.07,z+d/2+1.9);
  box(scene,.2,2.9,.2,0xf1ede2,x-1.3,1.5,z+d/2+1.55);box(scene,.2,2.9,.2,0xf1ede2,x+1.3,1.5,z+d/2+1.55);box(scene,3.2,.2,1.8,i%2?0xb23a3a:0x2f6f9f,x,2.95,z+d/2+.85);
  {const lm=box(scene,.25,.25,.1,0xffe9a8,x+.95,2.2,z+d/2+.12);lm.material=glowM;}
  for(const sx of[-1,1]){const bs=new T.Mesh(cg('bush',()=>new T.SphereGeometry(.8,8,6)),mat(MAP.tl[(i+sx+2)%2]));bs.position.set(x+sx*(w/2-.6),.6,z+d/2+.9);bs.scale.set(1,.8,1);scene.add(bs);}
  if(i%3===0){for(let f=-w/2-1.5;f<=w/2+1.5;f+=1.2)box(scene,.12,.9,.12,0xe8e2d0,x+f,.45,z+d/2+3.3);box(scene,w+3.2,.1,.08,0xe8e2d0,x,.8,z+d/2+3.3);box(scene,w+3.2,.1,.08,0xe8e2d0,x,.45,z+d/2+3.3);}
  for(const wy of rowsFor(h))for(const k of[-.3,.3]){
   for(const f of[-1,1]){box(scene,1.3,1.1,.08,0xf4f1e8,x+k*w,wy,z+f*(d/2+.03));wn(1.05,.85,.14,x+k*w,wy,z+f*(d/2+.03));
   box(scene,.08,1.1,1.3,0xf4f1e8,x+f*(w/2+.03),wy,z+k*d);wn(.14,.85,1.05,x+f*(w/2+.03),wy,z+k*d);}}
  solid(x,z,w,d,h+.5);
 }
 {const pc=[0xc0392b,0x2980b9,0xf1c40f,0xecf0f1,0x27ae60,0x2c3e50,0xe67e22,0x8e44ad],gl=cg('hl',()=>new T.MeshBasicMaterial({color:0xfff2b0})),rl=cg('tl',()=>new T.MeshBasicMaterial({color:0xff2a2a}));
  for(let i=0;i<14;i++){const az=i%2===0,t=(R()<.5?-1:1)*rnd(14,95),sd=R()<.5?-1:1,cx=az?sd*2.5:t,cz=az?t:sd*2.5,c=pc[i%8],W=1.9,Lc=4.2,dx=az?W:Lc,dz=az?Lc:W;
   box(scene,dx,.7,dz,c,cx,.75,cz);box(scene,az?W-.1:Lc*.5,.4,az?Lc*.5:W-.1,0x86b8d4,cx,1.3,cz);box(scene,az?W-.2:Lc*.46,.08,az?Lc*.46:W-.2,c,cx,1.55,cz);
   for(const a of[-1,1])for(const b of[-1,1]){box(scene,az?.28:.8,.7,az?.8:.28,0x151515,cx+(az?a*(W/2):b*(Lc/2-.8)),.35,cz+(az?b*(Lc/2-.8):a*(W/2)));}
   for(const a of[-1,1]){box(scene,az?.4:.1,.18,az?.1:.4,0xfff2b0,cx+(az?a*.6:Lc/2),.85,cz+(az?Lc/2:a*.6)).material=gl;box(scene,az?.4:.1,.18,az?.1:.4,0xff2a2a,cx+(az?a*.6:-Lc/2),.85,cz+(az?-Lc/2:a*.6)).material=rl;}
   solid(cx,cz,dx,dz,1.6);}}
 const leafG=new T.ConeGeometry(2,4.5,7),rockG=new T.DodecahedronGeometry(1.4);
 for(let i=0,TN=Math.round(260*(MAP.dn||1));i<TN;i++){
  const[x,z]=spot();
  if(i<200){
   if(MAP.tree==='cactus'){const cc=MAP.tl[i%2];box(scene,.8,3.4,.8,cc,x,1.7,z);box(scene,1,.35,.35,cc,x+.6,2.1,z);box(scene,.35,1.1,.35,cc,x+1.05,2.6,z);if(i%3)box(scene,1,.35,.35,cc,x-.6,1.6,z),box(scene,.35,.9,.35,cc,x-1.05,2,z);solid(x,z,1,1,3.4);}
   else{const th=1+R()*.5,tr=new T.Mesh(cg('trunk',()=>new T.CylinderGeometry(.2,.4,3.2,7)),mat(i%2?0x5b3a1e:0x6b4423));tr.position.set(x,1.6*th,z);tr.scale.y=th;tr.castShadow=true;scene.add(tr);
   const tc=new T.Color(MAP.tl[i%2]).multiplyScalar(.8+(i%4)*.1).getHex(),sc=.8+R()*.5;
   [[3.2,1.35],[4.5,1.1],[5.7,.85],[6.8,.55]].forEach(([y,k],ti)=>{const l=new T.Mesh(leafG,mat(MAP.tree==='snow'&&ti>=2?0xffffff:tc));l.position.set(x+(R()-.5)*.25,y*th*.9+.3,z+(R()-.5)*.25);l.rotation.y=R()*6;l.scale.set(k*sc,.7,k*sc);l.castShadow=true;scene.add(l);});solid(x,z,.8,.8,3);}}
  else{const m=new T.Mesh(rockG,mat(new T.Color(MAP.rock).multiplyScalar(.75+R()*.4).getHex()));m.position.set(x,.6,z);m.castShadow=true;m.rotation.set(R(),R(),R());m.scale.set(.8+R()*.9,.5+R()*.6,.8+R()*.9);scene.add(m);solid(x,z,2.2,2.2,1.8);}
 }
 if(MAP.tree!=='cactus'||1){const tg=cg('tuft',()=>new T.ConeGeometry(.1,.55,4)),gc=[new T.Color(MAP.tl[0]).multiplyScalar(1.15).getHex(),new T.Color(MAP.tl[1]).multiplyScalar(1.3).getHex(),MAP.gd[1]];
  for(let i=0;i<260;i++){const[x,z]=spot();if(Math.abs(x)<5||Math.abs(z)<5)continue;for(let k=0;k<4;k++){const m=new T.Mesh(tg,mat(gc[(i+k)%3]));m.position.set(x+(R()-.5)*.5,.27,z+(R()-.5)*.5);m.rotation.set((R()-.5)*.5,0,(R()-.5)*.5);m.scale.set(1,.7+R()*.9,1);scene.add(m);}}}
 mergeStatic(sIdx,scene.children.length);
 {const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='rgba(255,255,255,0)';x.clearRect(0,0,128,128);
  for(let i=0;i<70;i++){x.strokeStyle='rgba(255,255,255,'+(.1+R()*.25)+')';x.lineWidth=1+R()*1.5;const yy=R()*128,xx=R()*128,w=8+R()*26;x.beginPath();x.moveTo(xx,yy);x.quadraticCurveTo(xx+w/2,yy-3,xx+w,yy);x.stroke();}
  const mk=(rx,ry)=>{const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);return t;},t1=mk(70,70),t2=mk(60,2);wtx=[t1,t2];
  const sea=new T.Mesh(new T.PlaneGeometry(900,900),new T.MeshBasicMaterial({map:t1,transparent:true,opacity:.55,depthWrite:false}));sea.rotation.x=-Math.PI/2;sea.position.y=-1.55;scene.add(sea);
  const rv=new T.Mesh(new T.PlaneGeometry(HALF*2,14),new T.MeshBasicMaterial({map:t2,transparent:true,opacity:.5,depthWrite:false}));rv.rotation.x=-Math.PI/2;rv.position.set(0,.12,RZ);scene.add(rv);}
 if(wxMode){scene.children.filter(o=>o.isSprite).forEach(o=>o.visible=false);}
 if(wxMode===1){const N=700,pa=new Float32Array(N*6),base=[];for(let i=0;i<N;i++){base.push([(R()-.5)*60,R()*30,(R()-.5)*60]);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pa,3));
  rainM=new T.LineSegments(g,new T.LineBasicMaterial({color:0xcfe0f0,transparent:true,opacity:.55,fog:false}));rainM.frustumCulled=false;rainM.userData.b=base;scene.add(rainM);}
 barrels=[];{const bg=new T.CylinderGeometry(.48,.48,1.35,12),rg=new T.CylinderGeometry(.5,.5,.12,12);for(let i=0;i<16;i++){const[bx,bz]=spot(),bm=new T.Group(),cy=new T.Mesh(bg,mat(0xdc2626));cy.position.y=.68;cy.castShadow=true;bm.add(cy);const b1=new T.Mesh(rg,mat(0x1f2937));b1.position.y=.35;bm.add(b1);const b2=new T.Mesh(rg,mat(0x1f2937));b2.position.y=1.02;bm.add(b2);bm.position.set(bx,0,bz);scene.add(bm);const bs=solid(bx,bz,1,1,1.4),bo={x:bx,z:bz,hp:60,m:bm,s:bs};bs.barrel=bo;barrels.push(bo);}}
 pads=[];{const pg=new T.CylinderGeometry(1.5,1.7,.22,16),rg=new T.TorusGeometry(1.1,.12,8,20);for(let i=0;i<6;i++){const[px,pz]=spot(),pm=new T.Group(),bs=new T.Mesh(pg,mat(0x06b6d4));bs.position.y=.11;pm.add(bs);const rr=new T.Mesh(rg,mat(0xf97316));rr.rotation.x=Math.PI/2;rr.position.y=.24;pm.add(rr);pm.position.set(px,0,pz);scene.add(pm);pads.push({x:px,z:pz,m:pm});}}
 vends=[];mines=[];zips=[];arsenals=[];bonfires=[];frosts=[];revPts=[];chests=[];decoys=[];domes=[];tires=[];{const tg=new T.TorusGeometry(.75,.28,10,18),rg=new T.CylinderGeometry(.5,.5,.2,12);for(let i=0;i<8;i++){const[tx,tz]=spot(),tm=new T.Group(),tr=new T.Mesh(tg,mat(0x1f2937));tr.rotation.x=Math.PI/2;tr.position.y=.28;tm.add(tr);const rm=new T.Mesh(rg,mat(0xfacc15));rm.position.y=.25;tm.add(rm);tm.position.set(tx,0,tz);scene.add(tm);tires.push({x:tx,z:tz,m:tm});}}for(const[cx,cz]of[[-35,-20],[38,28],[-18,62],[62,-42],[-65,55]]){const cm=new T.Group();box(cm,1.5,1,1.1,0x78350f,0,.5,0);box(cm,1.56,.18,1.16,0xf59e0b,0,.95,0);cm.position.set(cx,0,cz);scene.add(cm);solid(cx,cz,1.5,1.1,1.1);chests.push({x:cx,z:cz,t:0,open:false,m:cm});}for(const[rx,rz]of[[0,-35],[-45,25],[48,30]]){const rm=new T.Mesh(new T.RingGeometry(2.2,2.7,24),new T.MeshBasicMaterial({color:0x22c55e,side:T.DoubleSide}));rm.rotation.x=-Math.PI/2;rm.position.set(rx,.06,rz);scene.add(rm);revPts.push({x:rx,z:rz,t:0,used:false,m:rm});}for(const[vx,vz]of[[-24,24],[24,-24],[-58,-18],[58,22],[0,56]]){const vm=new T.Group();box(vm,1.2,2.2,.9,0x1d4ed8,0,1.1,0);box(vm,.9,1,.08,0x22d3ee,0,1.35,.46);box(vm,1.3,.2,1,0xf59e0b,0,2.25,0);vm.position.set(vx,0,vz);scene.add(vm);solid(vx,vz,1.2,1,2.3);vends.push({x:vx,z:vz,m:vm});}
 for(const[x1,z1,x2,z2]of[[-55,-55,55,-55],[-75,45,-15,75],[25,65,80,15]]){box(scene,.3,5.5,.3,0x334155,x1,2.75,z1);box(scene,.3,5.5,.3,0x334155,x2,2.75,z2);const ln=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(x1,5.2,z1),new T.Vector3(x2,5.2,z2)]),new T.LineBasicMaterial({color:0x38bdf8}));scene.add(ln);zips.push({x1,z1,x2,z2});}
 for(const[ax,az]of[[-85,-75],[85,-75],[0,95]]){const am=new T.Group();box(am,3.2,2.4,3.2,0x334155,0,1.2,0);box(am,3.3,.3,3.3,0xf59e0b,0,2.45,0);box(am,.6,.9,.1,0xfacc15,0,1.2,1.62);am.position.set(ax,0,az);scene.add(am);solid(ax,az,3.2,3.2,2.6);arsenals.push({x:ax,z:az,open:false,m:am});}
 for(let i=0;i<310;i++)drop(i%27===0?'dec':i%26===0?'chip':i%25===0?'frz':i%24===0?'smed':i%23===0?'hlist':i%22===0?'bon':i%21===0?'key':i%19===0?'rev':i%18===0?'fls':i%17===0?'rep':i%15===0?'mine':i%14===0?'inh':i%13===0?'mush':i%12===0?'tok':i%11===0?'gre':i%9===0?'att':i%7===0?'arm':i%3?'gun':'med',...spot());
 for(const[tx,tz]of TWL){drop('gun',tx+3.5,tz+3.5);drop('med',tx-3.5,tz+3.5);drop('gre',tx+3.5,tz-3.5);}
 zone={x:0,z:0,r:290,nx:rnd(-30,30),nz:rnd(-30,30),nr:150,wait:40,shrink:0,stage:0};
 zoneMesh=new T.Mesh(new T.CylinderGeometry(1,1,60,64,1,true),new T.MeshBasicMaterial({color:0x2f7bff,transparent:true,opacity:.28,side:T.DoubleSide,depthWrite:false}));
 scene.add(zoneMesh);
}
const LM=()=>({hl:cg('hl',()=>new T.MeshBasicMaterial({color:0xfff2b0})),tl:cg('tl',()=>new T.MeshBasicMaterial({color:0xff2a2a}))});
function makeJeep(x,z,type=0){
 const g=new T.Group(),{hl,tl}=LM();let wr=.5,ww=.45,wxs=[-1.05,1.05],wzs=[-1.15,1.15];
 const B=(w,h,d,c,x,y,z)=>box(g,w,h,d,c,x,y,z),L=(w,h,d,m,x,y,z)=>{const o=new T.Mesh(boxG,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;};
 const glass=0x7fb6d6,dk=0x1c1c1c,chrome=0xb9bec4;
 if(type===3){
  wr=.4;ww=.17;wxs=[0];wzs=[-.8,.8];
  B(.22,.34,.9,0x1d1d1d,0,.62,-.05);B(.36,.3,.62,0xc0392b,0,1.02,.2);B(.28,.1,.6,0x111111,0,.98,-.42);B(.26,.14,.4,0x2a2a2a,0,.62,.05);
  B(.1,.5,.1,chrome,.12,.75,.75);B(.1,.5,.1,chrome,-.12,.75,.75);B(.9,.07,.07,dk,0,1.28,.62);B(.1,.1,.1,0x222222,.45,1.28,.62);B(.1,.1,.1,0x222222,-.45,1.28,.62);
  L(.2,.2,.12,hl,0,1.12,.78);B(.2,.05,.4,0xc0392b,0,.9,.82);B(.16,.05,.3,0xc0392b,0,.85,-.8);L(.12,.07,.05,tl,0,.9,-.98);
  const ex=new T.Mesh(cg('exh',()=>new T.CylinderGeometry(.045,.05,.8,8)),mat(chrome));ex.rotation.x=Math.PI/2;ex.position.set(.2,.45,-.35);g.add(ex);
 }else if(type===1){
  B(1.5,.3,2.8,0xe67e22,0,.75,0);B(1,.4,.9,0xd35400,0,1.1,.45);B(.9,.12,.9,0x222222,0,1.05,-.5);B(.8,.5,.15,0x1a1a1a,0,1.35,-.95);
  B(.9,.5,.8,0x2a2a2a,0,.95,-1.1);
  for(const sx of[-.78,.78]){B(.09,.09,2.6,dk,sx,.8,0);B(.08,1.2,.08,dk,sx,1.4,-.7);B(.08,1.2,.08,dk,sx,1.4,.5);B(.08,.08,1.4,dk,sx,2.0,-.1);B(.08,.5,.08,dk,sx,1.7,.5);}
  B(1.64,.08,1.4,dk,0,2.02,-.1);B(1.6,.1,.1,dk,0,2.0,-.8);
  L(.3,.18,.1,hl,-.45,.95,1.45);L(.3,.18,.1,hl,.45,.95,1.45);L(.2,.1,.05,tl,-.5,.95,-1.42);L(.2,.1,.05,tl,.5,.95,-1.42);
  B(.7,.12,.7,0x222222,0,.45,1.35);
  wr=.6;ww=.5;wxs=[-1,1];wzs=[-1.1,1.1];
 }else if(type===2){
  B(2.4,.5,5.6,0x2b2b2b,0,.75,0);B(2.4,.6,1.9,0xc0392b,0,1.3,1.85);B(2.3,1.2,1.7,0xc0392b,0,2.05,1.6);B(2.2,.55,.06,glass,0,2.3,2.47);
  for(const sx of[-1,1])B(.05,.55,1.2,glass,sx*1.17,2.3,1.6);B(2.4,.12,1.6,0xa02f24,0,2.7,1.6);
  B(2.2,.5,.12,0x1a1a1a,0,1.1,2.86);B(2.5,.22,.25,chrome,0,.7,2.92);L(.4,.25,.1,hl,-.85,1.3,2.82);L(.4,.25,.1,hl,.85,1.3,2.82);
  B(2.35,.2,3.3,0x7f8c8d,0,1.1,-1.3);B(2.4,1.1,.14,0x95a5a6,0,1.75,-2.9);B(.14,1.1,3.3,0x95a5a6,-1.2,1.75,-1.3);B(.14,1.1,3.3,0x95a5a6,1.2,1.75,-1.3);B(2.4,1.1,.14,0x95a5a6,0,1.75,-.05);
  B(2.2,.9,2.9,0x8d6e3f,0,1.6,-1.5);
  L(.3,.18,.08,tl,-.9,.95,-2.95);L(.3,.18,.08,tl,.9,.95,-2.95);
  const ex=new T.Mesh(cg('stk',()=>new T.CylinderGeometry(.08,.08,1.8,8)),mat(chrome));ex.position.set(1.3,2.2,.8);g.add(ex);
  wr=.7;ww=.5;wxs=[-1.25,1.25];wzs=[-2.1,0,2.1];
 }else{
  B(2,.55,3.7,0x4d6b2f,0,.85,0);B(1.9,.35,1.3,0x5d7f3a,0,1.3,1.2);B(1.4,.08,.9,0x3b5223,0,1.5,1.25);
  B(1.8,.55,.08,glass,0,1.85,.55);B(1.9,.1,.1,dk,0,2.15,.55);for(const sx of[-.92,.92]){B(.1,.9,.1,dk,sx,1.75,.55);B(.1,1,.1,dk,sx,1.75,-1.5);}B(1.92,.1,.1,dk,0,2.25,-1.5);B(.1,.1,2.1,dk,-.92,2.25,-.5);B(.1,.1,2.1,dk,.92,2.25,-.5);
  B(.6,.5,.5,0x222222,-.45,1.35,-.3);B(.6,.5,.5,0x222222,.45,1.35,-.3);B(.55,.8,.1,0x222222,-.45,1.55,-.6);B(.55,.8,.1,0x222222,.45,1.55,-.6);
  B(1.7,.25,.2,0x777777,0,.6,1.9);B(1.7,.25,.2,0x777777,0,.6,-1.9);B(1.5,.3,.05,dk,0,1.0,1.86);
  L(.34,.34,.1,hl,-.7,1.1,1.86);L(.34,.34,.1,hl,.7,1.1,1.86);L(.22,.14,.06,tl,-.75,1,-1.86);L(.22,.14,.06,tl,.75,1,-1.86);
  for(const sx of[-1.12,1.12])for(const sz of[-1.15,1.15])B(.35,.12,1,0x2a3a1a,sx,1.12,sz);
  B(.1,.05,.5,dk,-.95,1.5,.8);B(.1,.05,.5,dk,.95,1.5,.8);
  const sp=new T.Mesh(cg('spare',()=>new T.CylinderGeometry(.42,.42,.3,16)),mat(0x161616));sp.rotation.x=Math.PI/2;sp.position.set(0,1.3,-1.95);g.add(sp);
 }
 const tg=cg('tire'+wr+ww,()=>new T.CylinderGeometry(wr,wr,ww,18)),rg=cg('rim'+wr+ww,()=>new T.CylinderGeometry(wr*.58,wr*.58,ww+.03,12)),hg=cg('hub'+wr,()=>new T.CylinderGeometry(wr*.2,wr*.2,ww+.06,8));
 for(const wx of wxs)for(const wz of wzs){const w=new T.Mesh(tg,mat(0x161616));w.rotation.z=Math.PI/2;w.position.set(wx,wr,wz);w.castShadow=true;g.add(w);
  const rm=new T.Mesh(rg,mat(0xa7adb3));rm.rotation.z=Math.PI/2;rm.position.set(wx+(wx>0?.02:wx<0?-.02:0),wr,wz);g.add(rm);const hb=new T.Mesh(hg,mat(0x555a60));hb.rotation.z=Math.PI/2;hb.position.set(wx+(wx>0?.03:wx<0?-.03:0),wr,wz);g.add(hb);}
 g.position.set(x,0,z);g.rotation.y=R()*6.28;scene.add(g);jeeps.push({g,x,z,type,spd:[17,21,13,25][type],baseSpd:[17,21,13,25][type],hp:250});
}
function toggleCar(){
 if(state!=='play'||me.y>0||me.down)return;
 if(me.car){const j=me.car;me.car=null;me.g.visible=true;
  for(const[a,b]of[[2.2,0],[-2.2,0],[0,2.8],[0,-2.8]])if(free(j.x+a,j.z+b,.5)){me.x=j.x+a;me.z=j.z+b;break;}
  return;}
 const j=jeeps.find(j=>Math.hypot(j.x-me.x,j.z-me.z)<4);
 if(!j)return;
 me.car=j;me.x=j.x;me.z=j.z;me.g.visible=false;me.healing=0;say('Driving! Run bots over, tap EXIT to get out');
}
const RAR=[['',0xffcc00],['Rare',0x3ea0ff],['Uncommon',0x3ddc84],['Epic',0xb36bff],['Uncommon',0x3ddc84],['Epic',0xb36bff],['Rare',0x3ea0ff],['Epic',0xb36bff],['Epic',0xb36bff],['Mythic',0xff4757],['Rare',0x3ea0ff],['Uncommon',0x3ddc84],['Mythic',0xff4757],['Uncommon',0x3ddc84],['Rare',0x3ea0ff],['Rare',0x3ea0ff],['Epic',0xb36bff],['Mythic',0xff4757],['Epic',0xb36bff],['Mythic',0xff4757],['Rare',0x3ea0ff],['Epic',0xb36bff],['Rare',0x3ea0ff],['Epic',0xb36bff],['Epic',0xb36bff],['Mythic',0xff4757],['Uncommon',0x3ddc84],['Rare',0x3ea0ff],['Epic',0xb36bff],['Epic',0xb36bff],['Rare',0x3ea0ff],['Rare',0x3ea0ff],['Mythic',0xff4757],['Epic',0xb36bff],['Epic',0xb36bff],['Mythic',0xff4757],['Rare',0x3ea0ff],['Uncommon',0x3ddc84],['Rare',0x3ea0ff],['Rare',0x3ea0ff],['Epic',0xb36bff],['Epic',0xb36bff],['Mythic',0xff4757],['Mythic',0xff4757],['Uncommon',0x3ddc84],['Uncommon',0x3ddc84],['',0xffcc00],['Uncommon',0x3ddc84],['Rare',0x3ea0ff],['Mythic',0xff4757],['Epic',0xb36bff],['Rare',0x3ea0ff],['Mythic',0xff4757],['Epic',0xb36bff],['Rare',0x3ea0ff],['Epic',0xb36bff],['Mythic',0xff4757],['Epic',0xb36bff],['Epic',0xb36bff],['Rare',0x3ea0ff],['Rare',0x3ea0ff],['Uncommon',0x3ddc84],['Uncommon',0x3ddc84],['Mythic',0xff4757],['Mythic',0xff4757]];
for(let i=65;i<100;i++)RAR.push([['Rare',0x3ea0ff],['Epic',0xb36bff],['Mythic',0xff4757]][i%3]);
function drop(type,x,z){
 const g=type==='gun'?1+Math.floor(R()*99):0,lv=(type==='arm'||type==='hlm')?(R()<.2?3:R()<.45?2:1):0,att=type==='att'?['sil','ext','muz','grp','stk'][Math.floor(R()*5)]:'';
 const col=type==='gun'?RAR[g][1]:(type==='arm'||type==='hlm')?[0,0x3b82f6,0x8b5cf6,0xf59e0b][lv]:type==='mlt'?0xf97316:type==='flr'?0xfacc15:type==='plt'?0x3b82f6:type==='adr'?0x10b981:type==='emp'?0x8b5cf6:type==='rad'?0x06b6d4:type==='mush'?0xf59e0b:type==='inh'?0x38bdf8:type==='fls'?0xfef08a:type==='rev'?0xf43f5e:type==='key'?0xfacc15:type==='bon'?0xf97316:type==='hlist'?0xa855f7:type==='smed'?0xec4899:type==='frz'?0x67e8f9:type==='chip'?0x6366f1:type==='dec'?0xc084fc:type==='tok'?0xfacc15:type==='mine'?0x991b1b:type==='rep'?0x10b981:type==='att'?0x22d3ee:type==='gre'?0x2f4a2a:0x22dd66;
 const m=box(scene,type==='mush'?.55:.8,type==='mush'?.5:.5,type==='mush'?.55:.8,col,x,.5,z);if(type==='gun'&&RAR[g]&&RAR[g][0]==='Mythic'){const bm=new T.Mesh(new T.CylinderGeometry(.18,.18,18,8,1,true),new T.MeshBasicMaterial({color:0xfacc15,transparent:true,opacity:.22,side:T.DoubleSide,depthWrite:false}));bm.position.y=9;m.add(bm);}
 loot.push({type,g,lv,att,x,z,m});
}
