// Dashboard: all seven counters use the same validated selected year.
let dashboardSeq=0;
async function dashboardClasses253(y){const rows=[];for(let offset=0;;offset+=500){const part=await query(db.from('classes').select('id,group_name').eq('school_year',y).order('id').range(offset,offset+499));rows.push(...part);if(part.length<500)return rows;}}
const dashboardIds=['classes','clc','normal','weeksCount','scoresCount','published','lockedCount'];
async function loadDashboardYear(){
 const token=++dashboardSeq,y=el('dashboardYear').value;
 el('year').textContent=y||'Chưa thiết lập';
 dashboardIds.forEach(id=>el(id).textContent=y?'…':'0');
 if(!y)return;
 msg('Đang tải thống kê…',true);
 try{
  const [classRows,weeks,scores,progress]=await Promise.all([
   dashboardClasses253(y),countRows('weeks',y),countRows('weekly_scores',y),
   query(db.from('v_admin_weekly_progress').select('total_classes,published_classes,locked').eq('school_year',y))]);
  if(token!==dashboardSeq)return;
  const values=[classRows.length,classRows.filter(r=>r.group_name==='CLC').length,classRows.filter(r=>r.group_name==='Thuong').length,weeks,scores,progress.filter(r=>r.total_classes>0&&r.total_classes===r.published_classes).length,progress.filter(r=>r.locked).length];
  dashboardIds.forEach((id,i)=>el(id).textContent=values[i]);msg('');
 }catch(e){if(token===dashboardSeq){dashboardIds.forEach(id=>el(id).textContent='—');msg(e.message);}}
}
(async()=>{try{
 if(!await requireAdmin())return;
 const s=await school();brand(s);el('school').textContent=s.school_name;el('activeYearRef').textContent=s.active_school_year||'Chưa thiết lập';
 el('account').textContent='Admin: '+(await query(db.auth.getUser())).user.email;
 const years=await query(yearListQuery25126().order('school_year',{ascending:false}));
 const select=el('dashboardYear');for(const r of years)select.add(new Option(r.school_year,r.school_year));
 adminYear124(select,s.active_school_year);select.onchange=loadDashboardYear;
 document.querySelector('main').hidden=false;
 await Promise.all([loadDashboardYear(),countRows('school_years').then(n=>el('years').textContent=n),countRows('classes').then(n=>el('allClasses').textContent=n)]);
}catch(e){msg(e.message);}})();
