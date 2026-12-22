window.addEventListener('DOMContentLoaded',()=>{
 const b=el('lifeCheck'),out=el('lifeYears'),posts=el('lifePosts'),feedback=el('lifeFeedback'),summary=el('lifeSelection');
 const selected=new Map();
 function update(){summary.textContent=`Đã chọn ${selected.size} bài, ${[...selected.values()].reduce((n,p)=>n+Number(p.awards),0)} thành tích phụ thuộc. Chưa xóa dữ liệu.`;}
 b.onclick=async()=>{b.disabled=true;out.replaceChildren();posts.replaceChildren();selected.clear();update();feedback.textContent='Đang kiểm tra...';try{
 if(!await isAdmin())throw Error('Chỉ Admin');
 const x=await query(db.rpc('lifecycle_preflight25126'));
 if(x.execution_enabled!==false)throw Error('Trạng thái không an toàn');
 for(const y of x.years){const p=document.createElement('p');const state={active:'Hiện hành',test:'Thử nghiệm',archived:'Lưu trữ',review:'Cần xác nhận'}[y.proposed_state];p.textContent=`${y.year} — ${state} · ${y.classes} lớp · ${y.weeks} tuần · ${y.scores} phiếu (${y.published} công bố) · ${y.locked} tuần khóa · ${y.activity} điểm phong trào`;out.append(p);}
 for(const p of x.posts){const line=document.createElement('p'),label=document.createElement('label'),check=document.createElement('input');check.type='checkbox';check.onchange=()=>{if(check.checked)selected.set(p.id,p);else selected.delete(p.id);update();};label.append(check,document.createTextNode(` ${p.year} — ${p.title} · ${p.published?'Đã công bố':'Chưa công bố'} · ${p.awards} thành tích`));line.append(label);posts.append(line);}
 if(!x.posts.length)posts.textContent='Không có bài viết.';
 feedback.textContent='Kiểm tra thành công: '+new Date(x.checked_at).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'});
 }catch(e){feedback.textContent='Không thể kiểm tra: '+e.message;}finally{b.disabled=false;}};
});
