// Shared selection, scoped to the school database. No database writes.
(()=>{
 const key='smart-school-selected-year:'+SUPABASE_URL;
 const valid=y=>/^\d{4}-\d{4}$/.test(y||'')&&Number(y.slice(5))===Number(y.slice(0,4))+1;
 const read=()=>{try{return localStorage.getItem(key)||'';}catch{return '';}};
 const choose=(options,active,requested,saved)=>[requested,requested&&!options.includes(requested)?active:saved,active,options[0]].find(y=>valid(y)&&options.includes(y))||'';
 let selected='', bound=null, activeYear='', allowed=[], banner, mirror, timer;
 function requested(){const p=new URLSearchParams(location.search);return p.get('year')||p.get('admin_year');}
 function current(){return selected||[requested(),read()].find(valid)||'';}
 function url(href,y=current()){const u=new URL(href,location.href);if(valid(y)){u.searchParams.set('year',y);u.searchParams.delete('admin_year');}return u.href;}
 function links(){for(const a of document.querySelectorAll('a[href]')){const raw=a.getAttribute('href');if(!raw||raw.startsWith('#')||a.hasAttribute('download'))continue;const u=new URL(raw,location.href);if(u.protocol!==location.protocol||u.host!==location.host||!u.pathname.endsWith('.html'))continue; // only local relative navigation
 if(/^[a-z][a-z0-9+.-]*:/i.test(raw)&&!u.pathname.startsWith(location.pathname.replace(/(?:admin\/)?[^/]*$/,'')))continue;
 if(u.pathname.endsWith('/bai_viet.html')&&u.searchParams.has('id'))continue;
 a.href=url(u.href);}}
 function commit(y,notify=false){if(!allowed.includes(y)||!valid(y))return;selected=y;try{localStorage.setItem(key,y);}catch{}try{history.replaceState(history.state,'',url(location.href,y));}catch{}links();if(mirror)mirror.value=y;if(banner){banner.textContent='Đã chọn năm học: '+y+(activeYear&&y!==activeYear?' • Khác năm học hiện hành ('+activeYear+')':'');banner.classList.toggle('year-other1241',!!activeYear&&y!==activeYear);}if(banner&&/\/admin\//.test(location.pathname)){const target=y;query(db.from('school_years').select('is_test').eq('school_year',y).maybeSingle()).then(r=>{if(selected===target&&r&&target!==activeYear)banner.textContent='Đã chọn năm học: '+target+' • '+(r.is_test?'THỬ NGHIỆM – không công khai':'LƯU TRỮ – kiểm tra trước khi chỉnh sửa');}).catch(()=>{});}if(notify){const n=document.getElementById('yearToast1241');if(n){n.textContent='Đã chọn năm học '+y+' thành công!';clearTimeout(timer);timer=setTimeout(()=>n.textContent='',3000);}}}
 function panel(select,admin){const host=document.querySelector('.work>header')||document.querySelector('main');if(!host)return;const box=document.createElement('div');box.className='year-panel1241';banner=document.createElement('span');banner.setAttribute('role','status');box.append(banner);if(admin){mirror=document.createElement('select');mirror.setAttribute('aria-label','Năm học đang chọn chung');for(const y of allowed)mirror.add(new Option(y,y));mirror.onchange=()=>{if(select.disabled){mirror.value=selected;return;}select.value=mirror.value;select.dispatchEvent(new Event('change',{bubbles:true}));mirror.value=selected;};box.append(mirror);}const n=document.createElement('span');n.id='yearToast1241';n.setAttribute('role','status');box.append(n);host.append(box);}
 function bind(select,active,admin=false){bound=select;activeYear=active;allowed=Array.from(select.options,o=>o.value);const y=choose(allowed,active,requested(),read());if(!y)return;select.value=y;panel(select,admin);commit(y);const page=location.pathname.split('/').pop();const ownGuard=admin&&['cham_diem.html','tuan.html'].includes(page);select.addEventListener('change',e=>{if(select.value===selected)return;if(select.disabled||!allowed.includes(select.value)){select.value=selected;e.stopImmediatePropagation();return;}if(ownGuard)return; if(admin&&['lop_hoc.html','quy_che.html','phong_trao.html'].includes(page)&&!confirm('Chuyển năm học? Nội dung chưa lưu có thể bị bỏ.')){select.value=selected;if(mirror)mirror.value=selected;e.stopImmediatePropagation();return;}commit(select.value,true);},true);}
 function accepted(select){if(select===bound)commit(select.value,true);}
 function restore(select){if(select===bound){select.value=selected;if(mirror)mirror.value=selected;}}
 async function independent(){if(bound||!document.querySelector('.work>header')||!db)return;const s=await school();allowed=(await query(yearListQuery25126().order('school_year',{ascending:false}))).map(r=>r.school_year);activeYear=s.active_school_year;const y=choose(allowed,activeYear,requested(),read());if(!y)return;panel(null,false);commit(y);}
 document.addEventListener('DOMContentLoaded',()=>{links();});
 document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(a)links();},true);
 window.SchoolYear1241={choose,current,url,bind,accepted,restore,independent};
})();
function publicYear123(select,active){SchoolYear1241.bind(select,active,false);}
function adminYear124(select,active){SchoolYear1241.bind(select,active,true);}
