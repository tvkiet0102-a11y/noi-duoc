# Kiểm tra: hình thiếu hiện thẻ dự phòng gọn (tỉ lệ 4:3, có tên truy cập), nút nghĩa có icon và nhãn chữ, không lỗi console.
from playwright.sync_api import sync_playwright
import os; URL='file://' + os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'index.html')); errs=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for tag,vw in [('desktop',1100),('mobile',360)]:
        pg=b.new_page(viewport={'width':vw,'height':700}); pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.goto(URL+'#/home'); pg.wait_for_timeout(200)
        r=pg.evaluate("""()=>{var d=document.createElement('div');d.style.cssText='display:flex;gap:8px;flex-wrap:wrap;align-items:flex-start';d.innerHTML=['big','small','thumb','card','scene'].map(c=>UI.figure('khong_co',c)).join('');document.body.appendChild(d);
          return Array.from(d.querySelectorAll('figure')).map(f=>{var r=f.firstChild.getBoundingClientRect();return {ratio:+(r.width/r.height).toFixed(2),label:f.getAttribute('aria-label')}})}""")
        assert all(1.25<x['ratio']<1.42 for x in r), r
        assert all(x['label'] for x in r); print(tag,'fallback ok',[x['ratio'] for x in r])
        assert pg.evaluate("UI.figure('','big')")=='' and pg.evaluate("UI.figure(null)")==''
        pg.goto(URL+'#/lesson/0.1.1'); pg.wait_for_timeout(200); pg.click('#p-primary'); pg.wait_for_timeout(150)
        assert pg.evaluate("(()=>{var b=document.getElementById('tr-btn');return !!b.querySelector('svg[aria-hidden=true]')&&b.innerText.trim().length>5})()")
        pg.click('#tr-btn'); assert pg.inner_text('#tr-btn').strip()=='Ẩn nghĩa tiếng Việt'
        pg.close()
    b.close()
print('ERRS',errs)
