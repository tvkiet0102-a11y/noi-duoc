exec(open('tools/e2e.py').read().split("with sync_playwright")[0])
with sync_playwright() as p:
    b=p.chromium.launch(); ctx=b.new_context(viewport={'width':390,'height':780}); page=ctx.new_page()
    page.on('console', lambda m: errs.append(m.text) if m.type=='error' else None)
    page.on('pageerror', lambda e: errs.append('PAGEERR '+str(e)))
    page.goto(URL+'#/lesson/0.1.1'); page.wait_for_timeout(200)
    # advance to first choose step (step 4)
    for i in range(3):
        page.locator('#p-primary').click(); page.wait_for_timeout(80)
        if page.locator('.opt').count(): break
    # gist: wrong answer first
    n=page.locator('.opt').count()
    ok_clicked=False
    for i in range(n):
        if page.locator('.opt').nth(i).is_disabled(): continue
        page.locator('.opt').nth(i).click(); page.locator('#p-primary').click(); page.wait_for_timeout(50)
        if page.locator('.fb.no').count():
            print('wrong feedback:',page.inner_text('.fb')[:90].replace('\n',' | ')); page.screenshot(path='/tmp/shots/wrong.png'); break
    print('primary after wrong:',page.inner_text('#p-primary'))
    # exit and resume
    step=page.inner_text('#p-step'); page.locator('#p-exit').click(); page.wait_for_timeout(150)
    print('exit ->',page.url.split('#')[1])
    page.goto(URL+'#/home'); page.wait_for_timeout(150)
    print('home primary:',page.inner_text('.hero .btn.primary'))
    page.click('.hero .btn.primary'); page.wait_for_timeout(150)
    print('resumed at',page.inner_text('#p-step'),'was',step)
    # audio check: audio buttons present, no autoplay
    print('audio elems playing?',page.evaluate("typeof Audio"))
    page.goto(URL+'#/path/3.1'); page.wait_for_timeout(100); print('plan chapter buttons:',page.locator('#app a.btn.primary').count(), page.inner_text('.notice')[:60])
    # speak panel notice
    page.evaluate("localStorage.clear()")
    page.goto(URL+'#/lesson/0.1.1'); page.reload(); page.wait_for_timeout(200)
    page.goto(URL+'#/lesson/0.1.2'); page.wait_for_timeout(200)
    log=[]
    for i in range(30):
        if page.locator('.notice strong').count(): print('speak notice:',page.inner_text('.notice strong')); break
        # quick advance
        if page.locator('#p-primary').is_disabled():
            for j in range(page.locator('.opt').count()):
                if page.locator('.opt').nth(j).is_disabled(): continue
                page.locator('.opt').nth(j).click(); page.locator('#p-primary').click()
                if page.locator('.opt.ok').count(): break
            if page.locator('#p-skip').is_visible() and page.locator('#p-primary').is_disabled(): page.locator('#p-skip').click()
        else: page.locator('#p-primary').click()
        page.wait_for_timeout(50)
    page.screenshot(path='/tmp/shots/speak.png')
    # SRS: learn lesson then simulate days
    page.goto(URL+'#/lesson/0.1.1'); 
    log=drive(page,40)
    page.goto(URL+'#/review'); page.wait_for_timeout(150); print('due now:',page.inner_text('.duecard')[:80].replace('\n',' '))
    page.goto(URL+'#/progress'); page.click('#day-plus'); page.wait_for_timeout(200)
    page.goto(URL+'#/review'); page.wait_for_timeout(150); print('due +1d:',page.inner_text('.duecard')[:80].replace('\n',' '))
    page.screenshot(path='/tmp/shots/review_due.png')
    page.goto(URL+'#/review/start'); page.wait_for_timeout(200); page.screenshot(path='/tmp/shots/review_q.png')
    lg=drive(page,30); print(lg[:6], page.inner_text('#stage')[:100].replace('\n',' '))
    page.screenshot(path='/tmp/shots/review_end.png')
    st=page.evaluate("JSON.parse(localStorage.getItem('noiduoc.proto.v1')).items"); print({k:(v['box'],v['due']) for k,v in list(st.items())[:5]})
    # reset flow
    page.goto(URL+'#/progress'); page.click('#reset1'); page.click('#reset2'); page.wait_for_timeout(200)
    print('after reset:',page.evaluate("JSON.parse(localStorage.getItem('noiduoc.proto.v1')).items"), page.url.split('#')[1])
    # dark + desktop
    page.set_viewport_size({'width':1280,'height':800})
    page.evaluate("var s=JSON.parse(localStorage.getItem('noiduoc.proto.v1'));s.theme='dark';localStorage.setItem('noiduoc.proto.v1',JSON.stringify(s))")
    page.goto(URL+'#/home'); page.reload(); page.wait_for_timeout(200); page.screenshot(path='/tmp/shots/home_dark_desktop.png')
    page.goto(URL+'#/path'); page.wait_for_timeout(150); page.screenshot(path='/tmp/shots/path_dark_desktop.png')
    # horizontal overflow check on mobile for each route
    page.set_viewport_size({'width':360,'height':740})
    for h in ['home','path','path/0.1','path/3.1','vocab','review','progress','lesson/0.1.1','task/0.1']:
        page.goto(URL+'#/'+h); page.wait_for_timeout(120)
        ov=page.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
        if ov>0: print('OVERFLOW',h,ov)
    print('ERRS',errs); b.close()
