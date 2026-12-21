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
el('<p style="margin-top:40px"><b>Tips:</b> double-click a note to write. Pinch or Ctrl+scroll to zoom. Press ? on a canvas to replay the tutorial.</p>',home);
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