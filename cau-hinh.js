// Chỉ dùng Project URL và Publishable key. Mọi quyền xem do máy chủ kiểm tra.
window.LH6 = {
  url: "https://fiurbtdjtmpkdpngewxo.supabase.co",
  key: "sb_publishable_CTsjBRJTt9aOWuvIHx4foQ_SBlxpxJ2"
};

// Lighthouse • Cập nhật trực tiếp cho part1.html. Giữ nguyên tài liệu, mật khẩu Unit và lịch sử cũ.
(() => {
 'use strict';
 // Link giáo viên trên máy mới chỉ có hiệu lực trong tab đang mở. Hai máy cũ vẫn dùng quyền đã cấp.
 let viewer='';
 function acceptLink(){
  const f=/^#gv=([0-9a-f]{64})$/i.exec(location.hash);
  if(!f)return;
  viewer=f[1];
  try{history.replaceState(null,'',location.pathname+location.search)}catch{}
 }
 acceptLink();
 window.addEventListener('hashchange',acceptLink);
 window.addEventListener('pagehide',()=>{viewer=''});

 // Áp dụng ngay cả với những bài chờ gửi lại trước khi trang tải xong.
 // Chỉ chuyển lượt học không có mã gửi đến đúng hàm của ứng dụng này.
 const originalFetch=window.fetch.bind(window);
 const route=window.LH6.url+'/rest/v1/rpc/';

 window.fetch=function(resource,options){
  if(resource===route+'lh6_rpc'&&options?.method==='POST'&&typeof options.body==='string'){
   try{
    const job=JSON.parse(options.body).payload;
    if(job?.action==='save'&&job.code==='')return originalFetch(route+'lh6_auto_save',options)
   }catch{}
  }
  return originalFetch(resource,options)
 };

 const codeBox=document.getElementById('inputStudentId');

 if(codeBox){
  codeBox.required=false;
  codeBox.disabled=true;
  codeBox.value='';
  codeBox.parentElement.style.display='none';
  codeBox.parentElement.parentElement.style.gridTemplateColumns='1fr';
  document.querySelector('#studentModal p').textContent='Con nhập họ tên và lớp giống nhau mỗi lần học nhé. App sẽ tự lưu bài cho con.';
 }

 document.addEventListener('DOMContentLoaded',function(){
  if(!codeBox||typeof api6!=='function'||typeof home!=='function')return;

  const originalAPI=api6,originalHome=home,remembered=token6,oldSet=set;

  home=function(){
   originalHome();
   if(!student)oldSet('welcome','Chọn Unit, nhập họ tên và lớp rồi dùng mật khẩu Unit cô gửi nhé.');
  };

  const hp=$('profileForm');

  hp.onsubmit=event=>{
   event.preventDefault();

   const name=norm($('inputStudentName').value),
   className=norm($('inputStudentClass').value);

   if(!name||!className){
    oldSet('profileError','Con nhớ nhập đủ họ tên và lớp nhé.');
    return
   }

   const before=student&&person();
   student={name,className,id:''};
   const changed=person()!==before;

   closeStudentModal();

   if(changed){
    session++;
    cache.clear();
    clearLesson();
    home()
   }else showProfile();

   if(requested)chooseUnit(requested,pendingDay)
  };

  // Hồ sơ cũ của giáo viên đã xác nhận vẫn dùng như trước.
  token6=function(){
   return remembered()||viewer||null
  };

  readTeacher6=async function(payload){
   const tokens=[...new Set([remembered(),viewer].filter(Boolean))];

   for(const token of tokens){
    const response=await originalAPI({...payload,token});

    if(response.ok)return response.rows;

    if(token===viewer)viewer='';

    try{
     if(remembered()===token)localStorage.removeItem(auth6)
    }catch{}
   }

   throw new Error('denied')
  };

  forget6=function(){
   if(!confirm('Đóng quyền xem trên trình duyệt này? Khi cần, cô mở lại link giáo viên.'))return;
   viewer='';

   try{
    localStorage.removeItem(auth6)
   }catch{}

   closeReportModal()
  };

  const normalRender=render6, normalRoster=renderRoster6;

  render6=function(html){
   normalRender(html);

   const search=$('query6');

   if(search){
    search.placeholder='Tên học sinh';

    const btn=$('desk6').querySelector('[onclick="forget6()"]');

    if(btn)btn.textContent='Thoát quyền xem'
   }

   const sub=$('desk6').querySelector('h2 + p.no6');

   if(sub&&sub.textContent.startsWith('Mã học sinh ·'))
    sub.textContent=person6?.active?'Đang học':'Đã khóa';
  };

  renderRoster6=function(){
   normalRoster();

   document.querySelectorAll('#list6 .learner6 span:first-child small')
   .forEach(node=>node.remove())
  };

  const status=$('syncStatusLabel'),msg=$('notice');

  new MutationObserver(()=>{
   if(status.textContent==='Kiểm tra mã')
    status.textContent='Kiểm tra tên, lớp'
  }).observe(status,{childList:true});

  new MutationObserver(()=>{
   if(msg.textContent.includes('kiểm tra mã và lớp'))
    msg.textContent='Có lượt chưa gửi được. Con báo cô kiểm tra tên và lớp nhé.'
  }).observe(msg,{childList:true});

  if(!$('map').hidden&&!student)
   oldSet('welcome','Chọn Unit, nhập họ tên và lớp rồi dùng mật khẩu Unit cô gửi nhé.');

  if(jobs6().length)drain6();

 },{once:true})
})();
