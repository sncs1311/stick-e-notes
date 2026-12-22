(()=>{
const css=document.createElement('style');css.textContent=`
#tools{left:50%;transform:translateX(-50%);width:max-content}
#side{display:flex;flex-direction:column}#map{order:9;margin-top:6px}#spots small{display:none}#spots .row button:first-child{justify-content:flex-start;text-align:left}
details{position:relative}summary{cursor:pointer;padding:6px 10px;list-style:none}#grid{position:absolute;top:42px;left:0;width:232px;display:grid;grid-template-columns:repeat(5,1fr);gap:4px;background:#fff;padding:8px;border:1px solid #ddd;border-radius:10px;max-height:55vh;overflow:auto}
.viewing #tools [data-add],.viewing #tools details,.viewing #colors,.viewing #imgBtn,.viewing #fmt,.viewing .rz,.viewing .it>b,.viewing .rot{display:none!important}
.it>b,.rot{display:none;position:absolute;width:18px;height:18px;margin:-9px;border-radius:50%;background:#fff;border:3px solid #111;cursor:grab;touch-action:none}.sel>b,.sel .rot{display:block}.rot{left:50%;top:-24px}.link .rz{display:none!important}
#tour{position:fixed;z-index:50;left:50%;top:50%;transform:translate(-50%,-50%);width:min(320px,90vw);background:#fff;color:#111;border:2px solid #111;border-radius:12px;padding:18px;box-shadow:0 0 0 100vmax #0004}#tour div{display:flex;justify-content:space-between;margin-top:12px}.lit{outline:3px solid #111;outline-offset:4px}`;
document.head.append(css);
const f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Caveat&family=Inter&family=Lora&family=Roboto+Mono&display=swap';document.head.append(f);

const poly=p=>`<path d="M${p}Z"/>`,star=n=>poly([...Array(n*2)].map((_,i)=>{const a=i*Math.PI/n-Math.PI/2,r=i%2?22:50;return (50+r*Math.cos(a)).toFixed(1)+' '+(50+r*Math.sin(a)).toFixed(1)}).join('L'));
Object.assign(SH,{rounded:'<rect width="100" height="100" rx="22"/>',triangle:poly('50 0L100 100L0 100'),rightTriangle:poly('0 0L100 100L0 100'),pentagon:poly('50 0L100 38L81 100L19 100L0 38'),hexagon:poly('25 0L75 0L100 50L75 100L25 100L0 50'),octagon:poly('30 0L70 0L100 30L100 70L70 100L30 100L0 70L0 30'),arrowLeft:poly('100 35H40V8L0 50L40 92V65H100'),arrowUp:poly('35 100V40H8L50 0L92 40H65V100'),arrowDown:poly('35 0V60H8L50 100L92 60H65V0'),star4:star(4),star5:star(5),star6:star(6),heart:poly('50 100C-30 45 15-20 50 25C85-20 130 45 50 100'),lightning:poly('45 0L75 30L62 35L85 60L73 65L100 100L40 72L55 65L18 47L36 37L0 17'),speech:poly('0 0H100V72H45L20 100L25 72H0'),bubble:poly('50 0C116 0 116 78 45 78L15 100L24 73C-22 55-8 0 50 0'),cloud:poly('25 80C-5 80-5 40 20 40C15 5 60-5 68 22C105 15 112 80 75 80C65 102 35 102 25 80')});
const LINKS={line:'╱',connector:'→',curve:'↷',elbow:'↱'};

const mk=make,pl=place;
function draw(o){const e=els.get(o.id),[a,c,b]=o.pts,d=o.type=='curve'?`M${a}Q${c} ${b}`:o.type=='elbow'?`M${a}H${c[0]}V${b[1]}H${b[0]}`:`M${a}L${b}`;
 e.querySelector('.ln').setAttribute('d',d);e.querySelectorAll('b').forEach((h,i)=>{h.style.left=o.pts[i][0]+'px';h.style.top=o.pts[i][1]+'px';h.hidden=i==1&&!/curve|elbow/.test(o.type)})}
make=o=>{if(LINKS[o.type]){o.pts||=[[0,o.h],[o.type=='elbow'?o.w:o.w/4,o.h/4],[o.w,0]];const e=document.createElement('div');e.className='it link';e.dataset.id=o.id;
  e.innerHTML=`<svg><marker id="m${o.id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z"/></marker><path class="ln" fill="none" stroke="#111" stroke-width="3" ${o.type=='line'?'':`marker-end="url(#m${o.id})"`}/></svg><b></b><b></b><b></b>`;
  els.set(o.id,e);world.insertBefore(e,ghost);pl(o);draw(o);
  e.querySelectorAll('b').forEach((h,i)=>{h.onpointerdown=v=>{v.stopPropagation();snap();h.setPointerCapture(v.pointerId)};h.onpointermove=v=>{v.stopPropagation();if(!h.hasPointerCapture(v.pointerId))return;const p=toWorld(v.clientX,v.clientY);o.pts[i]=[p.x-o.x,p.y-o.y];draw(o);save()}})}
 else{mk(o);if(o.type!='note'){const e=els.get(o.id),r=document.createElement('i');r.className='rot';e.append(r);
  r.onpointerdown=v=>{v.stopPropagation();snap();r.setPointerCapture(v.pointerId)};r.onpointermove=v=>{v.stopPropagation();if(!r.hasPointerCapture(v.pointerId))return;const p=toWorld(v.clientX,v.clientY);o.rot=Math.round(Math.atan2(p.y-o.y-o.h/2,p.x-o.x-o.w/2)*180/Math.PI+90);place(o);save()}}}};
place=o=>{pl(o);if(o.type!='note')els.get(o.id).style.rotate=(o.rot||0)+'deg'};

const tools=$('#tools');
tools.querySelectorAll('[data-add]:not([data-add=note])').forEach(b=>b.remove());
const dd=document.createElement('details');dd.innerHTML='<summary>Shapes ▾</summary><div id="grid"></div>';$('#imgBtn').before(dd);
[...Object.keys(LINKS),...Object.keys(SH)].forEach(k=>{const b=btn(LINKS[k]||`<svg viewBox="0 0 100 100">${SH[k]}</svg>`,k,()=>{setTool(k);dd.open=false},$('#grid'));b.dataset.add=k});

let redo=[];const sn=snap;snap=()=>{redo=[];sn()};
const swap=(from,to)=>{if(!from.length)return;to.push(JSON.stringify(S));S=JSON.parse(from.pop());render();save()};
undo=()=>swap(hist,redo);$('#undo').textContent='↶';$('#undo').title='Undo';$('#undo').onclick=undo;
const rd=btn('↷','Redo',()=>swap(redo,hist),tools);
addEventListener('keydown',v=>{if((v.ctrlKey||v.metaKey)&&v.key=='y'&&!editing){v.preventDefault();rd.click()}});

let viewing=false;const down=view.onpointerdown,dbl=view.ondblclick;
view.onpointerdown=v=>down(viewing?{pointerId:v.pointerId,clientX:v.clientX,clientY:v.clientY,target:view,preventDefault(){v.preventDefault()}}:v);
view.ondblclick=v=>viewing||dbl(v);
const mode=m=>{viewing=m;setTool(null);stopEdit();select(null);document.body.classList.toggle('viewing',m);hand.classList.toggle('on',m);pen.classList.toggle('on',!m)};
const hand=btn('✋ View','View mode: move around only',()=>mode(true),tools),pen=btn('✏️ Edit','Edit mode',()=>mode(false),tools);pen.classList.add('on');

let range;const font=document.createElement('select');font.title='Font';
['Kalam','Caveat','Inter','Lora','Roboto Mono','Arial','Georgia'].forEach(n=>font.add(new Option(n,n)));fmt.prepend(font);
font.onchange=()=>{if(editing&&range){els.get(editing.id).firstChild.focus();getSelection().removeAllRanges();getSelection().addRange(range)}cmd('fontName',font.value);state()};
const q=c=>fmt.querySelector(`[title="${c}"]`),ST={Bold:'bold',Italic:'italic',Underline:'underline',Strikethrough:'strikeThrough','Bullet list':'insertUnorderedList','Numbered list':'insertOrderedList','Align left':'justifyLeft','Align centre':'justifyCenter','Align right':'justifyRight'};
const lit=()=>editing&&/255, 242, 0/.test(document.queryCommandValue('backColor')),red=()=>editing&&/196, 21, 15/.test(document.queryCommandValue('foreColor'));
function state(){for(const[t,c]of Object.entries(ST))q(t).classList.toggle('on',!!editing&&document.queryCommandState(c));q('Highlight').classList.toggle('on',!!lit());q('Red text').classList.toggle('on',!!red());
 if(editing){const s=getSelection();if(s.rangeCount)range=s.getRangeAt(0).cloneRange();font.value=document.queryCommandValue('fontName').replace(/"/g,'').split(',')[0]}}
q('Highlight').onclick=()=>{cmd('hiliteColor',lit()?'transparent':'#fff200');state()};
q('Red text').onclick=()=>{cmd('foreColor',red()?'#14211f':'#c4150f');state()};
document.addEventListener('selectionchange',state);fmt.addEventListener('click',state);

const steps=[['#tools [data-add=note]','Add a note: pick it, then click the canvas. A red preview means it overlaps another note.'],['#colors','Pick a color. With several items selected, it recolors them all.'],['#tools details','Shapes and arrows. Drag the round handles to bend, resize or rotate.'],[null,'Click a note once to select it, and again to open and edit it. Dark text buttons are switched on.'],['#selbtn','Select: drag a box around items, or hold Ctrl and drag. On touch, press and hold then drag. Move, recolor or delete them together.'],['#tools [title^="Snap"]','Snap shows pink guides and pixel gaps as you drag. Hold Alt to skip snapping.'],['#tools [title^="View"]','View mode moves around without shifting anything. Edit mode changes things.'],['#bg','Tint the canvas background with the color wheel.'],['#tools [title="Dark mode"],#tools [title="Light mode"]','Switch between dark and light canvas.'],['#oltab','Hover these lines to open your outline. Click a title to jump to that note, or use the ⋯ menu to move it between travel points.'],['#zoom','Zoom in and out, or jump back to the centre.'],['#side','Save travel points here. They claim the notes inside the view. Click the minimap to move around.']];
let n=0,card;
function tour(){document.querySelector('.lit')?.classList.remove('lit');card?.remove();if(n>=steps.length){try{localStorage.setItem('sen-tour2',1)}catch(e){}return}
 const[s,t]=steps[n];s&&$(s)?.classList.add('lit');card=document.createElement('section');card.id='tour';card.innerHTML=`<small>${n+1} of ${steps.length}</small><p>${t}</p><div></div>`;document.body.append(card);
 btn('Skip','Skip tutorial',()=>{n=steps.length;tour()},card.lastChild);btn(n==steps.length-1?'Done':'Next','Next',()=>{n++;tour()},card.lastChild)}
btn('?','Help',()=>{mode(false);n=0;tour()},tools);
if(!localStorage.getItem('sen-tour2'))tour();
})();
;(()=>{
const css=document.createElement('style');css.textContent=`
.sel{outline:2px dashed #111;outline-offset:2px}.it .rz{display:none!important}
.link{pointer-events:none;outline:0!important}.link b{pointer-events:auto}.link .hit{pointer-events:stroke;cursor:move;stroke:transparent;stroke-width:18;fill:none}
.it>s{display:none;position:absolute;width:12px;height:12px;margin:-6px;background:#fff;border:2px solid #111;touch-action:none}.sel>s{display:block}.viewing .it>s{display:none}
#ghost{background:transparent;padding:0;font-size:12px}#ghost.note,#ghost.image{background:var(--g)}#ghost svg{width:100%;height:100%;position:absolute;inset:0;overflow:visible}#ghost.bad{background:#f003!important;border-color:#c00}
#fmt.mini>:not([title=Delete]):not([title=Duplicate]){display:none}
#tools button svg.ico{stroke-width:2;width:18px;height:18px;margin-right:4px}
#wheel{position:absolute;top:42px;right:0;width:150px;height:150px;border-radius:50%;border:2px solid #111;cursor:crosshair;background:radial-gradient(closest-side,#fff,#fff0),conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red)}
#tour{transform:none}`;document.head.append(css);

const mk=make;make=o=>{mk(o);const e=els.get(o.id);
 if(e.classList.contains('link')){const ln=e.querySelector('.ln'),hit=ln.cloneNode();hit.setAttribute('class','hit');hit.removeAttribute('marker-end');['stroke','stroke-width'].forEach(a=>hit.removeAttribute(a));ln.after(hit);new MutationObserver(()=>hit.setAttribute('d',ln.getAttribute('d'))).observe(ln,{attributeFilter:['d']});return}
 for(const[x,y]of[[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]]){const h=document.createElement('s');h.style.cssText=`left:${(x+1)*50}%;top:${(y+1)*50}%;cursor:${x&&y?(x==y?'nwse':'nesw'):x?'ew':'ns'}-resize`;e.append(h);let b;
  h.onpointerdown=v=>{v.stopPropagation();v.preventDefault();snap();b={...o,px:v.clientX,py:v.clientY};h.setPointerCapture(v.pointerId)};
  h.onpointermove=v=>{v.stopPropagation();if(!h.hasPointerCapture(v.pointerId))return;const r=(b.rot||0)*Math.PI/180,C=Math.cos(r),N=Math.sin(r),dx=(v.clientX-b.px)/cam.z,dy=(v.clientY-b.py)/cam.z;
   o.w=Math.max(30,b.w+x*(dx*C+dy*N));o.h=Math.max(30,b.h+y*(dy*C-dx*N));const u=x*(o.w-b.w)/2,w=y*(o.h-b.h)/2;o.x=b.x+b.w/2+u*C-w*N-o.w/2;o.y=b.y+b.h/2+u*N+w*C-o.h/2;place(o);drawMap();save()}}};

const mg=moveGhost;moveGhost=p=>{mg(p);const bad=ghost.classList.contains('bad');ghost.className=(bad?'bad ':'')+(tool=='note'||tool=='image'?tool:'');ghost.style.setProperty('--g',color);ghost.style.background='';
 if(SH[tool])ghost.innerHTML=`<svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="${color}">${SH[tool]}</svg>${bad?'Overlaps':''}`;
 else if(tool!='note'&&tool!='image')ghost.innerHTML=`<svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke="#111" stroke-width="2"><path d="${tool=='curve'?'M0 100Q25 25 100 0':tool=='elbow'?'M0 100H100V0':'M0 100L100 0'}"/></svg>`};
view.ondblclick=v=>{if(document.body.classList.contains('viewing'))return;const p=toWorld(v.clientX,v.clientY),o=[...S.items].reverse().find(o=>o.type=='note'&&p.x>o.x&&p.x<o.x+o.w&&p.y>o.y&&p.y<o.y+o.h);if(o)edit(o)};

const tools=$('#tools'),dd=tools.querySelector('details'),sl=select;
select=o=>{sl(o);if(o){dd.open=false;fmt.classList.toggle('mini',o.type!='note');fmt.style.top=tools.getBoundingClientRect().bottom+8+'px'}};
document.addEventListener('pointerdown',v=>{const t=v.target;if(!dd.contains(t))dd.open=false;if(!t.closest('#wheel,#bg'))$('#wheel')?.remove();if(t.closest('#tools,#side,#zoom')&&!t.closest('#colors'))select(null)},true);

const svg=d=>`<svg class="ico" viewBox="0 0 24 24"><path d="${d}"/></svg>`;
tools.querySelector('[title^="View"]').innerHTML=svg('M8 12V5a1.5 1.5 0 013 0v6-7a1.5 1.5 0 013 0v7-5a1.5 1.5 0 013 0v7-3a1.5 1.5 0 013 0v5c0 4-3 7-7 7-3 0-5-2-7-5l-2-4c1-2 3-1 4 1')+'View';
tools.querySelector('[title="Edit mode"]').innerHTML=svg('M4 20l1-4L16 5l3 3L8 19zM14 7l3 3')+'Edit';

const tint=()=>{const c=S.bg,st=document.documentElement.style;if(!c)return['--mat','--line','--major'].forEach(k=>st.removeProperty(k));st.setProperty('--mat',c)};
const pt=paint;paint=()=>{tint();pt()};
const bg=btn('<span class="sw" style="display:block;background:conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red)"></span>','Canvas color',()=>{if($('#wheel'))return $('#wheel').remove();const w=document.createElement('div');w.id='wheel';tools.append(w);
 w.onclick=v=>{const r=w.getBoundingClientRect(),x=v.clientX-r.left-75,y=v.clientY-r.top-75,s=Math.min(1,Math.hypot(x,y)/75),h=(Math.atan2(y,x)*180/Math.PI+450)%360;snap();S.bg=`hsl(${h|0} ${s*70|0}% ${96-s*12|0}%)`;paint()}},tools);bg.id='bg';

const near=()=>{const c=$('#tour');if(!c)return;const t=document.querySelector('.lit');let x=(innerWidth-c.offsetWidth)/2,y=(innerHeight-c.offsetHeight)/2;
 if(t&&t.offsetWidth){const r=t.getBoundingClientRect();x=r.left+r.width/2-c.offsetWidth/2;y=r.bottom+12;if(y+c.offsetHeight>innerHeight)y=r.top-c.offsetHeight-12;if(y<8){y=innerHeight-c.offsetHeight-8;x=r.left-c.offsetWidth-12}}
 c.style.left=Math.max(8,Math.min(x,innerWidth-c.offsetWidth-8))+'px';c.style.top=Math.max(8,y)+'px'};
new MutationObserver(near).observe(document.body,{childList:true});near();addEventListener('resize',near);
addEventListener('DOMContentLoaded',()=>setTimeout(paint,600));
})();
;(()=>{
const css=document.createElement('style');css.textContent='#view{background-image:radial-gradient(circle,#0004 1.3px,transparent 1.8px)!important}';document.head.append(css);
const prev=paint;paint=()=>{prev();let g=40*cam.z;while(g<18)g*=2;const x=innerWidth/2-cam.x*cam.z-g/2,y=innerHeight/2-cam.y*cam.z-g/2;view.style.backgroundSize=`${g}px ${g}px`;view.style.backgroundPosition=`${x}px ${y}px`};
const sel2=document.createElement('select');sel2.title='Text size';[12,14,16,18,20,24,28,32,40,48,64].forEach(n=>sel2.add(new Option(n+' px',n)));
fmt.querySelector('select').after(sel2);let r;
const current=()=>{const s=getSelection();return editing&&!s.isCollapsed?parseFloat(getComputedStyle(s.anchorNode.parentElement).fontSize):sel?.size};
document.addEventListener('selectionchange',()=>{const s=getSelection();if(editing&&s.rangeCount&&els.get(editing.id).contains(s.anchorNode)){r=s.getRangeAt(0).cloneRange();sel2.value=Math.round(current())}});
sel2.onpointerdown=()=>{if(sel?.size)sel2.value=Math.round(current())};
sel2.onchange=()=>{if(editing&&r){els.get(editing.id).firstChild.focus();getSelection().removeAllRanges();getSelection().addRange(r)}size(+sel2.value-current())};
})();
;(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>.txt{white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word;overflow-x:hidden;min-width:0}
ul.checks{list-style:none;padding:0!important;margin:6px 0}ul.checks li{position:relative;padding-left:28px;min-height:1.5em;border-bottom:1px solid #0006;margin-bottom:4px}ul.checks li::before{content:'';position:absolute;left:2px;top:.25em;width:.8em;height:.8em;border:2px solid #111;border-radius:3px;cursor:pointer}ul.checks li.done{text-decoration:line-through}ul.checks li.done::before{content:'✓';line-height:.8em;background:#fff}
#veil{position:fixed;inset:0;z-index:15;background:#0003;backdrop-filter:blur(5px)}
.it.open{position:fixed!important;left:50%!important;top:56%!important;translate:-50% -50%!important;rotate:none!important;z-index:16;outline:0!important;box-shadow:0 30px 60px -20px #0009!important;cursor:auto;transition:none!important}.open::before,.open::after,.open>s{display:none!important}</style>`);
const veil=document.createElement('div');veil.id='veil';veil.hidden=true;veil.style.display='none';document.body.append(veil);
let card=null,at=0;
const home=(e,o)=>{const k=parseFloat(e.style.scale)||1,x=innerWidth/2+(o.x+o.w/2-cam.x)*cam.z,y=innerHeight/2+(o.y+o.h/2-cam.y)*cam.z;return `translate(${(x-innerWidth/2)/k}px,${(y-innerHeight*.56)/k}px) scale(${cam.z/k})`};
const ease={duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:320,easing:'cubic-bezier(.2,.8,.2,1)'};
const close=()=>{if(!card)return;const o=card,e=els.get(o.id);card=null;stopEdit();veil.style.pointerEvents='none';veil.animate([{opacity:1},{opacity:0}],ease).onfinish=()=>{if(!card)veil.style.display='none'};
 if(e)e.animate([{transform:'none'},{transform:home(e,o)}],{...ease,fill:'forwards'}).onfinish=function(){this.cancel();if(card!=o&&els.get(o.id)==e){e.classList.remove('open');e.style.scale='';world.insertBefore(e,ghost)}};drawMap();drawSpots();save()};
const open=o=>{if(card==o)return;close();card=o;at=Date.now();const e=els.get(o.id);o.vx=o.vy=0;e.getAnimations().forEach(a=>a.cancel());e.classList.add('open');e.style.scale=Math.max(.6,Math.min(1.25,(innerHeight-300)/o.h,(innerWidth-48)/o.w));document.body.append(e);veil.style.display='block';veil.style.pointerEvents='';veil.animate([{opacity:0},{opacity:1}],ease);e.animate([{transform:home(e,o)},{transform:'none'}],ease)};
const ed=edit;edit=o=>{if(o.type!='note')return;open(o);ed(o)};
const sl=select;select=o=>{if(card&&o!=card)close();sl(o)};
const rn=render;render=()=>{card=null;veil.style.display='none';rn()};
veil.onpointerdown=()=>{if(Date.now()-at>300){close();select(null)}};
addEventListener('keydown',v=>{if(v.key=='Escape')close()});
view.ondblclick=null;
let d=null;
view.addEventListener('pointerdown',v=>{const e=v.target.closest('.it.note');d=!tool&&e&&!v.target.matches('.it>s,.rz')?{e,x:v.clientX,y:v.clientY,was:sel?.id==e.dataset.id}:null},true);
view.addEventListener('pointerup',v=>{if(d&&Math.hypot(v.clientX-d.x,v.clientY-d.y)<5){const o=item(d.e.dataset.id),v2=document.body.classList.contains('viewing');if(o&&(v2||d.was))v2?open(o):edit(o)}d=null});

const here=()=>{const n=getSelection().anchorNode;return (n?.nodeType==1?n:n?.parentElement)?.closest('ul.checks')};
const keep=()=>{if(sel?.type=='note'){sel.html=els.get(sel.id).firstChild.innerHTML;save()}};
const cb=btn('☑','Checklist',()=>{if(sel?.type!='note')return;if(here())cmd('insertUnorderedList');else{if(editing&&document.queryCommandState('insertUnorderedList'))cmd('insertUnorderedList');cmd('insertUnorderedList');const n=getSelection().anchorNode,u=(n?.nodeType==1?n:n?.parentElement)?.closest('ul')||els.get(sel.id).firstChild.querySelector('ul');u?.classList.add('checks')}keep()});
document.addEventListener('selectionchange',()=>cb.classList.toggle('on',!!(editing&&here())));
document.addEventListener('keyup',v=>{if(v.key=='Enter'&&editing&&here()){const n=getSelection().anchorNode,li=(n.nodeType==1?n:n.parentElement).closest('li');li?.classList.remove('done');keep()}});
document.addEventListener('pointerdown',v=>{const li=v.target.closest?.('.open ul.checks li');if(!li||document.body.classList.contains('viewing'))return;const r=li.getBoundingClientRect();if(v.clientX-r.left<28*r.width/li.offsetWidth){v.preventDefault();li.classList.toggle('done');card.html=els.get(card.id).firstChild.innerHTML;save()}},true);
})();
;(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>.txt h3{margin:0 0 8px;font-weight:700;font-size:1.3em}
html.dark:root:root{--panel:#1b1b1d;--ink:#f2f2f2;--accent:#f2f2f2;--line:#ffffff10;--major:#ffffff20;color-scheme:dark}
.dark .bar button.on,.dark #tools button.on{color:#111}.dark #grid,.dark #tour,.dark select{background:#1b1b1d;color:#f2f2f2;border-color:#555}.dark .bar{border-color:#444}
.dark #view{background-image:radial-gradient(circle,#fff4 1.3px,transparent 1.8px)!important}.dark .ln{stroke:#eee}.dark marker path{fill:#eee}.dark .sel{outline-color:#eee}.dark #origin{color:#fff8}.dark #wheel{filter:brightness(.45) saturate(1.4);border-color:#fff}.dark #map{background:#777;border-color:#444}</style>`);
let dark=false;try{dark=localStorage.getItem('sen-dark')=='1'}catch(e){}
const prev=paint;paint=()=>{prev();document.documentElement.classList.toggle('dark',dark);const m=/hsl\((\d+) (\d+)%/.exec(S.bg||''),st=document.documentElement.style;
 if(dark)st.setProperty('--mat',m?`hsl(${m[1]} ${m[2]*.6}% 13%)`:'#111113');else if(S.bg)st.setProperty('--mat',S.bg);else st.removeProperty('--mat')};
const b=btn('','Dark mode',()=>{dark=!dark;try{localStorage.setItem('sen-dark',dark?1:0)}catch(e){}label();paint()},$('#tools'));
const ico=d=>`<svg class="ico" viewBox="0 0 24 24"><path d="${d}"/></svg>`;
const label=()=>{b.innerHTML=ico(dark?'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2':'M20 14A8.500 8.500 0 1110 4a7 7 0 0010 10z')+(dark?'Light':'Dark');b.title=dark?'Light mode':'Dark mode'};
$('#bg').innerHTML=ico('M12 3a9 9 0 100 18 9 9 0 000-18zM12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9');$('#bg svg').style.cssText='stroke-width:2.5;margin:0';label();document.documentElement.classList.toggle('dark',dark);
})();
;(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>
.it>s{background:var(--accent);border:0;border-radius:50%;width:13px;height:13px;margin:-6.5px}.it>b,.rot{background:var(--accent);border:0}
#spots .row{display:flex;justify-content:space-between;align-items:center}#spots .row button:first-child{flex:1 1 auto;display:flex;justify-content:flex-start!important;text-align:left!important}#spots .row button:last-child{flex:0 0 auto;margin-left:auto}
#lists{position:relative}#lists summary{height:36px;display:inline-flex;align-items:center;padding:0 10px;border-radius:6px;cursor:pointer}#lists summary:hover{background:#8881}#lists div{position:absolute;top:42px;left:0;display:flex;flex-direction:column;gap:2px;background:var(--panel);border:1px solid #8886;border-radius:10px;padding:6px;z-index:30;box-shadow:0 8px 20px #0004}#lists div button{white-space:nowrap;justify-content:flex-start}
</style>`);
const T=t=>fmt.querySelector(`[title="${t}"]`);
['Smaller text','Larger text','Clear formatting'].forEach(t=>T(t)?.remove());
const lists=document.createElement('details');lists.id='lists';lists.innerHTML='<summary>List ▾</summary><div></div>';
const box=lists.querySelector('div');
[['Bullet list','• Bullet list'],['Numbered list','1. Numbered list'],['Checklist','☑ Checklist']].forEach(([t,l])=>{const b=T(t);b.innerHTML=l;b.addEventListener('click',()=>setTimeout(()=>lists.open=false));box.append(b)});
lists.querySelector('summary').onpointerdown=v=>v.preventDefault();
['Font','Text size','Bold','Italic','Underline','Strikethrough','Highlight','Red text',lists,'Align left','Align centre','Align right','Duplicate','Delete'].forEach(x=>fmt.append(typeof x=='string'?T(x):x));
document.addEventListener('pointerdown',v=>{if(!lists.contains(v.target))lists.open=false},true);
})();
;(()=>{document.head.insertAdjacentHTML('beforeend',`<style>#side #spots .row{display:grid!important;grid-template-columns:1fr auto;align-items:center;width:100%}#side #spots .row>button:first-child{justify-content:flex-start!important;text-align:left!important;display:block!important;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding-left:4px}#side #spots .row>button:last-child{justify-self:end;margin:0}#side #save{justify-content:flex-start;text-align:left;padding-left:4px}#side #name{text-align:left}</style>`)})();
;(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>#side{align-items:stretch!important}#side #spots,#side .row{width:100%}.ms{outline:2px dashed var(--accent);outline-offset:3px;z-index:5}#mbox{position:fixed;border:1.5px dashed var(--accent);background:#8882;z-index:12;pointer-events:none}.viewing #selbtn{display:none!important}body.marq #view{cursor:crosshair}</style>`);
const tools=$('#tools'),multi=new Set(),box=document.createElement('div');box.id='mbox';box.hidden=true;document.body.append(box);
const bar=document.createElement('div');bar.className='bar';bar.id='grp';bar.style.cssText='left:50%;transform:translateX(-50%);display:none';document.body.append(bar);
const cnt=document.createElement('span');cnt.style.padding='0 8px';bar.append(cnt);
const paintMulti=()=>{els.forEach((e,id)=>e.classList.toggle('ms',multi.has(id)));bar.style.display=multi.size?'flex':'none';if(multi.size){cnt.textContent=multi.size+' selected';bar.style.top=tools.getBoundingClientRect().bottom+8+'px'}};
const clearMulti=()=>{if(multi.size){multi.clear();paintMulti()}};
const s0=select;select=o=>{clearMulti();s0(o)};window.MULTI=multi;
const delSel=()=>{snap();const ids=[...multi];clearMulti();S.items=S.items.filter(o=>!ids.includes(o.id));ids.forEach(id=>{els.get(id)?.remove();els.delete(id)});drawSpots();paint()};
btn('Duplicate','Duplicate selection',()=>{snap();const c=[...multi].map(id=>{const o=JSON.parse(JSON.stringify(item(id)));o.id=uid();o.x+=30;o.y+=30;return o});multi.clear();c.forEach(o=>{S.items.push(o);make(o);multi.add(o.id)});paintMulti();drawSpots();paint()},bar);
btn('Delete','Delete selection',delSel,bar);btn('Done','Clear selection',clearMulti,bar);
let on=false,mq=null,gd=null,timer=0,tx=0,ty=0;window.GD=()=>gd;
const sb=btn('<svg class="ico" viewBox="0 0 24 24" style="stroke-dasharray:3 2.500"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>Select','Select several: drag a box. Or hold Ctrl and drag.',()=>{on=!on;sb.classList.toggle('on',on);document.body.classList.toggle('marq',on);if(on)setTool(null)},tools);sb.id='selbtn';
const upd=(x,y)=>{const l=Math.min(mq.x,x),t=Math.min(mq.y,y),w=Math.abs(x-mq.x),h=Math.abs(y-mq.y);Object.assign(box.style,{left:l+'px',top:t+'px',width:w+'px',height:h+'px'});
 const a=toWorld(l,t),b=toWorld(l+w,t+h);multi.clear();S.items.forEach(o=>{if(o.x<b.x&&o.x+o.w>a.x&&o.y<b.y&&o.y+o.h>a.y)multi.add(o.id)});paintMulti()};
const startMq=(x,y)=>{stopEdit();s0(null);mq={x,y};box.hidden=false;upd(x,y)};
view.addEventListener('pointerdown',v=>{if(document.body.classList.contains('viewing')||tool||v.target.matches('.it>s,.rot,.it>b'))return;
 const it=v.target.closest('.it'),o=it&&item(it.dataset.id),add=v.ctrlKey||v.metaKey||v.shiftKey;
 if(o&&add){v.stopImmediatePropagation();v.preventDefault();if(sel&&!multi.size)multi.add(sel.id);if(multi.has(o.id))multi.delete(o.id);else multi.add(o.id);const k=[...multi];s0(null);k.forEach(i=>multi.add(i));paintMulti();return}
 if(o&&multi.has(o.id)){v.stopImmediatePropagation();v.preventDefault();snap();view.setPointerCapture(v.pointerId);gd={x:v.clientX,y:v.clientY,l:[...multi].map(id=>{const q=item(id);return{q,x:q.x,y:q.y}})};return}
 if(!o){if(on||v.ctrlKey||v.metaKey){v.stopImmediatePropagation();v.preventDefault();view.setPointerCapture(v.pointerId);startMq(v.clientX,v.clientY);return}
  if(v.pointerType=='touch'){tx=v.clientX;ty=v.clientY;clearTimeout(timer);timer=setTimeout(()=>{timer=0;if(pts.size>1)return;drag=null;navigator.vibrate?.(25);startMq(tx,ty)},450)}}},true);
view.addEventListener('pointermove',v=>{if(timer&&Math.hypot(v.clientX-tx,v.clientY-ty)>8){clearTimeout(timer);timer=0}
 if(mq)upd(v.clientX,v.clientY);
 if(gd){const dx=(v.clientX-gd.x)/cam.z,dy=(v.clientY-gd.y)/cam.z;gd.l.forEach(i=>{i.q.x=i.x+dx;i.q.y=i.y+dy;place(i.q)});drawMap();save()}});
const end=()=>{clearTimeout(timer);timer=0;if(mq){mq=null;box.hidden=true;paintMulti()}if(gd){gd=null;drawSpots();save()}};
view.addEventListener('pointerup',end);view.addEventListener('pointercancel',end);
addEventListener('keydown',v=>{if(multi.size&&!editing){if(v.key=='Delete'||v.key=='Backspace'){v.preventDefault();delSel()}if(v.key=='Escape')clearMulti()}});
})();
;(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>#side{width:250px!important}#spots{max-height:42vh!important}.frame{position:absolute;border:2px dashed #8889;border-radius:14px;pointer-events:none;z-index:-1}.frame span{position:absolute;left:10px;top:-14px;background:var(--panel);color:var(--ink);font:600 13px 'Bricolage Grotesque',sans-serif;padding:2px 10px;border-radius:20px;border:1px solid #8886;white-space:nowrap}
.og{margin-top:6px}.oh{display:grid;grid-template-columns:auto 1fr auto;align-items:center}.oh button,.or button{text-align:left}.oh b{font-weight:600}.or{display:grid;grid-template-columns:1fr auto;align-items:center;padding-left:16px}.or button:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block}.or select{max-width:64px;padding:2px;font-size:12px}.opt{display:flex;gap:6px;align-items:center;font-size:13px;padding:4px 2px}.opt input{margin:0}</style>`);
const R=s=>s.r||[s.x-s.vw/2,s.y-s.vh/2,s.vw,s.vh],inside=(o,s)=>{const[x,y,w,h]=R(s),cx=o.x+o.w/2,cy=o.y+o.h/2;return cx>=x&&cx<=x+w&&cy>=y&&cy<=y+h};
const notes=()=>S.items.filter(o=>o.type=='note'),spot=id=>S.spots.find(s=>s.id==id);
const where=o=>{const cur=spot(o.tp);if(cur&&inside(o,cur))return;const t=S.spots.find(s=>!s.view&&inside(o,s));o.tp=t?t.id:null};
const title=o=>{const e=els.get(o.id),t=(e?.firstChild.innerText||'').split('\n').map(x=>x.trim()).find(Boolean);return t?t.slice(0,40):'Untitled note'};
const opts=document.createElement('label');opts.className='opt';opts.innerHTML='<input type="checkbox" id="ov"> Overview only (claims no notes)';$('#save').before(opts);
const fr=document.createElement('label');fr.className='opt';fr.innerHTML='<input type="checkbox" id="frm" checked> Show frames';opts.before(fr);$('#frm').onchange=()=>drawSpots();
$('#save').addEventListener('click',()=>{const s=S.spots[S.spots.length-1];if(!s||s.r)return;s.r=[s.x-s.vw/2,s.y-s.vh/2,s.vw,s.vh];s.view=$('#ov').checked;if(!s.view)notes().forEach(o=>{if(!o.tp&&inside(o,s))o.tp=s.id});$('#ov').checked=false;drawSpots();save()});
const dr=drop;drop=p=>{dr(p);const o=S.items[S.items.length-1];if(o?.type=='note'){where(o);drawSpots()}};
const closed=new Set();let raf=0;
const draw=()=>{raf=0;document.querySelectorAll('.frame').forEach(f=>f.remove());const box=$('#spots');box.innerHTML='';
 S.items.forEach(o=>{if(o.tp&&!spot(o.tp))o.tp=null});
 if($('#frm').checked)S.spots.forEach(s=>{const[x,y,w,h]=R(s),f=document.createElement('div');f.className='frame';Object.assign(f.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});f.innerHTML='<span></span>';f.firstChild.textContent=s.name;world.insertBefore(f,ghost)});
 const group=(id,name,s)=>{const list=notes().filter(o=>(o.tp||null)==id);if(!s&&!list.length)return;const g=document.createElement('div');g.className='og';box.append(g);
  const h=document.createElement('div');h.className='oh';g.append(h);const t=btn(closed.has(id)?'▸':'▾','Collapse or expand',()=>{closed.has(id)?closed.delete(id):closed.add(id);drawSpots()},h);
  const n=btn('','Travel here',()=>s?fly(s):0,h);n.innerHTML='<b></b>';n.firstChild.textContent=`${name} (${list.length})`+(s?.view?' · overview':'');
  if(s)btn('×','Remove travel point (notes become unsorted)',()=>{snap();S.spots=S.spots.filter(q=>q!=s);drawSpots();drawMap();save()},h);
  if(!closed.has(id))list.forEach(o=>{const r=document.createElement('div');r.className='or';g.append(r);
   const b=btn('','Go to note',()=>{fly({x:o.x+o.w/2,y:o.y+o.h/2,z:Math.max(cam.z,1.1)})},r);b.textContent=title(o);
   const m=document.createElement('select');m.title='Move to travel point';m.add(new Option('Unsorted',''));S.spots.forEach(q=>m.add(new Option(q.name,q.id)));m.value=o.tp||'';m.onchange=()=>{snap();o.tp=m.value||null;drawSpots();save()};r.append(m)})};
 S.spots.forEach(s=>group(s.id,s.name,s));group(null,'Unsorted',null)};
drawSpots=()=>{if(!raf)raf=requestAnimationFrame(draw)};
let snapPos=new Map();const remember=()=>{snapPos=new Map(S.items.map(o=>[o.id,[o.x,o.y,o.w,o.h]]))};
view.addEventListener('pointerup',()=>setTimeout(()=>{let ch=false;S.items.forEach(o=>{const p=snapPos.get(o.id);if(o.type=='note'&&p&&(p[0]!=o.x||p[1]!=o.y||p[2]!=o.w||p[3]!=o.h)){const t=o.tp;where(o);ch=ch||t!=o.tp}});remember();if(ch){drawSpots();save()}}),true);
view.addEventListener('pointerdown',remember,true);
document.querySelectorAll('#colors button').forEach(b=>b.addEventListener('click',()=>{if(!window.MULTI?.size)return;snap();[...MULTI].forEach(id=>{const o=item(id);if(!o||o.type=='image'||o.type=='connector'||o.type=='line'||o.type=='curve'||o.type=='elbow')return;o.color=color;place(o);if(o.type!='note')els.get(id).firstChild.setAttribute('fill',color)});save();drawMap()}));
$('[title="Edit mode"]').after($('#selbtn'));
remember();draw();
})();
;(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>.frame,#spots,label.opt:has(#frm){display:none!important}
#rail{position:fixed;right:6px;top:40%;transform:translateY(-50%);z-index:18;max-height:46vh;width:34px;padding:8px;display:flex;flex-direction:column;align-items:flex-end;border-radius:14px;border:1px solid transparent;overflow:hidden;color:var(--ink);transition:width .18s}
#rail .lines .l{height:2px;margin:8px 0 8px auto;width:12px;border-radius:2px;background:#8889}#rail .lines .l.h{width:22px;background:#888}#rail .rl{display:none;width:100%}
#rail:hover,#rail.open,#rail:focus-within{width:280px;background:var(--panel);border-color:#8886;box-shadow:0 10px 30px #0004;overflow-y:auto;overflow-x:hidden}#rail:hover .lines,#rail.open .lines,#rail:focus-within .lines{display:none}#rail:hover .rl,#rail.open .rl,#rail:focus-within .rl{display:block}
.rl button{background:transparent;border:0;color:inherit;font:inherit;text-align:left;padding:4px 6px;min-width:0;height:auto;display:block;cursor:pointer}.rl button:hover{font-weight:700}
.gh{display:flex;align-items:center;margin-top:8px;font-weight:700;font-size:13px;opacity:.8}.gh .nm{flex:1;text-transform:uppercase;letter-spacing:.04em}.nr{display:flex;align-items:flex-start;position:relative;padding-left:12px}.nr .tt{flex:1;white-space:normal;overflow-wrap:anywhere}.nr .act{opacity:.55;flex:0 0 auto}.nr:hover .act{opacity:1}
.mn{position:absolute;right:0;top:26px;z-index:5;background:var(--panel);border:1px solid #8886;border-radius:10px;padding:4px;box-shadow:0 8px 20px #0005;min-width:190px}.mn button{width:100%;white-space:normal}
#cf{border:1px solid #8886;border-radius:12px;background:var(--panel);color:var(--ink);padding:20px;max-width:340px}#cf::backdrop{background:#0006}#cf form{display:flex;gap:8px;justify-content:flex-end;margin-top:14px}#cf button{border:1px solid #8886}#cf button[value=yes]{background:#111;color:#fff}.dark #cf button[value=yes]{background:#eee;color:#111}.viewing .rl .act{display:none}</style>`);
const spot=id=>S.spots.find(s=>s.id==id),notes=()=>S.items.filter(o=>o.type=='note');
const title=o=>{const t=(els.get(o.id)?.firstChild.innerText||'').split('\n').map(x=>x.trim()).find(Boolean);return t?t.slice(0,80):'Untitled note'};
const rail=document.createElement('nav');rail.id='rail';rail.setAttribute('aria-label','Outline');rail.innerHTML='<div class="lines"></div><div class="rl"></div>';document.body.append(rail);
const lines=rail.firstChild,rl=rail.lastChild,cf=document.createElement('dialog');cf.id='cf';cf.innerHTML='<form method="dialog"><p></p><button value="no">Cancel</button><button value="yes">Delete</button></form>';document.body.append(cf);
const ask=(msg,ok)=>{cf.firstChild.firstChild.textContent=msg;cf.returnValue='';cf.onclose=()=>{if(cf.returnValue=='yes')ok()};cf.showModal()};
const closed=new Set();let raf=0,menu=null;
const dropMenu=()=>{menu?.remove();menu=null};
document.addEventListener('pointerdown',v=>{if(menu&&!menu.contains(v.target))dropMenu()},true);
rail.addEventListener('click',v=>{if(matchMedia('(hover:none)').matches&&!v.target.closest('.rl'))rail.classList.toggle('open')});
document.addEventListener('pointerdown',v=>{if(!rail.contains(v.target))rail.classList.remove('open')},true);
const go=o=>fly({x:o.x+o.w/2,y:o.y+o.h/2,z:Math.max(cam.z,1.1)});
const draw=()=>{raf=0;dropMenu();document.querySelectorAll('.frame').forEach(f=>f.remove());lines.innerHTML=rl.innerHTML='';S.items.forEach(o=>{if(o.tp&&!spot(o.tp))o.tp=null});let any=false;
 const group=(id,name,s)=>{const list=notes().filter(o=>(o.tp||null)==id);if(!s&&!list.length)return;any=true;
  lines.insertAdjacentHTML('beforeend','<div class="l h"></div>'+'<div class="l"></div>'.repeat(closed.has(id)?0:list.length));
  const h=document.createElement('div');h.className='gh';rl.append(h);
  btn(closed.has(id)?'▸':'▾','Collapse or expand',()=>{closed.has(id)?closed.delete(id):closed.add(id);drawSpots()},h);
  const n=btn('','Group',()=>s?fly(s):0,h);n.className='nm';n.textContent=`${name} (${list.length})`+(s?.view?' · overview':'');
  if(s)btn('×','Remove travel point',()=>ask(`Remove the travel point “${s.name}”? Its notes stay on the canvas as unsorted.`,()=>{snap();S.spots=S.spots.filter(q=>q!=s);drawSpots();drawMap();save()}),h).classList.add('act');
  if(!closed.has(id))list.forEach(o=>{const r=document.createElement('div');r.className='nr';rl.append(r);
   const t=btn('','Go to note',()=>go(o),r);t.className='tt';t.textContent=title(o);
   const m=btn('⋯','Move this note',()=>{const was=menu;dropMenu();if(was&&was.parentNode==r)return;menu=document.createElement('div');menu.className='mn';r.append(menu);
    if(o.tp)btn('Move out of this travel point','Unsorted',()=>{snap();o.tp=null;drawSpots();save()},menu);
    S.spots.filter(q=>q.id!=o.tp).forEach(q=>btn('Move to '+q.name,'Move',()=>{snap();o.tp=q.id;drawSpots();save()},menu));
    if(!menu.children.length)btn('No other travel points','None',()=>dropMenu(),menu)},r);m.classList.add('act');
   btn('×','Delete note',()=>ask(`Delete “${title(o)}” completely? You can undo it right after.`,()=>{snap();if(sel===o)select(null);S.items=S.items.filter(q=>q!=o);els.get(o.id)?.remove();els.delete(o.id);drawSpots();drawMap();save()}),r).classList.add('act')})};
 S.spots.forEach(s=>group(s.id,s.name,s));group(null,'Unsorted',null);rail.hidden=!any};
drawSpots=()=>{if(!raf)raf=requestAnimationFrame(draw)};drawSpots();
})();
;(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>
:root{--edge:#111}html.dark{--edge:#eee}
.bar,#map,#grid,#lists div,.mn{border:1.5px solid var(--edge)!important}#map{border-radius:6px}
#rail{pointer-events:none;display:grid!important;width:34px;border:1.5px solid transparent!important;transition:width .32s cubic-bezier(.2,.8,.2,1),background .25s,border-color .25s,box-shadow .25s;transition-delay:.12s}
#rail .lines,#rail .rl{grid-area:1/1;transition:opacity .22s,transform .3s cubic-bezier(.2,.8,.2,1)}
#rail .lines{pointer-events:auto;align-self:center;justify-self:end;padding:8px 4px;display:block!important}#rail .lines .l{background:var(--edge)!important;opacity:.85}
#rail .rl{display:block!important;width:262px;opacity:0;transform:translateX(14px);pointer-events:none}
#rail:hover,#rail.open,#rail:focus-within{width:284px;background:var(--panel);border-color:var(--edge)!important;transition-delay:0s}
#rail:hover .lines,#rail.open .lines,#rail:focus-within .lines{opacity:0;pointer-events:none}
#rail:hover .rl,#rail.open .rl,#rail:focus-within .rl{opacity:1;transform:none;pointer-events:auto;transition-delay:.06s}
#rail.open{pointer-events:auto}
#guides{position:absolute;left:0;top:0;width:1px;height:1px;overflow:visible;pointer-events:none;z-index:25}</style>`);
const NS='http://www.w3.org/2000/svg',g=document.createElementNS(NS,'svg');g.id='guides';world.insertBefore(g,ghost);
let snapOn=true;try{snapOn=localStorage.getItem('sen-snap')!='0'}catch(e){}
const sn=btn('<svg class="ico" viewBox="0 0 24 24"><path d="M4 4v10a8 8 0 0016 0V4h-5v10a3 3 0 01-6 0V4z"/></svg>Snap','Snap and align guides (hold Alt to skip)',()=>{snapOn=!snapOn;sn.classList.toggle('on',snapOn);try{localStorage.setItem('sen-snap',snapOn?1:0)}catch(e){}},$('#tools'));
sn.classList.toggle('on',snapOn);$('#selbtn').after(sn);
const COL='#3379f2',clear=()=>g.replaceChildren();
const el=(t,a,p=g)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p.append(e);return e};
const line=(x1,y1,x2,y2)=>el('line',{x1,y1,x2,y2,stroke:COL,'stroke-width':1.5,'vector-effect':'non-scaling-stroke'});
const label=(x,y,gap)=>{const f=1/cam.z,t=Math.round(gap)+' px',w=(t.length*7.5+12)*f,h=20*f;el('rect',{x:x-w/2,y:y-h/2,width:w,height:h,rx:5*f,fill:COL});const e=el('text',{x,y:y+4.5*f,'text-anchor':'middle','font-size':12*f,fill:'#fff','font-family':'sans-serif','font-weight':600});e.textContent=t};
view.addEventListener('pointermove',v=>{if(!(v.buttons&1))return;const gd=window.GD?.();let items=gd?gd.l.map(i=>i.q):(drag&&drag.mode=='move'&&drag.moved&&drag.o?[drag.o]:null);
 if(!items||!items.length){clear();return}
 const ids=new Set(items.map(o=>o.id)),others=S.items.filter(o=>!ids.has(o.id)),bb=()=>({x:Math.min(...items.map(o=>o.x)),y:Math.min(...items.map(o=>o.y)),r:Math.max(...items.map(o=>o.x+o.w)),b:Math.max(...items.map(o=>o.y+o.h))});
 let m=bb();
 if(snapOn&&!v.altKey){let bx=7/cam.z,by=bx,sx=0,sy=0;
  others.forEach(o=>{for(const a of[m.x,(m.x+m.r)/2,m.r])for(const b of[o.x,o.x+o.w/2,o.x+o.w])if(Math.abs(b-a)<=bx){bx=Math.abs(b-a);sx=b-a}
   for(const a of[m.y,(m.y+m.b)/2,m.b])for(const b of[o.y,o.y+o.h/2,o.y+o.h])if(Math.abs(b-a)<=by){by=Math.abs(b-a);sy=b-a}});
  if(sx||sy){items.forEach(o=>{o.x+=sx;o.y+=sy;place(o)});m=bb();drawMap()}}
 clear();const e=.6/cam.z,mx=[m.x,(m.x+m.r)/2,m.r],my=[m.y,(m.y+m.b)/2,m.b];
 others.forEach(o=>{const ox=[o.x,o.x+o.w/2,o.x+o.w],oy=[o.y,o.y+o.h/2,o.y+o.h];
  mx.forEach(a=>{if(ox.some(b=>Math.abs(a-b)<e))line(a,Math.min(m.y,o.y)-8,a,Math.max(m.b,o.y+o.h)+8)});
  my.forEach(a=>{if(oy.some(b=>Math.abs(a-b)<e))line(Math.min(m.x,o.x)-8,a,Math.max(m.r,o.x+o.w)+8,a)})});
 const near=(list,key)=>list.reduce((a,b)=>!a||b.gap<a.gap?b:a,null);
 const H=others.filter(o=>o.y<m.b&&o.y+o.h>m.y),V=others.filter(o=>o.x<m.r&&o.x+o.w>m.x);
 const L=near(H.filter(o=>o.x+o.w<=m.x+.5).map(o=>({o,gap:m.x-o.x-o.w})),0),R=near(H.filter(o=>o.x>=m.r-.5).map(o=>({o,gap:o.x-m.r})),0),
  T=near(V.filter(o=>o.y+o.h<=m.y+.5).map(o=>({o,gap:m.y-o.y-o.h})),0),B=near(V.filter(o=>o.y>=m.b-.5).map(o=>({o,gap:o.y-m.b})),0);
 const hy=o=>(Math.max(m.y,o.y)+Math.min(m.b,o.y+o.h))/2,vx=o=>(Math.max(m.x,o.x)+Math.min(m.r,o.x+o.w))/2;
 if(L&&L.gap>.5){const y=hy(L.o);line(L.o.x+L.o.w,y,m.x,y);label((L.o.x+L.o.w+m.x)/2,y,L.gap)}
 if(R&&R.gap>.5){const y=hy(R.o);line(m.r,y,R.o.x,y);label((m.r+R.o.x)/2,y,R.gap)}
 if(T&&T.gap>.5){const x=vx(T.o);line(x,T.o.y+T.o.h,x,m.y);label(x,(T.o.y+T.o.h+m.y)/2,T.gap)}
 if(B&&B.gap>.5){const x=vx(B.o);line(x,m.b,x,B.o.y);label(x,(m.b+B.o.y)/2,B.gap)}});
['pointerup','pointercancel'].forEach(t=>view.addEventListener(t,clear,true));
})();
;document.head.insertAdjacentHTML('beforeend','<style>#rail[hidden]{display:none!important}</style>');
;document.head.insertAdjacentHTML('beforeend','<style>#rail{grid-template-columns:minmax(0,1fr)!important;width:40px!important;padding:8px 6px!important}#rail:hover,#rail.open,#rail:focus-within{width:284px!important}#rail .lines{padding:8px 0!important;min-width:0}#rail .rl{justify-self:start}</style>');
;document.head.insertAdjacentHTML('beforeend','<style>#rail{top:30%!important;max-height:44vh!important;width:58px!important}#rail .lines{margin-right:20px}#rail:hover,#rail.open,#rail:focus-within{width:284px!important}#cf{margin:auto!important}</style>');
;(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>#rail{display:none!important}
#oltab{position:fixed;right:26px;top:14vh;z-index:17;max-height:34vh;overflow:hidden;padding:10px 8px}#oltab[hidden],#olpanel[hidden]{display:none!important}
#oltab .l{height:2px;width:12px;margin:8px 0 8px auto;border-radius:2px;background:var(--edge);opacity:.85}#oltab .l.h{width:22px}
#olpanel{position:fixed;right:6px;top:14vh;width:284px;box-sizing:border-box;max-height:max(200px,calc(86vh - 360px));overflow-y:auto;overscroll-behavior:contain;padding:8px;z-index:18;background:var(--panel);color:var(--ink);border:1.5px solid var(--edge);border-radius:14px;box-shadow:0 10px 30px #0004;opacity:0;visibility:hidden;transform:translateX(18px);transition:opacity .22s,transform .28s cubic-bezier(.2,.8,.2,1),visibility 0s .28s}
#olpanel.on{opacity:1;visibility:visible;transform:none;transition-delay:0s}
#cf{width:min(380px,90vw);padding:22px 24px!important;border:1.5px solid var(--edge)!important;border-radius:14px}#cf form{display:block!important;margin:0}#cf p{margin:0 0 20px;font:15px/1.5 'Bricolage Grotesque',sans-serif;overflow-wrap:anywhere}#cf .acts{display:flex;gap:10px;justify-content:flex-end}#cf button{min-width:90px;height:38px;padding:0 16px;border-radius:8px;border:1.5px solid var(--edge)!important;background:transparent;color:var(--ink);font:600 14px 'Bricolage Grotesque',sans-serif;cursor:pointer}#cf button[value=yes]{background:var(--edge);color:var(--panel)}</style>`);
const rail=$('#rail'),tab=document.createElement('div'),panel=document.createElement('div');tab.id='oltab';panel.id='olpanel';
tab.append(rail.querySelector('.lines'));panel.append(rail.querySelector('.rl'));document.body.append(tab,panel);
const sync=()=>tab.hidden=panel.hidden=rail.hidden;new MutationObserver(sync).observe(rail,{attributes:true,attributeFilter:['hidden']});sync();
const cf=$('#cf');cf.firstChild.innerHTML='<p></p><div class="acts"><button value="no">Cancel</button><button value="yes">Delete</button></div>';
let t=0;const set=o=>{clearTimeout(t);t=0;panel.classList.toggle('on',o)},soon=()=>{clearTimeout(t);t=setTimeout(()=>set(false),240)};
[tab,panel].forEach(e=>{e.addEventListener('pointerenter',v=>{if(v.pointerType!='touch')set(true)});e.addEventListener('pointerleave',v=>{if(v.pointerType!='touch')soon()})});
tab.addEventListener('click',()=>{if(matchMedia('(hover:none)').matches)set(!panel.classList.contains('on'))});
document.addEventListener('pointerdown',v=>{if(!panel.contains(v.target)&&!tab.contains(v.target)&&!v.target.closest('#cf'))set(false)},true);
})();