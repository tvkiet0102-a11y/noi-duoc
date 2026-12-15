#!/usr/bin/env python3
"""Đề xuất chia nhịp (phiên âm + chữ) cho các từ chưa có trong data/pronunciation.json.
Phiên âm lấy từ espeak-ng (qua kokoro-onnx); phần tách nhịp phiên âm dùng quy tắc (onset hợp lệ), chữ tách theo pyphen
và chỉ nhận khi số nhịp khớp. Kết quả chỉ là ĐỀ XUẤT máy (data_check: espeak-derived), chưa ai nghe/đối chiếu từ điển.
Dùng: python3 tools/pron_auto.py <model.onnx> <voices.bin> <words.json> <out.json>"""
import json, re, sys
VOW = set('aeiouæɑɒɔəɚɛɜɪʊʌᵻɐɨᵿɵy')
DIPH = ['aɪ', 'aʊ', 'eɪ', 'oʊ', 'ɔɪ']
CONS2 = ['tʃ', 'dʒ']
ONS1 = set('pbtdkɡfvθðszʃʒhmnlɹwjʔɾ') | {'tʃ', 'dʒ'}
ONS2 = {a + b for a in 'pbtdkɡfθ' for b in 'lɹw'} - {'tl', 'dl', 'θl', 'tw', 'dw'} | {'s' + b for b in 'ptkmnlfw'} | {'tw', 'dw', 'kw', 'ɡw', 'sw', 'hj', 'kj', 'pj', 'bj', 'fj', 'mj', 'vj', 'tj', 'dj', 'nj', 'sj', 'lj', 'ʃɹ', 'ʃl', 'θw', 'ʃw', 'ʃn', 'ʃm', 'ʃt', 'ʃp', 'ʃk'}
ONS3 = {'s' + a + b for a in 'ptk' for b in 'lɹwj'}
LAX = set('ɛæɪʌʊɑɔᵻɐ')

def units(ph):
    """tách chuỗi phiên âm thành các đơn vị: ('S', mark) | ('V', nguyên âm) | ('C', phụ âm)"""
    out = []; i = 0
    while i < len(ph):
        c = ph[i]
        if c in 'ˈˌ': out.append(('S', c)); i += 1; continue
        if c in '.‿': i += 1; continue
        two = ph[i:i + 2]
        if two in DIPH: out.append(('V', two)); i += 2; continue
        if two in CONS2: out.append(('C', two)); i += 2; continue
        if c in VOW:
            j = i + 1
            if j < len(ph) and ph[j] == 'ː': j += 1
            out.append(('V', ph[i:j])); i = j; continue
        out.append(('C', c)); i += 1
    return out

def syllabify(ph):
    u = units(ph); nuc = [i for i, (k, _) in enumerate(u) if k == 'V']
    if len(nuc) <= 1:
        return [ph.replace('.', '')]
    # vị trí cắt giữa các nhân
    cuts = []
    for a, b in zip(nuc, nuc[1:]):
        mid = u[a + 1:b]
        marks = [x for x in mid if x[0] == 'S']; cons = [x[1] for x in mid if x[0] == 'C']
        # chọn onset dài nhất hợp lệ
        n = 0
        for k in (3, 2, 1):
            if len(cons) >= k:
                s = cons[-k:]
                if k == 1 and s[0] in ONS1: n = 1; break
                if k == 2 and ''.join(s) in ONS2: n = 2; break
                if k == 3 and ''.join(s) in ONS3: n = 3; break
        if not cons: n = 0
        # nguyên âm ngắn có trọng âm + 1 phụ âm đơn: phụ âm thuộc nhịp trước (sˈɛv.ən)
        j = a - 1; st = False
        while j >= 0 and u[j][0] != 'V':
            if u[j] == ('S', 'ˈ'): st = True
            j -= 1
        stressed_prev = st and u[a][1] in LAX and ':' not in u[a][1]
        if stressed_prev and not marks and cons: n = min(n, len(cons) - 1)
        # vị trí cắt: trước onset (và trước dấu nhấn nếu có)
        pos = (a + 1) + (len(cons) - n)
        # dấu nhấn thuộc nhịp sau: lùi về trước dấu
        while pos > a + 1 and u[pos - 1][0] == 'S': pos -= 1
        if marks:
            # đặt cắt trước dấu nhấn sau cụm phụ âm đầu: dấu nằm ngay trước onset
            mi = [i for i in range(a + 1, b) if u[i][0] == 'S']
            m0 = mi[0]
            # onset = từ vị trí dấu tới nhân b (phụ âm sau dấu) nếu dấu đứng trong cụm
            ncons_after = sum(1 for i in range(m0 + 1, b) if u[i][0] == 'C')
            ncons_before = sum(1 for i in range(a + 1, m0) if u[i][0] == 'C')
            # onset gồm phụ âm sau dấu cộng (nếu có) vài phụ âm trước dấu theo onset hợp lệ
            take = ncons_after
            pos = m0
            for k in range(1, ncons_before + 1):
                cand = [x[1] for x in u[a + 1:m0] if x[0] == 'C'][-k:] + [x[1] for x in u[m0 + 1:b] if x[0] == 'C']
                s = ''.join(cand); ok = len(cand) == 1 and cand[0] in ONS1 or len(cand) == 2 and s in ONS2 or len(cand) == 3 and s in ONS3
                if ok and not stressed_prev: pos = m0 - k
                else: break
        cuts.append(pos)
    out = []; prev = 0
    for c in cuts + [len(u)]:
        out.append(''.join(x[1] for x in u[prev:c])); prev = c
    return out

if __name__ == '__main__':
    import pyphen
    from kokoro_onnx import Kokoro
    k = Kokoro(sys.argv[1], sys.argv[2]); words = json.load(open(sys.argv[3])); dic = pyphen.Pyphen(lang='en_US')
    res = {}
    for w in words:
        ph = k.tokenizer.phonemize(w, 'en-us').strip()
        sy = syllabify(ph)
        ortho = dic.inserted(w.replace("'", '')).split('-') if "'" not in w else [w]
        res[w] = {'ph': ph, 'sy': sy, 'ortho': ortho, 'ok': len(sy) == len(ortho)}
    json.dump(res, open(sys.argv[4], 'w'), ensure_ascii=False, indent=0)
    bad = [w for w, r in res.items() if not r['ok']]
    print(len(res), 'từ;', len(bad), 'từ lệch số nhịp')
