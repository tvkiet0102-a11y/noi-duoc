#!/usr/bin/env node
/* Xuất hệ thống hình minh họa:
   - assets/illus/<cấp>-ch<NN>-l<B>-<mục đích>-<tên>.svg  (file SVG độc lập, có <title> và <desc>)
   - data/illustrations.json                              (manifest: đường dẫn, bài học, từ gợi nhớ, alt, nhân vật, ghi chú)
   Chạy: node tools/illus_export.js   (build/build.js tự kiểm tra manifest còn khớp với nội dung) */
var fs = require('fs'), path = require('path'), vm = require('vm');
var root = path.join(__dirname, '..');
var L = require('./load.js');
var alt = JSON.parse(fs.readFileSync(path.join(__dirname, 'illus_alt.json'), 'utf8'));
var chars = JSON.parse(fs.readFileSync(path.join(root, 'data/characters.json'), 'utf8'));
var ctx = { window: {}, console: console }; vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(root, 'src/illus.js'), 'utf8'), ctx);
var run = function (c) { return vm.runInContext(c, ctx); };

/* 1. gom các nơi dùng từng hình */
var uses = {}; // key -> [{ch, lesson, item}]
function add(k, ch, les, item) { if (k) (uses[k] = uses[k] || []).push({ ch: ch, les: les, item: item }); }
var chOrder = Object.keys(L.CONTENT);
chOrder.forEach(function (ch) {
  var c = L.CONTENT[ch];
  if (c.story && c.story.scene) add('scene:' + c.story.scene, ch, 'story');
  c.lessons.forEach(function (l) {
    if (l.scene) add('scene:' + l.scene, ch, l.id);
    (l.items || []).forEach(function (i) { if (i.img) add(i.img, ch, l.id, i); });
    JSON.stringify(l.steps, function (k, v) { if ((k === 'img' || k === 'scene') && typeof v === 'string') add(k === 'scene' ? 'scene:' + v : v, ch, l.id); return v; });
  });
  JSON.stringify(c.task, function (k, v) { if ((k === 'img' || k === 'scene') && typeof v === 'string') add(k === 'scene' ? 'scene:' + v : v, ch, 'task'); return v; });
});
var keys = Object.keys(uses);

