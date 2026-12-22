const el=id=>document.getElementById(id);
function msg(s,ok=false){el('status').textContent=s;el('status').classList.toggle('ok',ok);}
function ready(){if(!db)throw Error('Không tải được thư viện Supabase. Kiểm tra Internet.');}
const Perf253=(()=>{
 const entries=new Map(),stats={requests:0,hits:0,shared:0,ms:0};let epoch=0;
 const allowed=new Set(['school_settings','school_years','class_groups','classes','weeks','scoring_settings','classification_thresholds']);
 function key(q){try{const u=new URL(q.url),table=u.pathname.split('/').pop(),fields=u.searchParams.get('select')||'';if(q.method!=='GET'||!allowed.has(table)||!fields||/[()*]/.test(fields)||/\b(locked|notes|details|class_private)\b/.test(fields))return null;return u.href+'|'+JSON.stringify(q.headers?.entries?Array.from(q.headers.entries()):q.headers||{});}catch{return null;}}
 function clear(){epoch++;entries.clear();}
 async function read(q){const k=key(q),mutation=q.method&&q.method!=='GET'&&q.method!=='HEAD';if(mutation)clear();const now=Date.now(),old=k&&entries.get(k);if(old&&(old.pending||old.until>now)){stats[old.pending?'shared':'hits']++;return structuredClone(await old.promise);}const version=epoch,start=performance.now();stats.requests++;const promise=(async()=>{const {data,error}=await q;if(error)throw error;return data;})();const entry={promise,pending:true,until:0};if(k){if(entries.size>=100)entries.delete(entries.keys().next().value);entries.set(k,entry);}try{const data=await promise;if(k&&version===epoch){entry.pending=false;entry.until=Date.now()+15000;}return k?structuredClone(data):data;}catch(e){if(k&&entries.get(k)===entry)entries.delete(k);throw e;}finally{stats.ms+=performance.now()-start;if(mutation)clear();}}
 return {read,clear,stats:()=>({...stats})};
})();
async function query(q){return Perf253.read(q);}
window.smartSchoolPerf=()=>Perf253.stats();
window.addEventListener('pageshow',e=>{if(e.persisted)Perf253.clear();});
window.addEventListener('focus',()=>Perf253.clear());
let excelPending253;
function loadExcel253(){if(window.XLSX)return Promise.resolve(window.XLSX);if(excelPending253)return excelPending253;excelPending253=new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js';s.onload=()=>window.XLSX?resolve(window.XLSX):reject(Error('Không tải được Excel'));s.onerror=()=>{s.remove();reject(Error('Không tải được Excel. Kiểm tra Internet và thử lại.'));};document.head.append(s);}).catch(e=>{excelPending253=null;throw e;});return excelPending253;}

let schoolPending125=null;
async function school(){if(schoolPending125)return schoolPending125;schoolPending125=query(db.from('school_settings').select('school_name,logo_url,banner_url,contact_info,active_school_year,login_image_url').eq('id',1).single());try{return await schoolPending125;}finally{schoolPending125=null;}}

function safeUrl(v){if(!v)return null;const u=new URL(v);if(u.protocol!=='https:'||u.username||u.password)throw Error('Đường dẫn ảnh phải là HTTPS hợp lệ');return u.href;}
function showImage(id,v){const e=el(id);e.hidden=true;try{const u=safeUrl(v);if(u){e.onerror=()=>{e.hidden=true;const w=el("imageWarning");if(w)w.textContent="Không tải được một ảnh. Kiểm tra đường dẫn hoặc tải ảnh mới.";};e.src=u;e.hidden=false;}else e.removeAttribute('src');}catch{e.removeAttribute('src');}}

function yearListQuery25126(){const q=db.from("school_years").select("school_year");return /\/admin\//.test(location.pathname)?q:q.eq("is_test",false);}
