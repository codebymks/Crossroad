/* Shared by every page: saved state, helpers, page chrome (header + tab bar), reaction delivery. */
const KEY='crossroad_v3';
const S=Object.assign({user:null,idx:0,answers:{},pending:[],inbox:[],reports:0,seen:0,cur:null,step:'swipe'},
  JSON.parse(localStorage.getItem(KEY)||'{}'));
function save(){localStorage.setItem(KEY,JSON.stringify(S))}

const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const opp=v=>v==='yes'?'no':'yes';
const stmt=()=>STATEMENTS[S.idx];
const shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);

/* navigation: pages live in /pages, the form is index.html in the root */
const IN_PAGES=location.pathname.includes('/pages/');
function url(name){return name==='index'?(IN_PAGES?'../index.html':'index.html'):(IN_PAGES?name+'.html':'pages/'+name+'.html')}
function go(name){location.href=url(name)}
function resetDemo(){localStorage.removeItem(KEY);go('index')}

let toastTimer;
function toast(m){const t=$('#toast');if(!t)return;t.textContent=m;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),3200)}

function updateBadge(){
  const b=$('#bdg');if(!b)return;
  const unread=S.inbox.length-S.seen;
  b.style.display=unread>0?'inline':'none';b.textContent=unread;
}

function buildChrome(tab){
  const app=$('#app');
  app.insertAdjacentHTML('afterbegin',`<div class="toast" id="toast"></div>
    <header><div class="logo"><span>${LOGO}</span><b>Crossroad</b></div></header>`);
  app.insertAdjacentHTML('beforeend',`<nav id="tabs">
    <button id="tPlay" class="${tab==='play'?'on':''}"><svg viewBox="0 0 24 24"><rect x="4" y="5" width="13" height="15" rx="3"/><path d="M8 3h9a3 3 0 0 1 3 3v10"/></svg><span>Play</span></button>
    <button id="tInbox" class="${tab==='reactions'?'on':''}"><svg viewBox="0 0 24 24"><path d="M6 17V11a6 6 0 0 1 12 0v6l1.5 2h-15z"/><path d="M10 21a2 2 0 0 0 4 0"/></svg><span>Reactions</span><span class="badge" id="bdg" style="display:none"></span></button>
  </nav>`);
  $('#tPlay').onclick=()=>go(S.idx>=STATEMENTS.length?'done':(S.step||'swipe'));
  $('#tInbox').onclick=()=>go('reactions');
  updateBadge();
}

/* anonymous ratings arrive a few seconds after you send a reason */
function startDelivery(){
  setInterval(()=>{
    const now=Date.now();let got=false;
    S.pending=S.pending.filter(p=>{if(p.due<=now){S.inbox.push(p);got=true;return false}return true});
    if(got){save();toast('New rating in Reactions.');updateBadge();document.dispatchEvent(new Event('inbox'))}
  },1000);
}

/* every page calls boot() first. It returns false when it has redirected the visitor elsewhere. */
function boot(o){
  o=Object.assign({chrome:true,tab:'play',step:null,needsUser:true,needsCur:false},o);
  if(o.needsUser&&!S.user){go('index');return false}
  if(o.needsCur&&!S.cur){go('swipe');return false}
  if(o.step){S.step=o.step;save()}
  document.querySelectorAll('[data-logo]').forEach(e=>{e.innerHTML=LOGO});
  if(o.chrome)buildChrome(o.tab);
  startDelivery();
  return true;
}
