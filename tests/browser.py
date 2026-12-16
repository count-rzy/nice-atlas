"""Run from repository root with the local static server running."""
import os
from playwright.sync_api import sync_playwright

url = os.getenv('ATLAS_URL','http://127.0.0.1:8012/')
errors = []

def layout():
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert page.evaluate('!paper.open || paper.scrollWidth<=paper.clientWidth')
    if os.getenv('AXE') and width==1440:
        page.add_script_tag(path=os.environ['AXE'])
        print('axe',page.evaluate('''async()=> (await axe.run()).violations.map(v=>[v.id,v.nodes.length,v.nodes[0].target])'''))

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME','/usr/bin/chromium'))
    for width in (1440,360,390,768):
        page=browser.new_page(viewport=dict(width=width,height=850),has_touch=width<800,
                              is_mobile=width<800,reduced_motion='reduce')
        page.set_default_timeout(3200)
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
        page.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
        page.goto(url)
        click=page.tap if width<800 else page.click
        layout()
        assert page.evaluate('[metricContinents.textContent,metricRegions.textContent,metricCountries.textContent]')==['03','12','55']
        assert page.evaluate('''[...owner.keys()].every(id=>CAPITALS[id]&&COUNTRIES[id]&&MAP_DATA.some(f=>f.id===id))''')
        for key in ['europe','asia','america']:
            click('button[data-continent='+key+']')
            layout()
            click('.selection-item')
            click('.selection-item')
            page.wait_for_selector('#detail')
            assert page.evaluate('detail.contains(document.activeElement)')
            click('#detailClose')
            if key!='america':
                click('#backButton')
                click('#homeButton')
        click('.selection-item >> nth=1')
        page.wait_for_selector('dialog[open]')
        assert page.is_hidden('#skip')
        assert page.evaluate('paper.contains(document.activeElement)')
        layout()
        assert page.evaluate('''[...land.children].length===50 && [...land.children].every(p=>{
           const b=p.getBBox();return b.width>1&&b.x>=-45&&b.y>=0&&b.x+b.width<=1045&&b.y+b.height<=660
        })''')
        if os.getenv('SHOTS'):
            page.set_viewport_size(dict(width=width,height=1800))
            page.locator('#sheet').screenshot(path=f'/tmp/atlas-{width}.png')
            page.set_viewport_size(dict(width=width,height=850))
        page.focus('#land path')
        page.keyboard.press('ArrowRight')
        page.keyboard.press('Enter')
        assert 'Alaska' in page.inner_text('#subject')
        page.keyboard.press('Escape')
        click('#land [aria-label=Colorado]')
        assert 'Colorado' in page.inner_text('#subject')
        click('#resetPaper')
        page.go_back()
        assert 'Colorado' in page.inner_text('#subject')
        page.go_forward()
        assert page.input_value('#directory')==''
        for code in page.evaluate('codes'):
            page.select_option('#directory',code)
            assert page.evaluate('''()=>{const s=states[codes.indexOf(choice)];return subject.textContent.includes(s.name)&&line.textContent.includes(s.capital)&&!line.textContent.includes("undefined")&&land.querySelector('[aria-pressed=true]').ariaLabel===s.name}''')
        for i in range(3):
            click(f'#roads button >> nth={i}')
            assert page.evaluate('trace.querySelectorAll("path,circle").length')==[7,4,4][i]
            assert page.evaluate('trace.getBBox().height>10')
            assert page.evaluate('paper.scrollWidth<=paper.clientWidth')
        click('#exitPaper')
        assert page.evaluate('state.continent==="america" && state.region===0')
        page.go_back()
        assert page.is_visible('dialog')
        click('#paperHome')
        assert page.is_visible('.directions')
        if width==1440:
            page.emulate_media(reduced_motion='no-preference')
            click('button[data-continent=america]')
            click('.selection-item')
            click('.selection-item >> nth=1')
            click('#skip')
            assert not page.evaluate('sheet.classList.contains("opening")')
        print(width,'OK',page.evaluate('performance.getEntriesByType("navigation")[0].loadEventEnd'))
        page.close()
    assert not errors,errors
