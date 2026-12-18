/* BANGLA FIRE · js/game/03-character-assets.js
 * Textures and mesh helpers for characters (skin, faces, fabrics).
 * Classic script (shared global scope, loaded in order from index.html).
 * Declares: CG, cg, sph, cylG, SKIN, camoTex(), weaveTex(), fabric, faceTex(), limb(), ACC, SK, PAL, HX
 */
/* ---- realistic character kit ---- */
const CG={};const cg=(k,f)=>CG[k]||(CG[k]=f());
const sph=(rx,ry,rz,w=16,h=12)=>{const g=new T.SphereGeometry(1,w,h);g.scale(rx,ry,rz);return g;};
const cylG=(a,b,h,n=12)=>new T.CylinderGeometry(a,b,h,n);
const SKIN=[['#e2ad86','#c38c66'],['#cd8f68','#a56d49'],['#946040','#6f432a'],['#ebc4a2','#cfa07c'],['#f3d3b8','#dcae8e'],['#6f4430','#4d2d1e']],HAIR=[0x17110d,0x2b1b10,0x3b2a18,0x0e0e0e],HC=[0x17110d,0x2b1b10,0x4a3320,0xb8923f,0x8a3b1a,0x777777,0xc9c5ba],EYE=[['#3d2a1b','#5b3d26'],['#2a4a6b','#4a7fb0'],['#2f4f33','#5a8a4a'],['#5a4a1f','#8a7a35']];
function camoTex(){return cg('camo',()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#d6d6d6';g.fillRect(0,0,128,128);
 for(let i=0;i<90;i++){const v=165+R()*90|0;g.fillStyle='rgba('+v+','+v+','+v+',.7)';g.beginPath();g.ellipse(R()*128,R()*128,4+R()*14,3+R()*9,R()*3,0,7);g.fill();}
 for(let i=0;i<900;i++){const v=R()*255|0;g.fillStyle='rgba('+v+','+v+','+v+',.12)';g.fillRect(R()*128,R()*128,2,2);}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t;});}
function weaveTex(){return cg('weave',()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,64,64);
 for(let i=0;i<64;i+=2){g.fillStyle='rgba(255,255,255,.35)';g.fillRect(i,0,1,64);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(0,i,64,1);}
 for(let i=0;i<500;i++){const v=R()*255|0;g.fillStyle='rgba('+v+','+v+','+v+',.25)';g.fillRect(R()*64,R()*64,1,1);}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1.2,1.2);return t;});}
