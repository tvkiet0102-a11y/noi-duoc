#!/usr/bin/env node
/* Đóng gói: gộp CSS + JS vào index.html, nhúng AUDIO_MAP từ các file mp3 hiện có. */
var fs = require('fs'), path = require('path');
var root = path.join(__dirname, '..');
var rd = function (f) { return fs.readFileSync(path.join(root, f), 'utf8'); };
var CONTENT_FILES = fs.readdirSync(path.join(root, 'src')).filter(function (f) { return /^content_\d+\.js$/.test(f); }).sort().map(function (f) { return f.replace(/\.js$/, ''); });
var JS = ['common', 'roadmap', 'dsl', 'data_panels'].concat(CONTENT_FILES, ['illus', 'app_core', 'app_lookup', 'app_ui', 'app_player', 'app_views']);

var map = {};
function scan(dir, bit) { var d = path.join(root, dir); if (!fs.existsSync(d)) return; fs.readdirSync(d).forEach(function (f) { var m = /^([0-9a-f]{8})\.mp3$/.exec(f); if (m && fs.statSync(path.join(d, f)).size > 500) map[m[1]] = (map[m[1]] || 0) | bit; }); }
scan('assets/audio', 1); scan('assets/audio/slow', 2);
// dữ liệu phát âm + danh sách file thật trong assets/pron
var pron = JSON.parse(rd('data/pronunciation.json')), pfiles = {};
(function walk(d) { var full = path.join(root, d); if (!fs.existsSync(full)) return; fs.readdirSync(full).forEach(function (f) { var rel = d + '/' + f, st = fs.statSync(path.join(root, rel)); if (st.isDirectory()) walk(rel); else if (/\.mp3$/.test(f) && st.size > 500) pfiles[rel] = 1; }); })('assets/pron');
Object.keys(pron.words).forEach(function (k) { var e = pron.words[k]; if (e.audio === undefined) { console.error('Thiếu trường audio cho', k, '(chạy python3 tools/pron.py sync)'); process.exit(1); } });

// kiểm tra: mọi khóa hình minh họa đều dựng được
var L = require(path.join(root, 'tools/load.js'));
var vm = require('vm'), ctx = { window: {}, console: console }; vm.createContext(ctx);
vm.runInContext(rd('src/illus.js'), ctx);
var keys = new Set(['book']);
Object.keys(L.CONTENT).forEach(function (cid) {
  JSON.stringify(L.CONTENT[cid], function (k, v) { if ((k === 'img' || k === 'scene') && typeof v === 'string') keys.add(k === 'scene' ? 'scene:' + v : v); return v; });
  L.CONTENT[cid].lessons.forEach(function (l) { l.items.forEach(function (i) { if (i.img) keys.add(i.img); }); });
});
var missing = []; keys.forEach(function (k) { if (!vm.runInContext('Illus.has(' + JSON.stringify(k) + ')', ctx)) missing.push(k); });
if (missing.length) { console.error('Thiếu hình:', missing.join(', ')); process.exit(1); }

// manifest hình minh họa: phải đủ khóa, có alt, có file SVG, không có chữ trong hình và khớp tools/illus_alt.json
var IM = JSON.parse(rd('data/illustrations.json')), altSrc = JSON.parse(rd('tools/illus_alt.json')), imErr = [];
var imKeys = {}; IM.images.forEach(function (e) { imKeys[e.key] = e; });
keys.forEach(function (k) {
  var e = imKeys[k];
  if (!e) { imErr.push('Manifest thiếu hình: ' + k); return; }
  if (!altSrc[k] || e.alt !== altSrc[k]) imErr.push('Alt trong manifest không khớp tools/illus_alt.json: ' + k);
  if (!fs.existsSync(path.join(root, e.file))) imErr.push('Thiếu file ' + e.file);
  if (/<text/i.test(vm.runInContext('Illus.svg(' + JSON.stringify(k) + ')', ctx))) imErr.push('Hình có chữ trong SVG: ' + k);
});
IM.images.forEach(function (e) { if (!keys.has(e.key)) imErr.push('Manifest thừa hình không dùng: ' + e.key); });
if (imErr.length) { console.error(imErr.join('\n') + '\n(chạy node tools/illus_export.js để xuất lại)'); process.exit(1); }
var ILLUS = { style: { name: IM.style.name, rules: IM.style.rules, palette: IM.style.palette, diversity: IM.style.diversity }, naming: IM.naming, how_to_add: IM.how_to_add,
  characters: IM.characters.map(function (c) { return { id: c.id, name: c.name, role: c.role, appearance: c.appearance, outfit: c.outfit, personality: c.personality, expressions: c.expressions, signature: c.signature, settings: c.settings, chapters: c.chapters, images: c.images }; }),
  images: IM.images.map(function (e) { return { key: e.key, file: e.file, level: e.level, chapter: e.chapter, lesson: e.lesson, purpose: e.purpose, phrases: e.phrases.slice(0, 2), alt: e.alt, cast: e.cast }; }) };

var html = '<!DOCTYPE html>\n<html lang="vi" data-theme="light">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<meta name="color-scheme" content="light dark">\n<title>Nói được · Học tiếng Anh để giao tiếp</title>\n<style>\n' + rd('src/style.css') + '\n</style>\n</head>\n<body>\n<a class="skip" href="#app">Bỏ qua điều hướng</a>\n<header id="topbar"><a class="brand" href="#/home"><i aria-hidden="true"></i>Nói được</a><nav id="nav" aria-label="Điều hướng chính"></nav></header>\n<div id="app" tabindex="-1"><div id="loading" role="status"><span class="spin" aria-hidden="true"></span><p>Đang mở ứng dụng…</p></div></div>\n<div id="toast" role="status" aria-live="polite" hidden></div>\n<noscript>Ứng dụng cần JavaScript để chạy. Vui lòng bật JavaScript trong trình duyệt.</noscript>\n<script>window.AUDIO_MAP=' + JSON.stringify(map) + ';window.PRON_DATA=' + JSON.stringify(pron) + ';window.PRON_FILES=' + JSON.stringify(pfiles) + ';window.ILLUS=' + JSON.stringify(ILLUS).replace(/</g, '\\u003c') + ';</script>\n';
JS.forEach(function (f) { html += '<script>\n' + rd('src/' + f + '.js').replace(/<\/script/gi, '<\\/script') + '\n</script>\n'; });
html += '</body>\n</html>\n';
fs.writeFileSync(path.join(root, 'index.html'), html);
console.log('index.html', (html.length / 1024).toFixed(0) + ' KB; audio:', Object.keys(map).length, 'khóa; phát âm:', Object.keys(pron.words).length, 'từ /', Object.keys(pfiles).length, 'file; hình:', keys.size);
