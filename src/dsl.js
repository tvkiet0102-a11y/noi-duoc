/* Các hàm rút gọn để soạn nội dung bài học. */
var CONTENT = {};

// Từ/cụm từ trọng tâm. x: {say, key, sit, alt}
function I(id, en, vi, img, note, x) {
  var o = { id: id, en: en, vi: vi, img: img || null, note: note || '' };
  if (x) for (var k in x) o[k] = x[k];
  return o;
}
// Hội thoại: lines = [[người nói, tiếng Anh, tiếng Việt], ...]; gist = G(...)
function D(lines, gist, x) { var o = { t: 'dialog', lines: lines, gist: gist || null }; if (x) for (var k in x) o[k] = x[k]; return o; }
// Câu hỏi hiểu ý (đáp án đúng viết đầu, app tự xáo trộn)
function G(q, correct, wrongs, why) { return { q: q, correct: correct, wrongs: wrongs, why: why }; }
function PH(ids, title) { return { t: 'phrases', ids: ids, title: title || 'Cách nói hữu ích' }; }
// Chọn đáp án. wrongs: chuỗi hoặc [chuỗi, lý do]
function Q(q, correct, wrongs, why, x) { var o = { t: 'choose', q: q, correct: correct, wrongs: wrongs, why: why || '' }; if (x) for (var k in x) o[k] = x[k]; return o; }
// Điền chỗ trống. wrongs rỗng => gõ tay
function F(s, ans, wrongs, why, x) { var o = { t: 'fill', s: s, ans: ans, wrongs: wrongs || [], why: why || '' }; if (x) for (var k in x) o[k] = x[k]; return o; }
// Sắp xếp từ thành câu (en) hoặc sắp xếp lượt thoại (lines)
function O(vi, en, x) { var o = { t: 'order', vi: vi, en: en }; if (x) for (var k in x) o[k] = x[k]; return o; }
function OD(vi, lines, why) { return { t: 'order', vi: vi, lines: lines, why: why || '' }; }
// Nối hình/nghĩa với cách nói: pairs = [[hình hoặc nghĩa, tiếng Anh]]
function M(pairs, title) { return { t: 'match', pairs: pairs, title: title || 'Nối hình với cách nói' }; }
// Tự viết câu. checks = [[regex, gợi ý nếu thiếu]]
function P(prompt, checks, model, tip, x) { var o = { t: 'produce', prompt: prompt, checks: checks, model: model, tip: tip || '' }; if (x) for (var k in x) o[k] = x[k]; return o; }
function S(lines, title) { return { t: 'speak', lines: lines, title: title || 'Nghe và đọc theo' }; }
function R(ids) { return { t: 'recallimg', ids: ids }; }
function X(kind, x) { var o = { t: 'panel', kind: kind }; if (x) for (var k in x) o[k] = x[k]; return o; }

// Bài học: items = các từ/cụm từ mới; steps = các bước (sau bước giới thiệu tự động)
function L(id, title, can, scene, ctx, items, steps) {
  return { id: id, title: title, can: can, scene: scene, ctx: ctx, items: items, steps: steps };
}
// Nhiệm vụ cuối chương. turns: [{npc, vi, opts:[[chữ, điểm 2|1|0, phản hồi]]}]
function T(o) { return o; }
// Lựa chọn của nhiệm vụ: ok = [chữ, phản hồi] (tốt), mid = tạm được, bad = chưa phù hợp
function ok(t, fb) { return [t, 2, fb || '']; }
function mid(t, fb) { return [t, 1, fb || '']; }
function bad(t, fb) { return [t, 0, fb || '']; }
