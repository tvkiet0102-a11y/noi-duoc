/* Trình học bài, nhiệm vụ cuối chương và phiên ôn tập. */
var Player = (function () {
  'use strict';
  var A = App, S = function () { return A.state; }, esc = A.esc, ICON = A.ICON, $ = A.$, $$ = A.$$;
  var NOTICE = 'Ứng dụng chưa tự nhận diện hoặc chấm phát âm. Bạn có thể nghe audio mẫu, tự đọc theo và nghe lại để luyện tập.';
  var PALETTE = ['#a24d73', '#2f8f6f', '#b97a00', '#4a73b5', '#c25a46'];
  function spkColor(n) { var h = 0; for (var i = 0; i < n.length; i++) h = (h * 31 + n.charCodeAt(i)) >>> 0; return PALETTE[h % PALETTE.length]; }
  function setAltsFor(items) { items.forEach(function (it) { UI.setAlt(it.img, it.en); }); }
  Object.keys(A.ITEMS).forEach(function (k) { var it = A.ITEMS[k]; UI.setAlt(it.img, it.en + ' (' + it.vi + ')'); });

  /* ---------- thanh thao tác dưới màn hình ---------- */
  function makeBar(root, onBack) {
    var st = { primary: null, skip: null }, bp = $('#p-primary', root), bs = $('#p-skip', root), bb = $('#p-back', root);
    function render() {
      var p = st.primary;
      if (p) { bp.hidden = false; if (p.icon) bp.innerHTML = p.icon + '<span>' + A.esc(p.label) + '</span>'; else bp.textContent = p.label; bp.disabled = !!p.disabled; bp.onclick = p.fn || null; } else bp.hidden = true;
      bs.hidden = !st.skip; if (st.skip) { bs.textContent = st.skip.label; bs.onclick = st.skip.fn; }
    }
    bb.onclick = onBack;
    return { set: function (o) { if ('primary' in o) st.primary = o.primary; if ('skip' in o) st.skip = o.skip; render(); }, back: function (show) { bb.hidden = !show; } };
  }

  /* ---------- câu hỏi ôn tập tự động từ một cụm từ ---------- */
  function tokensOf(en) { return en.replace(/[.,!?]/g, '').split(/\s+/).filter(Boolean); }
  function keyWord(it) {
    var en = it.en; if (it.key && en.toLowerCase().indexOf(String(it.key).toLowerCase()) >= 0) return it.key;
    var best = ''; tokensOf(en).forEach(function (w) { if (w.length > best.length && w.length >= 3) best = w; }); return best;
  }
  function eligible(it, m) {
    var say = it.say || it.en, tk = tokensOf(it.en);
    if (m === 'pick_img' || m === 'recall') return !!(it.img && Illus.svg(it.img));
    if (m === 'audio') return A.aAny(say);
    if (m === 'sit') return !!it.sit;
    if (m === 'cloze_c' || m === 'cloze_t') return tk.length >= 2 && !!keyWord(it) && !/\//.test(it.en);
    if (m === 'type') return tk.length <= 4 && !/\//.test(it.en);
    return true;
  }
  function distractors(it, n) {
    var seen = {}; seen[it.en] = 1; var out = [];
    var all = Object.keys(A.ITEMS).map(function (k) { return A.ITEMS[k]; }).filter(function (x) { return x !== it; });
    var learned = all.filter(function (x) { return A.rec(x.fullId); });
    [learned.filter(function (x) { return x.chapter === it.chapter; }), all.filter(function (x) { return x.chapter === it.chapter; }), learned, all].forEach(function (g) {
      A.shuf(g).forEach(function (x) { if (out.length < n && !seen[x.en]) { seen[x.en] = 1; out.push(x); } });
    });
    return out;
  }
  function wordPool(it, key) {
    var w = []; Object.keys(A.ITEMS).forEach(function (k) { var x = A.ITEMS[k]; if (x !== it) tokensOf(x.en).forEach(function (t) { if (t.length >= 3 && t.toLowerCase() !== key.toLowerCase() && /^[A-Za-z’']+$/.test(t)) w.push(t); }); });
    return A.shuf(w).filter(function (t, i, a) { return a.indexOf(t) === i; });
  }
  function pickMode(id) {
    var it = A.ITEMS[id], r = A.rec(id), b = r ? r.box : 0;
    var pref = b === 0 ? ['pick_img', 'audio', 'pick_vi', 'sit'] : b === 1 ? ['sit', 'pick_img', 'audio', 'cloze_c', 'pick_vi'] : b === 2 ? ['recall', 'cloze_t', 'sit', 'audio', 'cloze_c'] : ['type', 'cloze_t', 'sit', 'recall', 'audio'];
    var ok = pref.filter(function (m) { return eligible(it, m); }), alt = ok.filter(function (m) { return !r || m !== r.lastMode; });
    var list = alt.length ? alt : ok; if (!list.length) return 'pick_vi';
    return list[Math.floor(Math.random() * Math.min(2, list.length))];
  }
  function makeQuestion(id, mode) {
    var it = A.ITEMS[id], say = it.say || it.en; mode = mode || pickMode(id);
    var recallKind = mode === 'cloze_t' || mode === 'type' || mode === 'recall';
    return {
      id: id, mode: mode, kind: recallKind ? 'recall' : 'rec', chapter: it.chapter,
      render: function (host, ctl) {
        var title = '<p class="qtag">' + ({ pick_img: 'Nhìn hình', pick_vi: 'Nghĩa của cụm từ', sit: 'Tình huống', audio: 'Nghe và chọn', cloze_c: 'Điền từ còn thiếu', cloze_t: 'Điền từ còn thiếu', type: 'Gõ lại bằng tiếng Anh', recall: 'Tự nhớ lại từ hình' }[mode]) + '</p>';
        var box = document.createElement('div'); host.innerHTML = title; host.appendChild(box);
        var ds = distractors(it, 3);
        function enOpts() { return [{ t: it.en, ok: true }].concat(ds.map(function (d) { return { t: d.en, ok: false, why: 'Cụm này có nghĩa là “' + d.vi + '”.' }; })); }
        var why = 'Nghĩa: ' + it.vi + (it.note ? '. ' + it.note : '');
        if (mode === 'pick_img') UI.Choice({ prompt: 'Cách nói nào phù hợp nhất với hình này?', img: it.img, opts: enOpts(), why: why }, box, ctl);
        else if (mode === 'pick_vi') UI.Choice({ prompt: 'Cách nói nào có nghĩa là “' + it.vi + '”?', opts: enOpts(), why: why }, box, ctl);
        else if (mode === 'sit') UI.Choice({ prompt: it.sit, opts: enOpts(), why: why }, box, ctl);
        else if (mode === 'audio') UI.Choice({ prompt: 'Nghe và chọn câu bạn nghe được.', listen: say, show: it.en, opts: enOpts(), why: why }, box, ctl);
        else if (mode === 'recall') UI.SelfRate({ img: it.img, en: it.en, vi: it.vi, say: say }, box, ctl);
        else if (mode === 'type') UI.Typed({ prompt: 'Gõ cách nói tiếng Anh cho: “' + it.vi + '”', answers: [it.en, it.en.replace(/[.!?]+$/, '')], img: it.img, why: why, hint: 'Gợi ý: cụm này có ' + tokensOf(it.en).length + ' từ.' }, box, ctl);
        else {
          var key = keyWord(it), idx = it.en.toLowerCase().indexOf(key.toLowerCase()), sentence = it.en.slice(0, idx) + '___' + it.en.slice(idx + key.length), actual = it.en.slice(idx, idx + key.length);
          if (mode === 'cloze_c') {
            var wp = wordPool(it, actual).filter(function (w) { return Math.abs(w.length - actual.length) <= 3; }).slice(0, 2);
            UI.Choice({ prompt: 'Chọn từ còn thiếu để hoàn thành câu.', sentence: sentence, sentenceVi: it.vi, opts: [{ t: actual, ok: true }].concat(wp.map(function (w) { return { t: w, ok: false }; })), why: 'Câu đầy đủ: ' + it.en }, box, ctl);
          } else UI.Typed({ prompt: 'Gõ từ còn thiếu. Nghĩa: ' + it.vi, pre: sentence.split('___')[0].trim(), post: sentence.split('___')[1].trim(), answers: [actual], why: 'Câu đầy đủ: ' + it.en, hint: 'Từ này có ' + actual.length + ' chữ cái.' }, box, ctl);
        }
      }
    };
  }
  function qualityOf(q, res) {
    if (res.quality) return res.quality;
    if (res.ok && res.first) { var lim = (q.mode === 'type' || q.mode === 'cloze_t') ? 20000 : 8000; return res.ms && res.ms > lim ? 'slow' : 'fast'; }
    return 'fail';
  }

  /* ---------- chạy một hàng đợi câu hỏi (ôn tập, gặp lại từ cũ, tự nhớ từ hình) ---------- */
  function runQueue(host, ctl, queue, o) {
    o = o || {}; var i = 0, results = [], requeued = {}, total = queue.length;
    var wrap = document.createElement('div'); wrap.className = 'queue'; host.innerHTML = ''; host.appendChild(wrap);
    function show() {
      if (i >= queue.length) { if (o.onFinish) o.onFinish(results); return; }
      var q = queue[i], counted = false, box = document.createElement('div'); box.className = 'qbox';
      wrap.innerHTML = o.noProg ? '' : '<p class="qprog muted small" aria-live="polite">' + (o.label || 'Câu') + ' ' + Math.min(i + 1, total) + '/' + queue.length + '</p>'; wrap.appendChild(box);
      var sub = {
        bar: ctl.bar, next: function () { i++; show(); window.scrollTo(0, 0); },
        report: function (res) {
          if (res.late) return; if (counted && !res.early) return; if (res.skipped) { counted = true; if (o.onSkip) o.onSkip(q); return; }
          if (counted) return; counted = true;
          var quality = res.early ? 'fail' : qualityOf(q, res);
          if (q.id && A.rec(q.id) && !o.noGrade) { if (o.tallyOnly) { var r = A.rec(q.id), arr = q.kind === 'recall' ? r.recall : r.rec; arr[1]++; if (quality !== 'fail') arr[0]++; } else A.grade(q.id, quality, q.kind, q.mode); }
          results.push({ q: q, quality: quality });
          if (quality === 'fail' && o.requeue && !requeued[q.id] && queue.length < total + 6) { requeued[q.id] = 1; var at = Math.min(i + 4, queue.length); var again = makeQuestion(q.id, pickAlt(q)); queue.splice(at, 0, again); }
          A.save(); if (o.onResult) o.onResult(q, quality);
        }
      };
      if (q.render) q.render(box, sub); else q(box, sub);
    }
    function pickAlt(q) { var l = ['pick_vi', 'sit', 'audio', 'pick_img', 'cloze_c'].filter(function (m) { return m !== q.mode && eligible(A.ITEMS[q.id], m); }); return l.length ? l[0] : 'pick_vi'; }
    show();
  }

  /* ---------- trình học bài ---------- */
  function lessonSteps(L) { return [{ t: 'intro' }].concat(L.steps, [{ t: 'mix' }, { t: 'wrap' }]); }
  function mixIds(L) {
    var own = {}; L.items.forEach(function (it) { own[it.fullId] = 1; });
    var ids = A.learnedIds().filter(function (id) { return !own[id] && A.ITEMS[id]; }); var t = A.today();
    ids.sort(function (a, b) { var da = A.rec(a).due <= t ? 0 : 1, db = A.rec(b).due <= t ? 0 : 1; return da - db || A.rec(a).due - A.rec(b).due; });
    return ids.slice(0, 3);
  }
  function startLesson(root, lid, nav) {
    var L = A.LESSONS[lid], ch = A.CH[L.chapter], steps = lessonSteps(L), lr = A.lessonRec(lid), idx = Math.min(lr.step || 0, steps.length - 1), mix = mixIds(L), visible = steps.length - (mix.length ? 0 : 1);
    setAltsFor(L.items);
    root.innerHTML = '<div class="player"><header class="phead"><button type="button" class="btn ghost" id="p-exit">' + ICON.back + '<span>Thoát và lưu</span></button><div class="ptitle"><span class="muted small">Chương ' + ch.id + ' · Bài ' + L.no + '/' + ch.content.lessons.length + '</span><strong>' + esc(L.title) + '</strong></div>' +
      '<div class="pspeed" role="group" aria-label="Tốc độ nghe"><button type="button" data-sp="normal">Tự nhiên</button><button type="button" data-sp="slow">Chậm vừa</button></div></header>' +
      '<div class="pprog" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-label="Tiến độ bài học"><i></i></div><p class="pstep muted small" id="p-step"></p><main id="stage" class="stage" tabindex="-1"></main>' +
      '<footer class="pbar"><button type="button" class="btn ghost" id="p-back">Quay lại</button><span class="spacer"></span><button type="button" class="link" id="p-skip" hidden></button><button type="button" class="btn primary" id="p-primary"></button></footer></div>';
    var bar = makeBar(root, function () { go(idx - 1, -1); });
    function speedUI() { $$('.pspeed button', root).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.sp === S().speed)); }); }
    $$('.pspeed button', root).forEach(function (b) { b.onclick = function () { S().speed = b.dataset.sp; A.save(); speedUI(); }; }); speedUI();
    $('#p-exit', root).onclick = function () { A.stopAudio(); A.save(); location.hash = '#/path/' + ch.id; };
    function mixSkip(i) { return steps[i].t === 'mix' && !mix.length; }
    function go(i, dir) {
      A.stopAudio(); dir = dir || 1; if (i < 0) i = 0; while (i < steps.length && mixSkip(i)) i += dir; if (i < 0) i = 0;
      if (i >= steps.length) { A.save(); location.hash = '#/path/' + ch.id; return; }
      idx = i; lr.step = i; lr.at = Date.now(); A.touchDay(); A.save();
      var pos = i - (i > steps.findIndex(function (s) { return s.t === 'mix'; }) && !mix.length ? 1 : 0);
      $('#p-step', root).textContent = 'Bước ' + (pos + 1) + '/' + visible; var pr = $('.pprog', root); pr.firstElementChild.style.width = Math.round(100 * pos / (visible - 1)) + '%'; pr.setAttribute('aria-valuenow', String(Math.round(100 * pos / (visible - 1))));
      bar.back(i > 0); bar.set({ primary: null, skip: null });
      var stage = $('#stage', root), host = document.createElement('section'); host.className = 'step'; stage.innerHTML = ''; stage.appendChild(host);
      renderStep(steps[i], host, i);
      window.scrollTo(0, 0); stage.focus({ preventScroll: true });
    }
    function ctlFor() { var c = { bar: bar.set, next: function () { go(idx + 1, 1); }, report: function () { } }; return c; }
    function stat(kind, ok, first) { lr.stats[kind][1]++; if (ok && first) lr.stats[kind][0]++; }
    function renderStep(s, host, i) {
      var ctl = ctlFor(), t = s.t, counted = false;
      function once(res, kind, fn) { // ghi nhận lần thử đầu tiên cho thống kê
        if (res.late || res.skipped) return; if (counted && !res.early) return; if (counted) return; counted = true; stat(kind, res.ok, res.first); if (fn) fn(); A.save();
      }
      if (t === 'intro') {
        host.innerHTML = (L.scene ? UI.figure('scene:' + L.scene, 'scene') : '') + '<h2 class="serif">' + esc(L.title) + '</h2><div class="goal"><span class="goal-k">Mục tiêu giao tiếp</span><p>' + esc(L.can) + '</p></div><p class="ctx">' + esc(L.ctx) + '</p><ul class="meta"><li>' + L.items.length + ' từ/cụm từ trọng tâm</li><li>Không cần học thuộc trước: bạn nghe/đọc để hiểu ý rồi mới học cách nói.</li><li>Bạn có thể thoát bất cứ lúc nào, tiến độ được lưu.</li></ul>';
        bar.set({ primary: { label: lr.step > 0 ? 'Tiếp tục bài học' : 'Bắt đầu bài học', fn: ctl.next }, skip: null });
      } else if (t === 'dialog') {
        var tid = 'tr' + i;
        host.innerHTML = '<h3>' + (s.gist ? 'Nghe hoặc đọc để hiểu ý' : 'Hội thoại') + '</h3><p class="muted small">Bấm vào một từ tiếng Anh để xem cách phát âm.</p><div class="row dlgctl">' + UI.meaningBtn('tr-btn') + '<button type="button" class="btn ghost" id="play-all">' + ICON.play + '<span>Nghe cả hội thoại</span></button></div><ol class="dlg">' + s.lines.map(function (l) {
          var say = l[3] || l[1];
          return '<li class="line"><span class="spk" style="background:' + spkColor(l[0]) + '" aria-hidden="true">' + esc(l[0].charAt(0)) + '</span><div class="bubble"><span class="who">' + esc(l[0]) + '</span><p lang="en" class="lk-text">' + Lookup.wrap(l[1]) + '</p><p class="vi" hidden>' + esc(l[2]) + '</p></div>' + A.abtn(l[1], { say: l[3], cls: 'sm' }) + '</li>';
        }).join('') + '</ol>' + (s.gist ? '<div class="gistbox"><p class="muted small">Hãy trả lời trước khi xem nghĩa tiếng Việt. Không cần hiểu từng từ.</p><div id="gist"></div></div>' : '');
        var tb = $('#tr-btn', host); tb.onclick = function () { var show = tb.getAttribute('aria-expanded') !== 'true'; tb.setAttribute('aria-expanded', String(show)); UI.meaningLabel(tb, show); $$('.vi', host).forEach(function (p) { p.hidden = !show; }); };
        var pa = $('#play-all', host), anyAud = s.lines.some(function (l) { return A.aAny(l[3] || l[1]); });
        if (!anyAud) pa.hidden = true; else pa.onclick = function () { var k = 0, stop = false; pa.disabled = true; (function nxt() { if (k >= s.lines.length || stop) { pa.disabled = false; return; } var l = s.lines[k++], b = $$('.line .abtn', host)[k - 1]; A.playAsync(l[3] || l[1], S().speed === 'slow', b).then(function () { setTimeout(nxt, 350); }); })(); };
        if (s.gist) UI.Choice({ prompt: s.gist.q, opts: [{ t: s.gist.correct, ok: true }].concat(s.gist.wrongs.map(function (w) { return { t: w, ok: false, why: 'Đọc lại hội thoại một lần nữa nhé. Bạn có thể bấm “Hiện nghĩa tiếng Việt” nếu cần.' }; })), why: s.gist.why, optLang: 'vi' }, $('#gist', host), { bar: ctl.bar, next: ctl.next, report: function (r) { once(r, 'gist'); } });
        else bar.set({ primary: { label: 'Tiếp tục', fn: ctl.next }, skip: null });
      } else if (t === 'phrases') {
        var its = s.ids.map(function (id) { return A.itemOf(id, L.chapter); }).filter(Boolean);
        host.innerHTML = '<h3>' + esc(s.title) + '</h3><p class="muted">Đây là những cách nói bạn sẽ dùng lại trong nhiệm vụ cuối chương. Nghe từng cụm, nhìn hình và nghĩ đến tình huống dùng nó.</p><div class="cards">' + its.map(function (it) {
          var isNew = it.chapter === L.chapter && it.lesson === L.id;
          return '<article class="pcard">' + UI.figure(it.img, 'card') + '<div class="pc-b"><p class="pc-en lk-text" lang="en">' + Lookup.wrap(it.en) + '</p><p class="pc-vi">' + esc(it.vi) + '</p>' + (it.note ? '<p class="pc-note">' + esc(it.note) + '</p>' : '') + A.abtn(it.en, { say: it.say, full: true }) + (isNew ? '' : '<span class="tag">Gặp lại từ bài trước</span>') + '</div></article>';
        }).join('') + '</div>';
        bar.set({ primary: { label: 'Đã xem, tiếp tục', fn: function () { its.forEach(function (it) { if (it.lesson === L.id) A.learnItem(it.fullId); }); A.save(); ctl.next(); } }, skip: null });
      } else if (t === 'choose') {
        var cfg = UI.choiceFromStep(s);
        UI.Choice(cfg, host, { bar: ctl.bar, next: ctl.next, report: function (r) { once(r, s.listen ? 'gist' : 'use'); } });
        if (!s.listen) { /* bài chọn thường tính vào “dùng đúng” */ }
      } else if (t === 'fill') {
        if (s.wrongs.length) UI.Choice({ prompt: 'Điền từ còn thiếu', sentence: s.s, img: s.img, opts: [{ t: s.ans, ok: true }].concat(s.wrongs.map(function (w) { return { t: w, ok: false }; })), why: s.why }, host, { bar: ctl.bar, next: ctl.next, report: function (r) { once(r, 'use'); } });
        else { var pr = s.s.split('___'); UI.Typed({ prompt: 'Gõ từ còn thiếu', pre: pr[0].trim(), post: (pr[1] || '').trim(), img: s.img, answers: [s.ans], why: s.why }, host, { bar: ctl.bar, next: ctl.next, report: function (r) { once(r, 'use'); } }); }
      } else if (t === 'order') UI.Order(s, host, { bar: ctl.bar, next: ctl.next, report: function (r) { once(r, 'use'); } });
      else if (t === 'match') UI.Match(s, host, { bar: ctl.bar, next: ctl.next, report: function (r) { once(r, 'use'); } });
      else if (t === 'produce') UI.Produce(s, host, { bar: ctl.bar, next: ctl.next, report: function (r) {
        if (r.ok && (s.uses || []).length) s.uses.forEach(function (u) { var it = A.itemOf(u, L.chapter); if (it && A.rec(it.fullId) && !s._used) A.useItem(it.fullId); }); if (r.ok) s._used = true;
        if (r.early || !counted) { if (!counted) { counted = true; lr.stats.prod[1]++; if (r.ok && r.first) lr.stats.prod[0]++; A.save(); } }
      } });
      else if (t === 'speak') {
        host.innerHTML = '<h3>' + esc(s.title) + '</h3><div class="notice" role="note"><strong>' + NOTICE + '</strong></div><ol class="howto"><li>Nghe câu mẫu.</li><li>Tự đọc to theo, bằng giọng của bạn.</li><li>Nghe lại và so sánh nhịp, chỗ nhấn.</li></ol><ul class="speaklist">' + s.lines.map(function (l) { return '<li><span class="sl-t lk-text" lang="en">' + Lookup.wrap(l) + '</span>' + A.abtn(l, { full: true }) + '</li>'; }).join('') + '</ul><label class="check"><input type="checkbox" id="spk-ok"><span>Mình đã đọc theo (không bắt buộc)</span></label>';
        bar.set({ primary: { label: 'Tiếp tục', fn: ctl.next }, skip: null });
      } else if (t === 'recallimg') {
        var ri = s.ids.map(function (id) { return A.itemOf(id, L.chapter); }).filter(function (it) { return it && it.img; });
        var qs = ri.map(function (it) { return { id: it.fullId, kind: 'recall', mode: 'recall', render: function (h, c) { UI.SelfRate({ img: it.img, en: it.en, vi: it.vi, say: it.say, prompt: 'Nhìn hình rồi tự nhớ cách nói trước khi xem đáp án.' }, h, c); } }; });
        host.innerHTML = '<h3>Tự nhớ lại từ hình</h3><div id="rq"></div>';
        runQueue($('#rq', host), ctl, qs, { label: 'Hình', tallyOnly: true, onFinish: function () { ctl.next(); } });
      } else if (t === 'panel') UI.Panel(s, host, { bar: ctl.bar, next: ctl.next, report: function (r) { if (r.gist) once(r, 'gist'); } });
      else if (t === 'mix') {
        host.innerHTML = '<h3>Gặp lại cụm từ cũ</h3><p class="muted">Những cụm từ bạn đã học trước đây quay lại trong tình huống mới. Việc nhớ lại này giúp bạn nhớ lâu hơn.</p><div id="mq"></div>';
        var mq = mix.map(function (id) { return makeQuestion(id); });
        runQueue($('#mq', host), ctl, mq, { label: 'Cụm cũ', requeue: false, onFinish: function () { ctl.next(); } });
      } else if (t === 'wrap') renderWrap(host, ctl);
    }
    function renderWrap(host, ctl) {
      var st = lr.stats, gp = A.pct(st.gist), pp = A.pct(st.use), pr = A.pct(st.prod);
      host.innerHTML = '<h2 class="serif">Hoàn thành bài học</h2><div class="goal done"><span class="goal-k">Mục tiêu của bài</span><p>' + esc(L.can) + '</p></div><h3>Cụm từ bạn vừa học</h3><div class="mini">' + L.items.map(function (it) { return '<div class="minicard">' + UI.figure(it.img, 'thumb') + '<span lang="en">' + esc(it.en) + '</span></div>'; }).join('') + '</div>' +
        '<p class="muted">Các cụm này sẽ quay lại để ôn theo lịch: ngày 1, 3, 7, 14, 30, 60 và điều chỉnh theo kết quả của bạn.</p><h3>Bạn thấy tự tin với mục tiêu này đến đâu?</h3><div class="conf" role="radiogroup" aria-label="Mức tự tin">' + [['1', 'Chưa tự tin'], ['2', 'Hơi lo'], ['3', 'Tạm ổn'], ['4', 'Khá tự tin'], ['5', 'Rất tự tin']].map(function (c) { return '<button type="button" role="radio" aria-checked="' + (lr.conf == c[0]) + '" data-c="' + c[0] + '"><b>' + c[0] + '</b><span>' + c[1] + '</span></button>'; }).join('') + '</div>' +
        '<label class="lbl" for="lnote">Ghi chú của bạn (lưu trong trình duyệt)</label><textarea id="lnote" rows="3" placeholder="Ví dụ: Mình hay nhầm 13 và 30.">' + esc(S().notes['lesson:' + lid] || '') + '</textarea><p class="muted small" id="wrap-hint"></p>';
      $$('.conf button', host).forEach(function (b) { b.onclick = function () { lr.conf = +b.dataset.c; $$('.conf button', host).forEach(function (x) { x.setAttribute('aria-checked', String(x === b)); }); A.save(); hint(); }; });
      $('#lnote', host).onchange = function (e) { S().notes['lesson:' + lid] = e.target.value; A.save(); };
      function hint() { var h = $('#wrap-hint', host); h.textContent = (lr.conf && lr.conf <= 2) ? 'Không sao. Bạn có thể học lại bài này hoặc ôn các cụm từ bằng mục “Ôn tập”. Chúng sẽ quay lại sớm hơn.' : ''; }
      hint();
      var isLast = L.no === ch.content.lessons.length;
      bar.set({ primary: { icon: ICON.done, label: isLast ? 'Hoàn thành bài và về chương' : 'Hoàn thành bài', fn: function () { lr.done = true; lr.doneAt = A.today(); lr.step = 0; A.touchDay(); A.save(); var nx = A.nextTarget(); var cur = A.SEQ.findIndex(function (x) { return x.kind === 'lesson' && x.id === lid; }); var nxt = A.SEQ[cur + 1]; if (nxt && nxt.chapter === ch.id && nxt.kind === 'lesson') location.hash = '#/lesson/' + nxt.id; else location.hash = '#/path/' + ch.id; } }, skip: null });
    }
    go(idx, 1);
  }

  /* ---------- nhiệm vụ cuối chương ---------- */
  function startTask(root, cid) {
    var ch = A.CH[cid], T = ch.content.task, rec = S().tasks[cid] || (S().tasks[cid] = { runs: [] });
    if (!rec.prog) rec.prog = { turn: 0, scores: [], replies: [], stage: 'intro' };
    var pg = rec.prog, nturns = T.turns.length;
    root.innerHTML = '<div class="player"><header class="phead"><button type="button" class="btn ghost" id="p-exit">' + ICON.back + '<span>Thoát và lưu</span></button><div class="ptitle"><span class="muted small">Chương ' + ch.id + ' · Nhiệm vụ cuối chương</span><strong>' + esc(T.title) + '</strong></div><div class="pspeed" role="group" aria-label="Tốc độ nghe"><button type="button" data-sp="normal">Tự nhiên</button><button type="button" data-sp="slow">Chậm vừa</button></div></header>' +
      '<div class="pprog" role="progressbar" aria-label="Tiến độ nhiệm vụ"><i></i></div><p class="pstep muted small" id="p-step"></p><main id="stage" class="stage" tabindex="-1"></main><footer class="pbar"><button type="button" class="btn ghost" id="p-back" hidden>Quay lại</button><span class="spacer"></span><button type="button" class="link" id="p-skip" hidden></button><button type="button" class="btn primary" id="p-primary"></button></footer></div>';
    var bar = makeBar(root, function () { }); bar.back(false);
    function speedUI() { $$('.pspeed button', root).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.sp === S().speed)); }); }
    $$('.pspeed button', root).forEach(function (b) { b.onclick = function () { S().speed = b.dataset.sp; A.save(); speedUI(); }; }); speedUI();
    $('#p-exit', root).onclick = function () { A.stopAudio(); rec.at = Date.now(); A.save(); location.hash = '#/path/' + cid; };
    var stage = $('#stage', root);
    function prog() { var tot = nturns + (T.produce ? 1 : 0), done = pg.stage === 'produce' ? nturns : pg.turn; $('#p-step', root).textContent = pg.stage === 'intro' ? 'Chuẩn bị' : pg.stage === 'finish' ? 'Hoàn thành' : (pg.stage === 'produce' ? 'Tự viết' : 'Lượt ' + (pg.turn + 1) + '/' + nturns); $('.pprog i', root).style.width = Math.round(100 * (pg.stage === 'finish' ? tot : done) / tot) + '%'; }
    function save() { rec.at = Date.now(); A.touchDay(); A.save(); }
    function profileHtml() { return T.profile ? '<div class="profile"><strong>Thẻ thông tin</strong><ul>' + T.profile.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul></div>' : ''; }
    function render() {
      prog(); A.stopAudio(); window.scrollTo(0, 0);
      if (pg.stage === 'intro') {
        stage.innerHTML = '<section class="step">' + (T.scene ? UI.figure('scene:' + T.scene, 'scene') : '') + '<h2 class="serif">' + esc(T.title) + '</h2><div class="goal"><span class="goal-k">Nhiệm vụ</span><p>' + esc(T.goal) + '</p></div><p class="ctx">' + esc(T.setup) + '</p>' + profileHtml() + '<ul class="meta"><li>Bạn chọn cách đáp lại từng lượt. Chọn chưa phù hợp thì thử lại, không bị trừ tiến độ.</li><li>Kết quả lần đầu giúp bạn biết cần luyện gì thêm.</li></ul></section>';
        bar.set({ primary: { icon: ICON.practice, label: pg.turn > 0 ? 'Tiếp tục nhiệm vụ' : 'Bắt đầu nhiệm vụ', fn: function () { pg.stage = pg.turn >= nturns ? (T.produce ? 'produce' : 'finish') : 'turns'; save(); render(); } }, skip: null });
      } else if (pg.stage === 'turns') renderTurn();
      else if (pg.stage === 'produce') renderProduce();
      else renderFinish();
    }
    function transcript(upto) {
      var h = '';
      for (var i = 0; i < upto; i++) {
        var tn = T.turns[i], desc = /^\(.*\)$/.test(tn.npc);
        h += desc ? '<p class="narr">' + esc(tn.npc.replace(/^\(|\)$/g, '')) + '</p>' : '<div class="chat npc"><span class="spk" style="background:' + spkColor('Anna') + '" aria-hidden="true">A</span><div class="cb"><span lang="en" class="lk-text">' + Lookup.wrap(tn.npc) + '</span></div></div>';
        if (pg.replies[i]) h += '<div class="chat me"><div class="cb"><span lang="en" class="lk-text">' + Lookup.wrap(pg.replies[i]) + '</span></div></div>';
      }
      return h;
    }
    function renderTurn() {
      var i = pg.turn, tn = T.turns[i], desc = /^\(.*\)$/.test(tn.npc), opts = A.shuf(tn.opts), sel = -1, tries = 0, firstScore = null, bad = {};
      stage.innerHTML = '<section class="step taskstep">' + (i === 0 ? (T.scene ? UI.figure('scene:' + T.scene, 'scene small') : '') + profileHtml() : '') + '<div class="transcript" aria-label="Cuộc trò chuyện">' + transcript(i) + '</div>' +
        '<div class="chat npc current">' + (desc ? '' : '<span class="spk" style="background:' + spkColor('Anna') + '" aria-hidden="true">A</span>') + '<div class="cb">' + (desc ? '<em>' + esc(tn.npc.replace(/^\(|\)$/g, '')) + '</em>' : '<span lang="en" class="lk-text">' + Lookup.wrap(tn.npc) + '</span>' + A.abtn(tn.npc, { cls: 'sm' })) + '<p class="muted small ctxvi">' + esc(tn.vi) + '</p></div></div><p class="q-prompt">Bạn đáp lại thế nào?</p><div class="opts" role="radiogroup" aria-label="Cách đáp lại">' +
        opts.map(function (o, k) { return '<button type="button" class="opt" role="radio" aria-checked="false" data-k="' + k + '"><span lang="en">' + esc(o[0]) + '</span><i class="mark"></i></button>'; }).join('') + '</div><div class="fb" role="status" aria-live="polite"></div></section>';
      var btns = $$('.opt', stage), host = stage;
      function prim() { var o = sel >= 0 ? opts[sel] : null; bar.set({ primary: { label: o && bad[sel] ? 'Chọn lại' : 'Gửi câu trả lời', disabled: sel < 0, fn: send }, skip: tries >= 2 ? { label: 'Xem gợi ý', fn: hintAns } : null }); }
      btns.forEach(function (b, k) { b.onclick = function () { if (bad[k] && b.disabled) return; sel = k; btns.forEach(function (x, j) { x.classList.toggle('sel', j === k); x.setAttribute('aria-checked', String(j === k)); }); UI.fb(host, '', '', ''); host.querySelector('.fb').className = 'fb'; host.querySelector('.fb').innerHTML = ''; prim(); }; });
      function accept(k) {
        pg.scores[i] = firstScore; pg.replies[i] = opts[k][0]; pg.turn = i + 1; save();
        bar.set({ primary: { label: pg.turn >= nturns ? (T.produce ? 'Sang phần tự viết' : 'Xem kết quả') : 'Lượt tiếp theo', fn: function () { pg.stage = pg.turn >= nturns ? (T.produce ? 'produce' : 'finish') : 'turns'; save(); render(); } }, skip: null });
        btns.forEach(function (b) { b.disabled = true; });
      }
      function send() {
        if (sel < 0) return; var o = opts[sel], b = btns[sel];
        if (firstScore === null) firstScore = o[1];
        if (o[1] === 2) { b.classList.add('ok'); b.querySelector('.mark').innerHTML = ICON.check; UI.fb(host, 'ok', 'Rất tốt!', esc(o[2])); accept(sel); }
        else if (o[1] === 1) {
          b.classList.add('mid'); b.querySelector('.mark').innerHTML = ICON.info; UI.fb(host, 'info', 'Được, nhưng có thể tự nhiên hơn.', esc(o[2]));
          bar.set({ primary: { label: 'Giữ câu này và tiếp tục', fn: function () { accept(sel); } }, skip: { label: 'Chọn lại', fn: function () { b.classList.remove('mid', 'sel'); b.querySelector('.mark').innerHTML = ''; sel = -1; tries++; UI.fb(host, '', '', ''); host.querySelector('.fb').className = 'fb'; host.querySelector('.fb').innerHTML = ''; prim(); } } });
        } else { tries++; bad[sel] = true; b.classList.remove('sel'); b.classList.add('bad'); b.disabled = true; b.querySelector('.mark').innerHTML = ICON.cross; UI.fb(host, 'no', 'Chưa phù hợp lúc này.', esc(o[2]) + ' Bạn thử lại với lựa chọn khác nhé.'); sel = -1; prim(); }
      }
      function hintAns() { var k = opts.findIndex(function (o) { return o[1] === 2; }); btns[k].classList.add('ok'); btns[k].querySelector('.mark').innerHTML = ICON.check; UI.fb(host, 'info', 'Gợi ý: cách nói tự nhiên nhất là', '<span lang="en">' + esc(opts[k][0]) + '</span>. ' + esc(opts[k][2])); sel = k; bar.set({ primary: { label: 'Dùng câu này và tiếp tục', fn: function () { accept(k); } }, skip: null }); }
      prim();
    }
    function renderProduce() {
      stage.innerHTML = '<section class="step"><div class="transcript">' + transcript(nturns) + '</div><div id="pq"></div></section>';
      UI.Produce(T.produce, $('#pq', stage), { bar: bar.set, next: function () { pg.stage = 'finish'; save(); render(); }, report: function (r) { if (r.early || !pg.prodDone) { if (!pg.prodDone) { pg.prodDone = true; pg.prodOk = !!(r.ok && r.first); } } if (r.ok) pg.prodPass = true; save(); } });
    }
    function renderFinish() {
      var sc = pg.scores.reduce(function (a, b) { return a + (b || 0); }, 0), mx = 2 * nturns, q = mx ? sc / mx : 1;
      var run = rec.runs.length && rec.runs[rec.runs.length - 1].fresh === pg.id ? rec.runs[rec.runs.length - 1] : null;
      if (!run) { pg.id = pg.id || Date.now(); run = { fresh: pg.id, day: A.today(), score: sc, max: mx, turns: nturns, prod: pg.prodPass ? 1 : 0, prodFirst: pg.prodOk ? 1 : 0, conf: null }; rec.runs.push(run); A.touchDay(); A.save(); }
      var firstRun = rec.runs[0], needMore = q < 0.7;
      var turnsTxt = T.minTurns ? '<p><strong>' + nturns + ' lượt nói</strong> ' + (nturns >= T.minTurns ? '— đạt mục tiêu duy trì ít nhất ' + T.minTurns + ' lượt.' : 'trong nhiệm vụ này (mục tiêu ' + T.minTurns + ' lượt).') + '</p>' : '';
      stage.innerHTML = '<section class="step"><h2 class="serif">Bạn đã hoàn thành nhiệm vụ</h2>' + turnsTxt + '<div class="resultcard"><p>Chọn đúng ngay lần đầu: <strong>' + pg.scores.filter(function (s) { return s === 2; }).length + '/' + nturns + '</strong> lượt</p>' + (T.produce ? '<p>Phần tự viết: <strong>' + (pg.prodPass ? 'đã đủ ý chính' : 'đã xem câu mẫu') + '</strong></p>' : '') + '</div>' +
        (needMore ? '<div class="suggest"><strong>Gợi ý luyện thêm</strong><p>Một vài lượt cần thử lại. Bạn có thể ôn các cụm từ của chương hoặc làm lại bài học trước khi thử nhiệm vụ lần nữa.</p><a class="btn" href="#/review/ch/' + cid + '">Ôn cụm từ của chương này</a></div>' : '<p class="muted">Bạn có thể làm lại nhiệm vụ này sau 7 và 30 ngày để xem mình nhớ và dùng được đến đâu.</p>') +
        '<h3>Tôi có thể…</h3><p class="muted small">Tự đánh giá: tick khi bạn thấy mình làm được.</p><ul class="cans">' + T.can.map(function (c, k) { var kk = 'ch:' + cid + ':' + k; return '<li><label class="check"><input type="checkbox" data-k="' + kk + '"' + (S().cans[kk] ? ' checked' : '') + '><span>' + esc(c) + '</span></label></li>'; }).join('') + '</ul>' +
        '<h3>Bạn thấy tự tin đến đâu?</h3><div class="conf" role="radiogroup" aria-label="Mức tự tin">' + [['1', 'Chưa tự tin'], ['2', 'Hơi lo'], ['3', 'Tạm ổn'], ['4', 'Khá tự tin'], ['5', 'Rất tự tin']].map(function (c) { return '<button type="button" role="radio" aria-checked="' + (run.conf == c[0]) + '" data-c="' + c[0] + '"><b>' + c[0] + '</b><span>' + c[1] + '</span></button>'; }).join('') + '</div></section>';
      $$('.cans input', stage).forEach(function (cb) { cb.onchange = function () { S().cans[cb.dataset.k] = cb.checked; A.save(); }; });
      $$('.conf button', stage).forEach(function (b) { b.onclick = function () { run.conf = +b.dataset.c; $$('.conf button', stage).forEach(function (x) { x.setAttribute('aria-checked', String(x === b)); }); A.save(); }; });
      pg.stage = 'finish'; save();
      bar.set({ primary: { label: 'Về chương ' + cid, fn: function () { delete rec.prog; A.save(); location.hash = '#/path/' + cid; } }, skip: null });
    }
    // nhiệm vụ đã hoàn thành rồi? cho làm lại
    if (pg.stage === 'finish') { pg.stage = 'intro'; pg.turn = 0; pg.scores = []; pg.replies = []; pg.prodDone = false; pg.prodPass = false; pg.id = null; }
    render();
  }

  /* ---------- phiên ôn tập ---------- */
  function startReview(root, spec) {
    var ids;
    if (spec.chapter) ids = A.learnedIds().filter(function (id) { return A.ITEMS[id] && A.ITEMS[id].chapter === spec.chapter; });
    else if (spec.extra) ids = A.shuf(A.learnedIds().filter(function (id) { return A.ITEMS[id]; })).slice(0, 8);
    else ids = A.dueIds(15).filter(function (id) { return A.ITEMS[id]; });
    ids = A.shuf(ids).slice(0, spec.chapter ? 10 : 15);
    root.innerHTML = '<div class="player"><header class="phead"><button type="button" class="btn ghost" id="p-exit">' + ICON.back + '<span>Dừng và lưu</span></button><div class="ptitle"><span class="muted small">' + (spec.chapter ? 'Ôn chương ' + spec.chapter : spec.extra ? 'Luyện thêm' : 'Ôn tập hôm nay') + '</span><strong>Ôn cụm từ</strong></div><div class="pspeed" role="group" aria-label="Tốc độ nghe"><button type="button" data-sp="normal">Tự nhiên</button><button type="button" data-sp="slow">Chậm vừa</button></div></header>' +
      '<div class="pprog" role="progressbar" aria-label="Tiến độ ôn tập"><i></i></div><p class="pstep muted small" id="p-step"></p><main id="stage" class="stage" tabindex="-1"></main><footer class="pbar"><button type="button" class="btn ghost" id="p-back" hidden>Quay lại</button><span class="spacer"></span><button type="button" class="link" id="p-skip" hidden></button><button type="button" class="btn primary" id="p-primary"></button></footer></div>';
    var bar = makeBar(root, function () { }); bar.back(false);
    function speedUI() { $$('.pspeed button', root).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.sp === S().speed)); }); }
    $$('.pspeed button', root).forEach(function (b) { b.onclick = function () { S().speed = b.dataset.sp; A.save(); speedUI(); }; }); speedUI();
    $('#p-exit', root).onclick = function () { A.stopAudio(); A.save(); location.hash = '#/review'; };
    var stage = $('#stage', root), host = document.createElement('section'); host.className = 'step'; stage.appendChild(host);
    var queue = ids.map(function (id) { return makeQuestion(id); }), done = 0, n0 = queue.length;
    if (!queue.length) { location.hash = '#/review'; return; }
    function upd() { $('#p-step', root).textContent = 'Đã làm ' + Math.min(done, n0) + '/' + n0; $('.pprog i', root).style.width = Math.round(100 * Math.min(done, n0) / n0) + '%'; }
    upd();
    runQueue(host, { bar: bar.set }, queue, {
      label: 'Thẻ', noProg: true, requeue: true, onResult: function () { done++; upd(); },
      onFinish: function (res) {
        var f = 0, s = 0, x = 0; res.forEach(function (r) { if (r.quality === 'fast') f++; else if (r.quality === 'slow') s++; else x++; });
        var nextDue = Object.keys(S().items).map(function (id) { return S().items[id].due; }).filter(function (d) { return d > A.today(); }).sort(function (a, b) { return a - b; })[0];
        host.innerHTML = '<h2 class="serif">Hoàn thành phiên ôn tập</h2><div class="resultcard"><p>Nhớ ngay: <strong>' + f + '</strong></p><p>Nhớ chậm: <strong>' + s + '</strong></p><p>Chưa nhớ: <strong>' + x + '</strong> ' + (x ? '(sẽ quay lại sớm hơn)' : '') + '</p></div><p class="muted">' + (nextDue ? 'Lần ôn tiếp theo: ' + A.relDay(nextDue) + '.' : 'Chưa có lần ôn nào được hẹn.') + ' Các cụm bạn nhớ nhanh sẽ cách xa hơn; cụm chưa nhớ sẽ trở lại sớm để bạn gặp lại trong câu khác.</p>';
        $('.pprog i', root).style.width = '100%'; $('#p-step', root).textContent = 'Hoàn thành';
        bar.set({ primary: { label: 'Về trang ôn tập', fn: function () { location.hash = '#/review'; } }, skip: null });
      }
    });
  }

  return { startLesson: startLesson, startTask: startTask, startReview: startReview, NOTICE: NOTICE };
})();
