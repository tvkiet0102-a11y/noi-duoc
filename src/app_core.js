/* Lõi ứng dụng: dữ liệu, trạng thái (localStorage), audio, lịch ôn tập. */
var App = (function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function shuf(a, rnd) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor((rnd ? rnd() : Math.random()) * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  /* ---------- chỉ mục dữ liệu ---------- */
  var CH = {}, REAL = [], LESSONS = {}, ITEMS = {}, SEQ = [];
  LEVELS.forEach(function (lv) { lv.chapters.forEach(function (c, i) { c.level = lv; c.idx = i; c.content = CONTENT[c.id] || null; CH[c.id] = c; }); });
  LEVELS.forEach(function (lv) {
    lv.chapters.forEach(function (c) {
      if (!c.content) return;
      REAL.push(c);
      c.content.lessons.forEach(function (l, li) {
        l.chapter = c.id; l.no = li + 1; LESSONS[l.id] = l; SEQ.push({ kind: 'lesson', id: l.id, chapter: c.id });
        l.items.forEach(function (it) { it.fullId = c.id + '.' + it.id; it.lesson = l.id; it.chapter = c.id; ITEMS[it.fullId] = it; });
      });
      SEQ.push({ kind: 'task', id: c.id, chapter: c.id });
    });
  });
  function itemOf(id, cid) { return ITEMS[id.indexOf('.') >= 0 ? id : cid + '.' + id]; }

  /* ---------- trạng thái ---------- */
  var KEY = 'noiduoc.proto.v1', state, storageOK = true, listeners = [];
  var PRON = (typeof window !== 'undefined' && window.PRON_DATA) || { words: {} }, PRON_FILES = (typeof window !== 'undefined' && window.PRON_FILES) || {};
  function fresh() { return { v: 1, theme: 'auto', speed: 'normal', dayOffset: 0, lessons: {}, tasks: {}, items: {}, notes: {}, cans: {}, days: {}, createdAt: Date.now() }; }
  function load() {
    try { var raw = localStorage.getItem(KEY); state = raw ? JSON.parse(raw) : null; } catch (e) { storageOK = false; state = null; }
    if (!state || state.v !== 1) state = fresh();
  }
  function save() {
    if (!storageOK) return;
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { storageOK = false; listeners.forEach(function (f) { f('storage'); }); }
  }
  function on(f) { listeners.push(f); }
  function resetAll() { try { localStorage.removeItem(KEY); } catch (e) { /* bỏ qua */ } state = fresh(); save(); }
  function today() { return Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5) + state.dayOffset; }
  function fmtDay(d) { var x = new Date(d * 864e5); return ('0' + x.getUTCDate()).slice(-2) + '/' + ('0' + (x.getUTCMonth() + 1)).slice(-2) + '/' + x.getUTCFullYear(); }
  function relDay(d) { var t = today(), n = d - t; if (n <= 0) return 'hôm nay'; if (n === 1) return 'ngày mai'; return 'sau ' + n + ' ngày (' + fmtDay(d) + ')'; }
  function touchDay() { state.days[today()] = 1; }

  /* ---------- audio: chỉ phát khi người học bấm ---------- */
  var AMAP = (typeof window !== 'undefined' && window.AUDIO_MAP) || {};
  function akey(t) { return Common.audioKey(t); }
  function aMask(t) { return AMAP[akey(t)] || 0; }
  function aAny(t) { return !!aMask(t); }
  function aSlow(t) { return !!(aMask(t) & 2); }
  var cur = null, curBtn = null;
  var curDone = null, stopHooks = [];
  function onStop(f) { stopHooks.push(f); }
  function stopAudio() {
    stopHooks.forEach(function (f) { try { f(); } catch (e) { /* bỏ qua */ } });
    try { if (window.speechSynthesis && window.speechSynthesis.speaking) window.speechSynthesis.cancel(); } catch (e) { /* bỏ qua */ }
    if (cur) { try { cur.pause(); } catch (e) { /* bỏ qua */ } cur = null; }
    if (curBtn) { curBtn.classList.remove('playing', 'loading'); curBtn.removeAttribute('aria-pressed'); curBtn.removeAttribute('aria-busy'); curBtn = null; }
    if (curDone) { var d = curDone; curDone = null; d({ ok: false, reason: 'stopped' }); }
  }
  // Phát một file theo đường dẫn. Trả về {ok, reason}: reason = 'stopped' | 'error' | 'blocked'. onState('loading'|'playing') để cập nhật giao diện.
  function playUrl(url, btn, onState) {
    return new Promise(function (resolve) {
      stopAudio();
      var a = new Audio(); cur = a; curBtn = btn || null; curDone = resolve; var settled = false;
      function fin(r) { if (settled) return; settled = true; if (cur === a) { cur = null; curDone = null; if (curBtn) { curBtn.classList.remove('playing', 'loading'); curBtn.removeAttribute('aria-pressed'); curBtn.removeAttribute('aria-busy'); curBtn = null; } } resolve(r); }
      if (btn) { btn.classList.add('loading'); btn.setAttribute('aria-busy', 'true'); }
      if (onState) onState('loading');
      a.onplaying = function () { if (btn) { btn.classList.remove('loading'); btn.removeAttribute('aria-busy'); btn.classList.add('playing'); btn.setAttribute('aria-pressed', 'true'); } if (onState) onState('playing'); };
      a.onended = function () { fin({ ok: true }); };
      a.onerror = function () { fin({ ok: false, reason: 'error' }); };
      a.src = url; var p = a.play(); if (p && p.catch) p.catch(function (e) { fin({ ok: false, reason: e && e.name === 'NotAllowedError' ? 'blocked' : 'error' }); });
    });
  }
  function playAsync(text, slow, btn) {
    return new Promise(function (resolve) {
      var m = aMask(text); if (!m) { resolve(false); return; }
      var useSlow = !!slow; if (useSlow && !(m & 2)) useSlow = false; if (!useSlow && !(m & 1)) useSlow = true;
      stopAudio();
      var a = new Audio((useSlow ? 'assets/audio/slow/' : 'assets/audio/') + akey(text) + '.mp3'); cur = a; curBtn = btn || null;
      if (btn) { btn.classList.add('playing'); btn.setAttribute('aria-pressed', 'true'); }
      var end = function (ok) { if (cur === a) stopAudio(); resolve(ok); };
      a.onended = function () { end(true); };
      a.onerror = function () { end(false); notify('Không phát được audio. Hãy kiểm tra thư mục assets/audio cạnh file index.html.'); };
      var p = a.play(); if (p && p.catch) p.catch(function () { end(false); notify('Trình duyệt chưa cho phát audio. Hãy bấm nút nghe một lần nữa.'); });
    });
  }
  function svgi(inner) { return '<svg class="ic" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>'; }
  var ICON = {
    play: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    slow: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M3 15c0-4 3-7 7-7s7 3 7 7H3z" fill="currentColor"/><path d="M17 12l4-5M2 18h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    cross: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
    info: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 11v6M12 7.5v.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
    back: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    meaning: svgi('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>'),
    practice: svgi('<path d="M4 20l1-4.2L16.3 4.5a2.1 2.1 0 0 1 3 0 2.1 2.1 0 0 1 0 3L8 18.8 4 20z"/><path d="M14.5 6.5l3 3"/>'),
    review: svgi('<path d="M6.5 4h11v16.5L12 16.6l-5.5 3.9z"/>'),
    done: svgi('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>'),
    image: svgi('<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="10.5" r="1.8"/><path d="M4 17.5l5-4.5 4 3.5 3-2.5 4 3.5"/>')
  };
  /* tên, nhãn và vai trò của từng icon; icon luôn đi kèm nhãn chữ, bản thân icon ẩn với trình đọc màn hình */
  var ICON_META = [
    ['play', 'Nghe', 'Phát audio của câu hoặc từ'], ['slow', 'Nghe chậm', 'Phát audio tốc độ chậm'], ['meaning', 'Xem nghĩa', 'Hiện hoặc ẩn nghĩa tiếng Việt'],
    ['practice', 'Luyện tập', 'Bắt đầu hoặc tiếp tục phần luyện tập'], ['review', 'Cần ôn', 'Đánh dấu cụm từ đến hạn ôn'], ['done', 'Hoàn thành', 'Bài học hoặc nhiệm vụ đã xong'],
    ['check', 'Đúng', 'Đáp án đúng, đã hoàn thành'], ['cross', 'Sai / Đóng', 'Đáp án chưa đúng, đóng thẻ'], ['info', 'Gợi ý', 'Thông tin thêm hoặc giải thích'],
    ['back', 'Quay lại', 'Về màn hình trước'], ['image', 'Chưa có hình', 'Chỗ giữ hình khi hình minh họa còn thiếu']
  ];

  // nút nghe: một nút theo tốc độ đang chọn, hoặc hai nút (tự nhiên, chậm) khi full
  function abtn(text, o) {
    o = o || {}; var t = o.say || text;
    if (!aAny(t)) return '<span class="noaudio" title="Chưa có file audio cho câu này">Chưa có audio</span>';
    var lbl = o.label || text;
    if (o.full) {
      return '<span class="abtns"><button type="button" class="abtn" data-audio="' + esc(t) + '" aria-label="Nghe: ' + esc(lbl) + '">' + ICON.play + '<span>Nghe</span></button>' +
        (aSlow(t) ? '<button type="button" class="abtn slow" data-audio="' + esc(t) + '" data-slow="1" aria-label="Nghe chậm: ' + esc(lbl) + '">' + ICON.slow + '<span>Nghe chậm</span></button>' : '') + '</span>';
    }
    return '<button type="button" class="abtn' + (o.cls ? ' ' + o.cls : '') + '" data-audio="' + esc(t) + '" data-follow="1" aria-label="Nghe: ' + esc(lbl) + '">' + ICON.play + '<span>' + (o.text || 'Nghe') + '</span></button>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-audio]'); if (!b) return;
    e.preventDefault();
    if (b.classList.contains('playing')) { stopAudio(); return; }
    var slow = b.getAttribute('data-slow') === '1' || (b.getAttribute('data-follow') === '1' && state.speed === 'slow');
    playAsync(b.getAttribute('data-audio'), slow, b);
  });

  /* ---------- thông báo nhẹ ---------- */
  var noteTimer;
  function notify(msg) {
    var el = $('#toast'); if (!el) return; el.textContent = msg; el.hidden = false; clearTimeout(noteTimer);
    noteTimer = setTimeout(function () { el.hidden = true; }, 5000);
  }

  /* ---------- lịch ôn tập (SRS thích ứng) ---------- */
  var OFFS = [1, 3, 7, 14, 30, 60]; // ngày 1, 3, 7, 14, 30, 60 tính từ lần học đầu
  function gap(b) { return b <= 0 ? 1 : OFFS[Math.min(b, 5)] - OFFS[Math.min(b, 5) - 1]; }
  function rec(id) { return state.items[id]; }
  function learnItem(id) {
    if (state.items[id]) { state.items[id].seen = (state.items[id].seen || 0) + 1; return state.items[id]; }
    var t = today();
    state.items[id] = { first: t, box: 0, due: t + OFFS[0], seen: 1, rec: [0, 0], recall: [0, 0], used: 0, lapses: 0, streak: 0, lastMode: '', last: t };
    touchDay(); return state.items[id];
  }
  // quality: 'fast' | 'slow' | 'fail'. kind: 'rec' (nhận ra) | 'recall' (tự nhớ lại)
  function grade(id, quality, kind, mode) {
    var r = state.items[id]; if (!r) return null; var t = today();
    var ok = quality !== 'fail';
    var arr = kind === 'recall' ? r.recall : r.rec; arr[1]++; if (ok) arr[0]++;
    r.lastMode = mode || ''; r.last = t; touchDay();
    if (quality === 'fast') {
      r.streak = (r.streak || 0) + 1;
      if (r.box < 6) r.box++;
      if (r.box >= 6) r.due = t + 90;
      else { var cand = r.first + OFFS[r.box]; r.due = cand > t ? cand : t + gap(r.box); if (r.streak >= 2) r.due += Math.round(gap(r.box) * 0.5); }
    } else if (quality === 'slow') {
      r.streak = 0; r.due = t + Math.max(1, Math.round(gap(Math.min(r.box, 5)) / 2));
    } else {
      r.streak = 0; r.lapses = (r.lapses || 0) + 1; r.box = Math.max(0, r.box - 2); r.due = t + 1;
    }
    return r;
  }
  function useItem(id) { var r = state.items[id]; if (r) { r.used = (r.used || 0) + 1; touchDay(); } }
  function dueIds(limit) {
    var t = today(), ids = Object.keys(state.items).filter(function (id) { return state.items[id].due <= t; });
    ids.sort(function (a, b) { return state.items[a].due - state.items[b].due; });
    return limit ? ids.slice(0, limit) : ids;
  }
  function learnedIds() { return Object.keys(state.items); }
  function statusOf(id) {
    var r = state.items[id]; if (!r) return 'new';
    if (r.box >= 4) return 'long'; if (r.box >= 1) return 'mid'; return 'fresh';
  }

  /* ---------- tiện ích học ---------- */
  function norm(s) { return String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?;:"“”]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function sentCount(s) { return String(s).split(/[.!?\n]+/).filter(function (x) { return x.trim().length > 1; }).length; }
  function lessonRec(id) { if (!state.lessons[id]) state.lessons[id] = { step: 0, done: false, stats: { gist: [0, 0], prod: [0, 0], use: [0, 0] } }; return state.lessons[id]; }
  function chapterItems(cid) { return Object.keys(ITEMS).filter(function (id) { return ITEMS[id].chapter === cid; }); }
  function chapterStats(cid) {
    var c = CH[cid], out = { lessonsDone: 0, lessonsTotal: c.content ? c.content.lessons.length : 0, gist: [0, 0], prod: [0, 0], rec: [0, 0], recall: [0, 0], conf: [], learned: 0, items: 0, task: null, runs: 0 };
    if (!c.content) return out;
    c.content.lessons.forEach(function (l) {
      var r = state.lessons[l.id]; if (!r) return;
      if (r.done) out.lessonsDone++;
      out.gist[0] += r.stats.gist[0]; out.gist[1] += r.stats.gist[1]; out.prod[0] += r.stats.prod[0]; out.prod[1] += r.stats.prod[1];
      if (r.conf) out.conf.push(r.conf);
    });
    chapterItems(cid).forEach(function (id) {
      out.items++; var r = state.items[id]; if (!r) return; out.learned++;
      out.rec[0] += r.rec[0]; out.rec[1] += r.rec[1]; out.recall[0] += r.recall[0]; out.recall[1] += r.recall[1];
    });
    var t = state.tasks[cid]; if (t && t.runs && t.runs.length) { out.runs = t.runs.length; out.task = t.runs[t.runs.length - 1]; t.runs.forEach(function (x) { if (x.conf) out.conf.push(x.conf); }); }
    return out;
  }
  function pct(a) { return a[1] ? Math.round(100 * a[0] / a[1]) : null; }
  function avg(a) { if (!a.length) return null; var s = 0; a.forEach(function (x) { s += x; }); return Math.round(10 * s / a.length) / 10; }
  function nextTarget() {
    // chương/bài tiếp theo theo thứ tự đề xuất (không khóa)
    for (var i = 0; i < SEQ.length; i++) {
      var s = SEQ[i];
      if (s.kind === 'lesson') { var r = state.lessons[s.id]; if (!r || !r.done) return s; }
      else { var t = state.tasks[s.id]; if (!t || !t.runs || !t.runs.length) return s; }
    }
    return null;
  }
  function inProgress() {
    var best = null;
    Object.keys(state.lessons).forEach(function (id) { var r = state.lessons[id]; if (!r.done && r.step > 0 && LESSONS[id]) { if (!best || (r.at || 0) > (best.at || 0)) best = { kind: 'lesson', id: id, chapter: LESSONS[id].chapter, at: r.at || 0 }; } });
    Object.keys(state.tasks).forEach(function (id) { var t = state.tasks[id]; if (t.prog && CH[id]) { if (!best || (t.at || 0) > (best.at || 0)) best = { kind: 'task', id: id, chapter: id, at: t.at || 0 }; } });
    return best;
  }
  function theme() {
    var t = state.theme; document.documentElement.setAttribute('data-theme', t === 'auto' ? (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : t);
  }

  load();
  return {
    $: $, $$: $$, esc: esc, shuf: shuf, pick: pick, CH: CH, REAL: REAL, LESSONS: LESSONS, ITEMS: ITEMS, SEQ: SEQ, itemOf: itemOf, PRON: PRON, PRON_FILES: PRON_FILES,
    get state() { return state; }, save: save, load: load, on: on, resetAll: resetAll, storageOK: function () { return storageOK; },
    today: today, fmtDay: fmtDay, relDay: relDay, touchDay: touchDay,
    akey: akey, aAny: aAny, aSlow: aSlow, abtn: abtn, playAsync: playAsync, playUrl: playUrl, stopAudio: stopAudio, onStop: onStop, ICON: ICON, ICON_META: ICON_META, ILLUS: window.ILLUS || { images: [], characters: [], style: { rules: [], palette: [] }, how_to_add: [] }, notify: notify,
    learnItem: learnItem, grade: grade, useItem: useItem, dueIds: dueIds, learnedIds: learnedIds, statusOf: statusOf, rec: rec, OFFS: OFFS,
    norm: norm, sentCount: sentCount, lessonRec: lessonRec, chapterItems: chapterItems, chapterStats: chapterStats, pct: pct, avg: avg,
    nextTarget: nextTarget, inProgress: inProgress, theme: theme
  };
})();
