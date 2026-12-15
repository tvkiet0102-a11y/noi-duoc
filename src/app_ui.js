/* Thành phần bài tập dùng chung: chọn đáp án, gõ, sắp xếp, nối, viết câu, tự đánh giá. */
var UI = (function () {
  'use strict';
  var A = App, esc = A.esc, ICON = A.ICON;

  function fb(host, kind, title, body) {
    var el = host.querySelector('.fb'); if (!el) return;
    el.className = 'fb ' + kind;
    el.innerHTML = '<span class="fbi">' + (kind === 'ok' ? ICON.check : kind === 'no' ? ICON.cross : ICON.info) + '</span><div><strong>' + title + '</strong>' + (body ? '<p>' + body + '</p>' : '') + '</div>';
  }
  function parseOpt(o) {
    var t = Array.isArray(o) ? o[0] : o, why = Array.isArray(o) ? o[1] : '';
    if (t.charAt(0) === '@') { var p = t.slice(1).split('|'); return { img: p[0], label: p[1] || '', why: why }; }
    return { t: t, why: why };
  }
  function listenBlock(text, show) {
    if (!text) return '';
    if (A.aAny(text)) return '<div class="listen">' + A.abtn(text, { full: true, label: 'câu cần nghe' }) + '<span class="hint">Bấm để nghe. Bạn có thể nghe lại bao nhiêu lần tùy ý.</span></div>';
    return '<div class="listen nolisten"><span class="noaudio">Chưa có audio</span><span>Nội dung cần nghe: <strong lang="en">' + esc(show || text) + '</strong></span></div>';
  }
  function figure(key, cls) {
    if (!key) return '';
    var s = Illus.svg(key);
    if (!s) return '<figure class="pic nopic ' + (cls || '') + '" role="img" aria-label="Chưa có hình minh họa cho nội dung này"><span class="nopic-in">' + A.ICON.image + '<small>Chưa có hình</small></span></figure>';
    return '<figure class="pic ' + (cls || '') + '" role="img" aria-label="' + esc(altOf(key)) + '">' + s + '</figure>';
  }
  var ALT = {}, ALTM = {};
  (A.ILLUS.images || []).forEach(function (e) { ALTM[e.key] = e.alt; });
  function altOf(key) { return ALTM[key] || ALT[key] || 'Hình minh họa'; }
  function setAlt(key, text) { if (key && !ALT[key]) ALT[key] = 'Hình minh họa: ' + text; }
  function meaningBtn(id, cls) { return '<button type="button" class="btn ' + (cls || 'ghost') + '" id="' + id + '" aria-expanded="false">' + A.ICON.meaning + '<span>Hiện nghĩa tiếng Việt</span></button>'; }
  function meaningLabel(btn, show) { btn.querySelector('span').textContent = show ? 'Ẩn nghĩa tiếng Việt' : 'Hiện nghĩa tiếng Việt'; }

  /* ---------- Chọn đáp án ---------- */
  // cfg: {prompt, sentence, img, listen, show, opts:[{t|img,label,ok,why}], why, hintMsg}
  function Choice(cfg, host, ctl) {
    var opts = A.shuf(cfg.opts), sel = -1, tries = 0, locked = false, t0 = Date.now(), wrongs = {}, reported = false;
    var imgOpts = opts.some(function (o) { return o.img; });
    function sentenceHtml(pick) { return cfg.sentence ? '<p class="sentence" lang="en">' + esc(cfg.sentence).replace('___', '<span class="blank">' + (pick ? esc(pick) : '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;') + '</span>') + '</p>' + (cfg.sentenceVi ? '<p class="muted small">' + esc(cfg.sentenceVi) + '</p>' : '') : ''; }
    host.innerHTML = '<div class="q">' + (cfg.prompt ? '<p class="q-prompt">' + esc(cfg.prompt) + '</p>' : '') + (cfg.img ? figure(cfg.img, 'big') : '') + listenBlock(cfg.listen, cfg.show) + '<div class="sentwrap">' + sentenceHtml() + '</div>' +
      '<div class="opts' + (imgOpts ? ' imgopts' : '') + '" role="radiogroup" aria-label="Các lựa chọn">' + opts.map(function (o, i) {
        return '<button type="button" class="opt" role="radio" aria-checked="false" data-i="' + i + '">' + (o.img ? figure(o.img, 'small') + '<span>' + esc(o.label || '') + '</span>' : '<span lang="' + (cfg.optLang || 'en') + '">' + esc(o.t) + '</span>') + '<i class="mark" aria-hidden="true"></i></button>';
      }).join('') + '</div><div class="fb" role="status" aria-live="polite"></div></div>';
    var btns = A.$$('.opt', host);
    function setPrimary() {
      if (locked) { ctl.bar({ primary: { label: 'Tiếp tục', fn: ctl.next }, skip: null }); return; }
      ctl.bar({ primary: { label: sel >= 0 && wrongs[sel] ? 'Thử lại' : 'Kiểm tra', disabled: sel < 0, fn: check }, skip: { label: tries >= 2 ? 'Xem đáp án' : 'Bỏ qua câu này', fn: tries >= 2 ? reveal : skip } });
    }
    function choose(i) {
      if (locked || wrongs[i]) return; sel = i;
      btns.forEach(function (b, k) { b.setAttribute('aria-checked', k === i ? 'true' : 'false'); b.classList.toggle('sel', k === i); });
      var o = opts[i]; if (cfg.sentence) host.querySelector('.sentwrap').innerHTML = sentenceHtml(o.t);
      host.querySelector('.fb').className = 'fb'; host.querySelector('.fb').innerHTML = '';
      setPrimary();
    }
    btns.forEach(function (b, i) { b.addEventListener('click', function () { choose(i); }); });
    function report(res) { if (!reported) { reported = true; res.ms = Date.now() - t0; res.tries = tries; ctl.report(res); } }
    function check() {
      if (sel < 0 || locked) return; var o = opts[sel], b = btns[sel];
      if (o.ok) {
        locked = true; b.classList.add('ok'); b.querySelector('.mark').innerHTML = ICON.check;
        btns.forEach(function (x) { x.disabled = true; });
        fb(host, 'ok', 'Chính xác!', cfg.why ? esc(cfg.why) : '');
        report({ ok: true, first: tries === 0 });
      } else {
        tries++; wrongs[sel] = true; b.classList.remove('sel'); b.classList.add('bad'); b.disabled = true; b.setAttribute('aria-checked', 'false'); b.querySelector('.mark').innerHTML = ICON.cross;
        fb(host, 'no', 'Chưa đúng, bạn thử lại nhé.', o.why ? esc(o.why) : (cfg.hintMsg ? esc(cfg.hintMsg) : (o.t ? '“' + esc(o.t) + '” chưa khớp với tình huống trong đề. ' : '') + 'Đọc (hoặc nghe) lại tình huống rồi chọn lại. Sau lần thử thứ hai, bạn có thể xem đáp án và lý do.'));
        sel = -1; if (cfg.sentence) host.querySelector('.sentwrap').innerHTML = sentenceHtml();
        report({ ok: false, first: false, partial: true }); reported = false; // chỉ ghi nhận lỗi đầu tiên
        if (tries === 1) { cfg._failed = true; }
      }
      setPrimary();
    }
    function reveal() {
      locked = true; opts.forEach(function (o, i) { if (o.ok) { btns[i].classList.add('ok'); btns[i].querySelector('.mark').innerHTML = ICON.check; } btns[i].disabled = true; });
      var right = opts.filter(function (o) { return o.ok; })[0];
      fb(host, 'info', 'Đáp án là: ' + esc(right.t || right.label), cfg.why ? esc(cfg.why) : '');
      reported = false; report({ ok: false, first: false, revealed: true }); setPrimary();
    }
    function skip() {
      locked = true; btns.forEach(function (x) { x.disabled = true; });
      fb(host, 'info', 'Đã bỏ qua câu này.', 'Bạn có thể quay lại ôn sau. Không có điểm trừ.');
      ctl.report({ skipped: true, ok: false, first: false }); setPrimary();
    }
    setPrimary();
  }
  // đổi Choice sao cho "lần sai đầu tiên" được ghi nhận đúng một lần
  function ChoiceWrap(cfg, host, ctl) {
    var firstWrongSent = false, resolved = false;
    var inner = { bar: ctl.bar, next: ctl.next, report: function (r) {
      if (r.partial) { if (!firstWrongSent) { firstWrongSent = true; ctl.report({ ok: false, first: false, ms: r.ms, tries: r.tries, early: true }); } return; }
      if (resolved) return; resolved = true;
      if (r.skipped) { ctl.report(r); return; }
      if (r.ok && firstWrongSent) ctl.report({ ok: true, first: false, retried: true, ms: r.ms, tries: r.tries, late: true });
      else ctl.report(r);
    } };
    Choice(cfg, host, inner);
  }
  function choiceFromStep(s) {
    var opts = [{ t: s.correct, ok: true }].concat(s.wrongs.map(function (w) { var p = parseOpt(w); p.ok = false; return p; }));
    var c = parseOpt(s.correct); c.ok = true; opts[0] = c;
    return { prompt: s.q, img: s.img, listen: s.listen, show: s.show, opts: opts, why: s.why, optLang: /^[A-Za-z’'“”!?., -]+$/.test(s.correct) ? 'en' : 'vi' };
  }

  /* ---------- Gõ đáp án ---------- */
  // cfg: {prompt, pre, post, answers[], why, img, hint, sentence}
  function Typed(cfg, host, ctl) {
    var tries = 0, locked = false, t0 = Date.now(), first = true;
    var inline = cfg.pre != null;
    host.innerHTML = '<div class="q">' + (cfg.prompt ? '<p class="q-prompt">' + esc(cfg.prompt) + '</p>' : '') + (cfg.img ? figure(cfg.img, 'big') : '') +
      (inline ? '<p class="sentence" lang="en">' + esc(cfg.pre) + ' <input type="text" class="blankin" aria-label="Từ còn thiếu" autocomplete="off" autocapitalize="off" spellcheck="false" size="10"> ' + esc(cfg.post || '') + '</p>' : '<input type="text" class="textin" aria-label="Câu trả lời của bạn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ câu tiếng Anh">') +
      (cfg.sub ? '<p class="muted small">' + esc(cfg.sub) + '</p>' : '') + '<div class="fb" role="status" aria-live="polite"></div></div>';
    var inp = host.querySelector('input');
    function ok(v) { var n = A.norm(v); return cfg.answers.some(function (a) { return A.norm(a) === n; }); }
    function setPrimary() {
      if (locked) { ctl.bar({ primary: { label: 'Tiếp tục', fn: ctl.next }, skip: null }); return; }
      ctl.bar({ primary: { label: tries > 0 ? 'Kiểm tra lại' : 'Kiểm tra', disabled: !inp.value.trim(), fn: check }, skip: { label: tries >= 2 ? 'Xem đáp án' : 'Bỏ qua câu này', fn: tries >= 2 ? reveal : skip } });
    }
    inp.addEventListener('input', setPrimary);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter' && inp.value.trim() && !locked) { e.preventDefault(); check(); } });
    function check() {
      var v = inp.value; if (!v.trim() || locked) return;
      if (ok(v)) {
        locked = true; inp.readOnly = true; inp.classList.add('ok');
        fb(host, 'ok', 'Chính xác!', cfg.why ? esc(cfg.why) : '');
        ctl.report({ ok: true, first: tries === 0, ms: Date.now() - t0, tries: tries });
      } else {
        tries++; if (first) { first = false; ctl.report({ ok: false, first: false, early: true, ms: Date.now() - t0, tries: tries }); }
        inp.classList.add('bad');
        fb(host, 'no', 'Chưa đúng, bạn thử lại nhé.', cfg.hint ? esc(cfg.hint) : 'Kiểm tra chính tả và dấu nháy (ví dụ I’m). Câu bạn gõ vẫn còn ở ô nhập để sửa.');
        inp.focus();
      }
      setPrimary();
    }
    function reveal() { locked = true; inp.readOnly = true; fb(host, 'info', 'Đáp án: ' + esc(cfg.answers[0]), cfg.why ? esc(cfg.why) : ''); ctl.report({ ok: false, first: false, revealed: true }); setPrimary(); }
    function skip() { locked = true; inp.readOnly = true; fb(host, 'info', 'Đã bỏ qua câu này.', 'Đáp án: ' + esc(cfg.answers[0])); ctl.report({ skipped: true, ok: false, first: false }); setPrimary(); }
    setPrimary();
  }

  /* ---------- Sắp xếp ---------- */
  function Order(s, host, ctl) {
    var lines = !!s.lines, target = lines ? s.lines.map(function (l) { return l[0] + ': ' + l[1]; }) : s.en.split(/\s+/);
    var toks = target.map(function (t, i) { return { t: t, i: i }; });
    var extra = s.extra || [];
    var bank = A.shuf(toks.concat(extra.map(function (t, k) { return { t: t, i: -1 - k }; })));
    var ans = [], tries = 0, locked = false, firstSent = false;
    host.innerHTML = '<div class="q"><p class="q-prompt">' + esc(s.vi) + '</p>' + (lines ? '' : '<p class="muted small">Chạm vào các từ theo đúng thứ tự để ghép thành câu.</p>') +
      '<div class="answer' + (lines ? ' lines' : '') + '" aria-label="Câu bạn đang ghép" aria-live="polite"></div><div class="bank' + (lines ? ' lines' : '') + '" aria-label="Các mảnh để chọn"></div><div class="fb" role="status" aria-live="polite"></div></div>';
    var ansEl = host.querySelector('.answer'), bankEl = host.querySelector('.bank');
    function draw() {
      ansEl.innerHTML = ans.length ? ans.map(function (t, k) { return '<button type="button" class="tok placed" data-k="' + k + '" aria-label="Bỏ ' + esc(t.t) + ' ra">' + esc(t.t) + '</button>'; }).join('') : '<span class="muted small">Câu của bạn sẽ hiện ở đây</span>';
      bankEl.innerHTML = bank.map(function (t, k) { return '<button type="button" class="tok" data-k="' + k + '">' + esc(t.t) + '</button>'; }).join('');
      A.$$('.tok.placed', ansEl).forEach(function (b) { b.onclick = function () { if (locked) return; bank.push(ans.splice(+b.dataset.k, 1)[0]); draw(); setPrimary(); }; });
      A.$$('.tok', bankEl).forEach(function (b) { b.onclick = function () { if (locked) return; ans.push(bank.splice(+b.dataset.k, 1)[0]); draw(); setPrimary(); }; });
    }
    function setPrimary() {
      if (locked) { ctl.bar({ primary: { label: 'Tiếp tục', fn: ctl.next }, skip: null }); return; }
      ctl.bar({ primary: { label: 'Kiểm tra', disabled: ans.length === 0, fn: check }, skip: { label: tries >= 2 ? 'Xem đáp án' : 'Bỏ qua câu này', fn: tries >= 2 ? reveal : skip } });
    }
    function check() {
      var good = ans.length === target.length && ans.every(function (t, k) { return A.norm(t.t) === A.norm(target[k]); });
      if (good) { locked = true; fb(host, 'ok', 'Chính xác!', s.why ? esc(s.why) : ''); ctl.report({ ok: true, first: tries === 0, tries: tries }); }
      else { tries++; if (!firstSent) { firstSent = true; ctl.report({ ok: false, first: false, early: true }); } fb(host, 'no', 'Chưa đúng thứ tự, bạn thử lại nhé.', 'Chạm vào mảnh đã đặt để bỏ ra rồi sắp xếp lại. Các mảnh bạn đã chọn vẫn được giữ nguyên.'); }
      setPrimary();
    }
    function reveal() { locked = true; fb(host, 'info', 'Thứ tự đúng:', '<span lang="en">' + esc(target.join(lines ? ' → ' : ' ')) + '</span>'); ctl.report({ ok: false, first: false, revealed: true }); setPrimary(); }
    function skip() { locked = true; fb(host, 'info', 'Đã bỏ qua.', 'Thứ tự đúng: ' + esc(target.join(lines ? ' → ' : ' '))); ctl.report({ skipped: true, ok: false, first: false }); setPrimary(); }
    draw(); setPrimary();
  }

  /* ---------- Nối ---------- */
  function Match(s, host, ctl) {
    var L = s.pairs.map(function (p, i) { return { i: i, v: p[0], isImg: !!(Illus.svg(p[0])) }; });
    var Rr = A.shuf(s.pairs.map(function (p, i) { return { i: i, v: p[1] }; }));
    var selL = -1, done = {}, mistakes = 0, count = 0;
    host.innerHTML = '<div class="q"><p class="q-prompt">' + esc(s.title) + '</p><p class="muted small">Chạm vào một mục bên trái, rồi chạm vào mục bên phải phù hợp.</p><div class="match"><div class="mcol" data-side="l">' +
      L.map(function (l) { return '<button type="button" class="mcell" data-i="' + l.i + '">' + (l.isImg ? figure(l.v, 'small') : '<span>' + esc(l.v) + '</span>') + '<i class="mark"></i></button>'; }).join('') + '</div><div class="mcol" data-side="r">' +
      Rr.map(function (r) { return '<button type="button" class="mcell" data-i="' + r.i + '"><span lang="en">' + esc(r.v) + '</span><i class="mark"></i></button>'; }).join('') + '</div></div><div class="fb" role="status" aria-live="polite"></div></div>';
    var cl = A.$$('[data-side=l] .mcell', host), cr = A.$$('[data-side=r] .mcell', host);
    function setPrimary() { var fin = count === L.length; ctl.bar({ primary: { label: fin ? 'Tiếp tục' : 'Chọn cặp phù hợp', disabled: !fin, fn: ctl.next }, skip: fin ? null : { label: 'Bỏ qua câu này', fn: skip } }); }
    cl.forEach(function (b) { b.addEventListener('click', function () { if (done[b.dataset.i]) return; selL = +b.dataset.i; cl.forEach(function (x) { x.classList.toggle('sel', x === b); }); host.querySelector('.fb').className = 'fb'; host.querySelector('.fb').innerHTML = ''; }); });
    cr.forEach(function (b) {
      b.addEventListener('click', function () {
        if (done[b.dataset.i] || selL < 0) { if (selL < 0 && !done[b.dataset.i]) fb(host, 'info', 'Hãy chọn một mục bên trái trước.', ''); return; }
        if (+b.dataset.i === selL) {
          done[selL] = true; count++; [cl[selL], b].forEach(function (x) { x.classList.remove('sel'); x.classList.add('ok'); x.disabled = true; x.querySelector('.mark').innerHTML = ICON.check; });
          selL = -1; fb(host, 'ok', count === L.length ? 'Đã nối đúng tất cả!' : 'Khớp rồi!', '');
          if (count === L.length) ctl.report({ ok: true, first: mistakes === 0, mistakes: mistakes });
        } else { mistakes++; b.classList.add('bad'); setTimeout(function () { b.classList.remove('bad'); }, 600); fb(host, 'no', 'Chưa khớp, bạn thử mục khác nhé.', ''); }
        setPrimary();
      });
    });
    function skip() { ctl.report({ skipped: true, ok: false, first: false }); ctl.next(); }
    setPrimary();
  }

  /* ---------- Viết câu ---------- */
  var PRIV_RE = /điện thoại|địa chỉ|ngày sinh|sinh nhật|tuổi|sống ở|thông tin của bạn|bạn thật sự|tên của bạn|đánh vần tên/i;   // bài tự viết có thể khiến người học nhập thông tin cá nhân
  function Produce(s, host, ctl) {
    var tries = 0, passed = false, revealed = false;
    host.innerHTML = '<div class="q"><p class="q-prompt">' + esc(s.prompt) + '</p><label class="sr" for="prod-in">Câu trả lời bằng tiếng Anh</label><textarea id="prod-in" class="prod" rows="3" lang="en" placeholder="Viết câu của bạn bằng tiếng Anh" autocomplete="off" autocapitalize="sentences" spellcheck="false"></textarea>' +
      '' + (PRIV_RE.test(s.prompt) ? '<p class="privacy small" role="note"><strong>Dùng thông tin giả lập.</strong> Hãy bịa số điện thoại, địa chỉ và ngày sinh để luyện; đừng nhập thông tin thật của bạn.</p>' : '') + '<p class="muted small">Ứng dụng kiểm tra từ khóa và cấu trúc cơ bản, không phải chấm bằng AI. Bạn viết theo cách của mình cũng được.</p><div class="fb" role="status" aria-live="polite"></div><div class="modelbox" hidden></div></div>';
    var ta = host.querySelector('textarea');
    function setPrimary() {
      if (passed || revealed) { ctl.bar({ primary: { label: 'Tiếp tục', fn: ctl.next }, skip: null }); return; }
      ctl.bar({ primary: { label: tries ? 'Kiểm tra lại' : 'Kiểm tra', disabled: !ta.value.trim(), fn: check }, skip: { label: 'Xem câu mẫu và tiếp tục', fn: showModel } });
    }
    ta.addEventListener('input', setPrimary);
    function modelHtml() { return '<div class="model"><strong>Một cách nói tự nhiên:</strong><p lang="en" class="modeltext lk-text">' + Lookup.wrap(s.model) + '</p>' + A.abtn(s.model, { full: true, label: 'câu mẫu' }) + (s.tip ? '<p class="muted small">' + esc(s.tip) + '</p>' : '') + '</div>'; }
    function check() {
      var v = ta.value.trim(); if (!v) return; tries++;
      var vn = v.replace(/[’‘]/g, "'");   // bàn phím điện thoại hay tự đổi ' thành ’
      var fails = s.checks.filter(function (c) { return !c[0].test(vn); });
      if (s.minSentences && A.sentCount(v) < s.minSentences) fails.push([null, 'Hãy viết ít nhất ' + s.minSentences + ' câu (mỗi câu kết thúc bằng dấu chấm).']);
      if (!fails.length) {
        passed = true; ta.readOnly = true; fb(host, 'ok', 'Rất tốt! Câu của bạn có đủ ý cần thiết.', s.tip ? esc(s.tip) : '');
        var mb = host.querySelector('.modelbox'); mb.hidden = false; mb.innerHTML = modelHtml();
        ctl.report({ ok: true, first: tries === 1, tries: tries });
      } else {
        fb(host, 'info', 'Gần được rồi. Bạn thử bổ sung nhé:', '<ul class="fblist">' + fails.map(function (f) { return '<li>' + esc(f[1]) + '</li>'; }).join('') + '</ul>Câu bạn viết vẫn còn nguyên để sửa.');
        if (tries === 1) ctl.report({ ok: false, first: false, early: true });
      }
      setPrimary();
    }
    function showModel() {
      revealed = true; var mb = host.querySelector('.modelbox'); mb.hidden = false; mb.innerHTML = modelHtml();
      fb(host, 'info', 'Đây là câu mẫu để bạn tham khảo.', 'Bạn có thể đọc theo, rồi tự viết lại bằng lời của mình.'); ctl.report({ ok: false, first: false, revealed: true }); setPrimary();
    }
    setPrimary();
  }

  /* ---------- Tự nhớ lại từ hình ---------- */
  function SelfRate(cfg, host, ctl) {
    var shown = false, rated = false, t0 = Date.now();
    host.innerHTML = '<div class="q"><p class="q-prompt">' + esc(cfg.prompt || 'Nhìn hình và tự nhớ lại cách nói. Chưa xem đáp án vội.') + '</p>' + figure(cfg.img, 'big') + '<div class="reveal" hidden><p class="answer-en lk-text" lang="en">' + Lookup.wrap(cfg.en) + '</p><p class="muted">' + esc(cfg.vi) + '</p>' + A.abtn(cfg.say || cfg.en, { full: true, label: cfg.en }) +
      '<p class="q-prompt small">Bạn đã nhớ ra chưa?</p><div class="rate" role="group" aria-label="Đánh giá mức nhớ"><button type="button" class="btn" data-r="fast">Nhớ ngay</button><button type="button" class="btn" data-r="slow">Nhớ chậm</button><button type="button" class="btn" data-r="fail">Chưa nhớ</button></div></div><div class="fb" role="status" aria-live="polite"></div></div>';
    function setPrimary() { if (rated) ctl.bar({ primary: { label: 'Tiếp tục', fn: ctl.next }, skip: null }); else if (shown) ctl.bar({ primary: { label: 'Chọn mức nhớ của bạn', disabled: true, fn: null }, skip: null }); else ctl.bar({ primary: { label: 'Xem đáp án', fn: show }, skip: null }); }
    function show() { shown = true; host.querySelector('.reveal').hidden = false; setPrimary(); host.querySelector('.rate button').focus(); }
    A.$$('.rate button', host).forEach(function (b) {
      b.addEventListener('click', function () {
        if (rated) return; rated = true; var r = b.dataset.r; A.$$('.rate button', host).forEach(function (x) { x.disabled = true; x.classList.toggle('chosen', x === b); });
        fb(host, r === 'fail' ? 'info' : 'ok', r === 'fast' ? 'Tuyệt! Cụm này sẽ được ôn thưa hơn.' : r === 'slow' ? 'Ổn rồi. Cụm này sẽ gặp lại sớm hơn một chút.' : 'Không sao, cụm này sẽ quay lại sớm hơn để bạn gặp lại.', '');
        ctl.report({ ok: r !== 'fail', first: r === 'fast', quality: r, ms: Date.now() - t0 }); setPrimary();
      });
    });
    setPrimary();
  }

  /* ---------- Bảng tra cứu có audio ---------- */
  function playBtn(text, label, big) { return A.aAny(text) ? '<button type="button" class="chip' + (big ? ' big' : '') + '" data-audio="' + esc(text) + '" data-follow="1" aria-label="Nghe: ' + esc(label || text) + '">' + label + '</button>' : '<span class="chip off" title="Chưa có audio">' + label + '</span>'; }
  function Panel(s, host, ctl) {
    var k = s.kind, h = '';
    if (k === 'alphabet') {
      h = '<h3>Bảng chữ cái tiếng Anh</h3><p class="muted">Bấm vào từng chữ để nghe <strong>tên chữ cái</strong>. Tên chữ cái là cách ta đánh vần (ví dụ “bee”), còn âm trong từ có thể khác (từ <em>bag</em> bắt đầu bằng âm /b/).</p><div class="grid26">' +
        PANELS.alphabet.map(function (a) { var key = 'letter:' + a[0]; return A.aAny(key) ? '<button type="button" class="letter" data-audio="' + esc(key) + '" data-follow="1" aria-label="Chữ ' + a[0] + ', đọc là ' + a[1] + '"><b>' + a[0] + '</b><small>' + a[1] + '</small></button>' : '<span class="letter off"><b>' + a[0] + '</b><small>' + a[1] + '</small></span>'; }).join('') + '</div>' + (PANELS.alphabet.some(function (a) { return !A.aAny('letter:' + a[0]); }) ? '<p class="hint"><span class="noaudio">Chưa có audio</span> Một số chữ chưa có file audio.</p>' : '');
    } else if (k === 'sounds') {
      h = '<h3>Tên chữ cái khác âm trong từ</h3><p class="muted">Nghe tên chữ cái, rồi nghe từ có chứa âm đó. Tên chữ cái và âm trong từ là hai thứ khác nhau, nên bạn chưa cần học hết bảng IPA.</p><div class="soundgrid">' + s.pairs.map(function (p) {
        return '<div class="soundcard">' + figure(p[2], 'small') + '<div class="sc-l"><b>' + p[0] + '</b>' + playBtn('letter:' + p[0], 'tên chữ') + '</div><div class="sc-w" lang="en">' + p[1] + ' ' + playBtn(p[1], 'nghe từ') + '</div></div>';
      }).join('') + '</div>';
    } else if (k === 'numbers') {
      h = '<h3>Số đếm</h3><p class="muted">Bấm để nghe. Chú ý các cặp dễ nhầm: <strong>13 / 30</strong>, <strong>14 / 40</strong>, <strong>15 / 50</strong>… Số có đuôi <em>-teen</em> nhấn ở cuối, số có đuôi <em>-ty</em> nhấn ở đầu.</p><div class="grid26 nums">' +
        PANELS.numbers.map(function (n) { return A.aAny(n[1]) ? '<button type="button" class="letter" data-audio="' + esc(n[1]) + '" data-follow="1" aria-label="' + n[0] + ', đọc là ' + n[1] + '"><b>' + n[0] + '</b><small>' + n[1] + '</small></button>' : '<span class="letter off"><b>' + n[0] + '</b><small>' + n[1] + '</small></span>'; }).join('') + '</div>' + '<p class="muted small">Số hai chữ số: hai chục + đơn vị, nối bằng gạch (twenty-five = 25).</p>';
    } else if (k === 'days') {
      h = '<h3>Các thứ trong tuần</h3><div class="grid26 days">' + PANELS.days.map(function (d) { return A.aAny(d[0]) ? '<button type="button" class="letter wide" data-audio="' + d[0] + '" data-follow="1" aria-label="' + d[0] + ', ' + d[1] + '"><b>' + d[0] + '</b><small>' + d[1] + '</small></button>' : '<span class="letter wide off"><b>' + d[0] + '</b><small>' + d[1] + '</small></span>'; }).join('') + '</div>';
    } else if (k === 'months') {
      h = '<h3>Các tháng và số thứ tự</h3><p class="muted">Nói ngày bằng số thứ tự: <em>May fifth</em> (ngày 5 tháng 5).</p><div class="grid26 days">' + PANELS.months.map(function (d) { return A.aAny(d[0]) ? '<button type="button" class="letter wide" data-audio="' + d[0] + '" data-follow="1" aria-label="' + d[0] + ', ' + d[1] + '"><b>' + d[0] + '</b><small>' + d[1] + '</small></button>' : '<span class="letter wide off"><b>' + d[0] + '</b><small>' + d[1] + '</small></span>'; }).join('') + '</div>' +
        '<h4>Số thứ tự</h4><div class="grid26">' + PANELS.ordinals.map(function (d) { return A.aAny(d[1]) ? '<button type="button" class="letter" data-audio="' + d[1] + '" data-follow="1" aria-label="' + d[0] + ', đọc là ' + d[1] + '"><b>' + d[0] + '</b><small>' + d[1] + '</small></button>' : '<span class="letter off"><b>' + d[0] + '</b><small>' + d[1] + '</small></span>'; }).join('') + '</div>';
    } else if (k === 'poss') {
      h = '<h3>Đại từ và tính từ sở hữu</h3><p class="muted">Tính từ sở hữu đứng trước danh từ: <em>my bag, her name</em>.</p><table class="ptable"><thead><tr><th>Đại từ</th><th>Sở hữu</th><th>Ví dụ</th></tr></thead><tbody>' + PANELS.poss.map(function (p) { return '<tr><td lang="en">' + p[0] + '</td><td lang="en"><strong>' + p[1] + '</strong></td><td><span lang="en">' + p[2] + '</span> ' + playBtn(p[2], 'Nghe') + '<br><small class="muted">' + p[3] + '</small></td></tr>'; }).join('') + '</tbody></table>';
    } else if (k === 'read') {
      h = '<h3>' + esc(s.title) + '</h3><div class="readbox lk-text" lang="en"><p>' + Lookup.wrap(s.text) + '</p></div><div class="row">' + A.abtn(s.text, { full: true, label: s.title }) + '' + meaningBtn('tr-toggle') + '</div><p class="muted tr" hidden>' + esc(s.vi) + '</p><div class="gist"></div>';
    }
    host.innerHTML = '<div class="q panel">' + h + '</div>';
    if (k === 'read') {
      var tb = host.querySelector('#tr-toggle'); tb.addEventListener('click', function () { var t = host.querySelector('.tr'); t.hidden = !t.hidden; tb.setAttribute('aria-expanded', String(!t.hidden)); meaningLabel(tb, !t.hidden); });
      if (s.gist) { var gh = host.querySelector('.gist'); ChoiceWrap({ prompt: s.gist.q, opts: [{ t: s.gist.correct, ok: true }].concat(s.gist.wrongs.map(function (w) { return { t: w, ok: false }; })), why: s.gist.why, optLang: 'vi' }, gh, { bar: ctl.bar, next: ctl.next, report: function (r) { ctl.report(Object.assign({ gist: true }, r)); } }); return; }
    }
    ctl.bar({ primary: { label: 'Tiếp tục', fn: ctl.next }, skip: null });
  }

  return { Choice: ChoiceWrap, choiceFromStep: choiceFromStep, Typed: Typed, Order: Order, Match: Match, Produce: Produce, SelfRate: SelfRate, Panel: Panel, fb: fb, figure: figure, meaningBtn: meaningBtn, meaningLabel: meaningLabel, setAlt: setAlt, listenBlock: listenBlock, parseOpt: parseOpt, playBtn: playBtn };
})();
