// Public navigation only. Admin pages still enforce their own authorization.
(()=>{
 const link=document.getElementById('publicAdmin1242');
 if(!link||!db)return;
 let generation=0;
 function display(admin){
   link.textContent=admin?'Vào quản trị':'Đăng nhập Admin';
   link.href=SchoolYear1241.url(admin?'admin/quan_ly.html':'dang_nhap.html');
   link.title=admin?'Đã đăng nhập Admin':'Đăng nhập khu vực quản trị';
 }
 async function refresh(){
   const id=++generation;
   try{
     const {session}=await query(db.auth.getSession());
     const admin=!!session&&!Session125.expired()&&(await query(db.rpc('is_admin')))===true;
     if(id===generation)display(admin);
   }catch{if(id===generation)display(false);}
 }
 db.auth.onAuthStateChange(event=>{
   if(event==='SIGNED_OUT'){++generation;display(false);}
   else setTimeout(refresh,0);
 });
 window.addEventListener('pageshow',refresh);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
 refresh();
})();
