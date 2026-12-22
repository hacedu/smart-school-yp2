const SUPABASE_URL = 'https://busyckazcwjevvxplzwr.supabase.co';
const SUPABASE_KEY = 'sb_publishable_r4Fxs8vgJ7zN-V6dx-ykSg_FPLnjXj2';
// Version-scoped storage; temporary mode belongs to this tab, not every tab.
const Session125=(()=>{
 const prefix='ss1252:'+SUPABASE_URL+':', mode=prefix+'mode', activity=prefix+'activity', key='smart-school-v251252';
 const get=(s,k)=>{try{return s.getItem(k)}catch{return null}},put=(s,k,v)=>{s.setItem(k,v)},del=(s,k)=>{try{s.removeItem(k)}catch{}};
 const store=()=>get(sessionStorage,mode)==='temporary'?sessionStorage:localStorage;
 const storage={getItem:k=>get(store(),prefix+k),setItem:(k,v)=>put(store(),prefix+k,v),removeItem:k=>del(store(),prefix+k)};
 let watching=false,notice=null,ending=false,lastWrite=0;
 function remaining(){const t=Number(get(store(),activity));return t?Math.max(0,1800000-(Date.now()-t)):0;}
 function expired(){return remaining()<=0;}
 function close(){notice?.remove();notice=null;}
 function touch(){put(store(),activity,String(Date.now()));lastWrite=Date.now();close();}
 function remember(v){ // Only called for a fresh login; never migrate stale tokens.
   del(sessionStorage,prefix+key);del(sessionStorage,activity);
   if(v){del(sessionStorage,mode);del(localStorage,prefix+key);del(localStorage,activity);}
   else put(sessionStorage,mode,'temporary');
   touch();
 }
 async function end(){if(ending)return;ending=true;close();del(store(),activity);try{await db.auth.signOut({scope:'local'});}catch{}finally{storage.removeItem(key);if(typeof denyAdmin124==='function')denyAdmin124();else location.reload();}}
 function tick(){if(ending)return;if(expired()){void end();return;}const left=remaining();if(left>120000){close();return;}if(!notice){notice=document.createElement('section');notice.className='session-warning252';notice.setAttribute('role','alertdialog');notice.setAttribute('aria-label','Phiên đăng nhập sắp hết hạn');notice.innerHTML='<h2>Phiên đăng nhập sắp hết hạn</h2><p>Hãy lưu dữ liệu đang nhập. Hệ thống sẽ đăng xuất khi hết thời gian.</p><strong data-count></strong><div><button type="button" data-continue>Tiếp tục làm việc</button> <button type="button" data-exit>Đăng xuất ngay</button></div>';notice.querySelector('[data-continue]').onclick=()=>{if(!expired())touch();else void end();};notice.querySelector('[data-exit]').onclick=()=>{if(confirm('Đăng xuất ngay? Dữ liệu chưa lưu có thể bị mất.'))void end();};document.body.append(notice);}
 const sec=Math.ceil(left/1000);notice.querySelector('[data-count]').textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');}
 function watch(){if(watching)return;watching=true;for(const e of ['pointerdown','keydown','touchstart','wheel','input'])document.addEventListener(e,ev=>{if(ev.isTrusted===false||notice?.contains(ev.target))return;if(expired()){void end();return;}if(Date.now()-lastWrite>=1000)touch();},{passive:true});setInterval(tick,1000);window.addEventListener('pageshow',tick);window.addEventListener('storage',e=>{if(store()===localStorage&&(e.key===activity||e.key===prefix+key))tick();});document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick();});}
 return {storage,remember,touch,expired,remaining,watch};
})();
const db = window.supabase ? window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY,{auth:{storage:Session125.storage,storageKey:'smart-school-v251252'}}) : null;
