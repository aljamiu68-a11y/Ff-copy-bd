/* BANGLA FIRE · js/game/04-character.js
 * makeChar(): builds a 3D soldier with head, outfit and weapon.
 * Classic script (shared global scope, loaded in order from index.html).
 * Declares: makeChar()
 */
function makeChar(x,z,color,name,head=0,skin=0,sty=0,face=null){const pal=PAL[sty]||PAL[0];
 const g=new T.Group(),body=new T.Group();g.add(body);
 const fid=face===null?(name.charCodeAt(0)*31+name.length*17)%24:face,fh=HX(fid),tone=fh%6,hs=(fh>>>3)%7,hci=(fh>>>6)%7,bd=(fh>>>9)%5,eyi=(fh>>>12)%4,stb=(fh>>>15)%3!==0,sm=cg('skin'+tone,()=>new T.MeshStandardMaterial({color:SKIN[tone][1],roughness:.62,metalness:0}));
 const fh2=HX(fid+101),gl0=fh2%6,fo={gl:gl0===1?1:gl0===2?2:0,frk:(fh2>>>3)%4===0?1:0,scar:(fh2>>>6)%9===0?1:0,smile:(fh2>>>10)%3,thick:(fh2>>>13)%2},fok=[fo.gl,fo.frk,fo.scar,fo.smile,fo.thick].join(''),HSW=(.95+((fh2>>>16)%7)*.02)*1.08,HSH=(.97+((fh2>>>20)%5)*.02)*1.08;
 const dark=mat(0x1b1b1b),dark2=mat(0x2c2c2c),boot=mat(0x17130f),glove=mat(0x232323),vest=fabric(pal[0]),pants=fabric(pal[1]),jacket=fabric(color);
 let tg=null,hgrp=null;const P=(geo,m,x,y,z,sh)=>{const o=new T.Mesh(geo,m);o.position.set(x,hgrp?y-1.885:y,z);o.castShadow=!!sh;(hgrp||tg||body).add(o);return o;};
 const PB=(w,h,d,m,x,y,z,sh)=>{const o=P(boxG,m,x,y,z,sh);o.scale.set(w,h,d);return o;};
 const LK=[],legs=[-.15,.15].map(o=>{const p=new T.Group();p.position.set(o,1,0);
  const t=new T.Mesh(cg('th2',()=>cylG(.104,.084,.52,18)),pants);t.position.y=-.27;t.castShadow=true;p.add(t);
  const hj=new T.Mesh(cg('hjnt2',()=>sph(.116,.116,.116,18,12)),pants);hj.position.y=-.02;p.add(hj);
  const kn=new T.Group();kn.position.y=-.52;p.add(kn);
  const kj=new T.Mesh(cg('kjnt2',()=>sph(.09,.09,.09,18,12)),pants);kn.add(kj);
  const sh=new T.Mesh(cg('sh2',()=>cylG(.08,.062,.46,18)),pants);sh.position.y=-.21;kn.add(sh);
  const aj=new T.Mesh(cg('ajnt2',()=>sph(.066,.066,.066,14,10)),pants);aj.position.y=-.43;kn.add(aj);
  const kp=new T.Mesh(boxG,dark);kp.scale.set(.15,.12,.07);kp.position.set(0,0,.08);kn.add(kp);
  const bt=new T.Mesh(boxG,boot);bt.scale.set(.13,.15,.27);bt.position.set(0,-.40,.05);bt.castShadow=true;kn.add(bt);
  const cuffA=new T.Mesh(cg('acuff',()=>cylG(.072,.072,.06,16)),dark2);cuffA.position.y=-.36;kn.add(cuffA);
  const toe=new T.Mesh(cg('toecap',()=>sph(.07,.065,.09,14,10)),boot);toe.position.set(0,-.405,.135);kn.add(toe);
  const hring=new T.Mesh(cg('hring',()=>cylG(.108,.108,.05,18)),dark2);hring.position.y=-.05;p.add(hring);
  p.userData.kn=kn;p.userData.bt=bt;
  body.add(p);return p;});
 const toLeg=(o,i,k)=>{const gp=legs[i];o.position.x-=gp.position.x;o.position.y-=gp.position.y+(k?-.52:0);(k?gp.userData.kn:gp).add(o);};
 P(cg('torso',()=>{const g=cylG(.285,.225,.7,16);g.scale(1,1,.6);return g;}),jacket,0,1.35,0,true);P(cg('pelv',()=>sph(.2,.13,.14,16,10)),pants,0,1.04,0);
 P(cg('vestc',()=>{const g=cylG(.255,.225,.5,16);g.scale(1,1,.66);return g;}),vest,0,1.4,.015,true);P(cg('plate',()=>{const g=cylG(.2,.2,.3,14,1,false);g.scale(1,1,.3);return g;}),fabric(0x2f3629),0,1.47,.155);PB(.34,.13,.07,dark2,0,1.3,.21);
 PB(.52,.09,.33,dark,0,1,0);PB(.07,.18,.1,dark2,.28,.93,.04);
 PB(.08,.08,.26,vest,-.17,1.66,0);PB(.08,.08,.26,vest,.17,1.66,0);PB(.32,.11,.24,jacket,0,1.72,-.04,true);PB(.14,.09,.24,dark2,-.31,1.64,0,true);PB(.14,.09,.24,dark2,.31,1.64,0,true);PB(.42,.48,.19,fabric(pal[3]),0,1.42,-.27,true);PB(.42,.12,.2,fabric(0x3c4420),0,1.1,-.32);
 P(cg('neck',()=>cylG(.06,.07,.12)),sm,0,1.73,0);
 hgrp=new T.Group();hgrp.position.set(0,1.885,0);hgrp.scale.set(HSW,HSH,HSW);body.add(hgrp);const hg0=hgrp;
 P(cg('headB',()=>sph(.105,.15,.125,20,16)),sm,0,1.885,0,true);
 P(cg('faceG',()=>{const g=new T.SphereGeometry(1,28,22,Math.PI/2-.95,1.9,.5,2.15);g.scale(.1056,.1509,.1259);return g;}),cg('faceM'+tone+'_'+eyi+'_'+hci+(stb?'s':'')+fok,()=>new T.MeshStandardMaterial({map:faceTex(tone,eyi,hci,stb,fo),roughness:.58,metalness:0})),0,1.885,0);
 for(const sx of[-1,1])P(cg('ear',()=>sph(.013,.036,.024)),sm,sx*.106,1.875,-.01);
 P(cg('nose',()=>sph(.015,.026,.024)),sm,0,1.855,.123);PB(.205,.022,.038,dark,0,1.955,.11);PB(.21,.009,.04,mat(ACC[(name.charCodeAt(0)+color)%5]),0,1.958,.112);
 for(const sx of[-1,1]){const sp=P(cg('bang',()=>sph(.024,.06,.024,8,6)),mat(HC[hci]),sx*.055,1.97,.105);sp.rotation.set(.45,0,sx*-.35);}
 {const spc=P(cg('bangc',()=>sph(.028,.065,.025,8,6)),mat(HC[hci]),0,1.985,.108);spc.rotation.x=.5;}
 {const hm=mat(HC[hci]);
  if(hs===0||hs===2||hs===6)P(cg('hair',()=>{const g=new T.SphereGeometry(1,20,14,Math.PI/2+.93,Math.PI*2-1.86,0,2.1);g.scale(.112,.158,.134);return g;}),hm,0,1.89,-.012);
  if(hs===1||hs===3)P(cg('hairB',()=>{const g=new T.SphereGeometry(1,20,14,Math.PI/2+.93,Math.PI*2-1.86,0,2.1);g.scale(.1085,.1545,.1305);return g;}),hm,0,1.89,-.012);
  if(hs===2){PB(.21,.2,.07,hm,0,1.8,-.125);for(const sx of[-1,1])PB(.03,.14,.1,hm,sx*.1,1.84,-.06);}
  if(hs===3)PB(.035,.075,.22,hm,0,1.995,-.02);
  if(hs===5){P(cg('hairC',()=>sph(.128,.135,.15,14,10)),hm,0,1.945,-.012);for(const sx of[-1,1])P(cg('hairD',()=>sph(.04,.05,.05,8,6)),hm,sx*.105,1.88,-.02);}
  if(hs===6)PB(.15,.045,.07,hm,0,1.985,.085);
  if(bd>=2){if(bd===3)P(cg('beardF',()=>{const g=new T.SphereGeometry(1,20,10,Math.PI/2-1.45,2.9,2.18,Math.PI-2.18);g.scale(.109,.157,.131);return g;}),hm,0,1.885,0);
   else{PB(.075,.014,.02,hm,0,1.84,.123);if(bd===4)PB(.035,.045,.02,hm,0,1.79,.115);}}}
 {const ac=ACC[(name.charCodeAt(0)+color)%5],gl=new T.MeshBasicMaterial({color:ac});
  PB(.15,.035,.25,gl,-.31,1.68,0);PB(.15,.035,.25,gl,.31,1.68,0);LK.push([PB(.16,.03,.04,gl,-.15,.48,.12),0,1],[PB(.16,.03,.04,gl,.15,.48,.12),1,1],[PB(.16,.03,.29,gl,-.15,.14,.05),0,1],[PB(.16,.03,.29,gl,.15,.14,.05),1,1]);  PB(.12,.12,.03,gl,0,1.48,.22);PB(.1,.05,.03,gl,0,1.0,.18);  PB(.32,.04,.02,gl,0,1.52,-.37);PB(.04,.32,.02,gl,-.14,1.42,-.37);PB(.04,.32,.02,gl,.14,1.42,-.37);  PB(.035,.34,.02,gl,-.13,1.42,.215);PB(.035,.34,.02,gl,.13,1.42,.215);PB(.2,.035,.02,gl,0,1.56,.215);PB(.1,.07,.04,gl,0,1,.18);
  hgrp=null;const pad=fabric(0x20242a);P(cg('pad',()=>sph(.12,.07,.12)),pad,-.33,1.7,0);P(cg('pad',()=>sph(.12,.07,.12)),pad,.33,1.7,0);
  P(cg('gait',()=>cylG(.075,.085,.07)),fabric(0x20242a),0,1.71,0);
  for(const sx of[-.15,.15])LK.push([PB(.16,.03,.29,gl,sx,.075,.05),sx<0?0:1,1]);
  hgrp=hg0;if(head===1){P(cg('cap',()=>{const g=new T.SphereGeometry(1,24,12,0,Math.PI*2,0,1.45);g.scale(.125,.15,.145);return g;}),fabric(0x20242a),0,1.91,-.012,true);PB(.18,.02,.14,fabric(0x20242a),0,1.935,.14);PB(.06,.02,.02,gl,0,1.99,.12);}
  else if(head===2){P(cg('bean',()=>{const g=new T.SphereGeometry(1,20,12,0,Math.PI*2,0,1.55);g.scale(.12,.17,.14);return g;}),fabric(ac),0,1.9,-.01,true);PB(.25,.045,.28,fabric(0x20242a),0,1.9,-.005);}
  else if(head===3){PB(.235,.05,.265,fabric(ac),0,1.96,-.005);PB(.06,.1,.05,fabric(ac),.04,1.95,-.14);P(cg('bandh',()=>{const g=new T.SphereGeometry(1,20,12,0,Math.PI*2,0,1.0);g.scale(.116,.16,.138);return g;}),fabric(ac),0,1.9,-.012);}
  else if(head!==5){P(cg('helm2',()=>{const g=new T.SphereGeometry(1,24,14,0,Math.PI*2,0,1.25);g.scale(.13,.165,.15);return g;}),fabric(head===4?0x20242a:pal[2]),0,1.9,-.012,true);
   if(head===4){PB(.235,.065,.06,mat(0x101418),0,1.92,.12);PB(.2,.04,.03,gl,0,1.92,.152);PB(.25,.03,.25,gl,0,1.84,-.01);}}
 }
 hgrp=null;{const lea=cg('leather',()=>new T.MeshStandardMaterial({color:0x2a2118,roughness:.7})),met=cg('metalx',()=>new T.MeshStandardMaterial({color:0x8a8f96,roughness:.35,metalness:.85})),nyl=fabric(0x3a4030);
  for(const sx of[-.15,.15]){const li=sx<0?0:1;LK.push([PB(.17,.15,.13,nyl,sx,.78,.1),li,0],[PB(.175,.03,.135,lea,sx,.855,.1),li,0],[PB(.04,.04,.02,met,sx,.84,.17),li,0],
   [P(cg('kneep',()=>sph(.095,.075,.07)),cg('kpad',()=>new T.MeshStandardMaterial({color:0x15181c,roughness:.5})),sx,.49,.085),li,1]);}
  for(const sx of[-.2,.2])PB(.15,.17,.1,nyl,sx,1.22,.22);
  PB(.14,.1,.07,lea,-.34,.95,.0);PB(.06,.2,.04,mat(0x111111),.2,1.66,-.02);
  PB(.54,.05,.34,lea,0,1.01,0);PB(.06,.055,.02,met,0,1.01,.172);
  P(cg('radio',()=>cylG(.025,.025,.14,8)),mat(0x111111),-.22,1.72,.15);PB(.07,.1,.04,mat(0x1a1a1a),-.22,1.62,.2);
  for(const sx of[-.1,.1]){PB(.045,.5,.02,lea,sx,1.45,.19);}
  PB(.03,.5,.02,lea,-.2,1.42,-.17);PB(.03,.5,.02,lea,.2,1.42,-.17);
  const fg=cg('fing',()=>cylG(.012,.012,.05,6));for(let i=0;i<4;i++){P(fg,glove,.1+(i-1.5)*.014,1.385,.835).rotation.x=Math.PI/2;P(fg,glove,.135+(i-1.5)*.014,1.325,.425).rotation.x=Math.PI/2;}
 }
 LK.forEach(a=>toLeg(a[0],a[1],a[2]));
 /* arms + rifle */
 const sleeve=cg('slv',()=>sph(.092,.092,.092,14,10));
 P(sleeve,jacket,-.33,1.64,0);P(sleeve,jacket,.33,1.64,0);
 const V=(x,y,z)=>new T.Vector3(x,y,z);
 limb(body,V(.33,1.64,0),V(.3,1.37,.15),.078,.064,jacket);limb(body,V(.3,1.37,.15),V(.12,1.33,.4),.056,.045,sm);
 limb(body,V(-.33,1.64,0),V(-.3,1.38,.22),.078,.064,jacket);limb(body,V(-.3,1.38,.22),V(.1,1.4,.8),.056,.045,sm);
 P(cg('shj',()=>sph(.1,.1,.1,18,12)),jacket,.33,1.64,0);P(cg('shj',()=>sph(.1,.1,.1,18,12)),jacket,-.33,1.64,0);
 {const elb=cg('elb',()=>sph(.066,.066,.066,16,12));P(elb,jacket,.3,1.37,.15);P(elb,sm,-.3,1.38,.22);
  const cuff=(a,b)=>{limb(body,V(b.x-(b.x-a.x)*.2,b.y-(b.y-a.y)*.2,b.z-(b.z-a.z)*.2),b,.066,.06,dark2);};
  const wr=cg('wrj',()=>sph(.048,.048,.048,12,8));P(wr,sm,.12,1.33,.4);P(wr,sm,.1,1.4,.8);
  const hand=(x,y,z)=>{PB(.07,.046,.09,sm,x,y,z+.05);for(let f=0;f<4;f++)PB(.015,.018,.05,sm,x-.025+f*.017,y-.028,z+.11);PB(.026,.026,.055,sm,x+.045,y+.008,z+.05);};
  hand(.12,1.33,.4);hand(.1,1.4,.8);}
 const rg=new T.Group();body.add(rg);tg=rg;
 PB(.055,.09,.5,dark,.1,1.4,.5);PB(.058,.065,.3,dark2,.1,1.4,.82);PB(.05,.11,.28,dark,.1,1.38,.12);PB(.04,.16,.06,dark2,.1,1.28,.52);PB(.04,.045,.14,mat(0x333333),.1,1.48,.52);PB(.04,.09,.04,dark,.1,1.32,.36);
 const bar=P(cg('bar',()=>cylG(.02,.02,.4,8)),dark,.1,1.41,1.12);bar.rotation.x=Math.PI/2;
 const scp=P(cg('scp',()=>cylG(.035,.035,.3,10)),mat(0x0d0d0d),.1,1.5,.55);scp.rotation.x=Math.PI/2;scp.visible=false;tg=null;
 if(skin){const sm=cg('gskin'+skin,()=>new T.MeshStandardMaterial({color:SK[skin],roughness:.28,metalness:.8})),sm2=cg('gskin2'+skin,()=>new T.MeshStandardMaterial({color:new T.Color(SK[skin]).multiplyScalar(.6).getHex(),roughness:.35,metalness:.7}));rg.children.forEach(o=>{if(o.material===dark)o.material=sm;else if(o.material===dark2)o.material=sm2;});}
 g.position.set(x,0,z);scene.add(g);
 const c={g,legs,body,rifle:rg,scope:scp,name,x,z,y:0,vy:0,hp:100,face:0,gun:0,ammo:12,cd:0,rel:0,walk:0,dead:false,think:0,tx:x,tz:z,aim:0};
 chars.push(c);return c;
}
