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