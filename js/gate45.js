window.addEventListener('DOMContentLoaded',()=>{
 const b=el('gate45Check'),r=el('gate45Result');
 b.onclick=async()=>{b.disabled=true;r.textContent='Đang kiểm tra...';try{
 if(!await isAdmin())throw Error('Chỉ Admin');
 const x=await query(db.rpc('reset_gate_status25126'));
 const ok=x.gate_closed===true&&x.execution_enabled===false&&x.client_gate_write===false&&x.restore_gate_closed===true;
 r.textContent=(ok?'ĐẠT kiểm tra cấu hình khóa':'CẦN RÀ SOÁT')+'\nCổng khởi tạo: '+(x.gate_closed?'ĐÓNG':'Chưa xác minh')+'\nQuyền ghi cổng của API: '+(x.client_gate_write?'Có':'Không')+'\nCổng phục hồi: '+(x.restore_gate_closed?'ĐÓNG':'Chưa xác minh')+'\nPhục hồi thực tế: Chưa xác minh\nXác thực lại và mã một lần: Chưa triển khai\nThực thi: KHÓA\n'+new Date(x.checked_at).toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'});
 }catch(e){r.textContent='Không thể kiểm tra: '+e.message+'\nThực thi: KHÓA';}finally{b.disabled=false;}};
});
