const el = id => document.getElementById(id);
const paper = el('paper');
const {states,routes} = AMERICA;
const regions = {
  'Северо-Восток':'CT ME MA NH RI VT NJ NY PA',
  'Средний Запад':'IL IN MI OH WI IA KS MN MO NE ND SD',
  'Юг':'DE FL GA MD NC SC VA WV AL KY MS TN AR LA OK TX',
  'Запад':'AZ CO ID NM MT UT NV WY AK CA HI OR WA'
};
const codes='AL AK AZ AR CA CO CT DE FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' ');
const highlights={
  AZ:'Гранд-Каньон',CA:'Йосемити',UT:'Арчес',WY:'Йеллоустон',AK:'Денали',
  HI:'Гавайские вулканы',FL:'Эверглейдс',TX:'Биг-Бенд',ME:'Акадия',
  CO:'Меса-Верде',WA:'Олимпик',OR:'Крейтер-Лейк',NM:'Уайт-Сэндс'
};
const colors=['#BC493D','#325e73','#425635'];
let restoring=false;
let choice='';
function remember(){
  if (!restoring) history.pushState({continent:state.continent,region:state.region,country:state.country,heritage:artsakhViewer.open,paper:paper.open,choice},'');
}
function draw(tag,attrs,parent=el('ink'),label=''){
  const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [key,value] of Object.entries(attrs)) node.setAttribute(key,value);
  node.textContent=label;
  parent.append(node);
  return node;
}
function selectPaper(id){
  choice=id;
  const index=codes.indexOf(id);
  const route=routes[Number(id.slice(1))];
  const trip=id.startsWith('r');
  el('directory').value=index<0?'':id;
  el('land').classList.toggle('muted',index>=0);
  [...el('land').children].forEach((node,i)=>{
    node.setAttribute('aria-pressed',i===index);
    node.setAttribute('tabindex',i===Math.max(0,index)?0:-1);
  });
  [...el('roads').children].forEach((button,i)=>button.setAttribute('aria-pressed',id==='r'+i));
  el('trace').replaceChildren();
  el('states').setAttribute('viewBox','-45 0 1090 660');
  let title='От берега до берега';
  let line='50 штатов · 3 поездки';
  let copy='Выберите штат на карте или в справочнике. Дорожный указатель ниже откроет маршрут.';
  if(index>=0){
    const s=states[index];
    title=s.name+' · '+id;
    line='Столица — '+s.capital+' · '+Object.keys(regions).find(key=>regions[key].split(' ').includes(id));
    copy=(s.adjacent.length?'Соседи на карте — '+s.adjacent.join(', ')+'.':
      id==='AK'?'От основной территории США штат отделяет Канада.':'Островной штат в Тихом океане.')+
      (highlights[id]?' Национальный парк — '+highlights[id]+'.':' В этом выпуске места для посещения не указаны.');
  } else if(trip){
    title=route.name;
    line=route.variant;
    copy=route.note;
    if(route.stops){
      copy+=' '+route.stops.map(s=>s[0]).join(' → ')+'.';
      for(const [,cx,cy] of route.stops) draw('circle',{cx,cy,r:7,fill:colors[0],stroke:'white','stroke-width':2},el('trace'));
    } else {
      for(const width of [4,2]) draw('path',{pathLength:1,d:route.d,fill:'none',stroke:width===4?'white':colors[+id.slice(1)],'stroke-width':width,'stroke-linecap':'round'},el('trace'));
    }
  }
  if(trip){
    const {x,y,width,height}=el('trace').getBBox();
    const w=Math.max(width+85,(height+80)*1.65);
    if(route.d){
      const path=el('trace').lastChild;
      const ends=[path.getPointAtLength(0),path.getPointAtLength(path.getTotalLength())];
      const [start,end]=[route.variant.split(' — ')[0],route.variant.split(' — ').at(-1)];
      for(const [point,label] of [[ends[0],start],[ends[1],end]]){
        draw('circle',{cx:point.x,cy:point.y,r:2.4,fill:'#2d2d29'},el('trace'));
        draw('text',{x:point.x,y:point.y+(point.y<y+height/2?-5:10),'text-anchor':'middle',
          style:'font:bold 6px Arial;stroke:#F2E9D3;stroke-width:1.6;paint-order:stroke'},el('trace'),label);
      }
    }
    el('states').setAttribute('viewBox',[x+(width-w)/2,y+(height-w/1.65)/2,w,w/1.65].join(' '));
  }
  el('rubric').textContent=trip?'ROAD TRIP / '+(route.stops?'● ГОРОДА':'━ ДОРОГИ'):'FIELD NOTES';
  el('subject').textContent=title;
  el('line').textContent=line;
  el('copy').textContent=copy;
}
function pick(id){
  selectPaper(id===choice?'':id);
  remember();
}
function prepare(){
  for(const [name,list] of Object.entries(regions)){
    const group=document.createElement('optgroup');
    group.label=name;
    for(const code of list.split(' ')) group.append(new Option(states[codes.indexOf(code)].name,code));
    el('directory').append(group);
  }
  const labels=draw('g',{id:'stateLabels'});
  const stars=draw('g',{id:'stars'});
  states.forEach(({name,d,xy,center},i)=>{
    const node=draw('path',{d,role:'button','aria-label':name},el('land'));
    node.addEventListener('focus',()=>{
      if(!node.matches(':focus-visible')) return;
      el('states').setAttribute('viewBox','-45 0 1090 660');
    });
    node.addEventListener('click',()=>pick(codes[i]));
    node.addEventListener('keydown',event=>{
      const shift={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[event.key];
      if(shift){
        event.preventDefault();
        el('land').children[(i+shift+states.length)%states.length].focus();
      } else if(['Enter',' '].includes(event.key)){
        event.preventDefault();
        pick(codes[i]);
      }
    });
    const [x,y]=center;
    if(!['MD','DE','RI','CT','MA','NJ','HI','MI','FL','NH','VT','WV'].includes(codes[i])){
      const near=Math.hypot(x-xy[0],y-xy[1])<23;
      draw('text',{x,y:y+5+(near?(y>=xy[1]?16:-16):0),'text-anchor':'middle'},labels,codes[i]);
    }
    draw('text',{x:xy[0],y:xy[1]+5,'text-anchor':'middle'},stars,'★');
  });
  for(const [x,y,width,height,name] of [[-36,453,266,188,'ALASKA'],[235,520,146,121,'HAWAII']]){
    draw('path',{d:'M'+x+' '+y+'h'+width+'v'+height+'h-'+width+'Z',stroke:'#655e4c',fill:'none'});
    draw('text',{x:x+8,y:633},el('ink'),name);
  }
  draw('g',{id:'trace'});
  routes.forEach(({name},i)=>{
    const button=document.createElement('button');
    button.textContent=name;
    button.style.setProperty('--accent',colors[i]);
    button.onclick=()=>{
      pick('r'+i);
      if(matchMedia('(max-width:850px)').matches) el('states').scrollIntoView({block:'start'});
    };
    el('roads').append(button);
  });
}
function openPaper(){
  if(!el('land').childElementCount) prepare();
  selectPaper('');
  if(!paper.open) paper.showModal();
  paper.scrollTop=0;
  const motion=!restoring&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  el('skip').hidden=!motion;
  el('sheet').classList.toggle('opening',motion);
  remember();
}
function finishIntro(){
  el('sheet').classList.remove('opening');
  if(document.activeElement===el('skip')) el('exitPaper').focus();
  el('skip').hidden=true;
}
el('skip').onclick=finishIntro;
el('sheet').onanimationend=e=>{if(e.target===el('sheet'))finishIntro()};
el('directory').onchange=e=>pick(e.target.value);
el('resetPaper').onclick=()=>pick('');
el('dots').onclick=e=>{
  const visible=e.target.getAttribute('aria-pressed')!=='true';
  e.target.setAttribute('aria-pressed',visible);
  el('stars').style.display=visible?'':'none';
};
function exitPaper(){
  paper.close();
  choice='';
  selectionList.children[1]?.focus();
}
el('exitPaper').onclick=()=>{exitPaper();remember()};
el('paperHome').onclick=()=>{exitPaper();el('homeButton').click()};
paper.oncancel=e=>{
  e.preventDefault();
  if(choice) pick('');
  else el('exitPaper').click();
};
window.onpopstate=({state:s})=>{
  restoring=true;
  try{
    if(artsakhViewer.open) artsakhViewer.close();
    if(s?.paper && paper.open){selectPaper(s.choice);return}
    if(paper.open) exitPaper();
    if(!detail.hidden) closeDetail(true);
    if(state.continent){state.region=null;goBack()}
    if(s?.continent){
      chooseContinent(s.continent);
      if(s.region!==null) chooseRegion(s.region);
      if(s.paper){openPaper();selectPaper(s.choice)}
      else if(s.heritage) openHistory();
      else if(s.country) showCountry(s.country);
    }
  } finally {restoring=false}
};
