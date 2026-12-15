// Nạp toàn bộ dữ liệu (dùng chung cho kiểm tra, xuất audio, build)
const fs=require('fs'),path=require('path'),vm=require('vm');
const src=path.join(__dirname,'..','src');
const files=['common.js','roadmap.js','dsl.js','data_panels.js'].concat(fs.readdirSync(src).filter(f=>/^content_\d+\.js$/.test(f)).sort());
const code=files.map(f=>fs.readFileSync(path.join(src,f),'utf8')).join('\n;\n');
const ctx={console};ctx.globalThis=ctx;ctx.window=undefined;
vm.createContext(ctx);
vm.runInContext(code+';this.__out={CONTENT,LEVELS,PANELS,Common:(typeof Common!=="undefined"?Common:null)}',ctx);
module.exports=ctx.__out;
