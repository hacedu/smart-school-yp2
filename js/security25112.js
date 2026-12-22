let securityReport25112=null;
function summarize25112(r){
 const lines=[]; const add=(ok,label)=>lines.push((ok?'ĐẠT cấu hình: ':'CẢNH BÁO: ')+label);
 const restore=r.rpc.filter(x=>x.name==='restore_year25111');
 add(!r.gate_enabled&&restore.length===1&&restore.every(x=>!x.anon&&!x.authenticated),'Khóa phục hồi tại SQL');
 for(const t of r.tables){add(t.rls,t.name+' — RLS');add(!t.anon_insert&&!t.anon_update&&!t.anon_delete,t.name+' — khách không có quyền ghi SQL');}
 for(const name of ['profiles','class_private','weekly_scores','activity_scores','audit_logs','content_posts2510','content_awards2510','restore_gate25111']){const t=r.tables.find(x=>x.name===name);add(!!t&&!t.anon_select,name+' — khách không có SELECT trực tiếp');}
 for(const name of ['backup_snapshot2511','backup_health2511','security_report25112']){const f=r.rpc.filter(x=>x.name===name);add(f.length>0&&f.every(x=>!x.anon&&x.authenticated),name+' — quyền EXECUTE');}
 add(r.buckets.some(b=>b.id==='school-content25101'&&!b.public),'Bucket nội dung riêng tư');
 lines.push('\nQUYỀN SQL (không phải quyền hiệu lực qua RLS)');for(const t of r.tables)lines.push(t.name+' | anon S/I/U/D '+['select','insert','update','delete'].map(k=>t['anon_'+k]?'1':'0').join('/')+' | authenticated '+['select','insert','update','delete'].map(k=>t['auth_'+k]?'1':'0').join('/'));
 lines.push('\nRPC:');for(const f of r.rpc)lines.push(f.name+'('+f.signature+') | anon '+f.anon+' | authenticated '+f.authenticated+' | definer '+f.definer);
 lines.push('\nChính sách RLS: '+r.policies.length+' (chi tiết trong báo cáo JSON).','Chưa xác minh: quyền hiệu lực của tài khoản không phải Admin, URL ký, phục hồi thực tế.');return lines.join('\n');
}
function assess254(r){
 const out=[];const add=(ok,label,detail)=>out.push({status:ok===null?'pending':ok?'pass':'review',label,detail});
 const tables=r.tables, rpc=r.rpc; const one=(n)=>rpc.filter(f=>f.name===n); const exact=(n,fn)=>one(n).length===1&&one(n).every(fn);
 const noWrite=(t,p)=>['insert','update','delete','truncate','column_insert','column_update'].every(k=>t[p+'_'+k]===false);
 add(tables.length>0&&tables.every(t=>t.rls===true),'RLS',tables.filter(t=>t.rls).length+'/'+tables.length+' bảng bật RLS');
 add(tables.length>0&&tables.every(t=>noWrite(t,'anon')),'Quyền ghi của khách','Kiểm tra GRANT bảng và cột; rà soát nếu có quyền ghi.');
 const privateNames=['admin_usernames125','login_attempts1251','login_limits125'];
 add(privateNames.every(n=>tables.some(t=>t.name===n&&t.anon_select===false&&t.auth_column_select===false&&noWrite(t,'anon')&&noWrite(t,'auth'))),'Bảng tài khoản nội bộ','Không cấp quyền đọc/ghi trực tiếp cho client.');
 add(['class_private','weekly_scores','audit_logs'].every(n=>tables.some(t=>t.name===n&&t.anon_select===false)),'Dữ liệu riêng tư','Kiểm tra SELECT của anon; quyền hiệu lực của authenticated cần thử thực tế.');
 add(exact('restore_year25111',f=>!f.anon&&!f.authenticated&&!f.service_role)&&r.gate_enabled===false,'Khóa phục hồi','Kiểm tra cổng và quyền EXECUTE.');
 add(['username_email125','reserve_login1251','finish_login1251'].every(n=>exact(n,f=>!f.anon&&!f.authenticated&&f.service_role===true)),'RPC đăng nhập nội bộ','Chỉ service_role trong các role kiểm tra.');
 add(exact('rls_auto_enable',f=>!f.anon&&!f.authenticated)&&r.events.some(e=>e.name==='ensure_rls'&&e.enabled==='O'),'Event Trigger RLS','Kiểm tra trạng thái và quyền; chưa thử tạo bảng.');
 add(r.buckets.some(b=>b.id==='school-content25101'&&b.public===false)&&r.buckets.some(b=>b.id==='school-branding'&&b.public===true),'Storage Bucket','Kiểm tra chế độ public/private.');
 add(exact('media_unused25101',f=>!f.anon&&f.authenticated)&&exact('media_visible25101',f=>f.anon&&f.authenticated),'RPC Storage','Kiểm tra GRANT; cần thử quyền Admin bên trong hàm.');
 add(null,'RLS / API thực tế','Thử tài khoản thường, phiếu nháp, điểm khóa và URL ký trong môi trường thử nghiệm.');
 add(null,'Phiên đăng nhập và phục hồi','Kiểm thử hết phiên 30 phút, thu hồi phiên và phục hồi cô lập.');
 return out;
}
function render254(r){const root=el('securitySummary');root.replaceChildren();const heading=document.createElement('p');heading.textContent=`Kiểm tra lúc ${new Date(r.checked_at).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'})} | ${r.tables.length} bảng · ${r.policies.length} chính sách · ${r.rpc.length} hàm/RPC. Chỉ kiểm tra cấu hình.`;root.append(heading);for(const x of assess254(r)){const a=document.createElement('article');const h=document.createElement('strong');h.className=x.status;h.textContent=({pass:'ĐẠT CẤU HÌNH',review:'CẦN RÀ SOÁT',pending:'CHƯA KIỂM THỬ'})[x.status]+' — '+x.label;const p=document.createElement('p');p.textContent=x.detail;a.append(h,p);root.append(a);}}
async function securityCheck25112(){securityReport25112=null;el('securityDownload').disabled=el('securityPrint').disabled=true;el('dry').disabled=el('restore').disabled=true;el('securitySummary').replaceChildren();el('restoreStatus').textContent='Phục hồi bị khóa. Đang kiểm tra SQL...';try{const r=await query(db.rpc('security_report251254'));if(r.version!=='V25-38')throw Error('Báo cáo không đúng phiên bản');render254(r);const locked=assess254(r).find(x=>x.label==='Khóa phục hồi').status==='pass';el('restoreStatus').textContent=locked?'Đã xác minh: quyền phục hồi bị khóa tại SQL và giao diện.':'CẢNH BÁO: chưa xác minh khóa SQL. Không phục hồi.';el('securityResult').textContent=summarize25112(r)+'\n\nEvent Trigger: '+JSON.stringify(r.events)+'\n\nSECURITY DEFINER / search_path:\n'+r.rpc.filter(f=>f.definer).map(f=>f.name+'('+f.signature+') '+JSON.stringify(f.config)).join('\n');securityReport25112={...r,assessment:assess254(r)};el('securityDownload').disabled=el('securityPrint').disabled=false;return r;}catch(e){el('restoreStatus').textContent='Không xác minh được SQL; giao diện vẫn khóa phục hồi.';el('securityResult').textContent='Chưa có báo cáo V25-38: '+e.message;throw e;}}
if(typeof window!=='undefined')window.addEventListener('DOMContentLoaded',()=>{el('securityCheck').onclick=()=>refreshSecurity255(false);el('securityDownload').onclick=()=>run2511(async()=>{if(securityReport25112)download2511(jsonBlob25111(securityReport25112),'SECURITY-'+Date.now()+'.json');});el('securityPrint').onclick=()=>run2511(async()=>{if(!securityReport25112)return;document.body.classList.add('security-print');try{window.print();}finally{document.body.classList.remove('security-print');}});});
if(typeof module!=='undefined')module.exports={summarize25112,assess254,refreshSecurity255};

