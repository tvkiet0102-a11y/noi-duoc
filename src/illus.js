/* Thư viện hình minh họa SVG: nét viền mận đậm, mảng màu phẳng, cùng một bộ nhân vật. */
var Illus = (function () {
  var K = '#3b2b3d', PLUM = '#a24d73', PLUML = '#efd0de', MINT = '#79c7a5', MINTL = '#d3efe2', GOLD = '#f2b84b', GOLDL = '#fbe7b5',
    CORAL = '#ec8a72', CORALL = '#fad5cb', SKY = '#8dc0d8', SKYL = '#dcedf4', WOOD = '#cf9c6a', WOODD = '#a97646', WHITE = '#fffdf8',
    GREY = '#d8d1d9', GREYD = '#9d93a0', NAVY = '#363e5c', GREEN = '#6fb08a';
  var SK = ['#f3cba5', '#e1a87b', '#c68a5e', '#8d5a3b'];
  var BGS = [SKYL, MINTL, GOLDL, PLUML, CORALL, '#efe6f7'];

  /* ---------- nét vẽ cơ bản ---------- */
  function R(x, y, w, h, f, r, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 3 : r) + '" fill="' + f + '" stroke="' + K + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
  function C(x, y, r, f, sw) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" stroke="' + K + '" stroke-width="' + (sw == null ? 2 : sw) + '"/>'; }
  function E(x, y, rx, ry, f, sw) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '" stroke="' + K + '" stroke-width="' + (sw == null ? 2 : sw) + '"/>'; }
  function P(d, f, sw) { return '<path d="' + d + '" fill="' + (f || 'none') + '" stroke="' + K + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  function L(x1, y1, x2, y2, w, c) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || K) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"/>'; }
  function G(x, y, s, inner, flip) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')">' + inner + '</g>'; }
  function T(x, y, txt, size, col) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Nunito,Segoe UI,Arial,sans-serif" font-weight="800" font-size="' + size + '" fill="' + (col || K) + '">' + txt + '</text>'; }

  /* ---------- nhân vật ---------- */
  var CAST = {
    lan: { s: MINT, k: SK[1], h: '#2f2433', hs: 'long', p: '#5c4a6a' },
    anna: { s: PLUM, k: SK[0], h: '#c98b3d', hs: 'bun', p: '#4d3f5e' },
    tom: { s: GOLD, k: SK[0], h: '#5b3a28', hs: 'short', p: '#4d5a73' },
    minh: { s: '#6aa7c4', k: SK[1], h: '#2f2433', hs: 'short', p: '#4d4358' },
    mai: { s: CORAL, k: SK[1], h: '#2f2433', hs: 'long', p: '#5c4a6a', g: 1 },
    ben: { s: '#7f8fcf', k: SK[2], h: '#2f2433', hs: 'short', p: '#4d4358' },
    kim: { s: '#5fae92', k: SK[0], h: '#5b3a28', hs: 'long', p: '#4d4358' },
    sara: { s: CORAL, k: SK[3], h: '#2f2433', hs: 'long', p: '#4d4358' },
    kid: { s: GOLD, k: SK[1], h: '#2f2433', hs: 'short', p: '#4d5a73' }
  };
  var ARMS = {
    d: [[-15, -19], [15, -19]], w: [[-15, -19], [20, -62]], wl: [[-20, -62], [15, -19]], u: [[-20, -62], [20, -62]],
    p: [[-15, -19], [32, -42]], pl: [[-32, -42], [15, -19]], h: [[-15, -19], [3, -33]], c: [[-5, -25], [5, -25]],
    hold: [[-13, -27], [13, -27]], s: [[-25, -46], [25, -46]], ear: [[-15, -19], [11, -57]], hup: [[-15, -19], [17, -68]],
    pp: [[-32, -42], [32, -42]]
  };
  function hair(hs, hc) {
    if (hs === 'bald') return '';
    var cap = P('M-10.5,-54 Q-12,-66 0,-66 Q12,-66 10.5,-54 Q5,-59 -1,-59 Q-7,-59 -10.5,-54Z', hc, 1.8);
    if (hs === 'long') return P('M-10.5,-54 Q-13,-40 -9,-35 L-5,-41 L-7,-54Z', hc, 1.8) + P('M10.5,-54 Q13,-40 9,-35 L5,-41 L7,-54Z', hc, 1.8) + cap;
    if (hs === 'bun') return C(0, -68, 4.5, hc, 1.8) + cap;
    if (hs === 'grey') return P('M-10.5,-54 Q-12,-66 0,-66 Q12,-66 10.5,-54 Q5,-59 -1,-59 Q-7,-59 -10.5,-54Z', '#cfc6d0', 1.8);
    return cap;
  }
  function face(m, g) {
    var eyes = '<circle cx="-3.8" cy="-54" r="1.5" fill="' + K + '"/><circle cx="3.8" cy="-54" r="1.5" fill="' + K + '"/>', mouth;
    if (m === 'open') mouth = '<ellipse cx="0" cy="-47.5" rx="3" ry="2.6" fill="' + CORAL + '" stroke="' + K + '" stroke-width="1.5"/>';
    else if (m === 'flat') mouth = L(-2.5, -47.5, 2.5, -47.5, 1.7);
    else if (m === 'sad') mouth = P('M-3,-46.5 Q0,-49.5 3,-46.5', null, 1.7);
    else if (m === 'wow') { eyes = '<circle cx="-3.8" cy="-54" r="2.2" fill="#fff" stroke="' + K + '" stroke-width="1.3"/><circle cx="3.8" cy="-54" r="2.2" fill="#fff" stroke="' + K + '" stroke-width="1.3"/><circle cx="-3.8" cy="-54" r="0.9" fill="' + K + '"/><circle cx="3.8" cy="-54" r="0.9" fill="' + K + '"/>'; mouth = '<circle cx="0" cy="-47.5" r="2.2" fill="' + CORAL + '" stroke="' + K + '" stroke-width="1.3"/>'; }
    else if (m === 'tired') { eyes = L(-6, -54, -2, -53, 1.7) + L(2, -53, 6, -54, 1.7); mouth = '<ellipse cx="0" cy="-47" rx="2.2" ry="2.8" fill="' + CORAL + '" stroke="' + K + '" stroke-width="1.3"/>'; }
    else if (m === 'happy') { eyes = P('M-6,-53 Q-3.8,-56.5 -1.6,-53', null, 1.7) + P('M1.6,-53 Q3.8,-56.5 6,-53', null, 1.7); mouth = P('M-3.5,-48.5 Q0,-44 3.5,-48.5', CORAL, 1.5); }
    else mouth = P('M-3.2,-48 Q0,-44.8 3.2,-48', null, 1.7);
    var blush = m === 'shy' ? '<circle cx="-7" cy="-49" r="2.3" fill="' + CORAL + '" opacity=".7"/><circle cx="7" cy="-49" r="2.3" fill="' + CORAL + '" opacity=".7"/>' : '';
    var gl = g ? '<circle cx="-3.9" cy="-54" r="3.6" fill="none" stroke="' + K + '" stroke-width="1.4"/><circle cx="3.9" cy="-54" r="3.6" fill="none" stroke="' + K + '" stroke-width="1.4"/>' + L(-0.3, -54, 0.3, -54, 1.4) : '';
    return eyes + mouth + blush + gl;
  }
  // x,y = điểm giữa hai bàn chân
  var rec = null;
  function pp(x, y, o) {
    o = o || {}; if (rec) { rec.people++; if (o.c && rec.cast.indexOf(o.c) < 0) rec.cast.push(o.c); }
    if (o.c) { var cc = CAST[o.c]; var o2 = {}; for (var k in cc) o2[k] = cc[k]; for (var k2 in o) o2[k2] = o[k2]; o = o2; }
    var s = o.sc || 1, sh = o.s || PLUM, pa = o.p || '#5c4a6a', sk = o.k || SK[0], hc = o.h || '#2f2433', A = ARMS[o.a || 'd'] || ARMS.d;
    function arm(sx, sy, ex, ey) { return L(sx, sy, ex, ey, 8, K) + L(sx, sy, ex, ey, 4.4, sh) + C(ex, ey, 3.3, sk, 1.6); }
    var out = (o.back || '') + R(-9, -16, 8, 16, pa, 2) + R(1, -16, 8, 16, pa, 2) + R(-10, -3, 9, 4.5, K, 2) + R(1, -3, 9, 4.5, K, 2) + R(-11.5, -44, 23, 30, sh, 8);
    if (o.dress) out += P('M-11.5,-30 L-15,-10 L15,-10 L11.5,-30Z', sh, 2);
    if (o.front) out += o.front;
    out += R(-3.4, -48, 6.8, 7, sk, 1.5);
    out += arm(-9.5, -38, A[0][0], A[0][1]) + arm(9.5, -38, A[1][0], A[1][1]);
    out += C(0, -55, 11, sk, 2) + hair(o.hs || 'short', hc) + face(o.m || 'smile', o.g);
    if (o.cap) out += P('M-10,-62 Q0,-72 10,-62 L10,-59 L-10,-59Z', WHITE, 1.8) + R(-1.6, -69, 3.2, 8, CORAL, 0.5, 0) + R(-4, -66.5, 8, 3.2, CORAL, 0.5, 0);
    if (o.extra) out += o.extra;
    return G(x, y, s, out, o.f);
  }
  function ring(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + PLUM + '" stroke-width="3" stroke-dasharray="1 0"/>'; }
  function star(x, y, r, f) { var d = ''; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += (i ? 'L' : 'M') + (x + rr * Math.cos(a)).toFixed(1) + ',' + (y + rr * Math.sin(a)).toFixed(1); } return P(d + 'Z', f || GOLD, 1.6); }
  function heart(x, y, s, f) { return G(x, y, s, P('M0,6 C-9,-1 -6,-9 0,-4 C6,-9 9,-1 0,6Z', f || CORAL, 1.6)); }
  function thumb(x, y) { return G(x, y, 1, R(-3, -9, 6, 10, '#fff', 2, 1.5) + R(-1.5, -16, 3, 8, '#fff', 1.5, 1.5)); }

  /* ---------- hộp thoại và biểu tượng ---------- */
  function ico(n, x, y, s) {
    s = s || 1; var i = '';
    if (n === '?') i = P('M-4,-4 Q-4,-9 0,-9 Q4,-9 4,-5 Q4,-2 0,0 L0,2', null, 2.4) + C(0, 6, 1.4, K, 1.2);
    else if (n === '!') i = L(0, -9, 0, 1, 2.8) + C(0, 6, 1.5, K, 1.2);
    else if (n === 'check') i = P('M-6,0 L-2,5 L7,-6', null, 3.2).replace(K, GREEN);
    else if (n === 'cross') i = L(-5, -5, 5, 5, 3.2, CORAL) + L(5, -5, -5, 5, 3.2, CORAL);
    else if (n === 'heart') i = P('M0,7 C-10,-1 -6,-10 0,-4 C6,-10 10,-1 0,7Z', CORAL, 1.6);
    else if (n === 'dots') i = C(-6, 0, 1.8, K, 0) + C(0, 0, 1.8, K, 0) + C(6, 0, 1.8, K, 0);
    else if (n === 'bulb') i = C(0, -3, 6, GOLD, 1.8) + R(-3, 3, 6, 4, GREY, 1, 1.6);
    else if (n === 'zz') i = P('M2,-8 A8.5,8.5 0 1 0 8,3.5 A7,7 0 0 1 2,-8Z', GOLD, 1.8) + star(7, -5, 2.6, GOLD);
    else if (n === 'wave') i = P('M-9,0 Q-6,-6 -3,0 T3,0 T9,0', null, 2.2);
    else if (n === 'wave1') i = P('M-5,0 Q-3,-4 -1,0 T3,0', null, 2.2);
    else if (n === 'loop') i = P('M5,-4 A6,6 0 1 0 6,3', null, 2.2) + P('M2,-8 L6,-4 L1,-2', null, 2.2);
    else if (n === 'pin') i = P('M0,7 C-8,-2 -7,-9 0,-9 C7,-9 8,-2 0,7Z', CORAL, 1.8) + C(0, -4, 2, '#fff', 1.2);
    else if (n === 'name') i = R(-8, -6, 16, 12, '#fff', 2, 1.6) + R(-8, -6, 16, 4, PLUM, 1, 1.6) + L(-4, 2, 4, 2, 1.6);
    else if (n === 'smile') i = C(0, 0, 7, GOLD, 1.8) + C(-2.5, -2, 1, K, 0) + C(2.5, -2, 1, K, 0) + P('M-3.5,2 Q0,6 3.5,2', null, 1.5);
    else if (n === 'tub') i = P('M-8,-1 L8,-1 L6,6 L-6,6Z', WHITE, 1.8) + L(-8, -1, 8, -1, 2.4) + P('M-5,-1 L-5,-6 Q-5,-8 -3,-8', null, 1.8);
    else if (n === 'house') i = P('M-8,0 L0,-8 L8,0Z', CORAL, 1.8) + R(-6, 0, 12, 7, WHITE, 1, 1.8);
    else if (n === 'cal') i = R(-8, -8, 16, 15, WHITE, 2, 1.6) + R(-8, -8, 16, 4, CORAL, 1, 1.6) + C(2, 2, 2.6, GOLD, 1.2);
    else if (n === 'clock') i = C(0, 0, 8, WHITE, 1.8) + L(0, 0, 0, -5, 1.8) + L(0, 0, 4, 2, 1.8);
    else if (n === 'cake') i = R(-7, -2, 14, 8, GOLDL, 2, 1.6) + L(0, -2, 0, -7, 1.8) + C(0, -9, 1.8, CORAL, 1);
    else if (n === 'brief') i = R(-8, -4, 16, 11, WOOD, 3, 1.8) + P('M-3,-4 L-3,-7 L3,-7 L3,-4', null, 1.6);
    else if (n === 'book') i = R(-8, -6, 16, 12, SKYL, 2, 1.6) + L(0, -6, 0, 6, 1.6);
    else if (n === 'gift') i = R(-7, -3, 14, 10, MINT, 2, 1.6) + L(0, -3, 0, 7, 3, GOLD) + P('M0,-3 Q-6,-9 -2,-9 Q1,-9 0,-3 Q1,-9 5,-9 Q8,-8 0,-3', GOLD, 1.4);
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + i + '</g>';
  }
  function bub(x, y, w, h, icon, tail, isc) {
    // x,y = giữa hộp thoại. tail: 'l' hoặc 'r' hoặc 'd'
    var tx = tail === 'l' ? x - w / 4 : tail === 'r' ? x + w / 4 : x;
    var t = P('M' + (tx - 4) + ',' + (y + h / 2 - 1) + ' L' + (tx + (tail === 'l' ? -2 : 2)) + ',' + (y + h / 2 + 7) + ' L' + (tx + 5) + ',' + (y + h / 2 - 1) + 'Z', WHITE, 2);
    return t + R(x - w / 2, y - h / 2, w, h, WHITE, 8, 2) + L(tx - 3.2, y + h / 2 - 0.5, tx + 4.2, y + h / 2 - 0.5, 2.6, WHITE) + (icon ? ico(icon, x, y, isc || (Math.min(w, h) / 22)) : '');
  }

  /* ---------- đồ vật ---------- */
  var OB = {
    book: function () { return R(-11, -16, 22, 16, CORAL, 2.5) + L(-7, -16, -7, 0, 1.6) + R(-9, -14, 16, 3, WHITE, 1, 1.4) + L(-3, -7, 8, -7, 1.6, '#fff'); },
    openbook: function () { return P('M0,-10 Q-10,-16 -20,-12 L-20,0 Q-10,-4 0,0 Q10,-4 20,0 L20,-12 Q10,-16 0,-10Z', WHITE, 2) + L(0, -10, 0, 0, 1.8) + L(-15, -8, -5, -8, 1.4, GREYD) + L(-15, -4, -5, -4, 1.4, GREYD) + L(5, -8, 15, -8, 1.4, GREYD) + L(5, -4, 15, -4, 1.4, GREYD); },
    pen: function () { return '<g transform="rotate(-35)">' + R(-3, -26, 6, 34, GOLD, 2) + P('M-3,8 L0,15 L3,8Z', '#fff', 1.8) + R(-3, -26, 6, 7, PLUM, 2) + '</g>'; },
    bag: function () { return P('M-9,-30 Q0,-40 9,-30', null, 3) + R(-13, -30, 26, 30, PLUM, 9) + R(-9, -17, 18, 11, '#c46a92', 3, 1.8) + L(-4, -22, 4, -22, 2, '#fff'); },
    umbrella: function () { return L(0, -30, 0, -4, 2.2) + P('M0,-4 Q0,2 -5,2', null, 2.4) + P('M-24,-30 Q-22,-52 0,-52 Q22,-52 24,-30 Q18,-35 12,-30 Q6,-35 0,-30 Q-6,-35 -12,-30 Q-18,-35 -24,-30Z', CORAL, 2.2); },
    key: function () { return C(-9, 0, 7, GOLD, 2) + C(-9, 0, 2.4, WHITE, 1.4) + R(-3, -2.4, 20, 4.8, GOLD, 1.5) + R(10, 2, 3.4, 5, GOLD, 1, 1.8) + R(15, 2, 3.4, 4, GOLD, 1, 1.8); },
    cup: function () { return P('M20,-16 Q30,-16 30,-8 Q30,0 20,0', null, 3) + P('M0,-24 L22,-24 L20,0 Q10,6 2,0Z', WHITE, 2) + L(4, -16, 18, -16, 3, SKY); },
    table: function () { return R(-34, -4, 68, 7, WOOD, 2.5) + R(-29, 3, 6, 26, WOODD, 1.5) + R(23, 3, 6, 26, WOODD, 1.5); },
    chair: function () { return R(-14, -40, 5, 30, WOODD, 1.5) + R(-14, -42, 24, 7, WOOD, 2.5) + R(-14, -12, 28, 6, WOOD, 2.5) + R(-14, -6, 5, 28, WOODD, 1.5) + R(9, -6, 5, 28, WOODD, 1.5); },
    bed: function () { return R(-38, -10, 76, 22, WOODD, 3) + R(-36, -22, 72, 14, MINTL, 4) + R(-34, -28, 22, 10, WHITE, 4) + R(-38, -30, 6, 42, WOOD, 2); },
    window: function () { return R(-24, -42, 48, 46, SKYL, 3) + L(0, -42, 0, 4, 2.2) + L(-24, -19, 24, -19, 2.2) + P('M-18,-8 L-8,-30', null, 1.2).replace(K, '#fff'); },
    door: function () { return R(-18, -60, 36, 60, WOOD, 3) + R(-12, -52, 24, 22, WOODD, 2) + C(10, -26, 2.6, GOLD, 1.6); },
    lamp: function () { return P('M-14,-40 L14,-40 L8,-58 L-8,-58Z', GOLD, 2.2) + L(0, -40, 0, -6, 2.4) + E(0, -3, 11, 4, WOODD, 2); },
    phone: function () { return R(-8, -26, 16, 28, K, 4, 2) + R(-6, -22, 12, 18, SKYL, 1, 1.2) + C(0, -1, 1.2, '#fff', 0); },
    clock: function (h, m) { var a = (h % 12 + m / 60) * 30, b = m * 6, s = ''; for (var i = 0; i < 12; i++) { var t = i * 30 * Math.PI / 180; s += L((26 * Math.sin(t)).toFixed(1), (-26 * Math.cos(t)).toFixed(1), (30 * Math.sin(t)).toFixed(1), (-30 * Math.cos(t)).toFixed(1), i % 3 ? 1.2 : 2.4); } return C(0, 0, 36, WHITE, 3) + s + '<g transform="rotate(' + b + ')">' + L(0, 0, 0, -26, 2.4) + '</g><g transform="rotate(' + a + ')">' + L(0, 0, 0, -17, 4, PLUM) + '</g>' + C(0, 0, 3, K, 0); },
    cake: function () { return R(-22, -16, 44, 18, GOLDL, 3) + P('M-22,-16 Q-16,-10 -11,-16 Q-5,-10 0,-16 Q6,-10 11,-16 Q16,-10 22,-16', PLUML, 2) + R(-22, 2, 44, 8, CORALL, 3) + L(-9, -16, -9, -26, 2.4) + L(0, -16, 0, -26, 2.4) + L(9, -16, 9, -26, 2.4) + P('M-9,-27 Q-12,-31 -9,-34 Q-6,-31 -9,-27Z', GOLD, 1.2) + P('M0,-27 Q-3,-31 0,-34 Q3,-31 0,-27Z', GOLD, 1.2) + P('M9,-27 Q6,-31 9,-34 Q12,-31 9,-27Z', GOLD, 1.2); },
    cal: function (hl, w, h) { w = w || 56; h = h || 56; var s = R(-w / 2, -h, w, h, WHITE, 4) + R(-w / 2, -h, w, 14, CORAL, 4); for (var r = 0; r < 3; r++)for (var c = 0; c < 4; c++) s += R(-w / 2 + 6 + c * 12, -h + 20 + r * 11, 8, 7, hl === r * 4 + c ? GOLD : GREY, 1.5, 1.2); return s; },
    nametag: function () { return R(-34, -46, 68, 46, WHITE, 6, 2.5) + R(-34, -46, 68, 16, PLUM, 6, 2.5) + R(-34, -36, 68, 6, PLUM, 0, 0) + L(-34, -30, 34, -30, 2.5) + P('M-20,-14 Q-12,-24 -4,-14 T12,-14 T26,-14', null, 3); },
    globe: function () { return C(0, 0, 28, SKYL, 2.5) + P('M-14,-14 Q-6,-24 4,-18 Q8,-10 0,-6 Q-4,2 -12,0 Q-20,-6 -14,-14Z', MINT, 1.8) + P('M10,2 Q20,0 22,8 Q16,18 8,14Z', MINT, 1.8) + P('M-28,0 Q0,-8 28,0', null, 1.2).replace(K, GREYD) + P('M-28,0 Q0,8 28,0', null, 1.2).replace(K, GREYD); },
    pin: function () { return P('M0,0 C-12,-16 -14,-30 0,-30 C14,-30 12,-16 0,0Z', CORAL, 2.2) + C(0, -22, 4.4, '#fff', 1.8); },
    house: function () { return P('M-30,-30 L0,-56 L30,-30Z', CORAL, 2.5) + R(-26, -30, 52, 30, WHITE, 3) + R(-6, -22, 12, 22, WOOD, 2) + R(-22, -24, 11, 10, SKYL, 1.5, 1.8) + R(11, -24, 11, 10, SKYL, 1.5, 1.8); },
    sky: function (n) { var d = [[-38, 40], [-22, 58], [-4, 34], [12, 66], [30, 46], [44, 30]], s = ''; for (var i = 0; i < Math.min(n || 6, 6); i++) { s += R(d[i][0], -d[i][1], 17, d[i][1], i % 2 ? '#bfa7cf' : '#a9cfe0', 1.5, 2); for (var r = 0; r < 4; r++)s += R(d[i][0] + 3, -d[i][1] + 6 + r * 11, 4, 5, '#fff', 0.5, 0) + R(d[i][0] + 10, -d[i][1] + 6 + r * 11, 4, 5, '#fff', 0.5, 0); } return s; },
    building: function (kind) { var base = R(-32, -40, 64, 40, kind === 'office' ? '#bfa7cf' : '#f1e0b8', 3) + P('M-36,-40 L0,-60 L36,-40Z', kind === 'office' ? '#8a6fa3' : CORAL, 2.4); for (var i = 0; i < 4; i++)base += R(-26 + i * 14, -32, 8, 14, SKYL, 1, 1.6); return base + R(-6, -14, 12, 14, WOOD, 1.5, 2); },
    laptop: function () { return R(-18, -26, 36, 24, '#e9e2ef', 3) + R(-15, -23, 30, 18, SKYL, 1.5, 1.6) + P('M-24,-2 L24,-2 L20,4 L-20,4Z', GREY, 2); },
    board: function () { return R(-40, -50, 80, 52, '#6aa88c', 3, 3) + P('M-30,-38 L-6,-38', null, 2.4).replace(K, '#fff') + P('M-30,-28 L20,-28', null, 2.4).replace(K, '#fff') + P('M-30,-18 L4,-18', null, 2.4).replace(K, '#fff'); },
    paper: function () { return R(-18, -26, 36, 28, WHITE, 2, 2) + L(-12, -18, 12, -18, 1.6, GREYD) + L(-12, -11, 12, -11, 1.6, GREYD) + L(-12, -4, 4, -4, 1.6, GREYD); },
    snail: function () { return P('M-22,0 Q-22,-8 -14,-8 L16,-8 Q26,-8 26,0Z', '#f1d6a5', 2) + P('M24,-6 L30,-22', null, 2.2) + C(30, -23, 2.4, '#fff', 1.6) + C(0, -16, 15, CORALL, 2.2) + P('M0,-16 m-3,0 a3,3 0 1 1 6,0 a6,6 0 1 1 -12,0 a9,9 0 1 1 18,0', null, 1.6); },
    hourglass: function () { return P('M-9,-20 L9,-20 L1,-8 L9,4 L-9,4 L-1,-8Z', '#fff', 2) + R(-11, -23, 22, 3, WOODD, 1, 1.6) + R(-11, 4, 22, 3, WOODD, 1, 1.6) + P('M-4,0 L4,0 L0,-4Z', GOLD, 0); },
    chairs: function () { return OB.chair(); },
    tub: function () { return R(-26, -16, 52, 18, WHITE, 8) + L(-16, 2, -18, 8, 3) + L(16, 2, 18, 8, 3) + P('M-18,-16 L-18,-28 Q-18,-34 -12,-34', null, 3) + C(-12, -34, 2, GREYD, 1.4); },
    stove: function () { return R(-26, -34, 52, 34, GREY, 4) + R(-20, -22, 40, 16, WHITE, 2, 1.8) + C(-14, -30, 3.2, K, 0) + C(0, -30, 3.2, K, 0) + C(14, -30, 3.2, K, 0) + E(-10, -44, 12, 6, '#d8d1d9', 2) + R(-22, -44, 24, 12, '#b7aebc', 2); },
    desk: function () { return R(-40, -22, 80, 7, WOOD, 2.5) + R(-36, -15, 6, 30, WOODD, 1.5) + R(30, -15, 6, 30, WOODD, 1.5); }
  };
  function ob(n, x, y, s, a, b) { return G(x, y, s || 1, OB[n](a, b)); }

  /* ---------- nền ---------- */
  function sv(bg, inner, ground) {
    var gr = ground === false ? '' : '<rect x="0" y="100" width="160" height="20" fill="rgba(59,43,61,.09)"/>';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" focusable="false"><rect width="160" height="120" fill="' + bg + '"/>' + gr + inner + '</svg>';
  }
  function hashStr(s) { var h = 0; for (var i = 0; i < s.length; i++)h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
  function bgOf(k) { return BGS[hashStr(k.split(':')[0]) % BGS.length]; }

  /* ---------- tập hợp cảnh ---------- */
  var S = {}, A = {};
  function duo(c1, c2, a1, a2, i1, i2, o1, o2) { // hai người đối diện nhau
    return pp(52, 104, Object.assign({ c: c1, a: a1 || 'd' }, o1 || {})) + pp(108, 104, Object.assign({ c: c2, a: a2 || 'd', f: 1 }, o2 || {}));
  }
  // chào hỏi
  S.wave = function () { return [bgOf('wave'), duo('anna', 'lan', 'w', 'w', 0, 0, { m: 'happy' }, { m: 'happy' }) + star(80, 22, 7) + star(30, 40, 4) + star(132, 36, 4)]; };
  S.morning = function () { return ['#fde3d3', P('M0,86 Q40,64 80,86 T160,86 L160,120 L0,120Z', '#cfe6c9', 2) + '<g>' + C(110, 72, 22, GOLD, 2.4) + '</g>' + P('M0,86 Q40,70 80,86 T160,86 L160,100 L0,100Z', '#a9d6b4', 2) + L(110, 40, 110, 32, 2.4, GOLD) + L(135, 52, 141, 46, 2.4, GOLD) + L(85, 52, 79, 46, 2.4, GOLD) + pp(44, 106, { c: 'lan', a: 'w', m: 'happy', sc: 1.05 })]; };
  S.afternoon = function () { return [SKYL, C(120, 26, 14, GOLD, 2.4) + L(120, 4, 120, 0, 2.4, GOLD) + L(140, 12, 143, 8, 2.4, GOLD) + L(142, 30, 148, 30, 2.4, GOLD) + L(98, 12, 95, 8, 2.4, GOLD) + pp(58, 106, { c: 'lan', a: 'w', m: 'happy', back: G(4, -8, 0.8, OB.bag()) })]; };
  S.bye = function () { return [CORALL, ob('door', 124, 106, 1.1) + pp(60, 106, { c: 'lan', a: 'w', f: 1, m: 'happy' }) + L(88, 56, 98, 56, 2.4, GREYD) + L(88, 64, 100, 64, 2.4, GREYD) + L(90, 72, 98, 72, 2.4, GREYD)]; };
  S.nametag = function () { return [bgOf('nametag'), ob('nametag', 80, 84, 1.5)]; };
  S.spellq = function () { return [bgOf('spellq'), pp(46, 106, { c: 'anna', a: 'hold', m: 'smile' }) + bub(100, 30, 54, 38, '?', 'l') + tiles(['L', 'A', 'N'], 112, 88)]; };
  function tiles(arr, x, y) { var s = ''; for (var i = 0; i < arr.length; i++) { var tx = x - arr.length * 11 + i * 22; s += R(tx - 1, y - 20, 20, 22, WHITE, 4, 2) + L(tx + 4, y - 6, tx + 14, y - 6, 2.4, PLUM); } return s; }
  S.spellans = function () { return [bgOf('spellans'), tiles(['L', 'A', 'N'], 94, 96) + pp(34, 106, { c: 'lan', a: 'p', m: 'happy' }) + L(60, 60, 60, 62, 1)]; };
  S.intro = function () { return [bgOf('intro'), pp(60, 106, { c: 'lan', a: 'h', m: 'happy', sc: 1.1 }) + bub(112, 38, 40, 30, 'name', 'l')]; };
  S.whatname = function () { return [bgOf('whatname'), pp(52, 106, { c: 'anna', a: 'p', m: 'smile' }) + bub(114, 34, 44, 34, '?', 'l') + ico('name', 114, 34, 0.0001)]; };
  function shake() {
    return pp(56, 106, { c: 'anna', a: 'p', m: 'happy' }) + pp(104, 106, { c: 'lan', a: 'pl', f: 1, m: 'happy' });
  }
  S.handshake = function () { return [bgOf('handshake'), pp(54, 106, { c: 'anna', a: 'p', m: 'happy' }) + pp(106, 106, { c: 'lan', a: 'p', f: 1, m: 'happy' }) + C(80, 65, 5, SK[0], 2)]; };
  S.handshake2 = function () { return [bgOf('handshake2'), pp(54, 106, { c: 'anna', a: 'p', m: 'happy' }) + pp(106, 106, { c: 'lan', a: 'p', f: 1, m: 'happy' }) + C(80, 65, 5, SK[0], 2) + bub(40, 24, 28, 22, 'heart', 'r') + bub(120, 24, 28, 22, 'heart', 'l')]; };
  S.howru = function () { return [bgOf('howru'), pp(50, 106, { c: 'anna', a: 'hold', m: 'smile' }) + bub(108, 34, 52, 40, 'smile', 'l') + ico('?', 128, 18, 0.8) + pp(116, 106, { c: 'lan', a: 'd', f: 1, m: 'smile', sc: 0.01 })]; };
  S.fine = function () { return [bgOf('fine'), pp(80, 106, { c: 'lan', a: 'hup', m: 'smile', sc: 1.1 }) + thumb(80 + 17 * 1.1, 106 - 70 * 1.1)]; };
  S.great = function () { return [bgOf('great'), pp(80, 106, { c: 'lan', a: 'u', m: 'happy', sc: 1.1 }) + star(34, 40, 8) + star(128, 34, 8) + star(120, 78, 5) + star(40, 80, 5)]; };
  S.tired = function () { return [bgOf('tired'), pp(70, 106, { c: 'lan', a: 'd', m: 'tired', sc: 1.1, extra: P('M-9,-52 Q-7,-49 -5,-52', null, 0).replace('stroke-width="0"', 'stroke-width="0"') }) + bub(118, 36, 40, 30, 'zz', 'l')]; };
  S.andyou = function () { return [bgOf('andyou'), pp(46, 106, { c: 'lan', a: 'p', m: 'smile' }) + pp(112, 106, { c: 'anna', a: 'd', f: 1, m: 'smile' }) + bub(112, 26, 36, 26, '?', 'd') + L(66, 58, 86, 58, 2.4, PLUM)]; };
  S.goodnight = function () { return [NAVY, C(126, 26, 14, '#f6e7a8', 2) + C(132, 22, 12, NAVY, 0) + star(30, 24, 5, '#f6e7a8') + star(70, 40, 4, '#f6e7a8') + star(100, 18, 4, '#f6e7a8') + '<rect x="0" y="100" width="160" height="20" fill="rgba(0,0,0,.25)"/>' + pp(58, 106, { s: '#8b78c9', k: SK[1], h: '#2f2433', hs: 'long', a: 'w', m: 'tired', sc: 1.05 }) + bub(112, 60, 34, 24, 'zz', 'l')]; };
  S.seeyou = function () { return [bgOf('seeyou'), pp(46, 106, { c: 'lan', a: 'w', m: 'happy' }) + pp(112, 106, { c: 'anna', a: 'wl', f: 1, m: 'happy' }) + bub(80, 30, 40, 32, 'cal', 'd')]; };
  S.niceday = function () { return [bgOf('niceday'), C(122, 30, 15, GOLD, 2.4) + C(117, 27, 1.4, K, 0) + C(127, 27, 1.4, K, 0) + P('M115,34 Q122,40 129,34', null, 1.8) + pp(50, 106, { c: 'anna', a: 'w', m: 'happy' }) + heart(92, 40, 1.4)]; };
  S.welcome = function () { return [bgOf('welcome'), '<path d="M0,16 Q40,34 80,16 T160,16" fill="none" stroke="' + K + '" stroke-width="1.6"/>' + tri(20, 24, CORAL) + tri(50, 27, GOLD) + tri(80, 22, MINT) + tri(110, 27, PLUM) + tri(140, 24, CORAL) + ob('door', 36, 106, 1) + pp(108, 106, { c: 'anna', a: 's', m: 'happy', f: 1 })]; };
  function tri(x, y, f) { return P('M' + (x - 7) + ',' + (y - 5) + ' L' + (x + 7) + ',' + (y - 5) + ' L' + x + ',' + (y + 10) + 'Z', f, 1.6); }
  S.youtoo = function () { return [bgOf('youtoo'), pp(50, 106, { c: 'lan', a: 'w', m: 'happy' }) + pp(110, 106, { c: 'anna', a: 'w', f: 1, m: 'happy' }) + bub(40, 30, 28, 22, 'heart', 'r') + bub(120, 30, 28, 22, 'heart', 'l')]; };
  S.thanks = function () { return [bgOf('thanks'), pp(52, 106, { c: 'lan', a: 'hold', m: 'happy', extra: G(0, -28, 0.9, ico('gift', 0, 0, 1.6)) }) + pp(114, 106, { c: 'anna', a: 'pl', f: 1, m: 'smile' }) + heart(82, 44, 1.2)]; };
  S.thanks2 = function () { return [bgOf('thanks2'), pp(44, 106, { c: 'lan', a: 'hold', m: 'happy', extra: G(0, -28, 0.9, ico('gift', 0, 0, 1.6)) }) + pp(116, 106, { c: 'anna', a: 'pl', f: 1, m: 'happy' }) + heart(78, 40, 1.3) + heart(96, 54, 1) + heart(64, 56, 0.9)]; };
  // đại từ
  S.point_i = function () { return [bgOf('point_i'), pp(40, 106, { c: 'anna', sc: 0.9 }) + pp(122, 106, { c: 'tom', sc: 0.9, f: 1 }) + ring(80, 70, 38) + pp(80, 106, { c: 'lan', a: 'h', m: 'happy', sc: 1.1 })]; };
  S.point_you = function () { return [bgOf('point_you'), pp(40, 106, { c: 'lan', a: 'p', m: 'smile' }) + ring(118, 70, 38) + pp(118, 106, { c: 'anna', a: 'd', f: 1, m: 'smile', sc: 1.05 })]; };
  S.point_he = function () { return [bgOf('point_he'), pp(36, 106, { c: 'lan', a: 'p', m: 'smile', sc: 0.95 }) + pp(84, 106, { c: 'sara', sc: 0.85, f: 1 }) + ring(124, 70, 36) + pp(124, 106, { c: 'minh', a: 'd', f: 1, m: 'smile' })]; };
  S.point_she = function () { return [bgOf('point_she'), pp(36, 106, { c: 'lan', a: 'p', m: 'smile', sc: 0.95 }) + pp(84, 106, { c: 'minh', sc: 0.85, f: 1 }) + ring(124, 70, 36) + pp(124, 106, { c: 'sara', a: 'd', f: 1, m: 'smile' })]; };
  S.friends = function () { return [bgOf('friends'), ring(80, 70, 56).replace('r="56"', 'r="1"') + pp(60, 106, { c: 'lan', a: 'c', m: 'happy' }) + pp(100, 106, { c: 'minh', a: 'c', m: 'happy', f: 1 }) + heart(80, 30, 1.4)]; };
  S.where_q = function () { return [bgOf('where_q'), ob('globe', 70, 76, 1.2) + bub(124, 34, 36, 30, '?', 'l')]; };
  S.from_vn = function () { return [bgOf('from_vn'), ob('globe', 72, 76, 1.2) + G(88, 60, 1, OB.pin())]; };
  S.ask_city = function () { return [bgOf('ask_city'), pp(52, 106, { c: 'tom', a: 'hold', m: 'smile' }) + bub(116, 36, 52, 40, 'pin', 'l') + ico('?', 140, 16, 0.8)]; };
  S.yes_nod = function () { return [bgOf('yes_nod'), pp(58, 106, { c: 'lan', a: 'd', m: 'happy', sc: 1.1 }) + bub(116, 40, 40, 34, 'check', 'l') + P('M52,26 L56,22 L60,26', null, 1.8)]; };
  S.no_shake = function () { return [bgOf('no_shake'), pp(58, 106, { c: 'lan', a: 'd', m: 'flat', sc: 1.1 }) + bub(116, 40, 40, 34, 'cross', 'l') + L(40, 38, 36, 38, 1.8) + L(76, 38, 80, 38, 1.8)]; };
  S.speak_vi = function () { return [bgOf('speak_vi'), pp(56, 106, { c: 'lan', a: 'd', m: 'open', sc: 1.1 }) + bub(116, 38, 50, 36, 'wave', 'l') + R(110, 66, 12, 8, '#d8403c', 1, 1.4).replace('#d8403c', CORAL)]; };
  S.speak_little = function () { return [bgOf('speak_little'), pp(56, 106, { c: 'lan', a: 'd', m: 'smile', sc: 1.1 }) + bub(116, 38, 44, 32, 'wave1', 'l')]; };
  S.do_speak = function () { return [bgOf('do_speak'), pp(50, 106, { c: 'tom', a: 'hold' }) + bub(112, 36, 54, 38, '?', 'l') + ico('wave', 112, 36, 0.001)]; };
  S.learning = function () { return [bgOf('learning'), pp(56, 106, { c: 'lan', a: 'hold', m: 'smile', extra: G(0, -26, 0.9, OB.openbook()) }) + bub(118, 36, 44, 32, 'bulb', 'l')]; };
  S.city = function () { return [bgOf('city'), ob('sky', 80, 106, 1.3)]; };
  S.lives_city = function () { return [bgOf('lives_city'), ob('sky', 100, 106, 1.1) + pp(40, 106, { c: 'lan', a: 'h', m: 'happy' }) + G(118, 40, 0.7, OB.pin())]; };
  S.where_live = function () { return [bgOf('where_live'), pp(50, 106, { c: 'anna', a: 'hold', m: 'smile' }) + bub(114, 34, 50, 36, 'house', 'l') + ico('?', 138, 14, 0.8)]; };
  S.with_family = function () { return [bgOf('with_family'), ob('house', 60, 104, 1.5) + pp(120, 106, { c: 'lan', sc: 0.8, a: 'w', m: 'happy' }) + pp(140, 106, { c: 'kid', sc: 0.55 }) + heart(122, 28, 1.1)]; };
  S.not_teacher = function () { return [bgOf('not_teacher'), ob('board', 80, 74, 1) + pp(112, 106, { c: 'anna', a: 'p', f: 1, sc: 0.9 }) + C(80, 48, 24, 'none', 0).replace('fill="none"', 'fill="none"') + L(46, 22, 112, 80, 4, CORAL) + L(112, 22, 46, 80, 4, CORAL)]; };
  S.not_from = function () { return [bgOf('not_from'), ob('globe', 80, 78, 1.1) + L(52, 30, 108, 84, 4, CORAL) + L(108, 30, 52, 84, 4, CORAL)]; };
  S.not_students = function () { return [bgOf('not_students'), pp(34, 106, { c: 'tom', sc: 0.8 }) + pp(70, 106, { c: 'minh', sc: 0.8 }) + pp(106, 106, { c: 'ben', sc: 0.8 }) + L(24, 40, 120, 100, 4, CORAL) + L(120, 40, 24, 100, 4, CORAL)]; };
  S.correct_me = function () { return [bgOf('correct_me'), pp(52, 106, { c: 'lan', a: 'h', m: 'smile', sc: 1.05 }) + bub(116, 34, 34, 28, 'cross', 'l') + bub(116, 70, 34, 24, 'check', 'l')]; };
  S.passport = function () { return [bgOf('passport'), G(80, 100, 1.5, R(-26, -62, 52, 64, PLUM, 5, 2.6) + C(0, -36, 13, 'none', 2).replace('fill="none"', 'fill="#c46a92"') + P('M-13,-36 L13,-36 M0,-49 L0,-23', null, 1.4).replace(K, '#fff') + L(-14, -12, 14, -12, 2, GOLD))]; };
  S.passport_vn = function () { return [bgOf('passport_vn'), G(70, 100, 1.4, R(-26, -62, 52, 64, PLUM, 5, 2.6) + C(0, -36, 13, '#c46a92', 2) + L(-14, -12, 14, -12, 2, GOLD)) + pp(122, 106, { c: 'lan', a: 'h', m: 'happy', sc: 0.9 })]; };
  // số / thời gian
  S.blocks = function (n) {
    n = +n; var tens = Math.floor(n / 10), ones = n % 10, s = '', i, x0 = 80 - (tens * 13 + (ones ? 8 + Math.min(ones, 5) * 8 : 0)) / 2;
    if (n === 5) { for (i = 0; i < 5; i++)s += R(34 + i * 20, 54, 16, 16, GOLD, 3); return [bgOf('blocks'), s]; }
    for (i = 0; i < tens; i++) { s += R(x0 + i * 13, 28, 10, 64, MINT, 2); for (var t = 1; t < 10; t++)s += L(x0 + i * 13, 28 + t * 6.4, x0 + i * 13 + 10, 28 + t * 6.4, 1, K); }
    for (i = 0; i < ones; i++)s += R(x0 + tens * 13 + 8, 92 - 16 * (i + 1) + 4, 12, 12, GOLD, 3);
    return [bgOf('blocks'), s];
  };
  S.howmany = function () { var s = ''; for (var i = 0; i < 6; i++)s += C(40 + (i % 3) * 24, 62 + Math.floor(i / 3) * 24, 9, GOLD, 2); return [bgOf('howmany'), s + bub(122, 34, 38, 32, '?', 'l')]; };
  S.cake_q = function () { return [bgOf('cake_q'), ob('cake', 66, 92, 1.4) + bub(126, 40, 36, 30, '?', 'l')]; };
  S.cake = function () { return [bgOf('cake'), ob('cake', 80, 94, 1.5)]; };
  S.he_q = function () { return [bgOf('he_q'), pp(78, 106, { c: 'minh', m: 'smile', sc: 1.1, h: '#6d6470' }) + bub(120, 34, 36, 30, '?', 'l')]; };
  S.he_30 = function () { return [bgOf('he_30'), pp(78, 106, { c: 'minh', m: 'smile', sc: 1.1 }) + ob('cake', 128, 100, 0.55)]; };
  S.phone_q = function () { return [bgOf('phone_q'), ob('phone', 62, 100, 2.3) + bub(122, 36, 38, 32, '?', 'l')]; };
  S.phone_num = function () { var d = ''; for (var r = 0; r < 4; r++)for (var c = 0; c < 3; c++)d += C(-3.5 + c * 3.5, -17 + r * 4, 1, GREYD, 0); return [bgOf('phone_num'), G(80, 100, 2.5, OB.phone().replace(/<rect x="-6" y="-22"[^>]*>/, R(-6, -22, 12, 18, SKYL, 1, 1.2) + R(-5, -21, 10, 4, '#fff', 0.5, 0.8))) + '<g transform="translate(80 98) scale(2.5)">' + d.replace(/cy="-17"/g, 'cy="-14"') + '</g>']; };
  S.zero_big = function () {
    var ghost = function (x) { return '<circle cx="' + x + '" cy="62" r="10" fill="none" stroke="' + CORAL + '" stroke-width="2.6" stroke-dasharray="4 4" stroke-linecap="round"/>'; };
    return [bgOf('zero_big'), E(80, 86, 50, 13, WHITE, 3) + E(80, 85, 34, 8, '#eee6ef', 1.6) + ghost(58) + ghost(80) + ghost(102)];
  };
  S.right_q = function () { return [bgOf('right_q'), ob('phone', 54, 100, 1.9) + bub(116, 40, 44, 36, 'check', 'l') + ico('?', 140, 22, 0.8)]; };
  S.cal_q = function () { return [bgOf('cal_q'), ob('cal', 70, 100, 1.5, 5) + bub(128, 36, 34, 30, '?', 'l')]; };
  S.cal = function (a) { var days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'], idx = Math.max(0, days.indexOf(a)), s = ''; for (var i = 0; i < 7; i++)s += R(10 + i * 20, 44, 17, 40, i === idx ? GOLD : WHITE, 3) + (i === idx ? '' : '') + L(14 + i * 20, 54, 24 + i * 20, 54, 2, i === idx ? K : GREYD); return [bgOf('cal'), R(6, 30, 148, 60, '#f8f2fb', 6) + s + R(6, 22, 148, 12, CORAL, 4)]; };
  S.cal_tmr = function () { var s = ''; for (var i = 0; i < 7; i++)s += R(10 + i * 20, 44, 17, 40, i === 1 ? MINT : (i === 0 ? GOLDL : WHITE), 3) + L(14 + i * 20, 54, 24 + i * 20, 54, 2, GREYD); return [bgOf('cal_tmr'), R(6, 30, 148, 60, '#f8f2fb', 6) + s + R(6, 22, 148, 12, CORAL, 4) + P('M28,100 Q40,110 52,100', null, 2.4) + P('M48,96 L53,100 L47,104', null, 2.4)]; };
  S.bday_q = function () { return [bgOf('bday_q'), ob('cake', 56, 98, 1.2) + ob('cal', 118, 90, 0.7, 7) + bub(138, 26, 28, 24, '?', 'l')]; };
  S.bday_a = function () { return [bgOf('bday_a'), ob('cal', 70, 104, 1.6, 4) + ob('cake', 70, 64, 0.5) + heart(122, 40, 1.4)]; };
  S.clock_q = function () { return [bgOf('clock_q'), ob('clock', 66, 82, 1.1, 10, 10) + bub(126, 30, 32, 28, '?', 'l')]; };
  S.clock = function (h, m) { return [bgOf('clock'), ob('clock', 80, 62, 1.35, +h, +m || 0)]; };
  S.class_time = function () { return [bgOf('class_time'), ob('clock', 46, 60, 0.7, 6, 0) + ob('board', 112, 92, 0.8) + pp(80, 106, { c: 'lan', a: 'p', sc: 0.75 })]; };
  // đồ vật
  function one(n, sc, extra) { return function () { return [bgOf(n), G(80, 98, sc, OB[n]()) + (extra || '')]; }; }
  S.book = one('book', 2.6); S.pen = one('pen', 2.2); S.bag = one('bag', 1.9); S.umbrella = one('umbrella', 1.7);
  S.table = one('table', 1.5); S.chair = one('chair', 1.6); S.bed = one('bed', 1.4); S.window = function () { return [bgOf('window'), G(80, 102, 1.45, OB.window())]; };
  S.what_is = function () { return [bgOf('what_is'), pp(46, 106, { c: 'anna', a: 'p' }) + R(84, 70, 36, 30, GOLD, 4) + L(84, 82, 120, 82, 3, CORAL) + bub(122, 40, 30, 26, '?', 'd')]; };
  S.this_phone = function () { return [bgOf('this_phone'), pp(54, 106, { c: 'lan', a: 'hold', m: 'happy', extra: G(0, -28, 0.7, OB.phone()) }) + P('M84,64 L106,64 M100,58 L106,64 L100,70', null, 2.4).replace(K, PLUM)]; };
  S.that_bag = function () { return [bgOf('that_bag'), pp(36, 106, { c: 'lan', a: 'p', m: 'smile' }) + G(128, 96, 0.7, OB.bag()) + '<path d="M70,56 L112,56 M106,50 L112,56 L106,62" stroke="' + PLUM + '" stroke-width="2.4" fill="none" stroke-dasharray="4 4" stroke-linecap="round"/>']; };
  S.these_keys = function () { return [bgOf('these_keys'), pp(44, 106, { c: 'lan', a: 'hold', m: 'happy' }) + G(94, 86, 1, OB.key()) + G(100, 100, 1, OB.key())]; };
  S.those_books = function () { return [bgOf('those_books'), pp(34, 106, { c: 'lan', a: 'p', m: 'smile' }) + G(118, 100, 0.8, OB.book()) + G(130, 100, 0.8, OB.book()) + G(124, 84, 0.8, OB.book()) + '<path d="M66,56 L100,56" stroke="' + PLUM + '" stroke-width="2.4" stroke-dasharray="4 4" stroke-linecap="round"/>']; };
  S.there_lamp = function () { return [bgOf('there_lamp'), ob('table', 62, 90, 1.3) + G(56, 82, 1, OB.lamp()) + ring(56, 48, 26)]; };
  S.there_chairs = function () { return [bgOf('there_chairs'), G(54, 98, 1.5, OB.chair()) + G(110, 98, 1.5, OB.chair(), 1) + ring(82, 66, 56).replace('r="56"', 'r="0"')]; };
  S.where_my = function () { return [bgOf('where_my'), G(66, 78, 2.2, OB.key()) + bub(124, 34, 36, 30, '?', 'l')]; };
  S.prep = function (a) {
    if (a === 'on') return [bgOf('prep1'), ob('table', 80, 76, 1.8) + G(74, 62, 1.5, OB.key())];
    if (a === 'in') return [bgOf('prep2'), G(80, 102, 1.8, OB.bag()) + G(70, 48, 1.2, '<g transform="rotate(90)">' + OB.key() + '</g>')];
    return [bgOf('prep3'), G(60, 106, 1.6, OB.chair()) + G(60, 104, 0.55, OB.key())];
  };
  S.bathroom = function () { return [bgOf('bathroom'), G(80, 100, 2, OB.tub())]; };
  S.kitchen = function () { return [bgOf('kitchen'), G(80, 100, 1.9, OB.stove())]; };
  S.classroom = function () { return [bgOf('classroom'), ob('board', 80, 70, 1.3) + ob('desk', 40, 102, 0.55) + ob('desk', 120, 102, 0.55)]; };
  S.where_bath = function () { return [bgOf('where_bath'), pp(48, 106, { c: 'tom', a: 'hold', m: 'smile' }) + bub(114, 34, 50, 38, 'tub', 'l') + ico('?', 140, 16, 0.8)]; };
  S.over_there = function () { return [bgOf('over_there'), ob('door', 134, 106, 0.75) + pp(36, 106, { c: 'lan', a: 'p', m: 'happy' }) + '<path d="M72,56 L112,56" stroke="' + PLUM + '" stroke-width="2.4" stroke-dasharray="4 4" stroke-linecap="round"/>']; };
  // hỗ trợ
  S.dont_understand = function () { return [bgOf('dont_understand'), pp(62, 106, { c: 'lan', a: 's', m: 'sad', sc: 1.1 }) + bub(120, 38, 34, 30, '?', 'l') + L(30, 60, 26, 52, 1.6, GREYD)]; };
  S.repeat = function () { return [bgOf('repeat'), pp(46, 106, { c: 'lan', a: 'hold' }) + pp(118, 106, { c: 'kim', a: 'd', f: 1 }) + bub(112, 34, 38, 30, 'loop', 'd')]; };
  S.sorry_q = function () { return [bgOf('sorry_q'), pp(62, 106, { c: 'lan', a: 'ear', m: 'wow', sc: 1.1 }) + bub(120, 36, 34, 28, '?', 'l')]; };
  S.slow = function () { return [bgOf('slow'), G(80, 92, 2, OB.snail()) + L(26, 96, 40, 96, 2, GREYD)]; };
  S.slower = function () { return [bgOf('slower'), G(70, 92, 1.5, OB.snail()) + G(122, 96, 0.8, OB.snail()) + P('M30,30 L50,30 M44,25 L50,30 L44,35', null, 2.2).replace(K, PLUM)]; };
  S.write_down = function () { return [bgOf('write_down'), ob('paper', 56, 96, 2) + G(104, 90, 1.4, OB.pen())]; };
  S.help = function () { return [bgOf('help'), pp(52, 106, { c: 'lan', a: 'hup', m: 'sad', sc: 1.05 }) + bub(112, 38, 32, 28, '!', 'l') + pp(124, 106, { c: 'anna', a: 'd', f: 1, sc: 0.85 })]; };
  S.sure = function () { return [bgOf('sure'), pp(80, 106, { c: 'anna', a: 'hup', m: 'happy', sc: 1.05 }) + thumb(80 + 17 * 1.05, 106 - 68 * 1.05) + bub(30, 38, 30, 26, 'check', 'r')]; };
  S.show_me = function () { return [bgOf('show_me'), ob('paper', 120, 74, 1.8) + pp(54, 106, { c: 'kim', a: 'p', m: 'smile' }) + pp(90, 106, { c: 'lan', a: 'd', sc: 0.7 })]; };
  S.moment = function () { return [bgOf('moment'), pp(54, 106, { c: 'anna', a: 'hup', m: 'smile' }) + G(122, 90, 2.2, OB.hourglass())]; };
  S.sorry = function () { return [bgOf('sorry'), pp(54, 106, { c: 'lan', a: 'c', m: 'sad', sc: 1.05 }) + G(112, 100, 1.2, OB.cup()) + E(124, 102, 18, 4, SKYL, 1.8)]; };
  S.welcome_r = function () { return [bgOf('welcome_r'), pp(52, 106, { c: 'anna', a: 'p', m: 'happy' }) + pp(112, 106, { c: 'lan', a: 'd', f: 1, m: 'happy' }) + bub(52, 28, 32, 24, 'smile', 'r')]; };
  S.noprob = function () { return [bgOf('noprob'), pp(80, 106, { c: 'tom', a: 's', m: 'happy', sc: 1.1 }) + bub(126, 38, 30, 26, 'check', 'l')]; };
  S.excuse = function () { return [bgOf('excuse'), pp(34, 106, { c: 'minh', sc: 0.9 }) + pp(70, 106, { c: 'tom', sc: 0.9 }) + pp(116, 106, { c: 'lan', a: 'hup', m: 'smile', f: 1 }) + bub(130, 30, 22, 20, '!', 'd')]; };
  S.sit = function () { return [bgOf('sit'), R(46, 36, 6, 44, WOODD, 2) + R(46, 34, 14, 6, WOOD, 2) + pp(84, 98, { c: 'lan', a: 'hold', m: 'happy', sc: 1 }) + R(48, 82, 56, 7, WOOD, 3) + R(50, 89, 6, 17, WOODD, 1.5) + R(96, 89, 6, 17, WOODD, 1.5)]; };
  S.open_book = function () { return [bgOf('open_book'), pp(60, 106, { c: 'lan', a: 'hold', m: 'smile', extra: G(0, -28, 1, OB.openbook()) })]; };
  S.repeat_after = function () { return [bgOf('repeat_after'), pp(44, 106, { c: 'anna', a: 'p', m: 'open' }) + bub(110, 38, 40, 28, 'wave', 'l') + bub(130, 70, 34, 24, 'wave', 'l')]; };
  S.wait = function () { return [bgOf('wait'), pp(60, 106, { c: 'lan', a: 'hup', m: 'smile' }) + R(104, 98, 34, 5, GOLD, 2) + bub(122, 40, 32, 28, 'clock', 'd')]; };
  // A1.1
  S.job_q = function () { return [bgOf('job_q'), pp(50, 106, { c: 'ben', a: 'hold' }) + bub(114, 34, 48, 36, 'brief', 'l') + ico('?', 138, 16, 0.8)]; };
  S.student = function () { return [bgOf('student'), pp(80, 106, { c: 'lan', a: 'hold', m: 'smile', sc: 1.1, back: G(4, -8, 0.8, OB.bag()), extra: G(0, -24, 0.75, OB.book()) })]; };
  S.nurse = function () { return [bgOf('nurse'), pp(80, 106, { c: 'ben', s: WHITE, a: 'd', m: 'smile', sc: 1.1, cap: 1, front: P('M-3,-38 L3,-38 L3,-32 L9,-32 L9,-26 L3,-26 L3,-20 L-3,-20 L-3,-26 L-9,-26 L-9,-32 L-3,-32Z', CORAL, 1.4) })]; };
  S.teacher = function () { return [bgOf('teacher'), ob('board', 64, 72, 1) + pp(122, 106, { c: 'anna', a: 'pl', f: 0, m: 'smile', sc: 0.95 })]; };
  S.office = function () { return [bgOf('office'), pp(80, 104, { c: 'sara', a: 'hold', m: 'smile', sc: 1, extra: '' }) + G(80, 102, 1.2, OB.desk()) + G(80, 80, 1, OB.laptop())]; };
  S.university = function () { return [bgOf('university'), G(80, 104, 1.5, OB.building('uni')) + P('M60,18 L80,10 L100,18 L80,26Z', K, 1.6) + R(72, 24, 16, 6, K, 1, 1.2)]; };
  S.work_where = function () { return [bgOf('work_where'), G(66, 104, 1.1, OB.building('office')) + bub(124, 38, 34, 30, '?', 'l')]; };
  S.study_where = function () { return [bgOf('study_where'), G(66, 104, 1.1, OB.building('uni')) + bub(124, 38, 34, 30, '?', 'l')]; };
  S.what_study = function () { return [bgOf('what_study'), G(64, 98, 1.8, OB.book()) + G(66, 74, 1.8, OB.book()) + G(62, 50, 1.8, OB.book()) + bub(124, 34, 34, 30, '?', 'l')]; };
  S.teacher_who = function () { return [bgOf('teacher_who'), pp(60, 106, { c: 'anna', a: 'p', sc: 1.05 }) + bub(120, 36, 36, 30, '?', 'l')]; };
  S.why_learn = function () { return [bgOf('why_learn'), pp(52, 106, { c: 'ben', a: 'hold', m: 'smile' }) + bub(114, 34, 46, 36, 'bulb', 'l') + ico('?', 138, 14, 0.8)]; };
  S.because_work = function () { return [bgOf('because_work'), pp(52, 106, { c: 'lan', a: 'hold', m: 'smile' }) + bub(114, 36, 48, 38, 'brief', 'l')]; };
  S.city_q = function () { return [bgOf('city_q'), ob('sky', 66, 106, 1) + bub(124, 34, 34, 30, '?', 'l')]; };
  S.aboutyou = function () { return [bgOf('aboutyou'), pp(46, 106, { c: 'lan', a: 'p' }) + pp(114, 106, { c: 'sara', a: 'd', f: 1 }) + bub(114, 28, 30, 24, '?', 'd')]; };
  S.metoo = function () { return [bgOf('metoo'), pp(50, 106, { c: 'lan', a: 'hold', m: 'happy', extra: G(0, -26, 0.5, OB.cup()) }) + pp(110, 106, { c: 'sara', a: 'hold', f: 1, m: 'happy', extra: G(0, -26, 0.5, OB.cup()) }) + heart(80, 38, 1.6)]; };
  S.really = function () { return [bgOf('really'), pp(80, 106, { c: 'lan', a: 's', m: 'wow', sc: 1.1 }) + bub(128, 36, 30, 26, '!', 'l') + ico('?', 140, 56, 0.9)]; };
  S.interesting = function () { return [bgOf('interesting'), pp(54, 106, { c: 'lan', a: 'hold', m: 'happy' }) + bub(114, 36, 40, 32, 'bulb', 'l') + star(138, 70, 6)]; };
  S.isee = function () { return [bgOf('isee'), pp(54, 106, { c: 'lan', a: 'hup', m: 'happy' }) + bub(112, 34, 40, 32, 'bulb', 'l')]; };
  S.seat_free = function () { return [bgOf('seat_free'), G(110, 100, 1.5, OB.chair()) + pp(46, 106, { c: 'lan', a: 'p', m: 'smile' }) + bub(100, 22, 30, 22, '?', 'd')]; };
  S.join = function () { return [bgOf('join'), ob('table', 110, 98, 1.1) + pp(40, 106, { c: 'lan', a: 'hup', m: 'happy' }) + pp(132, 106, { c: 'ben', a: 'd', f: 1, m: 'smile', sc: 0.9 })]; };
  S.new_here = function () { return [bgOf('new_here'), pp(80, 106, { c: 'ben', a: 's', m: 'wow', back: G(0, -14, 0.8, OB.bag()) }) + bub(30, 36, 28, 24, '?', 'r') + bub(130, 36, 28, 24, '?', 'l')]; };
  S.know_anna = function () { return [bgOf('know_anna'), pp(36, 106, { c: 'lan', sc: 0.85 }) + pp(124, 106, { c: 'ben', f: 1, sc: 0.85 }) + pp(80, 84, { c: 'anna', sc: 0.75 }) + '<path d="M44,52 L72,44 M116,52 L88,44" stroke="' + PLUM + '" stroke-width="2.2" stroke-dasharray="4 3"/>' + ico('?', 80, 16, 1)]; };
  S.nice_talking = function () { return [bgOf('nice_talking'), pp(50, 106, { c: 'lan', a: 'w', m: 'happy' }) + pp(112, 106, { c: 'ben', a: 'wl', f: 1, m: 'happy' }) + bub(80, 28, 28, 22, 'heart', 'd')]; };
  // A1.2
  S.sib_q = function () { return [bgOf('sib_q'), pp(34, 106, { c: 'lan', sc: 0.85 }) + pp(80, 106, { c: 'minh', sc: 0.7 }) + pp(120, 106, { c: 'kid', sc: 0.6 }) + bub(80, 24, 28, 22, '?', 'd')]; };
  S.two_sibs = function () { return [bgOf('two_sibs'), pp(40, 106, { c: 'minh', sc: 0.9 }) + pp(80, 106, { c: 'lan', sc: 1, a: 'h', m: 'happy' }) + pp(122, 106, { c: 'mai', sc: 0.85 }) + star(80, 22, 7)]; };
  S.two_kids = function () { return [bgOf('two_kids'), pp(78, 106, { c: 'sara', sc: 1, a: 'c', m: 'happy' }) + pp(34, 106, { c: 'kid', sc: 0.55 }) + pp(126, 106, { c: 'kid', sc: 0.55, s: CORAL, hs: 'long', f: 1 })]; };
  S.only_child = function () { return [bgOf('only_child'), pp(80, 106, { c: 'kid', sc: 0.95, a: 'u', m: 'happy' }) + star(80, 22, 9) + star(40, 40, 5) + star(122, 44, 5)]; };
  S.no_sibs = function () { return [bgOf('no_sibs'), pp(46, 106, { c: 'kid', sc: 0.95, m: 'flat' }) + bub(116, 38, 36, 30, 'cross', 'l')]; };
  S.intro_sister = function () { return [bgOf('intro_sister'), pp(40, 106, { c: 'lan', a: 'p', m: 'happy' }) + pp(112, 106, { c: 'mai', f: 1, m: 'smile', sc: 1.05 }) + heart(76, 36, 1.3)]; };
  S.meet_friend = function () { return [bgOf('meet_friend'), pp(40, 106, { c: 'lan', a: 'p', m: 'happy' }) + pp(112, 106, { c: 'minh', f: 1, m: 'happy', a: 'w' })]; };
  S.his_name = function () { return [bgOf('his_name'), pp(60, 106, { c: 'minh', m: 'smile', sc: 1.05, front: R(-7, -36, 14, 8, WHITE, 1.5, 1.4) }) + G(122, 82, 0.8, OB.nametag())]; };
  S.her_name = function () { return [bgOf('her_name'), pp(60, 106, { c: 'mai', g: 0, m: 'smile', sc: 1.05, front: R(-7, -36, 14, 8, WHITE, 1.5, 1.4) }) + G(122, 82, 0.8, OB.nametag())]; };
  S.best_friend = function () { return [bgOf('best_friend'), pp(60, 106, { c: 'lan', a: 'c', m: 'happy' }) + pp(100, 106, { c: 'minh', a: 'c', f: 1, m: 'happy' }) + heart(80, 30, 1.6) + star(34, 44, 5) + star(128, 44, 5)]; };
  // gia đình dạng cây
  S.fam = function (role) {
    var rel = {
      grandmother: { c: 'anna', hs: 'bun', h: '#cfc6d0', s: '#8b78c9', dress: 1, g: 1, sc: 1.05 },
      grandfather: { c: 'tom', hs: 'grey', s: '#7f8fcf', sc: 1.05, g: 1 },
      mother: { c: 'sara', dress: 1, hs: 'long', sc: 1.15 },
      father: { c: 'ben', s: '#5fae92', sc: 1.15 },
      sister: { c: 'mai', g: 0, s: CORAL, hs: 'long', sc: 1 },
      brother: { c: 'minh', sc: 1 }
    }[role];
    var s = heart(80, 30, 1.7) + pp(42, 106, { c: 'lan', sc: 0.95, s: GOLD, m: 'happy', a: 'p' }) + star(42, 22, 7)
      + pp(118, 106, Object.assign({}, rel, { m: 'smile', a: 'pl' }));
    return [bgOf('fam'), s];
  };
  S.photo_frame = function (people, bg) { return [bg || bgOf('photo'), R(14, 10, 132, 100, WOOD, 6, 3) + R(22, 18, 116, 84, '#f0e8f5', 3, 2) + people]; };
  S.family_photo_inner = function () { return pp(40, 100, { c: 'sara', dress: 1, sc: 0.7 }) + pp(64, 100, { c: 'ben', s: '#5fae92', sc: 0.7 }) + pp(88, 100, { c: 'mai', sc: 0.65 }) + pp(108, 100, { c: 'minh', sc: 0.55 }) + pp(126, 100, { c: 'kid', sc: 0.5 }); };
  S.ppl = function (a) {
    a = String(a).split(',');
    var tall = a.indexOf('tall') >= 0, short = a.indexOf('short') >= 0, lg = a.indexOf('long') >= 0, gl = a.indexOf('glasses') >= 0, sh = a.indexOf('shorthair') >= 0;
    if (tall || short) {
      var big = pp(52, 106, { c: lg ? 'mai' : 'minh', g: gl, sc: 1.2, hs: lg ? 'long' : 'short' }), small = pp(112, 106, { c: 'kid', sc: 0.75 });
      var hi = tall ? '<circle cx="52" cy="48" r="38" fill="none" stroke="' + PLUM + '" stroke-width="2.8" stroke-dasharray="5 4"/>' : '<circle cx="112" cy="76" r="26" fill="none" stroke="' + PLUM + '" stroke-width="2.8" stroke-dasharray="5 4"/>';
      if (short) { big = pp(52, 106, { c: 'minh', sc: 1.2 }); small = pp(112, 106, { c: 'minh', s: CORAL, sc: 0.75, hs: 'short' }); }
      return [bgOf('ppl'), L(14, 106 - 77, 22, 106 - 77, 2, GREYD) + big + small + hi];
    }
    var who = lg ? { c: 'lan', hs: 'long', sc: 2.2 } : sh ? { c: 'minh', hs: 'short', sc: 2.2 } : { c: 'sara', hs: 'short', g: 1, sc: 2.2 };
    if (gl) who = { c: 'minh', hs: 'short', g: 1, sc: 2.2 };
    return [bgOf('ppl'), pp(80, 184, who)];
  };
  S.trait = function (t) {
    var m = {
      friendly: pp(52, 106, { c: 'lan', a: 'w', m: 'happy' }) + pp(112, 106, { c: 'sara', a: 'wl', f: 1, m: 'happy' }) + heart(80, 36, 1.5),
      funny: pp(50, 106, { c: 'tom', a: 'hold', m: 'open' }) + bub(50, 26, 24, 20, 'smile', 'd') + pp(114, 106, { c: 'lan', a: 'hold', f: 1, m: 'happy' }) + L(100, 40, 94, 34, 2, GREYD) + L(128, 40, 134, 34, 2, GREYD),
      shy: R(60, 50, 22, 56, WOOD, 3) + pp(100, 106, { c: 'lan', a: 'd', m: 'shy', f: 1 }) + R(78, 44, 16, 64, WOOD, 3, 0) + pp(60, 106, { c: 'minh', a: 'd', m: 'shy', sc: 1 }).replace(/.*/, '') + pp(46, 106, { c: 'ben', a: 'c', m: 'shy' }),
      kind: pp(46, 106, { c: 'lan', a: 'hold', m: 'happy' }) + G(70, 98, 0.9, OB.bag()) + pp(122, 106, { c: 'anna', a: 'd', f: 1, m: 'happy', sc: 0.9 }) + heart(62, 36, 1.3),
      quiet: pp(60, 106, { c: 'ben', a: 'hold', m: 'flat', extra: G(0, -26, 0.9, OB.openbook()) }) + bub(118, 34, 34, 26, 'dots', 'l'),
      hardworking: ob('desk', 80, 104, 1.3) + G(80, 82, 1.2, OB.laptop()) + pp(80, 82, { c: 'lan', a: 'hold', m: 'flat', sc: 0.01 }) + G(130, 80, 0.8, OB.paper()) + G(130, 62, 0.8, OB.paper()) + pp(80, 104, { c: 'lan', a: 'hold', m: 'flat', sc: 0.01 })
    };
    if (t === 'shy') return [bgOf('trait'), pp(98, 106, { c: 'lan', a: 'c', m: 'shy', f: 1 }) + R(58, 60, 16, 46, WOODD, 3) + pp(44, 106, { c: 'sara', a: 'p', m: 'smile', sc: 0.9 })];
    if (t === 'hardworking') return [bgOf('trait'), pp(62, 106, { c: 'lan', a: 'hold', m: 'flat', sc: 1 }) + G(102, 104, 1, OB.desk()) + G(102, 84, 0.9, OB.laptop()) + G(136, 84, 0.5, OB.paper()) + G(136, 70, 0.5, OB.paper()) + L(44, 36, 40, 30, 2, GREYD)];
    return [bgOf('trait'), m[t] || ''];
  };

  /* ---------- cảnh nền lớn dùng ở phần giới thiệu bài và nhiệm vụ ---------- */
  var SC = {};
  SC.morning = S.morning; SC.goodbye = S.bye;
  SC.desk = function () { return [PLUML, pp(80, 74, { c: 'anna', a: 'hold', m: 'smile', sc: 0.9 }) + R(20, 62, 120, 12, WOOD, 3) + R(26, 74, 108, 28, WOODD, 3) + pp(30, 106, { c: 'lan', a: 'hold', m: 'smile', sc: 0.85 }) + G(120, 60, 0.7, OB.paper())]; };
  SC.club = function () { return [SKYL, ob('door', 130, 106, 0.9) + pp(50, 106, { c: 'anna', a: 'w', m: 'happy' }) + pp(94, 106, { c: 'lan', a: 'd', m: 'smile', sc: 0.95 }) + '<path d="M0,14 Q40,30 80,14 T160,14" fill="none" stroke="' + K + '" stroke-width="1.6"/>' + tri(24, 24, CORAL) + tri(60, 25, GOLD) + tri(96, 22, MINT) + tri(130, 25, PLUM)]; };
  SC.chat = function () { return [MINTL, pp(44, 106, { c: 'lan', a: 'p', m: 'happy' }) + pp(116, 106, { c: 'anna', a: 'pl', f: 1, m: 'happy' }) + bub(52, 34, 36, 26, 'dots', 'r') + bub(110, 22, 36, 26, 'wave', 'l')]; };
  SC.friends_photo = function () { return S.photo_frame(pp(52, 100, { c: 'minh', sc: 0.62 }) + pp(80, 100, { c: 'sara', sc: 0.62 }) + pp(108, 100, { c: 'lan', sc: 0.62 }), GOLDL); };
  SC.classroom = function () { return [GOLDL, ob('board', 80, 66, 1.2) + pp(120, 106, { c: 'anna', a: 'pl', sc: 0.95, f: 1 }) + ob('desk', 40, 106, 0.55)]; };
  SC.room_a = function () { return [SKYL, '<rect x="0" y="0" width="160" height="96" fill="#f3e9d8"/>' + ob('window', 128, 70, 0.85) + G(36, 94, 0.85, OB.bed()) + G(100, 94, 0.9, OB.table()) + G(70, 98, 0.7, OB.chair()) + G(134, 98, 0.7, OB.chair(), 1) + G(100, 76, 0.55, OB.lamp())]; };
  SC.room_b = function () { return [SKYL, '<rect x="0" y="0" width="160" height="96" fill="#f3e9d8"/>' + G(38, 94, 1, OB.table()) + G(34, 87, 0.8, OB.key()) + G(108, 96, 1, OB.chair()) + G(130, 94, 0.9, OB.bag()) + pp(78, 104, { c: 'anna', a: 'p', sc: 0.85, m: 'smile' })]; };
  SC.room_task = function () { return [SKYL, '<rect x="0" y="0" width="160" height="96" fill="#f3e9d8"/>' + G(36, 94, 0.85, OB.bed()) + G(26, 74, 0.55, OB.book()) + G(98, 94, 0.9, OB.table()) + G(94, 87, 0.7, OB.key()) + G(60, 98, 0.7, OB.chair()) + G(60, 101, 0.42, OB.bag()) + G(134, 98, 0.7, OB.chair(), 1) + ob('window', 128, 54, 0.6)]; };
  SC.plan = function () { return ['#f3ede0', R(12, 14, 136, 88, '#fff', 4, 2.4) + L(70, 14, 70, 60, 2.4) + L(12, 60, 148, 60, 2.4) + L(104, 60, 104, 102, 2.4) + ob('door', 38, 62, 0.28) + G(30, 40, 0.5, OB.board()) + G(112, 44, 0.45, OB.stove()) + G(126, 92, 0.4, OB.tub()) + G(48, 92, 0.5, OB.desk()) + C(80, 82, 5, CORAL, 1.8)]; };
  SC.reception = function () { return [GOLDL, pp(112, 84, { c: 'kim', a: 'hold', m: 'smile', sc: 0.95 }) + R(10, 70, 140, 14, WOOD, 3) + R(14, 84, 132, 22, WOODD, 3) + pp(40, 106, { c: 'lan', a: 'hold', m: 'smile', sc: 0.85 }) + ob('clock', 80, 34, 0.35, 9, 0) + G(68, 70, 0.7, OB.paper())]; };
  SC.cafe = function () { return [CORALL, ob('table', 86, 82, 1.1) + G(70, 62, 0.7, OB.cup()) + G(102, 62, 0.7, OB.cup()) + pp(34, 106, { c: 'lan', a: 'hold', m: 'smile', sc: 0.85 }) + pp(136, 106, { c: 'tom', a: 'hold', m: 'smile', sc: 0.85, f: 1 })]; };
  SC.party = function () { return [PLUML, '<path d="M0,12 Q40,26 80,12 T160,12" fill="none" stroke="' + K + '" stroke-width="1.5"/>' + C(24, 22, 4, GOLD, 1.4) + C(60, 24, 4, MINT, 1.4) + C(100, 22, 4, CORAL, 1.4) + C(136, 24, 4, SKY, 1.4) + pp(30, 106, { c: 'sara', a: 'hold', sc: 0.85, extra: G(0, -26, 0.4, OB.cup()) }) + pp(66, 106, { c: 'lan', a: 'w', sc: 0.9, m: 'happy' }) + pp(104, 106, { c: 'ben', a: 'hold', sc: 0.9, f: 1, extra: G(0, -26, 0.4, OB.cup()) }) + pp(138, 106, { c: 'minh', sc: 0.8, f: 1 })]; };
  SC.family_photo = function () { return S.photo_frame(S.family_photo_inner(), GOLDL); };
  SC.photo_mai = function () { return S.photo_frame(pp(80, 104, { c: 'mai', sc: 1.05, m: 'smile' }) + pp(40, 104, { c: 'kid', sc: 0.5 }) + pp(120, 104, { c: 'minh', sc: 0.6, f: 1 }), GOLDL); };

  /* ---------- cảnh cho các chương 1.3 → 5.5: mỗi chương hai cảnh (a: bài 1, 3, 5; b: bài 2, 4 và nhiệm vụ) ---------- */
  function sun(x, y, r) { var s = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += L((x + (r + 3) * Math.cos(a)).toFixed(1), (y + (r + 3) * Math.sin(a)).toFixed(1), (x + (r + 8) * Math.cos(a)).toFixed(1), (y + (r + 8) * Math.sin(a)).toFixed(1), 2.2, GOLD); } return s + C(x, y, r, GOLD, 2.2); }
  function cloud(x, y, s) { return G(x, y, s || 1, P('M-18,6 Q-24,6 -22,0 Q-20,-6 -13,-4 Q-10,-13 0,-11 Q8,-16 13,-8 Q22,-10 22,-1 Q28,0 25,6Z', WHITE, 2)); }
  function arrow(x1, y1, x2, y2, c) { var a = Math.atan2(y2 - y1, x2 - x1), h = 5; return L(x1, y1, x2, y2, 2.4, c || K) + P('M' + (x2 - h * Math.cos(a - 0.5)).toFixed(1) + ',' + (y2 - h * Math.sin(a - 0.5)).toFixed(1) + ' L' + x2 + ',' + y2 + ' L' + (x2 - h * Math.cos(a + 0.5)).toFixed(1) + ',' + (y2 - h * Math.sin(a + 0.5)).toFixed(1), null, 2.4); }
  function env(x, y, s) { return G(x, y, s || 1, R(-14, -10, 28, 20, WHITE, 2, 2) + P('M-14,-10 L0,3 L14,-10', null, 1.8)); }
  function gear(x, y, r, f) { var t = ''; for (var i = 0; i < 8; i++) t += '<g transform="rotate(' + (i * 45) + ')">' + R(-2.6, -r - 4, 5.2, 7, f || GREYD, 1, 1.6) + '</g>'; return '<g transform="translate(' + x + ' ' + y + ')">' + t + C(0, 0, r, f || GREYD, 2) + C(0, 0, r * 0.35, WHITE, 1.6) + '</g>'; }
  function medcross(x, y, s) { return G(x, y, s || 1, P('M-4,-12 L4,-12 L4,-4 L12,-4 L12,4 L4,4 L4,12 L-4,12 L-4,4 L-12,4 L-12,-4 L-4,-4Z', CORAL, 2)); }
  function sticky(x, y, f) { return R(x - 9, y - 9, 18, 18, f, 2, 1.8) + L(x - 5, y - 3, x + 5, y - 3, 1.4) + L(x - 5, y + 2, x + 2, y + 2, 1.4); }
  function plane(x, y, s) { return G(x, y, s || 1, P('M-12,-1 L-18,-10 L-10,-4Z', GREY, 1.8) + E(0, 0, 16, 5, WHITE, 2) + P('M-3,1 L-9,12 L1,12 L7,1Z', GREY, 1.8) + P('M-3,-2 L-8,-12 L0,-12 L6,-2Z', GREY, 1.8)); }
  function scaleb(x, y, s) { return G(x, y, s || 1, L(0, 0, 0, -34, 3) + R(-12, -2, 24, 4, WOODD, 2, 1.8) + L(-26, -34, 26, -34, 3) + L(-26, -34, -34, -16, 1.6) + L(-26, -34, -18, -16, 1.6) + P('M-38,-16 L-14,-16 Q-26,-8 -38,-16Z', GOLD, 1.8) + L(26, -34, 18, -16, 1.6) + L(26, -34, 34, -16, 1.6) + P('M14,-16 L38,-16 Q26,-8 14,-16Z', MINT, 1.8)); }
  function crowd(xs, y, sc) { var s = '', cs = ['tom', 'sara', 'ben', 'mai', 'minh']; for (var i = 0; i < xs.length; i++) s += pp(xs[i], y, { c: cs[i % cs.length], sc: sc, m: 'smile' }); return s; }
  function bubc(x, y, w, h, icon, f) { return R(x - w / 2, y - h / 2, w, h, f, 8, 2) + ico(icon, x, y, Math.min(w, h) / 22); }
  SC.c13a = function () { return ['#fde3d3', sun(128, 28, 10) + G(36, 96, 0.8, OB.bed()) + pp(98, 106, { c: 'lan', a: 'u', m: 'happy' }) + ob('clock', 128, 78, 0.55, 7, 0) + bub(70, 22, 34, 24, 'cal', 'r')]; };
  SC.c13b = function () { return [MINTL, ob('cal', 124, 66, 0.9, 5) + G(50, 104, 1, OB.desk()) + G(50, 84, 0.9, OB.laptop()) + pp(100, 106, { c: 'lan', a: 'hold', m: 'smile' }) + bub(76, 24, 34, 24, 'loop', 'l')]; };
  SC.c14a = function () { return [CORALL, pp(30, 106, { c: 'lan', a: 'hold', m: 'happy', sc: 0.9 }) + pp(126, 106, { c: 'kim', a: 'pl', f: 1, m: 'smile', sc: 0.85, cap: 1 }) + ob('table', 80, 90, 1.0) + E(66, 82, 12, 4, WHITE, 2) + E(66, 81, 7, 2.4, GOLDL, 1.4) + E(94, 82, 12, 4, WHITE, 2) + E(94, 81, 7, 2.4, MINTL, 1.4) + G(80, 80, 0.6, OB.cup()) + bub(80, 22, 34, 24, 'smile', 'd')]; };
  SC.c14b = function () { return [GOLDL, ob('stove', 50, 100, 1.1) + E(44, 52, 13, 5, GREYD, 2) + P('M44,48 Q40,40 44,34 M52,48 Q48,40 52,34', null, 1.8) + pp(112, 106, { c: 'lan', a: 'hold', m: 'happy', s: CORAL }) + bub(112, 24, 30, 22, 'heart', 'd')]; };
  SC.c15a = function () { return [SKYL, ob('house', 40, 100, 0.9) + ob('house', 126, 100, 0.7) + G(40, 38, 0.9, OB.pin()) + pp(82, 106, { c: 'anna', a: 'p', m: 'smile', sc: 0.95 }) + L(0, 100, 160, 100, 2, GREYD)]; };
  SC.c15b = function () { return [GOLDL, L(0, 100, 160, 100, 2, GREYD) + ob('building', 124, 100, 0.9, 'office') + arrow(52, 92, 92, 92, CORAL) + pp(30, 106, { c: 'lan', a: 'p', m: 'smile', sc: 0.9 }) + bub(40, 22, 28, 22, '?', 'd') + G(124, 28, 0.7, OB.pin())]; };
  SC.c16a = function () { return [MINTL, pp(46, 106, { c: 'lan', a: 'hold', m: 'happy', extra: G(0, -26, 0.9, OB.openbook()) }) + pp(114, 106, { c: 'mai', a: 'pl', f: 1, m: 'happy' }) + heart(80, 36, 1.5) + G(80, 104, 0.9, OB.book())]; };
  SC.c16b = function () { return [PLUML, pp(44, 106, { c: 'tom', a: 'p', m: 'happy' }) + pp(116, 106, { c: 'lan', a: 'hold', f: 1, m: 'smile' }) + bub(80, 24, 34, 26, 'cal', 'd') + G(80, 104, 0.9, OB.table()) + G(80, 74, 0.8, ico('gift', 0, 0, 1.8))]; };
  SC.c21a = function () { return ['#efe6f7', pp(52, 106, { c: 'lan', a: 'hold', m: 'happy' }) + bub(112, 30, 38, 28, 'loop', 'l') + G(126, 104, 1, OB.hourglass()) + ob('cal', 136, 64, 0.6, 2)]; };
  SC.c21b = function () { return S.photo_frame(pp(54, 100, { c: 'lan', sc: 0.62, m: 'happy' }) + pp(100, 100, { c: 'tom', sc: 0.62, m: 'happy' }) + heart(80, 36, 1.2), '#efe6f7'); };
  SC.c22a = function () { return [SKYL, ob('globe', 112, 82, 1.1) + plane(112, 26, 1) + cloud(48, 24, 0.8) + pp(46, 106, { c: 'lan', a: 'hold', m: 'happy', extra: G(18, -2, 0.7, OB.bag()) }) ]; };
  SC.c22b = function () { return [GOLDL, ob('door', 128, 106, 0.9) + pp(52, 106, { c: 'lan', a: 'hold', m: 'smile' }) + G(88, 104, 0.9, OB.bag()) + G(100, 80, 0.8, OB.key()) + bub(68, 24, 30, 22, 'pin', 'd')]; };
  SC.c23a = function () { return ['#e9eef6', pp(70, 106, { c: 'lan', a: 'd', m: 'tired' }) + bub(116, 34, 36, 28, 'zz', 'l') + medcross(30, 34, 1.3) + G(124, 104, 0.9, OB.bed())]; };
  SC.c23b = function () { return [MINTL, pp(44, 106, { c: 'lan', a: 'd', m: 'sad' }) + pp(112, 106, { c: 'kim', a: 'hold', f: 1, m: 'smile', cap: 1 }) + medcross(80, 36, 1.4) + G(80, 100, 0.9, OB.paper())]; };
  SC.c24a = function () { return [PLUML, pp(80, 100, { c: 'lan', a: 'hold', m: 'smile' }) + ob('desk', 80, 104, 1.3) + G(80, 74, 1, OB.laptop()) + G(126, 62, 0.6, OB.board()) + bub(32, 26, 30, 22, 'book', 'r')]; };
  SC.c24b = function () { return [GOLDL, ob('board', 86, 76, 1.1) + pp(32, 106, { c: 'tom', a: 'p', m: 'happy', sc: 0.95 }) + bub(32, 24, 28, 22, 'brief', 'd') + bub(130, 24, 26, 22, 'bulb', 'l')]; };
  SC.c25a = function () { return [SKYL, R(12, 16, 38, 44, WHITE, 4, 2) + sun(31, 38, 7) + R(61, 16, 38, 44, WHITE, 4, 2) + G(80, 52, 0.9, OB.cup()) + R(110, 16, 38, 44, WHITE, 4, 2) + G(129, 58, 0.4, OB.door()) + arrow(50, 38, 60, 38) + arrow(99, 38, 109, 38) + pp(80, 106, { c: 'lan', a: 'hold', m: 'smile', sc: 0.75 })]; };
  SC.c25b = function () { return [MINTL, pp(44, 106, { c: 'lan', a: 'p', m: 'happy' }) + bub(108, 30, 54, 30, 'dots', 'l') + C(98, 74, 6, GOLD, 2) + C(116, 74, 6, MINT, 2) + C(134, 74, 6, CORAL, 2) + arrow(104, 74, 110, 74)]; };
  SC.c26a = function () { return [GOLDL, G(38, 100, 1.1, OB.bag()) + G(124, 100, 1.1, OB.bag()) + ico('check', 38, 36, 1.8) + ico('cross', 124, 36, 1.8) + pp(80, 106, { c: 'lan', a: 'hold', m: 'flat', sc: 0.85 })]; };
  SC.c26b = function () { return [SKYL, ob('phone', 44, 96, 1.5) + ob('phone', 116, 96, 1.5) + pp(80, 106, { c: 'lan', a: 'ear', m: 'smile', sc: 0.85 }) + bub(80, 24, 30, 24, 'bulb', 'd')]; };
  SC.c27a = function () { return [CORALL, ob('phone', 52, 98, 1.6) + P('M46,52 L54,64 L48,72 L56,84', null, 1.6).replace(K, '#fff') + bub(52, 24, 26, 22, 'cross', 'd') + pp(114, 106, { c: 'anna', a: 'hold', f: 1, m: 'sad' })]; };
  SC.c27b = function () { return [GOLDL, ob('door', 124, 106, 0.9) + pp(52, 106, { c: 'lan', a: 'p', m: 'sad' }) + bub(52, 24, 24, 24, '!', 'd') + G(92, 100, 1.1, OB.key()) + ico('?', 92, 66, 1.2)]; };
  SC.c31a = function () { return [SKYL, ob('globe', 116, 82, 1.1) + pp(48, 106, { c: 'lan', a: 'hold', m: 'happy' }) + bub(84, 28, 32, 24, 'loop', 'r') + ob('cal', 22, 64, 0.5, 3)]; };
  SC.c31b = function () { return [MINTL, G(110, 104, 1.5, OB.book()) + G(110, 88, 1.5, OB.book()) + G(110, 72, 1.5, OB.book()) + ico('check', 140, 60, 1.4) + pp(50, 106, { c: 'lan', a: 'h', m: 'happy' })]; };
  SC.c32a = function () { return [PLUML, ob('sky', 118, 100, 0.9, 6) + pp(46, 106, { c: 'lan', a: 'p', m: 'smile' }) + bub(46, 24, 30, 22, 'bulb', 'd') + ob('cal', 84, 62, 0.5, 6)]; };
  SC.c32b = function () { return [SKYL, sun(126, 26, 9) + cloud(100, 34, 0.9) + ob('umbrella', 46, 100, 1.2) + pp(100, 106, { c: 'lan', a: 'hold', m: 'smile' })]; };
  SC.c33a = function () { return [GOLDL, pp(40, 106, { c: 'anna', a: 'p', m: 'smile' }) + pp(120, 106, { c: 'tom', a: 'pl', f: 1, m: 'open' }) + bub(40, 26, 30, 24, 'bulb', 'd') + bub(120, 26, 30, 24, '?', 'd')]; };
  SC.c33b = function () { return [MINTL, pp(34, 106, { c: 'lan', a: 'p', m: 'smile', sc: 0.9 }) + pp(128, 106, { c: 'ben', a: 'pl', f: 1, m: 'smile', sc: 0.9 }) + scaleb(80, 104, 0.75) + bub(80, 22, 30, 22, 'dots', 'd')]; };
  SC.c34a = function () { return [SKYL, ob('building', 120, 100, 1, 'office') + pp(52, 106, { c: 'lan', a: 'hold', m: 'smile' }) + bub(52, 24, 30, 24, 'brief', 'd') + L(0, 100, 160, 100, 2, GREYD)]; };
  SC.c34b = function () { return [PLUML, pp(38, 98, { c: 'anna', sc: 0.8, m: 'smile' }) + pp(80, 98, { c: 'lan', sc: 0.8, m: 'happy' }) + pp(122, 98, { c: 'tom', sc: 0.8, m: 'smile' }) + ob('table', 80, 90, 1.5) + G(48, 86, 0.6, OB.laptop()) + G(112, 86, 0.6, OB.laptop()) + G(80, 84, 0.7, OB.paper())]; };
  SC.c35a = function () { return [CORALL, ob('phone', 80, 98, 2.2) + heart(80, 52, 1.8) + pp(30, 106, { c: 'lan', a: 'p', m: 'happy', sc: 0.85 }) + pp(124, 106, { c: 'sara', a: 'pl', f: 1, m: 'happy', sc: 0.85 })]; };
  SC.c35b = function () { return [SKYL, ob('globe', 112, 76, 1.2) + G(44, 98, 1.5, OB.laptop()) + L(70, 70, 100, 62, 2, GREYD) + C(70, 70, 3, GOLD, 1.6) + C(100, 62, 3, GOLD, 1.6) + pp(80, 106, { c: 'lan', a: 'hold', m: 'smile', sc: 0.7 })]; };
  SC.c36a = function () { return [GOLDL, R(30, 14, 106, 68, WHITE, 5, 2.4) + R(46, 50, 14, 26, PLUM, 2) + R(68, 38, 14, 38, MINT, 2) + R(90, 28, 14, 48, GOLD, 2) + R(112, 44, 14, 32, CORAL, 2) + pp(22, 106, { c: 'lan', a: 'p', m: 'happy', sc: 0.9 })]; };
  SC.c36b = function () { return [PLUML, crowd([22, 52, 82], 110, 0.55) + pp(130, 106, { c: 'lan', a: 'h', f: 1, m: 'happy', sc: 0.95 }) + bub(52, 28, 30, 24, '?', 'd') + bub(110, 22, 26, 20, 'dots', 'd')]; };
  SC.c41a = function () { return [GOLDL, pp(30, 106, { c: 'anna', a: 'p', m: 'smile', sc: 0.85 }) + pp(80, 106, { c: 'lan', a: 'hold', m: 'smile', sc: 0.85 }) + pp(130, 106, { c: 'tom', a: 'pl', f: 1, m: 'open', sc: 0.85 }) + bub(30, 26, 26, 22, 'bulb', 'd') + bub(80, 20, 26, 22, '?', 'd') + bub(130, 26, 26, 22, '!', 'd')]; };
  SC.c41b = function () { return [MINTL, scaleb(98, 104, 1.3) + pp(26, 106, { c: 'lan', a: 'p', m: 'smile', sc: 0.85 }) + bub(26, 26, 26, 22, '?', 'd')]; };
  SC.c42a = function () { return [SKYL, pp(52, 98, { c: 'tom', a: 'p', m: 'smile' }) + pp(108, 98, { c: 'sara', a: 'p', f: 1, m: 'smile' }) + C(80, 58, 5, SK[0], 2) + ob('table', 80, 90, 1.3) + G(80, 84, 0.6, OB.paper())]; };
  SC.c42b = function () { return [GOLDL, G(56, 100, 2.4, OB.paper()) + ob('pen', 120, 100, 1.6) + ico('check', 110, 30, 1.8) + pp(138, 106, { c: 'lan', a: 'hold', f: 1, m: 'smile', sc: 0.6 })]; };
  SC.c43a = function () { return [SKYL, R(10, 20, 28, 20, GOLDL, 4, 2) + R(48, 20, 28, 20, MINTL, 4, 2) + R(86, 20, 28, 20, PLUML, 4, 2) + R(124, 20, 28, 20, CORALL, 4, 2) + arrow(38, 30, 47, 30) + arrow(76, 30, 85, 30) + arrow(114, 30, 123, 30) + pp(80, 106, { c: 'lan', a: 'p', m: 'smile', sc: 0.95 })]; };
  SC.c43b = function () { return [MINTL, gear(48, 54, 14) + gear(78, 44, 11, GOLD) + G(120, 100, 1.5, OB.laptop()) + pp(40, 106, { c: 'lan', a: 'hold', m: 'smile', sc: 0.8 }) + bub(128, 38, 24, 22, '!', 'd')]; };
  SC.c44a = function () { return [SKYL, sun(130, 26, 8) + plane(96, 40, 1.3) + cloud(48, 30, 0.9) + pp(50, 106, { c: 'tom', a: 'hold', m: 'open' }) + bub(116, 80, 34, 24, 'wave', 'l')]; };
  SC.c44b = function () { return [PLUML, pp(46, 106, { c: 'lan', a: 'hup', m: 'wow' }) + pp(114, 106, { c: 'tom', a: 'p', f: 1, m: 'open' }) + star(80, 30, 8) + star(24, 40, 5) + star(138, 40, 5) + bub(80, 62, 28, 22, 'smile', 'd')]; };
  SC.c45a = function () { return [GOLDL, P('M70,120 L90,120 L92,86 L128,50 L120,44 L82,76 L44,44 L36,50 L72,86Z', '#e7d3b3', 2) + pp(80, 118, { c: 'lan', a: 'hold', m: 'flat', sc: 0.7 }) + bub(80, 20, 26, 22, '?', 'd') + ico('house', 32, 30, 1.2) + ico('brief', 128, 30, 1.2)]; };
  SC.c45b = function () { return ['#efe6f7', ob('clock', 96, 82, 0.85, 3, 15) + P('M56,64 A44,44 0 0 1 120,36', null, 3) + P('M120,36 L112,35 M120,36 L117,44', null, 3) + pp(26, 106, { c: 'lan', a: 'ear', m: 'sad', sc: 0.8 })]; };
  SC.c46a = function () { return [SKYL, G(46, 100, 2, OB.laptop()) + env(88, 46, 1.6) + pp(130, 106, { c: 'lan', a: 'p', f: 1, m: 'smile', sc: 0.85 })]; };
  SC.c46b = function () { return [MINTL, G(66, 100, 2.6, OB.paper()) + ob('pen', 128, 100, 1.6) + ico('check', 108, 40, 1.8) + star(130, 30, 6)]; };
  SC.c51a = function () { return [GOLDL, pp(80, 106, { c: 'sara', a: 'u', m: 'open', sc: 0.9 }) + R(60, 74, 40, 32, WOOD, 4) + crowd([24, 60, 100, 136], 118, 0.45)]; };
  SC.c51b = function () { return [PLUML, G(50, 96, 2, OB.openbook()) + G(112, 100, 1.8, OB.paper()) + ob('pen', 138, 100, 1.3) + bub(80, 24, 28, 22, 'bulb', 'd')]; };
  SC.c52a = function () { return [MINTL, pp(34, 106, { c: 'anna', a: 'p', m: 'smile', sc: 0.85 }) + pp(80, 106, { c: 'lan', a: 'hold', m: 'smile', sc: 0.85 }) + pp(126, 106, { c: 'tom', a: 'pl', f: 1, m: 'smile', sc: 0.85 }) + bub(80, 24, 44, 34, 'bulb', 'd')]; };
  SC.c52b = function () { return [SKYL, ob('globe', 80, 86, 1.4) + bub(34, 30, 28, 22, 'bulb', 'r') + bub(126, 30, 28, 22, 'heart', 'l')]; };
  SC.c53a = function () { return [GOLDL, bubc(40, 34, 40, 28, 'brief', SKYL) + bubc(80, 24, 40, 28, 'smile', GOLDL) + bubc(120, 34, 40, 28, 'heart', PLUML) + pp(80, 106, { c: 'lan', a: 'hold', m: 'smile', sc: 0.9 })]; };
  SC.c53b = function () { return [PLUML, G(80, 98, 2.6, OB.openbook()) + ob('pen', 132, 100, 1.4) + bub(34, 34, 28, 22, 'bulb', 'r')]; };
  SC.c54a = function () { return [SKYL, pp(26, 98, { c: 'anna', sc: 0.8 }) + pp(62, 98, { c: 'tom', sc: 0.8 }) + pp(98, 98, { c: 'sara', sc: 0.8 }) + pp(134, 98, { c: 'ben', sc: 0.8, f: 1 }) + ob('table', 80, 92, 1.9) + bub(62, 22, 24, 20, '?', 'd') + bub(110, 20, 24, 20, 'dots', 'd')]; };
  SC.c54b = function () { return [GOLDL, ob('board', 94, 78, 1.3) + sticky(70, 40, GOLD) + sticky(94, 34, MINT) + sticky(118, 42, CORAL) + sticky(80, 62, PLUML) + sticky(108, 64, SKYL) + pp(26, 106, { c: 'lan', a: 'p', m: 'smile', sc: 0.9 })]; };
  SC.c55a = function () { return [PLUML, ob('board', 106, 74, 1.1) + G(40, 100, 1.6, OB.paper()) + G(46, 90, 1.6, OB.paper()) + G(36, 80, 1.6, OB.paper()) + ico('check', 28, 30, 1.8) + star(130, 20, 7)]; };
  SC.c55b = function () { return [GOLDL, R(64, 70, 32, 36, WOOD, 4) + pp(80, 70, { c: 'lan', a: 'u', m: 'happy', sc: 0.9 }) + R(64, 76, 32, 30, WOOD, 4) + star(26, 30, 8) + star(134, 28, 8) + star(120, 70, 5) + star(40, 66, 5)]; };

  /* ---------- hình gợi nhớ cho từng cụm từ ở A1 (chương 1.3 → 1.6) ---------- */
  var X = {
    tree: function () { return R(-3, -24, 6, 24, WOODD, 1.5) + C(-9, -26, 9, MINT, 2) + C(9, -26, 9, MINT, 2) + C(0, -34, 11, MINT, 2); },
    bus: function () { return R(-26, -30, 52, 28, GOLD, 5) + R(-22, -26, 10, 10, SKYL, 1.5, 1.6) + R(-8, -26, 10, 10, SKYL, 1.5, 1.6) + R(6, -26, 10, 10, SKYL, 1.5, 1.6) + C(-14, -1, 6, K, 0) + C(14, -1, 6, K, 0) + C(-14, -1, 2.2, WHITE, 0) + C(14, -1, 2.2, WHITE, 0); },
    bike: function () { return C(-14, -8, 8, 'none', 2.4) + C(14, -8, 8, 'none', 2.4) + P('M-14,-8 L-4,-8 L-8,-22 M-4,-8 L8,-22 L14,-8 M-9,-22 L-3,-22 M5,-22 L11,-24', null, 2.4); },
    taxi: function () { return R(-24, -14, 48, 12, GOLD, 5) + P('M-14,-14 L-9,-26 L9,-26 L14,-14Z', GOLD, 2) + R(-8, -24, 16, 8, SKYL, 1, 1.4) + R(-5, -31, 10, 5, WHITE, 1, 1.4) + C(-14, -2, 5, K, 0) + C(14, -2, 5, K, 0); },
    shop: function (kind) {
      var body = { bank: '#e9dfc9', pharm: MINTL, station: SKYL, school: GOLDL, cafe: CORALL, post: PLUML }[kind] || WHITE, roof = { bank: WOODD, pharm: MINT, station: SKY, school: GOLD, cafe: CORAL, post: PLUM }[kind] || CORAL, em = '';
      if (kind === 'bank') em = C(0, -22, 8, GOLD, 2) + L(-3, -22, 3, -22, 1.8);
      else if (kind === 'pharm') em = G(0, -22, 0.7, P('M-4,-12 L4,-12 L4,-4 L12,-4 L12,4 L4,4 L4,12 L-4,12 L-4,4 L-12,4 L-12,-4 L-4,-4Z', CORAL, 2.2));
      else if (kind === 'station') em = C(0, -22, 8, WHITE, 1.8) + L(0, -22, 0, -27, 1.6) + L(0, -22, 4, -20, 1.6);
      else if (kind === 'school') em = ico('book', 0, -22, 0.9);
      else if (kind === 'cafe') em = G(0, -14, 0.5, OB.cup());
      else if (kind === 'post') em = env(0, -22, 0.7);
      return P('M-26,-38 L0,-54 L26,-38Z', roof, 2.2) + R(-22, -38, 44, 38, body, 3) + em + R(-5, -13, 10, 13, WOOD, 2, 1.8);
    },
    light: function () { return R(-1.6, -14, 3.2, 14, GREYD, 0) + R(-6, -48, 12, 34, GREYD, 3) + C(0, -41, 3.6, CORAL, 1.2) + C(0, -31, 3.6, GOLD, 1.2) + C(0, -21, 3.6, MINT, 1.2); },
    mapsheet: function () { return R(-24, -32, 48, 32, '#f6efd8', 2) + P('M-8,-30 L-8,-2 M8,-30 L8,-2 M-22,-16 L22,-16', null, 1.2).replace(K, GREYD) + G(8, -16, 0.5, OB.pin()); },
    bowl: function (f) { return P('M-17,-14 L17,-14 Q15,0 0,0 Q-15,0 -17,-14Z', WHITE, 2) + E(0, -14, 17, 4.5, f || GOLDL, 2) + P('M-6,-20 Q-9,-26 -6,-30 M4,-20 Q1,-26 4,-30', null, 1.6); },
    sandwich: function () { return R(-17, -6, 34, 6, WOOD, 3) + R(-18, -11, 36, 5, MINT, 2) + R(-17, -14, 34, 4, GOLD, 1.5) + P('M-17,-14 Q-17,-26 0,-26 Q17,-26 17,-14Z', WOOD, 2); },
    bottle: function () { return R(-6, -30, 12, 30, SKYL, 3) + R(-3, -38, 6, 8, SKYL, 1.5) + R(-3.6, -42, 7.2, 4, CORAL, 1) + L(-6, -14, 6, -14, 1.5); },
    glass: function () { return P('M-9,-24 L9,-24 L7,0 L-7,0Z', SKYL, 2) + L(-8, -15, 8, -15, 1.6); },
    milk: function () { return R(-9, -24, 18, 24, WHITE, 1.5) + P('M-9,-24 L0,-33 L9,-24Z', SKYL, 1.8) + C(0, -12, 3.4, SKY, 1.2); },
    card: function () { return R(-16, -20, 32, 20, PLUM, 3) + R(-16, -15, 32, 4, K, 0) + R(-11, -7, 11, 3, GOLD, 1); },
    coins: function () { return C(-7, -5, 6, GOLD, 1.8) + C(7, -5, 6, GOLD, 1.8) + C(0, -13, 6, GOLD, 1.8); },
    guitar: function () { return R(-2.6, -56, 5.2, 30, WOODD, 1) + R(-4.5, -62, 9, 8, WOODD, 1.5) + E(0, -14, 12, 14, WOOD, 2.2) + C(0, -14, 3.6, K, 0); },
    camera: function () { return R(-17, -22, 34, 22, GREYD, 5) + R(-9, -27, 10, 6, GREYD, 1.5) + C(0, -11, 8, SKYL, 2.2) + C(0, -11, 3, WHITE, 1.2); },
    ball: function () { return C(0, -11, 11, WHITE, 2.2) + P('M-11,-11 Q0,-18 11,-11 M0,-22 L0,0', null, 1.6); },
    basket: function () { return P('M-20,-16 L20,-16 L15,0 L-15,0Z', WOOD, 2) + P('M-15,-16 Q0,-38 15,-16', null, 2.4) + L(-14, -8, 14, -8, 1.5, WOODD) + R(-12, -22, 24, 6, CORALL, 2, 1.6); },
    sofa: function () { return R(-26, -32, 52, 18, CORALL, 7) + R(-30, -22, 9, 22, CORAL, 4) + R(21, -22, 9, 22, CORAL, 4) + R(-22, -18, 44, 14, CORAL, 5); },
    rail: function () { var s = R(-28, -26, 56, 3, GREYD, 1, 1.8); for (var i = -3; i <= 3; i++)s += L(i * 8, -23, i * 8, 0, 2, GREYD); return s + R(-28, -4, 56, 4, GREYD, 1, 1.8); },
    onion: function () { return P('M0,-20 Q-4,-27 -1,-30 M0,-20 Q4,-27 2,-30', null, 2) + C(0, -9, 10, '#e7c1d9', 2) + P('M-4,-17 Q-7,-9 -4,-1 M4,-17 Q7,-9 4,-1', null, 1.2); },
    chili: function () { return P('M-12,-2 Q-2,-18 14,-22 Q9,-6 -12,-2Z', CORAL, 2) + P('M14,-22 L17,-27', null, 2.2).replace(K, GREEN); },
    menu: function () { return R(-15, -34, 30, 34, WHITE, 2) + L(-9, -26, 9, -26, 1.6, GREYD) + L(-9, -19, 9, -19, 1.6, GREYD) + L(-9, -12, 4, -12, 1.6, GREYD); },
    dumbbell: function () { return R(-18, -16, 6, 16, GREYD, 2) + R(12, -16, 6, 16, GREYD, 2) + R(-12, -10, 24, 4, GREYD, 1) + R(-23, -12, 5, 8, GREYD, 1.5) + R(18, -12, 5, 8, GREYD, 1.5); },
    shoe: function () { return P('M-18,0 L-18,-12 L-8,-14 L-2,-8 L12,-6 Q20,-5 20,0Z', CORAL, 2) + L(-18, -2, 20, -2, 2.4, GREYD); },
    notes: function () { return C(-8, -2, 3.4, K, 0) + L(-5, -2, -5, -16, 2) + C(8, -6, 3.4, K, 0) + L(11, -6, 11, -20, 2) + L(-5, -16, 11, -20, 2.4); },
    plus: function () { return P('M-3,-10 L3,-10 L3,-3 L10,-3 L10,3 L3,3 L3,10 L-3,10 L-3,3 L-10,3 L-10,-3 L-3,-3Z', MINT, 2); }
  };
  function xo(n, x, y, s, a) { return G(x, y, s || 1, X[n](a)); }
  function week(x, y, hl) { var s = ''; for (var i = 0; i < 7; i++)s += R(x - 62 + i * 18, y, 15, 15, (hl || []).indexOf(i) >= 0 ? GOLD : WHITE, 3, 1.8); return s; }
  function nope(x, y, s) { return ico('cross', x, y, s || 1.8); }
  function def(name, fn) { S[name] = function () { return [bgOf(name), fn()]; }; }
  var LN = function (x, o) { return pp(x, 106, Object.assign({ c: 'lan', m: 'smile', sc: 0.9 }, o || {})); };
  // 1.3
  def('i13_getup', function () { return G(34, 96, 0.7, OB.bed()) + pp(96, 106, { c: 'lan', a: 'u', m: 'happy' }) + ob('clock', 130, 70, 0.55, 6, 30) + sun(132, 22, 7); });
  def('i13_breakfast', function () { return ob('table', 70, 96, 1.1) + xo('sandwich', 58, 91, 0.7) + G(88, 90, 0.55, OB.cup()) + LN(124, { f: 1, a: 'hold', m: 'happy' }) + ob('clock', 30, 40, 0.5, 7, 0); });
  def('i13_bybus', function () { return xo('bus', 100, 100, 1.3) + LN(36, { a: 'hold' }) + bub(36, 24, 28, 22, 'brief', 'd'); });
  def('i13_startwork', function () { return LN(52, { a: 'hold' }) + ob('desk', 94, 104, 0.9) + G(94, 84, 0.8, OB.laptop()) + ob('clock', 130, 52, 0.55, 8, 0); });
  def('i13_whattimeup', function () { return LN(40, { a: 'p' }) + ob('clock', 112, 80, 0.9, 6, 30) + bub(112, 18, 24, 20, '?', 'd'); });
  def('i13_sheworks', function () { return xo('shop', 118, 100, 1, 'bank') + pp(50, 106, { c: 'sara', a: 'p', m: 'smile', sc: 0.9 }) + bub(50, 24, 26, 22, 'brief', 'd'); });
  def('i13_shegets', function () { return G(34, 96, 0.7, OB.bed()) + pp(96, 106, { c: 'sara', a: 'u', m: 'happy', sc: 0.9 }) + ob('clock', 130, 70, 0.55, 6, 30); });
  def('i13_hegoes', function () { return xo('shop', 122, 100, 0.9, 'school') + xo('bike', 60, 100, 1.6) + pp(60, 82, { c: 'minh', a: 'hold', sc: 0.6 }); });
  def('i13_shedoesnt', function () { return pp(48, 106, { c: 'mai', a: 'hold', m: 'flat', sc: 0.9 }) + ob('desk', 100, 104, 0.8) + G(90, 82, 0.7, OB.laptop()) + xo('sandwich', 124, 82, 0.6) + nope(124, 50); });
  def('i13_doeshe', function () { return xo('taxi', 108, 100, 1.4) + pp(46, 106, { c: 'tom', a: 'p', m: 'smile', sc: 0.9 }) + bub(46, 24, 24, 22, '?', 'd'); });
  def('i13_always', function () { return week(80, 20, [0, 1, 2, 3, 4, 5, 6]) + LN(50, { a: 'hold', m: 'happy' }) + G(110, 96, 1.3, OB.cup()); });
  def('i13_usually', function () { return week(80, 20, [0, 1, 2, 3, 4]) + LN(40, { a: 'p' }) + ob('door', 128, 106, 0.8); });
  def('i13_sometimes', function () { return week(80, 20, [2, 5]) + xo('taxi', 100, 100, 1.4) + LN(36); });
  def('i13_never', function () { return week(80, 20, []) + LN(50, { m: 'flat' }) + xo('sandwich', 112, 96, 1) + nope(112, 58, 2.2); });
  def('i13_weekends', function () { return week(80, 20, [5, 6]) + ob('house', 112, 100, 0.9) + LN(44, { m: 'happy' }); });
  def('i13_howoften', function () { return LN(40, { a: 'p' }) + xo('dumbbell', 118, 100, 1.4) + bub(112, 26, 24, 22, '?', 'd') + week(80, 14, []); });
  def('i13_twiceweek', function () { return week(80, 50, [1, 4]) + xo('dumbbell', 80, 100, 1.4); });
  def('i13_everyday', function () { return week(80, 50, [0, 1, 2, 3, 4, 5, 6]) + sun(80, 24, 8); });
  def('i13_workSat', function () { return week(80, 20, [5]) + LN(40, { a: 'hold' }) + G(110, 96, 0.9, OB.laptop()) + bub(110, 52, 22, 20, '?', 'd'); });
  def('i13_whatdoweekend', function () { return week(80, 20, [5, 6]) + LN(40, { a: 'p' }) + bub(112, 64, 30, 24, '?', 'l') + sun(128, 92, 6); });
  def('i13_onmondays', function () { return week(80, 20, [0]) + ob('board', 112, 96, 0.8) + LN(40, { a: 'p', m: 'smile' }); });
  def('i13_imbusy', function () { return week(80, 20, [1]) + LN(44, { a: 'hold', m: 'tired' }) + bub(112, 64, 30, 24, 'brief', 'l') + ico('zz', 132, 50, 1); });
  def('i13_areyoufree', function () { return week(80, 20, [2]) + pp(44, 106, { c: 'anna', a: 'p', m: 'smile', sc: 0.9 }) + bub(112, 66, 26, 22, '?', 'l'); });
  def('i13_whatabout', function () { return week(80, 20, [3]) + LN(44, { a: 'p' }) + bub(112, 66, 26, 22, '?', 'l'); });
  def('i13_seeyouthen', function () { return week(80, 20, [3]) + LN(46, { a: 'w', m: 'happy' }) + pp(114, 106, { c: 'anna', a: 'wl', f: 1, m: 'happy', sc: 0.9 }) + ico('check', 80, 64, 1.4); });
  // 1.4
  var CUP = function (x, y, s) { return G(x, y, s || 1, OB.cup()); };
  def('i14_idlike', function () { return LN(46, { a: 'hold', m: 'happy' }) + CUP(110, 98, 1.4) + heart(112, 40, 1.2); });
  def('i14_whatwouldyou', function () { return pp(50, 106, { c: 'kim', a: 'p', m: 'smile', sc: 0.9, cap: 1 }) + bub(112, 40, 44, 34, '?', 'l') + CUP(112, 48, 0.7); });
  def('i14_largesmall', function () { return CUP(50, 100, 1.7) + CUP(108, 100, 0.9) + bub(80, 24, 24, 22, '?', 'd'); });
  def('i14_forhere', function () { return ob('table', 44, 98, 0.7) + CUP(44, 78, 0.8) + arrow(70, 60, 92, 60) + LN(126, { f: 1, a: 'hold', sc: 0.75 }) + G(110, 90, 0.7, OB.bag()) + bub(80, 24, 24, 22, '?', 'd'); });
  def('i14_glasswater', function () { return LN(46, { a: 'hold', m: 'smile' }) + xo('glass', 112, 100, 1.8) + bub(46, 24, 26, 22, '?', 'd'); });
  def('i14_whatsgood', function () { return LN(46, { a: 'hold' }) + xo('menu', 112, 100, 1.5) + bub(46, 24, 26, 22, '?', 'd') + thumb(134, 40); });
  def('i14_idlikethe', function () { return LN(44, { a: 'p', m: 'happy' }) + xo('bowl', 112, 100, 1.6) + heart(112, 36, 1.2); });
  def('i14_anythingelse', function () { return pp(46, 106, { c: 'kim', a: 'p', m: 'smile', sc: 0.9, cap: 1 }) + xo('sandwich', 100, 100, 0.9) + CUP(128, 100, 0.8) + bub(100, 30, 26, 22, '?', 'd'); });
  def('i14_thatsall', function () { return LN(80, { a: 'hup', m: 'happy', sc: 1 }) + ico('check', 124, 40, 1.8); });
  def('i14_howlong', function () { return xo('bowl', 44, 100, 1.2) + ob('clock', 112, 80, 0.9, 12, 20) + bub(112, 20, 24, 20, '?', 'd'); });
  def('i14_doyouhaveany', function () { return LN(44, { a: 'p' }) + xo('bowl', 112, 100, 1.6, '#f6c7a0') + bub(112, 26, 24, 22, '?', 'd'); });
  def('i14_wehavesome', function () { return pp(46, 106, { c: 'kim', a: 'p', m: 'smile', sc: 0.9, cap: 1 }) + xo('bowl', 112, 100, 1.5) + xo('bowl', 134, 100, 1, '#f6d98a') + ico('check', 112, 36, 1.6); });
  def('i14_sorrynone', function () { return pp(46, 106, { c: 'kim', a: 'd', m: 'sad', sc: 0.9, cap: 1 }) + xo('bowl', 112, 100, 1.6, '#f6c7a0') + nope(112, 40, 2.4); });
  def('i14_abottle', function () { return LN(46, { a: 'hold' }) + xo('bottle', 112, 100, 1.6) + bub(46, 24, 26, 22, 'smile', 'd'); });
  def('i14_isthereany', function () { return LN(46, { a: 'p' }) + xo('milk', 112, 100, 1.8) + bub(112, 22, 24, 22, '?', 'd'); });
  def('i14_noonions', function () { return xo('onion', 80, 96, 2.2) + nope(80, 34, 2.6); });
  def('i14_without', function () { return xo('bowl', 54, 100, 1.5) + xo('chili', 112, 98, 1.8) + nope(112, 34, 2.4); });
  def('i14_extrarice', function () { return xo('bowl', 52, 100, 1.3) + xo('bowl', 100, 100, 1.3) + xo('plus', 130, 60, 1.4); });
  def('i14_iaskedfor', function () { return LN(44, { m: 'sad', a: 'p' }) + CUP(112, 100, 1.5) + nope(112, 40, 2.2) + bub(44, 24, 26, 22, '?', 'd'); });
  def('i14_instead', function () { return CUP(34, 100, 1.3) + arrow(62, 70, 90, 70, CORAL) + CUP(122, 100, 1.3) + nope(34, 40, 1.4); });
  def('i14_sothats', function () { return pp(44, 106, { c: 'kim', a: 'hold', m: 'smile', sc: 0.9, cap: 1, extra: G(0, -26, 0.9, OB.paper()) }) + CUP(98, 100, 0.8) + CUP(114, 100, 0.8) + xo('sandwich', 138, 100, 0.8) + ico('check', 112, 40, 1.4); });
  def('i14_thebill', function () { return LN(44, { a: 'p' }) + G(112, 100, 1.6, OB.paper()) + xo('coins', 138, 100, 0.8); });
  def('i14_paycard', function () { return xo('card', 52, 80, 2) + LN(124, { f: 1, a: 'hold', sc: 0.8 }) + ico('check', 52, 28, 1.6); });
  def('i14_servicein', function () { return G(54, 100, 1.5, OB.paper()) + xo('coins', 116, 100, 1.3) + bub(80, 22, 24, 22, '?', 'd'); });
  def('i14_keepchange', function () { return LN(44, { a: 'p', m: 'happy' }) + xo('coins', 112, 100, 1.6) + heart(112, 40, 1.2); });
  // 1.5
  var LAMP = function (x, y, s) { return G(x, y, s || 1, OB.lamp()); };
  def('i15_thereis', function () { return R(0, 0, 160, 98, '#f3e9d8', 0, 0) + ob('window', 126, 70, 0.8) + xo('sofa', 56, 100, 1.4) + LAMP(120, 100, 0.7); });
  def('i15_thereare', function () { return R(0, 0, 160, 98, '#f3e9d8', 0, 0) + G(40, 98, 0.7, OB.bed()) + G(114, 98, 0.7, OB.bed()) + ico('check', 80, 40, 1.4); });
  def('i15_isthereabalcony', function () { return R(0, 0, 160, 98, '#f3e9d8', 0, 0) + ob('window', 50, 70, 0.9) + xo('rail', 112, 98, 1.2) + bub(112, 26, 26, 22, '?', 'd'); });
  def('i15_smallkitchen', function () { return R(0, 0, 160, 98, '#f3e9d8', 0, 0) + ob('stove', 64, 100, 1) + ob('window', 116, 70, 0.8) + sun(136, 24, 6); });
  def('i15_onthefloor', function () { return R(0, 0, 160, 98, '#f3e9d8', 0, 0) + G(56, 98, 0.9, OB.bed()) + LAMP(120, 100, 0.9) + arrow(106, 56, 90, 56); });
  def('i15_isthereabank', function () { return LN(40, { a: 'p' }) + xo('shop', 118, 100, 1.1, 'bank') + bub(80, 28, 24, 22, '?', 'd'); });
  def('i15_nextto', function () { return xo('shop', 54, 100, 1, 'pharm') + xo('shop', 112, 100, 1, 'bank') + L(0, 100, 160, 100, 2, GREYD); });
  def('i15_opposite', function () { return xo('shop', 36, 82, 0.8, 'station') + R(0, 86, 160, 14, '#c9c2cc', 0, 0) + L(0, 93, 160, 93, 2, WHITE) + xo('tree', 120, 118, 1.2); });
  def('i15_between', function () { return xo('shop', 28, 100, 0.8, 'bank') + xo('shop', 80, 100, 1.0, 'cafe') + xo('shop', 132, 100, 0.8, 'school') + ico('pin', 80, 18, 1.2); });
  def('i15_onthecorner', function () { return R(0, 80, 160, 14, '#c9c2cc', 0, 0) + R(100, 0, 14, 120, '#c9c2cc', 0, 0) + xo('shop', 58, 80, 1, 'cafe') + ico('pin', 58, 16, 1.2); });
  def('i15_excuseme', function () { return LN(42, { a: 'p' }) + xo('shop', 118, 100, 1.1, 'station') + bub(78, 30, 24, 22, '?', 'd'); });
  def('i15_wheresthe', function () { return LN(42, { a: 'p' }) + xo('shop', 118, 100, 1.1, 'post') + bub(78, 30, 24, 22, '?', 'd'); });
  def('i15_isitfar', function () { return LN(30, { a: 'p', sc: 0.8 }) + P('M52,98 Q80,90 108,98', null, 2).replace(K, GREYD) + xo('shop', 134, 100, 0.7, 'school') + bub(80, 40, 24, 22, '?', 'd'); });
  def('i15_howlongfoot', function () { return xo('shoe', 50, 100, 1.5) + ob('clock', 112, 80, 0.9, 3, 0) + bub(112, 20, 24, 20, '?', 'd'); });
  def('i15_showmap', function () { return LN(40, { a: 'p' }) + xo('mapsheet', 112, 100, 1.9); });
  def('i15_gostraight', function () { return P('M62,120 L98,120 L92,0 L68,0Z', '#c9c2cc', 0) + L(80, 110, 80, 10, 2, WHITE) + arrow(80, 100, 80, 30, CORAL); });
  def('i15_turnleft', function () { return xo('light', 110, 100, 1.6) + arrow(78, 70, 34, 70, CORAL); });
  def('i15_turnright', function () { return xo('shop', 44, 100, 1, 'bank') + arrow(78, 70, 130, 70, CORAL); });
  def('i15_onyourleft', function () { return pp(118, 106, { c: 'lan', a: 'pl', m: 'smile', sc: 0.9, f: 1 }) + xo('shop', 38, 100, 1, 'cafe') + arrow(92, 30, 66, 30, CORAL); });
  def('i15_secondstreet', function () { return R(0, 100, 160, 14, '#c9c2cc', 0, 0) + R(40, 0, 14, 100, '#c9c2cc', 0, 0) + R(100, 0, 14, 100, '#c9c2cc', 0, 0) + arrow(54, 60, 94, 60, CORAL) + ico('pin', 107, 24, 1.2); });
  def('i15_sointhat', function () { return P('M50,112 L50,60 L100,60', null, 3).replace(K, CORAL) + P('M94,54 L102,60 L94,66', null, 3).replace(K, CORAL) + bub(124, 30, 24, 22, '?', 'd') + LN(124, { sc: 0.7, a: 'h', f: 1 }); });
  def('i15_sayagain', function () { return LN(50, { a: 'ear', m: 'open' }) + bub(112, 40, 38, 30, 'loop', 'l'); });
  def('i15_imlost', function () { return LN(44, { m: 'sad', a: 'ear' }) + xo('mapsheet', 114, 100, 1.8) + bub(44, 22, 24, 22, '?', 'd'); });
  def('i15_veryhelpful', function () { return LN(80, { a: 'hup', m: 'happy', sc: 1 }) + heart(34, 40, 1.4) + heart(126, 40, 1.4); });
  def('i15_cantmiss', function () { return LN(36, { a: 'p', sc: 0.8 }) + xo('shop', 112, 100, 1.5, 'cafe') + star(112, 14, 8); });
  // 1.6
  def('i16_ilikecooking', function () { return ob('stove', 56, 100, 1.1) + LN(118, { f: 1, a: 'hold', m: 'happy', s: CORAL }) + heart(118, 30, 1.3); });
  def('i16_ilovereading', function () { return LN(66, { a: 'hold', m: 'happy', extra: G(0, -26, 0.9, OB.openbook()) }) + heart(112, 40, 1.4) + heart(130, 56, 1); });
  def('i16_dontlike', function () { return xo('shoe', 80, 98, 2) + nope(80, 36, 2.6); });
  def('i16_whatdoyoulike', function () { return LN(40, { a: 'hold' }) + G(98, 96, 0.9, OB.book()) + xo('guitar', 124, 100, 0.7) + xo('ball', 140, 100, 1) + bub(40, 22, 24, 20, '?', 'd'); });
  def('i16_interested', function () { return xo('camera', 80, 96, 2.2) + star(40, 34, 7) + star(124, 30, 7); });
  def('i16_ican', function () { return LN(50, { a: 'hold', m: 'happy' }) + xo('guitar', 80, 100, 1) + xo('notes', 126, 60, 1.2); });
  def('i16_icant', function () { return P('M0,96 Q10,88 20,96 T40,96 T60,96 T80,96 T100,96 T120,96 T140,96 T160,96 L160,120 L0,120Z', SKY, 2) + LN(50, { m: 'sad', a: 'd' }) + nope(120, 56, 2.4); });
  def('i16_canyou', function () { return pp(46, 106, { c: 'anna', a: 'p', sc: 0.9, m: 'smile' }) + ob('stove', 114, 100, 0.9) + bub(114, 18, 24, 20, '?', 'd'); });
  def('i16_goodat', function () { return LN(44, { a: 'hold', m: 'happy' }) + G(108, 98, 1.6, OB.paper()) + star(108, 66, 6) + ob('pen', 138, 98, 0.8); });
  def('i16_notgoodat', function () { return LN(46, { m: 'flat', a: 'd' }) + xo('ball', 112, 100, 1.8) + ico('dots', 112, 40, 1.4); });
  def('i16_goingto', function () { return ob('house', 112, 100, 0.8) + pp(100, 106, { c: 'anna', hs: 'grey', sc: 0.5 }) + LN(34, { a: 'p', sc: 0.85 }) + arrow(56, 70, 84, 70, CORAL); });
  def('i16_whatareyou', function () { return week(80, 22, [5]) + LN(44, { a: 'p' }) + bub(112, 66, 28, 24, '?', 'l'); });
  def('i16_notgoing', function () { return G(54, 98, 1.5, OB.laptop()) + nope(54, 36, 2.4) + sun(124, 46, 10); });
  def('i16_weregoing', function () { return xo('tree', 36, 100, 1.4) + xo('basket', 86, 100, 1.1) + LN(126, { f: 1, a: 'hold', m: 'happy', sc: 0.8 }); });
  def('i16_areyougoing', function () { return pp(44, 106, { c: 'anna', a: 'p', sc: 0.9, m: 'smile' }) + xo('basket', 114, 100, 1.3) + bub(114, 22, 24, 20, '?', 'd'); });
  def('i16_wouldyoulike', function () { return LN(44, { a: 'p', m: 'happy' }) + xo('basket', 112, 100, 1.2) + heart(112, 34, 1.2); });
  def('i16_sounds', function () { return LN(80, { a: 'u', m: 'happy', sc: 1 }) + star(34, 34, 8) + star(126, 34, 8); });
  def('i16_idlove', function () { return LN(80, { a: 'hup', m: 'happy', sc: 1 }) + heart(34, 40, 1.6) + heart(126, 56, 1.2); });
  def('i16_imsorry', function () { return LN(40, { m: 'sad', a: 'd' }) + G(112, 70, 0.55, week(0, 0, [3])) + nope(112, 40, 1.8); });
  def('i16_maybenext', function () { return week(80, 40, [4]) + bub(80, 78, 34, 24, 'loop', 'd'); });
  def('i16_wheremeet', function () { return xo('mapsheet', 60, 100, 2) + bub(122, 40, 26, 22, '?', 'l') + ico('pin', 122, 76, 1.5); });
  def('i16_letsmeet', function () { return ob('door', 100, 106, 0.9) + xo('tree', 136, 104, 0.8) + ob('clock', 46, 80, 0.9, 10, 0); });
  def('i16_howabout', function () { return ob('clock', 66, 82, 1, 10, 30) + bub(122, 30, 26, 22, '?', 'l'); });
  def('i16_cantmakeit', function () { return ob('clock', 52, 80, 0.9, 10, 0) + nope(52, 20, 2) + LN(122, { f: 1, m: 'sad', a: 'd', sc: 0.85 }); });
  def('i16_canyoubring', function () { return LN(44, { a: 'p' }) + xo('bottle', 112, 100, 1.6) + bub(112, 18, 24, 20, '?', 'd'); });

  /* ---------- hình gợi nhớ cho từng cụm từ ở A2 (chương 2.1 → 2.3) ---------- */
  Object.assign(X, {
    thermo: function () { return R(-3, -34, 6, 30, WHITE, 3, 1.8) + C(0, -3, 6, CORAL, 2) + R(-1.4, -22, 2.8, 18, CORAL, 0, 0); },
    pill: function () { return R(-14, -9, 28, 14, CORAL, 7) + R(-14, -9, 14, 14, WHITE, 7) + L(0, -9, 0, 5, 1.6); },
    pills: function () { return R(-11, -30, 22, 30, MINTL, 4) + R(-8, -38, 16, 8, WHITE, 2, 1.8) + C(0, -15, 5, WHITE, 1.4) + L(-3, -15, 3, -15, 1.4); },
    ticket: function () { return R(-18, -22, 36, 20, GOLDL, 3) + L(6, -22, 6, -2, 1.6, GREYD) + L(-12, -15, 0, -15, 1.8, GREYD) + L(-12, -9, -3, -9, 1.8, GREYD) + C(12, -12, 3, CORAL, 1.2); },
    train: function () { return R(-34, -34, 68, 28, SKYL, 8) + R(-34, -16, 68, 6, CORAL, 0) + R(-28, -28, 12, 10, WHITE, 2, 1.6) + R(-10, -28, 12, 10, WHITE, 2, 1.6) + R(8, -28, 12, 10, WHITE, 2, 1.6) + P('M34,-30 Q46,-20 46,-6 L34,-6Z', SKYL, 2) + C(-22, -3, 4.5, GREYD, 1.6) + C(-4, -3, 4.5, GREYD, 1.6) + C(16, -3, 4.5, GREYD, 1.6) + L(-40, 0, 50, 0, 2.4); },
    suitcase: function () { return P('M-5,-26 L-5,-31 L5,-31 L5,-26', null, 2.4) + R(-14, -26, 28, 24, CORAL, 4) + L(-14, -14, 14, -14, 1.6) + C(-8, 0, 2, K, 0) + C(8, 0, 2, K, 0); },
    tv: function () { return R(-26, -38, 52, 34, GREYD, 4) + R(-22, -34, 44, 26, SKYL, 2, 1.4) + L(-8, -4, -12, 0, 2.4) + L(8, -4, 12, 0, 2.4); },
    screen: function () { return R(-30, -44, 60, 40, GREYD, 3) + P('M-7,-34 L-7,-14 L9,-24Z', WHITE, 1.6); },
    moon: function () { return P('M4,-12 A11,11 0 1 0 14,6 A9,9 0 0 1 4,-12Z', GOLDL, 2); },
    mount: function () { return P('M-30,0 L-12,-30 L2,-10 L12,-24 L32,0Z', MINT, 2.2) + P('M-12,-30 L-17,-22 L-12,-24 L-7,-21Z', WHITE, 1.4); },
    water: function () { return P('M-70,0 Q-60,-6 -50,0 T-30,0 T-10,0 T10,0 T30,0 T50,0 T70,0 L70,20 L-70,20Z', SKY, 2); },
    car: function () { return R(-22, -14, 44, 12, CORAL, 5) + P('M-13,-14 L-8,-25 L10,-25 L15,-14Z', CORAL, 2) + R(-6, -23, 12, 8, SKYL, 1, 1.2) + C(-12, -2, 5, K, 0) + C(12, -2, 5, K, 0); },
    pillow: function () { return R(-20, -22, 40, 14, WHITE, 6) + R(-24, -8, 48, 8, WOOD, 2); }
  });
  function bk(x, y) { return C(x, y, 9, WHITE, 2) + arrow(x + 4, y, x - 4, y, K); }
  function calx(x, y, s, hl) { return ob('cal', x, y, s, hl); }
  var DR = function (x, o) { return pp(x, 106, Object.assign({ c: 'kim', a: 'p', m: 'smile', sc: 0.9, cap: 1 }, o || {})); };
  var SK = function (x, o) { return pp(x, 106, Object.assign({ c: 'lan', m: 'sad', sc: 0.9 }, o || {})); };
  var zig = function (x, y) { return P('M' + x + ',' + y + ' l5,-6 l-6,-1 l6,-7 l-3,-1', null, 2.6).replace(K, CORAL); };
  // 2.1
  def('i21_lastweekend', function () { return xo('water', 80, 96, 1) + sun(130, 22, 7) + LN(48, { a: 'hup', m: 'happy' }) + bk(24, 24); });
  def('i21_hadlunch', function () { return ob('table', 76, 98, 1.1) + xo('bowl', 62, 86, 0.7) + xo('bowl', 92, 86, 0.7) + LN(130, { f: 1, a: 'hold', m: 'happy', sc: 0.8 }) + bk(24, 24); });
  def('i21_sawfilm', function () { return xo('screen', 80, 70, 1.15) + pp(52, 112, { c: 'lan', sc: 0.6, m: 'happy', a: 'h' }) + pp(108, 112, { c: 'mai', sc: 0.6, m: 'happy', a: 'h' }) + bk(24, 24); });
  def('i21_yesterday', function () { return ob('house', 100, 102, 1.1) + LN(40, { m: 'smile' }) + bk(24, 24) + sun(130, 22, 7); });
  def('i21_rest', function () { return xo('sofa', 76, 104, 1.6) + pp(76, 102, { c: 'lan', m: 'happy', a: 'h', sc: 0.75 }) + ico('heart', 128, 40, 1.3) + ico('zz', 34, 36, 1); });
  def('i21_cooked', function () { return ob('stove', 44, 100, 1) + LN(92, { a: 'hold', m: 'happy', sc: 0.9 }) + pp(130, 106, { c: 'kid', sc: 0.6, a: 'h' }) + bk(24, 24); });
  def('i21_watched', function () { return xo('tv', 80, 70, 1.4) + xo('ball', 80, 46, 0.9) + pp(48, 112, { c: 'lan', sc: 0.55, a: 'h', m: 'happy' }) + pp(112, 112, { c: 'tom', sc: 0.55, a: 'h', m: 'happy' }); });
  def('i21_visited', function () { return ob('house', 56, 100, 1) + pp(112, 106, { c: 'sara', f: 1, a: 'wl', m: 'happy', sc: 0.9 }) + arrow(104, 70, 80, 70, CORAL) + sun(132, 22, 7); });
  def('i21_studied', function () { return LN(44, { a: 'hold' }) + G(98, 100, 1.2, OB.book()) + ob('hourglass', 130, 100, 0.9) + bk(24, 24); });
  def('i21_stopped', function () { return xo('shop', 118, 100, 1.1, 'cafe') + xo('taxi', 52, 100, 1.1) + LN(88, { sc: 0.6, a: 'w', m: 'smile' }); });
  def('i21_didyougo', function () { return LN(40, { a: 'p' }) + ob('table', 112, 98, 1) + crowd([96, 128], 90, 0.45) + bub(112, 26, 22, 20, '?', 'd') + bk(24, 24); });
  def('i21_yesididnt', function () { return LN(80, { sc: 1 }) + ico('check', 30, 50, 1.8) + nope(130, 50, 1.8); });
  def('i21_ididntgo', function () { return SK(44, { a: 'ear' }) + xo('thermo', 90, 100, 1.4) + ob('door', 132, 106, 0.8) + nope(132, 50, 1.4); });
  def('i21_whatdidyou', function () { return LN(40, { a: 'p' }) + ob('board', 112, 94, 0.9) + bub(112, 24, 22, 20, '?', 'd') + bk(24, 24); });
  def('i21_whendid', function () { return xo('taxi', 50, 100, 1.1) + ob('clock', 118, 78, 0.9, 3, 0) + bub(118, 18, 22, 20, '?', 'd') + arrow(66, 60, 90, 60, CORAL); });
  def('i21_wherewent', function () { return xo('mapsheet', 56, 100, 1.8) + plane(124, 40, 1.4) + bub(124, 80, 24, 20, '?', 'd'); });
  def('i21_wentto', function () { return xo('mount', 50, 100, 1.2) + xo('water', 110, 104, 0.8) + ico('pin', 50, 24, 1.2) + LN(122, { sc: 0.6, f: 1, a: 'w' }) + ico('dots', 80, 26, 1.2); });
  def('i21_stayedin', function () { return ob('building', 52, 100, 0.95, 'hotel') + xo('water', 126, 108, 0.7) + G(52, 34, 0.5, OB.bed()); });
  def('i21_howwas', function () { return LN(44, { a: 'p' }) + xo('suitcase', 108, 100, 1.4) + bub(108, 24, 22, 20, '?', 'd') + thumb(136, 56); });
  def('i21_weather', function () { return cloud(60, 34, 1.4) + L(46, 54, 44, 62, 2, SKY) + L(60, 54, 58, 62, 2, SKY) + L(74, 54, 72, 62, 2, SKY) + LN(60, { sc: 0.8, a: 'hup', m: 'happy' }) + heart(124, 60, 1.6) + pp(130, 106, { c: 'tom', sc: 0.6, m: 'happy' }); });
  def('i21_really', function () { return LN(80, { m: 'wow', a: 'hup', sc: 1 }) + star(34, 34, 8) + star(126, 34, 8) + ico('!', 124, 60, 1.4); });
  def('i21_whodid', function () { return LN(40, { a: 'p' }) + pp(112, 106, { c: 'anna', f: 1, sc: 0.9, m: 'smile', a: 'wl' }) + bub(80, 26, 22, 20, '?', 'd') + bk(138, 24); });
  def('i21_howlongwas', function () { return ob('building', 52, 100, 0.9, 'hotel') + ob('hourglass', 114, 100, 1.1) + bub(114, 22, 22, 20, '?', 'd') + bk(142, 24); });
  def('i21_whatwasbest', function () { return xo('camera', 56, 94, 1.6) + star(118, 54, 12) + bub(122, 24, 22, 20, '?', 'd'); });
  def('i21_mustbe', function () { return LN(52, { m: 'tired', a: 'd' }) + xo('suitcase', 112, 100, 1.5) + ico('zz', 124, 38, 1.1); });
  // 2.2
  def('i22_buytickets', function () { return LN(44, { a: 'p' }) + xo('ticket', 108, 80, 1.5) + xo('ticket', 124, 100, 1.3) + plane(110, 30, 0.9); });
  def('i22_whattimeleave', function () { return xo('train', 56, 96, 0.9) + ob('clock', 122, 76, 0.85, 9, 15) + bub(122, 18, 22, 20, '?', 'd'); });
  def('i22_howmuch', function () { return xo('ticket', 52, 84, 1.6) + xo('coins', 118, 98, 1.5) + bub(118, 32, 22, 20, '?', 'd'); });
  def('i22_whichplatform', function () { return R(0, 96, 160, 8, '#d8cfa8', 0, 0) + L(0, 98, 160, 98, 2.4, GOLD) + xo('train', 70, 94, 1) + LN(138, { f: 1, sc: 0.65, a: 'p' }) + bub(138, 30, 22, 20, '?', 'd'); });
  def('i22_howlongjourney', function () { return xo('train', 50, 96, 0.8) + arrow(86, 80, 130, 80, CORAL) + ob('hourglass', 140, 100, 0.8) + bub(100, 40, 22, 20, '?', 'd'); });
  def('i22_delayed', function () { return xo('train', 56, 96, 0.9) + G(124, 100, 1.2, OB.snail()) + ob('clock', 124, 44, 0.55, 9, 20); });
  def('i22_platformchange', function () { return L(0, 80, 160, 80, 2.4, GREYD) + L(0, 100, 160, 100, 2.4, GREYD) + xo('train', 50, 76, 0.7) + arrow(60, 90, 110, 90, CORAL) + LN(130, { f: 1, sc: 0.55, a: 'p' }); });
  def('i22_boarding', function () { return ob('door', 118, 106, 1) + crowd([40, 62, 84], 106, 0.55) + arrow(92, 50, 108, 50, CORAL); });
  def('i22_cancelled', function () { return xo('train', 80, 94, 1.2) + nope(80, 50, 2.6); });
  def('i22_apologise', function () { return DR(60, { m: 'sad', a: 'd' }) + ob('clock', 116, 80, 0.9, 10, 20) + ico('dots', 116, 26, 1.2); });
  def('i22_booka', function () { return G(46, 98, 0.9, OB.bed()) + calx(108, 96, 1.1, 5) + ob('key', 134, 54, 0.8) ; });
  def('i22_fromto', function () { return calx(62, 100, 1.3, 1) + arrow(94, 70, 112, 70, CORAL) + calx(128, 100, 0.9, 3); });
  def('i22_breakfastinc', function () { return xo('sandwich', 50, 94, 1.3) + G(110, 100, 0.8, OB.bed()) + ico('check', 80, 30, 1.3) + bub(120, 34, 22, 20, '?', 'd'); });
  def('i22_pricepernight', function () { return G(46, 100, 0.8, OB.bed()) + xo('moon', 100, 40, 1.4) + xo('coins', 120, 100, 1.2) + bub(76, 20, 22, 20, '?', 'd'); });
  def('i22_checkin', function () { return ob('door', 40, 106, 0.9) + ob('key', 80, 66, 1.2) + LN(122, { f: 1, sc: 0.8, a: 'hold' }) + xo('suitcase', 100, 100, 0.9) + ob('clock', 138, 34, 0.5, 2, 0); });
  def('i22_cheaperthan', function () { return xo('train', 44, 84, 0.65) + xo('coins', 44, 106, 0.7) + plane(116, 56, 1.3) + xo('coins', 100, 108, 0.7) + xo('coins', 118, 108, 0.7) + xo('coins', 136, 108, 0.7); });
  def('i22_fasterbut', function () { return plane(60, 52, 1.5) + arrow(14, 74, 100, 74, CORAL) + xo('coins', 110, 106, 0.8) + xo('coins', 128, 106, 0.8) + xo('coins', 146, 106, 0.8); });
  def('i22_onthefirstday', function () { return ob('building', 56, 104, 0.9, 'old') + calx(120, 96, 1, 0) + ico('pin', 56, 26, 1.1); });
  def('i22_thenwecan', function () { return xo('water', 80, 104, 1) + ob('table', 80, 100, 0.8) + xo('bowl', 68, 86, 0.5) + xo('bowl', 92, 86, 0.5) + heart(80, 36, 1.3); });
  def('i22_leaveat', function () { return ob('clock', 52, 66, 1, 8, 0) + xo('car', 104, 100, 1.1) + xo('car', 138, 100, 0.7); });
  def('i22_changebooking', function () { return calx(44, 100, 1, 2) + arrow(70, 70, 94, 70, CORAL) + calx(120, 100, 1, 6); });
  def('i22_stayonemore', function () { return G(50, 100, 0.8, OB.bed()) + xo('moon', 100, 46, 1.4) + xo('plus', 130, 74, 1.4); });
  def('i22_wrongroom', function () { return G(40, 100, 0.65, OB.bed()) + G(66, 100, 0.65, OB.bed()) + G(122, 100, 0.65, OB.bed()) + nope(122, 40, 1.6) + ico('check', 54, 40, 1.4) + bub(88, 20, 20, 18, '?', 'd'); });
  def('i22_anyfee', function () { return xo('coins', 56, 100, 1.5) + xo('plus', 100, 78, 1.2) + bub(124, 40, 24, 22, '?', 'd'); });
  def('i22_thatsfine', function () { return LN(60, { a: 'hup', m: 'happy', sc: 1 }) + ico('check', 118, 60, 1.6) + heart(126, 30, 1.4); });
  // 2.3
  def('i23_headache', function () { return SK(80, { a: 'ear', sc: 1 }) + zig(70, 44) + zig(90, 44) + zig(100, 56); });
  def('i23_stomach', function () { return SK(80, { a: 'hold', sc: 1 }) + zig(110, 78) + zig(48, 78); });
  def('i23_sorethroat', function () { return SK(66, { a: 'd', sc: 1 }) + C(66, 70, 4, CORAL, 0) + ico('wave', 112, 54, 1.2) + ico('dots', 112, 80, 1.2); });
  def('i23_feeltired', function () { return SK(80, { m: 'tired', a: 'd', sc: 1 }) + ico('zz', 124, 40, 1.2) + ico('loop', 36, 44, 1); });
  def('i23_howlong', function () { return SK(46, { a: 'd' }) + calx(112, 96, 1, 0) + arrow(94, 40, 130, 40, CORAL) + bk(24, 24); });
  def('i23_shouldrest', function () { return G(46, 100, 0.8, OB.bed()) + ob('house', 118, 100, 0.9) + ico('check', 80, 28, 1.4) + ico('zz', 40, 50, 1); });
  def('i23_shouldntwork', function () { return G(54, 98, 1.5, OB.laptop()) + nope(54, 34, 2.4) + xo('sofa', 124, 100, 0.8)});
  def('i23_drinkwater', function () { return LN(40, { a: 'p', m: 'smile' }) + xo('glass', 96, 100, 1.3) + xo('glass', 118, 100, 1.3) + xo('glass', 140, 100, 1.3); });
  def('i23_shouldi', function () { return LN(40, { a: 'p' }) + xo('pills', 110, 100, 1.5) + bub(110, 22, 22, 20, '?', 'd'); });
  def('i23_whynot', function () { return SK(40, { a: 'p' }) + DR(116, { f: 1 }) + bub(80, 26, 22, 20, '?', 'd'); });
  def('i23_anythingfor', function () { return xo('shop', 118, 100, 1, 'pharm') + SK(44, { a: 'p' }) + xo('pills', 80, 100, 0.7) + bub(60, 24, 22, 20, '?', 'd'); });
  def('i23_twiceday', function () { return xo('pill', 80, 100, 1.6) + sun(40, 34, 8) + xo('moon', 124, 36, 1.4); });
  def('i23_aftermeals', function () { return xo('bowl', 44, 100, 1.2) + arrow(72, 70, 96, 70, CORAL) + xo('pill', 124, 100, 1.2); });
  def('i23_allergic', function () { return SK(54, { a: 'd' }) + xo('pill', 118, 100, 1.4) + nope(118, 56, 1.8) + C(44, 66, 1.8, CORAL, 0) + C(60, 70, 1.8, CORAL, 0); });
  def('i23_stillnot', function () { return calx(50, 98, 1, 2) + nope(50, 30, 1.6) + DR(120, { f: 1 }) + arrow(76, 70, 94, 70, CORAL); });
  def('i23_needappt', function () { return calx(44, 98, 1, 5) + ob('clock', 100, 70, 0.6, 10, 30) + DR(138, { f: 1, sc: 0.7 }); });
  def('i23_earliest', function () { return ob('clock', 56, 78, 0.9, 8, 0) + calx(120, 98, 1, 0) + bub(88, 20, 22, 20, '?', 'd'); });
  def('i23_amorpm', function () { return ob('clock', 56, 78, 0.9, 10, 30) + sun(122, 44, 9) + bub(100, 80, 22, 20, '?', 'l'); });
  def('i23_haveto', function () { return LN(44, { a: 'hold' }) + xo('card', 110, 80, 1.6) + ico('!', 138, 40, 1.3); });
  def('i23_cantcome', function () { return calx(50, 98, 1, 0) + nope(50, 30, 1.6) + SK(120, { f: 1, sc: 0.8 }); });
  def('i23_whatsproblem', function () { return DR(40, {}) + SK(116, { f: 1, a: 'hold' }) + bub(40, 20, 22, 20, '?', 'd'); });
  def('i23_howlongsince', function () { return SK(44, { a: 'hold' }) + xo('thermo', 90, 100, 1.2) + ob('hourglass', 130, 100, 0.9) + bub(130, 30, 22, 20, '?', 'd'); });
  def('i23_takeantibiotics', function () { return DR(40, {}) + xo('pills', 90, 100, 1.2) + ico('dots', 126, 50, 1.2) + calx(130, 100, 0.7, 4); });
  def('i23_avoid', function () { return xo('glass', 80, 100, 1.9) + L(64, 60, 96, 60, 2, WHITE) + nope(80, 36, 2.4) + ico('dots', 52, 40, 0.9); });
  def('i23_comeback', function () { return ob('door', 40, 106, 0.9) + arrow(72, 70, 54, 70, CORAL) + DR(120, { f: 1 }) + ico('!', 80, 36, 1.4); });

  /* ---------- hình gợi nhớ cho từng cụm từ ở A2 (chương 2.4 → 2.7) ---------- */
  Object.assign(X, {
    battery: function (lv) { return R(-14, -22, 28, 18, WHITE, 3) + R(14, -16, 4, 6, K, 1, 0) + R(-11, -19, 22 * (lv == null ? 1 : lv), 12, MINT, 2, 0); },
    tag: function () { return P('M-18,-14 L6,-14 L20,0 L6,14 L-18,14Z', CORAL, 2.2) + C(-10, 0, 2.6, WHITE, 1.2); },
    pct: function () { return C(-7, -7, 4, WHITE, 2) + C(7, 7, 4, WHITE, 2) + L(8, -10, -8, 10, 2.4, WHITE); },
    shield: function () { return P('M0,-34 L16,-28 L16,-12 Q16,0 0,6 Q-16,0 -16,-12 L-16,-28Z', SKYL, 2.2) + P('M-7,-16 L-2,-10 L8,-22', null, 2.8).replace(K, GREEN); },
    phone2: function (cam) { return R(-10, -34, 20, 36, K, 5, 2) + R(-8, -30, 16, 26, SKYL, 2, 1.2) + (cam ? C(0, -17, 4, WHITE, 1.6) : ''); },
    phones: function () { return X.phone2(); },
    headp: function (c) { return P('M-13,-6 Q-13,-26 0,-26 Q13,-26 13,-6', null, 3) + R(-17, -10, 8, 14, c || K, 3) + R(9, -10, 8, 14, c || K, 3); },
    box: function () { return R(-18, -22, 36, 22, WOOD, 2.5) + R(-18, -22, 36, 6, WOODD, 2) + L(-4, -22, -4, -16, 1.6, WHITE); },
    run: function () { return ''; }
  });
  var MG = function (x, y, s) { return G(x, y, s || 1, C(-4, -4, 8, SKYL, 2.2) + L(2, 2, 10, 10, 3.2)); };
  var dark = function () { return '<rect x="0" y="0" width="160" height="120" fill="#2b2540" fill-opacity="0.55"/>'; };
  var MN = function (x, o) { return pp(x, 106, Object.assign({ c: 'tom', m: 'smile', sc: 0.9 }, o || {})); };
  // 2.4
  def('i24_responsible', function () { return LN(44, { a: 'p' }) + ob('desk', 112, 104, 0.9) + env(100, 64, 1) + env(122, 60, 1) + env(112, 76, 1); });
  def('i24_usually', function () { return sun(128, 24, 8) + LN(44, { a: 'hold' }) + ob('desk', 100, 104, 0.8) + env(104, 74, 0.9); });
  def('i24_meetings', function () { return crowd([46, 70, 94], 102, 0.5) + ob('table', 70, 104, 1.1) + calx(134, 96, 0.8, 0); });
  def('i24_reportsto', function () { return LN(46, { sc: 0.75 }) + MN(116, { sc: 1.0, f: 1 }) + arrow(66, 60, 96, 44, CORAL); });
  def('i24_partTime', function () { return week(80, 20, [0, 2, 4]) + LN(44, { a: 'hold' }) + ob('desk', 118, 104, 0.8); });
  def('i24_workingon', function () { return LN(46, { a: 'hold' }) + ob('desk', 108, 104, 0.9) + G(98, 84, 0.7, OB.laptop()) + G(124, 84, 0.6, OB.paper()); });
  def('i24_writing', function () { return pp(44, 106, { c: 'sara', a: 'hold', m: 'smile', sc: 0.9 }) + ob('desk', 106, 104, 0.9) + G(98, 84, 0.7, OB.laptop()) + env(128, 54, 1); });
  def('i24_notbusy', function () { return LN(50, { a: 'hup', m: 'happy' }) + ob('desk', 118, 104, 0.8) + ico('zz', 40, 30, 1); });
  def('i24_whatdoing', function () { return LN(40, { a: 'p' }) + G(108, 90, 0.9, OB.laptop()) + bub(108, 36, 22, 20, '?', 'd'); });
  def('i24_usuallybut', function () { return ob('building', 40, 102, 0.6, 'office') + arrow(64, 70, 92, 70, CORAL) + ob('house', 120, 102, 0.8) + G(120, 86, 0.5, OB.laptop()); });
  def('i24_shift', function () { return ob('clock', 38, 74, 0.7, 9, 0) + arrow(64, 70, 92, 70, CORAL) + ob('clock', 120, 74, 0.7, 5, 0); });
  def('i24_dayoff', function () { return calx(50, 98, 1, 2) + xo('sofa', 118, 100, 0.8) + heart(118, 34, 1.3); });
  def('i24_thisweek', function () { return week(80, 18, [3]) + G(48, 98, 0.9, OB.laptop()) + xo('moon', 118, 70, 1.4); });
  def('i24_swap', function () { return LN(40, { sc: 0.8 }) + pp(120, 106, { c: 'mai', f: 1, sc: 0.8 }) + arrow(64, 50, 96, 50, CORAL) + arrow(96, 66, 64, 66, CORAL) + ob('clock', 80, 24, 0.4, 2, 0); });
  def('i24_deadline', function () { return calx(54, 98, 1.1, 5) + ob('clock', 122, 74, 0.7, 5, 0) + ico('!', 122, 26, 1.4); });
  def('i24_hiannaI', function () { return LN(44, { a: 'hold' }) + env(112, 56, 1.4) + G(112, 100, 0.8, OB.paper()); });
  def('i24_sorrylate', function () { return LN(44, { m: 'sad', a: 'hold' }) + calx(112, 96, 1, 6) + G(112, 52, 0.5, OB.snail()); });
  def('i24_stillneed', function () { return G(46, 100, 1.1, OB.paper()) + ico('dots', 46, 48, 1.2) + arrow(72, 76, 96, 76, CORAL) + ob('building', 126, 104, 0.6, 'office'); });
  def('i24_couldyou', function () { return LN(40, { a: 'p' }) + env(98, 60, 1.2) + calx(128, 96, 0.8, 0) + bub(100, 26, 22, 20, '?', 'd'); });
  def('i24_letmeknow', function () { return LN(50, { a: 'p' }) + bub(112, 52, 36, 28, 'check', 'l'); });
  def('i24_finished', function () { return LN(50, { a: 'hup', m: 'happy' }) + G(116, 100, 1.2, OB.paper()) + ico('check', 116, 40, 1.6); });
  def('i24_inprogress', function () { return G(46, 100, 1.1, OB.paper()) + gear(104, 70, 12) + ob('hourglass', 136, 100, 0.8); });
  def('i24_nextstep', function () { return G(46, 100, 1.1, OB.paper()) + arrow(70, 70, 96, 70, CORAL) + MG(122, 70, 1.8); });
  def('i24_onschedule', function () { return ob('clock', 52, 76, 0.9, 3, 0) + calx(120, 98, 1, 2) + ico('check', 86, 30, 1.6); });
  def('i24_needhelp', function () { return pp(120, 106, { c: 'mai', f: 1, a: 'hold', sc: 0.9 }) + G(100, 100, 0.8, OB.paper()) + LN(40, { a: 'p' }) + bub(76, 26, 22, 20, '?', 'd'); });
  // 2.5
  def('i25_onedaylast', function () { return sun(130, 24, 8) + ob('building', 112, 102, 0.8, 'old') + LN(40, { sc: 0.85 }) + pp(70, 106, { c: 'mai', sc: 0.75 }) + bk(24, 24); });
  def('i25_itwassunny', function () { return sun(80, 36, 14) + LN(56, { m: 'tired', sc: 0.9 }) + xo('thermo', 124, 100, 1.1) + bk(24, 24); });
  def('i25_atfirst', function () { return LN(66, { m: 'happy', a: 'h' }) + ico('check', 118, 44, 1.6) + arrow(20, 20, 52, 20, CORAL); });
  def('i25_wewere', function () { return xo('water', 80, 106, 1) + LN(54, { a: 'h', sc: 0.85 }) + pp(100, 106, { c: 'mai', a: 'h', sc: 0.85 }) + arrow(54, 30, 100, 30, CORAL); });
  def('i25_youwontbelieve', function () { return LN(60, { m: 'wow', a: 'hup' }) + ico('!', 116, 40, 1.8) + bub(120, 80, 22, 20, '?', 'l'); });
  def('i25_whilewalking', function () { return cloud(60, 28, 1.3) + L(46, 46, 44, 56, 2, SKY) + L(60, 46, 58, 56, 2, SKY) + L(74, 46, 72, 56, 2, SKY) + LN(60, { a: 'h', sc: 0.9 }) + ob('house', 128, 100, 0.8); });
  def('i25_whenIgot', function () { return xo('train', 100, 96, 0.8) + arrow(124, 70, 150, 70, CORAL) + LN(36, { a: 'hup', m: 'sad', sc: 0.9 }); });
  def('i25_wastalking', function () { return LN(40, { a: 'p', sc: 0.9 }) + pp(100, 106, { c: 'anna', f: 1, sc: 0.9 }) + G(70, 70, 0.7, OB.phone()) + arrow(70, 78, 70, 100, CORAL); });
  def('i25_wasntlooking', function () { return LN(48, { a: 'hold', sc: 0.9 }) + G(70, 66, 0.6, OB.phone()) + R(86, 92, 30, 14, GREYD, 2) + ico('!', 124, 60, 1.4); });
  def('i25_whatwereyou', function () { return LN(44, { a: 'p' }) + bub(108, 40, 40, 30, '?', 'l') + G(112, 62, 0.4, OB.phone()); });
  def('i25_firstthen', function () { return xo('taxi', 36, 98, 0.8) + arrow(62, 70, 80, 70, CORAL) + xo('shop', 118, 100, 0.9, 'cafe') + ico('dots', 56, 30, 1); });
  def('i25_afterthat', function () { return LN(40, { a: 'p' }) + xo('menu', 94, 100, 1.2) + xo('bowl', 128, 100, 0.8) + arrow(60, 40, 82, 40, CORAL); });
  def('i25_whilewe', function () { return ob('table', 52, 98, 0.9) + xo('bowl', 44, 86, 0.5) + xo('bowl', 64, 86, 0.5) + xo('guitar', 118, 100, 0.9) + xo('notes', 140, 56, 0.9); });
  def('i25_suddenly', function () { return LAMP(80, 100, 1.3) + dark() + ico('!', 124, 40, 1.6); });
  def('i25_finally', function () { return LAMP(80, 100, 1.3) + sun(80, 24, 6) + ico('check', 124, 40, 1.6); });
  def('i25_whathappened', function () { return LN(44, { a: 'p' }) + bub(112, 44, 36, 30, '?', 'l') + LAMP(118, 60, 0.4); });
  def('i25_howdidyoufeel', function () { return LN(40, { a: 'p' }) + ico('smile', 100, 50, 1.6) + ico('?', 130, 36, 1.2); });
  def('i25_thatsscary', function () { return LN(60, { m: 'wow', a: 'hup' }) + ico('!', 112, 40, 1.8) + ico('!', 28, 46, 1.4); });
  def('i25_whatdidyoudo', function () { return LN(40, { a: 'p' }) + LAMP(116, 100, 1) + dark() + bub(80, 26, 22, 20, '?', 'd'); });
  def('i25_gladyouok', function () { return LN(56, { m: 'happy', sc: 0.9 }) + pp(100, 106, { c: 'anna', f: 1, m: 'happy', sc: 0.9, a: 'hup' }) + heart(80, 36, 1.6); });
  def('i25_intheend', function () { return LN(50, { m: 'happy', sc: 0.9 }) + pp(100, 106, { c: 'mai', m: 'happy', sc: 0.9 }) + sun(130, 24, 7) + ico('check', 80, 34, 1.4); });
  def('i25_luckily', function () { return MN(110, { f: 1, a: 'hold' }) + LN(54, { m: 'happy' }) + G(82, 96, 0.6, OB.bag()) + star(80, 30, 9); });
  def('i25_unfortunately', function () { return LN(40, { m: 'sad', a: 'd' }) + xo('bus', 110, 100, 1) + arrow(130, 40, 150, 40, CORAL) + ob('clock', 80, 30, 0.4, 11, 0); });
  def('i25_learnt', function () { return LN(44, { a: 'hold', m: 'smile' }) + xo('mapsheet', 114, 100, 1.5) + ico('bulb', 114, 28, 1.4); });
  def('i25_thatswhat', function () { return LN(66, { a: 'w', m: 'happy', sc: 1 }) + star(30, 34, 8) + star(130, 34, 8) + G(124, 100, 0.8, OB.book()); });
  // 2.6
  def('i26_cheaper', function () { return xo('phone2', 48, 90, 1.4) + xo('coins', 48, 110, 0.5) + xo('phone2', 110, 90, 1.4) + xo('coins', 98, 110, 0.5) + xo('coins', 122, 110, 0.5); });
  def('i26_bigger', function () { return xo('phone2', 56, 100, 1.9) + xo('phone2', 120, 100, 1.1); });
  def('i26_moreexp', function () { return xo('phone2', 50, 100, 1.2) + xo('coins', 50, 110, 0.4) + xo('phone2', 112, 100, 1.2, 1) + xo('coins', 100, 110, 0.4) + xo('coins', 126, 110, 0.4) + xo('camera', 138, 40, 0.5); });
  def('i26_asgood', function () { return xo('battery', 44, 70, 1.6, 0.4) + xo('battery', 118, 70, 1.6, 1) + nope(44, 30, 1.2); });
  def('i26_whichis', function () { return xo('phone2', 44, 100, 1.4) + xo('phone2', 110, 100, 1.4) + bub(78, 22, 22, 20, '?', 'd') + LN(144, { sc: 0.55, f: 1 }); });
  def('i26_cheapest', function () { return ob('building', 36, 100, 0.55, 'hotel') + ob('building', 80, 100, 0.55, 'hotel') + ob('building', 124, 100, 0.55, 'hotel') + xo('coins', 36, 112, 0.35) + star(36, 30, 7); });
  def('i26_mostcomfy', function () { return G(30, 100, 0.38, OB.bed()) + G(82, 100, 0.55, OB.bed()) + G(134, 100, 0.38, OB.bed()) + heart(82, 30, 1.6); });
  def('i26_closest', function () { return xo('shop', 28, 100, 0.7, 'station') + ob('building', 66, 100, 0.45, 'hotel') + ob('building', 100, 100, 0.45, 'hotel') + ob('building', 134, 100, 0.45, 'hotel') + arrow(34, 40, 66, 40, CORAL); });
  def('i26_bestoption', function () { return ob('building', 36, 100, 0.55, 'hotel') + ob('building', 80, 100, 0.7, 'hotel') + ob('building', 124, 100, 0.55, 'hotel') + star(80, 24, 9); });
  def('i26_inmyopinion', function () { return LN(50, { a: 'p', m: 'smile' }) + bub(112, 54, 36, 30, 'bulb', 'l') + star(132, 28, 7); });
  def('i26_toosmall', function () { return R(30, 46, 100, 56, '#f3e9d8', 4, 2.4) + pp(60, 104, { c: 'lan', sc: 0.55 }) + pp(92, 104, { c: 'tom', sc: 0.55 }) + G(112, 100, 0.3, OB.bed()) + ico('!', 138, 36, 1.2); });
  def('i26_toofar', function () { return LN(30, { sc: 0.75 }) + P('M50,100 Q80,86 110,100', null, 2).replace(K, GREYD) + ob('building', 136, 100, 0.55, 'office') + ico('dots', 80, 70, 1.2); });
  def('i26_bigenough', function () { return R(14, 36, 132, 66, '#f3e9d8', 4, 2.4) + ob('stove', 56, 100, 1.1) + ob('table', 112, 100, 0.9) + ico('check', 80, 24, 1.4); });
  def('i26_notcheapenough', function () { return xo('coins', 50, 100, 1.2) + xo('coins', 80, 100, 1.2) + xo('coins', 110, 100, 1.2) + nope(80, 40, 2); });
  def('i26_enoughspace', function () { return R(30, 46, 100, 56, '#f3e9d8', 4, 2.4) + ob('desk', 120, 100, 0.8) + nope(120, 56, 1.4) + G(60, 98, 0.5, OB.bed()); });
  def('i26_becausecheap', function () { return LN(40, { m: 'happy', a: 'p' }) + ob('building', 110, 100, 0.7, 'hotel') + xo('coins', 138, 100, 0.5) + heart(110, 26, 1.3); });
  def('i26_soI', function () { return ob('building', 36, 100, 0.55, 'hotel') + arrow(66, 80, 96, 80, CORAL) + ob('building', 126, 100, 0.55, 'office') + xo('shoe', 80, 100, 0.7); });
  def('i26_whydidyou', function () { return LN(44, { a: 'p' }) + ob('building', 118, 100, 0.8, 'hotel') + bub(80, 26, 22, 20, '?', 'd'); });
  def('i26_thatswhy', function () { return ob('building', 54, 100, 0.8, 'hotel') + xo('coins', 54, 112, 0.35) + nope(54, 36, 1.6) + LN(120, { f: 1, m: 'flat', a: 'd', sc: 0.85 }); });
  def('i26_theonlyproblem', function () { return ob('building', 54, 100, 0.85, 'hotel') + ico('wave', 112, 50, 1.4) + ico('wave', 128, 70, 1.2) + ico('!', 100, 28, 1.4); });
  def('i26_onsale', function () { return G(60, 98, 1.5, OB.laptop().replace(/#fff/gi, '#fff')) + xo('tag', 124, 56, 1.4) + xo('pct', 124, 56, 1); });
  def('i26_discount', function () { return xo('coins', 52, 100, 1.4) + arrow(52, 40, 52, 56, CORAL) + xo('tag', 112, 72, 1.8) + xo('pct', 112, 72, 1.3); });
  def('i26_warranty', function () { return G(54, 100, 1.2, OB.laptop()) + xo('shield', 116, 90, 1.6) + star(100, 20, 6) + star(124, 20, 6); });
  def('i26_whatsthediff', function () { return G(40, 100, 0.9, OB.laptop()) + G(112, 100, 0.9, OB.laptop()) + bub(80, 30, 22, 20, '?', 'd') + arrow(66, 70, 90, 70, CORAL); });
  def('i26_illtakeit', function () { return LN(44, { a: 'hold', m: 'happy' }) + G(104, 98, 0.9, OB.laptop()) + xo('coins', 134, 100, 0.6) + ico('check', 108, 40, 1.4); });
  // 2.7
  def('i27_ivelost', function () { return LN(50, { m: 'sad', a: 'd' }) + bub(116, 44, 40, 34, '?', 'l') + G(116, 56, 0.5, OB.bag()); });
  def('i27_ileftit', function () { return xo('shop', 118, 100, 1, 'cafe') + G(118, 100, 0.0001, '') + LN(40, { a: 'p', sc: 0.85 }) + G(80, 98, 0.6, OB.bag()) + bk(24, 24); });
  def('i27_describe', function () { return G(62, 100, 2.2, OB.bag()) + ico('dots', 124, 50, 1.4) + LN(134, { f: 1, sc: 0.55, a: 'p' }); });
  def('i27_inside', function () { return G(54, 100, 2, OB.bag()) + G(116, 98, 0.8, OB.paper()) + ob('key', 130, 46, 0.9); });
  def('i27_couldyoucheck', function () { return DR(50, { f: 0 }) + G(112, 100, 1.4, OB.bag()) + bub(112, 26, 22, 20, '?', 'd'); });
  def('i27_thereseems', function () { return LN(44, { m: 'sad', a: 'p' }) + xo('box', 112, 100, 1.5) + ico('!', 112, 30, 1.6); });
  def('i27_wrongitem', function () { return xo('headp', 44, 90, 1.8, K) + xo('headp', 116, 90, 1.8, WHITE) + nope(44, 30, 1.2) + ico('check', 116, 34, 1.2); });
  def('i27_ordernumber', function () { return xo('box', 50, 100, 1.4) + G(112, 100, 1.2, OB.paper()) + ico('dots', 112, 50, 1.4); });
  def('i27_wouldliketo', function () { return xo('headp', 40, 90, 1.6, K) + arrow(64, 56, 96, 56, CORAL) + arrow(96, 72, 64, 72, CORAL) + xo('headp', 122, 90, 1.6, WHITE); });
  def('i27_howlongwill', function () { return xo('box', 50, 100, 1.3) + ob('hourglass', 118, 100, 1.1) + bub(118, 22, 22, 20, '?', 'd'); });
  def('i27_running', function () { return LN(60, { sc: 0.9, a: 'hup', m: 'sad' }) + arrow(18, 70, 34, 70, CORAL) + ob('clock', 120, 70, 0.9, 9, 5); });
  def('i27_stuckintraffic', function () { return xo('car', 40, 100, 0.9) + xo('car', 82, 100, 0.9) + xo('car', 124, 100, 0.9) + ico('!', 82, 50, 1.4) + ob('clock', 140, 30, 0.35, 9, 0); });
  def('i27_shouldbethere', function () { return ob('clock', 46, 76, 0.8, 9, 15) + arrow(80, 76, 108, 76, CORAL) + ob('building', 134, 102, 0.5, 'office'); });
  def('i27_sorryforwaiting', function () { return LN(50, { m: 'sad', a: 'p' }) + ob('hourglass', 118, 100, 1.1); });
  def('i27_shallwe', function () { return crowd([46, 94], 102, 0.5) + ob('table', 70, 104, 1) + G(132, 102, 0.8, OB.chair()) + bub(80, 24, 22, 20, '?', 'd'); });
  def('i27_doyoumean', function () { return ob('building', 62, 102, 1.1, 'office') + R(36, 44, 52, 10, GOLD, 0, 0).replace('<rect', '<rect fill-opacity="0.7"') + bub(122, 44, 24, 22, '?', 'l'); });
  def('i27_couldyouspell', function () { return LN(40, { a: 'ear' }) + bub(116, 46, 40, 32, 'name', 'l') + ico('dots', 116, 80, 1.2); });
  def('i27_justto', function () { return ob('building', 54, 102, 0.9, 'office') + ob('clock', 122, 70, 0.7, 9, 0) + ico('check', 122, 24, 1.4) + bub(80, 22, 20, 18, '?', 'd'); });
  def('i27_anythingelseneed', function () { return G(46, 100, 1.2, OB.bag()) + xo('card', 112, 84, 1.2) + ico('?', 86, 30, 1.4); });
  def('i27_whatdoesmean', function () { return G(56, 100, 1.4, OB.openbook()) + bub(112, 40, 36, 30, '?', 'l') + xo('coins', 124, 100, 0.8); });
  def('i27_wouldbepossible', function () { return ico('wave', 36, 50, 1.4) + nope(36, 70, 1.2) + arrow(62, 76, 100, 76, CORAL) + G(130, 100, 0.8, OB.bed()) + ico('zz', 130, 40, 1.1); });
  def('i27_whatcanyou', function () { return LN(40, { a: 'p', m: 'sad' }) + DR(116, { f: 1, a: 'w' }) + bub(80, 24, 22, 20, '?', 'd'); });
  def('i27_offer', function () { return ob('building', 56, 102, 1.0, 'office') + ob('key', 120, 74, 1.4) + arrow(100, 40, 100, 24, CORAL); });
  def('i27_thatworks', function () { return LN(60, { a: 'hup', m: 'happy', sc: 1 }) + ob('key', 120, 74, 1.1) + ico('check', 34, 44, 1.6); });
  def('i27_followup', function () { return LN(44, { a: 'p' }) + env(112, 62, 1.5) + ico('check', 112, 30, 1.4) + bub(80, 24, 18, 16, '?', 'd'); });

  /* ---------- hình gợi nhớ cho từng cụm từ ở B1 (chương 3.1 → 3.3) ---------- */
  Object.assign(X, {
    chart: function (n) { var s = R(-28, -4, 56, 3, GREYD, 1, 1.4) + L(-28, -4, -28, -42, 2.2, GREYD), h = n || [10, 18, 28]; for (var i = 0; i < h.length; i++) s += R(-20 + i * 16, -4 - h[i], 11, h[i], i == h.length - 1 ? MINT : SKYL, 1.5, 1.6); return s; },
    mic: function () { return L(0, 0, 0, -18, 3) + C(0, -26, 8, GREYD, 2.2) + R(-8, -2, 16, 3, GREYD, 1, 1.5); },
    podium: function () { return P('M-16,0 L-12,-30 L12,-30 L16,0Z', WOOD, 2.2) + R(-14, -34, 28, 5, WOODD, 1.5, 1.8); },
    news: function () { return R(-22, -32, 44, 32, WHITE, 2) + R(-17, -27, 14, 10, SKYL, 1, 1.4) + L(0, -26, 17, -26, 1.6, GREYD) + L(0, -20, 17, -20, 1.6, GREYD) + L(-17, -12, 17, -12, 1.6, GREYD) + L(-17, -6, 12, -6, 1.6, GREYD); },
    stall: function () { return P('M-24,-34 L24,-34 L28,-24 L-28,-24Z', CORAL, 2.2) + L(-24, -24, -24, 0, 2.4) + L(24, -24, 24, 0, 2.4) + R(-26, -12, 52, 5, WOOD, 1.5, 1.8) + C(-8, -17, 4, GOLD, 1.4) + C(6, -17, 4, MINT, 1.4); },
    speaker: function () { return R(-12, -30, 24, 30, GREYD, 4) + C(0, -10, 7, GREY, 1.8) + C(0, -23, 3, GREY, 1.4); },
    umb: function () { return P('M-20,-22 Q0,-44 20,-22Z', CORAL, 2.2) + L(0, -22, 0, 0, 2.4) + P('M0,0 q4,3 7,-1', null, 2.2); },
    prog: function (v) { return R(-30, -12, 60, 10, WHITE, 5, 2) + R(-28, -10, 56 * v, 6, MINT, 3, 0); },
    fork: function () { return P('M0,0 L0,-14 L-18,-30 M0,-14 L18,-30', null, 3) + P('M-18,-30 l1,7 M-18,-30 l6,-2 M18,-30 l-1,7 M18,-30 l-6,-2', null, 2.4); },
    stamp: function () { return R(-12, -30, 24, 22, '#c46a92', 4) + R(-8, -10, 16, 8, PLUM, 2, 1.8); },
    tally: function (n) { var s = ''; for (var i = 0; i < n; i++)s += L(-10 + i * 8, -22, -10 + i * 8, -2, 3); return s; },
    tent: function () { return P('M-26,0 L0,-34 L26,0Z', GOLD, 2.4) + P('M-8,0 L0,-16 L8,0Z', WOODD, 1.8); }
  });
  var KD = function (x, o) { return pp(x, 106, Object.assign({ c: 'kid', sc: 0.6, m: 'happy' }, o || {})); };
  var GL = function (x, y, s) { return G(x, y, s || 1, OB.globe()); };
  // 3.1
  def('i31_haveyouever', function () { return LN(40, { a: 'p' }) + GL(104, 84, 1) + KD(134, {}) + bub(100, 22, 22, 20, '?', 'd'); });
  def('i31_yesihave', function () { return LN(50, { a: 'hup', m: 'happy' }) + GL(110, 90, 1) + xo('tally', 144, 100, 0.8, 3) + ico('check', 112, 28, 1.5); });
  def('i31_neverbefore', function () { return LN(46, { m: 'shy', a: 'd' }) + KD(116, {}) + nope(116, 52, 1.6); });
  def('i31_beento', function () { return GL(80, 98, 1.5) + ico('pin', 58, 46, 1.1) + ico('pin', 82, 36, 1.1) + ico('pin', 104, 52, 1.1); });
  def('i31_howmanytimes', function () { return GL(50, 96, 1.1) + xo('tally', 112, 100, 1.2, 3) + bub(112, 22, 22, 20, '?', 'd'); });
  def('i31_firsttime', function () { return LN(44, { m: 'wow', a: 'hold' }) + G(110, 100, 1.4, OB.paper()) + star(110, 48, 8) + ico('!', 138, 40, 1.2); });
  def('i31_havebeento', function () { return ob('building', 108, 102, 0.9, 'old') + ico('pin', 108, 24, 1.1) + LN(44, { a: 'p', m: 'happy' }) + bk(24, 24); });
  def('i31_whendidyou', function () { return calx(112, 96, 1, 6) + ico('pin', 52, 70, 1.5) + bub(52, 32, 22, 20, '?', 'd') + bk(24, 24); });
  def('i31_lastsummer', function () { return sun(128, 24, 7) + LN(50, { m: 'happy' }) + pp(100, 106, { c: 'sara', f: 1, m: 'happy', sc: 0.9 }) + bk(24, 24); });
  def('i31_ivemet', function () { return LN(40, { m: 'happy' }) + crowd([84, 108, 132], 106, 0.55) + heart(110, 40, 1.3); });
  def('i31_weenjoyed', function () { return ob('house', 52, 102, 0.8) + xo('bowl', 112, 100, 1.2) + sun(130, 24, 7); });
  def('i31_ithasbeen', function () { return star(80, 38, 18) + xo('suitcase', 54, 100, 1.2) + ico('check', 118, 80, 1.5); });
  def('i31_howlonghave', function () { return LN(40, { a: 'p' }) + ob('building', 112, 102, 0.75, 'office') + ob('hourglass', 140, 100, 0.7) + bub(100, 22, 22, 20, '?', 'd'); });
  def('i31_forthreeyears', function () { return calx(30, 96, 0.5, 1) + calx(60, 96, 0.5, 1) + calx(90, 96, 0.5, 1) + ob('building', 130, 102, 0.6, 'office') + arrow(30, 40, 100, 40, CORAL); });
  def('i31_sincejune', function () { return calx(36, 96, 0.8, 5) + arrow(64, 70, 104, 70, CORAL) + ob('house', 128, 102, 0.6) + ico('pin', 128, 24, 1); });
  def('i31_knownhim', function () { return LN(36, { sc: 0.85 }) + MN(112, { f: 1, sc: 0.85 }) + L(52, 72, 98, 72, 2.4, CORAL) + heart(75, 52, 1.2) + calx(138, 26, 0.3, 1); });
  def('i31_stillwork', function () { return ob('building', 56, 102, 0.9, 'office') + LN(116, { f: 1, sc: 0.85, a: 'hold' }) + ico('bulb', 116, 26, 1.3) + ico('loop', 30, 36, 1); });
  def('i31_notseen', function () { return LN(40, { m: 'sad', a: 'd' }) + pp(124, 106, { c: 'mai', sc: 0.5, f: 1 }) + ob('hourglass', 82, 100, 0.8) + ico('dots', 82, 46, 1.2); });
  def('i31_alreadysent', function () { return G(48, 100, 1.2, OB.paper()) + arrow(76, 60, 108, 60, CORAL) + env(124, 60, 1.1) + ico('check', 48, 40, 1.4); });
  def('i31_notyet', function () { return G(54, 100, 1.3, OB.paper()) + ob('pen', 108, 100, 1) + ico('dots', 108, 44, 1.2) + nope(54, 40, 1.3); });
  def('i31_haveyou', function () { return calx(50, 96, 1, 6) + LN(122, { f: 1, sc: 0.8, a: 'p' }) + bub(90, 24, 22, 20, '?', 'd') + ico('check', 50, 24, 1.2); });
  def('i31_justreceived', function () { return LN(46, { m: 'wow', a: 'p' }) + env(112, 56, 1.4) + arrow(130, 30, 124, 46, CORAL) + ico('!', 80, 30, 1.2); });
  def('i31_stillhaveto', function () { return LN(40, { a: 'p' }) + G(100, 100, 1.1, OB.book()) + ob('clock', 134, 58, 0.5, 11, 0) + ico('!', 100, 46, 1.2); });
  def('i31_almostfinished', function () { return xo('prog', 80, 66, 1.8, 0.9) + ico('check', 80, 98, 1.6); });
  def('i31_onememorable', function () { return LN(44, { a: 'p', m: 'happy' }) + KD(100, {}) + ob('board', 132, 96, 0.5) + star(80, 26, 9); });
  def('i31_whathappened', function () { return calx(108, 96, 1, 2) + bk(34, 24) + LN(44, { a: 'p', sc: 0.8 }); });
  def('i31_challenging', function () { return xo('mount', 112, 100, 1.4) + LN(46, { m: 'tired', a: 'hup' }) + bub(46, 28, 24, 20, 'wave', 'd') + nope(46, 28, 1.2); });
  def('i31_whatilearnt', function () { return LN(40, { a: 'p', m: 'happy' }) + KD(86, {}) + ico('bulb', 124, 40, 1.8) + heart(86, 40, 1); });
  def('i31_worthit', function () { return heart(60, 56, 2.6) + ico('check', 110, 56, 2) + star(84, 22, 8); });
  def('i31_changedme', function () { return LN(30, { m: 'flat', sc: 0.8 }) + arrow(62, 62, 90, 62, CORAL) + LN(124, { m: 'happy', a: 'hup', sc: 0.8 }); });
  // 3.2
  def('i32_imgoing', function () { return xo('stall', 112, 100, 1.4) + LN(44, { a: 'hold', sc: 0.9 }) + G(78, 70, 0.4, OB.paper()); });
  def('i32_illdo', function () { return LN(52, { a: 'hup', m: 'happy' }) + xo('notes', 116, 70, 1.6) + xo('guitar', 140, 100, 0.6); });
  def('i32_willprobably', function () { return sun(128, 24, 8) + crowd([34, 58, 82, 106], 106, 0.5) + star(80, 34, 9); });
  def('i32_goingtorain', function () { return cloud(60, 28, 1.6).replace(/#fff|white/gi, '#aab') + L(40, 50, 38, 62, 2, SKY) + L(60, 50, 58, 62, 2, SKY) + L(80, 50, 78, 62, 2, SKY) + LN(50, { a: 'hup', sc: 0.9 }) + xo('umb', 120, 100, 1.1); });
  def('i32_promise', function () { return LN(44, { a: 'ear', m: 'smile' }) + G(110, 92, 1.2, OB.phone()) + ico('check', 138, 40, 1.3) + crowd([130], 106, 0.5); });
  def('i32_wontforget', function () { return LN(40, { a: 'p', m: 'happy' }) + xo('ticket', 98, 90, 1.1) + xo('ticket', 124, 100, 1.1) + ico('check', 112, 40, 1.4); });
  def('i32_meetingat', function () { return ob('clock', 46, 76, 0.8, 9, 0) + calx(106, 98, 0.9, 3) + xo('stall', 140, 100, 0.5); });
  def('i32_theband', function () { return xo('guitar', 40, 100, 1) + arrow(66, 70, 90, 70, CORAL) + ob('clock', 124, 76, 0.8, 2, 0); });
  def('i32_whatabout', function () { return xo('stall', 54, 100, 1.1) + ob('clock', 118, 76, 0.8, 10, 0) + bub(118, 18, 22, 20, '?', 'd'); });
  def('i32_doublecheck', function () { return G(54, 100, 1.5, OB.paper()) + MG(112, 70, 2) + ico('check', 54, 36, 1.4); });
  def('i32_theplan', function () { return ob('clock', 36, 76, 0.7, 10, 0) + arrow(62, 70, 98, 70, CORAL) + ob('clock', 126, 76, 0.7, 6, 0); });
  def('i32_wehaveto', function () { return xo('stall', 48, 100, 1.1) + ob('clock', 118, 76, 0.8, 9, 0) + ico('!', 118, 22, 1.5); });
  def('i32_definitely', function () { return crowd([28, 50, 72, 94, 116, 138], 106, 0.5) + star(80, 36, 12) + ico('check', 80, 66, 1.2); });
  def('i32_probably', function () { return crowd([36, 62, 88, 114], 106, 0.55) + ico('wave', 80, 40, 1.6); });
  def('i32_might', function () { return cloud(56, 40, 1.5) + sun(106, 40, 10) + ico('?', 80, 84, 1.8); });
  def('i32_maybe', function () { return crowd([36, 62, 88], 106, 0.55) + sun(122, 32, 9) + ico('?', 122, 80, 1.6); });
  def('i32_unlikely', function () { return xo('stall', 56, 100, 1.4) + nope(56, 52, 1.8) + xo('bowl', 124, 100, 0.8, WHITE) + nope(124, 62, 1.2); });
  def('i32_iexpect', function () { return LN(46, { a: 'p' }) + bub(112, 44, 38, 32, 'check', 'l'); });
  def('i32_ifitrains', function () { return cloud(40, 28, 1.2) + L(32, 46, 30, 56, 2, SKY) + L(48, 46, 46, 56, 2, SKY) + arrow(70, 66, 94, 66, CORAL) + ob('building', 124, 102, 0.9) + xo('stall', 124, 100, 0.35); });
  def('i32_ifwehave', function () { return crowd([30, 54, 78], 106, 0.5) + xo('plus', 100, 50, 1.2) + xo('stall', 134, 100, 0.9); });
  def('i32_unless', function () { return crowd([30, 54, 78], 106, 0.55) + ico('!', 54, 40, 1.3) + C(124, 54, 16, CORAL, 2.4) + L(114, 54, 134, 54, 4, WHITE); });
  def('i32_whatif', function () { return xo('guitar', 56, 100, 1.2) + nope(56, 40, 1.6) + bub(120, 44, 28, 24, '?', 'l'); });
  def('i32_asksoon', function () { return G(40, 90, 1.1, OB.phone()) + arrow(60, 66, 90, 66, CORAL) + crowd([108, 132], 106, 0.55) + ob('clock', 80, 28, 0.35, 12, 0); });
  def('i32_ifnot', function () { return xo('guitar', 40, 100, 1) + nope(40, 36, 1.2) + arrow(66, 70, 94, 70, CORAL) + xo('speaker', 124, 100, 1.3); });
  def('i32_plana', function () { return sun(120, 24, 7) + xo('stall', 56, 100, 1.2) + xo('umb', 128, 100, 0.7) + ico('check', 56, 26, 1.2); });
  def('i32_incase', function () { return xo('umb', 40, 100, 1) + xo('umb', 70, 100, 1) + cloud(120, 36, 1.3) + L(108, 54, 106, 64, 2, SKY) + L(124, 54, 122, 64, 2, SKY); });
  def('i32_otherwise', function () { return ob('clock', 50, 76, 0.9, 12, 0) + G(120, 100, 1.2, OB.paper()) + nope(120, 40, 1.8); });
  def('i32_riskis', function () { return ob('door', 120, 106, 0.9) + crowd([30, 50, 70, 90], 106, 0.55) + ico('!', 80, 30, 1.5); });
  def('i32_wecanreduce', function () { return ob('door', 36, 106, 0.6) + ob('door', 80, 106, 0.6) + ob('door', 124, 106, 0.6) + crowd([50, 100], 74, 0.35) + ico('check', 80, 24, 1.3); });
  def('i32_whowill', function () { return LN(40, { a: 'p' }) + xo('fork', 110, 100, 1.4) + bub(110, 22, 22, 20, '?', 'd'); });
  // 3.3
  def('i33_ithink', function () { return LN(44, { a: 'hold' }) + G(110, 98, 1.3, OB.laptop()) + bub(110, 30, 28, 24, 'bulb', 'd'); });
  def('i33_inmyview', function () { return ob('board', 110, 94, 0.9) + crowd([84, 130], 106, 0.5) + LN(44, { a: 'p' }) + star(110, 20, 7); });
  def('i33_personally', function () { return LN(44, { a: 'p', m: 'smile' }) + G(98, 98, 0.9, OB.laptop()) + ob('board', 134, 96, 0.4) + heart(116, 34, 1.2); });
  def('i33_asfar', function () { return LN(44, { a: 'p' }) + G(100, 100, 1.1, OB.openbook()) + xo('ball', 136, 100, 0.8) + ico('?', 120, 40, 1.4); });
  def('i33_whatdoyouthink', function () { return LN(40, { a: 'p' }) + bub(112, 46, 38, 32, 'bulb', 'l') + ico('?', 140, 20, 1.2); });
  def('i33_imnotsure', function () { return LN(44, { m: 'shy', a: 'd' }) + bub(112, 44, 34, 30, '?', 'l') + ico('dots', 112, 80, 1.2); });
  def('i33_iagree', function () { return LN(40, { a: 'hup', m: 'happy', sc: 0.9 }) + pp(110, 106, { c: 'anna', f: 1, a: 'hup', m: 'happy', sc: 0.9 }) + ico('check', 80, 34, 1.5); });
  def('i33_goodpoint', function () { return ico('check', 56, 56, 1.8) + arrow(88, 80, 130, 56, CORAL) + ico('?', 120, 90, 1); });
  def('i33_dontquite', function () { return LN(52, { m: 'flat', a: 'p' }) + nope(112, 56, 1.8) + ico('dots', 112, 90, 1.2); });
  def('i33_partlyagree', function () { return R(0, 0, 160, 120, 'none', 0, 0) + ico('check', 50, 56, 1.8) + L(80, 24, 80, 96, 2, GREYD) + ico('?', 112, 56, 1.8); });
  def('i33_seeyourpoint', function () { return LN(40, { a: 'ear' }) + G(104, 84, 1, OB.laptop()) + G(104, 108, 0.5, OB.snail()); });
  def('i33_letmesay', function () { return pp(40, 106, { c: 'anna', sc: 0.85, a: 'hold' }) + LN(112, { f: 1, a: 'u', m: 'open', sc: 0.9 }) + ico('!', 112, 30, 1.4); });
  def('i33_becausereason', function () { return LN(46, { a: 'p', m: 'happy' }) + crowd([100, 128], 106, 0.55) + bub(80, 30, 26, 22, 'wave', 'd'); });
  def('i33_sincereason', function () { return ob('house', 114, 102, 0.9) + LN(50, { m: 'flat', a: 'd' }) + ico('dots', 114, 30, 1.2); });
  def('i33_sothat', function () { return pp(54, 106, { c: 'lan', m: 'shy', a: 'hold', sc: 0.9 }) + G(112, 96, 1.2, OB.laptop()) + ico('dots', 112, 46, 1.1); });
  def('i33_thatswhy', function () { return crowd([100, 126], 106, 0.55) + calx(32, 98, 0.8, 0) + LN(70, { sc: 0.6, a: 'w', m: 'happy' }); });
  def('i33_becauseof', function () { return ob('house', 52, 102, 0.9) + ico('wave', 112, 36, 1.5) + ico('wave', 130, 58, 1.3) + LN(112, { f: 1, m: 'tired', a: 'ear', sc: 0.85 }); });
  def('i33_dueto', function () { return sun(80, 32, 16) + ob('house', 56, 104, 0.7) + ob('house', 110, 104, 0.7) + ico('zz', 56, 62, 0.8); });
  def('i33_although', function () { return G(44, 98, 1.1, OB.laptop()) + xo('coins', 44, 112, 0.35) + pp(116, 106, { c: 'ben', sc: 0.55, a: 'h' }) + pp(138, 106, { c: 'mai', sc: 0.55, f: 1 }) + xo('coins', 126, 112, 0.35) + heart(126, 34, 1.2); });
  def('i33_however', function () { return G(46, 98, 1.1, OB.laptop()) + LN(116, { a: 'hup', m: 'happy', sc: 0.9 }) + star(116, 22, 8); });
  def('i33_ontheother', function () { return ob('clock', 40, 74, 0.6, 9, 0) + ico('check', 40, 26, 1.2) + L(80, 24, 80, 100, 2, GREYD) + LN(120, { m: 'sad', a: 'd', sc: 0.8 }); });
  def('i33_whereas', function () { return crowd([28, 50, 72], 106, 0.5) + L(94, 24, 94, 100, 2, GREYD) + LN(124, { a: 'hold', sc: 0.8 }) + G(124, 96, 0.5, OB.book()); });
  def('i33_despite', function () { return xo('coins', 40, 100, 1.4) + xo('coins', 66, 100, 1.4) + arrow(90, 70, 108, 70, CORAL) + plane(130, 56, 1.1); });
  def('i33_butstill', function () { return nope(52, 56, 1.2) + ico('check', 110, 62, 2.4); });
  def('i33_forexample', function () { return LN(40, { a: 'p' }) + pp(100, 106, { c: 'ben', f: 1, sc: 0.9, a: 'w' }) + ob('clock', 80, 30, 0.35, 1, 0) + bub(130, 30, 22, 18, 'wave', 'd'); });
  def('i33_suchas', function () { return pp(40, 106, { c: 'lan', sc: 0.8, a: 'p' }) + pp(110, 106, { c: 'ben', f: 1, sc: 0.8, a: 'p' }) + bub(50, 30, 22, 18, 'wave', 'd') + bub(120, 30, 22, 18, 'wave', 'd') + heart(80, 70, 1.2); });
  def('i33_evidence', function () { return xo('chart', 54, 100, 1.5) + MG(118, 64, 2) + ico('smile', 130, 100, 1); });
  def('i33_thatsnotalways', function () { return xo('chart', 54, 100, 1.4) + nope(54, 40, 1.4) + LN(122, { f: 1, m: 'flat', a: 'p', sc: 0.85 }); });
  def('i33_whatmakesyou', function () { return LN(40, { a: 'p' }) + MG(112, 70, 2) + bub(112, 26, 22, 20, '?', 'd'); });
  def('i33_goodquestion', function () { return LN(60, { a: 'ear', m: 'smile', sc: 1 }) + bub(116, 36, 30, 26, 'bulb', 'l') + ico('dots', 30, 40, 1.2); });

  /* ---------- hình gợi nhớ cho từng cụm từ ở B1 (chương 3.4 → 3.6) ---------- */
  Object.assign(X, {
    pie: function (f) { var a = (f || 0.4) * 2 * Math.PI, x = 18 * Math.sin(a), y = -18 * Math.cos(a); return C(0, -20, 18, WHITE, 2.2) + P('M0,-20 L0,-38 A18,18 0 ' + (f > 0.5 ? 1 : 0) + ' 1 ' + x.toFixed(1) + ',' + (y - 20).toFixed(1) + 'Z', CORAL, 2.2); },
    stairs: function () { return R(-30, -6, 20, 6, WOOD, 1, 1.8) + R(-10, -16, 20, 16, WOOD, 1, 1.8) + R(10, -26, 20, 26, WOOD, 1, 1.8) + R(30, -36, 20, 36, WOOD, 1, 1.8); },
    bell: function () { return P('M-12,0 Q-10,-24 0,-26 Q10,-24 12,0Z', GOLD, 2.2) + L(-14, 0, 14, 0, 2.4) + C(0, 4, 3, GOLD, 1.6); },
    bin: function () { return P('M-12,-22 L12,-22 L10,0 L-10,0Z', GREY, 2) + R(-14, -27, 28, 5, GREYD, 1.5, 1.8); }
  });
  var SR = function (x, o) { return pp(x, 106, Object.assign({ c: 'sara', m: 'smile', sc: 0.9 }, o || {})); };
  var PD = function () { return xo('podium', 80, 106, 1.3); };
  // 3.4
  def('i34_sofar', function () { return xo('prog', 70, 62, 1.6, 0.6) + G(40, 106, 0.8, OB.paper()) + G(72, 106, 0.8, OB.paper()) + ico('check', 124, 92, 1.4); });
  def('i34_currently', function () { return LN(60, { a: 'hold', m: 'smile' }) + xo('headp', 62, 50, 0.9, K) + ico('wave', 118, 66, 1.5) + xo('mic', 132, 100, 0.9); });
  def('i34_ontrack', function () { return calx(44, 98, 1, 5) + arrow(72, 70, 118, 70, GREEN) + ico('check', 134, 44, 1.5); });
  def('i34_behind', function () { return G(56, 100, 1.2, OB.snail()) + calx(120, 98, 0.9, 5) + ico('!', 56, 40, 1.4); });
  def('i34_challenge', function () { return crowd([36, 60], 106, 0.55) + xo('mount', 118, 100, 1.4) + ico('dots', 48, 44, 1.2) + ico('?', 118, 34, 1.2); });
  def('i34_expected', function () { return LN(44, { a: 'p' }) + G(100, 100, 1.2, OB.paper()) + calx(138, 70, 0.5, 4) + bub(100, 26, 22, 20, 'bulb', 'd'); });
  def('i34_couldyou', function () { return LN(40, { a: 'p' }) + G(108, 100, 1.3, OB.paper()) + MG(134, 52, 1.2) + bub(108, 28, 20, 18, '?', 'd'); });
  def('i34_wouldyoumind', function () { return G(46, 100, 1.2, OB.paper()) + ico('dots', 46, 46, 1.2) + MG(106, 70, 1.8) + bub(134, 30, 20, 18, '?', 'd'); });
  def('i34_iwaswondering', function () { return LN(40, { a: 'ear' }) + calx(98, 98, 0.8, 1) + arrow(122, 70, 138, 70, CORAL) + bub(80, 24, 24, 20, '?', 'd'); });
  def('i34_notatall', function () { return LN(50, { a: 'hup', m: 'happy' }) + heart(110, 56, 2) + ico('check', 30, 40, 1.4); });
  def('i34_imafraid', function () { return LN(44, { m: 'sad', a: 'd' }) + calx(98, 98, 0.8, 0) + nope(98, 30, 1.2) + ico('check', 134, 50, 1.2); });
  def('i34_thanksforyour', function () { return LN(44, { m: 'happy', a: 'hup', sc: 0.9 }) + MN(112, { f: 1, sc: 0.9 }) + heart(80, 30, 1.6); });
  def('i34_letsagree', function () { return crowd([30, 54, 78], 106, 0.55) + G(130, 86, 1.1, OB.paper()) + ico('check', 130, 40, 1.3) + ico('check', 108, 60, 1); });
  def('i34_illtake', function () { return LN(44, { a: 'hold', m: 'happy' }) + xo('headp', 100, 100, 1.2, K) + calx(138, 70, 0.5, 4); });
  def('i34_whoisresp', function () { return crowd([30, 54], 106, 0.55) + env(112, 66, 1.3) + bub(80, 24, 22, 20, '?', 'd'); });
  def('i34_deadline', function () { return calx(50, 98, 1, 5) + bub(112, 30, 22, 20, '?', 'd') + ob('clock', 122, 96, 0.4, 5, 0); });
  def('i34_followup', function () { return LN(44, { a: 'p' }) + G(104, 100, 1.2, OB.paper()) + env(134, 40, 0.9) + arrow(112, 40, 126, 40, CORAL); });
  def('i34_justtoconfirm', function () { return LN(36, { sc: 0.85 }) + MN(122, { f: 1, sc: 0.85 }) + G(80, 86, 1.1, OB.paper()) + ico('check', 80, 46, 1.2) + ico('?', 80, 28, 1); });
  def('i34_shesaid', function () { return SR(44, { a: 'p' }) + bub(118, 44, 40, 34, 'check', 'l') + calx(122, 66, 0.3, 5); });
  def('i34_hetoldme', function () { return MN(44, { a: 'p' }) + bub(112, 40, 36, 30, 'brief', 'l') + calx(136, 26, 0.3, 0); });
  def('i34_sheasked', function () { return SR(44, { a: 'p' }) + bub(116, 44, 40, 34, '?', 'l') + ob('clock', 138, 80, 0.3, 12, 0); });
  def('i34_sheexplained', function () { return SR(44, { a: 'p' }) + xo('coins', 126, 100, 1.2) + arrow(100, 40, 100, 62, CORAL); });
  def('i34_theysuggested', function () { return crowd([36, 60], 106, 0.55) + calx(110, 98, 0.8, 2) + arrow(134, 60, 150, 60, CORAL); });
  def('i34_sheremind', function () { return SR(44, { a: 'p' }) + env(120, 66, 1.4) + ico('!', 120, 30, 1.5); });
  def('i34_misunderstanding', function () { return LN(38, { m: 'sad', sc: 0.85 }) + MN(122, { f: 1, m: 'flat', sc: 0.85 }) + bub(40, 22, 22, 18, '?', 'd') + bub(122, 22, 22, 18, '!', 'd') + ico('dots', 80, 70, 1.2); });
  def('i34_whatImeant', function () { return LN(40, { a: 'p' }) + calx(100, 98, 0.8, 0) + ico('check', 100, 24, 1.3) + nope(138, 40, 1); });
  def('i34_didyoumean', function () { return LN(40, { a: 'p' }) + G(94, 100, 1.1, OB.paper()) + star(94, 56, 7) + G(130, 100, 1.1, OB.paper()) + ico('dots', 130, 54, 1) + bub(112, 22, 18, 16, '?', 'd'); });
  def('i34_myfault', function () { return LN(80, { m: 'sad', a: 'ear', sc: 1 }) + ico('!', 124, 40, 1.4) + ico('dots', 40, 44, 1.2); });
  def('i34_letmerephrase', function () { return LN(52, { a: 'p', m: 'smile' }) + bub(112, 44, 38, 32, 'loop', 'l'); });
  def('i34_sowhat', function () { return LN(40, { a: 'p' }) + calx(100, 98, 0.8, 0) + G(136, 100, 0.8, OB.paper()) + star(136, 60, 6) + bub(100, 22, 18, 16, '?', 'd'); });
  // 3.5
  def('i35_accordingto', function () { return xo('news', 50, 100, 1.2) + ob('building', 118, 102, 0.6, 'office') + xo('chart', 118, 56, 0.4, [20, 12, 6]); });
  def('i35_announced', function () { return MN(46, { a: 'p' }) + xo('podium', 112, 106, 1.1) + xo('mic', 136, 106, 0.9) + ico('!', 112, 30, 1.4); });
  def('i35_percent', function () { return xo('pie', 60, 100, 2); });
  def('i35_experts', function () { return pp(46, 106, { c: 'anna', a: 'p', sc: 0.9 }) + xo('chart', 118, 96, 1.2) + MG(136, 50, 1.2); });
  def('i35_critics', function () { return MN(46, { m: 'flat', a: 'p', sc: 0.9 }) + xo('chart', 118, 96, 1.0, [8, 10, 12]) + nope(118, 34, 1.2); });
  def('i35_themain', function () { return xo('news', 56, 100, 1.4) + star(56, 40, 8) + MG(124, 70, 1.6); });
  def('i35_isused', function () { return G(40, 96, 1.2, OB.phone()) + crowd([76, 98, 120, 142], 106, 0.5) + ob('clock', 40, 38, 0.3, 12, 0); });
  def('i35_waslaunched', function () { return G(50, 98, 1.4, OB.phone()) + star(50, 30, 9) + calx(120, 98, 0.9, 0) + bk(142, 24); });
  def('i35_isbeing', function () { return G(50, 98, 1.4, OB.phone()) + gear(110, 70, 12) + xo('plus', 136, 56, 1); });
  def('i35_hasbeen', function () { return pp(46, 106, { c: 'anna', a: 'hold', m: 'happy', sc: 0.9 }) + xo('mic', 100, 106, 1) + xo('headp', 132, 100, 0.9, K) + ico('check', 100, 36, 1.3); });
  def('i35_willbe', function () { return G(40, 98, 1.1, OB.phone()) + arrow(64, 70, 90, 70, CORAL) + calx(120, 98, 0.9, 7) + star(120, 22, 6); });
  def('i35_whyuse', function () { return xo('box', 112, 100, 1.4) + arrow(60, 76, 90, 76, CORAL) + pp(40, 106, { c: 'tom', sc: 0.6 }) + ico('check', 112, 36, 1.3); });
  def('i35_whoapp', function () { return LN(44, { a: 'hold' }) + plane(44, 34, 0.8) + G(112, 98, 1.3, OB.phone()) + ico('bulb', 112, 28, 1); });
  def('i35_whichapp', function () { return G(60, 98, 1.3, OB.phone()) + xo('headp', 114, 96, 1.1, K) + ico('wave', 90, 56, 1.1) + bub(130, 28, 18, 16, '?', 'd'); });
  def('i35_thatapp', function () { return xo('screen', 56, 70, 0.9) + LN(122, { f: 1, a: 'hup', m: 'happy', sc: 0.85 }) + ico('check', 122, 24, 1.2); });
  def('i35_whereplace', function () { return G(48, 98, 1.2, OB.laptop()) + xo('bowl', 102, 100, 1) + ico('pin', 102, 38, 1.2) + ico('check', 140, 46, 1.2); });
  def('i35_whosename', function () { return pp(40, 106, { c: 'mai', sc: 0.85, a: 'p' }) + MN(100, { sc: 0.85 }) + G(138, 94, 0.8, OB.phone()) + L(52, 40, 90, 40, 2, CORAL); });
  def('i35_somethingthat', function () { return G(56, 98, 1.4, OB.phone()) + LN(118, { f: 1, a: 'p', sc: 0.85 }) + ico('check', 56, 28, 1.2); });
  def('i35_screentime', function () { return G(46, 98, 1.5, OB.phone()) + ob('clock', 100, 76, 0.7, 3, 0) + LN(140, { f: 1, sc: 0.7, m: 'tired' }); });
  def('i35_addicted', function () { return LN(44, { m: 'wow', a: 'hold' }) + G(110, 98, 1.6, OB.phone()) + ico('loop', 80, 30, 1.4); });
  def('i35_notifications', function () { return G(44, 98, 1.3, OB.phone()) + xo('bell', 44, 54, 0.8) + nope(44, 40, 1.1) + xo('moon', 108, 40, 1.4) + ico('zz', 130, 80, 1.1); });
  def('i35_limit', function () { return G(46, 98, 1.3, OB.phone()) + ob('clock', 106, 76, 0.7, 2, 0) + R(138, 30, 6, 66, CORAL, 1, 1.8); });
  def('i35_scrolling', function () { return G(56, 98, 1.5, OB.phone()) + arrow(100, 40, 100, 80, CORAL) + arrow(116, 80, 116, 40, CORAL) + ob('hourglass', 140, 100, 0.7); });
  def('i35_beneficial', function () { return G(46, 98, 1.2, OB.phone()) + plane(110, 40, 1) + heart(110, 74, 1.5) + pp(132, 106, { c: 'anna', sc: 0.45 }); });
  def('i35_inshort', function () { return xo('news', 46, 100, 1.2) + arrow(76, 70, 100, 70, CORAL) + L(110, 70, 140, 70, 4, GREYD); });
  def('i35_firstly', function () { return xo('news', 50, 100, 1.2) + xo('tally', 112, 70, 1, 1) + xo('tally', 138, 100, 1, 2); });
  def('i35_theauthor', function () { return LN(44, { a: 'p', sc: 0.9 }) + G(112, 100, 1.2, OB.book()) + ico('!', 112, 40, 1.3); });
  def('i35_ifoundit', function () { return xo('news', 60, 100, 1.2) + ico('smile', 116, 50, 1.4) + ico('dots', 116, 84, 1.2); });
  def('i35_iagreewith', function () { return LN(44, { a: 'hup', m: 'happy', sc: 0.9 }) + xo('news', 108, 100, 0.8) + xo('plus', 140, 70, 1) + ico('check', 108, 34, 1.3); });
  def('i35_whatwasit', function () { return LN(40, { a: 'p' }) + xo('news', 112, 100, 1.1) + star(112, 40, 8) + bub(80, 22, 18, 16, '?', 'd'); });
  // 3.6
  def('i36_goodmorning', function () { return PD() + pp(80, 100, { c: 'lan', a: 'w', m: 'happy', sc: 0.8 }) + sun(130, 24, 8) + crowd([24, 140], 112, 0.4); });
  def('i36_myname', function () { return pp(60, 106, { c: 'lan', a: 'p', m: 'smile', sc: 0.95 }) + G(116, 70, 0.8, OB.nametag()); });
  def('i36_todayiwill', function () { return LN(40, { a: 'p', sc: 0.9 }) + G(110, 98, 1.4, OB.phone()) + ico('bulb', 110, 26, 1.2); });
  def('i36_threeparts', function () { return LN(40, { a: 'p', sc: 0.9 }) + R(76, 30, 20, 44, SKYL, 3, 2) + R(100, 30, 20, 44, GOLDL, 3, 2) + R(124, 30, 20, 44, MINTL, 3, 2); });
  def('i36_itwilltake', function () { return LN(40, { a: 'p', sc: 0.9 }) + ob('clock', 112, 76, 0.9, 12, 3) + xo('tally', 140, 100, 0.7, 3); });
  def('i36_questionsat', function () { return LN(40, { a: 'hup', sc: 0.9 }) + bub(96, 40, 24, 22, '?', 'd') + ob('hourglass', 130, 100, 0.9); });
  def('i36_letmestart', function () { return LN(40, { a: 'p', sc: 0.9 }) + R(76, 30, 20, 44, SKYL, 3, 2) + R(100, 30, 20, 44, WHITE, 3, 2) + R(124, 30, 20, 44, WHITE, 3, 2) + arrow(86, 90, 86, 80, CORAL); });
  def('i36_movingon', function () { return R(30, 30, 20, 44, WHITE, 3, 2) + R(60, 30, 20, 44, GOLDL, 3, 2) + R(90, 30, 20, 44, WHITE, 3, 2) + arrow(34, 90, 66, 90, CORAL); });
  def('i36_turningto', function () { return R(20, 30, 20, 44, WHITE, 3, 2) + R(50, 30, 20, 44, WHITE, 3, 2) + R(80, 30, 20, 44, MINTL, 3, 2) + arrow(54, 90, 88, 90, CORAL) + xo('chart', 132, 100, 0.8); });
  def('i36_asImentioned', function () { return LN(44, { a: 'p', sc: 0.9 }) + bk(26, 24) + bub(112, 40, 36, 30, 'brief', 'l') + ob('clock', 134, 86, 0.3, 12, 5); });
  def('i36_thisleadsme', function () { return R(20, 40, 28, 36, SKYL, 3, 2) + arrow(54, 58, 90, 58, CORAL) + R(98, 40, 28, 36, GOLDL, 3, 2) + ico('?', 140, 36, 1); });
  def('i36_tosum', function () { return ico('check', 34, 36, 1.2) + ico('check', 34, 62, 1.2) + ico('check', 34, 88, 1.2) + arrow(54, 62, 92, 62, CORAL) + star(122, 62, 14); });
  def('i36_forexample', function () { return pp(44, 106, { c: 'mai', sc: 0.9, m: 'happy', a: 'hup' }) + calx(112, 96, 0.8, 1) + star(112, 24, 8) + xo('tally', 140, 100, 0.6, 2); });
  def('i36_asyoucansee', function () { return LN(40, { a: 'p', sc: 0.9 }) + xo('chart', 118, 96, 1.5) + arrow(80, 60, 96, 60, CORAL); });
  def('i36_increased', function () { return xo('chart', 70, 98, 1.8, [6, 14, 24, 34]) + arrow(20, 50, 20, 20, CORAL); });
  def('i36_amajority', function () { return xo('pie', 44, 100, 1.8, 0.75) + crowd([104, 128], 106, 0.55); });
  def('i36_whatthismeans', function () { return ico('bulb', 50, 54, 2.2) + xo('prog', 112, 62, 1.2, 0.3) + ico('check', 112, 84, 1.3); });
  def('i36_quote', function () { return pp(50, 106, { c: 'mai', sc: 0.9, m: 'happy', a: 'p' }) + bub(116, 44, 40, 34, 'heart', 'l'); });
  def('i36_inconclusion', function () { return pp(46, 106, { c: 'lan', a: 'p', m: 'smile', sc: 0.9 }) + xo('podium', 100, 106, 1.1) + G(118, 100, 0.8, OB.book()) + ico('check', 36, 40, 1.4); });
  def('i36_threekey', function () { return LN(44, { a: 'hold' }) + xo('tally', 112, 90, 1.5, 3) + star(112, 24, 8); });
  def('i36_themessage', function () { return xo('stairs', 60, 100, 1.2) + pp(46, 98, { c: 'lan', sc: 0.45 }) + star(130, 20, 9); });
  def('i36_lookingahead', function () { return LN(44, { a: 'p' }) + arrow(70, 50, 108, 50, CORAL) + xo('mic', 128, 100, 1.1) + sun(130, 26, 7); });
  def('i36_thankyou', function () { return LN(66, { a: 'hup', m: 'happy', sc: 1 }) + heart(30, 40, 1.4) + heart(130, 40, 1.4); });
  def('i36_leaveyou', function () { return LN(44, { a: 'hold', m: 'smile' }) + ico('bulb', 112, 52, 2.4); });
  def('i36_goodquestion', function () { return LN(44, { a: 'p', m: 'happy' }) + pp(118, 106, { c: 'mai', f: 1, a: 'u', sc: 0.8 }) + bub(118, 24, 18, 16, '?', 'd') + ico('bulb', 76, 34, 1.2); });
  def('i36_ifIunderstand', function () { return LN(44, { a: 'ear' }) + xo('coins', 112, 100, 1.4) + bub(112, 30, 20, 18, '?', 'd'); });
  def('i36_shortanswer', function () { return ico('check', 56, 56, 2.2) + L(88, 56, 108, 56, 4, GREYD) + ico('dots', 126, 56, 1.4); });
  def('i36_idontknow', function () { return LN(44, { m: 'sad', a: 'd' }) + bub(112, 44, 30, 26, '?', 'l') + G(130, 92, 0.6, OB.phone()); });
  def('i36_followup', function () { return LN(44, { a: 'p' }) + env(112, 62, 1.5) + ico('clock', 112, 30, 1); });
  def('i36_doesthatanswer', function () { return LN(44, { a: 'p' }) + bub(112, 40, 30, 26, '?', 'l') + ico('check', 134, 80, 1.4); });

  /* ---------- hình gợi nhớ cho từng cụm từ ở B2 (chương 4.1 → 4.3) ---------- */
  Object.assign(X, {
    lungs: function () { return L(0, -30, 0, -16, 3) + E(-9, -10, 8, 13, CORALL, 2.2) + E(9, -10, 8, 13, CORALL, 2.2); },
    sprout: function () { return L(0, 0, 0, -16, 2.6) + P('M0,-12 Q-12,-14 -13,-24 Q-2,-24 0,-12Z', MINT, 2) + P('M0,-16 Q11,-18 13,-28 Q2,-28 0,-16Z', MINT, 2); },
    rootree: function () { return R(-3, -30, 6, 22, WOODD, 1.5) + C(-9, -34, 9, MINT, 2) + C(9, -34, 9, MINT, 2) + C(0, -42, 10, MINT, 2) + P('M0,-8 Q-6,2 -14,8 M0,-8 Q0,4 0,12 M0,-8 Q6,2 14,8', null, 2.4); },
    spot: function () { return P('M-4,-60 L4,-60 L18,-2 L-18,-2Z', GOLDL, 0).replace('stroke="#', 'stroke-opacity="0" stroke="#'); },
    clip: function () { return P('M-4,-4 L-4,-22 Q-4,-28 2,-28 Q8,-28 8,-22 L8,-8 Q8,-4 4,-4 Q0,-4 0,-8 L0,-20', null, 2.4); },
    hammer: function () { return L(0, 0, 0, -26, 3.4, WOODD) + R(-10, -34, 20, 9, GREYD, 2, 2) + R(26, -8, 16, 3, GREYD, 1, 1.6) + R(36, -16, 3, 11, GREYD, 1, 1.6); },
    crown: function () { return P('M-10,0 L-12,-12 L-5,-6 L0,-14 L5,-6 L12,-12 L10,0Z', GOLD, 2); },
    sign: function () { return P('M-14,-4 Q-6,-18 0,-6 Q6,-16 14,-4', null, 2.4); },
    lock: function () { return R(-8, -12, 16, 12, GOLD, 2.4) + P('M-5,-12 L-5,-18 Q0,-24 5,-18 L5,-12', null, 2.4); },
    venn: function () { return '<circle cx="-9" cy="-16" r="15" fill="' + SKYL + '" fill-opacity=".75" stroke="' + K + '" stroke-width="2.2"/><circle cx="9" cy="-16" r="15" fill="' + CORALL + '" fill-opacity=".75" stroke="' + K + '" stroke-width="2.2"/>'; },
    clipb: function () { return R(-14, -34, 28, 34, WHITE, 2.4) + C(-8, -24, 1.6, K, 0) + L(-3, -24, 9, -24, 1.8, GREYD) + C(-8, -16, 1.6, K, 0) + L(-3, -16, 9, -16, 1.8, GREYD) + C(-8, -8, 1.6, K, 0) + L(-3, -8, 9, -8, 1.8, GREYD); }
  });
  var BX = function (x, y, s) { return xo('box', x, y, s || 1); };
  var BAL = function (x, y, s) { return scaleb(x, y, s || 1); };
  // 4.1
  def('i41_myposition', function () { return LN(40, { a: 'p' }) + xo('car', 112, 100, 1.1) + nope(112, 52, 2) + heart(140, 30, 1.2); });
  def('i41_mainreason', function () { return cloud(60, 36, 1.6) + xo('chart', 118, 100, 1.1, [30, 18, 8]) + ico('!', 80, 78, 1.4); });
  def('i41_evidence', function () { return ob('building', 40, 102, 0.6, 'office') + xo('chart', 110, 100, 1.4) + ico('check', 80, 24, 1.5); });
  def('i41_furthermore', function () { return ob('building', 40, 100, 0.6, 'office') + ob('building', 100, 100, 0.6, 'office') + xo('plus', 70, 60, 1.2) + ico('check', 40, 34, 1.2) + ico('check', 100, 34, 1.2); });
  def('i41_whichmeans', function () { return LN(40, { a: 'p', sc: 0.9 }) + xo('lungs', 112, 100, 1.4) + ico('check', 138, 40, 1.4); });
  def('i41_forthesereasons', function () { return ico('check', 34, 36, 1.2) + ico('check', 34, 62, 1.2) + ico('check', 34, 88, 1.2) + arrow(54, 62, 90, 62, CORAL) + star(120, 62, 12); });
  def('i41_wheredidyou', function () { return xo('chart', 54, 100, 1.4) + arrow(90, 60, 108, 60, CORAL) + MG(124, 60, 1.4) + ico('?', 128, 24, 1.3); });
  def('i41_smallsample', function () { return crowd([52, 78], 106, 0.6) + xo('chart', 124, 100, 0.8, [6, 10]) + ico('!', 80, 30, 1.4); });
  def('i41_anecdotal', function () { return LN(44, { a: 'p', m: 'happy' }) + bub(100, 40, 38, 30, 'heart', 'l') + xo('chart', 138, 100, 0.5) + nope(138, 52, 1.1); });
  def('i41_reliable', function () { return G(46, 100, 1.2, OB.paper()) + ico('check', 46, 44, 1.4) + calx(112, 98, 0.8, 0) + ico('?', 138, 36, 1.2); });
  def('i41_correlation', function () { return xo('chart', 36, 100, 0.8, [8, 14, 22]) + xo('chart', 108, 100, 0.8, [10, 16, 24]) + L(64, 70, 86, 70, 2.4, CORAL) + nope(75, 70, 1.2); });
  def('i41_itsfairto', function () { return BAL(80, 100, 1.2); });
  def('i41_itseems', function () { return xo('shop', 54, 100, 1, 'cafe') + xo('chart', 124, 100, 0.9, [24, 14, 6]) + ico('?', 124, 22, 1.1); });
  def('i41_toanextent', function () { return xo('pie', 54, 100, 1.5, 0.5) + ico('check', 124, 70, 1.8); });
  def('i41_tendto', function () { return xo('car', 46, 100, 1) + xo('coins', 120, 100, 1.4) + arrow(64, 50, 96, 50, CORAL); });
  def('i41_mightbe', function () { return xo('shop', 50, 100, 1, 'cafe') + G(112, 98, 1.1, OB.phone()) + arrow(76, 70, 96, 70, CORAL) + ico('?', 130, 30, 1.3); });
  def('i41_arguably', function () { return xo('sprout', 56, 100, 2) + ob('hourglass', 116, 100, 1) + ico('?', 86, 30, 1.4); });
  def('i41_generally', function () { return xo('pie', 54, 100, 1.5, 0.8) + star(124, 66, 12); });
  def('i41_couldiaddsomething', function () { return LN(40, { a: 'u', sc: 0.9 }) + pp(100, 106, { c: 'anna', f: 1, sc: 0.8, a: 'p' }) + pp(134, 106, { c: 'tom', f: 1, sc: 0.8 }) + bub(40, 22, 20, 18, '!', 'd'); });
  def('i41_buildingon', function () { return R(60, 78, 30, 24, SKYL, 3, 2) + R(66, 52, 30, 24, GOLDL, 3, 2) + R(72, 26, 30, 24, MINTL, 3, 2) + LN(30, { sc: 0.8, a: 'p' }) + pp(130, 106, { c: 'sara', f: 1, sc: 0.8 }); });
  def('i41_ifIcouldfinish', function () { return LN(44, { a: 'u', m: 'open' }) + bub(112, 40, 34, 26, 'dots', 'l') + ob('hourglass', 134, 100, 0.6); });
  def('i41_goback', function () { return arrow(110, 40, 60, 40, CORAL) + xo('coins', 40, 100, 1.2) + LN(120, { f: 1, a: 'p', sc: 0.9 }); });
  def('i41_letmeseeif', function () { return LN(44, { a: 'ear' }) + bub(112, 40, 38, 30, 'loop', 'l') + ico('check', 136, 80, 1.3); });
  def('i41_rightlet', function () { return LN(44, { m: 'sad', a: 'p' }) + pp(112, 106, { c: 'tom', f: 1, sc: 0.9 }) + ico('dots', 80, 40, 1.1); });
  def('i41_admittedly', function () { return xo('shop', 50, 100, 1, 'cafe') + xo('coins', 118, 100, 1.2) + arrow(118, 44, 118, 62, CORAL); });
  def('i41_thatsaid', function () { return xo('coins', 40, 100, 0.9) + arrow(62, 70, 92, 70, CORAL) + star(124, 66, 14) + calx(134, 30, 0.35, 5); });
  def('i41_evenso', function () { return xo('lungs', 70, 100, 1.6) + ico('!', 118, 44, 1.5) + R(130, 60, 5, 40, CORAL, 1, 1.8); });
  def('i41_whiletrue', function () { return xo('shop', 38, 100, 0.9, 'cafe') + arrow(38, 40, 38, 56, CORAL) + xo('shop', 112, 100, 0.9, 'bank') + star(112, 26, 8); });
  def('i41_nevertheless', function () { return BAL(80, 100, 1.2) + star(34, 56, 8); });
  def('i41_iseewhere', function () { return LN(44, { a: 'ear' }) + ico('check', 100, 56, 1.4) + L(116, 40, 116, 76, 2, GREYD) + ico('?', 134, 56, 1.4); });
  // 4.2
  def('i42_proposal', function () { return LN(40, { a: 'p' }) + G(104, 100, 1.2, OB.paper()) + calx(134, 60, 0.4, 0); });
  def('i42_whatifwe', function () { return xo('coins', 40, 100, 1.2) + ico('check', 40, 52, 1.3) + calx(110, 98, 0.9, 0) + bub(80, 24, 18, 16, '?', 'd'); });
  def('i42_wewouldbe', function () { return G(54, 100, 1.2, OB.paper()) + arrow(84, 70, 110, 70, CORAL) + star(130, 66, 10); });
  def('i42_onecondition', function () { return BX(46, 100, 1.2) + ob('clock', 112, 76, 0.7, 9, 0) + ico('check', 112, 22, 1.3); });
  def('i42_howdoesthat', function () { return LN(44, { a: 'p' }) + bub(112, 44, 36, 30, '?', 'l') + ico('check', 134, 84, 1.5); });
  def('i42_wouldyoube', function () { return pp(40, 106, { c: 'lan', sc: 0.8 }) + pp(120, 106, { c: 'tom', f: 1, sc: 0.8 }) + G(80, 100, 0.8, OB.paper()) + bub(80, 30, 20, 18, '?', 'd'); });
  def('i42_priority', function () { return BX(56, 100, 1.4) + star(56, 26, 9) + arrow(96, 60, 130, 60, CORAL); });
  def('i42_inexchange', function () { return xo('coins', 40, 100, 1.2) + arrow(68, 56, 96, 56, CORAL) + arrow(96, 76, 68, 76, CORAL) + BX(122, 100, 1.1); });
  def('i42_provided', function () { return G(60, 100, 1.4, OB.paper()) + nope(60, 40, 1.4) + ob('pen', 120, 100, 1) + L(104, 60, 134, 60, 2, GREYD); });
  def('i42_meetyou', function () { return pp(34, 106, { c: 'lan', sc: 0.75 }) + pp(126, 106, { c: 'tom', f: 1, sc: 0.75 }) + arrow(48, 50, 70, 50, CORAL) + arrow(112, 50, 90, 50, CORAL) + xo('coins', 80, 100, 0.8); });
  def('i42_flexible', function () { return calx(50, 98, 1, 6) + arrow(24, 24, 40, 24, CORAL) + arrow(76, 24, 60, 24, CORAL) + star(120, 56, 12) + xo('lock', 120, 100, 1.2); });
  def('i42_nonnegotiable', function () { return xo('shield', 80, 100, 1.8) + R(32, 52, 8, 30, CORAL, 2, 2) + R(120, 52, 8, 30, CORAL, 2, 2); });
  def('i42_concern', function () { return LN(40, { a: 'ear' }) + ico('!', 80, 40, 1.3) + pp(120, 106, { c: 'tom', f: 1, sc: 0.9, a: 'p' }) + bub(120, 28, 20, 18, 'bulb', 'd'); });
  def('i42_commonground', function () { return xo('venn', 80, 100, 1.6) + ico('check', 80, 66, 1.3); });
  def('i42_thetroubleis', function () { return LN(44, { m: 'sad', a: 'd' }) + ob('hourglass', 114, 100, 1.4); });
  def('i42_middle', function () { return calx(30, 98, 0.8, 0) + calx(128, 98, 0.8, 0) + arrow(52, 50, 70, 50, CORAL) + arrow(106, 50, 90, 50, CORAL) + ico('check', 80, 80, 1.5); });
  def('i42_stepback', function () { return LN(80, { sc: 0.9 }) + arrow(60, 60, 34, 60, CORAL) + pp(20, 108, { c: 'tom', sc: 0.45 }) + pp(140, 108, { c: 'mai', f: 1, sc: 0.45 }); });
  def('i42_fairenough', function () { return pp(52, 106, { c: 'lan', a: 'c', sc: 0.9, m: 'happy' }) + pp(108, 106, { c: 'tom', f: 1, a: 'c', sc: 0.9, m: 'happy' }) + ico('check', 80, 36, 1.5); });
  def('i42_mightbeworth', function () { return G(54, 100, 1.1, OB.paper()) + calx(116, 100, 0.5, 0) + ico('bulb', 86, 30, 1.4); });
  def('i42_iwonder', function () { return LN(44, { a: 'ear' }) + bub(112, 44, 36, 30, '?', 'l') + calx(128, 100, 0.5, 4); });
  def('i42_wouldntbe', function () { return LN(44, { m: 'sad', a: 'd' }) + G(112, 100, 1.2, OB.paper()) + nope(112, 40, 1.5); });
  def('i42_weretaking', function () { return LN(44, { a: 'hup', m: 'open' }) + bub(112, 44, 38, 30, 'wave', 'l'); });
  def('i42_wouldyouconsider', function () { return LN(40, { a: 'p' }) + G(100, 100, 1.1, OB.paper()) + arrow(122, 50, 140, 50, CORAL) + arrow(140, 62, 122, 62, CORAL) + bub(100, 24, 18, 16, '?', 'd'); });
  def('i42_somewhat', function () { return xo('chart', 70, 100, 1.5, [10, 16, 24]) + L(22, 66, 130, 66, 2, CORAL); });
  def('i42_sowevagreed', function () { return xo('clipb', 50, 100, 1.5) + G(116, 100, 1.1, OB.paper()) + ico('check', 116, 38, 1.4); });
  def('i42_actionpoints', function () { return xo('clipb', 80, 100, 1.8) + ico('check', 124, 60, 1.4); });
  def('i42_willberesp', function () { return crowd([36, 60, 84], 106, 0.55) + arrow(102, 70, 120, 70, CORAL) + BX(138, 100, 0.8); });
  def('i42_draft', function () { return G(56, 100, 1.3, OB.paper()) + ob('pen', 100, 100, 1) + calx(134, 60, 0.45, 4) + env(134, 96, 0.9); });
  def('i42_writing', function () { return G(60, 100, 1.5, OB.paper()) + ob('pen', 112, 100, 1.2) + ico('check', 60, 36, 1.5); });
  def('i42_minutes', function () { return G(40, 100, 1.1, OB.paper()) + arrow(64, 60, 92, 50, CORAL) + arrow(64, 70, 92, 80, CORAL) + crowd([112, 136], 106, 0.5); });
  // 4.3
  def('i43_firstly', function () { return env(40, 60, 1.2) + arrow(62, 60, 88, 60, CORAL) + G(116, 100, 1.2, OB.laptop()) + xo('tally', 40, 100, 0.8, 1); });
  def('i43_assigned', function () { return G(34, 100, 1, OB.paper()) + arrow(58, 70, 90, 70, CORAL) + pp(120, 106, { c: 'tom', sc: 0.9 }); });
  def('i43_reviewed', function () { return G(54, 100, 1.2, OB.paper()) + MG(116, 66, 1.8) + ico('dots', 54, 40, 1.2); });
  def('i43_onceresolved', function () { return ico('check', 36, 56, 1.8) + arrow(58, 60, 88, 60, CORAL) + env(116, 60, 1.3); });
  def('i43_finally', function () { return G(56, 100, 1.2, OB.paper()) + ico('check', 56, 40, 1.4) + xo('lock', 100, 100, 1) + star(126, 50, 7) + star(144, 50, 7); });
  def('i43_takesabout', function () { return ob('hourglass', 52, 100, 1.3) + xo('tally', 116, 100, 1.2, 2); });
  def('i43_leadsto', function () { return pp(34, 106, { c: 'tom', sc: 0.7 }) + arrow(56, 70, 86, 70, CORAL) + G(120, 100, 1.2, OB.snail()); });
  def('i43_resultsin', function () { return G(34, 100, 0.9, OB.snail()) + arrow(62, 70, 90, 70, CORAL) + bub(118, 40, 26, 22, '!', 'd') + bub(138, 70, 22, 18, '!', 'd'); });
  def('i43_duetomanager', function () { return G(46, 98, 1.1, OB.laptop()) + calx(100, 98, 0.6, 5) + arrow(120, 70, 140, 70, CORAL) + G(140, 106, 0.4, OB.snail()); });
  def('i43_asaresult', function () { return G(40, 98, 1.1, OB.laptop()) + crowd([84, 108, 132], 106, 0.5) + arrow(92, 50, 140, 50, CORAL); });
  def('i43_thereforeso', function () { return ico('!', 40, 50, 1.8) + arrow(60, 70, 100, 70, CORAL) + ob('clock', 132, 76, 0.6, 12, 0); });
  def('i43_causedby', function () { return LN(44, { m: 'sad' }) + G(112, 98, 1.2, OB.book()) + nope(112, 52, 1.6); });
  def('i43_rootcause', function () { return xo('rootree', 56, 90, 1.5) + MG(118, 90, 1.6); });
  def('i43_contributing', function () { return arrow(24, 30, 66, 60, CORAL) + arrow(24, 62, 66, 66, CORAL) + arrow(24, 94, 66, 72, CORAL) + BX(104, 100, 1.4); });
  def('i43_rulesout', function () { return G(62, 98, 1.4, OB.laptop()) + G(62, 108, 0.4, OB.snail()) + nope(62, 44, 2.4); });
  def('i43_breakdown', function () { return R(26, 44, 36, 30, SKYL, 3, 2) + arrow(66, 59, 86, 59, CORAL) + R(92, 20, 26, 20, GOLDL, 3, 2) + R(92, 50, 26, 20, MINTL, 3, 2) + R(92, 80, 26, 20, CORALL, 3, 2); });
  def('i43_whatremains', function () { return calx(52, 98, 1, 0) + ico('?', 120, 60, 3); });
  def('i43_wehypothesis', function () { return ico('bulb', 36, 40, 1.6) + env(100, 80, 1) + env(112, 66, 1) + env(124, 80, 1); });
  def('i43_onesolution', function () { return pp(44, 106, { c: 'mai', sc: 0.9 }) + xo('plus', 84, 60, 1.2) + calx(120, 98, 0.8, 0); });
  def('i43_address', function () { return xo('rootree', 56, 92, 1.4) + R(100, 40, 30, 12, MINTL, 3, 2) + ico('check', 116, 26, 1.1); });
  def('i43_alternatively', function () { return G(50, 98, 1.2, OB.laptop()) + gear(96, 60, 12) + arrow(114, 60, 128, 60, CORAL) + env(144, 60, 0.9); });
  def('i43_mitigate', function () { return xo('shield', 56, 100, 1.5) + G(120, 100, 1.0, OB.snail()) + ico('check', 120, 56, 1.2); });
  def('i43_prosandcons', function () { return BAL(80, 100, 1.2) + heart(34, 40, 1.6) + xo('coins', 126, 40, 0.5); });
  def('i43_irecommend', function () { return xo('tally', 40, 90, 0.8, 1) + xo('tally', 100, 90, 0.8, 2) + star(112, 30, 10); });
  def('i43_simplyput', function () { return BX(36, 100, 0.8) + BX(62, 100, 1.0) + BX(94, 100, 1.2) + arrow(30, 40, 120, 40, CORAL) + ico('!', 130, 70, 1.3); });
  def('i43_likea', function () { return xo('shop', 54, 100, 1.1, 'pharm') + crowd([100, 122, 144], 106, 0.5) + ico('!', 100, 60, 1.2); });
  def('i43_inotherwords', function () { return LN(44, { a: 'p' }) + bub(112, 44, 38, 30, 'loop', 'l'); });
  def('i43_whatthismeans', function () { return env(54, 60, 1.4) + ico('check', 54, 92, 1.2) + ob('clock', 118, 76, 0.7, 12, 2) + arrow(80, 60, 96, 60, CORAL); });
  def('i43_doesthatmake', function () { return LN(44, { a: 'p' }) + bub(112, 40, 28, 24, '?', 'l') + ico('bulb', 134, 80, 1.3); });
  def('i43_Ihope', function () { return LN(60, { a: 'hold', m: 'smile' }) + ico('bulb', 112, 40, 1.8) + ico('check', 126, 80, 1.4); });

  /* ---------- hình gợi nhớ cho từng cụm từ ở B2 (chương 4.4 → 4.6) ---------- */
  var ST = function (x, y, s) { return G(x, y, s || 1, OB.paper()); };
  // 4.4
  def('i44_hadalready', function () { return ob('door', 52, 106, 0.9) + nope(52, 40, 1.6) + ob('clock', 118, 76, 0.8, 9, 0) + plane(118, 24, 0.8); });
  def('i44_wasrunning', function () { return LN(54, { a: 'hup', m: 'wow', sc: 0.95 }) + arrow(14, 70, 30, 70, CORAL) + ST(118, 100, 1) + ico('!', 118, 44, 1.4); });
  def('i44_turnedout', function () { return plane(54, 50, 1.4) + ob('clock', 118, 76, 0.8, 9, 40) + G(54, 100, 0.8, OB.snail()); });
  def('i44_theirony', function () { return LN(66, { m: 'happy', a: 'hup', sc: 0.95 }) + bub(116, 36, 26, 22, '?', 'l') + ico('check', 130, 80, 1.5); });
  def('i44_longstory', function () { return P('M14,30 Q60,10 80,40 Q100,70 60,90 Q30,100 70,106', null, 3).replace(K, GREYD) + arrow(84, 74, 140, 74, CORAL); });
  def('i44_lookingback', function () { return bk(26, 26) + LN(76, { m: 'tired', sc: 0.95 }) + ob('clock', 130, 76, 0.6, 7, 0) + sun(130, 24, 6); });
  def('i44_overthemoon', function () { return xo('moon', 80, 40, 2) + LN(80, { a: 'hup', m: 'happy', sc: 0.85 }) + star(28, 36, 8) + star(132, 36, 8); });
  def('i44_mortified', function () { return LN(52, { m: 'shy', a: 'ear', sc: 0.95 }) + crowd([104, 128, 150], 106, 0.5) + ico('!', 80, 30, 1.3); });
  def('i44_mixed', function () { return LN(54, { m: 'open', sc: 0.95 }) + ico('smile', 110, 40, 1.4) + ico('dots', 120, 78, 1.2); });
  def('i44_gutted', function () { return LN(52, { m: 'sad', a: 'd', sc: 0.95 }) + xo('ball', 114, 100, 1.5) + nope(114, 46, 1.6); });
  def('i44_relieved', function () { return LN(62, { m: 'happy', a: 'hup', sc: 0.95 }) + sun(122, 30, 8) + ico('check', 36, 50, 1.4); });
  def('i44_shocked', function () { return LN(52, { m: 'wow', a: 'hup', sc: 0.95 }) + crowd([108, 132], 106, 0.5) + heart(120, 40, 1.4); });
  def('i44_comeacross', function () { return LN(40, { a: 'p', sc: 0.9 }) + xo('news', 100, 100, 0.9) + xo('shop', 140, 100, 0.55, 'cafe') + MG(100, 50, 1); });
  def('i44_turnout', function () { return ico('check', 40, 50, 2) + ST(110, 100, 1.3) + star(110, 36, 8); });
  def('i44_endedup', function () { return xo('shop', 52, 100, 1.1, 'cafe') + calx(116, 98, 0.8, 1) + xo('tally', 142, 100, 0.5, 2) + arrow(24, 30, 60, 30, CORAL); });
  def('i44_putoff', function () { return LN(52, { m: 'shy', sc: 0.95 }) + calx(116, 100, 0.8, 2) + arrow(100, 34, 134, 34, CORAL) + ico('!', 80, 30, 1.2); });
  def('i44_giveup', function () { return LN(52, { m: 'sad', a: 'd', sc: 0.95 }) + pp(110, 106, { c: 'anna', f: 1, a: 'p', sc: 0.9 }) + arrow(100, 56, 84, 56, CORAL) + ico('check', 80, 30, 1.2); });
  def('i44_getalong', function () { return LN(40, { m: 'happy', sc: 0.85 }) + crowd([76, 104, 132], 106, 0.55) + heart(90, 36, 1.4); });
  def('i44_pieceofcake', function () { return G(54, 98, 1.5, OB.cake()) + ST(116, 100, 1) + ico('check', 116, 44, 1.5); });
  def('i44_underweather', function () { return LN(52, { m: 'tired', sc: 0.95 }) + cloud(60, 28, 1.3) + xo('thermo', 116, 100, 1.3); });
  def('i44_breaktheice', function () { return R(36, 70, 38, 30, SKYL, 4, 2.4) + P('M44,70 L54,84 L48,92 L60,100', null, 2.2) + LN(120, { f: 1, a: 'hup', m: 'happy', sc: 0.85 }) + bub(120, 24, 20, 18, 'smile', 'd'); });
  def('i44_onceinabluemoon', function () { return '<circle cx="60" cy="50" r="24" fill="' + SKYL + '" stroke="' + K + '" stroke-width="2.4"/>' + calx(124, 98, 0.8, 5) + ico('?', 124, 30, 1.1); });
  def('i44_hitthenail', function () { return xo('hammer', 56, 100, 1.5) + ico('check', 124, 50, 1.6); });
  def('i44_cutcorners', function () { return P('M30,40 L100,40 L100,100 L30,100Z', 'none', 2.6) + L(20, 90, 50, 110, 2.6, CORAL) + nope(120, 50, 1.6) + xo('shield', 126, 100, 0.6); });
  def('i44_formal', function () { return env(52, 60, 1.6) + star(52, 94, 6) + LN(122, { f: 1, a: 'p', sc: 0.85 }); });
  def('i44_casual', function () { return G(54, 98, 1.5, OB.phone()) + ico('smile', 108, 50, 1.8) + ico('check', 130, 80, 1.2); });
  def('i44_understatement', function () { return LN(44, { a: 'd', m: 'flat' }) + bub(112, 44, 30, 24, 'dots', 'l') + xo('mount', 128, 100, 0.8); });
  def('i44_sarcasm', function () { return LN(50, { m: 'flat', a: 'p' }) + bub(112, 44, 34, 28, 'smile', 'l') + nope(112, 44, 0.9); });
  def('i44_politely', function () { return LN(50, { a: 'p', m: 'smile' }) + heart(112, 44, 1.6) + ico('check', 112, 84, 1.2); });
  def('i44_tone', function () { return bub(46, 44, 40, 32, 'wave', 'd') + P('M96,44 l6,-8 l6,8 l6,-8 l6,8 l6,-8 l6,8', null, 2.8) + L(100, 62, 140, 62, 1.6, GREYD); });
  // 4.5
  def('i45_ifIwereyou', function () { return LN(40, { sc: 0.8 }) + arrow(62, 60, 92, 60, CORAL) + pp(120, 106, { c: 'tom', f: 1, a: 'p', sc: 0.9 }) + G(120, 40, 0.4, OB.bag()); });
  def('i45_ifhadmore', function () { return ob('clock', 50, 78, 0.9, 12, 0) + xo('plus', 82, 36, 1) + GL(124, 90, 0.8); });
  def('i45_whatwouldyou', function () { return LN(40, { a: 'p', sc: 0.9 }) + ST(110, 100, 1.1) + nope(110, 40, 1.8) + bub(80, 22, 18, 16, '?', 'd'); });
  def('i45_supposing', function () { return ST(40, 100, 1) + ST(80, 100, 1) + star(40, 40, 7) + star(80, 40, 7) + ico('?', 128, 50, 2); });
  def('i45_iwouldntwork', function () { return ST(40, 100, 1.1) + xo('coins', 104, 100, 0.6) + nope(104, 56, 1.2) + xo('coins', 130, 100, 1.0) + ico('check', 130, 50, 1.2); });
  def('i45_wouldbeeasier', function () { return ob('building', 112, 102, 0.8, 'office') + xo('shoe', 44, 100, 0.9) + arrow(66, 80, 90, 80, CORAL) + ico('check', 112, 20, 1.3); });
  def('i45_ifIhadknown', function () { return bk(26, 26) + ico('!', 70, 50, 1.6) + G(114, 90, 1.3, OB.phone()) + arrow(88, 70, 100, 70, CORAL); });
  def('i45_wouldnthave', function () { return pp(44, 106, { c: 'tom', sc: 0.9 }) + arrow(66, 70, 96, 70, CORAL) + ob('door', 124, 106, 0.8) + G(100, 40, 0.5, OB.snail()); });
  def('i45_whatwould', function () { return bk(26, 26) + xo('fork', 80, 100, 1.4) + ico('?', 126, 50, 2); });
  def('i45_hadwe', function () { return LN(52, { m: 'sad', a: 'ear', sc: 0.95 }) + bub(112, 44, 34, 28, '!', 'l') + bk(26, 26); });
  def('i45_wouldhave', function () { return ob('clock', 50, 78, 0.8, 12, 0) + xo('plus', 84, 38, 1) + ST(120, 100, 1) + ico('?', 120, 40, 1.3); });
  def('i45_asitwas', function () { return ob('clock', 60, 78, 0.9, 11, 55) + arrow(100, 70, 140, 70, CORAL) + ico('!', 100, 28, 1.5); });
  def('i45_shouldhave', function () { return G(56, 98, 1.3, OB.laptop()) + ico('check', 56, 40, 1.4) + bk(120, 40); });
  def('i45_shouldnthave', function () { return arrow(30, 80, 80, 40, CORAL) + nope(100, 50, 2) + LN(130, { f: 1, m: 'flat', sc: 0.7 }); });
  def('i45_couldhave', function () { return ob('clock', 50, 78, 0.8, 12, 0) + xo('plus', 84, 38, 1) + bk(130, 30); });
  def('i45_mighthave', function () { return G(56, 100, 1.4, OB.paper()) + L(40, 82, 76, 82, 4, '#ece6d8') + ico('?', 110, 50, 1.8) + ico('!', 130, 80, 1.2); });
  def('i45_musthave', function () { return gear(54, 66, 16) + MG(116, 66, 1.6) + ico('!', 130, 30, 1.3); });
  def('i45_cant', function () { return xo('car', 56, 100, 1.2) + nope(56, 50, 1.8) + ico('?', 124, 56, 1.8); });
  def('i45_iwish', function () { return star(50, 40, 14) + ob('clock', 116, 78, 0.8, 12, 0) + xo('plus', 116, 30, 1); });
  def('i45_iwishhad', function () { return bk(26, 26) + LN(60, { m: 'sad', sc: 0.9 }) + G(116, 100, 1.2, OB.book()) + xo('plus', 116, 54, 1); });
  def('i45_idrather', function () { return ob('house', 46, 102, 0.9) + G(46, 82, 0.5, OB.laptop()) + ico('heart', 46, 24, 1.3) + xo('bus', 116, 100, 0.8) + nope(116, 44, 1.4); });
  def('i45_itstime', function () { return ob('clock', 60, 76, 1.1, 5, 0) + ico('!', 124, 46, 2) + arrow(100, 80, 140, 80, CORAL); });
  def('i45_imaginethat', function () { return ico('loop', 52, 56, 2.4) + ico('bulb', 118, 48, 2); });
  def('i45_asthough', function () { return MN(80, { sc: 1 }) + xo('crown', 80, 36, 1.6); });
  def('i45_optionsare', function () { return xo('fork', 80, 100, 1.4) + ico('house', 30, 60, 1.2) + ico('pin', 130, 60, 1.2); });
  def('i45_ifwemoved', function () { return ob('building', 40, 100, 0.55, 'office') + arrow(62, 60, 88, 60, CORAL) + ob('building', 116, 100, 0.55, 'office') + xo('coins', 140, 30, 0.5); });
  def('i45_consequence', function () { return ob('door', 118, 106, 0.9) + crowd([40, 66], 106, 0.55) + arrow(78, 60, 100, 60, CORAL); });
  def('i45_riskoffailure', function () { return xo('chart', 70, 100, 1.5, [26, 14, 6]) + ico('!', 124, 40, 1.5); });
  def('i45_weighup', function () { return BAL(80, 100, 1.2) + xo('coins', 30, 36, 0.5) + heart(130, 36, 1.2); });
  def('i45_mybestoption', function () { return ob('house', 40, 102, 0.8) + ob('building', 112, 102, 0.6, 'office') + L(66, 70, 86, 70, 3, CORAL) + star(76, 30, 10); });
  // 4.6
  def('i46_hiteam', function () { return LN(40, { a: 'w', m: 'happy', sc: 0.9 }) + crowd([96, 120, 144], 106, 0.5) + env(100, 40, 0.9); });
  def('i46_dearmr', function () { return env(56, 60, 1.7) + pp(122, 106, { c: 'sara', f: 1, sc: 0.9, a: 'p' }) + star(56, 96, 5); });
  def('i46_weregret', function () { return env(50, 54, 1.5) + xo('box', 118, 100, 1) + G(118, 54, 0.4, OB.snail()) + ico('dots', 50, 90, 1.2); });
  def('i46_gladtoseee', function () { return calx(50, 98, 1, 4) + arrow(80, 30, 104, 30, CORAL) + ico('!', 120, 50, 1.8); });
  def('i46_lookingforward', function () { return env(52, 60, 1.5) + LN(120, { f: 1, a: 'hold', m: 'happy', sc: 0.85 }) + arrow(84, 60, 100, 60, CORAL); });
  def('i46_cheers', function () { return env(52, 56, 1.5) + heart(52, 86, 1.4) + LN(120, { f: 1, a: 'w', m: 'happy', sc: 0.85 }); });
  def('i46_subject', function () { return env(56, 50, 1.6) + L(34, 70, 78, 70, 4, GREYD) + xo('coins', 120, 100, 1.2) + ico('check', 120, 52, 1.2); });
  def('i46_purpose', function () { return LN(44, { a: 'hold', sc: 0.9 }) + env(100, 56, 1.3) + xo('coins', 130, 100, 0.8) + ico('check', 112, 90, 1.1); });
  def('i46_bullet', function () { return xo('clipb', 80, 100, 1.9); });
  def('i46_attached', function () { return ST(56, 100, 1.4) + xo('clip', 76, 70, 2) + env(124, 70, 1.4); });
  def('i46_couldyoureply', function () { return env(46, 60, 1.3) + arrow(70, 60, 88, 60, CORAL) + calx(122, 98, 0.8, 4) + ico('?', 122, 30, 1.2); });
  def('i46_bestregards', function () { return ST(56, 100, 1.4) + xo('sign', 56, 82, 1.2) + heart(116, 56, 1.4); });
  def('i46_background', function () { return ST(46, 100, 1.1) + LN(104, { f: 1, sc: 0.6, m: 'sad' }) + bub(120, 32, 22, 18, '?', 'd'); });
  def('i46_proposalsec', function () { return crowd([36, 60, 84], 106, 0.55) + bub(100, 40, 34, 28, 'wave', 'l') + calx(134, 100, 0.55, 0); });
  def('i46_benefits', function () { return LN(60, { m: 'happy', a: 'hup', sc: 0.95 }) + arrow(120, 90, 120, 40, CORAL) + heart(138, 36, 1.2); });
  def('i46_cost', function () { return xo('coins', 52, 100, 1.4) + xo('coins', 82, 100, 1.4) + calx(126, 98, 0.8, 11); });
  def('i46_nextsteps', function () { return calx(44, 98, 0.9, 0) + arrow(72, 70, 100, 70, CORAL) + ico('check', 124, 66, 1.8); });
  def('i46_evidence', function () { return xo('pie', 52, 100, 1.6, 0.3) + xo('chart', 122, 100, 0.9) + MG(138, 44, 0.9); });
  def('i46_topicsentence', function () { return ST(60, 100, 1.5) + L(44, 60, 78, 60, 4, CORAL) + star(60, 24, 7); });
  def('i46_cleft', function () { return ico('check', 40, 50, 1.6) + calx(110, 98, 0.8, 0) + L(90, 40, 110, 40, 3, GREYD); });
  def('i46_itis', function () { return xo('spot', 80, 100, 1) + xo('coins', 80, 100, 0.9); });
  def('i46_forinstance', function () { return LN(40, { a: 'p', sc: 0.9 }) + xo('chart', 118, 100, 1, [10, 18, 32]); });
  def('i46_inaddition', function () { return xo('plus', 56, 70, 1.6) + heart(110, 60, 2); });
  def('i46_thusit', function () { return xo('coins', 52, 100, 1.2) + arrow(80, 60, 52, 40, CORAL) + calx(122, 98, 0.7, 0); });
  def('i46_fairpoint', function () { return LN(50, { a: 'ear', m: 'happy' }) + ico('check', 112, 56, 2) + heart(134, 36, 1.2); });
  def('i46_toanswer', function () { return LN(40, { a: 'p', sc: 0.9 }) + xo('coins', 104, 100, 0.7) + xo('coins', 136, 100, 1.3) + arrow(120, 40, 106, 40, CORAL); });
  def('i46_letmeadd', function () { return xo('plus', 56, 60, 1.4) + ST(116, 100, 1.1) + ico('check', 116, 44, 1.4); });
  def('i46_byname', function () { return LN(46, { m: 'sad', a: 'd' }) + ST(100, 100, 1) + ico('?', 100, 44, 1.5) + ob('clock', 138, 40, 0.3, 9, 0); });
  def('i46_concerned', function () { return LN(40, { a: 'p', sc: 0.9 }) + xo('shield', 104, 100, 1.2) + xo('chart', 140, 100, 0.5, [10, 18, 6]); });
  def('i46_summarise', function () { return BAL(80, 100, 1.2) + star(34, 38, 8) + xo('coins', 126, 40, 0.4); });

  /* ---------- hình gợi nhớ cho từng cụm từ ở C1 (chương 5.1 → 5.3) ---------- */
  var T3 = function (x, y, s) { return xo('tally', x, y, s || 1, 3); };
  var NUM = function (xs, y, s) { return xs.map(function (x) { return C(x, y, 5 * (s || 1), GOLDL, 2) ; }).join(''); };
  // 5.1
  def('i51_threeparts', function () { return LN(34, { a: 'p', sc: 0.85 }) + BX(80, 100, 0.7) + BX(110, 100, 0.7) + BX(140, 100, 0.7) + ico('?', 80, 56, 1.2) + ico('?', 110, 56, 1.2) + ico('?', 140, 56, 1.2); });
  def('i51_turnnow', function () { return LN(44, { a: 'p' }) + arrow(70, 60, 100, 60, CORAL) + xo('chart', 130, 100, 0.8, [10, 18, 30]); });
  def('i51_whichbrings', function () { return xo('tally', 36, 100, 0.9, 1) + arrow(56, 70, 92, 70, CORAL) + xo('tally', 126, 100, 0.9, 2); });
  def('i51_asidehere', function () { return L(20, 90, 140, 90, 3, GREYD) + P('M60,90 Q80,30 100,90', null, 2.6) + arrow(104, 76, 130, 76, CORAL) + ico('check', 134, 50, 1.2); });
  def('i51_crucially', function () { return star(80, 30, 14) + xo('lock', 40, 100, 1.2) + heart(120, 80, 1.8); });
  def('i51_torecap', function () { return T3(40, 100, 1) + arrow(70, 70, 96, 70, CORAL) + ico('check', 112, 60, 1.2) + ico('check', 136, 60, 1.2); });
  def('i51_hardlyideal', function () { return xo('box', 60, 100, 1.2) + P('M42,50 L78,50', null, 2) + ico('dots', 124, 56, 1.4) + ico('?', 124, 86, 1); });
  def('i51_somewould', function () { return crowd([30, 54, 78], 106, 0.55) + bub(104, 40, 34, 28, 'check', 'l') + MG(138, 96, 0.8); });
  def('i51_tosaytheleast', function () { return xo('chart', 54, 100, 1.2, [24, 14, 5]) + ico('dots', 124, 52, 1.4) + L(104, 76, 144, 76, 2, GREYD); });
  def('i51_notwithout', function () { return xo('box', 52, 100, 1.2) + ico('check', 52, 40, 1.2) + ico('!', 112, 56, 1.8) + ico('!', 134, 76, 1.2); });
  def('i51_fairlytosay', function () { return LN(44, { m: 'sad', a: 'ear' }) + xo('car', 114, 100, 1) + ico('?', 114, 48, 1.6); });
  def('i51_readbetween', function () { return ST(56, 100, 1.4) + MG(106, 66, 1.6) + L(40, 70, 72, 70, 2, GREYD) + L(40, 82, 72, 82, 2, GREYD); });
  def('i51_accordingto', function () { return xo('pie', 54, 100, 1.5, 0.4) + G(122, 98, 1.0, OB.laptop()) + ico('house', 122, 40, 1.2); });
  def('i51_arguably2', function () { return xo('mount', 80, 100, 1.5) + star(80, 26, 8) + ico('?', 132, 46, 1.2); });
  def('i51_itisclaimed', function () { return G(46, 98, 1.0, OB.laptop()) + ico('house', 46, 36, 1.2) + xo('chart', 118, 100, 1.0, [12, 20, 30]) + ico('?', 140, 40, 1.2); });
  def('i51_provedthat', function () { return xo('chart', 50, 100, 1.2) + arrow(80, 60, 100, 60, CORAL) + xo('lock', 126, 100, 1.2) + ico('check', 126, 48, 1.4); });
  def('i51_inmyview', function () { return LN(46, { a: 'p' }) + ob('building', 116, 102, 0.8, 'office') + ico('check', 116, 28, 1.3); });
  def('i51_speculation', function () { return G(54, 98, 1.0, OB.laptop()) + arrow(80, 60, 110, 60, CORAL) + ob('house', 128, 102, 0.6) + ico('?', 100, 30, 1.6); });
  def('i51_theauthor', function () { return pp(46, 106, { c: 'sara', a: 'p', sc: 0.9 }) + ob('book', 112, 100, 1.3) + xo('lock', 136, 100, 0.7); });
  def('i51_keyfindings', function () { return xo('chart', 60, 100, 1.4, [18, 18, 18]) + star(100, 30, 9) + MG(124, 70, 1.2); });
  def('i51_suggests', function () { return xo('chart', 56, 100, 1.4) + arrow(100, 40, 130, 40, CORAL) + pp(138, 106, { c: 'ben', f: 1, sc: 0.55 }); });
  def('i51_whereas', function () { return pp(40, 106, { c: 'tom', m: 'happy', sc: 0.85 }) + pp(120, 106, { c: 'mai', f: 1, m: 'shy', sc: 0.85 }) + L(80, 40, 80, 100, 2.4, GREYD); });
  def('i51_briefly', function () { return xo('box', 36, 100, 1.2) + arrow(60, 70, 92, 70, CORAL) + xo('box', 120, 100, 0.6) + ico('check', 120, 56, 1.2); });
  def('i51_paraphrase', function () { return ST(40, 100, 1) + arrow(64, 68, 96, 68, CORAL) + ST(120, 100, 1) + P('M104,40 Q120,26 136,40', null, 2.2); });
  def('i51_compelling', function () { return xo('shield', 56, 100, 1.4) + heart(116, 56, 2) + ico('check', 130, 90, 1.2); });
  def('i51_weakness', function () { return xo('box', 70, 100, 1.4) + P('M60,60 L74,78 L66,88 L80,100', null, 2.4) + ico('!', 124, 50, 1.6); });
  def('i51_overlooks', function () { return ob('house', 52, 102, 0.9) + nope(52, 46, 1.4) + MG(116, 72, 1.6) + xo('tally', 130, 100, 0.6, 1); });
  def('i51_generalises', function () { return crowd([36, 54], 106, 0.5) + arrow(72, 66, 96, 66, CORAL) + crowd([108, 124, 140, 116, 132], 106, 0.4) + ico('?', 100, 30, 1.2); });
  def('i51_bias', function () { return BAL(80, 100, 1.2) + L(34, 38, 54, 38, 3, CORAL) + ico('!', 126, 40, 1.3); });
  def('i51_overall', function () { return xo('pie', 54, 100, 1.4, 0.7) + ico('!', 116, 50, 1.4) + ico('?', 136, 76, 1.2); });
  // 5.2
  def('i52_privacy', function () { return xo('lock', 54, 100, 1.8) + xo('shield', 120, 100, 1.2); });
  def('i52_tradeoff', function () { return BAL(80, 100, 1.2) + G(36, 40, 0.5, OB.phone()) + xo('lock', 126, 40, 0.8); });
  def('i52_whatdoweMean', function () { return ico('wave', 44, 50, 1.6) + ico('?', 100, 50, 2.4) + plane(130, 90, 0.8); });
  def('i52_atstake', function () { return xo('fork', 80, 100, 1.4) + xo('lock', 30, 40, 0.8) + ico('!', 130, 44, 1.6); });
  def('i52_fairness', function () { return pp(40, 106, { c: 'kid', sc: 0.8 }) + pp(80, 106, { c: 'mai', sc: 0.9 }) + pp(122, 106, { c: 'tom', sc: 1 }) + xo('box', 40, 38, 0.5) + xo('box', 80, 38, 0.6) + xo('box', 122, 38, 0.8); });
  def('i52_deeper', function () { return L(20, 56, 140, 56, 2.4, GREYD) + arrow(80, 50, 80, 94, CORAL) + heart(80, 104, 1.3) + ico('?', 120, 30, 1.2); });
  def('i52_tothink', function () { return xo('bottle', 50, 100, 1.4) + ico('?', 110, 48, 2); });
  def('i52_couldyouelaborate', function () { return LN(44, { a: 'p' }) + bub(112, 42, 36, 30, 'dots', 'l') + xo('plus', 134, 88, 0.8); });
  def('i52_whatwouldchange', function () { return LN(44, { m: 'sad' }) + arrow(66, 60, 90, 60, CORAL) + LN(120, { m: 'happy', sc: 0.9 }); });
  def('i52_whereyouseeit', function () { return pp(40, 106, { c: 'lan', sc: 0.85, a: 'p' }) + arrow(66, 60, 100, 60, CORAL) + ob('clock', 126, 76, 0.7, 12, 0) + calx(126, 30, 0.35, 0); });
  def('i52_anyonedisagree', function () { return crowd([36, 60, 84, 108], 106, 0.6) + ico('?', 60, 34, 1.4) + nope(130, 80, 1.2); });
  def('i52_whatisimplication', function () { return ob('building', 40, 102, 0.6, 'office') + arrow(62, 70, 90, 70, CORAL) + crowd([112, 134], 106, 0.5) + ico('?', 120, 40, 1.2); });
  def('i52_onthe', function () { return xo('phone2', 32, 100, 0.9) + pp(56, 106, { c: 'mai', sc: 0.6 }) + L(80, 40, 80, 100, 2.4, GREYD) + xo('phone2', 112, 100, 0.9) + nope(112, 40, 1.1) + pp(136, 106, { c: 'ben', sc: 0.5, m: 'sad' }); });
  def('i52_toalarge', function () { return xo('pie', 54, 100, 1.6, 0.85) + xo('phone2', 122, 100, 1.0); });
  def('i52_itwouldbeoversimplistic', function () { return xo('phone2', 52, 100, 1.0) + nope(52, 36, 1.2) + xo('box', 120, 100, 0.5) + xo('box', 120, 60, 0.5) + ico('?', 144, 60, 1); });
  def('i52_muchdepends', function () { return xo('fork', 80, 100, 1.2) + crowd([30, 130], 106, 0.5) + ico('?', 80, 32, 1.4); });
  def('i52_tosomedegree', function () { return pp(40, 106, { c: 'tom', sc: 1 }) + pp(100, 106, { c: 'kid', sc: 0.8 }) + xo('pie', 134, 60, 0.7, 0.4); });
  def('i52_itwouldbefair', function () { return BAL(80, 100, 1.2) + ico('?', 128, 40, 1.3); });
  def('i52_assumption', function () { return R(40, 60, 80, 8, WOODD, 2.2, 2) + crowd([54, 80, 106], 56, 0.4) + ico('?', 80, 80, 1.8) + ico('check', 134, 30, 1); });
  def('i52_begsthe', function () { return ico('?', 54, 56, 3) + xo('shield', 120, 100, 1.2) + ico('?', 120, 42, 1); });
  def('i52_reframe', function () { return R(30, 40, 40, 50, SKYL, 3, 2) + arrow(76, 64, 98, 64, CORAL) + R(104, 40, 40, 50, GOLDL, 3, 2) + ico('loop', 124, 64, 1.2); });
  def('i52_falsedichotomy', function () { return xo('fork', 80, 100, 1.4) + xo('plus', 130, 40, 0.9) + nope(36, 56, 1.4); });
  def('i52_thatholdsonly', function () { return xo('coins', 40, 100, 1.1) + ico('check', 40, 44, 1.2) + ob('hourglass', 114, 100, 1.1) + nope(114, 44, 1.2); });
  def('i52_iwouldpushback', function () { return LN(42, { a: 'p' }) + arrow(74, 70, 110, 70, CORAL) + pp(134, 106, { c: 'tom', f: 1, sc: 0.8 }) + ico('!', 94, 36, 1.2); });
  def('i52_tosumup2', function () { return L(30, 30, 90, 50, 2.4, CORAL) + L(30, 60, 90, 54, 2.4, GOLD) + L(30, 90, 90, 58, 2.4, MINT) + xo('box', 116, 100, 1.1); });
  def('i52_common', function () { return crowd([30, 54, 78, 102, 126], 106, 0.55) + ico('check', 80, 40, 1.6); });
  def('i52_whereweDiffer', function () { return pp(34, 106, { c: 'lan', sc: 0.8 }) + pp(126, 106, { c: 'tom', f: 1, sc: 0.8 }) + L(80, 30, 80, 100, 2.4, GREYD) + ico('?', 80, 18, 1); });
  def('i52_severalpeople', function () { return crowd([30, 54, 78], 106, 0.55) + ico('!', 30, 54, 1) + ico('!', 54, 54, 1) + ico('!', 78, 54, 1) + xo('shield', 126, 100, 1.1); });
  def('i52_leaveopen', function () { return ob('door', 56, 106, 1.1) + ico('?', 112, 54, 2); });
  def('i52_thanks', function () { return crowd([36, 60, 84, 108, 132], 106, 0.55) + heart(80, 40, 2); });
  // 5.3
  def('i53_makeadecision', function () { return calx(50, 98, 1, 6) + xo('fork', 120, 100, 1.1) + ico('check', 80, 24, 1.3); });
  def('i53_raiseconcern', function () { return crowd([36, 60, 84], 106, 0.55) + ico('!', 36, 40, 1) + ico('!', 60, 40, 1) + calx(130, 98, 0.8, 4); });
  def('i53_heavyrain', function () { return LN(44, { m: 'tired', a: 'hup' }) + R(30, 22, 36, 14, GREYD, 2.4, 2) + calx(120, 98, 0.8, 5) + xo('box', 142, 100, 0.4); });
  def('i53_meetdeadline', function () { return LN(44, { m: 'happy', a: 'c' }) + calx(112, 98, 0.8, 5) + ico('check', 130, 40, 1.4); });
  def('i53_takeintoaccount', function () { return ST(50, 100, 1.1) + arrow(74, 66, 96, 66, CORAL) + LN(124, { f: 1, a: 'ear', sc: 0.85 }) + ico('heart', 50, 40, 1); });
  def('i53_drawconclusion', function () { return ob('hourglass', 50, 100, 1.2) + xo('lock', 118, 100, 1.2) + nope(118, 46, 1.4); });
  def('i53_friend', function () { return G(54, 98, 1.2, OB.phone()) + ico('smile', 54, 34, 1.2) + calx(120, 98, 0.8, 2) + arrow(100, 36, 130, 36, CORAL); });
  def('i53_colleague', function () { return pp(44, 106, { c: 'tom', sc: 0.9, a: 'p' }) + calx(114, 98, 0.8, 2) + arrow(100, 36, 130, 36, CORAL); });
  def('i53_formal2', function () { return env(52, 60, 1.6) + star(52, 94, 6) + calx(120, 98, 0.8, 2) + arrow(104, 36, 134, 36, CORAL); });
  def('i53_whyfriend', function () { return G(54, 98, 1.2, OB.phone()) + zig(80, 50, 1) + ico('smile', 54, 34, 1.2) + ico('?', 124, 56, 1.6); });
  def('i53_whycolleague', function () { return pp(44, 106, { c: 'tom', sc: 0.9 }) + xo('box', 116, 100, 1.0) + gear(116, 44, 10) + ico('?', 100, 60, 1.2); });
  def('i53_whyformal', function () { return xo('box', 50, 100, 1.1) + ob('hourglass', 120, 100, 1.1) + arrow(70, 60, 100, 60, CORAL); });
  def('i53_determined', function () { return LN(52, { a: 'hup', m: 'happy', sc: 0.95 }) + xo('mount', 122, 100, 1.2) + star(122, 30, 8); });
  def('i53_stubborn', function () { return LN(46, { m: 'flat', a: 'c', sc: 0.95 }) + R(104, 60, 14, 40, GREYD, 2.4, 2) + crowd([140], 106, 0.5) + ico('!', 124, 30, 1); });
  def('i53_frugal', function () { return xo('coins', 52, 100, 1.2) + pp(116, 106, { c: 'mai', sc: 0.85 }) + ico('check', 116, 38, 1.2); });
  def('i53_mean', function () { return LN(46, { m: 'flat', a: 'c', sc: 0.95 }) + xo('coins', 120, 100, 1) + nope(120, 56, 1.3); });
  def('i53_assertive', function () { return LN(50, { a: 'p', m: 'smile', sc: 0.95 }) + bub(116, 44, 36, 30, '!', 'l') + ico('check', 134, 88, 1.1); });
  def('i53_inexpensive', function () { return xo('tag', 50, 80, 1.6) + ob('bed', 120, 100, 0.7) + ico('check', 120, 40, 1.3); });
  def('i53_absolutely', function () { return star(52, 56, 20) + ico('!', 120, 56, 2.4); });
  def('i53_byfar', function () { return xo('tally', 40, 100, 0.8, 1) + xo('tally', 80, 100, 0.8, 2) + xo('tally', 126, 100, 1.2, 3) + star(126, 30, 9); });
  def('i53_atthe', function () { return LN(46, { a: 'c', m: 'flat' }) + bub(112, 42, 34, 28, '?', 'l') + nope(134, 88, 1.1); });
  def('i53_abitofa', function () { return xo('box', 50, 100, 1) + xo('plus', 100, 50, 0.7) + P('M88,76 l14,0', null, 2.4) + zig(122, 60, 1); });
  def('i53_whatmakes', function () { return LN(46, { m: 'sad', a: 'ear' }) + calx(112, 98, 0.8, 0) + nope(112, 40, 1.2) + ico('!', 138, 60, 1.2); });
  def('i53_couldbebetter', function () { return ST(60, 100, 1.4) + L(46, 62, 76, 62, 3, CORAL) + ico('?', 120, 50, 1.4); });
  def('i53_jargon', function () { return LN(44, { a: 'p' }) + bub(112, 42, 36, 30, 'wave', 'l') + nope(112, 42, 1); });
  def('i53_audience', function () { return LN(40, { a: 'p', sc: 0.85 }) + crowd([84, 108, 132], 106, 0.55) + ico('heart', 108, 50, 1.2); });
  def('i53_rephrase', function () { return bub(40, 50, 30, 24, 'wave', 'd') + arrow(66, 56, 92, 56, CORAL) + bub(124, 50, 30, 24, 'check', 'd'); });
  def('i53_technical', function () { return gear(46, 64, 14) + arrow(68, 64, 90, 64, CORAL) + ob('hourglass', 124, 100, 1.1); });
  def('i53_tone', function () { return env(50, 56, 1.4) + star(50, 90, 6) + LN(122, { f: 1, a: 'p', sc: 0.85 }) + bub(122, 22, 20, 16, 'check', 'd'); });
  def('i53_register', function () { return G(52, 98, 1.2, OB.phone()) + bub(116, 44, 36, 30, 'smile', 'l') + ico('wave', 118, 44, 0.8); });

  /* ---------- hình gợi nhớ cho từng cụm từ ở C1 (chương 5.4 → 5.5) ---------- */
  var TB = function (x, y, s) { return xo('podium', x, y, s || 1); };
  var CR = function (xs, y, sc) { return crowd(xs, y, sc || 0.5); };
  // 5.4
  def('i54_purposeofmeeting', function () { return R(30, 76, 100, 8, WOODD, 2.4, 2) + CR([44, 70, 96, 122], 74, 0.45) + calx(80, 34, 0.45, 4) + ico('check', 136, 30, 1.2); });
  def('i54_timeframe', function () { return ob('clock', 52, 76, 1.0, 12, 0) + ob('hourglass', 122, 100, 1.1) + ico('check', 122, 34, 1.2); });
  def('i54_groundrules', function () { return xo('clipb', 54, 100, 1.5) + ico('!', 108, 44, 1.5) + nope(134, 80, 1.2); });
  def('i54_decide', function () { return CR([30, 54, 78], 106, 0.55) + arrow(98, 66, 120, 66, CORAL) + ico('check', 138, 66, 1.4); });
  def('i54_anyobjection', function () { return LN(40, { a: 'p', sc: 0.9 }) + CR([90, 112, 134], 106, 0.55) + thumb(112, 52); });
  def('i54_firstitem', function () { return xo('clipb', 54, 100, 1.5) + L(44, 52, 66, 52, 3, CORAL) + arrow(84, 52, 110, 52, CORAL) + xo('tally', 130, 100, 0.8, 1); });
  def('i54_invite', function () { return LN(44, { a: 'p', sc: 0.9 }) + pp(112, 106, { c: 'ben', f: 1, m: 'shy', sc: 0.9 }) + bub(112, 30, 22, 18, '?', 'd'); });
  def('i54_whatsmost', function () { return LN(44, { a: 'ear' }) + star(112, 50, 16) + ico('?', 134, 90, 1.2); });
  def('i54_reallyneed', function () { return xo('box', 56, 100, 1.1) + arrow(84, 64, 104, 64, CORAL) + ico('heart', 126, 60, 1.8) + ico('?', 126, 90, 1); });
  def('i54_checkunderstanding', function () { return LN(44, { a: 'p', sc: 0.9 }) + bub(110, 40, 34, 28, 'loop', 'l') + xo('coins', 134, 100, 0.9) + ico('check', 134, 60, 1); });
  def('i54_give', function () { return pp(34, 106, { c: 'lan', sc: 0.85, a: 'p' }) + pp(80, 106, { c: 'tom', sc: 0.85, a: 'u' }) + pp(126, 106, { c: 'ben', f: 1, sc: 0.85 }) + ob('hourglass', 126, 40, 0.5); });
  def('i54_thankyou', function () { return LN(44, { a: 'ear', m: 'happy' }) + heart(112, 50, 2) + ST(130, 100, 0.8); });
  def('i54_letmesummarise', function () { return L(30, 36, 80, 56, 2.4, CORAL) + L(30, 62, 80, 58, 2.4, GOLD) + L(30, 88, 80, 60, 2.4, MINT) + xo('clipb', 118, 100, 1.2); });
  def('i54_onesidesays', function () { return pp(40, 106, { c: 'tom', a: 'p', m: 'open' }) + bub(100, 36, 30, 24, '!', 'l') + xo('car', 126, 100, 0.7); });
  def('i54_othersides', function () { return pp(40, 106, { c: 'sara', a: 'p', m: 'sad' }) + xo('shield', 110, 100, 1.1) + P('M96,60 L108,74 L102,84', null, 2.2); });
  def('i54_bothvalid', function () { return pp(34, 106, { c: 'tom', sc: 0.85 }) + pp(126, 106, { c: 'sara', f: 1, sc: 0.85 }) + ico('check', 34, 44, 1.2) + ico('check', 126, 44, 1.2) + ico('plus', 80, 66, 1); });
  def('i54_commongoal', function () { return CR([30, 54, 78, 102, 126], 106, 0.55) + star(80, 36, 12); });
  def('i54_wayforward', function () { return xo('car', 40, 100, 1) + arrow(66, 62, 108, 62, CORAL) + xo('shield', 134, 100, 0.9); });
  def('i54_options', function () { return xo('fork', 80, 100, 1.3) + ico('bulb', 40, 50, 1.2) + ico('bulb', 124, 50, 1.2) + CR([40, 66, 94, 120], 106, 0.4); });
  def('i54_phased', function () { return R(26, 74, 28, 26, SKYL, 3, 2) + R(60, 54, 28, 46, GOLDL, 3, 2) + R(94, 34, 28, 66, MINTL, 3, 2) + arrow(30, 28, 130, 28, CORAL); });
  def('i54_tradeoff2', function () { return pp(34, 106, { c: 'tom', sc: 0.85 }) + xo('car', 34, 44, 0.5) + pp(126, 106, { c: 'sara', f: 1, sc: 0.85 }) + xo('shield', 126, 44, 0.5) + BAL(80, 100, 0.8); });
  def('i54_whatwouldyou', function () { return LN(40, { a: 'p', sc: 0.9 }) + MG(104, 64, 1.5) + ico('check', 130, 90, 1.2) + ico('?', 130, 36, 1.2); });
  def('i54_iwouldbeable', function () { return LN(46, { a: 'c', m: 'smile' }) + calx(114, 98, 0.8, 4) + arrow(98, 34, 130, 34, CORAL) + ico('check', 140, 60, 1); });
  def('i54_anyobjections', function () { return CR([40, 64, 88, 112], 106, 0.55) + xo('fork', 138, 100, 0.5) + ico('?', 76, 40, 1.3) + ico('check', 138, 50, 1); });
  def('i54_decisionmade', function () { return R(26, 74, 28, 26, SKYL, 3, 2) + R(60, 54, 28, 46, GOLDL, 3, 2) + R(94, 34, 28, 66, MINTL, 3, 2) + ico('check', 136, 40, 1.4) + calx(138, 90, 0.35, 2); });
  def('i54_ownership', function () { return pp(40, 106, { c: 'lan', a: 'p', sc: 0.9 }) + pp(112, 106, { c: 'tom', f: 1, sc: 0.9 }) + ST(112, 40, 0.6) + calx(80, 30, 0.35, 4); });
  def('i54_dependson', function () { return pp(34, 106, { c: 'sara', sc: 0.75 }) + ST(34, 46, 0.5) + pp(126, 106, { c: 'ben', f: 1, sc: 0.75 }) + xo('coins', 126, 46, 0.55); });
  def('i54_followup', function () { return calx(50, 98, 0.9, 0) + arrow(84, 62, 110, 62, CORAL) + calx(124, 98, 0.9, 4); });
  def('i54_minutes2', function () { return ST(50, 100, 1.2) + arrow(74, 66, 98, 66, CORAL) + env(124, 66, 1.3) + ob('clock', 124, 30, 0.35, 5, 0); });
  def('i54_closing', function () { return CR([30, 54, 78, 102, 126], 106, 0.55) + ico('check', 54, 44, 1.2) + heart(110, 40, 1.4); });
  // 5.5
  def('i55_threesources', function () { return ST(30, 100, 0.9) + xo('pie', 80, 100, 0.8, 0.5) + ob('book', 130, 100, 1.2); });
  def('i55_allagree', function () { return ST(30, 100, 0.8) + xo('pie', 80, 100, 0.7, 0.5) + ob('book', 130, 100, 1.0) + ico('check', 30, 40, 1) + ico('check', 80, 40, 1) + ico('check', 130, 40, 1); });
  def('i55_whereasarticle', function () { return xo('pie', 40, 100, 1, 0.8) + ico('smile', 40, 36, 1.2) + L(80, 30, 80, 100, 2.4, GREYD) + xo('news', 122, 100, 0.9) + ico('!', 122, 36, 1.2); });
  def('i55_reportdiffers', function () { return ST(40, 100, 1) + ico('heart', 40, 40, 1.1) + L(80, 30, 80, 100, 2.4, GREYD) + ST(122, 100, 1) + xo('coins', 122, 40, 0.6); });
  def('i55_takentogether', function () { return ST(24, 100, 0.7) + xo('pie', 60, 100, 0.7, 0.5) + ob('book', 96, 100, 0.9) + arrow(106, 60, 124, 60, CORAL) + xo('plus', 140, 70, 0.8); });
  def('i55_limitation', function () { return ob('building', 50, 102, 0.8, 'office') + ob('building', 80, 102, 0.8, 'office') + nope(124, 66, 1.3) + ob('house', 124, 102, 0.5); });
  def('i55_accordingreport', function () { return ST(56, 100, 1.3) + xo('chart', 124, 100, 0.9, [20, 20, 20]) + ico('check', 124, 40, 1.1); });
  def('i55_theauthornotes', function () { return pp(40, 106, { c: 'sara', sc: 0.9, a: 'p' }) + xo('shop', 112, 100, 0.8, 'bank') + xo('shop', 142, 100, 0.6, 'pharm') + ico('!', 112, 34, 1); });
  def('i55_statesthat', function () { return xo('pie', 54, 100, 1.5, 0.8) + ST(124, 100, 1) + ico('check', 124, 46, 1.2); });
  def('i55_quote', function () { return bub(54, 54, 40, 34, 'smile', 'd') + P('M24,36 q-6,0 -6,6 q0,4 4,4 M36,36 q-6,0 -6,6 q0,4 4,4', null, 2.6) + pp(124, 106, { c: 'sara', f: 1, sc: 0.9, a: 'p' }); });
  def('i55_paraphrased', function () { return ST(40, 100, 1) + arrow(64, 68, 96, 68, CORAL) + calx(124, 98, 0.8, 4) + ico('check', 124, 36, 1.2); });
  def('i55_attribution', function () { return ST(50, 100, 1.2) + arrow(76, 64, 100, 64, CORAL) + ob('book', 126, 100, 1.2) + ico('heart', 50, 40, 1.1); });
  def('i55_hook', function () { return LN(44, { a: 'hup', m: 'open' }) + bub(112, 42, 36, 30, '?', 'l') + calx(128, 98, 0.45, 6); });
  def('i55_roadmap', function () { return xo('tally', 44, 100, 1.0, 3) + arrow(72, 60, 96, 60, CORAL) + ico('check', 112, 60, 1.2) + ico('check', 130, 60, 1.2) + ico('check', 148, 60, 1.2); });
  def('i55_evidencefirst', function () { return xo('tally', 30, 100, 0.8, 1) + xo('chart', 90, 100, 1.2, [18, 18, 18]) + calx(144, 70, 0.35, 0) + ico('check', 90, 30, 1.2); });
  def('i55_risk', function () { return xo('tally', 30, 100, 0.8, 2) + ico('!', 80, 56, 1.8) + calx(126, 98, 0.8, 0); });
  def('i55_recommendation', function () { return LN(44, { a: 'p' }) + calx(112, 98, 0.8, 0) + star(112, 30, 10) + ico('check', 140, 70, 1.2); });
  def('i55_closing2', function () { return LN(46, { a: 'w', m: 'happy' }) + heart(104, 40, 1.6) + ico('?', 130, 70, 1.4); });
  def('i55_fairchallenge', function () { return pp(40, 106, { c: 'tom', a: 'p', sc: 0.9 }) + LN(118, { f: 1, a: 'c', m: 'smile', sc: 0.9 }) + ico('check', 80, 40, 1.5); });
  def('i55_theevidence', function () { return xo('chart', 56, 100, 1.2, [14, 22, 32]) + ico('check', 56, 28, 1.2) + crowd([124, 142], 106, 0.4) + ico('?', 130, 60, 1); });
  def('i55_contingency', function () { return xo('shield', 54, 100, 1.4) + arrow(110, 54, 84, 54, CORAL) + calx(128, 98, 0.7, 0); });
  def('i55_dontknow', function () { return LN(44, { a: 'u', m: 'shy' }) + ico('?', 100, 44, 1.6) + ST(130, 100, 0.8) + arrow(100, 80, 114, 80, CORAL); });
  def('i55_rephraseq', function () { return LN(44, { a: 'p' }) + bub(112, 40, 34, 28, 'loop', 'l') + xo('coins', 134, 100, 0.9); });
  def('i55_notpossible', function () { return xo('pie', 54, 100, 1.5, 0.6) + ico('?', 124, 56, 1.6) + nope(124, 90, 0.9); });
  def('i55_lookback', function () { return bk(26, 26) + L(30, 100, 70, 90, 3, GREYD) + L(70, 90, 110, 76, 3, GREYD) + LN(128, { f: 1, m: 'happy', sc: 0.8 }); });
  def('i55_whatworked', function () { return calx(52, 98, 1, 0) + ico('check', 52, 24, 1.1) + star(124, 60, 14) + ico('heart', 130, 94, 0.9); });
  def('i55_stillfind', function () { return LN(44, { m: 'tired', sc: 0.95 }) + bub(112, 44, 36, 30, 'wave', 'l') + ico('dots', 130, 90, 1); });
  def('i55_nextsteps2', function () { return pp(34, 106, { c: 'lan', sc: 0.8, m: 'happy' }) + arrow(54, 60, 76, 60, CORAL) + CR([96, 118, 140], 106, 0.55) + bub(118, 30, 24, 20, 'wave', 'd'); });
  def('i55_achievement', function () { return LN(52, { a: 'hup', m: 'happy', sc: 0.95 }) + bub(118, 44, 34, 28, 'check', 'l') + star(138, 90, 7); });
  def('i55_keepgoing', function () { return L(20, 100, 140, 40, 3, GREYD) + LN(60, { a: 'w', m: 'smile', sc: 0.7 }) + arrow(70, 70, 112, 52, CORAL) + star(138, 30, 8); });

  /* ---------- API ---------- */
  var cache = {};
  function make(key) {
    if (!key) return null;
    var parts = String(key).split(':'), name = parts[0], arg = parts.slice(1).join(':');
    var r;
    try {
      if (name === 'scene') { var f = SC[arg]; r = f && f(); }
      else if (name === 'clock') { var hm = arg.split(':'); r = S.clock(hm[0], hm[1]); }
      else if (name === 'cal') r = S.cal(arg);
      else if (name === 'blocks') r = S.blocks(arg);
      else if (name === 'fam') r = S.fam(arg);
      else if (name === 'ppl') r = S.ppl(arg);
      else if (name === 'trait') r = S.trait(arg);
      else if (name === 'prep') r = S.prep(arg);
      else if (S[name]) r = S[name]();
      else if (SC[name]) r = SC[name]();
    } catch (e) { r = null; if (typeof console !== 'undefined') console.error('Illus', key, e); }
    if (!r) return null;
    return sv(r[0], r[1], r[2]);
  }
  function svg(key) { if (!(key in cache)) cache[key] = make(key); return cache[key]; }
  function sceneKey(s) { return 'scene:' + s; }
  /* siêu dữ liệu dựng lại từ đầu: nhân vật xuất hiện, có chữ trong hình hay không */
  function meta(key) {
    rec = { cast: [], people: 0 };
    try { var s = make(key); return s ? { cast: rec.cast.slice(), people: rec.people, hasText: /<text/i.test(s), bytes: s.length, bg: bgOf(key) } : null; }
    finally { rec = null; }
  }
  /* thẻ nhân vật cho character sheet: một nhân vật, một cảm xúc */
  function character(id, mood, arm) {
    if (!CAST[id]) return null;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120" preserveAspectRatio="xMidYMid slice" focusable="false"><rect width="100" height="120" fill="' + bgOf(id) + '"/><rect x="0" y="104" width="100" height="16" fill="rgba(59,43,61,.09)"/>' + pp(50, 114, { c: id, sc: 1.5, m: mood || 'smile', a: arm || 'd' }) + '</svg>';
  }
  var PALETTE = [
    ['Mực viền', K, 'Mọi nét viền; tránh dùng đen thuần'], ['Mận', PLUM, 'Màu thương hiệu, điểm nhấn, vòng đánh dấu'], ['Mận nhạt', PLUML, 'Nền, bong bóng'],
    ['Bạc hà', MINT, 'Áo của Lan, màu “đúng/ổn”'], ['Bạc hà nhạt', MINTL, 'Nền'], ['Vàng', GOLD, 'Đồ vật nhấn, ngôi sao, bút'], ['Vàng nhạt', GOLDL, 'Nền'],
    ['San hô', CORAL, 'Trái tim, dấu sai, đồ vật ấm'], ['San hô nhạt', CORALL, 'Nền'], ['Xanh trời', SKY, 'Cốc, cửa sổ, nước'], ['Xanh trời nhạt', SKYL, 'Nền'],
    ['Gỗ', WOOD, 'Bàn, ghế, cửa'], ['Gỗ đậm', WOODD, 'Chân bàn, bóng gỗ'], ['Trắng kem', WHITE, 'Bong bóng, giấy, sách']
  ];
  return { svg: svg, sceneKey: sceneKey, has: function (k) { return !!svg(k); }, meta: meta, character: character, CAST: CAST, PALETTE: PALETTE, MOODS: ['smile', 'happy', 'open', 'shy', 'wow', 'tired', 'flat', 'sad'] };
})();
if (typeof module !== 'undefined') module.exports = Illus;
