// Chỉ dùng Project URL và Publishable key. Mọi quyền xem do máy chủ kiểm tra.
window.LH6 = {
  url: "https://fiurbtdjtmpkdpngewxo.supabase.co",
  key: "sb_publishable_CTsjBRJTt9aOWuvIHx4foQ_SBlxpxJ2"
};

// Lighthouse • Cập nhật trực tiếp cho part1.html. Giữ nguyên tài liệu, mật khẩu Unit và lịch sử cũ.
(() => {
 'use strict';
 // Một đường dẫn cho cả lớp. Bỏ phần kích hoạt cũ nếu cô mở nhầm dấu trang trước đây.
 if(/^#(gv=|cap-may)/i.test(location.hash)){
  try{history.replaceState(null,'',location.pathname+location.search)}catch{}
 }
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
  codeBox.required=false;codeBox.disabled=true;codeBox.value='';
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
   const name=norm($('inputStudentName').value),className=norm($('inputStudentClass').value);
   if(!name||!className){oldSet('profileError','Con nhớ nhập đủ họ tên và lớp nhé.');return}
   const before=student&&person();
   student={name,className,id:''};
   const changed=person()!==before;
   closeStudentModal();
   if(changed){session++;cache.clear();clearLesson();home()}else showProfile();
   if(requested)chooseUnit(requested,pendingDay)
  };
  // Cửa sổ báo cáo duy nhất. Khóa của máy cũ còn hiệu lực vẫn được ưu tiên.
  let guestKey='',rememberNext=false;
  const closeOld=closeReportModal, errorOld=reportError6;
  closeReportModal=function(){guestKey='';rememberNext=false;closeOld()};
  token6=function(){return guestKey||remembered()||null};
  function askTeacher(message=''){
   if(!panel6.open)return;
   guestKey='';rememberNext=false;
   render6('<div class="lhgate"><small>LIGHTHOUSE ENGLISH</small><h2>Góc của cô</h2><p>Nhập mật khẩu giáo viên để xem hành trình của các con.</p>'+
    '<form id="unlockTeacher" autocomplete="off"><label for="teacherPw"><b>Mật khẩu giáo viên</b></label><input id="teacherPw" type="password" autocomplete="off" maxlength="64" required spellcheck="false" autocapitalize="off">'+
    '<label class="lhchoice"><input type="checkbox" id="trustedBrowser"> Ghi nhớ trên máy riêng của cô</label>'+
    '<button type="submit" class="primary6">Xem báo cáo</button><p role="alert" id="gateMessage"></p></form></div>');
   set('gateMessage',message);$('teacherPw').focus();
   $('unlockTeacher').onsubmit=e=>{
    e.preventDefault();
    const password=$('teacherPw').value.trim().toUpperCase().replace(/[\s-]/g,'');
    if(!password)return;
    guestKey='GV1-'+password;
    rememberNext=$('trustedBrowser').checked;
    $('teacherPw').value='';
    showRoster6()
   }
  }
  openReportModal=function(){
   if(panel6.open)return;
   panelOpen6();
   if(!cfg.cloud)return render6('<p>Chưa kết nối được lớp học. Cô kiểm tra tệp cau-hinh.js nhé.</p>');
   if(token6())showRoster6();else askTeacher()
  };
  logo6.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();openReportModal()}};
  readTeacher6=async function(payload){
   const token=token6(),ticket=request6;
   if(!token)throw Error('denied');
   const response=await originalAPI({...payload,token});
   if(ticket!==request6||!panel6.open)throw Error('closed');
   if(!response.ok){
    try{if(remembered()===token)localStorage.removeItem(auth6)}catch{}
    throw Error('denied')
   }
   if(rememberNext&&token===guestKey){
    try{localStorage.setItem(auth6,token)}catch{}
    rememberNext=false
   }
   return response.rows
  };
  reportError6=function(e){
   if(e.message==='closed')return;
   if(e.message==='denied'){
    history6=[];shown6=[];roster6=[];person6=null;focus6=0;
    return askTeacher('Mật khẩu chưa đúng hoặc quyền cũ đã hết. Cô nhập lại nhé.');
   }
   errorOld(e)
  };
  forget6=function(){
   if(!confirm('Gỡ quyền đã nhớ ở trình duyệt này? Lần tới cô có thể dùng mật khẩu chung.'))return;
   try{localStorage.removeItem(auth6)}catch{}
   closeReportModal()
  };
  const normalRender=render6, normalRoster=renderRoster6;
  render6=function(html){
   normalRender(html);
   const search=$('query6');
   if(search){
    search.placeholder='Tìm tên học sinh';
    const btn=$('desk6').querySelector('[onclick="forget6()"]');
    if(btn){btn.textContent='Quên máy này';if(!remembered())btn.remove()}
   }
   const sub=$('desk6').querySelector('h2 + p.no6');
   if(sub&&sub.textContent.startsWith('Mã học sinh ·'))sub.textContent=person6?.active?'Hồ sơ học tập':'Đã tạm dừng';
  };
  renderRoster6=function(){
   normalRoster();
   document.querySelectorAll('#list6 .learner6 span:first-child small').forEach(node=>node.remove());
   if(!shown6.length){
    const empty=$('list6').lastElementChild;
    if(empty?.tagName==='P')empty.textContent=roster6.length?'Cô thử đổi lớp hoặc tìm bằng tên ngắn hơn nhé.':'Khi con mở bài và gửi lượt học đầu tiên, tên con sẽ tự xuất hiện ở đây.';
   }
  };
  // Lưu gợi ý thật từ từng câu hỏi. Giữ nguyên cách chấm của ứng dụng.
  const packOld=package6;
  package6=function(){
   const job=packOld(),x=job.data;
   const index={'Practice':D.quiz,'Warm-up':D.warm,'Quick Check':D.quick,'Review':[...(D.project.items||[]),...(D.project.extension?[D.project.extension]:[])]};
   for(const row of x.questions){
    const item=index[row.group]?.[row.n-1];
    if(item&&!row.first)row.tip=String(item.why||item.hint||'').slice(0,160);
   }
   if(new Blob([JSON.stringify(job)]).size>44000)x.questions.forEach(row=>delete row.tip);
   return job
  };

  const ideas=[
   '',
   'Con nhìn quanh lớp, tìm một người, một nơi và một đồ vật. Con có thể gọi tên cả ba bằng tiếng Anh không?',
   'Mình mở cặp và đọc “a book, an eraser” nhé. Bây giờ con thử thêm màu vào “an apple” để nói “a red apple”.',
   'Con vẽ một chiếc hộp rồi thêm một chiếc nữa. Con nói “one box, two boxes” và khoanh tròn đuôi vừa thêm nhé.',
   'Con thử so sánh “one baby, two babies” với “one toy, two toys”. Chữ nào đứng trước y nhỉ?',
   'Mình vẽ hai chú chuột nhỏ và nói “one mouse, two mice”. Con thử đổi “one child” sang số nhiều nhé.',
   'Mình chuẩn bị đi dã ngoại nhé. Con đếm những quả táo rồi nói về nước trong chai bằng “two apples” và “some water”.',
   'Con rót nước vào hai cốc và nói “two glasses of water”. Mình đếm cốc hay đếm nước nhỉ?',
   'Con chọn ba món cho giỏ đi chơi, rồi kể bằng “I have got…” nhé. Con thử dùng cả “a” và “some”.',
   'Con chỉ vào mình và một người thân rồi nói “We are a team.” Bây giờ con chỉ hai bạn khác và thử dùng “they” nhé.',
   'Con làm một tấm thẻ tên, rồi tự giới thiệu bằng “I am…” và giới thiệu một bạn bằng “He is…” hoặc “She is…”.',
   'Bố mẹ đoán “Are you a teacher?” Con đáp “Yes, I am.” hoặc “No, I’m not.” rồi đổi vai nhé.',
   'Con đặt một chiếc bút gần và một chiếc ở xa. Mình chỉ từng chiếc và dùng “this” hoặc “that” nhé.',
   'Con xếp hai món đồ chơi trước mặt và hỏi “What are these?” Đưa chúng ra xa rồi thử hỏi lại với “those”.',
   'Mình tìm một chiếc bàn và hai đồ vật giống nhau trong phòng. Con tả bằng “There is…” rồi “There are…” nhé.',
   'Con làm thám tử, hỏi “Is there a lamp?” rồi hỏi về nhiều quyển sách với “Are there any books?” nhé.',
   'Con tả phòng bằng hai câu để bố mẹ vẽ lại. Con nhớ nói rõ có mấy đồ vật và chúng ở đâu nhé.',
   'Con chọn một con vật và kể hai đặc điểm bằng “It has got…”. Con thử tả thêm hai con bằng “They have got…”.',
   'Mình thử nói về mèo nhé. “A cat has got paws. It hasn’t got wings.” Con chọn một con vật khác và nói theo cách của con.',
   'Con giấu tranh một con vật, mời bố mẹ hỏi “Has it got a tail?” rồi trả lời “Yes, it has.” hoặc “No, it hasn’t.”',
   'Con hỏi “Have we got any milk?” rồi thử mời “Would you like some milk?” Con có nghe thấy hai từ khác nhau không?',
   'Mình đi chợ nhé. Con hỏi số lượng táo với “How many apples…?” rồi hỏi lượng sữa với “How much milk…?”',
   'Con làm người bán hàng, bố mẹ hỏi “How much is this pen?” Đổi thành hai chiếc bút rồi con hỏi lại với “are” nhé.',
   'Con cầm sách của mình và nói “This is my book.” Bây giờ con chỉ vào sách của bố hoặc mẹ và dùng “your”.',
   'Mình mở cửa hàng tí hon. Con hỏi giá một đồ vật, sau đó hỏi giá của hai đồ vật cùng loại nhé.',
   'Con đặt một chiếc bút cạnh tên một bạn rồi hỏi “Whose pen is this?” Con có thể trả lời “It’s Lan’s pen.”',
   'Con giấu một món đồ dưới ghế. Khi bố mẹ hỏi “Where is it?”, con trả lời bằng một câu có “under” nhé.',
   'Con vẽ ba cửa hàng cạnh nhau. Hãy tả vị trí cửa hàng ở giữa bằng “between … and …”.',
   'Con kể lịch một ngày bằng “at seven”, “in the morning” và “on Monday”. Thử thay bằng giờ và ngày của con nhé.',
   'Con chọn hai việc mình thích làm. Bắt đầu bằng “I enjoy…” và thêm đuôi -ing vào từ chỉ hoạt động nhé.',
   'Mình hỏi nhau “Do you like reading?” Sau đó con kể về một bạn bằng “My friend likes…” nhé.',
   'Con thử mời bố mẹ “Would you like to play a game?” rồi đổi sang một hoạt động con thích nhé.',
   'Con kể một việc mình thích bằng “I enjoy…”, rồi rủ cả nhà cùng làm bằng “Would you like to…?”'
  ];
  const groupNames=['Warm-up','Quick Check','Practice','Review'];
  const titles=['Khởi động','Kiểm tra ngữ pháp','Luyện tập','Vận dụng'];
  const rowsFor=(x,k)=>arr6(x.questions).filter(a=>a&&a.group===k);
  const figures=qs=>({did:qs.length,first:qs.filter(q=>q.first).length,fixed:qs.filter(q=>q.correct&&!q.first).length,missing:qs.filter(q=>!q.correct).length});
  function reflection(x){
   const p=x.p, a=num6(p.attempted), f=num6(p.first), ok=num6(p.right), corrected=Math.max(0,ok-f);
   const qs=arr6(x.questions).filter(Boolean);
   const pending=qs.find(q=>!q.correct&&q.group==='Practice')||qs.find(q=>!q.correct);
   const repaired=qs.find(q=>q.correct&&!q.first&&q.group==='Practice')||qs.find(q=>q.correct&&!q.first);
   const voice=num6(p.spoken)+num6(p.self);
   const say=q=>String(q.group)+' số '+num6(q.n);
   let celebrate=f===20?'Con làm đúng cả 20 câu ngay lần đầu! Con thử giải thích một câu theo cách của mình nhé.':
    corrected?'Con đã kiên trì sửa đúng '+corrected+' câu Practice. '+(repaired?'Cô rất vui khi thấy con thử lại ở câu '+say(repaired)+'!':'Cô rất vui vì con đã thử lại!'):
    f?'Con tự làm đúng '+f+'/'+a+' câu Practice ngay lần đầu. Cô ghi nhận từng câu con tự làm được!':
    num6(p.quick)?'Con đã làm đúng ngay '+num6(p.quick)+' câu kiểm tra ngữ pháp. Mình mang điều vừa học vào một câu chuyện nhỏ nhé!':
    num6(p.matched)?'Con đã ghép đúng nghĩa của '+num6(p.matched)+' từ. Con chọn một từ yêu thích để dạy lại cho bố mẹ nhé!':
    voice?'Con đã luyện nói '+voice+' câu. Lần sau con chọn một câu để nói cho cô nghe nhé!':
    qs.length?'Con đã bắt tay vào làm bài rồi. Mình đọc thật chậm từng câu và thử thêm một lần nhé!':
    'Cô chờ nghe con kể điều đầu tiên con khám phá được trong bài này nhé!';
   const step=pending?'Mình cùng xem lại câu '+say(pending)+' nhé. '+(pending.tip?String(pending.tip):'Con đọc lại đề, tìm một từ gợi ý rồi thử trả lời thêm lần nữa.'):
     a<20?'Lần tới con thử thêm '+Math.min(3,20-a)+' câu Practice nhé. Mỗi câu, con nói cho cô biết vì sao mình chọn đáp án đó.':
     voice<4?'Con chọn một câu Speaking chưa luyện, nghe mẫu rồi nói lại cho bố mẹ nhé.':
     'Con thử dùng mẫu vừa học để kể một điều có thật về mình nhé.';
   return {celebrate,step,task:ideas[num6(x.day)]||'Con hãy tự đặt một câu mới với mẫu câu vừa học nhé.'}
  }
  function childPanel(x){
   const p=x.p, r=reflection(x),a=num6(p.attempted),f=num6(p.first),ok=num6(p.right);
   const old=x.before;
   const counts=metrics6([['Đúng ngay lần đầu',f],['Đã sửa đúng',Math.max(0,ok-f)],['Cùng xem lại',Math.max(0,a-ok)],['Chưa làm',Math.max(0,20-a)]]);
   const previous=history6.slice(focus6+1).find(h=>h.day===x.day&&+h.p.attempted===20&&h.round!==x.round);
   let compare='';
   if(previous&&a===20){
    const gain=f-num6(previous.p.first);
    compare='<p>Hai lần làm đủ bài gần đây · '+num6(previous.p.first)+'/20 → '+f+'/20 câu đúng ngay.'+(gain>0?' Con đã tự làm đúng thêm '+gain+' câu rồi!':'')+'</p>';
   }
   return '<section class="lhcard"><span class="lhlabel">LỜI NHẮN TỪ MS LINDA</span><h3>Điều cô muốn khen con</h3><p>'+esc(r.celebrate)+'</p><h3>Mình thử thêm một chút nhé</h3><p>'+esc(r.step)+'</p><h3>Hai phút cùng gia đình</h3><p>'+esc(r.task)+'</p></section>'+
    '<h3>Practice · Đã thử '+a+'/20 câu</h3>'+counts+compare+(old?'<p>Tiến độ các hoạt động trong bài · '+num6(old.percent)+'% → '+num6(p.percent)+'%.</p>':'');
  }
  function detailQuestions(x){
   const bits=groupNames.map((group,j)=>{
    const qs=rowsFor(x,group),s=figures(qs),n=[4,6,20,num6(x.extra)][j];
    if(!n&&!s.did)return "";
    const qsHTML=qs.slice().sort((a,b)=>num6(a.n)-num6(b.n)).map(q=>
     '<div class="reply6"><b>'+esc(q.group)+' '+num6(q.n)+' · '+(q.first?'Đúng ngay':q.correct?'Đã sửa đúng':'Mình thử lại nhé')+' · '+num6(q.count)+' lần thử</b><p>'+esc(q.q)+'</p><p>Lần đầu · '+esc(q.initial)+(q.count>1?'<br>Gần nhất · '+esc(q.value):'')+'<br>Đáp án mẫu · '+esc(q.ans)+'</p>'+(q.tip?'<small>Gợi ý cho con · '+esc(q.tip)+'</small>':'')+(q.read?'<small>Con xem chữ thay cho nghe.</small>':'')+'</div>').join('');
    const summary='<strong>'+titles[j]+'</strong> · Đã thử '+s.did+'/'+n+'<small>Đúng ngay '+s.first+' · Sửa đúng '+s.fixed+' · Cần ôn '+s.missing+' · Chưa làm '+Math.max(0,n-s.did)+'</small>';
    return qs.length?'<details class="lhgroup"><summary>'+summary+'</summary>'+qsHTML+'</details>':'<div class="reply6">'+summary+'</div>'
   }).join('');
   return '<h3>Đáp án và gợi ý từng câu</h3><p class="no6">Chọn một phần để xem con đã trả lời thế nào.</p>'+bits
  }
  const oldView=sessionView6;
  sessionView6=function(x){
   const fragment=document.createElement('div');fragment.innerHTML=oldView(x);
   const top=fragment.querySelector('.hint6');
   if(top){
    const line=top.querySelector('p');
    if(line)line.textContent='Lần luyện '+num6(x.round)+' · '+(x.best==null?'Con chưa làm đủ 20 câu trong một lượt.':'Điểm tốt nhất trên máy này khi làm đủ bài là '+num6(x.best)+'/20.');
    top.insertAdjacentHTML('afterend',childPanel(x))
   }
   if(!num6(x.extra))fragment.querySelectorAll('p').forEach(node=>{
    if(node.textContent.startsWith('Review · Đúng 0/0'))node.textContent='Review · Phần đọc và tự viết được ghi nhận riêng.'
   });
   const details=fragment.querySelector('#feedback6');
   if(details)details.outerHTML=detailQuestions(x);
   fragment.querySelectorAll('h3').forEach(h=>{
    if(h.textContent==='Gợi ý cho buổi sau')h.textContent='Ghi chú giúp cô soạn buổi sau';
   });
   return fragment.innerHTML
  };
  performance6=p=>num6(p.attempted)<20?'Con đang khám phá':num6(p.first)>=18?'Con nắm bài rất tốt':num6(p.first)>=14?'Con đã hiểu phần chính':'Cô trò mình cùng luyện thêm nhé';
  note6=function(x){
   const r=reflection(x),p=x.p;
   return ['LIGHTHOUSE ENGLISH  •  Ms Linda','Cô chào bố mẹ của '+person6.name+' ạ!',
    'Cô gửi bố mẹ kết quả của con ở '+title6(x.day)+' ('+new Date(x.end).toLocaleDateString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'})+').',
    'Trong lượt này, thời gian con hoạt động ước tính là '+dur6(x.secs)+'. Kết quả bài đến lúc này như sau.',
    recap6(x),'Con đã luyện '+num6(p.shadow)+'/5 câu nghe và nhắc lại, '+(num6(p.spoken)+num6(p.self))+'/4 câu nói.',
    '',r.celebrate,r.step,'','🌱 Hai phút cùng con',''+r.task,'Cảm ơn bố mẹ đã đồng hành cùng con! ❤️'].join('\n')
  };
  const css=document.createElement('style');
  css.textContent='.sheet6 .lhcard{background:#ecf9f6;border-radius:14px;border:1px solid #aedfd4;margin-top:18px;padding:18px;break-inside:avoid}.lhlabel{font-size:.79em;color:#087268;font-weight:850;letter-spacing:.07em}.lhcard h3{font-size:1.06em;color:#075e58;margin:10px 0 3px}.lhcard p{margin:0 0 12px}.lhgate{max-width:450px;margin:5vh auto;background:white;border:1px solid #cfe0eb;border-radius:17px;padding:22px}.lhgate label{display:block;margin:15px 0 6px}.lhgate input[type=password]{font-size:16px;width:100%;letter-spacing:.07em}.lhchoice input{width:18px;height:18px;vertical-align:middle}.lhgate button{width:100%;margin:14px 0 2px}.lhgate [role=alert]{color:#a53532}.sheet6 .lhgroup{margin:8px 0}.lhgroup summary small{font-weight:500}.lhgroup .reply6{margin:6px 0}@media print{#print6 .lhcard{padding:9px;border:1px solid #aac8d3}#print6 .lhgroup{break-inside:auto}}';
  document.head.appendChild(css);

  const status=$('syncStatusLabel'),msg=$('notice');
  new MutationObserver(()=>{if(status.textContent==='Kiểm tra mã')status.textContent='Kiểm tra tên, lớp'}).observe(status,{childList:true});
  new MutationObserver(()=>{if(msg.textContent.includes('kiểm tra mã và lớp'))msg.textContent='Có lượt chưa gửi được. Con báo cô kiểm tra tên và lớp nhé.'}).observe(msg,{childList:true});
  if(!$('map').hidden&&!student)oldSet('welcome','Chọn Unit, nhập họ tên và lớp rồi dùng mật khẩu Unit cô gửi nhé.');
  if(jobs6().length)drain6();
 },{once:true})
})();
