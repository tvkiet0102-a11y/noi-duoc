#!/usr/bin/env python3
"""Dữ liệu và audio phát âm "tách nhịp rồi ghép lại".

Lệnh:
  python3 tools/pron.py validate [--espeak MODEL VOICES]   kiểm tra dữ liệu data/pronunciation.json
  python3 tools/pron.py sync                                điền đường dẫn audio theo quy ước vào JSON
  python3 tools/pron.py audit [--write]                     đối chiếu `say` (chữ để bộ đọc đọc) với `ipa` của từng nhịp; --write ghi cờ say_check vào JSON
  python3 tools/pron.py generate --model M --voices V [--words a,b] [--force]
                                                            tạo audio bằng Kokoro (chạy ngoại tuyến, một lần)
Quy ước file:  assets/pron/<accent>/<từ viết thường>/
    syl-1.mp3, syl-2.mp3 ...   từng nhịp (tạo từ phiên âm `ph` của nhịp, tốc độ 0.8)
    word.mp3                    cả từ, tự nhiên (ghép các `ph`, tốc độ 1.0)
    word-slow.mp3               cả từ, chậm (tốc độ 0.7)
    example.mp3                 câu ví dụ (văn bản, tốc độ 1.0)
Kokoro KHÔNG tự chia nhịp hay đặt trọng âm: mọi thứ lấy từ `syllables[].ph` do người biên soạn nhập.
`ph` dùng ký hiệu phiên âm của Kokoro/espeak-ng (ˈ trọng âm chính, ˌ phụ). Audio sinh ra luôn ở trạng thái
`audio_review: unreviewed` cho đến khi có người nghe và đổi thành `reviewed` trong JSON.
"""
import argparse, json, os, re, subprocess, sys, tempfile
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
JS = os.path.join(ROOT, 'data', 'pronunciation.json')
RATES = {'syl': 0.8, 'word': 1.0, 'slow': 0.7, 'example': 1.0}

def load(): return json.load(open(JS, encoding='utf-8'))
def save(d): json.dump(d, open(JS, 'w', encoding='utf-8'), ensure_ascii=False, indent=1); open(JS, 'a').write('\n')
def paths(d, key):
    e = d['words'][key]; base = 'assets/pron/%s/%s/' % (e.get('accent', d['accent']), key)
    return {'syllables': [base + 'syl-%d.mp3' % (i + 1) for i in range(len(e['syllables']))], 'word': base + 'word.mp3', 'word_slow': base + 'word-slow.mp3', 'example': base + 'example.mp3'}
def norm(s): return re.sub('[ˈˌ.]', '', s).replace('ᵻ', 'ɪ').replace('ɐ', 'ə').replace('ɜ', 'ɜ')
VOW = re.compile('[aeiouæɑɔɛɪʊʌəɚɜ]+')

def cmd_sync(d):
    for k, e in d['words'].items():
        if e.get('kind') == 'vi-name' or ('audio' in e and e['audio'] is None): continue   # mục chỉ có văn bản
        e['audio'] = paths(d, k)
    save(d); print('Đã điền đường dẫn audio cho', len(d['words']), 'từ')

