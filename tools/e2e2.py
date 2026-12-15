import re, json
exec(open('tools/e2e.py').read().split("with sync_playwright")[0])
CH=['0.1','0.2','0.3','0.4','0.5','1.1','1.2']
with sync_playwright() as p:
    b=p.chromium.launch(); ctx=b.new_context(viewport={'width':390,'height':780}); page=ctx.new_page()
    page.on('console', lambda m: errs.append(m.text) if m.type=='error' else None)
    page.on('pageerror', lambda e: errs.append('PAGEERR '+str(e)))
    page.goto(URL); 
    for c in CH:
        page.goto(URL+'#/lesson/%s.1'%c); page.wait_for_timeout(150)
        log=drive(page,400)
        print(c,'lessons ended at', page.url.split('#')[1], 'steps',len(log))
        page.goto(URL+'#/task/'+c); page.wait_for_timeout(150)
        log=drive(page,80)
        print(c,'task last:',log[-3:], page.url.split('#')[1])
        page.screenshot(path='/tmp/shots/task_%s.png'%c)
    st=page.evaluate("JSON.parse(localStorage.getItem('noiduoc.proto.v1'))")
    print('lessons done',sum(1 for v in st['lessons'].values() if v['done']),'items',len(st['items']),'tasks',{k:len(v['runs']) for k,v in st['tasks'].items()})
    print('ERRS',errs)
    page.goto(URL+'#/progress'); page.wait_for_timeout(200); page.screenshot(path='/tmp/shots/progress_full.png',full_page=True)
    page.goto(URL+'#/vocab'); page.wait_for_timeout(200); page.screenshot(path='/tmp/shots/vocab_full.png',full_page=True)
    page.goto(URL+'#/review'); page.wait_for_timeout(200); page.screenshot(path='/tmp/shots/review_full.png',full_page=True)
    b.close()
