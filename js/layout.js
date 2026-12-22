el('toggle').onclick=()=>document.body.classList.toggle('menu-toggle');
function brand(s){el('sideSchool').textContent=s.school_name;showImage('sideLogo',s.logo_url);}
function toast(t){msg(t,true);setTimeout(()=>{if(el('status').textContent===t)msg('');},3000);}
async function countRows(table,y,filter){let q=db.from(table).select('*',{count:'exact',head:true});if(y)q=q.eq('school_year',y);if(filter)q=q.eq(...filter);const {count,error}=await q;if(error)throw error;return count;}
function chips(id,rows){el(id).replaceChildren();for(const r of rows.sort((a,b)=>a.name.localeCompare(b.name,'vi',{numeric:true}))){const s=document.createElement('span');s.textContent=r.name;el(id).append(s);}if(!rows.length)el(id).textContent='Không có lớp';}

(()=>{const nav=document.querySelector('#sidebar nav');if(!nav)return;const path=location.pathname.split('/').pop()||'index.html';for(const a of nav.querySelectorAll('a')){const u=new URL(a.href,location.href);if(u.pathname===location.pathname&&!u.hash)a.setAttribute('aria-current','page');}const work=document.querySelector('.work');work?.addEventListener('click',e=>{if(window.innerWidth<=760&&document.body.classList.contains('menu-toggle')&&!e.target.closest('#toggle'))document.body.classList.remove('menu-toggle');});})();

if(['nam_hoc.html','giao_dien.html','anh_dang_nhap.html'].includes(location.pathname.split('/').pop()))document.querySelector('#sidebar nav a[href="thiet_lap.html"]')?.setAttribute('aria-current','page');

if(['thiet_lap.html','nam_hoc.html','giao_dien.html','sao_luu.html'].includes(location.pathname.split('/').pop()))document.addEventListener('DOMContentLoaded',()=>SchoolYear1241.independent().catch(()=>{}));
