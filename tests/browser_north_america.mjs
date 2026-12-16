import { spawn } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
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
  if(errors.length) throw new Error(`Browser reported console/network errors: ${JSON.stringify(errors)}`);
  console.log(JSON.stringify({northAmerica:output,regressionCountries:codes.length-north.length,consoleAndNetworkErrors:errors.length},null,2));
} finally {
  try { socket?.close(); } catch {}
  browser.kill();
  setTimeout(() => rm(profile,{recursive:true,force:true}).catch(()=>{}), 1500).unref();
}