let securityBusy255=false;
async function refreshSecurity255(includeHealth=false){
 if(securityBusy255)return;
 securityBusy255=true;
 const buttons=[el('refresh'),el('securityCheck')], status=el('securityFeedback'), healthStatus=el('healthFeedback');
 const labels=buttons.map(b=>b.textContent);
 buttons.forEach(b=>{b.disabled=true;b.textContent='Đang kiểm tra...';});
 for(const node of [status,healthStatus]){node.textContent='Đang lấy báo cáo mới từ Supabase...';node.style.color='';}
 try{
  if(!await isAdmin())throw Error('Không có quyền quản trị.');
  const r=await securityCheck25112();
  if(includeHealth)await health2511();
  const stamp=new Date(r.checked_at).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'});
  for(const node of [status,healthStatus]){node.textContent='Kiểm tra bảo mật thành công! Báo cáo lúc '+stamp+(includeHealth?' · Đã cập nhật dung lượng.':'');node.style.color='#15803d';}
 }catch(e){for(const node of [status,healthStatus]){node.textContent='Kiểm tra chưa hoàn tất: '+(e.message||String(e));node.style.color='#b91c1c';}}
 finally{buttons.forEach((b,i)=>{b.disabled=false;b.textContent=labels[i];});securityBusy255=false;}
}
