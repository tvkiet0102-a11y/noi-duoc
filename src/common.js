/* Dùng chung cho trình duyệt và công cụ Node: chuẩn hóa văn bản và tạo khóa audio. */
(function (root) {
  function normText(t) {
    return String(t).replace(/\s+/g, ' ').trim();
  }
  // FNV-1a 32 bit -> 8 ký tự hex. Khóa audio = hash của đúng câu được đọc.
  function audioKey(t) {
    var s = normText(t), h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return ('00000000' + h.toString(16)).slice(-8);
  }
  var api = { normText: normText, audioKey: audioKey };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Common = api;
})(typeof window !== 'undefined' ? window : globalThis);
