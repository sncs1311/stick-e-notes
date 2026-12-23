(()=>{
const el=(h,p)=>{p.insertAdjacentHTML('beforeend',h);return p.lastElementChild};
const sec=el('<section style="padding-top:0"></section>',document.querySelector('#landing #more'));
sec.innerHTML='<h2>What it can do</h2><div class="grid">'+[['Endless canvas','Pan and zoom with no edges, and a minimap so you never get lost.'],['Notes you can shape','Colors, fonts, sizes, highlights, lists and checkboxes. Click once to select, again to open.'],['Shapes and arrows','Boxes, stars and bendable arrows to connect your ideas.'],['Travel points and outline','Save places on the canvas. A hover sidebar lists every note by title, sorted by place.'],['Tidy by design','Snap guides show the pixel gaps. Select many notes to move or recolor them together.'],['Yours to keep','Dark mode, export and open files, and boards saved to your account.']].map(([a,b])=>`<div class="card"><b>${a}</b><p>${b}</p></div>`).join('')+'</div>';
})();
;(()=>{
const css=document.createElement('style');css.textContent=`
.board{position:relative;aspect-ratio:16/10;border:1px solid #ddd;border-radius:14px;background:#fafafa radial-gradient(#0002 1px,transparent 1px) 0 0/18px 18px;overflow:hidden;box-shadow:0 20px 40px -24px #0006}
.board i{position:absolute;width:27%;min-height:30%;padding:2%;color:#111;font:clamp(10px,2.2vw,15px)/1.3 Kalam,cursive;box-shadow:0 8px 12px -6px #0006}.board svg{position:absolute;inset:0;width:100%;height:100%;fill:none;stroke:#111;stroke-width:.5}
#home section{display:grid;gap:36px}#hi{padding-bottom:24px;border-bottom:1px solid #ddd}#home .grid{gap:28px}#home .card{padding:22px;align-content:start;text-align:left}
.thumb{order:-1;width:100%;aspect-ratio:16/9;background:#f6f6f6;border-radius:8px}`;document.head.append(css);
const C={y:'#ffe66d',b:'#9ee6ff',p:'#ff9fb2',g:'#b8f28a'};
const board=(n,d='')=>`<div class="board"><svg viewBox="0 0 100 62" preserveAspectRatio="none"><path d="${d}"/></svg>${n.map(([x,y,c,t])=>`<i style="left:${x}%;top:${y}%;background:${C[c]}">${t}</i>`).join('')}</div>`;
const demo=[board([[5,10,'y','<b>App launch</b><br>Who is it for?'],[37,42,'b','<b>Research</b><br>Ask 5 students'],[68,12,'g','<b>Ship it</b><br>Beta on Friday']],'M32 18Q52 12 50 26M64 36H80V27'),
 board([[6,8,'p','<b>Bio exam</b><br>Cells, DNA'],[38,8,'y','<b>This week</b><br>2 chapters'],[22,54,'b','<b>Weak spot</b><br>Mitosis'],[68,48,'g','<b>Done</b><br>Photosynthesis']],'M32 16H38M51 28V44L36 36'),
 board([[4,30,'b','<b>Trip</b><br>Goa, 4 days'],[38,6,'y','<b>Stay</b><br>Near the beach'],[38,58,'p','<b>Budget</b><br>Split 4 ways'],[70,30,'g','<b>Pack</b><br>Charger, hat']],'M30 24L38 16M30 36L38 44M64 16L70 24M64 44L70 38')];
document.querySelectorAll('.feature .note').forEach((n,i)=>n.outerHTML=demo[(i+1)%3]);
document.querySelector('#landing header').insertAdjacentHTML('beforeend','<div style="margin-top:48px;text-align:left">'+demo[0]+'</div>');
const list=document.querySelector('#list');
const thumbs=()=>list.querySelectorAll('.card').forEach(async c=>{if(c.dataset.t)return;c.dataset.t=1;try{const d=await store.get(new URL(c.querySelector('a').href).searchParams.get('id')),it=d.S?.items||[],
 x=Math.min(0,...it.map(o=>o.x)),y=Math.min(0,...it.map(o=>o.y)),w=Math.max(400,...it.map(o=>o.x+o.w))-x,h=Math.max(250,...it.map(o=>o.y+o.h))-y;
 c.insertAdjacentHTML('beforeend',`<svg class="thumb" viewBox="${x-20} ${y-20} ${w+40} ${h+40}">${it.map(o=>`<rect x="${+o.x}" y="${+o.y}" width="${+o.w}" height="${+o.h}" fill="${/^#\w+$/.test(o.color)?o.color:'#ccc'}"/>`).join('')}</svg>`)}catch(e){}});
new MutationObserver(thumbs).observe(list,{childList:true});thumbs();
})();
;(()=>{
document.head.insertAdjacentHTML('beforeend',`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caveat&family=Lora&family=Roboto+Mono&family=Kalam&display=swap"><style>
header,footer{text-align:left}header p{margin-left:0;margin-right:0}
.board i.t{width:7%;min-height:9%;padding:0}.board b.pin{position:absolute;background:#111;color:#fff;border-radius:20px;padding:2px 10px;font-size:12px}.board .bar2{position:absolute;left:4%;bottom:5%;background:#fff;border:1px solid #ccc;border-radius:8px;padding:4px 10px;font-size:12px}</style>`);
const col=['#ffe66d','#9ee6ff','#ff9fb2','#b8f28a'];
const many=Array.from({length:42},(_,i)=>{const g=i%3;return `<i class="t" style="left:${6+g*32+(i*13%23)}%;top:${8+(i*29%70)}%;background:${col[(g+(i%7==0))%4]};rotate:${i*17%13-6}deg"></i>`}).join('');
const n=(x,y,c,style,t)=>`<i style="left:${x}%;top:${y}%;background:${col[c]};${style}">${t}</i>`;
const pin=(x,y,t)=>`<b class="pin" style="left:${x}%;top:${y}%">📍 ${t}</b>`;
const ex=[
 `<div class="board">${many}<span class="bar2">Zoom 25% · 42 notes</span></div>`,
 `<div class="board">${n(5,8,0,'font:700 26px Caveat,cursive','Big headline')}${n(37,14,1,'font:13px Roboto Mono,monospace','• bullet lists<br>• <u>underline</u><br>• <s>done</s>')}${n(69,8,2,'font:italic 16px Lora,serif','<mark style="background:#fff200">Highlight</mark> what matters')}${n(21,52,3,'font:18px Kalam,cursive;text-align:center','<b>Bold</b> and centred')}<span class="bar2" style="left:52%">Font: Caveat ▾ · 24 px ▾ · <b>B</b> <em>I</em> <u>U</u></span></div>`,
 `<div class="board"><svg viewBox="0 0 100 62" preserveAspectRatio="none"><path stroke-dasharray="2 2" d="M18 18Q45 0 72 22T40 50"/></svg>${[[6,20,0],[13,30,0],[62,28,1],[72,40,1],[28,66,2],[40,72,2]].map(([x,y,c])=>`<i class="t" style="left:${x}%;top:${y}%;background:${col[c]}"></i>`).join('')}${pin(8,8,'1 Exam prep')}${pin(64,16,'2 Trip plan')}${pin(36,54,'3 App ideas')}</div>`];
document.querySelectorAll('.feature .board').forEach((b,i)=>b.outerHTML=ex[i]);
})();
;(()=>{
document.head.insertAdjacentHTML('beforeend','<style>#nav{position:fixed;inset:0 0 auto;z-index:10;display:flex;justify-content:space-between;align-items:center;padding:12px 24px;background:#111;color:#fff}#nav span{display:flex;align-items:center;gap:10px;font-weight:800}#nav img{width:30px;height:30px}#nav #top{position:static;display:inline-block!important;background:#fff;color:#111}#landing{padding-top:64px}</style>');
const nav=document.createElement('nav');nav.id='nav';nav.innerHTML='<span><img src="/icon.svg" alt="">Stick-e-notes</span>';
nav.append(document.querySelector('#top'));document.querySelector('#landing').prepend(nav);
})();
;(()=>{
const home=document.querySelector('#home'),sec=home.querySelector('section'),hi=document.querySelector('#hi'),nw=document.querySelector('#new'),out=document.querySelector('#out'),list=document.querySelector('#list');
document.head.insertAdjacentHTML('beforeend',`<style>#home{background:#f7f7f7;min-height:100vh}#bar{display:flex;justify-content:space-between;align-items:center;background:#111;color:#fff;padding:12px 24px}#bar span{display:flex;align-items:center;gap:10px;font-weight:800}#bar #out{background:#fff;color:#111}#home section{max-width:1100px}#hi{font-size:36px;border:0;padding:0}#home .card{background:#fff}#pick{width:min(760px,94vw)}#pick .grid{grid-template-columns:repeat(auto-fit,minmax(200px,1fr));margin:16px 0}#pick .card{text-align:left;color:#111;align-content:start}#pick svg{width:100%;aspect-ratio:16/10;background:#f4f4f4;border-radius:8px}</style>`);
const bar=document.createElement('nav');bar.id='bar';bar.innerHTML='<span><img src="/icon.svg" width="30" height="30" alt="">Stick-e-notes</span>';bar.append(out);home.prepend(bar);
const old=nw.parentElement;sec.prepend(hi);hi.after(nw);nw.style.justifySelf='start';old.remove();
list.insertAdjacentHTML('beforebegin','<div><h2>Recent canvases</h2><input id="find" placeholder="Search canvases" style="width:100%;margin-top:10px"></div>');
document.querySelector('#find').oninput=e=>list.querySelectorAll('.card').forEach(c=>c.hidden=!c.querySelector('h2').textContent.toLowerCase().includes(e.target.value.toLowerCase()));

const id=()=>crypto.randomUUID().slice(0,8);
const note=(x,y,color,html,w=220,h=200)=>({id:id(),type:'note',x,y,w,h,color,size:20,html});
const cycle=()=>{const P=(deg,r=330)=>[Math.cos(deg*Math.PI/180)*r,Math.sin(deg*Math.PI/180)*r],C=['#ffe66d','#9ee6ff','#b8f28a','#ff9fb2','#d7b8ff'];
 return ['<b>1. Plan</b><br>Pick one goal.','<b>2. Build</b><br>Make a first version.','<b>3. Test</b><br>Try it with people.','<b>4. Learn</b><br>Note what broke.','<b>5. Improve</b><br>Fix it, then plan again.'].flatMap((t,i)=>{const d=i*72-90,[cx,cy]=P(d),p=[P(d+22),P(d+36,345),P(d+50)],x=Math.min(...p.map(q=>q[0])),y=Math.min(...p.map(q=>q[1]));
 return [note(cx-95,cy-75,C[i],t,190,150),{id:id(),type:'curve',x,y,w:Math.max(20,Math.max(...p.map(q=>q[0]))-x),h:Math.max(20,Math.max(...p.map(q=>q[1]))-y),pts:p.map(q=>[q[0]-x,q[1]-y]),color:'#111'}]})};
const T=[['Blank canvas','Start from nothing.',()=>[]],
['Three notes','Three colored notes in a zigzag.',()=>[note(-230,-330,'#ffe66d','<b>First</b><br>Click to edit.'),note(10,-100,'#9ee6ff','<b>Second</b><br>Add a detail.'),note(-230,130,'#ff9fb2','<b>Third</b><br>What is next?')]],
['Checklist','A titled note with six checkboxes.',()=>[note(-160,-210,'#ffe66d','<h3>Checklist</h3><ul class="checks">'+['Read emails','Finish the report','Call a friend','Buy groceries','30 minute walk','Plan tomorrow'].map(t=>`<li>${t}</li>`).join('')+'</ul>',320,400)]],
['Cycle of ideas','Five linked notes that loop around.',cycle]];
const pic=it=>{const x=Math.min(-300,...it.map(o=>o.x))-20,y=Math.min(-200,...it.map(o=>o.y))-20,w=Math.max(300,...it.map(o=>o.x+o.w))-x+20,h=Math.max(200,...it.map(o=>o.y+o.h))-y+20;
 return `<svg viewBox="${x} ${y} ${w} ${h}">${it.map(o=>o.pts?`<path fill="none" stroke="#111" stroke-width="8" d="M${o.pts[0].map((v,i)=>v+[o.x,o.y][i])}Q${o.pts[1].map((v,i)=>v+[o.x,o.y][i])} ${o.pts[2].map((v,i)=>v+[o.x,o.y][i])}"/>`:`<rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="${o.color}"/>`+(o.html.includes('checks')?[1,2,3,4,5,6].map(i=>`<path stroke="#111" stroke-width="8" d="M${o.x+40} ${o.y+60+i*48}h220"/>`).join(''):'')).join('')}</svg>`};
const dlg=document.createElement('dialog');dlg.id='pick';dlg.innerHTML='<h2>New canvas</h2><input id="cname" placeholder="Canvas name (optional)" style="width:100%;margin-top:10px"><div class="grid"></div><button class="alt">Cancel</button>';document.body.append(dlg);
dlg.lastElementChild.onclick=()=>dlg.close();
T.forEach(([name,sub,make])=>{const b=document.createElement('button');b.className='alt card';b.innerHTML=pic(make())+`<b>${name}</b><small>${sub}</small>`;dlg.querySelector('.grid').append(b);
 b.onclick=async()=>{b.disabled=true;try{const c=await store.create(dlg.querySelector('#cname').value.trim()||name);await store.put(c,{S:{items:make(),spots:[]},cam:{x:0,y:0,z:Math.min(1,innerWidth/880,innerHeight/880)}});location.href='canvas.html?id='+c}catch(e){alert(e.message);b.disabled=false}}});
nw.onclick=()=>dlg.showModal();
})();
;(()=>{
const home=document.querySelector('#home'),sec=home.querySelector('section'),hi=document.querySelector('#hi'),nw=document.querySelector('#new'),list=document.querySelector('#list'),find=document.querySelector('#find'),head=find.parentElement,dlg=document.querySelector('#pick'),bar=document.querySelector('#bar');
document.head.insertAdjacentHTML('beforeend',`<style>#wrap{display:grid;grid-template-columns:200px 1fr;min-height:calc(100vh - 66px);transition:grid-template-columns .25s}#wrap.closed{grid-template-columns:0 1fr}#wrap.closed #side{padding:0;border:0;overflow:hidden;visibility:hidden}#side{background:#fff;border-right:1px solid #ddd;padding:20px 14px;display:flex;flex-direction:column;gap:8px;overflow:hidden}#side button{background:#fff;color:#111;text-align:left}#side button.on{background:#111;color:#fff}#home section{margin:0;padding:32px;gap:24px;width:100%;max-width:1100px;align-content:start}#home #new{display:none!important}#quick{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:20px}#quick .card{color:#111}#quick svg,#pick .plus svg{width:100%;aspect-ratio:16/10;background:#f4f4f4;border-radius:8px}#list.l3 .card:nth-child(n+4){display:none}#list.l8 .card:nth-child(n+9){display:none}#burger{background:transparent;color:#fff;font-size:22px;padding:4px 10px}#filebtn{justify-self:start}@media(max-width:700px){#wrap{display:block}#wrap.closed #side{display:none}}</style>`);
const burger=document.createElement('button');burger.id='burger';burger.textContent='☰';burger.title='Open or close the sidebar';burger.setAttribute('aria-label','Toggle sidebar');bar.prepend(burger);
const wrap=document.createElement('div');wrap.id='wrap';const side=document.createElement('aside');side.id='side';wrap.append(side,sec);home.append(wrap);burger.onclick=()=>wrap.classList.toggle('closed');
const title=document.createElement('small');title.textContent='DASHBOARD';sec.prepend(title);
const greet=()=>{if(hi.textContent.startsWith('Hi '))hi.textContent='Welcome '+hi.textContent.slice(3)};new MutationObserver(greet).observe(hi,{childList:true});greet();
const plus='<svg viewBox="0 0 160 100"><path d="M80 28V72M58 50H102" stroke="#111" stroke-width="7" stroke-linecap="round"/></svg>';
const cards=[...dlg.querySelectorAll('.card')];cards[0].classList.add('plus');cards[0].querySelector('svg').outerHTML=plus;cards[0].querySelector('b').textContent='New blank canvas';
const quick=document.createElement('div');quick.id='quick';hi.after(quick);
const pc=document.createElement('button');pc.className='alt card plus';pc.innerHTML=plus+'<b>New canvas</b><small>Choose how to start</small>';pc.onclick=()=>dlg.showModal();quick.append(pc);
cards.slice(1).forEach(src=>{const b=document.createElement('button');b.className='alt card';b.innerHTML=src.innerHTML;b.onclick=()=>src.click();quick.append(b)});

const TYPES='note image rect ellipse diamond arrow rounded triangle rightTriangle pentagon hexagon octagon arrowLeft arrowUp arrowDown star4 star5 star6 heart lightning speech bubble cloud line connector curve elbow pen code ds erdtable uml'.split(' '),TAGS=new Set('B I U S STRIKE STRONG EM BR UL OL LI DIV P SPAN FONT MARK H3 SUB SUP'.split(' ')),PROPS=new Set('color background-color font-size font-family font-weight font-style text-decoration text-align'.split(' '));
const num=(v,lo,hi,d=0)=>Number.isFinite(+v)&&v!==null&&v!==''?Math.max(lo,Math.min(hi,+v)):d,col=c=>/^#[0-9a-f]{3,8}$/i.test(c)?c:'#ffe66d';
function clean(html){const doc=new DOMParser().parseFromString('<body>'+String(html).slice(0,200000),'text/html'),out=document.createElement('div');
 (function walk(s,t){for(const n of s.childNodes){if(n.nodeType==3)t.append(n.textContent);else if(n.nodeType==1&&TAGS.has(n.tagName)){const e=document.createElement(n.tagName);
  const cl=[...n.classList].filter(c=>c=='checks'||c=='done');if(cl.length)e.className=cl.join(' ');
  const st=(n.getAttribute('style')||'').split(';').map(x=>x.split(':')).filter(([p,v])=>v&&PROPS.has(p.trim().toLowerCase())&&/^[\w\s#,.%'"()-]+$/.test(v)&&!/url|expression/i.test(v)).map(([p,v])=>p.trim()+':'+v.trim()).join(';');if(st)e.setAttribute('style',st);
  walk(n,e);t.append(e)}else if(n.nodeType==1&&!/^(SCRIPT|STYLE|IFRAME|OBJECT|EMBED)$/.test(n.tagName))walk(n,t)}})(doc.body,out);return out.innerHTML}
function safe(o){const S=o?.data?.S;if(o?.app!='stick-e-notes'||!Array.isArray(S?.items))throw new Error('This is not a Stick-e-notes file.');
 const items=S.items.slice(0,2000).filter(i=>TYPES.includes(i?.type)).map(i=>{const r={id:/^[\w-]{1,40}$/.test(i.id)?i.id:crypto.randomUUID().slice(0,8),type:i.type,x:num(i.x,-1e6,1e6),y:num(i.y,-1e6,1e6),w:num(i.w,20,5000,200),h:num(i.h,20,5000,200),color:col(i.color),size:num(i.size,10,96,20),rot:num(i.rot,-360,360)};if(/^[\w-]{1,40}$/.test(i.tp))r.tp=i.tp;
  if(i.type=='note')r.html=clean(i.html||'');const MARKS=['none','arrow','open','triangle','diamond','diamondf','dot','one','many','zeroone','onemany','zeromany','oneonly'];if(MARKS.includes(i.ms))r.ms=i.ms;if(MARKS.includes(i.me))r.me=i.me;if(i.dash)r.dash=true;if(i.type=='ds'){r.k=['process','terminator','decision','data','document','predefined','database','circle','prep','entity','weak','attr','key','multi','derived','rel','weakrel'].includes(i.k)?i.k:'process';r.label=String(i.label||'').slice(0,500);r.fs=num(i.fs,9,48,15)}if(i.type=='erdtable'||i.type=='uml'){r.txt=String(i.txt||'').slice(0,5000);r.fs=num(i.fs,9,48,14)}if(i.type=='code'){r.code=String(i.code||'').slice(0,100000);r.lang=['auto','plaintext','javascript','typescript','python','java','c','cpp','csharp','go','rust','php','ruby','swift','kotlin','sql','xml','css','json','bash','yaml','markdown'].includes(i.lang)?i.lang:'auto';r.theme=['slate','graphite','midnight','forest','plum','ink'].includes(i.theme)?i.theme:'slate';r.ln=i.ln!==false;r.fs=num(i.fs,10,32,14)}if(i.type=='pen'){if(typeof i.d!='string'||!/^[MLQHVZmlqhvz0-9 ,.\-]{1,200000}$/.test(i.d))return null;r.d=i.d;r.vb=[num(i.vb?.[0],1,5000,10),num(i.vb?.[1],1,5000,10)];r.sw=num(i.sw,.5,40,3)}if(i.locked)r.locked=true;if(Number.isFinite(+i.z))r.z=num(i.z,-1e5,1e5);if(Array.isArray(i.att)&&i.att.length==3)r.att=i.att.map(t=>t&&/^[\w-]{1,40}$/.test(t.id)?{id:t.id,fx:num(t.fx,0,1),fy:num(t.fy,0,1)}:null);if(i.type=='image'){const u=typeof i.src=='string'?i.src:'';if(!(/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+\/=]+$/.test(u)||(window.CONFIG?.url&&u.startsWith(window.CONFIG.url+'/storage/v1/object/public/board-images/'))))return null;r.src=u}
  if(Array.isArray(i.pts)&&i.pts.length==3)r.pts=i.pts.map(p=>[num(p?.[0],-1e6,1e6),num(p?.[1],-1e6,1e6)]);return r}).filter(Boolean);
 const spots=(Array.isArray(S.spots)?S.spots:[]).slice(0,100).map(s=>({id:/^[\w-]{1,40}$/.test(s?.id)?s.id:crypto.randomUUID().slice(0,8),name:String(s?.name||'Spot').slice(0,60),x:num(s?.x,-1e6,1e6),y:num(s?.y,-1e6,1e6),z:num(s?.z,.1,4,1),vw:num(s?.vw,50,1e6,1000),vh:num(s?.vh,50,1e6,700),view:!!s?.view,r:Array.isArray(s?.r)&&s.r.length==4?s.r.map(n=>num(n,-1e6,1e6)):undefined}));
 const c=o.data.cam||{},out={items,spots};if(/^hsl\(\d{1,3} \d{1,3}% \d{1,3}%\)$/.test(S.bg))out.bg=S.bg;return{S:out,cam:{x:num(c.x,-1e6,1e6),y:num(c.y,-1e6,1e6),z:num(c.z,.1,4,1)}}}
const file=document.createElement('input');file.type='file';file.accept='.json,application/json';file.hidden=true;
const fb=document.createElement('button');fb.id='filebtn';fb.className='alt';fb.textContent='Open a file from this computer';fb.onclick=()=>file.click();
file.onchange=async()=>{const f=file.files[0];file.value='';if(!f)return;try{if(f.size>8e6)throw new Error('File is too big.');const o=JSON.parse(await f.text()),data=safe(o),id=await store.create(String(o.name||f.name.replace(/\.json$/,'')).slice(0,80));await store.put(id,data);location.href='canvas.html?id='+id}catch(e){alert(e.message||'Could not open this file.')}};
head.after(fb);fb.after(file);
const addExport=()=>list.querySelectorAll('.card').forEach(c=>{if(c.dataset.x)return;c.dataset.x=1;const id=new URL(c.querySelector('a').href).searchParams.get('id'),b=document.createElement('button');b.className='alt';b.textContent='Export file';
 b.onclick=async()=>{try{const name=c.querySelector('h2').textContent,blob=new Blob([JSON.stringify({app:'stick-e-notes',v:1,name,data:await store.get(id)})],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name.replace(/[^\w -]/g,'_')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1e4)}catch(e){alert(e.message)}};c.querySelector('a').after(b)});
new MutationObserver(addExport).observe(list,{childList:true});addExport();

const modes=[['New',0],['Open',1],['Recent',2]],btns=[];
const view=v=>{btns.forEach((b,i)=>b.classList.toggle('on',i==v));quick.hidden=v!=0;fb.hidden=v!=1;find.hidden=v!=1;head.querySelector('h2').textContent=['Recent canvases','All canvases','Recent canvases'][v];list.classList.remove('l3','l8');if(v!=1)list.classList.add(v?'l8':'l3');find.value='';list.querySelectorAll('.card').forEach(c=>c.hidden=false)};
modes.forEach(([t,v])=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>view(v);side.append(b);btns.push(b)});view(0);
})();
;(()=>{document.head.insertAdjacentHTML('beforeend',`<style>#list{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:20px}#list .card{align-content:start}#list .thumb{aspect-ratio:16/10;max-height:150px}#list .card>a.btn,#list .card>button{display:block;width:100%;text-align:center;font:inherit;font-weight:600;padding:10px 14px;border-radius:8px;line-height:1.4;box-sizing:border-box}#list .card>button.alt{background:#fff;color:#111;border:1px solid #ccc}</style>`)})();
;(()=>{document.head.insertAdjacentHTML('beforeend','<style>#bar{justify-content:flex-start!important;gap:14px}#bar #out{margin-left:auto}</style>')})();

;(()=>{document.head.insertAdjacentHTML('beforeend','<style>@keyframes pop{from{opacity:0;scale:.92;filter:blur(8px)}to{opacity:1;scale:1;filter:blur(0)}}dialog{border-radius:28px!important;border:1px solid #ddd}dialog[open]{animation:pop .45s cubic-bezier(.2,.9,.25,1.12) both}dialog::backdrop{background:rgba(0,0,0,.3);backdrop-filter:blur(6px)}.card,.card.alt,button.card{border-radius:22px!important;transition:transform .45s cubic-bezier(.34,1.5,.5,1),box-shadow .3s}.card:hover{transform:translateY(-3px);box-shadow:0 14px 30px -14px #0004}button,.btn{border-radius:999px;transition:transform .45s cubic-bezier(.34,1.6,.5,1),background .2s}button:active,.btn:active{transform:scale(.94)}input{border-radius:999px;padding-left:16px}.thumb,#quick svg,#pick svg{border-radius:14px}#side{border-radius:0 24px 24px 0}#bar{border-radius:0 0 24px 24px}.board{border-radius:24px}.grid .card,#list .card{overflow:hidden}</style>')})();