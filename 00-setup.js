/* BANGLA FIRE · js/game/00-setup.js
 * Renderer, scene, camera and global helpers ($, R, rnd, T).
 * Classic script (shared global scope, loaded in order from index.html).
 * Declares: $, T, ren, cam
 */
const $=id=>document.getElementById(id);
if(!window.THREE){$('tip').textContent='The 3D engine did not load. Check your internet and reopen.';throw new Error('THREE not loaded');}
const T=THREE,R=Math.random,rnd=(a,b)=>a+R()*(b-a),HALF=200;
const ren=new T.WebGLRenderer({antialias:true});
ren.setPixelRatio(Math.min(devicePixelRatio,1.5));ren.setSize(innerWidth,innerHeight);
document.body.prepend(ren.domElement);
ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.0;
const cam=new T.PerspectiveCamera(68,innerWidth/innerHeight,.1,600);
addEventListener('resize',()=>{ren.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();});
