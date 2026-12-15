#!/usr/bin/env python3
"""Tạo audio mẫu bằng Kokoro TTS cho prototype (chạy một lần, KHÔNG chạy khi người học dùng app).

Cài đặt:   pip install kokoro-onnx soundfile onnxruntime espeakng-loader
Model:     kokoro-v1.0.onnx và voices-v1.0.bin (https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0)
Chạy:      python3 tools/generate_audio.py --model kokoro-v1.0.onnx --voices voices-v1.0.bin [--speed normal|slow|both]
Cần ffmpeg để đổi WAV sang MP3. Câu đã có file sẽ được bỏ qua, nên có thể chạy lại sau khi thêm nội dung.
Danh sách câu: tools/texts.json (tạo bằng `node tools/texts.js`). Tên file = khóa băm của đúng câu chữ,
nên audio chỉ gắn vào đúng câu có cùng nội dung.
"""
import argparse, json, os, subprocess, sys, tempfile

ap = argparse.ArgumentParser()
ap.add_argument('--model', required=True); ap.add_argument('--voices', required=True)
ap.add_argument('--voice', default='af_heart'); ap.add_argument('--speed', default='both', choices=['normal', 'slow', 'both'])
ap.add_argument('--reverse', action='store_true', help='đi từ cuối danh sách (để chạy song song hai tiến trình)')
ap.add_argument('--normal-rate', type=float, default=1.0); ap.add_argument('--slow-rate', type=float, default=0.75)
a = ap.parse_args()
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
texts = json.load(open(os.path.join(root, 'tools', 'texts.json'), encoding='utf-8'))
import soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro(a.model, a.voices)
modes = [('normal', a.normal_rate, 'assets/audio')] if a.speed == 'normal' else [('slow', a.slow_rate, 'assets/audio/slow')] if a.speed == 'slow' else [('normal', a.normal_rate, 'assets/audio'), ('slow', a.slow_rate, 'assets/audio/slow')]
for _, _, d in modes: os.makedirs(os.path.join(root, d), exist_ok=True)
done = fail = 0
items = list(texts.items())
if a.reverse: items.reverse()
for key, v in items:
    for name, rate, d in modes:
        out = os.path.join(root, d, key + '.mp3')
        if os.path.exists(out): continue
        try:
            samples, sr = k.create(v['tts'], voice=a.voice, speed=rate, lang='en-us')
            with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as t: tmp = t.name
            sf.write(tmp, samples, sr)
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', tmp, '-af', 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,apad=pad_dur=0.15', '-ac', '1', '-b:a', '48k', out], check=True)
            os.remove(tmp); done += 1
        except Exception as e:
            fail += 1; print('LỖI', key, v['text'], e, file=sys.stderr)
    if done and done % 50 == 0: print('đã tạo', done, flush=True)
print('Xong. Đã tạo', done, 'file; lỗi', fail)
