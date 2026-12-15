"""Kiểm thử thẻ tra cứu: nhịp đọc đúng nhịp, "Nghe cả từ" ưu tiên Kokoro khi có file, nhịp lệch IPA không đọc riêng,
thẻ nằm trong màn hình, không có API micro. Chạy: node build/build.js && python3 tools/e2e_card.py"""
import os, sys
from playwright.sync_api import sync_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
URL = 'file://' + ROOT + '/index.html'
STUB = """(function(){window.__sp=[];window.__au=[];var ss=window.speechSynthesis,cur=null;
ss.getVoices=function(){return [{lang:'en-US',name:'Stub'}]};
ss.speak=function(u){window.__sp.push([u.text,u.rate,u.lang]);cur=u;setTimeout(function(){if(cur===u){u.onstart&&u.onstart();setTimeout(function(){if(cur===u){cur=null;u.onend&&u.onend()}},300)}},10)};
ss.cancel=function(){if(cur){var u=cur;cur=null;u.onerror&&u.onerror({error:'canceled'})}};
Object.defineProperty(ss,'speaking',{get:function(){return !!cur}});
var P=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){window.__au.push(this.currentSrc||this.src);return Promise.resolve()};return 1})()"""
fails = []
def check(name, cond, info=''):
    print(('OK   ' if cond else 'FAIL ') + name, info if not cond else '')
    if not cond: fails.append(name)
def open_word(pg, w):
    pg.evaluate("Lookup.close(false)")
    pg.evaluate("""(w)=>{var p=document.querySelector('.bubble p');var s=document.createElement('span');s.className='w';s.setAttribute('role','button');s.setAttribute('tabindex','0');s.setAttribute('data-w',w);s.textContent=w;p.appendChild(document.createTextNode(' '));p.appendChild(s);s.click()}""", w)
    pg.wait_for_timeout(120)
def inside(pg):
    r = pg.evaluate("(function(){var c=document.getElementById('lk').getBoundingClientRect();return [c.left,c.top,c.right,c.bottom,innerWidth,innerHeight]})()")
    return r[0] >= -0.5 and r[1] >= -0.5 and r[2] <= r[4] + 0.5 and r[3] <= r[5] + 0.5, r
