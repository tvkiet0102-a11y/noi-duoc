"""Chạy thử toàn bộ bài và nhiệm vụ của các chương chỉ định (mặc định: mọi chương có nội dung).
Chạy: node build/build.js && python3 tools/e2e_chapters.py 1.3 1.4"""
import sys, os
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'e2e.py')).read().split("with sync_playwright")[0])
CH = sys.argv[1:]
with sync_playwright() as p:
    b = p.chromium.launch(); ctx = b.new_context(viewport={'width': 390, 'height': 780}); page = ctx.new_page()
    page.add_init_script("window.__W={};new MutationObserver(function(){document.querySelectorAll('.w[data-w]').forEach(function(e){window.__W[e.getAttribute('data-w').toLowerCase().replace(/’/g,\"'\")]=1})}).observe(document,{subtree:true,childList:true})")
    page.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    page.on('pageerror', lambda e: errs.append('PAGEERR ' + str(e)))
    page.goto(URL)
    if not CH: CH = page.evaluate("Object.keys(CONTENT)")
    for c in CH:
        page.goto(URL + '#/lesson/%s.1' % c); page.wait_for_timeout(150)
        log = drive(page, 500)
        done = page.evaluate("JSON.parse(localStorage.getItem('noiduoc.proto.v1')).lessons")
        n = sum(1 for k, v in done.items() if k.startswith(c + '.') and v.get('done'))
        page.goto(URL + '#/task/' + c); page.wait_for_timeout(150)
        tl = drive(page, 100)
        runs = page.evaluate("(JSON.parse(localStorage.getItem('noiduoc.proto.v1')).tasks['%s']||{runs:[]}).runs.length" % c)
        print(c, 'bài xong', n, '/5', 'steps', len(log), '| nhiệm vụ', runs, 'lần', '| cuối:', tl[-1:] , page.url.split('#')[1])
    import os, json
    if os.environ.get('DUMP_WORDS'): json.dump(sorted(page.evaluate('Object.keys(window.__W)')), open(os.environ['DUMP_WORDS'], 'w'))
    print('ERRS', errs); b.close()
    sys.exit(1 if errs else 0)
