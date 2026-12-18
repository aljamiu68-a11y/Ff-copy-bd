/* BANGLA FIRE · js/game/01-data-maps.js
 * GUNS table, materials, map themes (MAPS incl. special Lone Wolf / Big Head maps).
 * Classic script (shared global scope, loaded in order from index.html).
 * Declares: GUNS, mats, boxG, box(), master,flashL,corpses, yaw, solid(), free(), spot(), QS, BASEN, mapI(), MAPS, rowsFor, mergeStatic(), wallMat, wtx
 */
const GUNS=[
 {n:'Pistol',dmg:18,rate:.34,mag:12,spread:.02,pel:1,range:70},
 {n:'Rifle',dmg:17,rate:.12,mag:30,spread:.025,pel:1,range:110},
 {n:'Shotgun',dmg:12,rate:.8,mag:6,spread:.09,pel:7,range:35},
 {n:'Sniper',dmg:85,rate:1.3,mag:5,spread:.002,pel:1,range:220},
 {n:'SMG',dmg:10,rate:.07,mag:35,spread:.04,pel:1,range:60},
 {n:'Marksman',dmg:45,rate:.55,mag:10,spread:.006,pel:1,range:160},
 {n:'LMG',dmg:14,rate:.09,mag:60,spread:.055,pel:1,range:95},
 {n:'MP40',dmg:11,rate:.055,mag:28,spread:.045,pel:1,range:55},
 {n:'M1887',dmg:16,rate:.95,mag:2,spread:.075,pel:8,range:32},
 {n:'AWM',dmg:110,rate:1.45,mag:5,spread:.001,pel:1,range:240},
 {n:'AK47',dmg:21,rate:.14,mag:30,spread:.032,pel:1,range:115},
 {n:'SCAR',dmg:18,rate:.11,mag:30,spread:.02,pel:1,range:110},
 {n:'GROZA',dmg:22,rate:.11,mag:30,spread:.022,pel:1,range:125},
 {n:'M1014',dmg:11,rate:.65,mag:6,spread:.095,pel:7,range:30},
 {n:'UMP',dmg:13,rate:.085,mag:32,spread:.03,pel:1,range:72},
 {n:'FAMAS',dmg:19,rate:.1,mag:30,spread:.024,pel:1,range:112},
 {n:'Woodpecker',dmg:52,rate:.5,mag:12,spread:.005,pel:1,range:175},
 {n:'M249',dmg:16,rate:.085,mag:80,spread:.05,pel:1,range:100},
 {n:'Desert Eagle',dmg:42,rate:.4,mag:7,spread:.012,pel:1,range:90},
 {n:'Crossbow',dmg:75,rate:1.1,mag:1,spread:.003,pel:1,range:140},
 {n:'Thompson',dmg:12,rate:.07,mag:42,spread:.04,pel:1,range:62},
 {n:'Vector',dmg:10,rate:.05,mag:25,spread:.042,pel:1,range:52},
 {n:'P90',dmg:11,rate:.065,mag:50,spread:.038,pel:1,range:65},
 {n:'VSS',dmg:19,rate:.14,mag:15,spread:.012,pel:1,range:135},
 {n:'SKS',dmg:48,rate:.48,mag:10,spread:.007,pel:1,range:170},
 {n:'SVD',dmg:60,rate:.6,mag:10,spread:.005,pel:1,range:190},
 {n:'M14',dmg:28,rate:.22,mag:15,spread:.015,pel:1,range:140},
 {n:'AN94',dmg:20,rate:.11,mag:30,spread:.024,pel:1,range:118},
 {n:'AUG',dmg:18,rate:.1,mag:35,spread:.019,pel:1,range:115},
 {n:'PARAFAL',dmg:25,rate:.16,mag:30,spread:.022,pel:1,range:130},
 {n:'Kingfisher',dmg:17,rate:.095,mag:28,spread:.02,pel:1,range:108},
 {n:'G36',dmg:19,rate:.11,mag:30,spread:.018,pel:1,range:122},
 {n:'M82B',dmg:105,rate:1.4,mag:8,spread:.001,pel:1,range:235},
 {n:'Kar98k',dmg:92,rate:1.25,mag:5,spread:.002,pel:1,range:210},
 {n:'AC80',dmg:54,rate:.45,mag:10,spread:.005,pel:1,range:175},
 {n:'Charge Buster',dmg:18,rate:.9,mag:3,spread:.06,pel:8,range:34},
 {n:'MAG-7',dmg:11,rate:.55,mag:8,spread:.085,pel:7,range:30},
 {n:'SPAS12',dmg:14,rate:.72,mag:5,spread:.08,pel:7,range:33},
 {n:'MAC10',dmg:10,rate:.052,mag:32,spread:.048,pel:1,range:50},
 {n:'Bizon',dmg:12,rate:.075,mag:53,spread:.036,pel:1,range:64},
 {n:'M60',dmg:17,rate:.1,mag:60,spread:.048,pel:1,range:105},
 {n:'Kord',dmg:18,rate:.105,mag:80,spread:.042,pel:1,range:110},
 {n:'M79',dmg:95,rate:1.6,mag:1,spread:.02,pel:1,range:95},
 {n:'RGS50',dmg:120,rate:1.8,mag:3,spread:.015,pel:1,range:120},
 {n:'Treatment Pistol',dmg:15,rate:.35,mag:10,spread:.018,pel:1,range:60},
 {n:'Mini Uzi',dmg:9,rate:.048,mag:20,spread:.05,pel:1,range:45},
 {n:'USP',dmg:16,rate:.28,mag:12,spread:.018,pel:1,range:65},
 {n:'G18',dmg:11,rate:.1,mag:15,spread:.035,pel:1,range:55},
 {n:'M500',dmg:38,rate:.42,mag:5,spread:.008,pel:1,range:110},
 {n:'Plasma',dmg:20,rate:.12,mag:99,spread:.02,pel:1,range:115},
 {n:'Trogon',dmg:15,rate:.6,mag:12,spread:.07,pel:7,range:38},
 {n:'G18-S',dmg:13,rate:.09,mag:20,spread:.03,pel:1,range:60},
 {n:'FGL-24',dmg:110,rate:1.5,mag:2,spread:.02,pel:1,range:110},
 {n:'CG15',dmg:34,rate:.18,mag:25,spread:.01,pel:1,range:150},
 {n:'M1917',dmg:40,rate:.38,mag:6,spread:.01,pel:1,range:95},
 {n:'Shield Gun',dmg:18,rate:.12,mag:30,spread:.025,pel:1,range:95},
 {n:'Gatling',dmg:15,rate:.05,mag:120,spread:.06,pel:1,range:100},
 {n:'Ice Gun',dmg:10,rate:.4,mag:6,spread:.02,pel:1,range:50},
 {n:'Flamethrower',dmg:14,rate:.06,mag:60,spread:.09,pel:3,range:22},
 {n:'Katana',dmg:85,rate:.45,mag:99,spread:.01,pel:1,range:5},
 {n:'Scythe',dmg:90,rate:.5,mag:99,spread:.01,pel:1,range:5},
 {n:'Parang',dmg:75,rate:.4,mag:99,spread:.01,pel:1,range:5},
 {n:'Baseball Bat',dmg:70,rate:.42,mag:99,spread:.01,pel:1,range:5},
 {n:'Hand Cannon',dmg:95,rate:1.2,mag:4,spread:.02,pel:1,range:85},
 {n:'Railgun',dmg:130,rate:1.6,mag:4,spread:.001,pel:1,range:260}];for(let i=65;i<100;i++){const tp=i%4;GUNS.push({n:'FF-Proto '+(i+1),dmg:tp===0?16+(i%12):tp===1?13+(i%6):tp===2?80+(i%35):12+(i%6),rate:tp===0?.11:tp===1?.065:tp===2?1.2:.7,mag:tp===0?32:tp===1?40:tp===2?6:8,spread:tp===2?.003:tp===3?.08:.025,pel:tp===3?7:1,range:tp===2?210:tp===3?34:110});}

