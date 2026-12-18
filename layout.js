/* Deterministic, collision-free branch layout. All coordinates are world units. */
const GrammarLayout=(()=>{
 const W=218,H=66,ROOT_W=214,ROOT_H=86,ROW=94,INDENT=55,BASE=290;
 function create(){
  const positions=new Map(),visible=[],groups=[],treePaths=[];
  function put(n,x,y,side=0,role=''){
   const p={id:n.id,x,y,w:n.id==='root'?ROOT_W:W,h:n.id==='root'?ROOT_H:n.depth===1?70:H,side,role};
   positions.set(n.id,p);visible.push(n);return p;
  }
  function line(points,kind='tree',color='',label=''){treePaths.push({points,kind,color,label});}
  function finish(){
   const ps=[...positions.values()];
   const area=ps.concat(groups);
   return {positions,visible,groups,treePaths,bounds:{left:Math.min(...area.map(p=>p.x-p.w/2)),right:Math.max(...area.map(p=>p.x+p.w/2)),top:Math.min(...area.map(p=>p.y-p.h/2)),bottom:Math.max(...area.map(p=>p.y+p.h/2))}};
  }
  return {positions,visible,groups,treePaths,put,line,finish};
 }
 function global(root,expanded,small,accent){
  const L=create(),{put,line,positions,groups}=L;
  const children=n=>expanded.has(n.id)?n.children:[];
  const size=n=>1+children(n).reduce((s,c)=>s+size(c),0);
  const depth=n=>children(n).length?1+Math.max(...children(n).map(depth)):0;
  // Each large category gets its own compact cluster. Allocate intact subtrees
  // to columns so expanding one branch never produces overlapping cards.
  function plan(n){
   const cs=children(n),count=cs.reduce((a,c)=>a+size(c),0);
   const cols=Math.min(cs.length,Math.max(1,Math.ceil(Math.sqrt(count/12))),4);
   const columns=Array.from({length:cols},()=>({nodes:[],rows:0,maxDepth:0}));
   for(const c of cs){
    const col=columns.reduce((a,b)=>a.rows<=b.rows?a:b);
    col.nodes.push(c);col.rows+=size(c);col.maxDepth=Math.max(col.maxDepth,depth(c));
   }
   return {n,columns,rows:1+Math.max(0,...columns.map(c=>c.rows))};
  }
  put(root,0,0);
  if(!expanded.has(root.id))return L.finish();
  const ids=arr=>arr.map(id=>root.children.find(n=>n.id===id)).filter(Boolean);
  const sides=small?[[1,root.children]]:[[-1,ids(['parts','nonfinite','clauses'])],[1,ids(['skeleton','verbs','forms','advanced'])]];
  for(const [side,roots] of sides){
   const plans=roots.map(plan);
   const total=plans.reduce((s,p)=>s+p.rows*ROW,0)+Math.max(0,roots.length-1)*24;
   let cursor=-total/2+ROW/2;
   const headers=[];
   for(const {n,columns,rows} of plans){
    const first=cursor,pts=[];
    const header=put(n,side*BASE,first,side);pts.push(header);headers.push(header);
    let columnX=BASE+INDENT;
    const rails=[];
    for(const col of columns){
     const rail=side*(columnX-W/2-20);
     rails.push(rail);
     let y=first+ROW;
     function visit(node,level){
      const p=put(node,side*(columnX+level*INDENT),y,side);pts.push(p);y+=ROW;
      const cs=children(node);for(const c of cs)visit(c,level+1);
      if(cs.length){
       const r=p.x-side*(p.w/2-20),last=positions.get(cs.at(-1).id);
       line([[r,p.y+p.h/2],[r,last.y]],'tree',accent(node));
       for(const c of cs){const q=positions.get(c.id);line([[r,q.y],[q.x-side*q.w/2,q.y]],'tree',accent(node));}
      }
     }
     for(const child of col.nodes)visit(child,0);
     if(col.nodes.length){
      const last=positions.get(col.nodes.at(-1).id);
      line([[rail,first+46],[rail,last.y]],'tree',accent(n));
      for(const c of col.nodes){const q=positions.get(c.id);line([[rail,q.y],[q.x-side*q.w/2,q.y]],'tree',accent(n));}
     }
     columnX+=W+col.maxDepth*INDENT+62;
    }
    if(rails.length){
     line([[header.x,header.y+header.h/2],[header.x,first+46]],'tree',accent(n));
     line([[Math.min(header.x,...rails),first+46],[Math.max(header.x,...rails),first+46]],'tree',accent(n));
    }
    cursor+=rows*ROW;
    const a=Math.min(...pts.map(p=>p.x-p.w/2))-12,b=Math.max(...pts.map(p=>p.x+p.w/2))+12;
    const top=first-44,bottom=cursor-ROW+44;
    groups.push({x:(a+b)/2,y:(top+bottom)/2,w:b-a,h:bottom-top,color:accent(n)});
    cursor+=24;
   }
   // A shared trunk is drawn once, rather than one overlapping curve per branch.
   const rail=side*150,top=Math.min(0,...headers.map(p=>p.y)),bottom=Math.max(0,...headers.map(p=>p.y));
   line([[side*ROOT_W/2,0],[rail,0]],'trunk');
   line([[rail,top],[rail,bottom]],'trunk');
   for(const h of headers)line([[rail,h.y],[h.x-side*h.w/2,h.y]],'trunk');
  }
  return L.finish();
 }
 function related(selected,small,accent){
  const L=create(),{put,line,positions}=L;
  const p=put(selected,0,0,0,'center');
  if(selected.parent){
   const q=put(selected.parent,0,-132,0,'parent');
   line([[0,q.y+q.h/2],[0,-p.h/2]],'trunk');
  }
  const kids=selected.children,already=new Set([selected.id,selected.parent?.id,...kids.map(n=>n.id)]);
  const links=selected.links.filter(l=>!already.has(l.node.id)).sort((a,b)=>a.node.title.localeCompare(b.node.title,'ja'));
  function connectList(list,side,startY,kind,role){
   if(!list.length)return;
   const col=side*(small?BASE:360);
   const rail=side*(small?180:230);
   const ps=list.map((item,i)=>put(item.node,col,startY+i*ROW,side,role));
   const first=Math.min(0,...ps.map(q=>q.y)),last=Math.max(0,...ps.map(q=>q.y));
   line([[side*p.w/2,0],[rail,0]],kind);
   line([[rail,first],[rail,last]],kind);
   ps.forEach((q,i)=>line([[rail,q.y],[q.x-side*q.w/2,q.y]],kind,accent(list[i].node),list[i].label));
  }
  if(small){
   connectList(links,1,-Math.max(0,links.length-1)*ROW,'relation','related');
   // On narrow screens, keep a single outward column; children are below it.
   if(kids.length){
    const ps=kids.map((n,i)=>put(n,BASE,(i+1)*ROW,1,'child')),rail=150;
    line([[p.w/2,0],[rail,0],[rail,ps.at(-1).y]],'tree',accent(selected));
    ps.forEach(q=>line([[rail,q.y],[q.x-q.w/2,q.y]],'tree',accent(selected)));
   }
  }else{
   // Distribute related items between two columns; place hierarchical children below the selected card.
   const left=links.slice(0,Math.ceil(links.length/2)),right=links.slice(left.length);
   connectList(left,-1,-(left.length-1)*ROW/2,'relation','related');
   connectList(right,1,-(right.length-1)*ROW/2,'relation','related');
   if(kids.length){
    const ps=kids.map((n,i)=>put(n,0,132+i*ROW,0,'child')),rail=-140;
    line([[0,p.h/2],[0,70],[rail,70],[rail,ps.at(-1).y]],'tree',accent(selected));
    ps.forEach(q=>line([[rail,q.y],[q.x-q.w/2,q.y]],'tree',accent(selected)));
   }
  }
  return L.finish();
 }
 // Orthogonal obstacle router: paths run along a sparse, collision-free grid
 // rather than through the middle of cards. Reusing an occupied route costs extra.
 function router(positions,bounds){
  const step=18,pad=9,ext=108,x0=Math.floor((bounds.left-ext)/step)*step,y0=Math.floor((bounds.top-ext)/step)*step;
  const w=Math.ceil((bounds.right+ext-x0)/step)+1,h=Math.ceil((bounds.bottom+ext-y0)/step)+1,N=w*h;
  const blocked=new Uint8Array(N),usage=new Uint16Array(N);
  for(const p of positions.values()){
   const l=Math.max(0,Math.ceil((p.x-p.w/2-pad-x0)/step)),r=Math.min(w-1,Math.floor((p.x+p.w/2+pad-x0)/step));
   const t=Math.max(0,Math.ceil((p.y-p.h/2-pad-y0)/step)),b=Math.min(h-1,Math.floor((p.y+p.h/2+pad-y0)/step));
   for(let y=t;y<=b;y++)blocked.fill(1,y*w+l,y*w+r+1);
  }
  function xy(id){return [x0+(id%w)*step,y0+Math.floor(id/w)*step];}
  function ports(p,other,slot){
   const off=((slot%5)-2)*10,arr=[];
   for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
    const px=p.x+dx*p.w/2+(dy?off:0),py=p.y+dy*p.h/2+(dx?off:0);
    let ix=Math.round((px+dx*(pad+step)-x0)/step),iy=Math.round((py+dy*(pad+step)-y0)/step);
    if(ix<0||ix>=w||iy<0||iy>=h)continue;
    const id=iy*w+ix;if(blocked[id])continue;
    const [gx,gy]=xy(id),stub=dx?[[px,py],[gx,py],[gx,gy]]:[[px,py],[px,gy],[gx,gy]];
    const away=(other.x-p.x)*dx+(other.y-p.y)*dy<0?5:0;
    arr.push({id,stub,away});
   }
   return arr;
  }
  const cost=new Float64Array(N),parent=new Int32Array(N),origin=new Int8Array(N),seen=new Uint32Array(N);
  let stamp=0;
  function route(a,b,slot=0){
   const A=ports(a,b,slot),B=ports(b,a,slot);if(!A.length||!B.length)return null;
   stamp++;
   const goals=new Map(B.map(p=>[p.id,p]));
   const heuristic=id=>{const x=id%w,y=Math.floor(id/w);return Math.min(...B.map(p=>Math.abs(x-p.id%w)+Math.abs(y-Math.floor(p.id/w))));};
   const heap=[];
   function push(id,f){const e={id,f};let i=heap.length;heap.push(e);while(i){const a=(i-1)>>1;if(heap[a].f<=f)break;heap[i]=heap[a];i=a;}heap[i]=e;}
   function pop(){const a=heap[0],tail=heap.pop();if(heap.length){let i=0;while(i*2+1<heap.length){let j=i*2+1;if(j+1<heap.length&&heap[j+1].f<heap[j].f)j++;if(heap[j].f>=tail.f)break;heap[i]=heap[j];i=j;}heap[i]=tail;}return a;}
   for(let i=0;i<A.length;i++){const t=A[i];seen[t.id]=stamp;cost[t.id]=t.away;parent[t.id]=-1;origin[t.id]=i;push(t.id,t.away+heuristic(t.id));}
   let end=-1,loops=0;
   while(heap.length&&loops++<N*2){
    const {id,f}=pop();if(f>cost[id]+heuristic(id)+.0001)continue;
    if(goals.has(id)){end=id;break;}
    const x=id%w,y=Math.floor(id/w);
    for(const next of [x>0?id-1:-1,x+1<w?id+1:-1,y>0?id-w:-1,y+1<h?id+w:-1]){
     if(next<0||blocked[next])continue;
     const turn=(parent[id]>=0 && id-parent[id]!==next-id) ? .55 : 0;
     const c=cost[id]+1+turn+Math.min(8,usage[next]*.9);
     if(seen[next]!==stamp||c<cost[next]){seen[next]=stamp;cost[next]=c;parent[next]=id;origin[next]=origin[id];push(next,c+heuristic(next));}
    }
   }
   if(end<0)return null;
   const cells=[];for(let i=end;i>=0;i=parent[i]){cells.push(i);usage[i]++;}
   cells.reverse();const points=A[origin[end]].stub.concat(cells.map(xy),goals.get(end).stub.slice().reverse());
   return simplify(points);
  }
  return route;
 }
 function simplify(points){
  const out=[];
  for(const p of points){const a=out.at(-1),b=out.at(-2);if(a&&a[0]===p[0]&&a[1]===p[1])continue;
   if(b&&((a[0]===b[0]&&a[0]===p[0])||(a[1]===b[1]&&a[1]===p[1])))out.pop();
   out.push(p);
  }return out;
 }
 return {global,related,router};
})();
if(typeof module!=='undefined')module.exports=GrammarLayout;