def cmd_validate(d, espeak):
    tok = None
    if espeak:
        from kokoro_onnx import Kokoro
        tok = Kokoro(*espeak).tokenizer
    bad = warn = 0
    for k, e in d['words'].items():
        errs, ws = [], []
        if e.get('kind') == 'vi-name':
            if not e.get('vi'): errs.append('thiếu mô tả')
            if e.get('syllables'): errs.append('tên riêng tiếng Việt không được có syllables tiếng Anh')
            for m in errs: print('LỖI  %-12s %s' % (k, m))
            bad += len(errs); continue
        sy = e.get('syllables') or []
        if k != e['word'].lower(): errs.append('khóa khác chữ viết thường của từ')
        if not e.get('vi'): errs.append('thiếu nghĩa tiếng Việt')
        if not sy: errs.append('thiếu syllables')
        if sy:
            if not (0 <= e['stress'] < len(sy)): errs.append('vị trí trọng âm ngoài phạm vi')
            if len(sy) > 1 and 'ˈ' not in sy[e['stress']]['ph']: errs.append('nhịp trọng âm thiếu ˈ trong ph')
            if e.get('data_check') not in ('cross-checked', 'espeak-derived'): errs.append('data_check phải là cross-checked hoặc espeak-derived')
            for i, s in enumerate(sy):
                if i != e['stress'] and 'ˈ' in s['ph']: errs.append('nhịp %d có ˈ nhưng không phải nhịp trọng âm' % (i + 1))
                if len(VOW.findall(norm(s['ph']))) != 1: errs.append('nhịp %d (%s) không có đúng 1 nhân nguyên âm trong ph' % (i + 1, s['text']))
                if len(VOW.findall(s['ipa'])) != 1: errs.append('nhịp %d: ipa không có đúng 1 nhân nguyên âm' % (i + 1))
            joined = ''.join(s['text'] for s in sy).lower()
            if joined != k and not e.get('respelled'): errs.append('ghép các nhịp (%s) khác chữ viết; nếu cố ý hãy đặt respelled: true' % joined)
            if tok and not e.get('ph_override'):
                es = tok.phonemize(e['word'], 'en-us'); ours = ''.join(s['ph'] for s in sy)
                if norm(es) != norm(ours): ws.append('phiên âm espeak-ng khác dữ liệu: %s ≠ %s' % (es, ours))
                elif re.sub('[^ˈˌ]', '', es) != re.sub('[^ˈˌ]', '', ours): ws.append('dấu trọng âm khác espeak-ng (%s / %s), cần người xem lại' % (es, ours))
        for i, sy_ in enumerate(sy):
            t = str(sy_.get('say', '')).strip()
            if 'say' in sy_ and not t: errs.append('nhịp %d: say rỗng' % (i + 1))
            elif re.fullmatch('[A-Za-z]', t): errs.append('nhịp %d: say là một chữ cái, bộ đọc sẽ đọc tên chữ cái; hãy viết thành âm tiết' % (i + 1))
        for i, sy_ in enumerate(sy):
            iss = say_issue(sy_['ipa'], sy_.get('say'))
            if iss and sy_.get('say_check') != 'listened-ok': ws.append('nhịp %d: chữ đọc lệch IPA, thẻ sẽ không đọc riêng nhịp này (%s)' % (i + 1, iss))
        if len(sy) > 1 and any(not s_.get('say') for s_ in sy): ws.append('chưa có say cho mọi nhịp nên chưa đọc được từng nhịp')
        if e.get('say') is not None and not str(e['say']).strip(): errs.append('say của cả từ rỗng')
        if e.get('audio_review') not in ('unreviewed', 'reviewed', 'none'): errs.append('audio_review phải là unreviewed, reviewed hoặc none')
        if e.get('audio') and not e.get('example', {}).get('en'): errs.append('có audio nhưng thiếu câu ví dụ')
        if e.get('audio') and e['audio'] != paths(d, k): errs.append('đường dẫn audio không theo quy ước (chạy sync)')
        if e.get('audio') is None and 'audio' not in e: errs.append('thiếu trường audio (đặt null nếu chưa có audio)')
        if e.get('audio'):
            miss = [p for p in [*e['audio']['syllables'], e['audio']['word'], e['audio']['word_slow'], e['audio']['example']] if not os.path.exists(os.path.join(ROOT, p))]
            if miss: ws.append('thiếu file: ' + ', '.join(os.path.basename(p) for p in miss))
        for m in errs: print('LỖI  %-12s %s' % (k, m))
        for m in ws: print('CHÚ Ý %-12s %s' % (k, m))
        bad += len(errs); warn += len(ws)
    print('Xong: %d từ, %d lỗi, %d cảnh báo' % (len(d['words']), bad, warn)); return bad

# ---- đối chiếu `say` với `ipa` ------------------------------------------------------------
# Bộ đọc của trình duyệt đọc theo chính tả, không theo IPA. Một nhịp yếu /ə/ viết thành "dent", "pen", "bull"
# sẽ bị đọc thành /ɛ/, /ɛ/, /ʊ/: lệch IPA hiển thị. Quy tắc dưới đây chỉ bắt các lệch RÕ RÀNG; không đoán lại cách đọc đúng.
# Nhịp bị cờ (say_check = "flagged") không được đọc riêng trên thẻ tra cứu cho đến khi người biên soạn sửa `say`,
# nghe thử rồi đặt say_check = "listened-ok". Không có chuyện tự nâng trạng thái.
def say_issue(ipa, say):
    """Trả về mô tả lệch (str) hoặc None nếu không thấy lệch rõ ràng."""
    t = (say or '').strip().lower()
    nuc = re.findall('[aeiouæɑɔɛɪʊʌəɚɜ]+', ipa.replace('ː', ''))
    if not t or not nuc: return None
    n = nuc[0]
    if n == 'ə' and not re.fullmatch("[^aeiouy]*uh[^aeiouy]*", t):
        return 'IPA là nguyên âm yếu /ə/ nhưng chữ đọc "%s" có nguyên âm đầy đủ; bộ đọc có thể đọc /ʌ/, /ɛ/, /ʊ/ hoặc cả một từ khác. Cần chữ đọc dạng "…uh…" hoặc dùng audio đã nghe' % t
    if n == 'ɚ' and not re.search('[eu]r', t):
        return 'IPA là /ɚ/ nhưng chữ đọc "%s" không có "er"/"ur"' % t
    if n == 'ɪ' and not re.search('ɪr|ɪɹ', ipa) and re.search('ee|ea|ie|eer|ear', t):
        return 'IPA là /ɪ/ ngắn nhưng chữ đọc "%s" thường bị đọc thành /iː/ dài' % t
    if n == 'ʊ' and re.fullmatch("[^aeiouy]*uh[^aeiouy]*", t):
        return 'IPA là /ʊ/ nhưng chữ đọc "%s" thường bị đọc thành /ʌ/ hoặc /ə/' % t
    return None