const mats={},mat=c=>mats[c]||(mats[c]=new T.MeshLambertMaterial({color:c}));
const boxG=new T.BoxGeometry(1,1,1);
function box(p,w,h,d,c,x,y,z){const m=new T.Mesh(boxG,mat(c));m.castShadow=h>.2;m.receiveShadow=true;m.scale.set(w,h,d);m.position.set(x,y,z);p.add(m);return m;}

let master,flashL,corpses=[],parts=[],scoped=false,airs=[],airT=20,dns=[],jeeps,sunL,ac,scene,solids,loot,chars,me,fx,walls,zone,zoneMesh,state='menu',time,msgT=0;
let yaw=0,pitch=-.15,keys={},joy={x:0,y:0},firing=false;

function solid(x,z,w,d,h){const s={x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,h};solids.push(s);return s;}
function free(x,z,r){return !solids.some(s=>x>s.x0-r&&x<s.x1+r&&z>s.z0-r&&z<s.z1+r);}
function spot(){let x,z,i=0;do{x=rnd(-HALF+8,HALF-8);z=rnd(-HALF+8,HALF-8);}while(!free(x,z,2)&&++i<80);return[x,z];}

const QS=[512,1024,2048],FPSV=[30,45,60,0],XC=['#ff3b30','#3ddc84','#22d3ee','#facc15','#ffffff'],XSN=['ring','dot','cross','circle'];
const BASEN=()=>MAPS.filter(m=>!m.sp).length;function mapI(){const sp=sv.mode===4?4:sv.mode===7?7:0;if(sp)return MAPS.findIndex(m=>m.sp===sp);return Math.min(sv.map||0,BASEN()-1);}
const MAPS=[
 {n:'Bermuda',i:'🏝',bg:0x87c5ee,fog:0xcfe8f7,st:0x2f74c9,sb:0xcfe8f7,hs:0xffffff,hg:0x4a5a3a,hi:.85,sc:0xfff2cc,si:.85,gb:'#5f9a45',gd:['#548c3c','#6dab4e','#7db556','#4f8338','#8a9a52'],rim:0xd9c38c,water:0x2b7bb9,road:0x8b7d6b,hc:[0xd9a066,0xc0504d,0xe8e0c8,0x6d8fb3],roof:0x5b3a29,win:0x274a66,tree:'pine',tl:[0x2f6b2f,0x3f8a3a],rock:0x8d8d8d,cl:.85,mm:'#3f6f35'},
 {n:'Kalahari',i:'🏜',bg:0xf2d7a8,fog:0xf2d7a8,st:0x6fb6e8,sb:0xf6e3bd,hs:0xfff0d0,hg:0xc9a064,hi:.95,sc:0xfff0cc,si:1,gb:'#d8b878',gd:['#cfae6a','#e2c488','#c9a35e','#dcbc7a','#bf9a58'],rim:0xcfae6a,water:0x2b8fb9,road:0x9a8660,hc:[0xe0c090,0xd0a070,0xc89868,0xefd9b0],roof:0x8a5a3a,win:0x274a66,tree:'cactus',tl:[0x3f7a3a,0x4f8a44],rock:0xb08a5a,cl:.3,mm:'#b79a5c'},
 {n:'Alpine',i:'❄',bg:0xdfe9f2,fog:0xdfe9f2,st:0x9db8d6,sb:0xe8f0f7,hs:0xeef4ff,hg:0x8899aa,hi:.95,sc:0xdfeaff,si:.7,gb:'#eef3f7',gd:['#dfe8f0','#f8fbff','#d4dfe9','#e6eef5','#ffffff'],rim:0xdfe8ee,water:0x5f8fb0,road:0xb7c2cc,hc:[0x9a6a46,0x7a4a2e,0xb08a60,0x6d5a4a],roof:0xf4f8fb,win:0x274a66,tree:'snow',tl:[0x2f5a44,0x3a6a52],rock:0xa5b0ba,cl:.8,mm:'#cfd9e2'},
 {n:'Night',i:'🌙',bg:0x070b18,fog:0x0a1022,f0:50,f1:190,st:0x03050d,sb:0x14213d,hs:0x7f93d8,hg:0x1a2238,hi:.75,sc:0x9db4ff,si:.6,gb:'#2f4a2a',gd:['#2a4226','#35502f','#243a20','#2e4a2a','#3a5535'],rim:0x6b6247,water:0x10284a,road:0x4a443c,hc:[0xd9a066,0xc0504d,0xe8e0c8,0x6d8fb3],roof:0x3b2a20,win:0xffd980,glow:1,stars:1,tree:'pine',tl:[0x2f6b2f,0x3f8a3a],rock:0x8d8d8d,cl:.06,mm:'#1f3a1f'},
 {n:'Jungle',i:'🌴',bg:0x9fcaa6,fog:0xb7d8b2,f0:35,f1:150,st:0x3f8a6a,sb:0xcfe8c8,hs:0xdff5d8,hg:0x24421f,hi:.8,sc:0xfff0c0,si:.7,gb:'#2f6b2a',gd:['#26591f','#34752c','#2c6626','#3e8434','#21501c'],rim:0x8a7a50,water:0x2f6b5a,road:0x6b5a3e,hc:[0xb08a60,0x8a6a42,0xc8a878,0x7a5a3a],roof:0x6b7a3a,win:0x274a66,tree:'pine',tl:[0x1f7a2f,0x2fa03a],rock:0x6d7a6d,cl:.5,mm:'#2a5a26',dn:1.6},
 {n:'Duel Arena',i:'⚔',sp:4,bg:0x2a0f1c,fog:0x3a1426,f0:40,f1:150,st:0x1a0a14,sb:0xff7a45,hs:0xffb08a,hg:0x3a1f2a,hi:.8,sc:0xffa060,si:.9,gb:'#4a3a3a',gd:['#443535','#524040','#3b2c2c','#4d3b3b','#5a4646'],rim:0x6a4a3a,water:0x5a1f2a,road:0x2d2428,hc:[0x8a5a4a,0x6a3a3a,0xa88a78,0x5a4a5a],roof:0x2a1a1a,win:0xffb060,glow:1,tree:'pine',tl:[0x4a2a2a,0x5a3434],rock:0x6a5a5a,cl:.35,mm:'#4a3030'},
 {n:'Candy Land',i:'🍭',sp:7,bg:0xffd6f0,fog:0xffe3f6,st:0xff9ee0,sb:0xfff0fb,hs:0xffffff,hg:0xffc4e8,hi:1,sc:0xfff6d0,si:1,gb:'#ffb8e0',gd:['#ffa9d8','#ffc4e8','#ff9fd0','#ffd0ec','#ffb0da'],rim:0xffe0a0,water:0x7de0ff,road:0xd9a0ff,hc:[0xffe066,0x7de0c0,0xff9ac9,0x9ad0ff],roof:0xff6fa8,win:0x7de0ff,tree:'pine',tl:[0x6fe0a0,0xff8fd0],rock:0xe0b0ff,cl:.9,mm:'#ffa0d8'}];
