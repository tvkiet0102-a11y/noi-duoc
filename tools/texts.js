// Gom mọi câu cần audio -> tools/texts.json  { key: {text, tts} }
const fs=require('fs'),path=require('path');
const {CONTENT,PANELS,Common}=require('./load.js');
const out={};
const LET={A:'ay',B:'bee',C:'see',D:'dee',E:'ee',F:'eff',G:'jee',H:'aitch',I:'eye',J:'jay',K:'kay',L:'el',M:'em',N:'en',O:'oh',P:'pee',Q:'cue',R:'are',S:'ess',T:'tee',U:'you',V:'vee',W:'double you',X:'ex',Y:'why',Z:'zee'};
function tts(t){
  t=Common.normText(t).replace(/[’‘]/g,"'");
  if(/^([A-Z]\.\s*)+$/.test(t)) t=t.replace(/([A-Z])\./g,(m,c)=>LET[c]+'.');
  t=t.replace(/\b[A-Z](?:-[A-Z])+\b/g,m=>m.split('-').map(c=>LET[c]).join('. ')+'.');
  t=t.replace(/\s*\/\s*/g,'. ');
  return t;
}
function add(text){ if(!text) return; text=Common.normText(text); if(/^\(.*\)$/.test(text)) return; const k=Common.audioKey(text); if(out[k]&&out[k].text!==text) throw new Error('Trùng khóa: '+text+' / '+out[k].text); out[k]={text,tts:tts(text)}; }
for(const id in CONTENT){
  const c=CONTENT[id];
  const walk=(steps,items)=>{
    items&&items.forEach(i=>add(i.say||i.en));
    steps.forEach(s=>{
      if(s.t==='dialog') s.lines.forEach(l=>add(l[3]||l[1]));
      if(s.t==='speak') s.lines.forEach(add);
      if(s.t==='choose'&&s.listen) add(s.listen);
      if(s.t==='order'){ if(s.en) add(s.en); if(s.lines) s.lines.forEach(l=>add(l[1])); }
      if(s.t==='panel'&&s.kind==='read') add(s.text);
      if(s.t==='panel'&&s.kind==='sounds') s.pairs.forEach(p=>add(p[1]));
      if(s.t==='produce') add(s.model);
    });
  };
  c.lessons.forEach(l=>walk(l.steps,l.items));
  c.task.turns.forEach(t=>add(t.npc));
  add(c.task.produce.model);
  c.task.turns.forEach(t=>t.opts.forEach(o=>{ if(o[1]===2) add(o[0]); }));
}
PANELS.alphabet.forEach(a=>{const k=Common.audioKey('letter:'+a[0]); out[k]={text:'letter:'+a[0],tts:a[1]+'.'};});
PANELS.numbers.forEach(n=>add(n[1]));
PANELS.days.forEach(d=>add(d[0]));
PANELS.months.forEach(d=>add(d[0]));
PANELS.ordinals.forEach(d=>add(d[1]));
PANELS.poss.forEach(p=>{add(p[1]);add(p[2]);});
fs.writeFileSync(path.join(__dirname,'texts.json'),JSON.stringify(out,null,1));
console.log('Số câu cần audio:',Object.keys(out).length);
