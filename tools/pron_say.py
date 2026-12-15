#!/usr/bin/env python3
"""Đề xuất `say` (chữ để bộ đọc của trình duyệt đọc riêng từng nhịp) cho các nhịp chưa có.
Mỗi đề xuất được thử ngược: đưa chữ vào espeak-ng (qua kokoro-onnx), bỏ dấu nhấn và độ dài, gộp vài nguyên âm yếu tương đương;
chỉ nhận khi phiên âm thu được trùng với phiên âm `ph` của nhịp. Đây chỉ là bước kiểm máy: KHÔNG có nghĩa là đã có người nghe.
Không bao giờ đặt say_check = "listened-ok"; nhịp nào không tìm được chữ đọc khớp thì để trống (thẻ vẫn hiện nhịp nhưng không bấm riêng).
Dùng: python3 tools/pron_say.py <model.onnx> <voices.bin> [--write]"""
import json, re, sys, itertools, os
sys.path.insert(0, os.path.dirname(__file__))
from pron_auto import units
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EQ = {'ə': 'ʌ', 'ɐ': 'ʌ', 'ɚ': 'ɜ', 'ᵻ': 'ɪ', 'ɨ': 'ɪ', 'ɒ': 'ɑ', 'ɵ': 'ʌ', 'ᵿ': 'ʊ'}
def norm(ph):
    ph = re.sub('[ˈˌː.‿]', '', ph)
    ph = ph.replace('ɜɹ', 'ɜ').replace('ɚɹ', 'ɜ').replace('ʌɹ', 'ɜ').replace('əɹ', 'ɜ')
    return ''.join(EQ.get(c, c) for c in ph)
ON = {'p': ['p'], 'b': ['b'], 't': ['t'], 'd': ['d'], 'k': ['k', 'c', 'ck'], 'ɡ': ['g', 'gg'], 'f': ['f', 'ph'], 'v': ['v'], 'θ': ['th'], 'ð': ['th'],
      's': ['s', 'ss', 'c'], 'z': ['z', 's'], 'ʃ': ['sh'], 'ʒ': ['zh', 'j', 's'], 'h': ['h'], 'm': ['m'], 'n': ['n'], 'ŋ': ['ng'], 'l': ['l', 'll'], 'ɹ': ['r'],
      'w': ['w'], 'j': ['y'], 'tʃ': ['ch', 'tch'], 'dʒ': ['j', 'dge', 'g'], 'ʔ': ['t'], 'ɾ': ['t', 'd']}
# nguyên âm → các cách viết (thứ tự ưu tiên)
VO = {'ɪ': ['i', 'ih', 'y'], 'ᵻ': ['i', 'ih', 'y'], 'ɛ': ['e', 'eh'], 'æ': ['a', 'ah'], 'ʌ': ['u', 'uh'], 'ʊ': ['oo', 'u', 'ou'], 'ə': ['uh', 'ah', 'u'], 'ɐ': ['uh'], 'ɑ': ['ah', 'o', 'a'],
      'ɔ': ['aw', 'o', 'au'], 'i': ['ee', 'y', 'ie', 'e'], 'u': ['oo', 'ue', 'ew', 'u'], 'ɜ': ['ur', 'er', 'ir'], 'ɚ': ['er', 'ur', 'or', 'ar'],
      'aɪ': ['y', 'i', 'igh', 'eye', 'ai'], 'aʊ': ['ow', 'ou', 'ao'], 'eɪ': ['ay', 'a', 'ai', 'eigh', 'ey', 'ei'], 'oʊ': ['o', 'oh', 'ow', 'oa'], 'ɔɪ': ['oy', 'oi'],
      'ɑɹ': ['ar'], 'ɔɹ': ['or'], 'ɛɹ': ['air', 'are', 'ar'], 'ɪɹ': ['eer', 'ear', 'ier'], 'ʊɹ': ['oor', 'ure', 'our'], 'oʊɹ': ['or', 'ore', 'oar'], 'ɜɹ': ['ur', 'er', 'ir']}
