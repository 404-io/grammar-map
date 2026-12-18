'use strict';
const {root,byId}=parseGrammar();
const $=id=>document.getElementById(id);
const view=$('viewport'),world=$('world'),edgeLayer=$('edges'),nodeLayer=$('nodes'),panel=$('panel');
const palette=['#ffe17e','#85e4df','#ffbc8b','#d4c5ff','#c6ef75','#ffc5dd','#b5f2ca'];
const symbols=['N','S','V','〜','↳','?','≋'];
const categories=['品詞','文の骨格','動詞の文法','準動詞','句・節・関係詞','文の種類・変形','発展構文'];
let expanded=new Set(['root']),selected=root,positions=new Map(),visible=[],showLinks=true,small=matchMedia('(max-width:850px)').matches;
let camera={x:0,y:0,k:1};let bounds={left:0,right:0,top:0,bottom:0};
let panelOpen=!small;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function branch(node){let n=node;while(n.parent&&n.parent!==root)n=n.parent;return root.children.indexOf(n);}
function accent(n){return palette[branch(n)]||'#c6ef75';}
function chain(n){let a=[];while(n){a.unshift(n);n=n.parent;}return a;}
function make(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
function kids(n){return expanded.has(n.id)?n.children:[];}
function layout(){
 positions=new Map();visible=[];
 const step=small?278:295,gap=86;
 const lnodes=small?[]:root.children.slice(0,3),rnodes=small?root.children:root.children.slice(3);
 function height(n){const c=kids(n);return c.length?Math.max(1,c.reduce((a,b)=>a+height(b),0)):1;}
 function put(n,x,y,side){positions.set(n.id,{x,y,w:n===root?214:218,h:n===root?86:n.depth===1?70:66,side});visible.push(n);}
 function tree(n,depth,offset,side){
  const h=height(n);const ypos=(offset+(h-1)/2)*gap;
  put(n,depth*step*side,ypos,side);
  let pos=offset;
  for(const c of kids(n)){tree(c,depth+1,pos,side);pos+=height(c);}
 }
 put(root,0,0,0);
 if(expanded.has('root')){
  for(const [side,list] of [[-1,lnodes],[1,rnodes]]){
   let total=list.reduce((a,b)=>a+height(b),0);let y=-(total-1)/2;
   for(const n of list){tree(n,1,y,side);y+=height(n);}
  }
 }
 const rects=[...positions.values()];
 bounds={left:Math.min(...rects.map(p=>p.x-p.w/2)),right:Math.max(...rects.map(p=>p.x+p.w/2)),top:Math.min(...rects.map(p=>p.y-p.h/2)),bottom:Math.max(...rects.map(p=>p.y+p.h/2))};
}
function edge(a,b,cross=false){
 const p=positions.get(a.id),q=positions.get(b.id);if(!p||!q)return;
 const path=document.createElementNS('http://www.w3.org/2000/svg','path');
 const dir=q.x>=p.x?1:-1;
 let x1=p.x+p.w/2*dir,x2=q.x-q.w/2*dir;
 if(cross&&Math.abs(q.x-p.x)<100){x1=p.x+p.w/2;x2=q.x+q.w/2;const ctrl=Math.max(x1,x2)+75;path.setAttribute('d','M '+x1+' '+p.y+' C '+ctrl+' '+p.y+', '+ctrl+' '+q.y+', '+x2+' '+q.y);}
 else {const mid=(x1+x2)/2;path.setAttribute('d','M '+x1+' '+p.y+' C '+mid+' '+p.y+', '+mid+' '+q.y+', '+x2+' '+q.y);}
 path.setAttribute('class',cross?'edge cross':'edge');edgeLayer.append(path);
}
function render(){
 layout();edgeLayer.replaceChildren();nodeLayer.replaceChildren();
 for(const n of visible){if(n.parent&&positions.has(n.parent.id))edge(n.parent,n);}
 if(showLinks){const pairs=new Set();for(const n of visible){for(const l of n.links){const key=[n.id,l.node.id].sort().join(':');if(!pairs.has(key)&&positions.has(l.node.id)){pairs.add(key);edge(n,l.node,true);}}}}
 const frag=document.createDocumentFragment();
 for(const n of visible){
  const p=positions.get(n.id),button=make('button','node level-'+Math.min(n.depth,3)+(selected===n?' selected':''));
  button.id='node-'+n.id;button.dataset.id=n.id;button.type='button';button.style.cssText='left:'+(p.x-p.w/2)+'px;top:'+(p.y-p.h/2)+'px;--accent:'+accent(n);
  button.setAttribute('aria-label',n.title+(n.children.length?'、'+(expanded.has(n.id)?'折りたたむ':'展開する'):'、解説'));
  if(n.children.length)button.setAttribute('aria-expanded',String(expanded.has(n.id)));
  if(n!==root){const mark=make('span','node-marker',n.depth===1?symbols[branch(n)]:undefined);mark.setAttribute('aria-hidden','true');button.append(mark);}
  const label=make('span','node-text');label.append(make('span','node-title',n.title));
  const sub=make('span','node-sub',n===root?'ENGLISH GRAMMAR':n.children.length?n.children.length+' 項目':n.links.length?'関連 '+n.links.length:'解説');label.append(sub);button.append(label);
  if(n!==root)button.append(n.children.length?make('span','toggle',expanded.has(n.id)?'−':'+'):make('span','leaf-dot'));
  button.addEventListener('click',()=>activate(n));frag.append(button);
 }
 nodeLayer.append(frag);$('count').textContent=visible.length+' / '+byId.size+' 項目';$('links').classList.toggle('active',showLinks);$('links').setAttribute('aria-pressed',String(showLinks));
}
function transform(){world.style.transform='translate('+camera.x+'px,'+camera.y+'px) scale('+camera.k+')';$('zoom').textContent=Math.round(camera.k*100)+'%';}
function fit(){
 const w=view.clientWidth,h=view.clientHeight;
 const bw=bounds.right-bounds.left,bh=bounds.bottom-bounds.top;
 camera.k=clamp(Math.min((w-32)/bw,(h-150)/bh,1.12),.025,1.12);
 camera.x=w/2-(bounds.right+bounds.left)/2*camera.k;
 camera.y=h/2-12-(bounds.bottom+bounds.top)/2*camera.k;transform();
}
function zoomAt(k,x,y){k=clamp(k,.025,2.6);camera.x=x-(x-camera.x)/camera.k*k;camera.y=y-(y-camera.y)/camera.k*k;camera.k=k;transform();}
function focus(n,withChildren=false){
 const p=positions.get(n.id);if(!p)return;
 let target=[p];if(withChildren)target.push(...kids(n).map(c=>positions.get(c.id)).filter(Boolean));
 let a=Math.min(...target.map(p=>p.x-p.w/2)),b=Math.max(...target.map(p=>p.x+p.w/2)),t=Math.min(...target.map(p=>p.y-p.h/2)),bot=Math.max(...target.map(p=>p.y+p.h/2));
 let k=clamp(Math.min((view.clientWidth-34)/(b-a),(view.clientHeight-150)/(bot-t),1.12),small?.60:.50,1.12);
 camera.k=k;camera.x=view.clientWidth/2-(a+b)/2*k;camera.y=view.clientHeight/2-15-(t+bot)/2*k;transform();
}
function activate(n){
 selected=n;
 const old=positions.get(n.id),sx=old?camera.x+old.x*camera.k:0,sy=old?camera.y+old.y*camera.k:0;
 if(n.children.length){
  const opening=!expanded.has(n.id);
  if(opening)expanded.add(n.id);else expanded.delete(n.id);
  render();
  if(opening)focus(n,true);
  else if(n===root)fit();
  else{const p=positions.get(n.id);camera.x=sx-p.x*camera.k;camera.y=sy-p.y*camera.k;transform();}
 }else{render();if(small)openPanel(true);}
 detail();
}
function selectNode(n,open=true){
 for(const item of chain(n).slice(0,-1))expanded.add(item.id);
 selected=n;render();focus(n);detail();
 if(open)openPanel(true);
}
function openPanel(open){panelOpen=open;panel.classList.toggle('closed',!open);panel.classList.toggle('mobile-open',open&&small);$('show-panel').classList.toggle('visible',!open);if(!small){requestAnimationFrame(()=>{focus(selected,expanded.has(selected.id));});}}
function detail(){
 const n=selected,box=$('detail-content');box.replaceChildren();$('selection-label').textContent=n.title;box.scrollTop=0;
 let crumbs=make('div','detail-crumb');for(const c of chain(n).slice(0,-1)){let b=make('button','',c.title);b.addEventListener('click',()=>selectNode(c));crumbs.append(b,make('span','','›'));}box.append(crumbs);
 const chip=make('span','category-chip',categories[branch(n)]||'全体像');chip.style.setProperty('--accent',accent(n));box.append(chip,make('h2','',n.title),make('p','definition',n.description));
 if(n.example){const ex=make('div','example');ex.append(make('small','','例・ポイント'),make('div','',n.example));box.append(ex);}
 function list(title,items){if(!items.length)return;box.append(make('h3','',title));const list=make('div','detail-list');for(const {node,label} of items){const b=make('button');const t=make('div','',node.title);if(label)t.append(make('small','',label));b.append(t,make('span','rel-arrow','↗'));b.addEventListener('click',()=>{selectNode(node,!small);});list.append(b);}box.append(list);}
 if(n.children.length){list('下位項目',n.children.map(node=>({node,label:''})));}
 list('関連する文法',n.links);
 const ref=chain(n).reverse().find(a=>a.reference);if(ref)box.append(make('p','source','対応する目次：'+ref.reference));
 if(n===root)box.append(make('p','source','中学英文法・発展英文法の2冊の文法項目を統合。枝を開いて探索できます。'));
}
$('close-panel').onclick=()=>openPanel(false);$('show-panel').onclick=()=>openPanel(true);
$('fit').onclick=fit;$('plus').onclick=()=>zoomAt(camera.k*1.25,view.clientWidth/2,view.clientHeight/2);
$('minus').onclick=()=>zoomAt(camera.k/1.25,view.clientWidth/2,view.clientHeight/2);
$('collapse').onclick=()=>{expanded=new Set(['root']);selected=root;render();fit();detail();if(small)openPanel(false);};
$('expand').onclick=()=>{expanded=new Set([...byId.values()].filter(n=>n.children.length).map(n=>n.id));render();fit();};
$('links').onclick=()=>{showLinks=!showLinks;render();};
$('about').onclick=()=>$('help').showModal();$('close-help').onclick=()=>$('help').close();
const search=$('search'),results=$('results');
function searchNow(){
 const q=search.value.trim().toLowerCase();results.replaceChildren();results.hidden=!q;if(!q)return;
 const matches=[...byId.values()].map(n=>{const title=n.title.toLowerCase();const desc=(n.description+' '+n.example).toLowerCase();return {n,score:title===q?0:title.startsWith(q)?1:title.includes(q)?2:desc.includes(q)?3:99};}).filter(x=>x.score<99).sort((a,b)=>a.score-b.score||a.n.depth-b.n.depth).slice(0,30);
 for(const {n} of matches){const b=make('button','result');b.append(make('strong','',n.title),make('small','',chain(n).slice(1,-1).map(a=>a.title).join(' › ')||'全体像'));b.onclick=()=>{search.value='';results.hidden=true;selectNode(n,true);search.blur();};results.append(b);}
 if(!matches.length)results.append(make('div','empty','該当する項目がありません。'));
}
search.addEventListener('input',searchNow);search.addEventListener('keydown',e=>{if(e.key==='Enter'){const b=results.querySelector('button');if(b){e.preventDefault();b.click();}}if(e.key==='Escape')results.hidden=true;});
document.addEventListener('click',e=>{if(!e.target.closest('.search-container'))results.hidden=true;});
document.addEventListener('keydown',e=>{if(e.key==='/'&& !/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();search.focus();}});
let pointers=new Map(),dragged=false,suppress=0;
function viewPoint(e){const r=view.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top};}
view.addEventListener('pointerdown',e=>{
 if(e.target.closest('.canvas-tools')||e.button>0)return;
 const p=viewPoint(e);if(!pointers.size)dragged=false;pointers.set(e.pointerId,{...p,startX:p.x,startY:p.y});if(pointers.size>1){dragged=true;view.classList.add('dragging');}
});
view.addEventListener('pointermove',e=>{
 if(!pointers.has(e.pointerId))return;
 const old=pointers.get(e.pointerId),p=viewPoint(e);
 if(!dragged&&Math.hypot(p.x-old.startX,p.y-old.startY)>5){dragged=true;view.classList.add('dragging');try{view.setPointerCapture(e.pointerId);}catch{}}
 if(pointers.size===2){const other=[...pointers.entries()].find(([id])=>id!==e.pointerId)[1];const d0=Math.hypot(old.x-other.x,old.y-other.y),d1=Math.hypot(p.x-other.x,p.y-other.y);if(d0>1){const mx=(old.x+other.x)/2,my=(old.y+other.y)/2;zoomAt(camera.k*d1/d0,mx,my);camera.x+=(p.x-old.x)/2;camera.y+=(p.y-old.y)/2;transform();}dragged=true;}
 else if(dragged){camera.x+=p.x-old.x;camera.y+=p.y-old.y;transform();}
 pointers.set(e.pointerId,{...old,...p});
});
function endPointer(e){if(!pointers.has(e.pointerId))return;pointers.delete(e.pointerId);if(dragged)suppress=performance.now()+300;if(!pointers.size)view.classList.remove('dragging');}
window.addEventListener('pointerup',endPointer);window.addEventListener('pointercancel',endPointer);
view.addEventListener('click',e=>{if(performance.now()<suppress&&e.target.closest('.node')){e.preventDefault();e.stopImmediatePropagation();}},true);
view.addEventListener('wheel',e=>{if(e.target.closest('.canvas-tools'))return;e.preventDefault();const p=viewPoint(e);zoomAt(camera.k*Math.exp(-e.deltaY*.0015),p.x,p.y);},{passive:false});
let narrow=matchMedia('(max-width:850px)');
narrow.addEventListener('change',e=>{small=e.matches;panelOpen=!small;panel.classList.toggle('closed',!panelOpen);panel.classList.toggle('mobile-open',false);$('show-panel').classList.toggle('visible',!panelOpen);render();fit();});
window.addEventListener('resize',()=>{if(!pointers.size&&visible.length<=8)fit();});
let deferredInstall;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;$('install').hidden=false;});
$('install').onclick=async()=>{if(deferredInstall){await deferredInstall.prompt();deferredInstall=null;$('install').hidden=true;}};
window.addEventListener('appinstalled',()=>{$('install').hidden=true;});
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(console.warn);
render();detail();openPanel(panelOpen);fit();
