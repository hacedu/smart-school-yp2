window.addEventListener('DOMContentLoaded',async()=>{
 const y=el('resetYear'),b=el('resetPreview'),f=el('resetFeedback'),r=el('resetResult'),a=el('resetFrom'),z=el('resetTo'),scope=el('resetScope'),c=el('resetConfirm'),m=el('resetMatch'),q=el('resetRecheck'),out=el('resetCompare');
 let plan=null,busy=false;
 const clear=()=>{plan=null;r.textContent='';f.textContent='Cần xem trước lại.';c.value='';c.disabled=true;q.disabled=true;m.textContent=out.textContent='';};
 const sync=()=>{if(scope.value==='all'){a.value=1;z.value=y.selectedOptions[0]?.dataset.weeks||35;}a.disabled=z.disabled=busy||scope.value==='all';};
 const load=async()=>{if(!await isAdmin())throw Error('Chỉ Admin');const from=Number(a.value),to=Number(z.value);if(!Number.isInteger(from)||!Number.isInteger(to)||from<1||to<from||to>Number(y.selectedOptions[0].dataset.weeks))throw Error('Phạm vi tuần không hợp lệ');return query(db.rpc('reset_plan25126',{p_year:y.value,p_from:from,p_to:to}));};
 const lock=v=>{busy=v;b.disabled=y.disabled=scope.disabled=v;q.disabled=v||!plan;c.disabled=v||!plan;sync();};
 b.disabled=true;
 try{if(!await isAdmin())return;const years=await query(db.from('school_years').select('school_year,week_count').order('school_year'));for(const row of years){const o=document.createElement('option');o.value=o.textContent=row.school_year;o.dataset.weeks=row.week_count;y.append(o);}
 y.onchange=()=>{clear();a.value=1;z.value=y.selectedOptions[0]?.dataset.weeks||35;sync();};scope.onchange=()=>{clear();sync();};a.oninput=z.oninput=clear;y.onchange();b.disabled=!years.length;
 c.oninput=()=>{m.textContent=plan&&c.value===plan.confirmation?'Nội dung xác nhận khớp. Thực thi vẫn khóa.':'Nội dung xác nhận chưa khớp.';};
 b.onclick=async()=>{clear();lock(true);f.textContent='Đang thống kê...';try{const x=await load();plan=x;r.textContent=['Năm học: '+x.year,'Tuần: '+x.from+'–'+x.to,'Lớp toàn năm: '+x.classes,'Tuần trong phạm vi: '+x.weeks,'Tuần khóa: '+x.locked_weeks,'Phiếu điểm: '+x.weekly_scores,'Phiếu công bố: '+x.published_scores,'Phiếu nháp: '+(x.weekly_scores-x.published_scores),'Điểm phong trào giữ nguyên: '+x.activity_scores_year,'Bài viết giữ nguyên: '+x.posts_year,'Thành tích giữ nguyên: '+x.awards_year,'Nhập xác nhận: '+x.confirmation,'Thực thi: KHÓA'].join('\n');f.textContent='Thống kê thành công: '+new Date(x.checked_at).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'});}catch(e){f.textContent='Không thể thống kê: '+e.message;}finally{lock(false);}};
 q.onclick=async()=>{if(!plan)return;lock(true);try{const x=await load();if(x.fingerprint!==plan.fingerprint){clear();out.textContent='Dữ liệu đã thay đổi. Cần lập phương án mới.';}else out.textContent='Dữ liệu điểm và tuần chưa thay đổi tại thời điểm đối chiếu. Thực thi vẫn khóa.';}catch(e){clear();out.textContent='Không thể đối chiếu: '+e.message;}finally{lock(false);}};
 }catch(e){f.textContent='Không thể tải năm học: '+e.message;}
});
