"""Kiểm tra bố cục: không tràn ngang ở mobile/desktop trên mọi chương, trang chủ, lộ trình, từ vựng, ôn tập, tiến độ.
Chạy: node build/build.js && python3 tools/e2e_layout.py [--shots thư_mục]"""
import sys, os
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'e2e.py')).read().split("with sync_playwright")[0])
shots = sys.argv[sys.argv.index('--shots') + 1] if '--shots' in sys.argv else None
if shots: os.makedirs(shots, exist_ok=True)
bad = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for name, vp in [('mobile', {'width': 360, 'height': 740}), ('desktop', {'width': 1280, 'height': 800})]:
        ctx = b.new_context(viewport=vp); page = ctx.new_page()
        page.on('pageerror', lambda e: errs.append('PAGEERR ' + str(e)))
        page.goto(URL); chs = page.evaluate("Object.keys(CONTENT)")
        routes = ['#/', '#/path', '#/vocab', '#/review', '#/progress'] + ['#/chapter/' + c for c in chs] + ['#/lesson/%s.%d' % (c, i) for c in chs[::5] for i in (1, 3, 5)] + ['#/task/' + c for c in chs[::5]]
        for r in routes:
            page.goto(URL + r); page.wait_for_timeout(120)
            w = page.evaluate("[document.documentElement.scrollWidth, window.innerWidth]")
            if w[0] > w[1] + 1: bad.append((name, r, w))
        if shots:
            for r in ['#/path', '#/chapter/5.5', '#/lesson/4.2.2', '#/task/5.4']:
                page.goto(URL + r); page.wait_for_timeout(200); page.screenshot(path=os.path.join(shots, name + '_' + r.strip('#/').replace('/', '_') + '.png'))
        ctx.close()
    b.close()
print('TRÀN NGANG', bad); print('ERRS', errs)
sys.exit(1 if bad or errs else 0)
