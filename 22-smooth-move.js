/* BANGLA FIRE · js/game/22-smooth-move.js
 * Helpers for smooth walking / running (used by update() in 10-game-loop.js).
 *  - angLerp   : turn the character smoothly instead of snapping to the new direction
 *  - footstep  : one footstep, different for walk / run / crouch, left and right foot slightly different.
 *                It is called exactly when a foot touches the ground in the leg animation,
 *                so the sound and the legs always match (faster feet = faster steps when running).
 */
function angLerp(a,b,t){
 if(!isFinite(a))return b;
 let d=(b-a)%(Math.PI*2);
 if(d>Math.PI)d-=Math.PI*2;
 if(d<-Math.PI)d+=Math.PI*2;
 return a+d*t;
}

function footstep(c){
 try{
  if(!sv.sound||!ac)return;
  const spd=Math.hypot(c.vx||0,c.vz||0);
  const run=spd>8.2&&!c.crouch;
  const side=(c.lph&1)?1:-1;                          /* left / right foot */
  const jit=.94+Math.random()*.12;
  if(c.crouch){noiseHit(360*jit,.05,.022);return;}
  if(run){
   noiseHit(640*(1+.06*side)*jit,.085,.075);          /* harder, scuffed step */
   snd(95*(1+.05*side),.07,.07,'sine');               /* low thump of the heel */
  }else{
   noiseHit(500*(1+.07*side)*jit,.065,.045);
  }
 }catch(e){}
}