/* 2. đặt tên và dựng manifest */
var LEVEL = { '0': 'a0', '1': 'a1', '2': 'a2', '3': 'b1', '4': 'b2', '5': 'c1' };
var LEVEL_VI = { a0: 'A0', a1: 'A1', a2: 'A2', b1: 'B1', b2: 'B2', c1: 'C1' };
function pad(n) { return ('0' + n).slice(-2); }
function slug(k) { return k.replace(/^scene:/, '').replace(/[:,]/g, '-').replace(/[^a-z0-9-]+/gi, '-').toLowerCase(); }
function purposeOf(k, first) {
  if (k.indexOf('scene:') === 0) return 'scene';
  var it = (uses[k].filter(function (u) { return u.item; })[0] || {}).item;
  if (!it) return 'support';
  return it.en.replace(/[?.!,’']/g, '').trim().split(/\s+/).length <= 2 ? 'word' : 'phrase';
}
var out = [], used = {}, problems = [];
if (fs.existsSync(path.join(root, 'assets/illus'))) fs.readdirSync(path.join(root, 'assets/illus')).forEach(function (f) { if (/\.svg$/.test(f)) fs.unlinkSync(path.join(root, 'assets/illus', f)); });
fs.mkdirSync(path.join(root, 'assets/illus'), { recursive: true });
keys.forEach(function (k) {
  var first = uses[k][0], parts = first.ch.split('.'), level = LEVEL[parts[0]], chNo = parts[1];
  var lessonNo = /^\d+\.\d+\.(\d+)$/.exec(first.les); var lw = lessonNo ? 'l' + lessonNo[1] : first.les === 'task' ? 'task' : 'story';
  var purpose = purposeOf(k), file = level + '-ch' + pad(chNo) + '-' + lw + '-' + purpose + '-' + slug(k) + '.svg';
  if (used[file]) problems.push('Trùng tên file: ' + file); used[file] = 1;
  var svg = run('Illus.svg(' + JSON.stringify(k) + ')'), m = run('Illus.meta(' + JSON.stringify(k) + ')');
  if (!svg || !m) { problems.push('Không dựng được hình: ' + k); return; }
  if (m.hasText) problems.push('Hình có chữ trong SVG: ' + k);
  var a = alt[k]; if (!a || a.length < 15) problems.push('Thiếu alt: ' + k);
  var phrases = [], seen = {};
  uses[k].forEach(function (u) { if (u.item && !seen[u.item.en]) { seen[u.item.en] = 1; phrases.push({ en: u.item.en, vi: u.item.vi }); } });
  var lessons = [], ls = {}; uses[k].forEach(function (u) { if (!ls[u.les]) { ls[u.les] = 1; lessons.push(u.les); } });
  var notes = ['Nền ' + m.bg + ' chọn theo tên hình.', m.people ? 'Có ' + m.people + ' nhân vật.' : 'Chỉ có đồ vật/sơ đồ, không có nhân vật.', 'Không có chữ trong hình; nội dung chữ nằm ở giao diện.'];
  if (lessons.length > 1) notes.push('Dùng lại ở nhiều bài; cùng một nghĩa ở mọi nơi.');
  out.push({ key: k, file: 'assets/illus/' + file, level: LEVEL_VI[level], chapter: first.ch, lesson: first.les, lessons: lessons, purpose: purpose, phrases: phrases, alt: a, cast: m.cast, bg: m.bg, notes: notes.join(' '), bytes: svg.length });
  var title = (a || k).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  var withDesc = svg.replace('<svg ', '<svg role="img" aria-labelledby="t" ').replace(/(<svg[^>]*>)/, '$1<title id="t">' + title + '</title>');
  fs.writeFileSync(path.join(root, 'assets/illus', file), withDesc + '\n');
});
Object.keys(alt).forEach(function (k) { if (!uses[k]) problems.push('Alt thừa, không hình nào dùng: ' + k); });

/* 3. nhân vật xuất hiện ở đâu */
var castUse = {}; out.forEach(function (e) { e.cast.forEach(function (c) { (castUse[c] = castUse[c] || {})[e.chapter] = 1; }); });
var cast = chars.characters.map(function (c) { var d = run('Illus.CAST[' + JSON.stringify(c.id) + ']'); return Object.assign({}, c, { colors: { shirt: d.s, skin: d.k, hair: d.h, pants: d.p }, hairstyle: d.hs, glasses: !!d.g, chapters: Object.keys(castUse[c.id] || {}).sort(), images: out.filter(function (e) { return e.cast.indexOf(c.id) >= 0; }).length }); });

var manifest = {
  version: 1, generated: new Date().toISOString().slice(0, 10),
  style: { name: 'Editorial vector ấm, nét mận đậm', rules: chars.style_rules, viewBox: '0 0 160 120', stroke: '#3b2b3d', palette: run('Illus.PALETTE').map(function (p) { return { name: p[0], hex: p[1], use: p[2] }; }), diversity: chars.diversity_notes },
  naming: '<cấp>-ch<số chương>-l<số bài>|task|story-<mục đích: scene|word|phrase|support>-<tên>.svg, ví dụ a0-ch01-l1-word-wave.svg',
  how_to_add: [
    'Thêm hàm dựng hình vào src/illus.js (S.<tên> hoặc SC.<tên>) bằng các hàm có sẵn pp(), bub(), OB.*; chỉ dùng màu trong PALETTE, nét viền 2.',
    'Gán khóa hình (img) cho mục học trong src/content_*.js.',
    'Viết alt mô tả điều nhìn thấy (không chỉ dịch từ) trong tools/illus_alt.json.',
    'Chạy node tools/illus_export.js rồi node build/build.js; build sẽ báo lỗi nếu thiếu alt, hình có chữ, hoặc manifest cũ.'
  ],
  characters: cast, images: out
};
fs.writeFileSync(path.join(root, 'data/illustrations.json'), JSON.stringify(manifest, null, 1) + '\n');
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log('Đã xuất ' + out.length + ' hình, ' + cast.length + ' nhân vật.');
