import { spawn } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile, mkdir } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const profile = await mkdtemp(path.join(os.tmpdir(), 'nice-atlas-browser-'));
const browser = spawn(edge, [
  '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
  '--remote-debugging-port=0', `--user-data-dir=${profile}`, pathToFileURL(path.resolve('index.html')).href,
], { stdio:'ignore', windowsHide:true });

let socket;
try {
  let port;
  for (let attempt=0; attempt<100 && !port; attempt++) {
    try { port = Number((await readFile(path.join(profile, 'DevToolsActivePort'), 'utf8')).split(/\r?\n/)[0]); }
    catch { await new Promise(resolve => setTimeout(resolve, 100)); }
  }
  if (!port) throw new Error('Edge remote debugging endpoint did not start');
  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const pageTarget = targets.find(target => target.type === 'page');
  if (!pageTarget) throw new Error('Edge page target was not created');
  socket = new WebSocket(pageTarget.webSocketDebuggerUrl);
  await new Promise((resolve,reject) => { socket.addEventListener('open',resolve,{once:true}); socket.addEventListener('error',reject,{once:true}); });
  let nextId=0;
  const pending=new Map();
  const errors=[];
  socket.addEventListener('message',event => {
    const message=JSON.parse(event.data.toString());
    if (message.id) { const pair=pending.get(message.id); if (pair) { pending.delete(message.id); message.error ? pair.reject(new Error(message.error.message)) : pair.resolve(message.result); } return; }
    if (message.method==='Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.text);
    if (message.method==='Runtime.consoleAPICalled' && message.params.type==='error') errors.push(message.params.args.map(arg=>arg.value || arg.description || '').join(' '));
    if (message.method==='Network.loadingFailed') errors.push(`${message.params.errorText} ${message.params.requestId}`);
    if (message.method==='Network.responseReceived' && (message.params.response.status || 0)>=400) errors.push(`${message.params.response.status} ${message.params.response.url}`);
  });
  const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++nextId;pending.set(id,{resolve,reject});socket.send(JSON.stringify({id,method,params}));});
  const evaluate=async expression=>{
    const result=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});
    if(result.exceptionDetails) throw new Error(result.exceptionDetails.text);
    return result.result.value;
  };
  await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
  await send('Page.setLifecycleEventsEnabled',{enabled:true});
  await send('Page.navigate',{url:pathToFileURL(path.resolve('index.html')).href});
  let ready=false;
  for(let attempt=0;attempt<100&&!ready;attempt++){
    try { ready=await evaluate(`typeof REGIONS==='object'&&typeof COUNTRIES==='object'`); }
    catch {}
    if(!ready) await new Promise(resolve=>setTimeout(resolve,100));
  }
  if(!ready) throw new Error('Atlas scripts did not finish loading in Edge');
  if (process.env.ATLAS_VIEWPORT_MATRIX) {
    await mkdir('tests/screenshots', {recursive:true});
    const sizes=[[1365,600],[1365,768],[1440,900],[1920,1080],[768,1024],[390,844],[360,740]];
    let checked=0;
    for(const [physicalWidth,physicalHeight] of sizes) for(const zoom of [.8,1,1.1,1.25,1.5,2]) {
      if(process.env.ATLAS_MATRIX_START && sizes.indexOf(sizes.find(size=>size[0]===physicalWidth&&size[1]===physicalHeight))*6+[.8,1,1.1,1.25,1.5,2].indexOf(zoom)<Number(process.env.ATLAS_MATRIX_START)) continue;
      const width=Math.round(physicalWidth/zoom),height=Math.round(physicalHeight/zoom);
      await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:zoom,mobile:false});
      await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
      const result=await evaluate(`(async()=>{
        closeDetail(true);if(paper.open) paper.close();
        const assert=(ok,message)=>{if(!ok)throw Error(message)};
        const fits=()=>assert(document.documentElement.scrollWidth<=innerWidth+1,'page horizontal overflow');
        state.continent=null;state.region=null;goBack();fits();
        for(const continent of ['europe','asia','america']){
          chooseContinent(continent);fits();
          for(let r=0;r<REGIONS[continent].length;r++){
            chooseRegion(r);fits();
            const heading=document.querySelector('.intro-content').getBoundingClientRect();
            const list=selection.getBoundingClientRect();
            assert(list.top>=heading.bottom-1,'selection overlaps heading');
            for(const id of REGIONS[continent][r].ids){
              if(!['MEX','DOM','TTO','GEO','ARM','JPN'].includes(id))continue;
              showCountry(id);
              await Promise.all([detailFlag,detailCoat].map(img=>img.decode()));
              await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
              const card=detail.querySelector('.detail-card');
              assert(card.scrollWidth<=card.clientWidth+1,'card horizontal overflow '+id);
              const content=detail.querySelector('.detail-content');
              content.scrollTop=content.scrollHeight;
              card.scrollTop=card.scrollHeight;
              const next=nextCountry.getBoundingClientRect();
              assert(next.bottom<=innerHeight+1&&next.top>=0,'next button unreachable '+id+' '+JSON.stringify({top:next.top,bottom:next.bottom,height:innerHeight,scroll:card.scrollTop,max:card.scrollHeight,client:card.clientHeight}));
              const close=detailClose.getBoundingClientRect();
              assert(close.top>=0&&close.bottom<=innerHeight,'close inaccessible '+id);
              closeDetail(true);
            }
          }
        }
        state.continent='america';state.region=0;renderList();showCountry('MEX');
        detailFact.textContent+=' '.repeat(1)+detailFact.textContent.repeat(10);
        const content=detail.querySelector('.detail-content'),card=detail.querySelector('.detail-card');
        content.scrollTop=content.scrollHeight;card.scrollTop=card.scrollHeight;
        assert(nextCountry.getBoundingClientRect().bottom<=innerHeight+1,'long text next inaccessible');
        closeDetail(true);showCountry('USA');
        assert(paper.open,'paper did not open');
        for(const code of codes){directory.value=code;directory.dispatchEvent(new Event('change'));}
        for(const button of document.querySelectorAll('#roads button'))button.click();
        paper.scrollTop=paper.scrollHeight;
        assert(paper.scrollWidth<=paper.clientWidth+1,'paper overflow');
        const exit=document.querySelector('#exitPaper').getBoundingClientRect();
        assert(exit.top>=0&&exit.bottom<=innerHeight,'paper exit inaccessible');
        document.querySelector('#exitPaper').click();
        state.continent='america';state.region=0;renderList();showCountry('MEX');
        await new Promise(resolve=>setTimeout(resolve,50));
        return 'PASS';
      })()`);
      if(physicalWidth===1365&&physicalHeight===600&&[1,1.25].includes(zoom)) {
        const screenshot=await send('Page.captureScreenshot',{format:'png'});
        await writeFile(`tests/screenshots/mexico-1365x600-${zoom*100}-equivalent.png`,Buffer.from(screenshot.data,'base64'));
      }
      await evaluate('closeDetail(true)');
      console.log(`${physicalWidth}x${physicalHeight} @ ${zoom*100}% CSS viewport equivalent: ${result}`);
      checked++;
    }
    console.log(`Viewport matrix: ${checked} configurations PASS (CSS viewport equivalents, not native browser zoom)`);
  }
  if(process.env.SHOWCASE){
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    for(const [w,h] of [[1365,600],[1366,768],[1440,900],[1920,1080],[768,1024],[390,844],[360,740]]) for(const z of [1,1.25,1.5]){
      await send('Emulation.setDeviceMetricsOverride',{width:Math.round(w/z),height:Math.round(h/z),deviceScaleFactor:z,mobile:false});
      const failures=await evaluate(`(()=>{
        const bad=[];
        if(state.continent){state.region=null;goBack()}
        const check=()=>{
          const area=worldMap.getBoundingClientRect();
          if(document.documentElement.scrollWidth>innerWidth||area.width<100||area.height<100) bad.push(['layout',innerWidth,area.width,area.height]);
          for(const p of document.querySelectorAll('.country-path.is-target,.capital-marker.is-visible rect')){
            const b=p.getBoundingClientRect();
            if(b.left<area.left-1||b.right>area.right+1||b.top<area.top-1||b.bottom>area.bottom+1)bad.push(p.dataset.id||p.parentNode.dataset.id);
          }
        };
        check();
        for(const c of Object.keys(REGIONS)){
          chooseContinent(c);check();
          REGIONS[c].forEach((r,i)=>{chooseRegion(i);check()});
        }
        chooseContinent('america');
        chooseRegion(0);
        showCountry('USA');
        directory.value='CO';
        directory.dispatchEvent(new Event('change'));
        if(!subject.textContent.includes('Colorado')) bad.push('Colorado');
        for(const button of document.querySelectorAll('#roads button')){
          button.click();
          if(!trace.childElementCount || paper.scrollWidth>paper.clientWidth+1) bad.push('route');
        }
        document.getElementById('exitPaper').click();
        chooseContinent('america');
        return bad;
      })()`);
      console.log(w,h,z,JSON.stringify(failures));
      if(failures.length) throw Error('Map bounds failed');
      if(z===1 && [1365,390].includes(w)){
        await evaluate("document.querySelector('.map-area').scrollIntoView({behavior:'instant'})");
        await writeFile('tests/screenshots/atlas-'+w+'.png',Buffer.from((await send('Page.captureScreenshot')).data,'base64'));
      }
    }
    await evaluate("chooseContinent('europe');chooseRegion(0);document.querySelector('.heritage-link').click()");
    if(!await evaluate("artsakhViewer.open && artsakhViewer.contains(document.activeElement) && artsakhMap.complete")) throw Error('Historical map viewer or focus');
    await evaluate("artsakhZoomIn.click();artsakhViewport.focus();artsakhViewport.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}))");
    if(!await evaluate("artsakhZoom>1 && artsakhX<0")) throw Error('Zoom or keyboard pan failed');
    await evaluate("artsakhReset.click()");
    if(process.env.SHOWCASE_SCREENSHOTS){await send('Page.captureScreenshot',{format:'png'}).then(x=>writeFile('tests/screenshots/artsakh-viewer.png',Buffer.from(x.data,'base64')))}
    for(const method of ['back','forward','back']){
      await evaluate(`new Promise(resolve=>{addEventListener('popstate',()=>resolve(true),{once:true});history.${method}()})`);
      if(await evaluate('artsakhViewer.open')!==(method==='forward')) throw Error('History restoration');
    }
    await send('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
    await evaluate("artsakhViewer.showModal();resetArtsakhView()");
    const mapLoaded=await evaluate("Promise.race([artsakhMap.decode().then(()=>true),new Promise(resolve=>setTimeout(()=>resolve(false),10000))])");
    if(!mapLoaded)throw Error('Local Artsakh SVG did not decode');
    if(process.env.SHOWCASE_SCREENSHOTS){const shot=await send('Page.captureScreenshot',{format:'png'});await writeFile('tests/screenshots/artsakh-viewer-desktop.png',Buffer.from(shot.data,'base64'))}
    await evaluate('artsakhZoom=1.5;updateArtsakhView()');
    const point=await evaluate("(()=>{const r=artsakhViewport.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()");
    await send('Input.dispatchMouseEvent',{type:'mousePressed',x:point.x,y:point.y,button:'left',buttons:1});
    await send('Input.dispatchMouseEvent',{type:'mouseMoved',x:point.x+35,y:point.y+24,button:'left',buttons:1});
    await send('Input.dispatchMouseEvent',{type:'mouseReleased',x:point.x+35,y:point.y+24,button:'left',buttons:0});
    if(!await evaluate('artsakhX!==0&&artsakhY!==0'))throw Error('Pointer pan did not move map');
    await evaluate("artsakhZoomIn.click();artsakhViewport.focus();artsakhViewport.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}));artsakhReset.click()");
    if(!await evaluate("artsakhZoom===1&&artsakhX===0&&artsakhY===0"))throw Error('Viewer reset');
    await evaluate("artsakhViewer.close();artsakhViewer.showModal()");
    if(process.env.SHOWCASE_SCREENSHOTS){await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});await evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))");await evaluate('artsakhMap.decode()');const mobileLoaded=await evaluate('artsakhMap.complete&&artsakhMap.naturalWidth>0');if(!mobileLoaded)throw Error('Mobile SVG map missing');const shot=await send('Page.captureScreenshot',{format:'png'});await writeFile('tests/screenshots/artsakh-viewer-mobile.png',Buffer.from(shot.data,'base64'))}
    await evaluate('artsakhViewer.close()');
    await evaluate('state.region=null;goBack()');
  }
  const codes=await evaluate(`Object.values(REGIONS).flatMap(groups=>groups.flatMap(region=>region.ids))`);
  const north=await evaluate(`REGIONS.america.flatMap(region=>region.ids)`);
  if(north.length!==16) throw new Error(`Expected 16 North American countries, found ${north.length}`);
  const output=[];

  for(const width of [1440,390]){
    await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width===390});
    const layout=await evaluate(`({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,counts:[metricContinents.textContent,metricRegions.textContent,metricCountries.textContent]})`);
    if(layout.scrollWidth>layout.width) throw new Error(`${width}px viewport overflows horizontally: ${JSON.stringify(layout)}`);
    await evaluate(`document.querySelector('button[data-continent="america"]').click()`);
    const missing=[];
    for(const id of north){
      const regionIndex=await evaluate(`REGIONS.america.findIndex(region=>region.ids.includes(${JSON.stringify(id)}))`);
      if((await evaluate('state.region'))!==regionIndex) await evaluate(`document.querySelectorAll('.selection-item')[${regionIndex}].click()`);
      const itemIndex=await evaluate(`REGIONS.america[state.region].ids.indexOf(${JSON.stringify(id)})`);
      await evaluate(`document.querySelectorAll('.selection-item')[${itemIndex}].click()`);
      const loaded=await evaluate(`(async()=>{
        const c=COUNTRIES[${JSON.stringify(id)}], flag=FLAG_CODE[${JSON.stringify(id)}];
        const check=url=>new Promise(resolve=>{const image=new Image();image.onload=()=>resolve(image.naturalWidth>0);image.onerror=()=>resolve(false);image.src=url});
        return {id:${JSON.stringify(id)},photo:await check('photos/'+c.photo),flag:await check('photos/flags/'+flag+'.png'),coat:await check('photos/coats/'+${JSON.stringify(id.toLowerCase())}+'.png'),capital:c.capital,summary:c.summary,fact:c.fact,usa:${JSON.stringify(id)}==='USA'};
      })()`);
      if(!loaded.photo||!loaded.flag||!loaded.coat) missing.push(loaded);
      if(id==='USA'){
        const paper=await evaluate(`({open:paper.open,retro:!!document.querySelector('#paper #sheet'),content:COUNTRIES.USA.name+'|'+COUNTRIES.USA.capital+'|'+COUNTRIES.USA.summary+'|'+COUNTRIES.USA.fact})`);
        if(!paper.open||!paper.retro||!paper.content.includes('Вашингтон')) throw new Error(`America on Paper regression at ${width}px: ${JSON.stringify(paper)}`);
        await evaluate(`document.querySelector('#exitPaper').click()`);
      } else {
        const card=await evaluate(`({visible:!detail.hidden,name:detailName.textContent,capital:detailCapital.textContent,region:detailRegion.textContent,summary:detailSummary.textContent,fact:detailFact.textContent,photo:document.querySelector('#detailMedia').style.backgroundImage,photoLink:photoLink.href,flag:detailFlag.naturalWidth,coat:detailCoat.naturalWidth,focus:detail.contains(document.activeElement)})`);
        if(!card.visible||!card.name||!card.capital||!card.region||!card.summary||!card.fact||!card.photoLink||!card.photo.includes('photos/')||!card.flag||!card.coat||!card.focus) throw new Error(`Incomplete ${id} card at ${width}px: ${JSON.stringify(card)}`);
        await evaluate(`document.querySelector('#detailClose').click()`);
        await evaluate(`document.querySelector('button[data-continent="america"]').click()`);
      }
      output.push({viewport:width,id,result:id==='USA'?'America on Paper and prepared card data PASS':'card and assets PASS'});
    }
    if(missing.length) throw new Error(`Missing North America assets at ${width}px: ${JSON.stringify(missing)}`);
    const closeReopen=await evaluate(`(()=>{state.continent='america';state.region=1;renderList();showCountry('BLZ');return {opened:!detail.hidden,reopened:detail.getAttribute('aria-modal')==='true',stale:detailName.textContent!=='Белиз'?detailName.textContent:null,focused:detail.contains(document.activeElement),inert:app.inert}})()`);
    if(!closeReopen.opened||!closeReopen.reopened||closeReopen.stale||!closeReopen.focused||!closeReopen.inert) throw new Error(`Open/focus modal check failed: ${JSON.stringify(closeReopen)}`);
    await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});
    await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Escape',code:'Escape'});
    const keyboardClose=await evaluate(`(async()=>{await new Promise(resolve=>setTimeout(resolve,350));return {closed:detail.hidden,appRestored:!app.inert}})()`);
    if(!keyboardClose.closed||!keyboardClose.appRestored) throw new Error(`Escape modal close failed: ${JSON.stringify(keyboardClose)}`);
    output.push({viewport:width,closeReopenAndKeyboardEscape:'PASS'});
  }

  await send('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  const regressions=[];
  for(const id of codes.filter(code=>!north.includes(code))){
    const regionIndex=await evaluate(`Object.keys(REGIONS).find(key=>REGIONS[key].some(region=>region.ids.includes(${JSON.stringify(id)})))`);
    await evaluate(`state.continent=${JSON.stringify(regionIndex)};state.region=REGIONS[state.continent].findIndex(region=>region.ids.includes(${JSON.stringify(id)}));renderList();showCountry(${JSON.stringify(id)})`);
    const card=await evaluate(`(async()=>{await Promise.all([detailFlag,detailCoat].map(img=>img.decode().catch(()=>null)));return {id:${JSON.stringify(id)},name:detailName.textContent,photo:!!COUNTRIES[${JSON.stringify(id)}].photo,capital:detailCapital.textContent,flag:detailFlag.naturalWidth,coat:detailCoat.naturalWidth}})()`);
    if(!card.name||!card.photo||!card.capital||!card.flag||!card.coat) regressions.push(card);
  }
  if(regressions.length) throw new Error(`Europe/Asia regression cards incomplete: ${JSON.stringify(regressions)}`);
  await evaluate('detailClose.focus()');
  await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab',modifiers:8});
  await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Tab',code:'Tab',modifiers:8});
  if(!await evaluate('document.activeElement===nextCountry')) throw new Error('Shift+Tab escaped modal');
  await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab'});
  await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Tab',code:'Tab'});
  if(!await evaluate('document.activeElement===detailClose')) throw new Error('Tab escaped modal');
  if(errors.length) throw new Error(`Browser reported console/network errors: ${JSON.stringify(errors)}`);
  console.log(JSON.stringify({northAmerica:output,regressionCountries:codes.length-north.length,consoleAndNetworkErrors:errors.length},null,2));
} finally {
  try { socket?.close(); } catch {}
  browser.kill();
  setTimeout(() => rm(profile,{recursive:true,force:true}).catch(()=>{}), 1500).unref();
}
