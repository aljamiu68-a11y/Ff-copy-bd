/* BANGLA FIRE · js/game/18-login-social.js
 * Guest login, accounts, mail, friends, guild.
 * Classic script (shared global scope, loaded in order from index.html).
 * Declares: lgMode, getAccounts(), saveAccounts(), finishLogin(), openLoginScreen(), lbEmoIdx, showMail, openSoc
 */
let lgMode='in',lgSocProv='Google',lgBindGuest=false;
function getAccounts(){try{return JSON.parse(localStorage.getItem(ACCTS_KEY)||'{}');}catch(e){return {};}}
function saveAccounts(a){try{localStorage.setItem(ACCTS_KEY,JSON.stringify(a));}catch(e){}}
function finishLogin(nextAuth,bindFromGuest){
 const prevSv=bindFromGuest?JSON.parse(JSON.stringify(sv)):null;
 auth=nextAuth;auth.loggedIn=true;saveAuth();
 if(prevSv){prevSv.name=auth.name.slice(0,12);sv=prevSv;save();}else{loadSaveForAuth();save();}
 lgBindGuest=false;
 $('loginScr').style.display='none';
 setOutfit();applySet();showLobby('Welcome, '+sv.name+' ('+auth.provider+')!');
}
function openLoginScreen(forceChoices,bindGuest){
 lgBindGuest=!!bindGuest;
 $('loginScr').style.display='flex';
 $('lgForm').style.display='none';$('lgSoc').style.display='none';
 if(auth.loggedIn&&!forceChoices){
  $('lgSession').style.display='block';$('lgProviders').style.display='none';
  $('lgUserBadge').textContent='👤 '+sv.name+' · '+auth.provider;
  $('lgUidTxt').textContent='UID: '+sv.id+(auth.email?' · '+auth.email:'');
 }else{
  $('lgSession').style.display='none';$('lgProviders').style.display='block';
 }
}
let lbEmoIdx=0;window.lbEmo={t:0,k:0};
$('lbEmoBtn').onclick=()=>{const names=['Dance!','Bow','Flex','Spin!','Victory Hop','Shy Sway'];window.lbEmo={t:2.8,k:lbEmoIdx%6};toast('💃 Emote: '+names[lbEmoIdx%6]);lbEmoIdx++;};
$('lgTapBtn').onclick=()=>{finishLogin(auth,false);};
$('lgSwitchBtn').onclick=()=>{openLoginScreen(true);};
$('lgOutBtn').onclick=()=>{auth.loggedIn=false;saveAuth();openLoginScreen(true);toast('Logged out');};
$('lgGuestBtn').onclick=()=>{finishLogin({loggedIn:true,provider:'Guest',email:'',name:sv.name||'Player',uid:'GUEST'},false);};
const showMail=(mode)=>{
 lgMode=mode;$('lgProviders').style.display='none';$('lgSession').style.display='none';$('lgForm').style.display='block';
 $('lgTabIn').className='tb'+(mode==='in'?' on':'');$('lgTabUp').className='tb'+(mode==='up'?' on':'');
 $('lgNick').style.display=mode==='up'?'block':'none';
 $('lgSubmitBtn').textContent=mode==='up'?(lgBindGuest?'BIND & PLAY':'CREATE ACCOUNT & PLAY'):'SIGN IN & PLAY';
 $('lgErr').textContent='';
};
$('lgMailBtn').onclick=()=>showMail(lgBindGuest?'up':'in');
$('lgTabIn').onclick=()=>showMail('in');
$('lgTabUp').onclick=()=>showMail('up');
$('lgBackBtn').onclick=()=>{openLoginScreen(true,lgBindGuest);};
$('lgEye').onclick=()=>{const p=$('lgPass');p.type=p.type==='password'?'text':'password';};
$('lgSubmitBtn').onclick=()=>{
 const em=$('lgEmail').value.trim().toLowerCase(),pw=$('lgPass').value,nk=$('lgNick').value.trim().slice(0,12);
 if(!em||em.length<3){$('lgErr').textContent='Enter a valid email or username';return;}
 if(!pw||pw.length<4){$('lgErr').textContent='Password must be at least 4 characters';return;}
 const accts=getAccounts();
 if(lgMode==='up'){
  if(accts[em]){$('lgErr').textContent='Account already exists. Please Sign In.';return;}
  const name=nk||em.split('@')[0].slice(0,12)||'Player';
  const uid='BF'+Math.abs(em.split('').reduce((h,c)=>((h<<5)-h)+c.charCodeAt(0)|0,0)).toString(36).toUpperCase().slice(0,8);
  accts[em]={email:em,pass:btoa(unescape(encodeURIComponent(pw))),name,uid};saveAccounts(accts);
  finishLogin({loggedIn:true,provider:'Email',email:em,name,uid},lgBindGuest);
 }else{
  const rec=accts[em];
  if(!rec){$('lgErr').textContent='Account not found. Switch to Create Account.';return;}
  if(rec.pass!==btoa(unescape(encodeURIComponent(pw)))){$('lgErr').textContent='Incorrect password.';return;}
  finishLogin({loggedIn:true,provider:'Email',email:rec.email,name:rec.name,uid:rec.uid},lgBindGuest);
 }
};
const openSoc=(prov)=>{
 lgSocProv=prov;$('lgProviders').style.display='none';$('lgSession').style.display='none';$('lgSoc').style.display='block';
 $('lgSocTitle').textContent='Sign in with '+prov;
 $('lgSocNick').value=sv.name&&sv.name!=='Player'?sv.name:(prov==='Google'?'BanglaPro':prov==='Facebook'?'DhakaKing':'StrikeHero');
 $('lgSocEmail').value=prov.toLowerCase()+'.player@banglafire.gg';
 $('lgSocErr').textContent='';
};
$('lgGoogleBtn').onclick=()=>openSoc('Google');
$('lgFbBtn').onclick=()=>openSoc('Facebook');
$('lgVkBtn').onclick=()=>openSoc('VK');
$('lgSocBack').onclick=()=>openLoginScreen(true,lgBindGuest);
$('lgSocGo').onclick=()=>{
 const nk=$('lgSocNick').value.trim().slice(0,12),em=$('lgSocEmail').value.trim().toLowerCase();
 if(!nk){$('lgSocErr').textContent='Enter an in-game nickname';return;}
 if(!em){$('lgSocErr').textContent='Enter an account email';return;}
 const uid=lgSocProv.slice(0,2).toUpperCase()+Math.abs(em.split('').reduce((h,c)=>((h<<5)-h)+c.charCodeAt(0)|0,0)).toString(36).toUpperCase().slice(0,8);
 finishLogin({loggedIn:true,provider:lgSocProv,email:em,name:nk,uid},lgBindGuest);
};
