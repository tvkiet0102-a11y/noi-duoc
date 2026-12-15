#!/usr/bin/env node
/* Kiểm tra nội dung bài học: cấu trúc, đáp án, regex "tự viết" phải khớp với câu mẫu, tham chiếu cụm từ.
   Chạy: node tools/lint_content.js [chương...]   (không có đối số = mọi chương)   Mã thoát 1 nếu có LỖI. */
const {CONTENT,LEVELS}=require('./load.js');
const want=process.argv.slice(2); let errs=0,warns=0;
const E=(c,m)=>{errs++;console.log('LỖI  ['+c+'] '+m)}, W=(c,m)=>{warns++;console.log('CHÚ Ý['+c+'] '+m)};
const RANGE={A0:[3,6],A1:[4,8],A2:[5,10],B1:[6,12],B2:[6,12],C1:[6,12]};
const lvOf={}; LEVELS.forEach(l=>l.chapters.forEach(c=>lvOf[c.id]=l.id));
const optText=o=>Array.isArray(o)?o[0]:o;
function checkChoose(c,l,s,o){
  const ws=(o.wrongs||[]).map(optText);
  if(!o.correct) E(c,l+' choose thiếu correct');
  if(ws.length<1) E(c,l+' choose cần ít nhất 1 đáp án sai: '+(o.q||''));
  if(ws.indexOf(o.correct)>=0) E(c,l+' đáp án đúng trùng đáp án sai: '+o.correct);
  if(new Set(ws).size!==ws.length) E(c,l+' đáp án sai bị trùng: '+(o.q||''));
  if(!o.why) W(c,l+' thiếu lời giải thích: '+(o.q||'').slice(0,40));
}
for(const cid in CONTENT){
  if(want.length&&want.indexOf(cid)<0) continue;
  const ch=CONTENT[cid], lv=lvOf[cid]; if(!lv){E(cid,'không có trong roadmap');continue}
  if(!ch.story) E(cid,'thiếu story');
  if(ch.lessons.length!==5) E(cid,'cần đúng 5 bài, có '+ch.lessons.length);
  const sigs=[];
  ch.lessons.forEach((L,li)=>{
    const lid=L.id; if(lid!==cid+'.'+(li+1)) E(cid,'id bài sai: '+lid);
    if(!L.title||!L.can||!L.ctx) E(cid,lid+' thiếu title/can/ctx');
    const ids=new Set(); L.items.forEach(i=>{ if(ids.has(i.id)) E(cid,lid+' trùng id cụm: '+i.id); ids.add(i.id); if(!i.en||!i.vi) E(cid,lid+' cụm thiếu en/vi: '+i.id); if(i.key&&i.en.toLowerCase().indexOf(String(i.key).toLowerCase())<0) W(cid,lid+' key "'+i.key+'" không nằm trong "'+i.en+'"'); });
    const r=RANGE[lv]; if(L.items.length<r[0]||L.items.length>r[1]) W(cid,lid+' có '+L.items.length+' cụm (tham khảo '+r.join('–')+')');
    const all=new Set(); CHAPTER_IDS(cid).forEach(x=>all.add(x)); Object.keys(CONTENT).forEach(k=>CHAPTER_IDS(k).forEach(x=>all.add(k+'.'+x)));
    let hasDialog=false,hasPH=false,hasProduce=false,sig=[];
    L.steps.forEach((s,si)=>{
      sig.push(s.t); const w=lid+' bước '+(si+1)+' ('+s.t+')';
      if(s.t==='dialog'){hasDialog=true; if(!s.lines||s.lines.length<3) E(cid,w+" hội thoại quá ngắn"); if(s.gist) checkChoose(cid,w,s,s.gist); else W(cid,w+' thiếu câu hỏi hiểu ý');
        s.lines.forEach(x=>{ if(x.length<3||!x[1]||!x[2]) E(cid,w+' dòng thoại thiếu en/vi'); }); }
      else if(s.t==='phrases'){hasPH=true; s.ids.forEach(id=>{ if(!all.has(id)) E(cid,w+' tham chiếu cụm không có: '+id); }); }
      else if(s.t==='choose') checkChoose(cid,w,s,s);
      else if(s.t==='fill'){ if((s.s.match(/___/g)||[]).length!==1) E(cid,w+' cần đúng một ___: '+s.s);
        const a=Array.isArray(s.ans)?s.ans:[s.ans]; if(!a.length||!a[0]) E(cid,w+' thiếu ans'); if((s.wrongs||[]).some(x=>a.indexOf(optText(x))>=0)) E(cid,w+' đáp án sai trùng đáp án đúng'); if(!s.why) W(cid,w+' thiếu why'); }
      else if(s.t==='order'){ if(!s.en&&!s.lines) E(cid,w+' thiếu en/lines'); if(s.en&&s.en.split(/\s+/).length<3) W(cid,w+' câu sắp xếp quá ngắn'); if(s.lines&&s.lines.length<3) E(cid,w+' cần ≥3 lượt thoại'); }
      else if(s.t==='match'){ if(!s.pairs||s.pairs.length<3) E(cid,w+' nối cần ≥3 cặp'); }
      else if(s.t==='speak'){ if(!s.lines||!s.lines.length) E(cid,w+' thiếu lines'); }
      else if(s.t==='produce'){hasProduce=true; lintProduce(cid,w,s); (s.uses||[]).forEach(id=>{ if(!all.has(id)) E(cid,w+' uses cụm không có: '+id); }); }
      else if(s.t==='recallimg'){ s.ids.forEach(id=>{ const it=L.items.find(i=>i.id===id)||ITEM(cid,id); if(!it) E(cid,w+' recallimg id không có: '+id); else if(!it.img) E(cid,w+' recallimg cần cụm có img: '+id); }); }
      else if(s.t==='panel'){ }
      else E(cid,w+' kiểu bước lạ: '+s.t);
    });
    if(!hasDialog) W(cid,lid+' không có hội thoại'); if(!hasPH) E(cid,lid+' thiếu bước "Cách nói hữu ích"'); if(!hasProduce) E(cid,lid+' thiếu bước tự viết');
    sigs.push(sig.join(','));
  });
  if(new Set(sigs).size<4) W(cid,'các bài có trình tự hoạt động quá giống nhau ('+new Set(sigs).size+' kiểu khác nhau trong 5 bài)');
  const T=ch.task; if(!T){E(cid,'thiếu task');continue}
  ['title','goal','setup'].forEach(k=>{ if(!T[k]) E(cid,'task thiếu '+k); });
  if(!T.turns||T.turns.length<3) E(cid,'task cần ≥3 lượt');
  (T.turns||[]).forEach((t,i)=>{ const w='task lượt '+(i+1); if(!t.npc||!t.vi) E(cid,w+' thiếu npc/vi'); const sc=t.opts.map(o=>o[1]); if(sc.filter(x=>x===2).length!==1) E(cid,w+' cần đúng 1 lựa chọn điểm 2'); if(t.opts.length<3) E(cid,w+' cần ≥3 lựa chọn'); if(t.opts.some(o=>!o[2])) E(cid,w+' lựa chọn thiếu phản hồi'); if(new Set(t.opts.map(o=>o[0])).size!==t.opts.length) E(cid,w+' lựa chọn trùng'); });
  if(!T.produce) E(cid,'task thiếu phần tự viết'); else lintProduce(cid,'task produce',T.produce);
  if(!T.can||T.can.length<3) E(cid,'task thiếu danh sách can (≥3)');
}
function lintProduce(cid,w,s){
  if(!s.prompt||!s.model) E(cid,w+' thiếu prompt/model'); if(!s.checks||!s.checks.length) E(cid,w+' thiếu checks');
  (s.checks||[]).forEach((c,i)=>{ if(!c[0]||typeof c[0].test!=='function') E(cid,w+' check '+i+' không phải RegExp'); else if(!c[0].test(String(s.model||'').replace(/[’‘]/g,"'"))) E(cid,w+' câu mẫu không qua check '+(i+1)+' ('+c[0]+'): '+s.model); if(!c[1]) E(cid,w+' check thiếu gợi ý'); });
  if(s.minSentences){ const n=(String(s.model).match(/[.!?](\s|$)/g)||[]).length; if(n<s.minSentences) E(cid,w+' câu mẫu ít hơn minSentences'); }
}
function CHAPTER_IDS(cid){ return CONTENT[cid].lessons.reduce((a,l)=>a.concat(l.items.map(i=>i.id)),[]); }
function ITEM(cid,id){ for(const l of CONTENT[cid].lessons){ const i=l.items.find(x=>x.id===id); if(i) return i; } return null; }
const n=Object.keys(CONTENT).filter(c=>!want.length||want.indexOf(c)>=0).length;
console.log('Đã kiểm tra '+n+' chương: '+errs+' lỗi, '+warns+' chú ý.'); process.exit(errs?1:0);
