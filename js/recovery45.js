// Local-only verification of the existing ZIP reader; never grants execution.
function recoverySummary45(x, archive){
  if(!archive || x.year!=null) throw Error('Cần bản ZIP toàn bộ hệ thống đã kiểm tra SHA-256.');
  relations25111(x);
  const t=x.tables, years=t.school_years, key=(...a)=>JSON.stringify(a);
  const rules=new Set(t.scoring_settings.map(r=>key(r.school_year,r.rule_version)));
  const groups=new Set(t.class_groups.map(r=>key(r.school_year,r.group_name)));
  for(const r of t.classification_thresholds) if(!rules.has(key(r.school_year,r.rule_version))||!groups.has(key(r.school_year,r.group_name))) throw Error('Ngưỡng xếp loại thiếu quy chế hoặc nhóm.');
  for(const r of t.rule_revision_meta) if(!rules.has(key(r.school_year,r.rule_version))) throw Error('Lịch sử quy chế thiếu phiên bản.');
  const active=t.school_settings.find(s=>s.id===1)?.active_school_year;
  if(!years.some(y=>y.school_year===active && y.is_test===false)) throw Error('Năm hiện hành không hợp lệ.');
  const summary=years.map(y=>{
    const w=t.weeks.filter(r=>r.school_year===y.school_year);
    if(!Number.isInteger(y.week_count)||y.week_count<1||y.week_count>53||w.length!==y.week_count||Array.from({length:y.week_count},(_,i)=>i+1).some(n=>!w.some(r=>r.week===n))) throw Error('Lịch tuần không đồng bộ: '+y.school_year);
    return {year:y.school_year,weeks:w.length,classes:t.classes.filter(r=>r.school_year===y.school_year).length,scores:t.weekly_scores.filter(r=>r.school_year===y.school_year).length};
  });
  return {checked_at:new Date().toISOString(),backup_created_at:x.created_at,local_zip_verified:true,years:summary,table_counts:Object.fromEntries(Object.entries(t).map(([k,v])=>[k,v.length])),storage_entries:archive.m.entries.filter(e=>e.path.startsWith('storage/')).length,recovery_verified:false,execution_enabled:false};
}
window.addEventListener('DOMContentLoaded',()=>{
 const b=el('recovery45Check'),d=el('recovery45Download'),r=el('recovery45Result');let report=null;
 el('inspect').addEventListener('change',()=>{report=null;d.disabled=true;r.textContent='Chọn ZIP và đợi kiểm tra SHA-256 hoàn tất.';});
 b.onclick=()=>{report=null;d.disabled=true;try{report=recoverySummary45(candidate25111,archive25111);r.textContent='ĐẠT kiểm tra ZIP cục bộ (không phải phục hồi thực tế)\n'+report.years.map(y=>`${y.year}: ${y.classes} lớp · ${y.weeks} tuần · ${y.scores} phiếu`).join('\n')+'\nTệp Storage: '+report.storage_entries+'\nCổng thực thi vẫn khóa.';d.disabled=false;}catch(e){r.textContent='Chưa đạt: '+e.message;}};
 d.onclick=()=>{if(report)download2511(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}),'SMART-SCHOOL-recovery-local-report.json');};
});