const fabric=c=>cg('fab'+c,()=>new T.MeshStandardMaterial({color:c,map:camoTex(),roughness:.88,metalness:0}));
function faceTex(t,eyi=0,hci=0,stb=true,o={}){
 const [lt,dk]=SKIN[t],hcs='#'+(hci>=5?0x4a4038:hci===3?0x7a5a2a:HC[hci]).toString(16).padStart(6,'0'),ey=EYE[eyi],c=document.createElement('canvas');c.width=256;c.height=384;const g=c.getContext('2d');
 g.fillStyle=dk;g.fillRect(0,0,256,384);
 let gr=g.createRadialGradient(128,230,10,128,230,200);gr.addColorStop(0,lt);gr.addColorStop(.6,lt);gr.addColorStop(1,dk);g.fillStyle=gr;g.fillRect(0,0,256,384);
 const blob=(x,y,rx,ry,rgb,a)=>{g.save();g.translate(x,y);g.scale(rx,ry);const q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,'rgba('+rgb+','+a+')');q.addColorStop(1,'rgba('+rgb+',0)');g.fillStyle=q;g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore();};
 blob(128,150,70,40,'255,235,215',.1);
 for(const s of[-1,1]){blob(128+s*62,255,34,30,'200,110,90',.16);blob(128+s*70,292,26,36,'90,50,35',.2);blob(128+s*43,194,31,21,'95,55,40',.32);blob(128+s*43,212,22,6,'95,55,45',.18);blob(128+s*25,238,10,36,'100,55,38',.24);}
 blob(128,257,13,9,'255,225,200',.32);blob(128,268,26,8,'80,40,30',.32);blob(128,284,7,10,'100,55,40',.22);
 g.fillStyle='#3a1d14';for(const s of[-1,1]){g.beginPath();g.ellipse(128+s*9,265,4.5,2.6,0,0,7);g.fill();}
 g.strokeStyle='rgba(110,60,40,.26)';g.lineWidth=3;for(const s of[-1,1]){g.beginPath();g.moveTo(128+s*32,252);g.quadraticCurveTo(128+s*46,278,128+s*36,302);g.stroke();}
 blob(128,335,95,70,'35,25,20',.13);
 for(const s of[-1,1]){
  const ex=128+s*43,eyY=192;
  g.fillStyle='#f8fafc';g.beginPath();g.ellipse(ex,eyY,20,11,s*-.1,0,7);g.fill();
  g.fillStyle=ey;g.beginPath();g.arc(ex-s*2,eyY,8.5,0,7);g.fill();
  g.fillStyle='#090d16';g.beginPath();g.arc(ex-s*2,eyY,4.5,0,7);g.fill();
  g.fillStyle='#ffffff';g.beginPath();g.arc(ex-s*5,eyY-3.5,2.6,0,7);g.fill();
  g.strokeStyle='#140c08';g.lineWidth=4.2;g.lineCap='round';
  g.beginPath();g.moveTo(ex-s*22,eyY-3);g.quadraticCurveTo(ex,eyY-14,ex+s*20,eyY-6);g.stroke();
  g.strokeStyle=hcs;g.lineWidth=6;g.beginPath();g.moveTo(ex-s*22,eyY-22);g.quadraticCurveTo(ex,eyY-28,ex+s*21,eyY-18);g.stroke();
 }
 g.strokeStyle='rgba(239,68,68,.55)';g.lineWidth=3.5;g.beginPath();g.moveTo(166,216);g.lineTo(186,232);g.stroke();
 g.strokeStyle='#5c281b';g.lineWidth=3.2;g.beginPath();g.moveTo(110,296);g.quadraticCurveTo(128,304,148,293);g.stroke();
 /* eyes */
 for(const s of[-1,1]){const cx=128+s*43,cy=193;
  g.save();g.beginPath();g.ellipse(cx,cy,23,10.5,0,0,7);g.clip();
  g.fillStyle='#e9e0d6';g.fillRect(cx-24,cy-12,48,24);
  g.fillStyle=ey[0];g.beginPath();g.arc(cx,cy,10,0,7);g.fill();g.fillStyle=ey[1];g.beginPath();g.arc(cx,cy,7,0,7);g.fill();
  g.fillStyle='#070504';g.beginPath();g.arc(cx,cy,4.2,0,7);g.fill();g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.arc(cx-3,cy-3.4,2.2,0,7);g.fill();
  blob(cx,cy-8,26,7,'30,15,10',.55);g.restore();
  g.strokeStyle='#26150d';g.lineWidth=3.2;g.lineCap='round';g.beginPath();g.moveTo(cx-24,cy+1);g.quadraticCurveTo(cx,cy-17,cx+24,cy+1);g.stroke();
  g.strokeStyle='rgba(80,40,30,.55)';g.lineWidth=1.3;g.beginPath();g.moveTo(cx-18,cy+3);g.quadraticCurveTo(cx,cy+11,cx+18,cy+3);g.stroke();
  g.strokeStyle='rgba(90,50,35,.5)';g.lineWidth=1.6;g.beginPath();g.moveTo(cx-20,cy-4);g.quadraticCurveTo(cx,cy-21,cx+20,cy-4);g.stroke();
  g.fillStyle='rgba(205,120,110,.6)';g.beginPath();g.arc(cx-s*18,cy+1,2,0,7);g.fill();
  g.fillStyle=hcs;g.beginPath();g.moveTo(128+s*12,164);g.quadraticCurveTo(128+s*40,144,128+s*72,162);g.lineTo(128+s*70,169);g.quadraticCurveTo(128+s*40,156,128+s*12,175);g.closePath();g.fill();}
 /* mouth */
 g.fillStyle='#bf6f64';g.beginPath();g.ellipse(128,304,30,10,0,0,Math.PI);g.fill();
 g.fillStyle='#c27f72';g.beginPath();g.ellipse(128,303,16,3.5,0,0,Math.PI);g.fill();
 g.fillStyle='#a45650';g.beginPath();g.moveTo(92,296);g.quadraticCurveTo(110,285,128,291);g.quadraticCurveTo(146,285,162,296);g.quadraticCurveTo(128,300,94,296);g.fill();
 g.strokeStyle='#4a2220';g.lineWidth=2.2;g.beginPath();g.moveTo(93,296);g.quadraticCurveTo(128,303,163,296);g.stroke();
 blob(128,320,22,6,'90,45,35',.3);blob(128,352,26,16,'255,230,210',.14);
 /* stubble */
 if(stb)for(let i=0;i<3200;i++){const x=R()*256,y=240+R()*144,dx=(x-128)/108,dy=(y-300)/95;
  if(dx*dx+dy*dy>1||(x>90&&x<166&&y>288&&y<316)||(y<268&&Math.abs(x-128)<60))continue;
  g.fillStyle='rgba(24,17,13,'+(.18+R()*.22)+')';g.fillRect(x,y,1.4,1.4);}
 const bs=g.createLinearGradient(0,90,0,185);bs.addColorStop(0,'rgba(20,10,5,.7)');bs.addColorStop(1,'rgba(20,10,5,0)');g.fillStyle=bs;g.fillRect(0,90,256,95);
 if(o.thick)for(const s of[-1,1]){g.strokeStyle=hcs;g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(128+s*14,168);g.quadraticCurveTo(128+s*42,150,128+s*68,166);g.stroke();}
 if(o.smile){const big=o.smile===1;g.fillStyle='#f4efe8';g.beginPath();g.ellipse(128,299,22,big?8:5,0,0,Math.PI);g.fill();g.strokeStyle='#4a2220';g.lineWidth=2.6;g.beginPath();g.moveTo(92,292);g.quadraticCurveTo(128,big?322:312,164,big?292:288);g.stroke();}
 if(o.frk){g.fillStyle='rgba(120,62,36,.55)';for(let i=0;i<46;i++){const s=i%2?1:-1,x=128+s*(18+R()*52),y=236+R()*40;g.beginPath();g.arc(x,y,1.4+R()*.8,0,7);g.fill();}}
 if(o.scar){g.strokeStyle='rgba(238,205,195,.9)';g.lineWidth=3;g.beginPath();g.moveTo(166,160);g.lineTo(178,232);g.stroke();g.strokeStyle='rgba(150,80,70,.7)';g.lineWidth=1.4;for(let k=0;k<4;k++){g.beginPath();g.moveTo(160,172+k*16);g.lineTo(184,176+k*16);g.stroke();}}
 if(o.gl){for(const s of[-1,1]){const cx=128+s*43,cy=193;g.beginPath();g.ellipse(cx,cy,30,o.gl===2?17:25,0,0,7);if(o.gl===2){g.fillStyle='rgba(12,12,16,.92)';g.fill();}g.strokeStyle='#15181d';g.lineWidth=o.gl===2?6:6;g.stroke();g.beginPath();g.moveTo(cx+s*30,cy-3);g.lineTo(cx+s*60,cy-8);g.stroke();}g.strokeStyle='#15181d';g.lineWidth=6;g.beginPath();g.moveTo(115,190);g.lineTo(141,190);g.stroke();}
 const tx=new T.CanvasTexture(c);tx.anisotropy=4;return tx;
}
function limb(par,a,b,r0,r1,m){const d=new T.Vector3().subVectors(b,a),len=d.length(),o=new T.Mesh(cg('lm'+r0+'_'+r1,()=>new T.CylinderGeometry(r1,r0,1,10)),m);
 o.scale.set(1,len,1);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());par.add(o);return o;}