def cmd_audit(d, write):
    total = flagged = 0
    for k, e in d['words'].items():
        if e.get('kind') == 'vi-name': continue
        for i, s in enumerate(e.get('syllables') or []):
            total += 1
            iss = say_issue(s['ipa'], s.get('say'))
            if s.get('say_check') == 'listened-ok' and not iss: continue
            if iss:
                flagged += 1; print('CỜ   %-12s nhịp %d %-6s /%s/ say=%-6s  %s' % (k, i + 1, s['text'], s['ipa'], s.get('say'), iss))
                if write: s['say_check'] = 'flagged'; s['say_issue'] = iss
            elif write:
                s.pop('say_check', None); s.pop('say_issue', None)
    print('Đối chiếu %d nhịp: %d bị cờ lệch IPA.' % (total, flagged))
    if write: save(d); print('Đã ghi cờ vào data/pronunciation.json (không đổi data_check hay audio_review).')

def cmd_generate(d, a):
    import soundfile as sf
    from kokoro_onnx import Kokoro
    k = Kokoro(a.model, a.voices); only = set(a.words.split(',')) if a.words else None; n = 0
    def wr(path, text, rate, ph):
        out = os.path.join(ROOT, path)
        if os.path.exists(out) and not a.force: return 0
        os.makedirs(os.path.dirname(out), exist_ok=True)
        s, sr = k.create(text, voice=d['voice'], speed=rate, lang='en-us', is_phonemes=ph)
        with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as t: tmp = t.name
        sf.write(tmp, s, sr)
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', tmp, '-af', 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,apad=pad_dur=0.12', '-ac', '1', '-b:a', '48k', out], check=True)
        os.remove(tmp); return 1
    for key, e in d['words'].items():
        if only and key not in only: continue
        if e.get('kind') == 'vi-name': print('bỏ qua tên riêng tiếng Việt', key); continue
        if e.get('audio') is None: e['audio'] = paths(d, key); save(d)
        p = paths(d, key); whole = ''.join(s['ph'] for s in e['syllables'])
        for i, s in enumerate(e['syllables']): n += wr(p['syllables'][i], s['ph'], RATES['syl'], True)
        n += wr(p['word'], whole, RATES['word'], True); n += wr(p['word_slow'], whole, RATES['slow'], True)
        if e.get('example'): n += wr(p['example'], e['example']['en'], RATES['example'], False)
        print('ok', key, flush=True)
    print('Đã tạo', n, 'file. Chạy `python3 tools/pron.py sync` rồi `node build/build.js`.')

if __name__ == '__main__':
    ap = argparse.ArgumentParser(); sp = ap.add_subparsers(dest='c', required=True)
    v = sp.add_parser('validate'); v.add_argument('--espeak', nargs=2, metavar=('MODEL', 'VOICES'))
    sp.add_parser('sync'); au = sp.add_parser('audit'); au.add_argument('--write', action='store_true'); g = sp.add_parser('generate')
    g.add_argument('--model', required=True); g.add_argument('--voices', required=True); g.add_argument('--words'); g.add_argument('--force', action='store_true')
    a = ap.parse_args(); d = load()
    if a.c == 'sync': cmd_sync(d)
    elif a.c == 'audit': cmd_audit(d, a.write)
    elif a.c == 'validate': sys.exit(1 if cmd_validate(d, a.espeak) else 0)
    else: cmd_generate(d, a)
