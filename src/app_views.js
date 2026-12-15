/* Các màn hình chính và bộ định tuyến (hash). */
(function () {
  'use strict';
  var A = App, S = function () { return A.state; }, esc = A.esc, ICON = A.ICON, $ = A.$, $$ = A.$$;
  var app = $('#app'), nav = $('#nav'), topbar = $('#topbar');
  var NAVS = [['home', 'Tổng quan', '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>'], ['path', 'Lộ trình', '<path d="M5 19c0-6 14-4 14-10M5 19a2 2 0 1 0 0 .01M19 9a2 2 0 1 0 0 .01"/>'], ['vocab', 'Từ vựng', '<path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM8 4v13"/>'], ['review', 'Ôn tập', '<path d="M20 12a8 8 0 1 1-3-6.2M20 4v5h-5"/>'], ['progress', 'Tiến độ', '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>']];
  nav.innerHTML = NAVS.map(function (n) { return '<a href="#/' + n[0] + '" data-nav="' + n[0] + '"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + n[2] + '</svg><span>' + n[1] + '</span></a>'; }).join('');

  var LV_COLOR = { mint: 'var(--mint)', plum: 'var(--plum)', gold: 'var(--gold)', blue: '#4a73b5', rose: '#c25a46', ink: '#5a5170' };
  function lvColor(lv) { return LV_COLOR[lv.color] || 'var(--plum)'; }
  function link(href, label, cls) { return '<a class="btn ' + (cls || '') + '" href="' + href + '">' + label + '</a>'; }
  function hrefOf(t) { return t.kind === 'lesson' ? '#/lesson/' + t.id : '#/task/' + t.id; }
  function titleOf(t) { return t.kind === 'lesson' ? A.LESSONS[t.id].title : 'Nhiệm vụ cuối chương: ' + A.CH[t.id].content.task.title; }
  function ring(p, label) { var r = 26, c = 2 * Math.PI * r; return '<svg class="ring" viewBox="0 0 64 64" role="img" aria-label="' + esc(label) + '"><circle cx="32" cy="32" r="26" fill="none" stroke="var(--line)" stroke-width="6"/><circle cx="32" cy="32" r="26" fill="none" stroke="var(--mint)" stroke-width="6" stroke-linecap="round" stroke-dasharray="' + (c * p / 100).toFixed(1) + ' ' + c.toFixed(1) + '" transform="rotate(-90 32 32)"/><text x="32" y="37" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor">' + p + '%</text></svg>'; }
  function chProgress(c) { var cs = A.chapterStats(c.id); if (!c.content) return 0; var t = cs.lessonsTotal + 1, d = cs.lessonsDone + (cs.runs ? 1 : 0); return Math.round(100 * d / t); }
  function status(c) { if (!c.content) return ['plan', 'Đang lên kế hoạch']; var p = chProgress(c); return p === 100 ? ['done', 'Đã hoàn thành'] : p > 0 || (S().lessons[c.id + '.1'] && S().lessons[c.id + '.1'].step) ? ['doing', 'Đang học'] : ['ready', 'Sẵn sàng học']; }
  function badge(st) { return '<span class="badge ' + st[0] + '">' + (st[0] === 'done' ? ICON.check : '') + st[1] + '</span>'; }

  function lvStat(lv) {
    var real = lv.chapters.filter(function (c) { return c.content; }), done = real.filter(function (c) { return chProgress(c) === 100; }).length;
    var avg = real.length ? Math.round(real.reduce(function (n, c) { return n + chProgress(c); }, 0) / real.length) : 0;
    return { real: real, done: done, avg: avg, plan: lv.chapters.length - real.length };
  }
  function curLevel() { var t = A.inProgress() || A.nextTarget(); return t ? A.CH[t.chapter].level : LEVELS[0]; }
  function firstOpen(c) {   // bài đầu tiên chưa xong của chương (hoặc nhiệm vụ cuối nếu bài đã xong hết)
    if (!c.content) return null;
    for (var i = 0; i < c.content.lessons.length; i++) { var l = c.content.lessons[i], r = S().lessons[l.id]; if (!(r && r.done)) return { kind: 'lesson', id: l.id, chapter: c.id, started: !!(r && r.step > 0) }; }
    var tr = S().tasks[c.id] && S().tasks[c.id].runs && S().tasks[c.id].runs.length; return tr ? null : { kind: 'task', id: c.id, chapter: c.id, started: false };
  }
  function setTitle(t) { document.title = t + ' · Nói được'; }
  function render(html, o) {
    o = o || {}; app.innerHTML = html; app.className = o.cls || ''; document.body.classList.toggle('playing', !!o.player);
    app.focus({ preventScroll: true }); window.scrollTo(0, 0);
  }
  function setNav(k) { $$('#nav a').forEach(function (a) { var on = a.dataset.nav === k; if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }); }

  /* ---------- Tổng quan ---------- */
  function home() {
    setTitle('Tổng quan'); setNav('home'); var st = S(), nt = A.nextTarget(), ip = A.inProgress(), due = A.dueIds().length, started = Object.keys(st.items).length > 0 || Object.keys(st.lessons).length > 0;
    var primary;
    if (ip) primary = { href: hrefOf(ip), label: 'Tiếp tục: ' + esc(titleOf(ip)), sub: 'Bạn dừng ở giữa chừng. Tiến độ đã được lưu.' };
    else if (due >= 1 && started) primary = { href: '#/review', label: 'Ôn ' + Math.min(due, 15) + ' cụm từ hôm nay', sub: 'Khoảng ' + Math.max(2, Math.round(Math.min(due, 15) * 0.4)) + ' phút.' };
    else if (nt) primary = { href: hrefOf(nt), label: started ? 'Học tiếp: ' + esc(titleOf(nt)) : 'Bắt đầu bài đầu tiên', sub: started ? '' : 'Bắt đầu từ A0, không cần làm bài kiểm tra đầu vào.' };
    else primary = { href: '#/progress', label: 'Xem tiến độ của bạn', sub: 'Bạn đã học hết nội dung có sẵn trong bản thử.' };
    var cur = nt ? A.CH[nt.chapter] : A.CH['0.1'];
    var nAll = LEVELS.reduce(function (n, lv) { return n + lv.chapters.length; }, 0), nReal = A.REAL.length;
    var h = '<div class="home"><section class="hero"><div class="hero-t"><p class="eyebrow">' + (started ? 'Chương ' + cur.id + ' · ' + esc(cur.title) : 'Nói được · Tiếng Anh để giao tiếp thật') + '</p><h1 class="serif">' + (started ? 'Chào mừng bạn quay lại' : 'Học tiếng Anh từ những việc bạn làm được') + '</h1><p class="lead">' + (started ? 'Mỗi lần học chỉ vài phút. Dừng lúc nào cũng được, mọi thứ đều được lưu.' : 'Mỗi bài bắt đầu bằng một tình huống thật. Bạn nghe hiểu trước, rồi mới học cách nói. Không cần kiến thức nền.') + '</p>' +
      '<a class="btn primary big" href="' + primary.href + '">' + primary.label + '</a>' + (primary.sub ? '<p class="muted small">' + primary.sub + '</p>' : '') + '</div><div class="hero-i">' + UI.figure('scene:' + ((cur.content && A.LESSONS[cur.id + '.1'].scene) || 'club'), 'scene') + '</div></section>';
    var lessonsDone = Object.keys(st.lessons).filter(function (k) { return st.lessons[k].done; }).length, totalLessons = Object.keys(A.LESSONS).length, cl = curLevel();
    h += '<section class="daybox" aria-label="Hôm nay"><div class="tcol"><h2 class="h-s">Hôm nay</h2><p class="tbig">' + (due ? '<strong>' + due + '</strong> cụm từ đến hạn ôn' : 'Chưa có cụm từ đến hạn ôn') + '</p>' + (due ? link('#/review', 'Vào ôn tập', 'sm') : '<p class="muted small">Khi có cụm từ đến hạn, bạn sẽ thấy ở đây.</p>') + retakeHtml() + '</div>' +
      '<div class="tcol"><h2 class="h-s">Mục tiêu hiện tại</h2><p class="goalline">' + esc(cur.can) + '</p><p class="muted small">Chương ' + cur.id + ' · ' + esc(cur.title) + '</p>' + (cur.content ? '<div class="bar" role="img" aria-label="Tiến độ chương ' + chProgress(cur) + '%"><i style="width:' + chProgress(cur) + '%"></i></div><p class="muted small">' + chProgress(cur) + '% chương · ' + lessonsDone + '/' + totalLessons + ' bài toàn lộ trình</p>' : '') + '</div></section>';
    h += '<section class="mypath" aria-labelledby="mp-h"><div class="mp-head"><h2 id="mp-h" class="h-s">Lộ trình của bạn</h2>' + link('#/path', 'Xem toàn bộ lộ trình', 'quiet') + '</div><ul class="lvt-grid">' + LEVELS.map(function (lv) {
      var x = lvStat(lv), isCur = lv.id === cl.id, first = x.real.filter(function (c) { return chProgress(c) < 100; })[0] || x.real[0];
      var info = !x.real.length ? 'Kế hoạch' : x.done === x.real.length ? 'Đã xong' : 'Xong ' + x.done + '/' + x.real.length + ' chương';
      return '<li class="lvt' + (isCur ? ' cur' : '') + '" style="--c:' + lvColor(lv) + '"><a href="' + (first ? '#/path/' + first.id : '#/path') + '"' + (isCur ? ' aria-current="step"' : '') + '><span class="lvt-top"><span class="lvid">' + lv.id + '</span>' + (isCur ? '<span class="here">Đang ở đây</span>' : '') + '</span><strong>' + esc(lv.name) + '</strong>' + (x.real.length ? '<span class="bar sm" role="img" aria-label="' + x.avg + '%"><i style="width:' + x.avg + '%"></i></span>' : '') + '<span class="small muted">' + info + (x.plan && x.real.length ? ' · ' + x.plan + ' kế hoạch' : '') + '</span></a></li>';
    }).join('') + '</ul><p class="muted small">Lộ trình có ' + nAll + ' chương từ A0 đến C1' + (nAll > nReal ? '; mới học được ' + nReal + ' chương, còn ' + (nAll - nReal) + ' chương là kế hoạch' : ', mọi chương đều đã có bài học') + '. Mục tiêu cuối là giao tiếp tự tin ở mức gần C1, không hứa hẹn đạt chứng chỉ.</p></section>';
    if (!A.storageOK()) h += '<p class="notice warn" role="alert">Trình duyệt không cho lưu dữ liệu, nên tiến độ chỉ giữ trong lúc trang đang mở.</p>';
    render(h + '</div>'); }
  function retakeHtml() {
    var out = [], t = A.today(); Object.keys(S().tasks).forEach(function (cid) { var rs = S().tasks[cid].runs || []; if (!rs.length || !A.CH[cid]) return; var first = rs[0], age = t - first.day, has7 = rs.some(function (r) { return r.day - first.day >= 7; }), has30 = rs.some(function (r) { return r.day - first.day >= 30; });
      if (age >= 30 && !has30) out.push([cid, '30']); else if (age >= 7 && !has7) out.push([cid, '7']); });
    return out.length ? '<div class="retake"><strong>Thử lại nhiệm vụ</strong>' + out.map(function (o) { return '<p class="small">Đã ' + o[1] + ' ngày kể từ lần đầu làm “' + esc(A.CH[o[0]].content.task.title) + '”. ' + '<a href="#/task/' + o[0] + '">Làm lại để xem mình nhớ được gì</a>.</p>'; }).join('') + '</div>' : '';
  }

  /* ---------- Lộ trình ---------- */
  function chRow(c, lv) {
    var st = status(c), p = chProgress(c), tx = { plan: 'Kế hoạch', ready: '', doing: 'Đang học', done: 'Đã xong' }[st[0]];   // chương “có bài học” là trạng thái mặc định nên không dán nhãn
    return '<li><a class="chcard ' + st[0] + '" href="#/path/' + c.id + '"><span class="chnum" style="--c:' + lvColor(lv) + '">' + c.id + '</span><span class="chb"><strong>' + esc(c.title) + '</strong><span class="small muted">' + esc(c.can) + '</span>' + (c.content && p > 0 ? '<span class="bar sm" role="img" aria-label="Tiến độ chương ' + p + '%"><i style="width:' + p + '%"></i></span>' : '') + '</span>' + (tx ? '<span class="chs ' + st[0] + '">' + (st[0] === 'done' ? ICON.check : '') + tx + '</span>' : '') + '</a></li>';
  }
  function path() {
    setTitle('Lộ trình'); setNav('path'); var nAll = LEVELS.reduce(function (n, lv) { return n + lv.chapters.length; }, 0), nReal = A.REAL.length, nt = A.inProgress() || A.nextTarget();
    var h = '<div class="page"><header class="ph"><h1 class="serif">Lộ trình A0 → C1</h1><p class="lead">Lộ trình dự kiến có ' + nAll + ' chương. <strong>Hiện học được ' + nReal + ' chương.</strong> ' + (nAll > nReal ? (nAll - nReal) + ' chương còn lại là kế hoạch, chưa có bài học nên chưa bấm vào học được.' : 'Mọi chương đều đã có 5 bài và một nhiệm vụ cuối.') + '</p>' +
      (nt ? '<p class="nextstep">' + link(hrefOf(nt), (A.inProgress() ? 'Tiếp tục: ' : 'Bài tiếp theo: ') + esc(titleOf(nt)), 'primary') + '</p>' : '<p class="muted">Bạn đã học hết nội dung có sẵn trong bản thử. Các chương mới sẽ được thêm sau.</p>') + '</header>';
    var cl = curLevel(); h += '<p class="pathtools"><button type="button" class="btn quiet" id="lv-all" aria-pressed="false">Mở tất cả cấp độ</button></p>';
    LEVELS.forEach(function (lv) {
      var x = lvStat(lv), real = x.real, plan = lv.chapters.filter(function (c) { return !c.content; }), isCur = lv.id === cl.id;
      var info = !real.length ? 'Kế hoạch, chưa có bài học' : x.done === real.length ? 'Đã xong cả ' + real.length + ' chương' : 'Xong ' + x.done + '/' + real.length + ' chương';
      h += '<details class="levelbox" id="lv-' + lv.id + '"' + (isCur ? ' open' : '') + ' style="--c:' + lvColor(lv) + '"><summary><span class="lvid">' + lv.id + '</span><span class="lvs-t"><h2 class="serif">' + esc(lv.name) + '</h2><span class="small muted">' + esc(lv.sub) + ' · ' + info + (plan.length && real.length ? ' · ' + plan.length + ' kế hoạch' : '') + '</span></span>' + (isCur ? '<span class="here">Đang ở đây</span>' : '') + (real.length ? '<span class="bar sm lvs-b" role="img" aria-label="' + x.avg + '%"><i style="width:' + x.avg + '%"></i></span>' : '') + '</summary>';
      if (real.length) h += '<ul class="chlist">' + real.map(function (c) { return chRow(c, lv); }).join('') + '</ul>';
      if (plan.length) h += '<details class="planbox"><summary>' + (real.length ? 'Kế hoạch: ' : 'Xem kế hoạch: ') + plan.length + ' chương chưa có bài học</summary>' + (real.length ? '' : '<ul class="lvcan muted small">' + lv.can.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>') + '<ul class="chlist">' + plan.map(function (c) { return chRow(c, lv); }).join('') + '</ul></details>';
      h += '</details>';
    });
    render(h + '</div>');
    var allb = $('#lv-all'); if (allb) allb.onclick = function () { var open = allb.getAttribute('aria-pressed') !== 'true'; $$('.levelbox').forEach(function (d) { d.open = open; }); allb.setAttribute('aria-pressed', String(open)); allb.textContent = open ? 'Thu gọn các cấp độ' : 'Mở tất cả cấp độ'; };
    var cur = $('.levelbox[open] .chcard.doing, .levelbox[open] .chcard.ready'); if (cur && location.hash === '#/path') { /* không cuộn tự động để tránh nhảy trang */ }
  }

  /* ---------- Chương ---------- */
  function chapter(cid) {
    var c = A.CH[cid]; if (!c) return notFound(); setTitle('Chương ' + cid); setNav('path'); var lv = c.level;
    var h = '<div class="page"><p class="crumb"><a href="#/path">' + ICON.back + ' Lộ trình</a></p><header class="ph"><p class="eyebrow" style="color:' + lvColor(lv) + '">' + lv.id + ' · Chương ' + c.id + '</p><h1 class="serif">' + esc(c.title) + '</h1><p class="goalline">' + esc(c.can) + '</p></header>';
    if (!c.content) {
      h += '<div class="notice" role="note"><strong>Chương này đang ở dạng kế hoạch.</strong> Bản thử chưa có bài học cho chương này, nên chưa có nút bắt đầu. Dưới đây là những gì chương sẽ dạy.</div><dl class="plan"><dt>Bạn sẽ học</dt><dd>' + esc(c.learn) + '</dd><dt>Cụm từ chính</dt><dd lang="en">' + esc(c.phrases) + '</dd><dt>Cấu trúc</dt><dd>' + esc(c.structure) + '</dd><dt>Nguồn nghe/đọc</dt><dd>' + esc(c.input) + '</dd><dt>Nhiệm vụ cuối chương</dt><dd>' + esc(c.task) + '</dd></dl><h2 class="serif h3">5 bài và nhiệm vụ sẽ đi theo trình tự</h2><ol class="plansteps"><li>Mục tiêu và tình huống</li><li>Nghe/đọc hiểu ý chính</li><li>Cụm từ hữu ích</li><li>Luyện có hỗ trợ</li><li>Dùng tự do và nhận phản hồi</li></ol>';
      var nxt = A.inProgress() || A.nextTarget();
      h += '<p class="nextstep">' + (nxt ? link(hrefOf(nxt), 'Học tiếp phần đã có: ' + esc(titleOf(nxt)), 'primary') : link('#/progress', 'Xem tiến độ của bạn', 'primary')) + ' ' + link('#/path', 'Về lộ trình', 'quiet') + '</p>';
      return render(h + '</div>');
    }
    var cs = A.chapterStats(cid), nt = A.nextTarget(), mine = nt && nt.chapter === cid ? nt : null;
    var fo = firstOpen(c), cp = chProgress(c);
    h += '<div class="chstart">' + (fo ? link(hrefOf(fo), (fo.started ? 'Tiếp tục: ' : (cs.lessonsDone || cs.runs ? 'Học tiếp: ' : 'Bắt đầu: ')) + esc(titleOf(fo)), 'primary') : '<p class="ok">' + ICON.check + ' Bạn đã hoàn thành chương này.</p>') + '<div class="chst-p"><span class="bar" role="img" aria-label="Tiến độ chương ' + cp + '%"><i style="width:' + cp + '%"></i></span><span class="small muted">' + cs.lessonsDone + '/' + cs.lessonsTotal + ' bài' + (cs.runs ? ' · đã làm nhiệm vụ cuối' : '') + '</span></div></div>' + '<p class="story">' + esc(c.content.story) + '</p>';
    var allDone = cs.lessonsDone === cs.lessonsTotal;
    h += '<ol class="lessons">';
    c.content.lessons.forEach(function (l) {
      var r = S().lessons[l.id], done = r && r.done, started = r && r.step > 0 && !done;
      h += '<li class="lesson ' + (done ? 'done' : '') + '"><a href="#/lesson/' + l.id + '"><span class="ln">' + (done ? ICON.check : l.no) + '</span><span class="lb"><strong>' + esc(l.title) + '</strong><span class="small muted">' + esc(l.can) + '</span></span><span class="small ' + (done ? 'ok' : 'muted') + '">' + (done ? 'Đã học' : started ? 'Đang học dở' : (mine && mine.id === l.id ? 'Đề xuất tiếp theo' : '')) + '</span></a></li>';
    });
    var tr = S().tasks[cid] && S().tasks[cid].runs && S().tasks[cid].runs.length, tp = S().tasks[cid] && S().tasks[cid].prog && S().tasks[cid].prog.stage !== 'intro';
    h += '<li class="lesson task ' + (tr ? 'done' : '') + '"><a href="#/task/' + cid + '"><span class="ln">' + (tr ? ICON.check : '★') + '</span><span class="lb"><strong>Nhiệm vụ cuối chương: ' + esc(c.content.task.title) + '</strong><span class="small muted">' + esc(c.content.task.goal) + '</span></span><span class="small ' + (tr ? 'ok' : 'muted') + '">' + (tr ? 'Đã làm ' + tr + ' lần' : tp ? 'Đang làm dở' : (allDone ? 'Sẵn sàng' : 'Bạn có thể thử bất cứ lúc nào')) + '</span></a></li></ol>';
    h += '<section class="card"><h2 class="serif h3">Tôi có thể…</h2><ul class="cans">' + c.content.task.can.map(function (t, k) { var kk = 'ch:' + cid + ':' + k; return '<li><label class="check"><input type="checkbox" data-k="' + kk + '"' + (S().cans[kk] ? ' checked' : '') + '><span>' + esc(t) + '</span></label></li>'; }).join('') + '</ul>';
    if (cs.runs && cs.task && cs.task.score / cs.task.max < 0.7) h += '<div class="suggest"><strong>Gợi ý</strong><p class="small">Bạn chưa chắc chắn ở một số tình huống. Ôn cụm từ của chương rồi thử nhiệm vụ lại nhé.</p>' + link('#/review/ch/' + cid, 'Ôn cụm từ của chương', 'sm') + '</div>';
    h += '</section>' + retakeChapter(cid);
    h += '<section class="card"><h2 class="serif h3">Về chương này</h2><dl class="plan"><dt>Cụm từ chính</dt><dd lang="en">' + esc(c.phrases) + '</dd><dt>Cấu trúc</dt><dd>' + esc(c.structure) + '</dd></dl></section></div>';
    render(h); $$('.cans input').forEach(function (cb) { cb.onchange = function () { S().cans[cb.dataset.k] = cb.checked; A.save(); }; });
  }
  function retakeChapter(cid) {
    var rs = (S().tasks[cid] || {}).runs || []; if (!rs.length) return ''; var first = rs[0], age = A.today() - first.day;
    return '<p class="muted small">' + (age >= 7 ? 'Đã ' + age + ' ngày từ lần làm đầu tiên. ' : 'Gợi ý: làm lại nhiệm vụ sau 7 và 30 ngày để xem bạn còn nhớ và dùng được không. ') + '</p>';
  }

  /* ---------- Từ vựng ---------- */
  var vq = { q: '', f: 'all' };
  function vocab() {
    setTitle('Từ vựng'); setNav('vocab'); var ids = Object.keys(A.ITEMS), learned = ids.filter(function (i) { return A.rec(i); });
    var h = '<div class="page"><header class="ph"><h1 class="serif">Từ vựng và cụm từ</h1><p class="lead">Mỗi mục là một cách nói dùng được trong tình huống thật. Bạn đã học <strong>' + learned.length + '</strong> / ' + ids.length + ' cụm có sẵn trong bản thử. Bấm vào một từ tiếng Anh để xem cách phát âm.</p></header>';
    if (!learned.length) { h += '<div class="empty"><div>' + UI.figure('book', 'empty') + '</div><h2 class="serif h3">Chưa có cụm từ nào</h2><p>Cụm từ sẽ xuất hiện ở đây sau khi bạn học qua bước “Cách nói hữu ích” trong một bài.</p>' + link('#/lesson/0.1.1', 'Học bài đầu tiên', 'primary') + '</div></div>'; return render(h); }
    h += '<div class="filters"><label class="sr" for="vsearch">Tìm cụm từ</label><input id="vsearch" type="search" placeholder="Tìm bằng tiếng Anh hoặc tiếng Việt" value="' + esc(vq.q) + '"><div class="seg" role="group" aria-label="Lọc theo mức nhớ">' + [['all', 'Tất cả'], ['fresh', 'Mới học'], ['mid', 'Đang nhớ'], ['long', 'Nhớ lâu'], ['due', 'Đến hạn ôn']].map(function (f) { return '<button type="button" data-f="' + f[0] + '" aria-pressed="' + (vq.f === f[0]) + '">' + f[1] + '</button>'; }).join('') + '</div></div><div id="vlist"></div></div>';
    render(h); var inp = $('#vsearch');
    function draw() {
      var t = A.today(), q = vq.q.toLowerCase().trim(), out = '', n = 0;
      A.REAL.forEach(function (c) {
        var rows = A.chapterItems(c.id).filter(function (id) { var it = A.ITEMS[id], r = A.rec(id); if (!r) return false; if (q && (it.en + ' ' + it.vi).toLowerCase().indexOf(q) < 0) return false; if (vq.f === 'due') return r.due <= t; if (vq.f !== 'all') return A.statusOf(id) === vq.f; return true; });
        if (!rows.length) return; n += rows.length;
        out += '<section><h2 class="small eyebrow">Chương ' + c.id + ' · ' + esc(c.title) + '</h2><ul class="vgrid">' + rows.map(function (id) {
          var it = A.ITEMS[id], r = A.rec(id), stl = { fresh: 'Mới học', mid: 'Đang nhớ', long: 'Nhớ lâu' }[A.statusOf(id)];
          return '<li class="vcard">' + UI.figure(it.img, 'thumb') + '<div class="vb"><p class="en lk-text" lang="en">' + Lookup.wrap(it.en) + '</p><p class="vi">' + esc(it.vi) + '</p><p class="small muted"><span class="tag s-' + A.statusOf(id) + '">' + stl + '</span> ' + (r.due <= t ? '<span class="tag due">' + ICON.review + 'Cần ôn hôm nay</span>' : 'Ôn lần tới: ' + A.relDay(r.due)) + '</p></div>' + A.abtn(it.en, { say: it.say, cls: 'sm', text: '' }) + '</li>';
        }).join('') + '</ul></section>';
      });
      $('#vlist').innerHTML = n ? out : '<div class="empty small"><p>Không có cụm từ nào khớp. Thử bỏ bộ lọc hoặc đổi từ khóa.</p></div>';
    }
    inp.oninput = function () { vq.q = inp.value; draw(); };
    $$('.seg button').forEach(function (b) { b.onclick = function () { vq.f = b.dataset.f; $$('.seg button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); draw(); }; });
    draw();
  }

  /* ---------- Ôn tập ---------- */
  function review() {
    setTitle('Ôn tập'); setNav('review'); var due = A.dueIds().length, learned = A.learnedIds().length, t = A.today();
    var h = '<div class="page"><header class="ph"><h1 class="serif">Ôn tập</h1><p class="lead">Ôn đúng lúc bạn sắp quên, theo lịch ngày 1, 3, 7, 14, 30, 60 và tự điều chỉnh theo kết quả của bạn.</p></header>';
    if (!learned) h += '<div class="empty"><div>' + UI.figure('book', 'empty') + '</div><h2 class="serif h3">Chưa có gì để ôn</h2><p>Sau khi học xong một bài, các cụm từ sẽ vào lịch ôn tập ở đây.</p>' + link('#/lesson/0.1.1', 'Học bài đầu tiên', 'primary') + '</div>';
    else {
      h += '<section class="card duecard">' + (due ? '<p class="bignum"><strong>' + due + '</strong> cụm từ đến hạn ôn hôm nay</p><p class="muted">Mỗi phiên tối đa 15 cụm, khoảng ' + Math.max(2, Math.round(Math.min(due, 15) * 0.4)) + ' phút. Bạn có thể dừng giữa chừng.</p>' + link('#/review/start', 'Bắt đầu ôn tập', 'primary big') : '<p class="bignum">Hôm nay bạn không có cụm từ nào đến hạn.</p><p class="muted">Bạn vẫn có thể luyện thêm nếu muốn. Luyện thêm không làm thay đổi lịch nhiều.</p>' + link('#/review/extra', 'Luyện thêm 8 cụm', 'primary')) + '</section>';
      var buckets = { 'Hôm nay': 0, 'Ngày mai': 0, '2–7 ngày': 0, '8–30 ngày': 0, 'Sau đó': 0 };
      A.learnedIds().forEach(function (id) { var d = A.rec(id).due - t; if (d <= 0) buckets['Hôm nay']++; else if (d === 1) buckets['Ngày mai']++; else if (d <= 7) buckets['2–7 ngày']++; else if (d <= 30) buckets['8–30 ngày']++; else buckets['Sau đó']++; });
      var mx = Math.max(1, Math.max.apply(null, Object.keys(buckets).map(function (k) { return buckets[k]; })));
      h += '<section class="card"><h2 class="serif h3">Lịch ôn sắp tới</h2><ul class="sched">' + Object.keys(buckets).map(function (k) { return '<li><span>' + k + '</span><span class="bar sm"><i style="width:' + Math.round(100 * buckets[k] / mx) + '%"></i></span><b>' + buckets[k] + '</b></li>'; }).join('') + '</ul></section>';
      var cs = A.REAL.filter(function (c) { return A.chapterItems(c.id).some(function (i) { return A.rec(i); }); });
      h += '<section class="card"><h2 class="serif h3">Ôn theo chương</h2><ul class="chips">' + cs.map(function (c) { return '<li><a class="chip" href="#/review/ch/' + c.id + '">' + c.id + ' ' + esc(c.title) + '</a></li>'; }).join('') + '</ul></section>';
      h += '<details class="card howrev"><summary class="h-s">Cách ôn tập hoạt động</summary><ul class="plain small"><li>Nhớ nhanh và đúng: cụm từ cách xa lần sau hơn.</li><li>Nhớ chậm: lần sau đến sớm hơn một chút.</li><li>Chưa nhớ: có lời giải thích, hình thức câu hỏi đổi, và cụm từ quay lại sớm. Không bị lặp liên tục.</li><li>Cụm từ cũng xuất hiện lại trong bài mới để bạn dùng chúng trong ngữ cảnh khác.</li></ul></section>';
    }
    render(h + '</div>');
  }

  /* ---------- Tiến độ và cài đặt ---------- */
  function progress() {
    setTitle('Tiến độ'); setNav('progress'); var st = S(), ids = A.learnedIds(), rt = [0, 0], rc = [0, 0];
    ids.forEach(function (i) { var r = A.rec(i); rt[0] += r.rec[0]; rt[1] += r.rec[1]; rc[0] += r.recall[0]; rc[1] += r.recall[1]; });
    var lessonsDone = Object.keys(st.lessons).filter(function (k) { return st.lessons[k].done; }).length, days = Object.keys(st.days).length, totalLessons = Object.keys(A.LESSONS).length;
    var h = '<div class="page"><header class="ph"><h1 class="serif">Tiến độ của bạn</h1><p class="lead">Chỉ để bạn nhìn lại chặng đường của chính mình. Không có bảng xếp hạng, không so sánh với ai.</p></header>';
    if (!ids.length && !lessonsDone) h += '<div class="empty"><div>' + UI.figure('book', 'empty') + '</div><h2 class="serif h3">Bạn chưa bắt đầu</h2><p>Hoàn thành vài bước đầu tiên, tiến độ sẽ hiện ở đây.</p>' + link('#/lesson/0.1.1', 'Bắt đầu học', 'primary') + '</div>';
    else {
      h += '<section class="stats"><div class="stat"><b>' + lessonsDone + '/' + totalLessons + '</b><span>bài đã hoàn thành</span></div><div class="stat"><b>' + ids.length + '</b><span>cụm từ đã học</span></div><div class="stat"><b>' + days + '</b><span>ngày bạn đã học</span></div></section>';
      h += '<section class="card"><h2 class="serif h3">Nhận ra và tự nhớ lại</h2><p class="muted small">Nhận ra (chọn đáp án) dễ hơn tự nhớ lại (gõ hoặc nghĩ ra). Cả hai đều được theo dõi riêng.</p><ul class="metrics"><li><span>Nhận ra đúng</span><b>' + (A.pct(rt) == null ? '—' : A.pct(rt) + '%') + '</b><small>' + rt[1] + ' lượt</small></li><li><span>Tự nhớ lại đúng</span><b>' + (A.pct(rc) == null ? '—' : A.pct(rc) + '%') + '</b><small>' + rc[1] + ' lượt</small></li></ul></section>';
      var act = A.REAL.filter(function (c) { var cs = A.chapterStats(c.id); return cs.lessonsDone || cs.learned || cs.runs; }), idle = A.REAL.filter(function (c) { return act.indexOf(c) < 0; });
      h += '<section class="card"><h2 class="serif h3">Theo từng chương</h2>' + (act.length ? '<ul class="chprog">' + act.map(function (c) {
        var cs = A.chapterStats(c.id), g = A.pct(cs.gist), p = A.pct(cs.prod), cf = A.avg(cs.conf);
        return '<li><a href="#/path/' + c.id + '"><strong>' + c.id + ' ' + esc(c.title) + '</strong></a><span class="small muted">' + cs.lessonsDone + '/' + cs.lessonsTotal + ' bài · ' + cs.learned + '/' + cs.items + ' cụm</span><dl><div><dt>Hiểu ý chính</dt><dd>' + (g == null ? '—' : g + '%') + '</dd></div><div><dt>Dùng câu mới</dt><dd>' + (p == null ? '—' : p + '%') + '</dd></div><div><dt>Tự tin</dt><dd>' + (cf == null ? '—' : cf + '/5') + '</dd></div><div><dt>Nhiệm vụ</dt><dd>' + (cs.runs ? cs.task.score + '/' + cs.task.max + (cs.runs > 1 ? ' · ' + cs.runs + ' lần' : '') : '—') + '</dd></div></dl></li>';
      }).join('') + '</ul>' : '<p class="muted small">Chưa có chương nào được bắt đầu.</p>') + (idle.length ? '<details class="planbox idle"><summary>' + idle.length + ' chương chưa bắt đầu</summary><ul class="idlelist">' + idle.map(function (c) { return '<li><a href="#/path/' + c.id + '"><span class="muted">' + c.id + '</span> ' + esc(c.title) + '</a></li>'; }).join('') + '</ul></details>' : '') + '</section>';
      var cn = Object.keys(st.cans).filter(function (k) { return st.cans[k]; }).length;
      if (cn) h += '<section class="card"><h2 class="serif h3">“Tôi có thể…” bạn đã tự đánh dấu</h2><p><strong>' + cn + '</strong> mục.</p>' + (cn ? '<ul class="plain">' + A.REAL.map(function (c) { return c.content.task.can.map(function (t, k) { return st.cans['ch:' + c.id + ':' + k] ? '<li>' + esc(t) + '</li>' : ''; }).join(''); }).join('') + '</ul>' : '<p class="muted small">Bạn đánh dấu sau mỗi nhiệm vụ cuối chương.</p>') + '</section>';
    }
    h += settings();
    render(h + '</div>'); bindSettings();
  }
  function settings() {
    return '<section class="card" id="settings"><h2 class="serif h3">Cài đặt</h2><div class="setrow"><span id="lbl-theme">Giao diện</span><div class="seg" role="group" aria-labelledby="lbl-theme">' + [['auto', 'Theo hệ thống'], ['light', 'Sáng'], ['dark', 'Tối']].map(function (t) { return '<button type="button" data-themeset="' + t[0] + '" aria-pressed="' + (S().theme === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="setrow"><span id="lbl-sp">Tốc độ nghe mặc định</span><div class="seg" role="group" aria-labelledby="lbl-sp">' + [['normal', 'Tự nhiên'], ['slow', 'Chậm vừa']].map(function (t) { return '<button type="button" data-speed="' + t[0] + '" aria-pressed="' + (S().speed === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="setrow"><span>Xóa dữ liệu dùng thử<br><small class="muted">Xóa toàn bộ tiến độ, lịch ôn và ghi chú đã lưu trong trình duyệt này. Không thể hoàn tác.</small></span><div id="resetbox"><button type="button" class="btn danger-o" id="reset1">Xóa dữ liệu dùng thử</button></div></div>' +
      '<details class="planbox authbox"' + (S().dayOffset ? ' open' : '') + '><summary>Công cụ cho người biên soạn</summary>' +
      '<div class="setrow"><span>Thử lịch ôn (giả lập)<br><small class="muted">Đẩy thời gian sang ngày sau để xem cụm từ đến hạn ôn. Hiện đang lệch ' + S().dayOffset + ' ngày.</small></span><div class="row"><button type="button" class="btn sm" id="day-plus">+1 ngày</button><button type="button" class="btn sm ghost" id="day-reset"' + (S().dayOffset ? '' : ' disabled') + '>Về hôm nay</button></div></div>' +
      '<div class="setrow"><span>Kiểm tra audio phát âm<br><small class="muted">Nghe thử từng file nhịp, cả từ, câu ví dụ trước khi coi là chính xác.</small></span><a class="btn sm" href="#/pron-check">Mở trang kiểm tra</a></div>' +
      '<div class="setrow"><span>Hình minh họa và nhân vật<br><small class="muted">Bảng màu, quy tắc phong cách, nhân vật, bộ icon và toàn bộ hình kèm văn bản thay thế.</small></span><a class="btn sm" href="#/art">Mở thư viện hình</a></div></details></section>';
  }
  function bindSettings() {
    $$('[data-themeset]').forEach(function (b) { b.onclick = function () { S().theme = b.dataset.themeset; A.save(); A.theme(); $$('[data-themeset]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); }; });
    $$('[data-speed]').forEach(function (b) { b.onclick = function () { S().speed = b.dataset.speed; A.save(); $$('[data-speed]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); }; });
    $('#day-plus').onclick = function () { S().dayOffset++; A.save(); A.notify('Đã giả lập sang ngày +' + S().dayOffset + '.'); progress(); location.hash = '#/progress'; };
    $('#day-reset').onclick = function () { S().dayOffset = 0; A.save(); progress(); };
    $('#reset1').onclick = function () {
      $('#resetbox').innerHTML = '<p class="small" role="alert">Bạn chắc chắn muốn xóa hết?</p><div class="row"><button type="button" class="btn danger" id="reset2">Có, xóa hết</button><button type="button" class="btn ghost" id="reset0">Giữ lại</button></div>';
      $('#reset2').focus(); $('#reset0').onclick = function () { progress(); };
      $('#reset2').onclick = function () { A.resetAll(); A.theme(); A.notify('Đã xóa dữ liệu dùng thử.'); location.hash = '#/home'; route(); };
    };
  }


  /* ---------- Thư viện hình: phong cách, nhân vật, icon, danh sách hình ---------- */
  function artPage() {
    setTitle('Hình minh họa và nhân vật'); setNav('progress'); var I = A.ILLUS, h;
    h = '<div class="page art"><p class="crumb"><a href="#/progress">' + ICON.back + ' Tiến độ</a></p><header class="ph"><h1 class="serif">Hình minh họa và nhân vật</h1><p class="lead">' + esc(I.style.name) + '. ' + I.images.length + ' hình, ' + I.characters.length + ' nhân vật, ' + A.ICON_META.length + ' icon. Chữ luôn nằm trong giao diện, không nằm trong hình.</p></header>';
    h += '<section class="card"><h2 class="serif h3">Quy tắc phong cách</h2><ul class="rules">' + I.style.rules.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' +
      '<h3 class="small eyebrow">Bảng màu</h3><ul class="swatches">' + I.style.palette.map(function (c) { return '<li><span class="sw" style="background:' + esc(c.hex) + '"></span><span><strong>' + esc(c.name) + '</strong> <code>' + esc(c.hex) + '</code><br><small class="muted">' + esc(c.use) + '</small></span></li>'; }).join('') + '</ul></section>';
    h += '<section><h2 class="serif h3">Nhân vật</h2><ul class="cast">' + I.characters.map(function (c) {
      var moods = [['smile', 'mỉm cười'], ['happy', 'vui'], ['tired', 'mệt']];
      return '<li class="card castcard"><div class="moods">' + moods.map(function (m) { return '<figure class="pic mood" role="img" aria-label="' + esc(c.name + ', ' + m[1]) + '">' + Illus.character(c.id, m[0]) + '</figure>'; }).join('') + '</div>' +
        '<h3 class="serif">' + esc(c.name) + '</h3><p class="muted small">' + esc(c.role) + '</p><dl class="cdl"><dt>Ngoại hình</dt><dd>' + esc(c.appearance) + '</dd><dt>Trang phục</dt><dd>' + esc(c.outfit) + '</dd><dt>Tính cách</dt><dd>' + esc(c.personality) + '</dd><dt>Cảm xúc</dt><dd>' + esc(c.expressions) + '</dd><dt>Nhận diện</dt><dd>' + esc(c.signature) + '</dd><dt>Bối cảnh</dt><dd>' + esc(c.settings) + '</dd><dt>Xuất hiện</dt><dd>' + c.images + ' hình, chương ' + esc(c.chapters.join(', ')) + '</dd></dl></li>';
    }).join('') + '</ul><p class="muted small">' + esc(I.style.diversity) + '</p></section>';
    h += '<section class="card"><h2 class="serif h3">Bộ icon</h2><ul class="icons">' + A.ICON_META.map(function (m) { return '<li><span class="icbox">' + ICON[m[0]] + '</span><span><strong>' + esc(m[1]) + '</strong><br><small class="muted">' + esc(m[2]) + ' · <code>' + m[0] + '</code></small></span></li>'; }).join('') + '</ul><p class="small muted">Icon nét 2,3 trên lưới 24, bo tròn, dùng màu chữ hiện tại. Icon luôn đi kèm nhãn chữ nên không bắt người học đoán chức năng.</p></section>';
    var by = {}; I.images.forEach(function (e) { (by[e.chapter] = by[e.chapter] || []).push(e); });
    h += '<section><h2 class="serif h3">Tất cả hình theo chương</h2>' + Object.keys(by).sort().map(function (ch, i) {
      var c = A.CH[ch];
      return '<details class="card artch"' + (i === 0 ? ' open' : '') + '><summary><strong>Chương ' + esc(ch) + (c ? ' · ' + esc(c.title) : '') + '</strong> <span class="muted small">' + by[ch].length + ' hình</span></summary><ul class="gal">' + by[ch].map(function (e) {
        return '<li><figure class="pic card" role="img" aria-label="' + esc(e.alt) + '">' + (Illus.svg(e.key) || '') + '</figure><p class="gk"><code>' + esc(e.file.replace('assets/illus/', '')) + '</code></p><p class="small">' + esc(e.alt) + '</p>' + (e.phrases.length ? '<p class="small muted">Gợi nhớ: <span lang="en">' + esc(e.phrases.map(function (p) { return p.en; }).join(' / ')) + '</span></p>' : '') + '</li>';
      }).join('') + '</ul></details>';
    }).join('') + '</section>';
    h += '<section class="card"><h2 class="serif h3">Thêm hình mới mà vẫn đồng nhất</h2><p class="small muted">Đặt tên file: <code>' + esc(I.naming) + '</code></p><ol>' + I.how_to_add.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ol></section></div>';
    render(h);
  }

  /* ---------- Trang kiểm tra audio phát âm (cho người biên soạn) ---------- */
  function pronCheck() {
    setTitle('Kiểm tra audio phát âm'); setNav('progress'); var P = A.PRON, ks = Object.keys(P.words).filter(function (k) { return P.words[k].audio; }), st = S(); st.pronCheck = st.pronCheck || {};
    var h = '<div class="page"><p class="crumb"><a href="#/progress">' + ICON.back + ' Tiến độ</a></p><header class="ph"><h1 class="serif">Kiểm tra audio phát âm</h1><p class="lead">Trang này dành cho người biên soạn. Audio mẫu do máy tạo từ phiên âm (giọng ' + esc(P.accent || 'en-US') + '); máy không tự biết audio có đúng hay không. Nghe từng file, đối chiếu với phiên âm, rồi đánh dấu.</p></header>' +
      '<div class="card"><p class="small">Dấu “đã nghe, ổn” chỉ lưu trong trình duyệt này. Để ghi nhận chính thức, đổi <code>audio_review</code> thành <code>reviewed</code> trong <code>data/pronunciation.json</code>. Bấm “Sao chép” để lấy danh sách các từ đã đánh dấu.</p><div class="row"><button type="button" class="btn sm" id="pc-copy">Sao chép danh sách</button><span class="small muted" id="pc-msg" role="status"></span></div></div>';
    /* tình trạng dữ liệu: đếm từ dữ liệu thật, không dùng số mẫu */
    var allk = Object.keys(P.words).filter(function (k) { return P.words[k].kind !== 'vi-name'; }), cnt = { 'cross-checked': 0, 'espeak-derived': 0, other: 0 }, flag = [], noAu = 0, unrev = 0;
    allk.forEach(function (k) { var e = P.words[k]; cnt[e.data_check] != null ? cnt[e.data_check]++ : cnt.other++; if (!e.audio) noAu++; else if (e.audio_review !== 'reviewed') unrev++; (e.syllables || []).forEach(function (sy, i) { if (sy.say_check === 'flagged') flag.push(e.word + ' · nhịp ' + (i + 1) + ' “' + sy.text + '” /' + sy.ipa + '/, chữ đọc “' + sy.say + '”'); }); });
    h += '<div class="card"><h2 class="serif h3">Tình trạng dữ liệu</h2><ul class="small"><li>' + allk.length + ' từ có hướng dẫn phát âm: ' + cnt['cross-checked'] + ' đã đối chiếu, ' + cnt['espeak-derived'] + ' phiên âm tham khảo (chưa đối chiếu từ điển).</li><li>' + (allk.length - noAu) + ' từ có audio mẫu, tất cả ' + unrev + ' đều chưa được người nghe duyệt; ' + noAu + ' từ chưa có audio mẫu (thẻ tra cứu đọc cả từ bằng giọng trình duyệt).</li><li>' + flag.length + ' nhịp có chữ đọc lệch IPA, thẻ tra cứu không đọc riêng các nhịp này cho tới khi sửa:' + (flag.length ? '<ul class="pc-flags">' + flag.map(function (f) { return '<li lang="en">' + esc(f) + '</li>'; }).join('') + '</ul>' : ' không có.') + '</li></ul>' + (flag.length ? '<p class="small muted">Sửa <code>say</code>, nghe thử, rồi đặt <code>say_check</code> thành <code>listened-ok</code> trong <code>data/pronunciation.json</code>.</p>' : '') + '</div>';
    if (!ks.length) h += '<div class="empty"><p>Chưa có dữ liệu phát âm.</p></div>';
    h += ks.map(function (k) {
      var e = P.words[k], au = e.audio || { syllables: [] }, chk = !!st.pronCheck[k];
      function b(path, label, aria) { return Lookup.has(path) ? '<button type="button" class="abtn sm" data-src="' + esc(path) + '" data-label="' + esc(aria) + '" aria-label="' + esc(aria) + '">' + ICON.play + '<span>' + esc(label) + '</span></button>' : '<span class="noaudio" title="' + esc(path || '') + '">Thiếu: ' + esc(label) + '</span>'; }
      return '<section class="card pcrow"><div class="pc-top"><h2 class="serif h3" lang="en">' + esc(e.word) + ' <span class="muted small">' + esc(Lookup.ipaOf(e)) + '</span></h2><span class="tag ' + (e.audio_review === 'reviewed' ? 's-long' : '') + '">' + (e.audio_review === 'reviewed' ? 'Đã kiểm tra' : 'Chưa kiểm tra') + '</span></div>' +
        '<div class="row">' + e.syllables.map(function (s, i) { return b(au.syllables[i], 'nhịp ' + (i + 1) + ': ' + s.text + (i === e.stress ? ' ˈ' : ''), 'Nghe nhịp ' + (i + 1) + ' của ' + e.word); }).join('') + b(au.word, 'cả từ', 'Nghe cả từ ' + e.word) + b(au.word_slow, 'chậm', 'Nghe chậm cả từ ' + e.word) + b(au.example, 'câu ví dụ', 'Nghe câu ví dụ của ' + e.word) + '</div>' +
        '<p class="small muted">ph: <code>' + esc(e.syllables.map(function (s) { return s.ph; }).join(' | ')) + '</code> · ' + esc(e.example ? e.example.en : '') + '</p>' +
        '<label class="check"><input type="checkbox" data-k="' + esc(k) + '"' + (chk ? ' checked' : '') + '><span>Đã nghe, ổn (chỉ lưu trên máy này)</span></label></section>';
    }).join('') + '<p class="small muted" id="pc-status" role="status" aria-live="polite"></p></div>';
    render(h);
    $$('#app [data-src]').forEach(function (btn) { btn.onclick = function () {
      var stt = $('#pc-status'), path = btn.getAttribute('data-src');
      if (btn.classList.contains('playing') || btn.classList.contains('loading')) { A.stopAudio(); return; }
      A.playUrl(path, btn, function (x) { stt.textContent = x === 'loading' ? 'Đang tải…' : 'Đang phát: ' + btn.getAttribute('data-label'); }).then(function (r) { if (r.ok) stt.textContent = ''; else if (r.reason === 'error') { btn.disabled = true; stt.textContent = 'Không phát được file ' + path; } });
    }; });
    $$('.pcrow input[type=checkbox]').forEach(function (cb) { cb.onchange = function () { st.pronCheck[cb.dataset.k] = cb.checked; A.save(); }; });
    $('#pc-copy').onclick = function () { var list = Object.keys(st.pronCheck).filter(function (k) { return st.pronCheck[k]; }), txt = JSON.stringify(list); var m = $('#pc-msg');
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { m.textContent = 'Đã sao chép ' + list.length + ' từ.'; }, function () { m.textContent = txt; }); else m.textContent = txt; };
  }

  function notFound() { setTitle('Không tìm thấy'); render('<div class="page"><div class="empty"><h1 class="serif">Không tìm thấy trang này</h1><p>Đường dẫn có thể đã cũ hoặc nhập sai. Tiến độ của bạn không bị ảnh hưởng.</p>' + link('#/home', 'Về Tổng quan', 'primary') + '</div></div>'); }
  function failView(e) { render('<div class="page"><div class="empty" role="alert"><h1 class="serif">Có lỗi nhỏ khi mở màn hình này</h1><p>Tiến độ của bạn vẫn an toàn. Bạn thử tải lại trang, hoặc quay về Tổng quan.</p><p class="small muted">' + esc(e && e.message) + '</p>' + link('#/home', 'Về Tổng quan', 'primary') + '</div></div>'); }

  /* ---------- định tuyến ---------- */
  function route() {
    A.stopAudio(); var tt = $('#toast'); if (tt) tt.hidden = true; var parts = (location.hash.replace(/^#\/?/, '') || 'home').split('/'), v = parts[0];
    try {
      if (v === 'home') home(); else if (v === 'path') parts[1] ? chapter(parts[1]) : path();
      else if (v === 'pron-check') pronCheck();
      else if (v === 'art') artPage();
      else if (v === 'vocab') vocab(); else if (v === 'progress') progress();
      else if (v === 'review') {
        if (parts[1] === 'start') { setTitle('Ôn tập'); render('<div id="pl"></div>', { player: true }); Player.startReview($('#pl'), {}); }
        else if (parts[1] === 'extra') { render('<div id="pl"></div>', { player: true }); Player.startReview($('#pl'), { extra: true }); }
        else if (parts[1] === 'ch' && A.CH[parts[2]] && A.CH[parts[2]].content) { render('<div id="pl"></div>', { player: true }); Player.startReview($('#pl'), { chapter: parts[2] }); }
        else review();
      }
      else if (v === 'lesson' && A.LESSONS[parts[1]]) { setTitle(A.LESSONS[parts[1]].title); render('<div id="pl"></div>', { player: true }); Player.startLesson($('#pl'), parts[1]); }
      else if (v === 'task' && A.CH[parts[1]] && A.CH[parts[1]].content) { setTitle('Nhiệm vụ ' + parts[1]); render('<div id="pl"></div>', { player: true }); Player.startTask($('#pl'), parts[1]); }
      else notFound();
    } catch (e) { if (window.console) console.error(e); failView(e); }
  }
  window.addEventListener('hashchange', route);
  A.on(function (k) { if (k === 'storage') A.notify('Không lưu được dữ liệu vào trình duyệt. Bạn vẫn có thể tiếp tục học.'); });
  A.theme(); if (window.matchMedia) { try { window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', A.theme); } catch (e) { /* bỏ qua */ } }
  window.addEventListener('beforeunload', function () { A.save(); });
  var ld = $('#loading'); if (ld) ld.remove();
  route();
})();
