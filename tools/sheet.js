const fs=require('fs');
const {CONTENT}=require('./load.js');
const Illus=require('../src/illus.js');
const keys=new Set(),scenes=new Set();
const add=k=>{if(k)keys.add(k)};
for(const id in CONTENT){const c=CONTENT[id];scenes.add(c.task.scene);c.lessons.forEach(l=>{scenes.add(l.scene);l.items.forEach(i=>add(i.img));l.steps.forEach(s=>{
 if(s.t==='match')s.pairs.forEach(p=>{if(Illus.has(p[0]))add(p[0])});
 if(s.t==='choose'){[s.correct,...s.wrongs].forEach(w=>{const t=Array.isArray(w)?w[0]:w;if(t[0]==='@')add(t.slice(1).split('|')[0])});}
 if(s.img)add(s.img);})});}
const missing=[];
let html='<style>body{margin:8px;font:11px sans-serif;background:#fff}div.g{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}figure{margin:0}svg{width:100%;display:block;border-radius:8px}</style><div class="g">';
for(const k of [...keys].sort()){const s=Illus.svg(k);if(!s){missing.push(k);continue;}html+=`<figure>${s}<figcaption>${k}</figcaption></figure>`;}
for(const k of [...scenes].sort()){const s=Illus.svg('scene:'+k);if(!s){missing.push('scene:'+k);continue;}html+=`<figure>${s}<figcaption>scene:${k}</figcaption></figure>`;}
html+='</div>';
fs.writeFileSync(process.argv[2]||'/tmp/sheet.html',html);
console.log('missing',missing.join(' '));
