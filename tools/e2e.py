import sys, json
from playwright.sync_api import sync_playwright
import os; URL='file://' + os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'index.html'))
errs=[]
def drive(page, maxsteps=60):
    log=[]
    for _ in range(maxsteps):
        page.wait_for_timeout(60)
        prim=page.locator('#p-primary')
        if not prim.count() or not prim.is_visible(): break
        label=prim.inner_text()
        step=page.inner_text('#p-step') if page.locator('#p-step').count() else ''
        log.append(step+' | '+label)
        if prim.is_disabled():
            # try to resolve exercise
            if page.locator('.opt:not([disabled])').count():
                n=page.locator('.opt').count()
                for i in range(n):
                    o=page.locator('.opt').nth(i)
                    if o.is_disabled(): continue
                    o.click(); page.locator('#p-primary').click(); page.wait_for_timeout(40)
                    if page.locator('.fb.ok').count() or page.locator('.opt.ok').count(): break
                    # mid option in task: pick keep
                continue
            if page.locator('.rate button').count():
                page.locator('.rate button').first.click(); continue
            if page.locator('.mcell').count():
                # match
                L=page.locator('[data-side=l] .mcell'); R=page.locator('[data-side=r] .mcell')
                for i in range(L.count()):
                    L.nth(i).click()
                    for j in range(R.count()):
                        if R.nth(j).is_disabled(): continue
                        R.nth(j).click()
                        if L.nth(i).is_disabled(): break
                continue
            if page.locator('#p-skip').is_visible():
                page.locator('#p-skip').click(); continue
            break
        else:
            prim.click()
            # after check on typed/produce/order etc continue loop
    return log
with sync_playwright() as p:
    b=p.chromium.launch()
    ctx=b.new_context(viewport={'width':390,'height':780})
    page=ctx.new_page()
    page.on('console', lambda m: errs.append(m.text) if m.type=='error' else None)
    page.on('pageerror', lambda e: errs.append('PAGEERR '+str(e)))
    page.goto(URL); page.wait_for_timeout(300)
    page.screenshot(path='/tmp/shots/home_m.png')
    for h in ['path','path/0.1','path/2.1','vocab','review','progress']:
        page.goto(URL+'#/'+h); page.wait_for_timeout(200); page.screenshot(path='/tmp/shots/%s_m.png'%h.replace('/','_'))
    page.goto(URL+'#/lesson/0.1.1'); page.wait_for_timeout(200)
    page.screenshot(path='/tmp/shots/lesson_intro.png')
    log=drive(page)
    print('\n'.join(log[-30:]))
    page.screenshot(path='/tmp/shots/lesson_end.png')
    print('ERRS',errs)
    b.close()
