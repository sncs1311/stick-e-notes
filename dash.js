(()=>{
const el=(h,p)=>{p.insertAdjacentHTML('beforeend',h);return p.lastElementChild};
const sec=el('<section style="padding-top:0"></section>',document.querySelector('#landing #more'));
sec.innerHTML='<h2>Everything inside</h2><div class="grid">'+[['Canvas','Endless pan, 10% to 400% zoom, minimap, back to centre.'],['Notes','Seven colors, seven fonts, sizes, highlight, lists, alignment.'],['Shapes','Over 20 shapes, plus straight, curved and elbow arrows.'],['Travel points','Name a spot and glide back to it.'],['View and edit modes','Explore on touchscreens without moving anything.'],['Safety net','Undo, redo and automatic saving.'],['Accounts','Email, Google or GitHub sign-in.'],['Specs','Runs in the browser. Plain HTML and JavaScript, Supabase storage, hosted on Vercel.']].map(([a,b])=>`<div class="card"><b>${a}</b><p>${b}</p></div>`).join('')+'</div>';
const home=document.querySelector('#home section'),list=document.querySelector('#list');
const note=(x,color,html)=>({id:crypto.randomUUID().slice(0,8),type:'note',x,y:-100,w:220,h:200,color,size:20,html});
const T={'To-do board':['To do','Doing','Done'],'Brainstorm':['Big idea','What if…','Next step'],'Study planner':['Topics','This week','Revise']};
const box=document.createElement('div');box.innerHTML='<h2>Start from a template</h2><div class="grid"></div><h2 style="margin-top:40px">Your canvases</h2><input id="find" placeholder="Search canvases" style="width:100%;margin-top:10px">';list.before(box);
for(const[name,heads]of Object.entries(T)){const b=el(`<button class="alt card"><b>${name}</b><small>${heads.join(' · ')}</small></button>`,box.querySelector('.grid'));
 b.onclick=async()=>{b.disabled=true;try{const id=await store.create(name);await store.put(id,{S:{items:heads.map((h,i)=>note(i*260-370,['#ffe66d','#9ee6ff','#b8f28a'][i],`<b>${h}</b>`)),spots:[]},cam:{x:0,y:0,z:1}});location.href='canvas.html?id='+id}catch(e){alert(e.message);b.disabled=false}}}
box.querySelector('#find').oninput=e=>list.querySelectorAll('.card').forEach(c=>c.hidden=!c.firstChild.textContent.toLowerCase().includes(e.target.value.toLowerCase()));
el('<p style="margin-top:40px"><b>Tips:</b> click a note to open it. Pinch or Ctrl+scroll to zoom. Press ? on a canvas to replay the tutorial.</p>',home);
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
.board i.t{width:7%;min-height:9%;padding:0}.board b.pin{position:absolute;background:#111;color:#fff;border-radius:20px;padding:2px 10px;font-size:12px}.board .bar2{position:absolute;left:4%;bottom:5%;background:#fff;border:1px solid #ccc;border-radius:8px;padding:4px 10px;font-size:12px}
#home{display:grid;grid-template-columns:220px 1fr;min-height:100vh;background:#f7f7f7}#home[hidden]{display:none}
#home aside{background:#fff;border-right:1px solid #ddd;padding:24px 18px;display:flex;flex-direction:column;gap:14px;position:sticky;top:0;height:100vh}#home aside a{text-decoration:none}#home aside #out{margin-top:auto}
#home section{max-width:none;width:100%;margin:0;padding:32px;align-content:start}#hi{padding:0;border:0;font-size:34px}
.head{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px}.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:16px}
.stats div,#home .card{background:#fff;border:1px solid #ddd;border-radius:12px}.stats div{padding:18px}.stats b{display:block;font-size:28px}
@media(max-width:700px){#home{grid-template-columns:1fr}#home aside{position:static;height:auto;flex-direction:row;flex-wrap:wrap;align-items:center}#home section{padding:20px}}</style>`);
const home=document.querySelector('#home'),sec=home.querySelector('section'),hi=document.querySelector('#hi'),nw=document.querySelector('#new'),out=document.querySelector('#out'),list=document.querySelector('#list');
home.insertAdjacentHTML('afterbegin','<aside><b>Stick-e-notes</b><a href="#hi">Dashboard</a><a href="#tpl">Templates</a><a href="#list">My canvases</a></aside>');
home.querySelector('aside').append(out);
const old=nw.parentElement,head=document.createElement('div');head.className='head';head.append(hi,nw);sec.prepend(head);old.remove();
head.insertAdjacentHTML('afterend','<div class="stats"><div>Canvases<b id="s1">–</b></div><div>Notes<b id="s2">–</b></div><div>Last edited<b id="s3">–</b></div><div>Continue<b><a id="s4" href="#list">–</a></b></div></div>');
[...sec.querySelectorAll('h2')][0].id='tpl';
let run=0;const stats=async()=>{const id=++run;try{const l=await store.list();let n=0;for(const b of l)n+=((await store.get(b.id)).S?.items||[]).filter(o=>o.type=='note').length;if(id!=run)return;
 const $=s=>document.querySelector(s);$('#s1').textContent=l.length;$('#s2').textContent=n;$('#s3').textContent=l[0]?new Date(l[0].updated_at).toLocaleDateString():'Never';if(l[0]){$('#s4').textContent=l[0].name;$('#s4').href='canvas.html?id='+l[0].id}}catch(e){}};
store.user().then(u=>{if(u){stats();new MutationObserver(stats).observe(list,{childList:true})}});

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
const sec=document.querySelector('#home section'),tpl=document.querySelector('#tpl');if(!tpl)return;
const grid=tpl.nextElementSibling,title=grid.nextElementSibling,find=document.querySelector('#find'),list=document.querySelector('#list'),head=sec.querySelector('.head'),stats=sec.querySelector('.stats'),tips=sec.lastElementChild;
document.head.insertAdjacentHTML('beforeend','<style>#home aside a{padding:8px 10px;border-radius:8px;cursor:pointer}#home aside a.on{background:#111;color:#fff}#list.recent .card:nth-child(n+4){display:none}</style>');
const links=[...document.querySelectorAll('#home aside a')];
const show=v=>{links.forEach((a,i)=>a.classList.toggle('on',i==v));head.hidden=stats.hidden=tips.hidden=v!=0;tpl.hidden=grid.hidden=v!=1;title.hidden=v==1;find.hidden=v!=2;title.textContent=v==0?'Recent canvases':'My canvases';list.hidden=v==1;list.classList.toggle('recent',v==0);find.value='';list.querySelectorAll('.card').forEach(c=>c.hidden=false);scrollTo(0,0)};
links.forEach((a,i)=>a.onclick=e=>{e.preventDefault();show(i)});show(0);

const id=()=>crypto.randomUUID().slice(0,8);
const note=(x,y,color,html,w=220,h=200)=>({id:id(),type:'note',x,y,w,h,color,size:20,html});
const arrow=x=>({id:id(),type:'connector',x,y:-10,w:100,h:20,pts:[[0,10],[50,10],[100,10]],color:'#111'});
const T=[['Three notes','A zigzag to start from',()=>[note(-230,-330,'#ffe66d','<b>First thought</b><br>Click to edit me.'),note(10,-100,'#9ee6ff','<b>Second</b><br>Add a detail here.'),note(-230,130,'#ff9fb2','<b>Third</b><br>What happens next?')]],
 ['Checklist','Six tasks with checkboxes',()=>[note(-160,-190,'#ffe66d','<b>Today</b><ul class="checks">'+['Read emails','Finish the report','Call a friend','Buy groceries','30 minute walk','Plan tomorrow'].map(t=>`<li>${t}</li>`).join('')+'</ul>',320,370)]],
 ['Connected ideas','Three notes showing a relation',()=>[note(-430,-100,'#ff9fb2','<b>Problem</b><br>I forget my ideas.'),arrow(-210),note(-110,-100,'#ffe66d','<b>Idea</b><br>Put them on one canvas.'),arrow(110),note(210,-100,'#b8f28a','<b>Action</b><br>Add one note a day.')]]];
grid.innerHTML='';
T.forEach(([name,sub,make])=>{const b=document.createElement('button');b.className='alt card';b.innerHTML=`<b>${name}</b><small>${sub}</small>`;grid.append(b);
 b.onclick=async()=>{b.disabled=true;try{const c=await store.create(name);await store.put(c,{S:{items:make(),spots:[]},cam:{x:0,y:0,z:innerWidth<700?.45:1}});location.href='canvas.html?id='+c}catch(e){alert(e.message);b.disabled=false}}});
})();