def run(vw, vh, mobile):
    tag = 'mobile' if mobile else 'desktop'
    with sync_playwright() as p:
        b = p.chromium.launch(); ctx = b.new_context(viewport={'width': vw, 'height': vh}, has_touch=mobile, is_mobile=mobile); pg = ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(URL + '#/lesson/0.1.1'); pg.wait_for_timeout(200); pg.evaluate(STUB); pg.click('#p-primary'); pg.wait_for_timeout(100)
        for w in ['Monday', 'different', 'family', 'university', "isn't", 'good', 'zzzxq']:
            open_word(pg, w); ok, r = inside(pg); check(tag + ' thẻ nằm trong màn hình: ' + w, ok, r)
            ov = pg.evaluate("(function(){var bs=Array.from(document.querySelectorAll('#lk .syl')).map(function(x){return x.getBoundingClientRect()});var n=0;for(var i=0;i<bs.length;i++)for(var j=i+1;j<bs.length;j++){var a=bs[i],c=bs[j];if(a.left<c.right-1&&c.left<a.right-1&&a.top<c.bottom-1&&c.top<a.bottom-1)n++}return n})()")
            check(tag + ' các nhịp không chồng nhau: ' + w, ov == 0)
        # bấm nhịp đọc đúng nhịp đó
        open_word(pg, 'Monday'); pg.evaluate('window.__sp=[]')
        sy = pg.evaluate("Array.from(document.querySelectorAll('#lk button.syl')).map(function(b){return b.dataset.say})")
        pg.click('#lk button.syl >> nth=1'); pg.wait_for_timeout(60)
        check(tag + ' bấm nhịp 2 chỉ đọc nhịp 2', pg.evaluate('window.__sp.map(function(x){return x[0]})') == [sy[1]], pg.evaluate('window.__sp'))
        pg.wait_for_timeout(450)
        # từ có file Kokoro: Nghe cả từ phát file, không đọc bằng bộ đọc
        open_word(pg, 'Monday'); pg.evaluate('window.__sp=[];window.__au=[]')
        k = pg.evaluate("document.querySelector('#lk [data-kokoro]')&&document.querySelector('#lk [data-kokoro]').dataset.kokoro")
        check(tag + ' Monday có nút Kokoro', bool(k), k)
        pg.click('#lk .lk-listen'); pg.wait_for_timeout(150)
        check(tag + ' Nghe cả từ phát file Kokoro', any('assets/pron/en-US/monday/word' in a for a in pg.evaluate('window.__au')) and pg.evaluate('window.__sp.length') == 0, (pg.evaluate('window.__au'), pg.evaluate('window.__sp')))
        # từ chưa có file Kokoro: đọc cả từ bằng bộ đọc
        open_word(pg, 'london'); pg.evaluate('window.__sp=[];window.__au=[]')
        check(tag + ' london không có nút Kokoro', pg.locator('#lk [data-kokoro]').count() == 0)
        pg.click('#lk [data-whole]'); pg.wait_for_timeout(100)
        check(tag + ' london đọc cả từ bằng bộ đọc', pg.evaluate('window.__sp.length') == 1 and pg.evaluate('window.__au.length') == 0)
        # nhịp bị cờ lệch IPA: không có nút riêng, có thông báo
        open_word(pg, 'london'); n_btn = pg.locator('#lk button.syl').count(); n_static = pg.locator('#lk .syl.static').count()
        check(tag + ' london: nhịp "don" (say lệch /ə/) không bấm được', n_btn == 1 and n_static == 1, (n_btn, n_static))
        open_word(pg, 'different'); check(tag + ' different: nhịp 2 "rent" không bấm được, nhịp 1 bấm được', pg.locator('#lk button.syl').count() == 1 and pg.locator('#lk .syl.static').count() == 1)
        txt = pg.inner_text('#lk')
        check(tag + ' different: hướng dẫn nói rõ phần nét đứt dùng Nghe cả từ', 'chưa có âm riêng' in txt and 'Nghe cả từ' in txt)
        # thiết kế mới: không còn "Hướng dẫn thêm", có mục "Hướng dẫn phát âm", nút Nghe cả từ là button đủ lớn
        open_word(pg, 'Monday'); txt = pg.inner_text('#lk')
        check(tag + ' không còn "Hướng dẫn thêm"', 'Hướng dẫn thêm' not in txt and pg.locator('#lk details').count() == 0)
        check(tag + ' có mục "Hướng dẫn phát âm" ngắn', 'Hướng dẫn phát âm' in txt and 'Nhấn vào từng phần để nghe cách phát âm.' in txt)
        bb = pg.evaluate("(function(){var b=document.querySelector('#lk button.lk-listen');if(!b)return null;var r=b.getBoundingClientRect();return [r.width,r.height,b.tagName]})()")
        check(tag + ' nút Nghe cả từ là button, cao >= 48px, rộng >= 120px', bb and bb[2] == 'BUTTON' and bb[1] >= 48 and bb[0] >= 120, bb)
        sb = pg.evaluate("Array.from(document.querySelectorAll('#lk button.syl')).map(function(b){var r=b.getBoundingClientRect();return Math.min(r.width,r.height)})")
        check(tag + ' mỗi phần bấm được >= 44px', sb and min(sb) >= 44, sb)
        pg.click('#lk button.syl >> nth=0'); pg.wait_for_timeout(60)
        st = pg.evaluate("(function(){var b=document.querySelector('#lk button.syl.speaking');if(!b)return null;return [b.getAttribute('aria-pressed'),getComputedStyle(b.querySelector('.syl-now')).display]})()")
        check(tag + ' phần đang đọc: aria-pressed và nhãn "Đang đọc" hiện ra (không chỉ đổi màu)', st == ['true', 'block'], st)
        pg.wait_for_timeout(450)
        open_word(pg, 'london'); pg.click('#lk button.lk-listen'); pg.wait_for_timeout(60)
        st = pg.evaluate("(function(){var b=document.querySelector('#lk button.lk-listen');return [b.getAttribute('aria-pressed'),getComputedStyle(b.querySelector('.lk-l-on')).display]})()")
        check(tag + ' nút Nghe cả từ đang phát: aria-pressed và nhãn "nhấn để dừng"', st[0] == 'true' and st[1] != 'none', st)
        pg.wait_for_timeout(450)
        # từ không có trong dữ liệu
        open_word(pg, 'zzzxq'); t = pg.inner_text('#lk'); check(tag + ' từ lạ: không đoán nghĩa/chia nhịp', 'chưa có hướng dẫn phát âm chi tiết' in t.lower() and pg.locator('#lk .syl').count() == 0)
        # không có API micro / nhận diện
        used = pg.evaluate("(function(){var s=document.documentElement.outerHTML;return /SpeechRecognition|MediaRecorder|getUserMedia/.test(s)})()")
        check(tag + ' không dùng micro/nhận diện giọng nói', not used)
        check(tag + ' không có lỗi JS', not errs, errs)
        # UI không nêu tên công nghệ tạo giọng
        txt = pg.evaluate("document.body.innerText"); check(tag + ' không hiện tên công nghệ giọng', not any(x in txt for x in ['Kokoro', 'SpeechSynthesis', 'Web Speech']))
        b.close()
run(1280, 800, False); run(390, 780, True)
print('FAIL:', fails if fails else 'không có'); sys.exit(1 if fails else 0)