def parse(ph):
    """[(onset[], nucleus, coda[])] của một nhịp; trả None nếu không đúng 1 nhân"""
    u = [x for x in units(ph) if x[0] != 'S']
    nuc = [i for i, (k, _) in enumerate(u) if k == 'V']
    if len(nuc) != 1: return None
    i = nuc[0]; v = u[i][1].replace('ː', '')
    rest = [c for _, c in u[i + 1:]]
    if rest and rest[0] == 'ɹ' and v in ('ɑ', 'ɔ', 'ɛ', 'ɪ', 'ʊ', 'oʊ', 'ɜ', 'ɚ', 'æ'):
        v = {'æ': 'ɛ'}.get(v, v) + 'ɹ'; rest = rest[1:]
    return [c for _, c in u[:i]], v, rest
def cands(ph, text):
    p = parse(ph)
    out = []
    t = re.sub('[^a-z]', '', (text or '').lower())
    raw_ok = t and len(t) > 1 and not (len(t) <= 3 and re.search('[aeiou]$', t)) and 'ɜ' not in norm(ph)   # chữ gốc kết thúc bằng nguyên âm (re, de, cy) hoặc nhịp ɜ dễ bị đọc sai: ưu tiên chữ viết theo âm
    if raw_ok: out.append(t)
    if not p: return out
    on, v, co = p
    vs = VO.get(v) or VO.get(v.rstrip('ɹ')) or []
    def opts(cs): return [ON.get(c, [c]) for c in cs]
    n = 0
    for vv in vs:
        for o in itertools.product(*opts(on)):
            for c in itertools.product(*opts(co)):
                s = ''.join(o) + vv + ''.join(c)
                if s not in out: out.append(s)
                n += 1
                if n > 400: return out
    if t and len(t) > 1 and t not in out: out.append(t)   # chữ gốc là phương án cuối
    return out
def say_ok_rules(ipa, s):
    from pron import say_issue
    return not say_issue(ipa, s) and len(s) > 1
def propose(k, ph, ipa, text):
    tgt = norm(ph)
    pat = re.compile('^' + re.escape(tgt).replace('ɾ', '[tdɾ]') + '$')
    for s in cands(ph, text):
        if not say_ok_rules(ipa, s): continue
        out = norm(k.tokenizer.phonemize(s, 'en-us').strip())
        if pat.match(out): return s
        if 'uh' in s and re.fullmatch('[^aeiouy]*uh[^aeiouy]*', s) and pat.match(out.replace('uu', 'ʌ').replace('u', 'ʌ')) and 'ʌ' in tgt: return s
    return None
if __name__ == '__main__':
    from kokoro_onnx import Kokoro
    k = Kokoro(sys.argv[1], sys.argv[2]); write = '--write' in sys.argv
    path = os.path.join(ROOT, 'data/pronunciation.json'); d = json.load(open(path, encoding='utf-8'))
    tot = ok = 0; miss = []; cache = {}
    for w, e in d['words'].items():
        sy = e.get('syllables') or []
        if len(sy) < 2 or all(s.get('say') for s in sy): continue
        res = []
        for s in sy:
            if s.get('say'): res.append(s['say']); continue
            key = (s.get('ph') or '', s['ipa'], s['text'])
            if key not in cache: cache[key] = propose(k, s.get('ph') or s['ipa'], s['ipa'], s['text'])
            res.append(cache[key])
        for s, r in zip(sy, res):
            if s.get('say'): continue
            tot += 1
            if r:
                ok += 1
                if write: s['say'] = r; s['say_source'] = 'rule-based'
            else: miss.append((w, s['text'], s['ipa']))
    print('nhịp cần say: %d, đề xuất khớp: %d, không khớp: %d' % (tot, ok, len(miss)))
    json.dump(miss, open('/tmp/ps/miss.json', 'w'), ensure_ascii=False)
    if write:
        json.dump(d, open(path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print('đã ghi')
