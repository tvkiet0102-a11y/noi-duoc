from playwright.sync_api import sync_playwright
import os; URL='file://' + os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'index.html'))
errs=[]
def run(vw,vh,mobile,tag):
    with sync_playwright() as p:
        b=p.chromium.launch(); ctx=b.new_context(viewport={'width':vw,'height':vh},has_touch=mobile,is_mobile=mobile); pg=ctx.new_page()
        pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
        pg.goto(URL+'#/art'); pg.wait_for_timeout(500)
        pg.evaluate("document.querySelectorAll('details.artch').forEach(d=>d.open=true)")
        info=pg.evaluate("""()=>({figs:document.querySelectorAll('.gal figure').length,noalt:Array.from(document.querySelectorAll('figure.pic')).filter(f=>!(f.getAttribute('aria-label')||'').trim()).length,generic:Array.from(document.querySelectorAll('figure.pic')).filter(f=>f.getAttribute('aria-label')==='Hình minh họa').length,text:document.querySelectorAll('#app svg text').length,hscroll:document.documentElement.scrollWidth-document.documentElement.clientWidth,cast:document.querySelectorAll('.castcard').length,icons:document.querySelectorAll('.icons li').length})""")
        print(tag,info)
        pg.evaluate("document.querySelectorAll('details.artch').forEach((d,i)=>d.open=i==0)")
        pg.screenshot(path='/tmp/shots/art_%s.png'%tag,full_page=True)
        b.close()
run(1100,800,False,'desktop'); run(360,740,True,'mobile'); print('ERRS',errs)