const rowsFor=h=>{const a=[];for(let y=1.8;y<h-1;y+=2.6)a.push(y);return a.length?a:[2];};
function mergeStatic(a,b){
 const list=scene.children.slice(a,b).filter(o=>o.isMesh&&o.geometry&&o.material&&o.material.isMaterial),groups=new Map();
 for(const m of list){m.updateMatrix();const k=m.material.uuid+(m.castShadow?1:0)+(m.receiveShadow?1:0)+'_'+Math.floor(m.position.x/70)+'_'+Math.floor(m.position.z/70);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(m);}
 for(const arr of groups.values()){
  if(arr.length<2)continue;
  const P=[],N=[],U=[],v=new T.Vector3();
  for(const m of arr){const g=m.geometry.index?m.geometry.toNonIndexed():m.geometry,pa=g.attributes.position,na=g.attributes.normal,ua=g.attributes.uv,nm=new T.Matrix3().getNormalMatrix(m.matrix);
   for(let i=0;i<pa.count;i++){v.fromBufferAttribute(pa,i).applyMatrix4(m.matrix);P.push(v.x,v.y,v.z);v.fromBufferAttribute(na,i).applyMatrix3(nm).normalize();N.push(v.x,v.y,v.z);if(ua)U.push(ua.getX(i),ua.getY(i));else U.push(0,0);}
   scene.remove(m);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));
  const mm=new T.Mesh(g,arr[0].material);mm.castShadow=arr[0].castShadow;mm.receiveShadow=arr[0].receiveShadow;mm.matrixAutoUpdate=false;scene.add(mm);}
}
const wallMat=c=>cg('wall'+c,()=>new T.MeshStandardMaterial({roughness:.92,metalness:0,color:c,map:cg('plas',()=>{const cv=document.createElement('canvas');cv.width=cv.height=128;const g=cv.getContext('2d');g.fillStyle='#e6e6e6';g.fillRect(0,0,128,128);
 for(let i=0;i<260;i++){const v=170+R()*85|0;g.fillStyle='rgba('+v+','+v+','+v+',.35)';g.fillRect(R()*128,R()*128,2+R()*10,2+R()*6);}
 for(let i=0;i<14;i++){const x=R()*128,gg=g.createLinearGradient(x,0,x+4,128);gg.addColorStop(0,'rgba(60,50,40,.16)');gg.addColorStop(1,'rgba(60,50,40,0)');g.fillStyle=gg;g.fillRect(x,0,4+R()*6,128);}
 const t=new T.CanvasTexture(cv);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(3,2);return t;})}));
let wtx=null,pl=null,lastHit=null,grens=[],expl=[],gcd=0,specT=0,specK=null,wxMode=0,rainM=null,wxHemi=null,wxT=8,wxFlash=0,wxBase=1,barrels=[],uav={t:45,active:0},dz={t:55,active:0,x:0,z:0,r:28,bt:0},pads=[],firstBlood=false,mines=[],vends=[],zips=[],arsenals=[],bonfires=[],frosts=[],revPts=[],chests=[],decoys=[],domes=[],tires=[];
