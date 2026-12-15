#!/usr/bin/env python3
"""Thêm vào data/pronunciation.json các từ còn thiếu (lấy từ mọi câu trong bài), ở dạng ĐỀ XUẤT MÁY:
 - nghĩa tiếng Việt: tools/pron_auto_vi.txt (do người biên soạn viết, mỗi dòng từ=nghĩa)
 - phiên âm + trọng âm: espeak-ng qua kokoro-onnx; tách nhịp phiên âm bằng quy tắc (tools/pron_auto.py)
 - tách chữ: pyphen khi số nhịp khớp, nếu không dùng tools/pron_auto_ortho.txt (viết tay) hoặc OVERRIDE bên dưới
Mọi mục mới: data_check = espeak-derived, audio_review = none, split_source = rule-based; KHÔNG có `say` (chưa có chữ cho bộ đọc đọc từng nhịp).
Chỉ THÊM từ chưa có, không ghi đè mục cũ, không nâng trạng thái. Dùng:
  python3 tools/pron_auto_add.py <model.onnx> <voices.bin>   (cần: pip install kokoro-onnx pyphen; chạy `node tools/texts.js` trước)"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..')
sys.path.insert(0, HERE)
import pron_auto as PA
JS = os.path.join(ROOT, 'data', 'pronunciation.json')

# Ghi đè tay: từ -> (chữ chia bằng dấu chấm, phiên âm chia bằng dấu chấm). Dùng khi espeak tách khác cách đọc Mỹ phổ biến hoặc quá nhiều nhịp.
OVERRIDE = {
 'criteria': ('cri.te.ri.a', 'kɹaɪ.tˈɪɹ.i.ə'), 'experience': ('ex.pe.ri.ence', 'ɪk.spˈɪɹ.i.əns'), 'experiences': ('ex.pe.ri.en.ces', 'ɪk.spˈɪɹ.i.ən.sɪz'),
 'inherent': ('in.her.ent', 'ɪn.hˈɪɹ.ənt'), 'interested': ('in.ter.ested', 'ˈɪn.tɹɪ.stɪd'), 'opinion': ('o.pin.i.on', 'ə.pˈɪn.i.ən'), 'opinions': ('o.pin.i.ons', 'ə.pˈɪn.i.ənz'),
 'several': ('sev.eral', 'sˈɛv.ɹəl'), 'difference': ('dif.ference', 'dˈɪf.ɹəns'), 'differently': ('dif.ferent.ly', 'dˈɪf.ɹənt.li'),
 'enquire': ('en.qui.re', 'ɛŋ.kwˈaɪ.ɚ'), 'entirely': ('en.ti.re.ly', 'ɛn.tˈaɪ.ɚ.li'),
 'w': ('dou.ble.u', 'dˈʌb.ə.ljˌuː'), 'dr': ('doc.tor', 'dˈɑːk.tɚ'), 'mr': ('mis.ter', 'mˈɪs.tɚ'),
}
RESPELLED = {'w', 'dr', 'mr'}   # chữ hiển thị không ghép lại thành từ gốc
def ph2ipa(ph):
    return re.sub('[ˈˌ]', '', ph).replace('ᵻ', 'ɪ').replace('ɐ', 'ə').replace('ɜː', 'ɜːr').replace('ɹ', 'r').replace('ɾ', 't').replace('ʔ', 't')

def load_tips():
    src = open(os.path.join(HERE, 'pron_seed.py'), encoding='utf-8').read()
    start = src.index('TIPS = ['); end = src.index('# Chữ để bộ đọc')
    ns = {'re': re}; exec(src[start:end], ns); return ns['tips_for']

def readmap(path):
    m = {}
    for l in open(path, encoding='utf-8'):
        l = l.strip()
        if l and '=' in l: k, v = l.split('=', 1); m[k.strip()] = v.strip()
    return m

def main():
    import pyphen
    from kokoro_onnx import Kokoro
    tips_for = load_tips(); dic = pyphen.Pyphen(lang='en_US'); k = Kokoro(sys.argv[1], sys.argv[2])
    vi = readmap(os.path.join(HERE, 'pron_auto_vi.txt')); orth = {a: b.split('.') for a, b in readmap(os.path.join(HERE, 'pron_auto_ortho.txt')).items()}
    d = json.load(open(JS, encoding='utf-8'))
    texts = json.load(open(os.path.join(HERE, 'texts.json'), encoding='utf-8'))
    words = set()
    for v in texts.values():
        for m in re.findall(r"[A-Za-z]+(?:['’][A-Za-z]+)*", v['text']): words.add(m.lower().replace('’', "'"))
    added = 0; nodef = []
    for w in sorted(words):
        if w in d['words']: continue
        if w not in vi: nodef.append(w); continue
        if w in OVERRIDE:
            t, p = OVERRIDE[w]; to = t.split('.'); pp = p.split('.')
        else:
            ph = k.tokenizer.phonemize(w, 'en-us').strip(); pp = PA.syllabify(ph)
            if len(pp) == 1: to = [w]
            elif w in orth: to = orth[w]
            else:
                to = dic.inserted(w).split('-') if "'" not in w else [w]
        if len(to) != len(pp): print('SAI số nhịp', w, to, pp); sys.exit(1)
        fixed = False
        if len(pp) > 1 and not any('ˈ' in x for x in pp):   # espeak chỉ đánh dấu nhấn phụ (vd. into, our): đổi nhấn đầu thành nhấn chính
            for i, x in enumerate(pp):
                if 'ˌ' in x: pp[i] = x.replace('ˌ', 'ˈ', 1); fixed = True; break
        ps = [i for i, x in enumerate(pp) if 'ˈ' in x]; stress = ps[0] if ps else 0
        sec = [i for i, x in enumerate(pp) if 'ˌ' in x and i != stress]
        e = {'word': w, 'vi': vi[w], 'accent': 'en-US', 'syllables': [{'text': t, 'ipa': ph2ipa(p), 'ph': p} for t, p in zip(to, pp)], 'stress': stress}
        if sec: e['secondary_stress'] = sec[0]
        if w in RESPELLED: e['respelled'] = True
        if (w in OVERRIDE and w not in RESPELLED) or fixed: e['ph_override'] = True
        tp = tips_for(''.join(pp), w)
        if tp: e['tips'] = tp
        if len(pp) == 1: e['monosyllable'] = True
        e['data_check'] = 'espeak-derived'; e['audio_review'] = 'none'; e['split_source'] = 'rule-based'; e['audio'] = None
        d['words'][w] = e; added += 1
    if nodef: print('THIẾU nghĩa cho:', nodef); sys.exit(1)
    json.dump(d, open(JS, 'w', encoding='utf-8'), ensure_ascii=False, indent=1); open(JS, 'a').write('\n')
    print('Đã thêm', added, 'mục; tổng', len(d['words']))
main()