const ACC=[0x22d3ee,0xfacc15,0xff4d6d,0xa3e635,0xc084fc];
const SK=[0,0xd4af37,0xb3202a,0x22d3ee,0xdfe6ee,0x9b5de5,0xff6a00,0xfacc15,0x38bdf8,0xf43f5e,0x10b981,0xa855f7,0xec4899,0xf97316,0x6366f1,0x14b8a6,0x84cc16,0xeab308,0x0ea5e9,0x8b5cf6],SKN=['Default','Gold','Crimson','Neon Cyan','Arctic','Royal Violet','Inferno','Dragon Lore','Titan','Draco','Cobra','Megalodon','Unicorn','Blood Moon','Phantom','Cyberpunk','Phoenix','Samurai','Galaxy','Apex'];for(let i=21;i<=100;i++)SKN.push('Evo Skin #'+i);
const PAL=[[0x3b4232,0x6a6342,0x55603a,0x4b5320],[0x7a6a4a,0xb09a6a,0x8c7a56,0x9a8660],[0x2b2e33,0x4a4f57,0x1f2226,0x33373d],[0xcfd6dd,0xeef2f5,0xdde3e8,0xbfc7ce]],STN=['Woodland','Desert','Urban','Arctic','Jungle','Night Ops','Volcanic','Neon Grid','Digital','Tiger','Ghost','Venom','Cobalt','Crimson','Gold Camo','Shadow'];for(let i=17;i<=100;i++)STN.push('Camo #'+i);
const HX=n=>{let h=Math.imul(n+1,2654435761);h^=h>>>15;h=Math.imul(h,2246822519);h^=h>>>13;h=Math.imul(h,3266489917);h^=h>>>16;return h>>>0;};
