/* Tra cứu từ: bấm một từ tiếng Anh để xem nghĩa, IPA, các nhịp và nghe từng nhịp hoặc cả từ.
   Dữ liệu: window.PRON_DATA (data/pronunciation.json). Mỗi nhịp có text (hiển thị), ipa, say (chữ để bộ đọc phát âm) và vị trí trọng âm của từ.
   Ứng dụng không nhận diện giọng nói và không chấm điểm phát âm. */
var Lookup = (function () {
  'use strict';
  var A = App, esc = A.esc, P = A.PRON, F = A.PRON_FILES;
  var WORD_RE = /[A-Za-z]+(?:['’][A-Za-z]+)*/g;

  /* bọc từng từ tiếng Anh thành vùng bấm được (span có bàn phím) */
  function wrap(text) {
    var out = '', last = 0, m; WORD_RE.lastIndex = 0;
    while ((m = WORD_RE.exec(text))) {
      out += esc(text.slice(last, m.index));
      out += '<span class="w" role="button" tabindex="0" data-w="' + esc(m[0]) + '" aria-haspopup="dialog" aria-label="Tra cứu từ ' + esc(m[0]) + '">' + esc(m[0]) + '</span>';
      last = m.index + m[0].length;
    }
    return out + esc(text.slice(last));
  }
  function keyOf(w) { return String(w).toLowerCase().replace(/’/g, "'"); }
  function has(path) { return !!(path && F[path]); }
  function ipaOf(e) {
    var out = '', one = e.syllables.length === 1;
    e.syllables.forEach(function (s, i) { var m = one ? '' : i === e.stress ? 'ˈ' : i === e.secondary_stress ? 'ˌ' : ''; out += (i && !m ? '.' : '') + m + s.ipa; });
    return '/' + out + '/';
  }
  function viFromItems(k) {
    var best = null; Object.keys(A.ITEMS).forEach(function (id) { var it = A.ITEMS[id]; if (!best && keyOf(it.en.replace(/[.!?,]/g, '')) === k) best = it.vi; });
    return best;
  }
  /* tạo phần tử bằng DOM để thuộc tính luôn đúng, không bị tách bởi dấu cách hoặc dấu câu */
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { if (attrs[k] != null && attrs[k] !== false) n.setAttribute(k, attrs[k] === true ? '' : String(attrs[k])); });
    (kids || []).forEach(function (c) { if (c == null) return; n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }

  /* ---------- đọc bằng SpeechSynthesis ---------- */
  var SPEECH = !!(window.speechSynthesis && window.SpeechSynthesisUtterance), utTk = 0, activeEl = null, safety = null;
  function speechUsable() {
    if (!SPEECH) return false;
    try { var vs = window.speechSynthesis.getVoices(); if (vs && vs.length && !vs.some(function (v) { return /^en/i.test(v.lang); })) return false; } catch (e) { /* bỏ qua */ }
    return true;
  }
  function unmark() { clearTimeout(safety); if (activeEl) { activeEl.classList.remove('speaking'); activeEl.removeAttribute('aria-pressed'); } activeEl = null; }
  A.onStop(function () { utTk++; unmark(); });
  function speakText(text, elm) {
    A.stopAudio(); var tk = ++utTk; status('');
    var u = new window.SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = A.state.speed === 'slow' ? 0.6 : 1;
    try { var vs = window.speechSynthesis.getVoices(), v = vs.filter(function (x) { return x.lang === 'en-US'; })[0] || vs.filter(function (x) { return /^en/i.test(x.lang); })[0]; if (v) u.voice = v; } catch (e) { /* bỏ qua */ }
    activeEl = elm; elm.classList.add('speaking'); elm.setAttribute('aria-pressed', 'true');
    u.onend = function () { if (tk === utTk) unmark(); };
    u.onerror = function (ev) { if (tk !== utTk) return; unmark(); if (!ev || (ev.error !== 'canceled' && ev.error !== 'interrupted')) status('Không đọc được. Bạn thử lại nhé.'); };
    safety = setTimeout(function () { if (tk === utTk) unmark(); }, 9000);
    window.speechSynthesis.speak(u);
  }
  function playWholeKokoro(path, elm) {   // audio mẫu có sẵn: phát file thật
    A.stopAudio(); status('');
    elm.classList.add('speaking'); elm.setAttribute('aria-pressed', 'true');
    A.playUrl(path, null).then(function (r) { elm.classList.remove('speaking'); elm.removeAttribute('aria-pressed'); if (!r.ok && r.reason === 'error') status('Không đọc được. Bạn thử lại nhé.'); });
  }

  /* ---------- thẻ ---------- */
  var card = el('div', { id: 'lk', 'class': 'lk', role: 'dialog', 'aria-modal': 'false', tabindex: '-1', hidden: true });
  document.body.appendChild(card);
  var anchor = null, opener = null;
  function mobile() { return window.matchMedia && window.matchMedia('(max-width: 760px)').matches; }
  function status(msg) { var s = card.querySelector('.lk-status'); if (s) s.textContent = msg || ''; }

  function render(surface) {
    var k = keyOf(surface), e = P.words[k], viName = !!(e && e.kind === 'vi-name');
    var vi = e ? e.vi : viFromItems(k);
    var showSyl = !!(e && !viName && (e.data_check === 'cross-checked' || e.data_check === 'espeak-derived') && e.syllables && e.syllables.length);
    var n = showSyl ? e.syllables.length : 0, mono = n === 1, sayOK = speechUsable();
    card.textContent = '';
    /* 1. từ và nghĩa */
    var head = el('div', { 'class': 'lk-h' }, [el('div', {}, [
      el('h2', { id: 'lk-t', 'class': 'serif lk-w', lang: 'en' }, [e ? e.word : surface]),
      showSyl ? el('p', { 'class': 'lk-meta' }, [el('span', { lang: 'en' }, [ipaOf(e)]), ' · Giọng Anh-Mỹ']) : null,
      vi ? el('p', { 'class': 'lk-vi' }, [vi]) : null
    ]), (function () { var x = el('button', { type: 'button', 'class': 'lk-x', 'aria-label': 'Đóng thẻ tra cứu' }); x.innerHTML = A.ICON.cross; return x; })()]);
    card.appendChild(head);
    card.setAttribute('aria-labelledby', 'lk-t');

    var skipped = [];   // nhịp chưa có nội dung đọc khớp IPA
    if (viName) {
      card.appendChild(el('p', { 'class': 'lk-n' }, ['Tên riêng tiếng Việt, đọc theo tiếng Việt.']));
    } else if (!e) {
      card.appendChild(el('p', { 'class': 'lk-none', role: 'note' }, ['Từ này chưa có hướng dẫn phát âm chi tiết.']));
      card.appendChild(el('p', { 'class': 'lk-n' }, ['Chưa có trong dữ liệu học tập; cần bổ sung nghĩa và cách chia nhịp.']));
    } else if (!showSyl) {
      card.appendChild(el('p', { 'class': 'lk-none', role: 'note' }, ['Từ này chưa có hướng dẫn chia nhịp đã được kiểm tra.']));
    } else {
      /* 2. các phần của từ: mỗi phần là một nút riêng; phần thiếu chữ đọc hoặc bị cờ lệch IPA thì không bấm được (nét đứt + nhãn) */
      var list = el('ul', { 'class': 'syls', 'aria-label': 'Các phần của từ ' + e.word });
      e.syllables.forEach(function (s, i) {
        var st = mono ? '' : i === e.stress ? 'primary' : i === e.secondary_stress ? 'secondary' : '';
        var mark = st === 'primary' ? 'ˈ' : st === 'secondary' ? 'ˌ' : '';
        var ok = sayOK && !mono && !!s.say && s.say_check !== 'flagged';
        if (!mono && (!ok)) skipped.push(s.text);
        var tag = st === 'primary' ? 'trọng âm' : ok || mono ? '' : 'chưa có âm riêng';
        var inner = [el('span', { 'class': 'syl-t', lang: 'en' }, [mark + s.text]), el('span', { 'class': 'syl-i', lang: 'en' }, ['/' + s.ipa + '/']), el('span', { 'class': 'syl-m' }, [tag])];
        var node;
        if (ok) {
          var sp = el('span', { 'class': 'syl-ic', 'aria-hidden': 'true' }); sp.innerHTML = A.ICON.play;
          inner.unshift(sp); inner.push(el('span', { 'class': 'syl-now', 'aria-hidden': 'true' }, ['Đang đọc']));
          node = el('button', { type: 'button', 'class': 'syl ' + st, 'data-i': i, 'data-say': s.say, 'aria-label': 'Nghe phần ' + s.text + (st === 'primary' ? ', trọng âm chính' : '') }, inner);
        } else node = el('span', { 'class': 'syl ' + (mono ? 'info ' : 'static ') + st, 'data-i': i }, inner);
        list.appendChild(el('li', {}, [node]));
      });
      card.appendChild(list);
    }
    /* 3. nút nghe cả từ: nút thật, vùng bấm lớn. Ưu tiên audio mẫu khi file thật sự có; nếu không thì đọc bằng bộ đọc của trình duyệt; nếu cả hai đều không có thì nút bị khóa */
    if (!viName) {
      var au = e && e.audio, slow = A.state.speed === 'slow';
      var kp = au ? ((slow && has(au.word_slow)) ? au.word_slow : (has(au.word) ? au.word : null)) : null;
      var theWord = e ? e.word : surface;
      var lbl = function () {
        var ic = el('span', { 'class': 'lk-ic', 'aria-hidden': 'true' }); ic.innerHTML = A.ICON.play;
        return [ic, el('span', { 'class': 'lk-l-off' }, ['Nghe cả từ']), el('span', { 'class': 'lk-l-on', 'aria-hidden': 'true' }, ['Đang đọc · nhấn để dừng'])];
      };
      var whole;
      if (kp) whole = el('button', { type: 'button', 'class': 'lk-listen', 'data-kokoro': kp, 'aria-label': 'Nghe cả từ ' + theWord }, lbl());
      else if (sayOK) whole = el('button', { type: 'button', 'class': 'lk-listen', 'data-whole': e ? (e.say || e.word) : surface, 'aria-label': 'Nghe cả từ ' + theWord }, lbl());
      else whole = el('button', { type: 'button', 'class': 'lk-listen', disabled: true, 'aria-label': 'Nghe cả từ ' + theWord + ' (chưa có âm thanh)' }, lbl());
      card.appendChild(el('p', { 'class': 'lk-act' }, [whole]));
      if (whole.disabled) card.appendChild(el('p', { 'class': 'lk-n', role: 'note' }, ['Chưa có audio cho từ này' + (SPEECH ? '.' : ', và trình duyệt này không đọc được.')]));
    }
    /* 4. hướng dẫn phát âm: một dòng ngắn, đặt dưới cùng, không cạnh tranh với nội dung học */
    if (showSyl) {
      var gt = mono ? 'Từ này chỉ có một phần. Nhấn “Nghe cả từ” để nghe.'
        : !sayOK ? 'Trình duyệt này không đọc riêng từng phần. Dùng “Nghe cả từ”.'
        : skipped.length ? 'Nhấn vào từng phần để nghe cách phát âm. Phần nét đứt chưa có âm riêng, hãy dùng “Nghe cả từ”.'
        : 'Nhấn vào từng phần để nghe cách phát âm.';
      card.appendChild(el('section', { 'class': 'lk-guide', 'aria-labelledby': 'lk-gh' }, [el('h3', { id: 'lk-gh', 'class': 'lk-gh' }, ['Hướng dẫn phát âm']), el('p', { 'class': 'lk-gt' }, [gt])]));
    }
    card.appendChild(el('p', { 'class': 'lk-status', role: 'status', 'aria-live': 'polite' }));
    var foot = 'Bạn tự nghe và tự luyện; ứng dụng không chấm điểm phát âm.';
    if (showSyl && e.data_check === 'espeak-derived') foot = 'Phiên âm tham khảo, chưa đối chiếu từ điển' + (!mono && e.syllables.some(function (s) { return s.say_source; }) ? '; âm từng phần do máy đề xuất, chưa có người nghe lại' : '') + '. Ứng dụng không chấm điểm phát âm.';
    card.appendChild(el('p', { 'class': 'lk-foot' }, [foot]));
  }

  /* ---------- mở / đóng / định vị ---------- */
  function rectOf(a) { return a && a.getBoundingClientRect ? a.getBoundingClientRect() : { left: 0, right: 0, top: 0, bottom: 0, width: 0, height: 0 }; }
  function place() {
    if (card.hidden) return;
    var vw = document.documentElement.clientWidth, vh = window.innerHeight, r = rectOf(anchor);
    if (mobile()) {   // bottom sheet; cuộn trang để từ được chọn vẫn nhìn thấy phía trên
      card.style.left = card.style.top = ''; card.style.maxHeight = Math.round(vh * 0.62) + 'px';
      var h = card.offsetHeight; document.documentElement.style.setProperty('--lkh', h + 'px'); document.body.classList.add('lk-open');
      var limit = vh - h - 12;
      if (r.bottom > limit) window.scrollBy(0, r.bottom - limit + 16); else if (r.top < 8) window.scrollBy(0, r.top - 16);
      return;
    }
    document.body.classList.remove('lk-open');
    var gap = 10, edge = 8; card.style.maxHeight = (vh - 2 * edge) + 'px';
    var w = card.offsetWidth, h2 = card.offsetHeight, left, top;
    if (vw - r.right - gap - edge >= w) left = r.right + gap;              // ưu tiên bên phải từ
    else if (r.left - gap - edge >= w) left = r.left - gap - w;            // rồi bên trái
    else left = Math.max(edge, Math.min(r.left + r.width / 2 - w / 2, vw - w - edge));
    if (left === r.right + gap || left === r.left - gap - w) top = Math.min(Math.max(edge, r.top - 12), vh - h2 - edge);   // cạnh từ, canh theo dòng
    else if (vh - r.bottom - gap - edge >= h2) top = r.bottom + gap;       // bên dưới nếu đủ chỗ
    else if (r.top - gap - edge >= h2) top = r.top - gap - h2;             // hoặc bên trên
    else top = Math.max(edge, vh - h2 - edge);                              // hết chỗ: dán sát đáy, thẻ tự cuộn bên trong
    card.style.left = Math.round(left) + 'px'; card.style.top = Math.round(top) + 'px';
  }
  function open(surface, a, viaKeyboard) {
    if (!surface) return;
    opener = a && a.nodeType === 1 && a.classList.contains('w') ? a : null; anchor = a;
    A.stopAudio(); render(surface); card.hidden = false; card.classList.toggle('sheet', mobile()); place();
    card.focus({ preventScroll: true });
  }
  function close(returnFocus) {
    if (card.hidden) return; A.stopAudio();
    card.hidden = true; card.textContent = ''; document.body.classList.remove('lk-open'); document.documentElement.style.removeProperty('--lkh');
    if (returnFocus && opener && document.body.contains(opener)) opener.focus({ preventScroll: true });
    anchor = null;
  }

  card.addEventListener('click', function (e) {
    if (e.target.closest('.lk-x')) { close(true); return; }
    var syl = e.target.closest('button.syl');
    if (syl) { if (syl.classList.contains('speaking')) { A.stopAudio(); return; } speakText(syl.getAttribute('data-say'), syl); return; }
    var wb = e.target.closest('[data-whole]');
    if (wb) { if (wb.classList.contains('speaking')) { A.stopAudio(); return; } speakText(wb.getAttribute('data-whole'), wb); return; }
    var kb = e.target.closest('[data-kokoro]');
    if (kb) { if (kb.classList.contains('speaking')) { A.stopAudio(); return; } playWholeKokoro(kb.getAttribute('data-kokoro'), kb); }
  });
  document.addEventListener('click', function (e) {
    var w = e.target.closest && e.target.closest('.w');
    if (w) { e.preventDefault(); open(w.getAttribute('data-w'), w, false); return; }
    if (!card.hidden && !card.contains(e.target)) close(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !card.hidden) { e.preventDefault(); close(true); return; }
    var w = e.target && e.target.classList && e.target.classList.contains('w') ? e.target : null;
    if (w && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(w.getAttribute('data-w'), w, true); }
  });
  /* chọn một từ bằng chuột hoặc chạm giữ trên màn hình */
  function onSelect() {
    var s = window.getSelection(); if (!s || s.isCollapsed || !s.rangeCount) return;
    var t = s.toString().trim(); if (t.length > 25 || !/^[A-Za-z]+(?:['’-][A-Za-z]+)*$/.test(t)) return;
    var n = s.anchorNode, node = n && (n.nodeType === 1 ? n : n.parentElement); if (!node) return;
    if (node.closest('#lk, button, input, textarea, select, a, .opt, .tok, .w, [contenteditable]')) return;
    if (!node.closest('[lang=en], .lk-text')) return;
    open(t.replace(/-/g, ''), s.getRangeAt(0), false);
  }
  document.addEventListener('mouseup', function () { setTimeout(onSelect, 10); });
  document.addEventListener('touchend', function () { setTimeout(onSelect, 450); });
  window.addEventListener('resize', function () { place(); });
  window.addEventListener('scroll', function () { if (!card.hidden && !mobile()) place(); }, { passive: true });
  window.addEventListener('hashchange', function () { close(false); });

  return { wrap: wrap, open: open, close: close, has: has, ipaOf: ipaOf, keyOf: keyOf };
})();
