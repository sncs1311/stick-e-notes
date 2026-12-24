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

const steps=[['#tools [data-add=note]','Add a note: pick it, then click the canvas. A red preview means it overlaps another note.'],['#tools [data-add=code]','Code block: dark Roboto Mono with language colors, themes and line numbers. Click it again to type or paste.'],['#colors','Pick a color. With several items selected, it recolors them all.'],['#tools details','Basic shapes and arrows. Drag the round handles to bend, resize or rotate.'],['#dgm','Diagram shapes for flowcharts and ERDs, plus database tables and UML classes. Click a shape again to type its label.'],[null,'Select an arrow to change its route (straight, curved, elbow), its ends (arrow, crow’s foot, diamond) and dashes. Drop an end on a shape to attach it.'],[null,'Click a note once to select it, and again to open and edit it. Dark text buttons are switched on.'],['#selbtn','Select: drag a box around items, or hold Ctrl and drag. On touch, press and hold then drag. Move, recolor or delete them together.'],['#tools [title^="Snap"]','Snap shows pink guides and pixel gaps as you drag. Hold Alt to skip snapping.'],['#penbtn','Pen: draw freehand, and pick its color from the swatch.'],['#tools [title^="View"]','View mode moves around without shifting anything. Edit mode changes things.'],['#schbtn','Search every note and travel point. Shortcut: Ctrl+K.'],['#tools [title^="Present"]','Present your travel points as slides. Use the arrow keys, and Esc to exit.'],['#expd','Export as a vector SVG, a vector PDF or a canvas file.'],[null,'Keyboard: Ctrl+C, X, V and D copy, cut, paste and duplicate. Arrow keys nudge, [ and ] change layers, Ctrl+Z and Ctrl+Y undo and redo. Lock stops an item from moving.'],['#bg','Tint the canvas background with the color wheel.'],['#tools [title="Dark mode"],#tools [title="Light mode"]','Switch between dark and light canvas.'],['#oltab','Hover these lines to open your outline. Click a title to jump to that note, or use the ⋯ menu to move it between travel points.'],['#zoom','Zoom in and out, or jump back to the centre.'],['#side','Save travel points here. They claim the notes inside the view. Click the minimap to move around.']];
let n=0,card;
function tour(){document.querySelector('.lit')?.classList.remove('lit');card?.remove();if(n>=steps.length){try{localStorage.setItem('sen-tour3',1)}catch(e){}return}
 const[s,t]=steps[n];s&&$(s)?.classList.add('lit');card=document.createElement('section');card.id='tour';card.innerHTML=`<small>${n+1} of ${steps.length}</small><p>${t}</p><div></div>`;document.body.append(card);
 btn('Skip','Skip tutorial',()=>{n=steps.length;tour()},card.lastChild);btn(n==steps.length-1?'Done':'Next','Next',()=>{n++;tour()},card.lastChild)}
btn('?','Help',()=>{mode(false);n=0;tour()},tools);
if(!localStorage.getItem('sen-tour3'))tour();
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
const s0=select;select=o=>{clearMulti();s0(o)};window.MULTI=multi;window.PM=paintMulti;
const delSel=()=>{snap();const ids=[...multi];clearMulti();S.items=S.items.filter(o=>!ids.includes(o.id));ids.forEach(id=>{els.get(id)?.remove();els.delete(id)});drawSpots();paint()};
btn('Duplicate','Duplicate selection',()=>{snap();const c=[...multi].map(id=>{const o=JSON.parse(JSON.stringify(item(id)));o.id=uid();o.x+=30;o.y+=30;return o});multi.clear();c.forEach(o=>{S.items.push(o);make(o);multi.add(o.id)});paintMulti();drawSpots();paint()},bar);
btn('Delete','Delete selection',delSel,bar);btn('Done','Clear selection',clearMulti,bar);
let on=false,mq=null,gd=null,timer=0,tx=0,ty=0;window.GD=()=>gd;
const sb=btn('<svg class="ico" viewBox="0 0 24 24" style="stroke-dasharray:3 2.500"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>Select','Select several: drag a box. Or hold Ctrl and drag.',()=>{on=!on;sb.classList.toggle('on',on);document.body.classList.toggle('marq',on);if(on)setTool(null)},tools);sb.id='selbtn';
const upd=(x,y)=>{const l=Math.min(mq.x,x),t=Math.min(mq.y,y),w=Math.abs(x-mq.x),h=Math.abs(y-mq.y);Object.assign(box.style,{left:l+'px',top:t+'px',width:w+'px',height:h+'px'});
 const a=toWorld(l,t),b=toWorld(l+w,t+h);multi.clear();S.items.forEach(o=>{if(!o.locked&&o.x<b.x&&o.x+o.w>a.x&&o.y<b.y&&o.y+o.h>a.y)multi.add(o.id)});paintMulti()};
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
const COL='#336cf2',clear=()=>g.replaceChildren();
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
;(()=>{
const LK=t=>t=='line'||t=='connector'||t=='curve'||t=='elbow',tools=$('#tools'),NS='http://www.w3.org/2000/svg',body=document.body;
const typing=()=>editing||/INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName||'')||body.classList.contains('presenting');
const picked=()=>MULTI.size?[...MULTI].map(item).filter(Boolean):(sel?[sel]:[]);
document.head.insertAdjacentHTML('beforeend',`<style>.it.open{z-index:16!important}.it.locked{pointer-events:none!important}.it>.lk{pointer-events:auto;position:absolute;left:-10px;top:-10px;width:22px;height:22px;border-radius:50%;background:var(--accent);color:var(--panel);display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:6;text-decoration:none}.lk svg{width:12px!important;height:12px!important}
#fmt.mini>.keep{display:inline-flex!important}.viewing #penbtn,.viewing #penclr,.viewing #fmt .keep{display:none!important}body.penning #view{cursor:crosshair}
.pulse{animation:pulse 1.6s ease-out}@keyframes pulse{0%{outline:6px solid #f2336b;outline-offset:6px}100%{outline:0 solid transparent;outline-offset:22px}}
#penclr{width:30px;height:30px;padding:0;border:1.5px solid var(--edge);border-radius:6px;background:none;cursor:pointer}
#srch{left:50%;transform:translateX(-50%);top:calc(76px + env(safe-area-inset-top));width:min(520px,92vw);flex-direction:column;align-items:stretch;z-index:30}#srch[hidden],#pres[hidden]{display:none!important}
#srch input{font:inherit;padding:10px;border-radius:8px;border:1.5px solid var(--edge);background:transparent;color:var(--ink)}#srch .res{max-height:50vh;overflow:auto;display:flex;flex-direction:column}#srch .res button{display:block;justify-content:flex-start;height:auto;padding:8px 10px;white-space:normal;text-align:left}#srch .res button.on{background:var(--edge);color:var(--panel)}
body.presenting :is(#tools,#fmt,#side,#zoom,#oltab,#olpanel,#grp,#srch,#rail){display:none!important}
#expd{position:relative}#expd summary{height:36px;display:inline-flex;align-items:center;padding:0 10px;border-radius:6px;cursor:pointer;list-style:none}#expd summary:hover{background:#8881}#expd div{position:absolute;top:42px;left:0;display:flex;flex-direction:column;gap:2px;background:var(--panel);padding:6px;border-radius:10px;z-index:30;border:1.5px solid var(--edge)}#expd div button{white-space:nowrap;justify-content:flex-start}</style>`);
const LOCK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>';

/* attached arrows */
const paintLink=o=>{const e=els.get(o.id);if(!e||!o.pts)return;const[a,c,b]=o.pts,d=o.type=='curve'?`M${a}Q${c} ${b}`:o.type=='elbow'?`M${a}H${c[0]}V${b[1]}H${b[0]}`:`M${a}L${b}`;e.querySelector('.ln')?.setAttribute('d',d);e.querySelectorAll(':scope>b').forEach((h,i)=>{h.style.left=o.pts[i][0]+'px';h.style.top=o.pts[i][1]+'px'})};
const updLink=o=>{if(!o.att||!o.pts||!els.get(o.id))return;const ab=i=>[o.pts[i][0]+o.x,o.pts[i][1]+o.y],a0=ab(0),a2=ab(2);
 [0,2].forEach(i=>{const a=o.att[i],t=a&&item(a.id);if(t)o.pts[i]=[t.x+t.w*a.fx-o.x,t.y+t.h*a.fy-o.y]});
 const b0=ab(0),b2=ab(2),dx=(b0[0]+b2[0]-a0[0]-a2[0])/2,dy=(b0[1]+b2[1]-a0[1]-a2[1])/2;o.pts[1]=[o.pts[1][0]+dx,o.pts[1][1]+dy];paintLink(o)};
document.addEventListener('pointerup',v=>{const h=v.target.closest?.('.it.link>b');if(!h)return;const e=h.parentElement,o=item(e.dataset.id);if(!o)return;const i=[...e.querySelectorAll(':scope>b')].indexOf(h);if(i==1)return;
 const p=toWorld(v.clientX,v.clientY),t=[...S.items].reverse().find(q=>q!=o&&!LK(q.type)&&p.x>=q.x&&p.x<=q.x+q.w&&p.y>=q.y&&p.y<=q.y+q.h);o.att=o.att||[null,null,null];
 if(t){const rx=(p.x-t.x)/t.w,ry=(p.y-t.y)/t.h,c=[[.5,0],[1,.5],[.5,1],[0,.5]].sort((a,b)=>Math.hypot(a[0]-rx,a[1]-ry)-Math.hypot(b[0]-rx,b[1]-ry))[0];o.att[i]={id:t.id,fx:c[0],fy:c[1]}}else o.att[i]=null;updLink(o);save()},true);

/* place: layers, lock, pen colour, attached arrows */
const pl=place;place=o=>{pl(o);const e=els.get(o.id);if(!e)return;e.style.zIndex=o.z??'';e.classList.toggle('locked',!!o.locked);const k=e.querySelector(':scope>.lk');
 if(o.locked&&!k){const u=document.createElement('u');u.className='lk';u.title='Locked. Click to unlock';u.innerHTML=LOCK;u.onpointerdown=v=>v.stopPropagation();u.onclick=v=>{v.stopPropagation();snap();o.locked=false;place(o);save()};e.append(u)}else if(!o.locked&&k)k.remove();
 if(o.type=='pen')e.querySelector('path')?.setAttribute('stroke',o.color);
 if(LK(o.type))updLink(o);else S.items.forEach(l=>{if(LK(l.type)&&l.att&&l.att.some(a=>a&&a.id==o.id))updLink(l)})};
const mk=make;make=o=>{if(o.type=='pen')SH.pen='';mk(o);if(o.type=='pen'){const s=els.get(o.id).querySelector('svg');s.setAttribute('viewBox',`0 0 ${o.vb[0]} ${o.vb[1]}`);s.setAttribute('fill','none');s.innerHTML=`<path d="${o.d}" stroke="${o.color}" stroke-width="${o.sw||3}" stroke-linecap="round" stroke-linejoin="round"/>`}};
const rn=render;render=()=>{rn();S.items.forEach(updLink);S.items.forEach(up)};
document.querySelectorAll('#colors button').forEach(b=>b.addEventListener('click',()=>{if(!MULTI.size&&sel?.type=='pen'){sel.color=color;place(sel);save()}}));

/* copy, paste, nudge, layers, lock */
let clip=[],off=0,last=0;
const removeItems=l=>{snap();select(null);const ids=new Set(l.map(o=>o.id));S.items=S.items.filter(o=>!ids.has(o.id));ids.forEach(id=>{els.get(id)?.remove();els.delete(id)});drawSpots();drawMap();paint()};
const copy=()=>{const l=picked();if(!l.length)return false;clip=JSON.parse(JSON.stringify(l));off=0;return true};
const paste=()=>{if(!clip.length)return;off+=30;snap();const m=new Map(clip.map(o=>[o.id,uid()]));select(null);
 const made=clip.map(o=>{const c=JSON.parse(JSON.stringify(o));c.id=m.get(o.id);c.x+=off;c.y+=off;c.locked=false;if(c.att)c.att=c.att.map(a=>a&&m.has(a.id)?{...a,id:m.get(a.id)}:null);return c});
 made.forEach(c=>{S.items.push(c);make(c)});made.filter(c=>LK(c.type)).forEach(updLink);
 if(made.length==1)select(made[0]);else{made.forEach(c=>MULTI.add(c.id));PM()}drawSpots();paint()};
const order=d=>{const l=picked();if(!l.length)return;snap();const zs=S.items.map(o=>o.z||0);let m=d>0?Math.max(0,...zs):Math.min(0,...zs);l.forEach(o=>{o.z=m+=d;place(o)});save()};
const lockSel=()=>{const l=picked();if(!l.length)return;snap();const all=l.every(o=>o.locked);l.forEach(o=>{o.locked=!all;place(o)});select(null);save()};
addEventListener('keydown',v=>{if(typing()||v.target.isContentEditable)return;const k=v.key,mod=v.ctrlKey||v.metaKey;
 if(mod&&k=='k'){v.preventDefault();openSearch();return}
 if(mod&&(k=='c'||k=='x')){const l=picked();if(copy()){v.preventDefault();if(k=='x')removeItems(l)}return}
 if(mod&&k=='d'){v.preventDefault();if(copy())paste();return}
 if(k.startsWith('Arrow')){const l=picked().filter(o=>!o.locked);if(!l.length)return;v.preventDefault();const s=v.shiftKey?10:1,dx=k=='ArrowLeft'?-s:k=='ArrowRight'?s:0,dy=k=='ArrowUp'?-s:k=='ArrowDown'?s:0;if(Date.now()-last>900)snap();last=Date.now();l.forEach(o=>{o.x+=dx;o.y+=dy;place(o)});drawMap();save();return}
 if(k==']')order(1);if(k=='[')order(-1)});
document.addEventListener('paste',v=>{if(typing()||v.clipboardData?.files?.length||!clip.length)return;v.preventDefault();paste()});
const keep=(l,t,f)=>{const b=btn(l,t,f,fmt);b.classList.add('keep');fmt.querySelector('[title="Duplicate"]').after(b)};
[['Lock','Lock or unlock',lockSel],['Back','Send to back',()=>order(-1)],['Front','Bring to front',()=>order(1)]].forEach(([l,t,f])=>keep(l,t,f));
const grp=document.getElementById('grp');[['Front','Bring to front',()=>order(1)],['Back','Send to back',()=>order(-1)],['Lock','Lock or unlock',lockSel]].forEach(([l,t,f])=>btn(l,t,f,grp));

/* pen */
let penOn=false,penColor='#2563eb',cur=null;
const live=document.createElementNS(NS,'svg');live.style.cssText='position:absolute;left:0;top:0;width:1px;height:1px;overflow:visible;pointer-events:none;z-index:24';const lp=document.createElementNS(NS,'path');lp.setAttribute('fill','none');lp.setAttribute('stroke-width','3');lp.setAttribute('stroke-linecap','round');lp.setAttribute('stroke-linejoin','round');live.append(lp);world.insertBefore(live,ghost);
const r1=n=>Math.round(n*10)/10,pathOf=p=>{if(p.length<2)return`M${r1(p[0][0])} ${r1(p[0][1])}h.1`;let d=`M${r1(p[0][0])} ${r1(p[0][1])}`;for(let i=1;i<p.length-1;i++)d+=`Q${r1(p[i][0])} ${r1(p[i][1])} ${r1((p[i][0]+p[i+1][0])/2)} ${r1((p[i][1]+p[i+1][1])/2)}`;const q=p[p.length-1];return d+`L${r1(q[0])} ${r1(q[1])}`};
const pb=btn('<svg class="ico" viewBox="0 0 24 24"><path d="M3 17c3-8 5-8 7-3s4 5 7-3 3-4 4-3"/></svg>Pen','Freehand pen',()=>{penOn=!penOn;pb.classList.toggle('on',penOn);body.classList.toggle('penning',penOn);if(penOn){setTool(null);select(null);const s=$('#selbtn');if(s.classList.contains('on'))s.click()}},tools);pb.id='penbtn';
const pc=document.createElement('input');pc.type='color';pc.id='penclr';pc.value=penColor;pc.title='Pen color';pc.oninput=()=>penColor=pc.value;pb.after(pc);
view.addEventListener('pointerdown',v=>{if(!penOn||body.classList.contains('viewing')||(v.pointerType=='mouse'&&v.button))return;v.stopImmediatePropagation();v.preventDefault();view.setPointerCapture(v.pointerId);const p=toWorld(v.clientX,v.clientY);cur=[[p.x,p.y]];lp.setAttribute('stroke',penColor);lp.setAttribute('d',pathOf(cur))},true);
view.addEventListener('pointermove',v=>{if(!cur)return;const p=toWorld(v.clientX,v.clientY),q=cur[cur.length-1];if(Math.hypot(p.x-q[0],p.y-q[1])>2/cam.z){cur.push([p.x,p.y]);lp.setAttribute('d',pathOf(cur))}});
const penEnd=()=>{if(!cur)return;const P=cur;cur=null;lp.setAttribute('d','');const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),pad=4,x=Math.min(...xs)-pad,y=Math.min(...ys)-pad,w=Math.max(8,Math.max(...xs)-Math.min(...xs)+pad*2),h=Math.max(8,Math.max(...ys)-Math.min(...ys)+pad*2);
 const o={id:uid(),type:'pen',x,y,w,h,color:penColor,size:20,d:pathOf(P.map(p=>[p[0]-x,p[1]-y])),vb:[w,h],sw:3};snap();S.items.push(o);make(o);paint()};
view.addEventListener('pointerup',penEnd);view.addEventListener('pointercancel',penEnd);
addEventListener('keydown',v=>{if(v.key=='Escape'&&penOn)pb.click()});

/* search */
const sr=document.createElement('div');sr.id='srch';sr.className='bar';sr.hidden=true;sr.innerHTML='<input type="text" placeholder="Search notes and travel points" aria-label="Search"><div class="res"></div>';body.append(sr);
const si=sr.firstChild,res=sr.lastChild;let rows=[],ix=0;
const ttl=o=>((els.get(o.id)?.firstChild.innerText||'').split('\n').map(x=>x.trim()).find(Boolean)||'Untitled note').slice(0,60);
const hits=q=>{q=q.trim().toLowerCase();if(!q)return[];const r=[];S.spots.forEach(s=>{if(s.name.toLowerCase().includes(q))r.push({h:s.name,s:'Travel point',go:()=>fly(s)})});
 S.items.filter(o=>o.type=='note').forEach(o=>{const tx=(els.get(o.id)?.firstChild.textContent||'').replace(/\s+/g,' ').trim(),i=tx.toLowerCase().indexOf(q);if(i>=0)r.push({h:ttl(o),s:tx.slice(Math.max(0,i-30),i+70),go:()=>{fly({x:o.x+o.w/2,y:o.y+o.h/2,z:Math.max(cam.z,1)});setTimeout(()=>{const e=els.get(o.id);e?.classList.add('pulse');setTimeout(()=>e?.classList.remove('pulse'),1700)},500)}})});return r.slice(0,20)};
const show=()=>{res.innerHTML='';rows.forEach((r,i)=>{const b=document.createElement('button');b.className=i==ix?'on':'';const t=document.createElement('b');t.textContent=r.h;const s=document.createElement('small');s.textContent=r.s;b.append(t,document.createElement('br'),s);b.onclick=()=>{close();r.go()};res.append(b)})};
const close=()=>{sr.hidden=true};const openSearch=()=>{sr.hidden=false;si.focus();si.select()};
si.oninput=()=>{rows=hits(si.value);ix=0;show()};
si.onkeydown=v=>{if(v.key=='Escape')close();else if(v.key=='ArrowDown'){v.preventDefault();ix=Math.min(rows.length-1,ix+1);show()}else if(v.key=='ArrowUp'){v.preventDefault();ix=Math.max(0,ix-1);show()}else if(v.key=='Enter'&&rows[ix]){close();rows[ix].go()}};
document.addEventListener('pointerdown',v=>{if(!sr.hidden&&!sr.contains(v.target)&&!v.target.closest('#schbtn'))close()},true);
btn('<svg class="ico" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="M16 16l5 5"/></svg>Search','Search (Ctrl+K)',openSearch,tools).id='schbtn';

/* presentation */
const pres=document.createElement('div');pres.id='pres';pres.className='bar';pres.hidden=true;pres.style.cssText='left:50%;transform:translateX(-50%);bottom:calc(16px + env(safe-area-inset-bottom))';body.append(pres);
const plab=document.createElement('span');plab.style.cssText='padding:0 12px;min-width:170px;text-align:center';let pi=0,wasEdit=false;
const slide=i=>{pi=(i+S.spots.length)%S.spots.length;const s=S.spots[pi];plab.textContent=`${pi+1} / ${S.spots.length}   ${s.name}`;fly(s)};
const endPres=()=>{if(!body.classList.contains('presenting'))return;body.classList.remove('presenting');pres.hidden=true;if(document.fullscreenElement)document.exitFullscreen?.();if(wasEdit)$('[title="Edit mode"]').click()};
btn('◀','Previous',()=>slide(pi-1),pres);pres.append(plab);btn('▶','Next',()=>slide(pi+1),pres);btn('✕','Exit',endPres,pres);
btn('<svg class="ico" viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>Present','Present your travel points as slides',()=>{if(!S.spots.length){alert('Save at least one travel point first. Each travel point becomes a slide.');return}wasEdit=!body.classList.contains('viewing');if(wasEdit)tools.querySelector('[title^="View"]').click();body.classList.add('presenting');pres.hidden=false;document.documentElement.requestFullscreen?.().catch(()=>{});slide(0)},tools);
addEventListener('keydown',v=>{if(!body.classList.contains('presenting'))return;if(['ArrowRight',' ','PageDown'].includes(v.key)){v.preventDefault();slide(pi+1)}else if(['ArrowLeft','PageUp'].includes(v.key)){v.preventDefault();slide(pi-1)}else if(v.key=='Escape')endPres()});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)endPres()});

/* export */
const ex=document.createElement('details');ex.id='expd';ex.innerHTML='<summary>Export ▾</summary><div></div>';tools.append(ex);const sum=ex.firstChild;
document.addEventListener('pointerdown',v=>{if(!ex.contains(v.target))ex.open=false},true);sum.onpointerdown=v=>v.preventDefault();
let fonts=null;const toData=async u=>{const b=await(await fetch(u)).blob();return new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)})};
const fontCss=async()=>{if(fonts!==null)return fonts;let out='';for(const l of document.querySelectorAll('link[href*="fonts.googleapis.com"]')){try{let css=await(await fetch(l.href)).text();const us=[...new Set([...css.matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]))];await Promise.all(us.map(async u=>{css=css.split(u).join(await toData(u))}));out+=css}catch(e){}}return fonts=out};
const pageCss=()=>{let t='';for(const s of document.styleSheets){try{for(const r of s.cssRules)t+=r.cssText+'\n'}catch(e){}}return t};
const build=async()=>{const its=S.items.filter(o=>els.get(o.id));if(!its.length)throw new Error('Nothing to export yet.');
 const P=its.flatMap(o=>LK(o.type)&&o.pts?o.pts.map(p=>[p[0]+o.x,p[1]+o.y]):[[o.x,o.y],[o.x+o.w,o.y+o.h]]),pad=50,x0=Math.min(...P.map(p=>p[0]))-pad,y0=Math.min(...P.map(p=>p[1]))-pad,W=Math.ceil(Math.max(...P.map(p=>p[0]))+pad-x0),H=Math.ceil(Math.max(...P.map(p=>p[1]))+pad-y0),parts=[];
 for(const o of its){const c=els.get(o.id).cloneNode(true);c.classList.remove('open','sel','ms','lit','pulse','edit','locked');c.classList.remove('editing');c.querySelectorAll('.ed,textarea').forEach(n=>n.remove());c.querySelectorAll(':scope>s,:scope>.rot,:scope>.rz,:scope>.lk'+(LK(o.type)?',:scope>b':'')).forEach(n=>n.remove());
  Object.assign(c.style,{left:o.x-x0+'px',top:o.y-y0+'px',translate:'none',scale:'none',position:'absolute'});c.style.removeProperty('transform');
  for(const im of c.querySelectorAll('img'))if(/^https?:/.test(im.getAttribute('src')))try{im.src=await toData(im.src)}catch(e){}
  parts.push(new XMLSerializer().serializeToString(c))}
 const cs=getComputedStyle(document.documentElement),vars=['--panel','--ink','--accent','--mat','--edge','--lc'].map(k=>k+':'+cs.getPropertyValue(k)).join(';'),css=(await fontCss())+pageCss();
 const bg=getComputedStyle(view).backgroundColor,inner=parts.join('');return{W,H,css,vars,bg,inner,svg:`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><style><![CDATA[${css}]]></style><foreignObject x="0" y="0" width="${W}" height="${H}"><div xmlns="http://www.w3.org/1999/xhtml" style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:${getComputedStyle(view).backgroundColor};${vars}">${parts.join('')}</div></foreignObject></svg>`}};
const dl=(blob,name)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1e4)};
const run=async kind=>{ex.open=false;let w=null;if(kind=='pdf'){w=window.open('about:blank','_blank');if(!w){alert('Please allow pop-ups for this site to export a PDF.');return}w.document.write('<p style="font:16px sans-serif;padding:20px">Preparing your PDF…</p>')}
 sum.textContent='Exporting…';try{
  if(kind=='json')dl(new Blob([JSON.stringify({app:'stick-e-notes',v:1,name:'canvas',data:{S,cam}})],{type:'application/json'}),'stick-e-notes.json');
  else{const b=await build();if(kind=='svg')dl(new Blob([b.svg],{type:'image/svg+xml'}),'stick-e-notes.svg');
   else{const k=Math.min(1,14000/Math.max(b.W,b.H));w.document.open();w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Stick-e-notes</title><style>${b.css}</style><style>@page{size:${Math.round(b.W*k)}px ${Math.round(b.H*k)}px;margin:0}html,body{margin:0;height:auto!important;overflow:visible!important;background:${b.bg}}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}</style></head><body><div style="zoom:${k};position:relative;width:${b.W}px;height:${b.H}px;overflow:hidden;background:${b.bg};${b.vars}">${b.inner}</div></body></html>`);w.document.close();await w.document.fonts?.ready;setTimeout(()=>w.print(),500)}}
 }catch(e){w?.close();alert(e.message||'Export failed.')}finally{sum.textContent='Export ▾'}};
[['Vector SVG: sharp at any zoom','svg'],['Vector PDF: choose Save as PDF','pdf'],['Canvas file (.json)','json']].forEach(([l,k])=>btn(l,l,()=>run(k),sum.nextSibling));

/* image storage */
const busy=new Set();
function up(o){if(o.type!='image'||!o.src?.startsWith('data:')||busy.has(o.id)||!window.store?.upload)return;busy.add(o.id);store.upload(o.src).then(u=>{if(u&&u!=o.src){o.src=u;const i=els.get(o.id)?.querySelector('img');if(i)i.src=u;save()}}).catch(()=>{}).finally(()=>busy.delete(o.id))}
const dr=drop;drop=p=>{dr(p);const o=S.items[S.items.length-1];if(o)up(o)};
})();
;(()=>{
const tools=$('#tools'),old=$('#penclr');
document.head.insertAdjacentHTML('beforeend',`<style>.sep{width:1px;align-self:stretch;margin:4px 6px;background:var(--edge);opacity:.35}#penclr{display:none!important}#penwrap{position:relative;display:inline-flex}#pensw{width:36px;padding:0}#pensw i{display:block;width:20px;height:20px;border-radius:50%;border:2px solid var(--edge);background:var(--pc,#2563eb)}#penpal{position:absolute;top:42px;left:0;display:grid;grid-template-columns:repeat(5,28px);gap:8px;padding:10px;background:var(--panel);border:1.5px solid var(--edge);border-radius:12px;z-index:30}#penpal[hidden]{display:none}#penpal button{width:28px;height:28px;min-width:0;padding:0;border-radius:50%;border:2px solid var(--edge)}#penpal button.on{outline:2px solid var(--edge);outline-offset:2px}.viewing #penwrap{display:none!important}</style>`);
const wrap=document.createElement('span');wrap.id='penwrap';const sw=btn('<i></i>','Pen color',()=>pal.hidden=!pal.hidden,wrap);sw.id='pensw';
const pal=document.createElement('div');pal.id='penpal';pal.hidden=true;wrap.append(pal);
const set=c=>{old.value=c;old.dispatchEvent(new Event('input'));wrap.style.setProperty('--pc',c);pal.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.c==c));sw.firstChild.style.setProperty('--pc',c);sw.firstChild.style.background=c};
['#111111','#2563eb','#dc2626','#16a34a','#f59e0b','#9333ea','#ec4899','#ffffff','#6b7280'].forEach(c=>{const b=btn('',c,()=>{set(c);pal.hidden=true},pal);b.dataset.c=c;b.style.background=c});
const more=btn('+','Custom color',()=>{old.style.cssText='display:block!important;position:absolute;opacity:0;width:1px;height:1px';old.click()},pal);
old.addEventListener('change',()=>{old.style.cssText='';set(old.value);pal.hidden=true});
document.addEventListener('pointerdown',v=>{if(!wrap.contains(v.target))pal.hidden=true},true);
set('#2563eb');
const g=(...s)=>s.map(x=>typeof x=='string'?tools.querySelector(x):x).filter(Boolean),sep=()=>{const e=document.createElement('span');e.className='sep';return e};
const groups=[g('#back'),g('[data-add=note]','#colors','tools>details'.replace('tools>','#tools>'),'#imgBtn','#penbtn',wrap),g('[title^="View"]','[title="Edit mode"]','#selbtn','[title^="Snap"]'),g('#undo','[title="Redo"]'),g('#schbtn','[title^="Present"]','#expd'),g('#bg','[title="Dark mode"],[title="Light mode"]'),g('[title="Help"]')];
groups.forEach((gr,i)=>{if(i)tools.append(sep());gr.forEach(e=>tools.append(e))});
})();
;(()=>{
const THEMES={slate:['#2b2d31','#232427'],graphite:['#1e1e1e','#171717'],midnight:['#0f172a','#0b1220'],forest:['#14211b','#0f1a15'],plum:['#231a2e','#1a1323'],ink:['#0b0b0b','#000']};
const LANGS=[['Auto','auto'],['Plain text','plaintext'],['JavaScript','javascript'],['TypeScript','typescript'],['Python','python'],['Java','java'],['C','c'],['C++','cpp'],['C#','csharp'],['Go','go'],['Rust','rust'],['PHP','php'],['Ruby','ruby'],['Swift','swift'],['Kotlin','kotlin'],['SQL','sql'],['HTML / XML','xml'],['CSS','css'],['JSON','json'],['Bash','bash'],['YAML','yaml'],['Markdown','markdown']];
document.head.insertAdjacentHTML('beforeend',`<style>${Object.entries(THEMES).map(([k,v])=>`.th-${k}{--cb:${v[0]};--ch:${v[1]}}`).join('')}
.it.code{font-family:'Roboto Mono',ui-monospace,monospace;color:#e6e6e6;line-height:1.5}.cw{height:100%;display:flex;flex-direction:column;background:var(--cb);border-radius:10px;overflow:hidden;box-shadow:0 2px 2px #0003,0 14px 20px -10px #000a}
.cbh{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:4px 10px;background:var(--ch);font-size:12px;color:#9aa0a6;flex:none;min-height:32px}.lbl{letter-spacing:.04em;text-transform:uppercase;font-size:11px}
.ed{display:flex;align-items:center;gap:4px;opacity:0;transition:opacity .15s}.code:hover .ed,.code.sel .ed,.code.editing .ed{opacity:1}.viewing .code .ed{display:none}
.ed button,.ed select{color:#cbd5e1;background:transparent;border:1px solid #ffffff22;border-radius:5px;padding:1px 7px;font:12px 'Roboto Mono',monospace;cursor:pointer}.ed select{background:#00000055;padding:2px 4px}.ed button:hover{background:#ffffff1a}.ed .dot{width:14px;height:14px;padding:0;border-radius:50%;border:1.5px solid #ffffff66}
.cbb{flex:1;display:flex;min-height:0}.cbb [hidden]{display:none!important}.gut{padding:12px 8px 12px 12px;text-align:right;color:#6b7280;white-space:pre;flex:none;overflow:hidden}
.cbb pre{margin:0;padding:12px;flex:1;min-width:0;overflow:auto;white-space:pre;font:inherit;tab-size:2}.cbb code{font:inherit}.cbt{flex:1;min-width:0;background:transparent;color:inherit;border:0;outline:0;resize:none;padding:12px;font:inherit;white-space:pre;overflow:auto;tab-size:2;caret-color:#fff;user-select:text;cursor:text}.ph{opacity:.4}
.hljs-keyword,.hljs-selector-tag,.hljs-literal,.hljs-section,.hljs-doctag,.hljs-name{color:#c678dd}.hljs-string,.hljs-regexp,.hljs-addition{color:#98c379}.hljs-number,.hljs-symbol,.hljs-bullet{color:#d19a66}.hljs-comment,.hljs-quote{color:#7f848e;font-style:italic}.hljs-title,.hljs-function{color:#61afef}.hljs-built_in,.hljs-type,.hljs-class .hljs-title{color:#e5c07b}.hljs-variable,.hljs-attr,.hljs-attribute,.hljs-template-variable,.hljs-selector-class,.hljs-selector-id,.hljs-params{color:#e06c75}.hljs-meta,.hljs-link{color:#56b6c2}.hljs-deletion{color:#e06c75}.hljs-emphasis{font-style:italic}.hljs-strong{font-weight:700}</style>`);
const tools=$('#tools'),body=document.body;let hlP=null;
const loadHl=()=>hlP||(hlP=new Promise(r=>{if(window.hljs)return r();const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js';s.onload=r;s.onerror=()=>{hlP=null;r()};document.head.append(s)}));
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const html=o=>{const t=o.code||'';if(window.hljs&&o.lang!='plaintext'&&t.length<20000)try{return(o.lang&&o.lang!='auto'?hljs.highlight(t,{language:o.lang,ignoreIllegals:true}):hljs.highlightAuto(t)).value}catch(e){}return esc(t)};
const sync=o=>{const e=els.get(o.id);if(!e||!e.querySelector('.cw'))return;[...e.classList].filter(c=>c.startsWith('th-')).forEach(c=>e.classList.remove(c));e.classList.add('th-'+o.theme);e.style.fontSize=(o.fs||14)+'px';e.querySelector('.gut').hidden=!o.ln;o.color=THEMES[o.theme][0];e.querySelector('select').value=o.lang};
const paint1=o=>{const e=els.get(o.id);if(!e||!e.querySelector('.cw'))return;const t=o.code||'';e.querySelector('code').innerHTML=t?html(o):'<span class="ph">Click again to type or paste code</span>';
 e.querySelector('.gut').textContent=Array.from({length:Math.max(1,t.split('\n').length)},(_,i)=>i+1).join('\n');const L=LANGS.find(l=>l[1]==o.lang);e.querySelector('.lbl').textContent=!L||L[1]=='auto'?'Code':L[0];sync(o)};
let ce=null;
const finish=()=>{if(!ce)return;const o=ce;ce=null;const e=els.get(o.id);if(!e)return;const ta=e.querySelector('textarea');o.code=ta.value;ta.hidden=true;e.querySelector('pre').hidden=false;e.classList.remove('editing');ta.blur();paint1(o);drawSpots();save()};
const startEdit=(o,quiet)=>{const e=els.get(o.id);if(!e||ce==o)return;if(!quiet)snap();select(o);ce=o;const ta=e.querySelector('textarea');ta.value=o.code||'';e.querySelector('pre').hidden=true;ta.hidden=false;e.classList.add('editing');ta.focus()};
function build(o){o.theme=THEMES[o.theme]?o.theme:'slate';o.lang||='auto';o.ln??=true;o.fs||=14;o.code??='';const e=els.get(o.id);e.querySelector(':scope>svg')?.remove();
 const cw=document.createElement('div');cw.className='cw';cw.innerHTML='<div class="cbh"><span class="lbl"></span><span class="ed"></span></div><div class="cbb"><div class="gut"></div><pre><code></code></pre><textarea class="cbt" spellcheck="false" wrap="off" aria-label="Code" hidden></textarea></div>';e.prepend(cw);
 const ed=cw.querySelector('.ed'),mkb=(l,t,f,c)=>{const b=document.createElement('button');b.type='button';b.innerHTML=l;b.title=t;b.setAttribute('aria-label',t);if(c)b.className=c;b.onclick=f;ed.append(b);return b};
 const ls=document.createElement('select');ls.title='Language';LANGS.forEach(([n,v])=>ls.add(new Option(n,v)));ls.onchange=()=>{snap();o.lang=ls.value;paint1(o);save()};ed.append(ls);
 Object.keys(THEMES).forEach(k=>{const b=mkb('','Theme: '+k,()=>{snap();o.theme=k;sync(o);save()},'dot');b.style.background=THEMES[k][0]});
 mkb('#','Line numbers',()=>{snap();o.ln=!o.ln;sync(o);save()});mkb('−','Smaller text',()=>{snap();o.fs=Math.max(10,(o.fs||14)-1);sync(o);save()});mkb('+','Larger text',()=>{snap();o.fs=Math.min(32,(o.fs||14)+1);sync(o);save()});
 const cp=mkb('Copy','Copy code',async()=>{try{await navigator.clipboard.writeText(o.code||'');cp.textContent='Copied';setTimeout(()=>cp.textContent='Copy',1200)}catch(x){}});
 ed.addEventListener('pointerdown',v=>v.stopPropagation());
 const ta=cw.querySelector('textarea'),g=cw.querySelector('.gut');ta.onpointerdown=v=>v.stopPropagation();ta.onscroll=()=>g.scrollTop=ta.scrollTop;
 ta.oninput=()=>{o.code=ta.value;g.textContent=Array.from({length:Math.max(1,ta.value.split('\n').length)},(_,i)=>i+1).join('\n');save()};
 ta.onkeydown=v=>{v.stopPropagation();if(v.key=='Tab'){v.preventDefault();ta.setRangeText('  ',ta.selectionStart,ta.selectionEnd,'end');ta.oninput()}else if(v.key=='Escape'){v.preventDefault();finish();select(null)}};ta.onblur=finish;
 paint1(o);loadHl().then(()=>paint1(o))}
const mk=make;make=o=>{if(o.type=='code')SH.code='';mk(o);if(o.type=='code')build(o)};
const p3=place;place=o=>{p3(o);if(o.type=='code')sync(o)};
const s9=select;select=o=>{if(ce&&ce!==o)finish();s9(o)};
const rn=render;render=()=>{ce=null;rn()};
let was=null;
view.addEventListener('pointerdown',v=>{const e=v.target.closest('.it.code');was=e&&!ce&&!v.target.closest('.ed,textarea,.it>s,.rot,.lk')&&sel?.id==e.dataset.id?{id:e.dataset.id,x:v.clientX,y:v.clientY}:null},true);
view.addEventListener('pointerup',v=>{if(was&&Math.hypot(v.clientX-was.x,v.clientY-was.y)<5&&!body.classList.contains('viewing')){const o=item(was.id);if(o)startEdit(o)}was=null});
view.addEventListener('dblclick',v=>{const e=v.target.closest('.it.code');if(e&&!body.classList.contains('viewing')&&!v.target.closest('.ed'))startEdit(item(e.dataset.id))});
const mg=moveGhost;moveGhost=p=>{mg(p);if(tool!='code')return;const w=380,h=240,x=p.x-w/2,y=p.y-h/2,hit=S.items.some(o=>x<o.x+o.w&&x+w>o.x&&y<o.y+o.h&&y+h>o.y);Object.assign(ghost.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px',background:'#2b2d31',color:'#ddd',borderRadius:'10px'});ghost.className=hit?'bad':'';ghost.innerHTML=hit?'Overlaps':'&lt;/&gt; Code block'};
const dr=drop;drop=p=>{if(tool!='code')return dr(p);const w=380,h=240,o={id:uid(),type:'code',x:p.x-w/2,y:p.y-h/2,w,h,theme:'slate',lang:'auto',ln:true,fs:14,code:'',color:THEMES.slate[0]};snap();S.items.push(o);make(o);setTool(null);select(o);drawSpots();paint();startEdit(o,true)};
const cb=btn('<svg class="ico" viewBox="0 0 24 24"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>Code','Code block',()=>setTool(tool=='code'?null:'code'),tools);cb.dataset.add='code';$('[data-add=note]').after(cb);
})();
;(()=>{
/* undo and redo keys: capture them before anything else, and drop focus from inputs when the canvas is clicked */
addEventListener('keydown',v=>{const k=(v.key||'').toLowerCase();if(!(v.ctrlKey||v.metaKey)||(k!='z'&&k!='y'))return;const t=document.activeElement;
 if(editing||(t&&(t.isContentEditable||t.tagName=='TEXTAREA'||(t.tagName=='INPUT'&&!/^(checkbox|radio|button|color|range)$/.test(t.type)))))return;
 v.preventDefault();v.stopImmediatePropagation();(k=='y'||v.shiftKey)?$('[title="Redo"]').click():$('#undo').click()},true);
view.addEventListener('pointerdown',v=>{const a=document.activeElement;if(a&&a!==document.body&&a.matches?.('input,select,button')&&!v.target.closest('input,select,textarea,.ed'))a.blur()},true);
})();
;(()=>{
const body=document.body,tools=$('#tools'),NS='http://www.w3.org/2000/svg',LK=t=>t=='line'||t=='connector'||t=='curve'||t=='elbow';
document.head.insertAdjacentHTML('beforeend',`<style>:root{--lc:#111}html.dark{--lc:#eee}
marker path,marker circle{stroke-width:2;stroke-linejoin:round;stroke-linecap:round}marker .f{fill:var(--lc)!important;stroke:var(--lc)!important}marker .h{fill:var(--mat)!important;stroke:var(--lc)!important}marker .n{fill:none!important;stroke:var(--lc)!important}
.ds svg{stroke:var(--lc);stroke-width:2;stroke-linejoin:round}.lab{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:6px 12px;font:600 15px 'Bricolage Grotesque',sans-serif;color:#14211f;overflow:hidden;overflow-wrap:anywhere;white-space:pre-wrap;outline:0;pointer-events:none}.lab.tight{padding:10px 22px}.lab.u{text-decoration:underline}.editing .lab{pointer-events:auto;user-select:text;cursor:text}
.tbw{height:100%;display:flex;flex-direction:column;background:var(--panel);color:var(--ink);border:2px solid var(--lc);border-radius:8px;overflow:hidden;font:13px/1.2 'Roboto Mono',monospace;box-shadow:0 10px 18px -12px #0008}.tbh{background:var(--hc,#ffe66d);color:#14211f;font:700 14px 'Bricolage Grotesque',sans-serif;padding:7px 10px;border-bottom:2px solid var(--lc);flex:none;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.tbr .r{display:grid;grid-template-columns:30px 1fr auto;gap:6px;padding:0 10px;height:26px;align-items:center;border-bottom:1px solid #8884}.tbr .k{font-size:10px;font-weight:700;color:#b7791f}.tbr .t{opacity:.6}.u1,.u2{padding:6px 10px;min-height:30px;font-size:12px;line-height:22px;white-space:pre}.u2{border-top:2px solid var(--lc)}
.tbt{position:absolute;inset:0;width:100%;height:100%;border:2px solid var(--lc);border-radius:8px;background:var(--panel);color:var(--ink);font:13px/1.5 'Roboto Mono',monospace;padding:8px 10px;resize:none;outline:0;z-index:2;white-space:pre;overflow:auto;user-select:text;cursor:text}.tbt[hidden]{display:none}
.dt{outline:2px solid #2563eb!important;outline-offset:3px}
#fmt>.lnk,#fmt>.dsx{display:none!important}#fmt.islink>.lnk,#fmt.isds>.dsx{display:inline-flex!important}
#dgm{position:relative}#dgm summary{height:36px;display:inline-flex;align-items:center;padding:0 10px;border-radius:6px;cursor:pointer;list-style:none}#dgm summary:hover{background:#8881}
#dgrid{position:absolute;top:42px;left:0;width:330px;max-height:62vh;overflow:auto;background:var(--panel);border:1.5px solid var(--edge);border-radius:12px;padding:8px;z-index:30;display:grid;grid-template-columns:repeat(3,1fr);gap:4px}#dgrid h4{grid-column:1/-1;margin:6px 4px 2px;font-size:12px;opacity:.6;font-weight:600;text-transform:uppercase;letter-spacing:.05em}
#dgrid button{display:flex;flex-direction:column;align-items:center;gap:3px;height:auto;padding:6px 2px;font-size:11px;min-width:0;white-space:normal;text-align:center}
html.glass .bar,html.glass #olpanel,html.glass #srch,html.glass #dgrid,html.glass #grid,html.glass #penpal,html.glass #lists div,html.glass #expd div,html.glass .mn,html.glass #cf,html.glass #pres{background:color-mix(in srgb,var(--panel) 60%,transparent)!important;-webkit-backdrop-filter:blur(22px) saturate(1.8);backdrop-filter:blur(22px) saturate(1.8);border:1px solid color-mix(in srgb,var(--edge) 20%,transparent)!important;box-shadow:0 10px 36px #0002,inset 0 1px 0 #ffffff66;border-radius:18px}
html.glass .bar button,html.glass .bar select{border-radius:11px}html.glass #map{border-color:color-mix(in srgb,var(--edge) 25%,transparent)!important}</style>`);
/* shapes */
const pg=a=>`<polygon points="${a.map(p=>p.map(n=>+n.toFixed(1)).join(',')).join(' ')}"/>`,rc=(w,h,r=6,i=0)=>`<rect x="${1+i}" y="${1+i}" width="${Math.max(1,w-2-2*i)}" height="${Math.max(1,h-2-2*i)}" rx="${r}"/>`,el=(w,h,i=0,x='')=>`<ellipse cx="${w/2}" cy="${h/2}" rx="${Math.max(1,w/2-1-i)}" ry="${Math.max(1,h/2-1-i)}" ${x}/>`,dm=(w,h,i=0)=>pg([[w/2,1+i],[w-1-i*1.7,h/2],[w/2,h-1-i],[1+i*1.7,h/2]]);
const DS={process:{n:'Process',g:0,d:[160,80],s:'r',f:(w,h)=>rc(w,h)},terminator:{n:'Start / End',g:0,d:[160,64],s:'r',f:(w,h)=>rc(w,h,h/2)},decision:{n:'Decision',g:0,d:[160,110],s:'d',f:dm},
 data:{n:'Input / Output',g:0,d:[170,80],s:'r',f:(w,h)=>{const s=Math.min(w*.2,30);return pg([[s,1],[w-1,1],[w-s,h-1],[1,h-1]])}},
 document:{n:'Document',g:0,d:[160,90],s:'r',f:(w,h)=>`<path d="M1 1H${w-1}V${h-14}C${w*.8} ${h-28} ${w*.65} ${h-1} ${w/2} ${h-14}S${w*.2} ${h-28} 1 ${h-14}Z"/>`},
 predefined:{n:'Subroutine',g:0,d:[170,80],s:'r',f:(w,h)=>rc(w,h,2)+`<path fill="none" d="M14 1V${h-1}M${w-14} 1V${h-1}"/>`},
 database:{n:'Database',g:0,d:[120,110],s:'r',f:(w,h)=>{const r=Math.min(h*.16,18),a=w/2-1;return `<path d="M1 ${r}V${h-r}A${a} ${r} 0 0 0 ${w-1} ${h-r}V${r}A${a} ${r} 0 0 0 1 ${r}Z"/><path fill="none" d="M1 ${r}A${a} ${r} 0 0 0 ${w-1} ${r}"/>`}},
 circle:{n:'Connector',g:0,d:[64,64],s:'e',f:(w,h)=>el(w,h)},prep:{n:'Preparation',g:0,d:[170,80],s:'r',f:(w,h)=>{const s=Math.min(w*.2,26);return pg([[s,1],[w-s,1],[w-1,h/2],[w-s,h-1],[s,h-1],[1,h/2]])}},
 entity:{n:'Entity',g:1,d:[150,70],s:'r',f:(w,h)=>rc(w,h,0)},weak:{n:'Weak entity',g:1,d:[150,70],s:'r',f:(w,h)=>rc(w,h,0)+rc(w,h,0,6).replace('<rect','<rect fill="none"')},
 attr:{n:'Attribute',g:1,d:[130,70],s:'e',f:(w,h)=>el(w,h)},key:{n:'Key attribute',g:1,d:[130,70],s:'e',f:(w,h)=>el(w,h)},multi:{n:'Multivalued',g:1,d:[130,70],s:'e',f:(w,h)=>el(w,h)+el(w,h,6,'fill="none"')},derived:{n:'Derived',g:1,d:[130,70],s:'e',f:(w,h)=>el(w,h,0,'stroke-dasharray="6 4"')},
 rel:{n:'Relationship',g:1,d:[150,100],s:'d',f:dm},weakrel:{n:'Weak relationship',g:1,d:[160,104],s:'d',f:(w,h)=>dm(w,h)+dm(w,h,7).replace('<polygon','<polygon fill="none"')}};
const GN=['Flowchart','ERD (Chen)','UML','Sequence','BPMN','Network & cloud','General'];
Object.assign(DS,(()=>{const NF='fill="none"',L=(d,x='')=>`<path ${NF} d="${d}" ${x}/>`,docp=(x,y,w,h)=>`<path d="M${x+1} ${y+1}H${x+w-1}V${y+h-14}C${x+w*.8} ${y+h-28} ${x+w*.65} ${y+h-1} ${x+w/2} ${y+h-14}S${x+w*.2} ${y+h-28} ${x+1} ${y+h-14}Z"/>`,noteF=(w,h)=>`<path d="M1 1H${w-18}L${w-1} 18V${h-1}H1Z"/>`+L(`M${w-18} 1V18H${w-1}`),dbF=(w,h)=>{const r=Math.min(h*.16,18),a=w/2-1;return `<path d="M1 ${r}V${h-r}A${a} ${r} 0 0 0 ${w-1} ${h-r}V${r}A${a} ${r} 0 0 0 1 ${r}Z"/>`+L(`M1 ${r}A${a} ${r} 0 0 0 ${w-1} ${r}`)},braceF=(w,h)=>L(`M${w-1} 1C${w*.55} 1 ${w*.5} ${h*.08} ${w*.5} ${h*.18}V${h*.4}C${w*.5} ${h*.47} ${w*.25} ${h/2} 1 ${h/2}C${w*.25} ${h/2} ${w*.5} ${h*.53} ${w*.5} ${h*.6}V${h*.82}C${w*.5} ${h*.92} ${w*.55} ${h-1} ${w-1} ${h-1}`),mir=(w,s)=>`<g transform="translate(${w} 0) scale(-1 1)">${s}</g>`;
return{
altproc:{n:'Alternate process',g:0,d:[160,80],s:'r',f:(w,h)=>rc(w,h,Math.min(18,h/3))},
manualinput:{n:'Manual input',g:0,d:[160,80],s:'r',f:(w,h)=>pg([[1,h*.22],[w-1,1],[w-1,h-1],[1,h-1]])},
manualop:{n:'Manual operation',g:0,d:[160,80],s:'r',f:(w,h)=>pg([[1,1],[w-1,1],[w*.84,h-1],[w*.16,h-1]])},
offpage:{n:'Off-page link',g:0,d:[80,80],s:'r',f:(w,h)=>pg([[1,1],[w-1,1],[w-1,h*.65],[w/2,h-1],[1,h*.65]])},
multidoc:{n:'Multiple documents',g:0,d:[170,100],s:'r',f:(w,h)=>docp(10,0,w-10,h-10)+docp(5,5,w-10,h-10)+docp(0,10,w-10,h-10)},
storeddata:{n:'Stored data',g:0,d:[160,80],s:'r',f:(w,h)=>{const b=Math.min(w*.14,30);return `<path d="M${b} 1H${w-b}A${b} ${(h-2)/2} 0 0 1 ${w-b} ${h-1}H${b}A${b} ${(h-2)/2} 0 0 0 ${b} 1Z"/>`}},
internal:{n:'Internal storage',g:0,d:[140,80],s:'r',f:(w,h)=>rc(w,h,2)+L(`M16 1V${h-1}M1 16H${w-1}`)},
tape:{n:'Sequential storage',g:0,d:[90,90],s:'e',f:(w,h)=>el(w,h-8)+L(`M${w/2} ${h-9}H${w-1}V${h-1}`)},
disk:{n:'Direct storage / queue',g:0,d:[140,80],s:'r',f:(w,h)=>{const r=Math.min(w*.16,18),b=(h-2)/2;return `<path d="M${r} 1H${w-r}A${r} ${b} 0 0 1 ${w-r} ${h-1}H${r}A${r} ${b} 0 0 1 ${r} 1Z"/>`+L(`M${w-r} 1A${r} ${b} 0 0 0 ${w-r} ${h-1}`)}},
display:{n:'Display',g:0,d:[150,80],s:'r',f:(w,h)=>`<path d="M1 ${h/2}L${w*.18} 1H${w-w*.18}A${w*.18} ${(h-2)/2} 0 0 1 ${w-w*.18} ${h-1}H${w*.18}Z"/>`},
delay:{n:'Delay',g:0,d:[130,70],s:'r',f:(w,h)=>`<path d="M1 1H${w-h/2}A${h/2-1} ${h/2-1} 0 0 1 ${w-h/2} ${h-1}H1Z"/>`},
merge:{n:'Merge',g:0,d:[80,70],s:'r',f:(w,h)=>pg([[1,1],[w-1,1],[w/2,h-1]])},
extract:{n:'Extract',g:0,d:[80,70],s:'r',f:(w,h)=>pg([[w/2,1],[w-1,h-1],[1,h-1]])},
orjn:{n:'Or',g:0,d:[56,56],s:'e',nl:1,f:(w,h)=>el(w,h)+L(`M${w/2} 1V${h-1}M1 ${h/2}H${w-1}`)},
sumjn:{n:'Summing junction',g:0,d:[56,56],s:'e',nl:1,f:(w,h)=>el(w,h)+L(`M${w*.15} ${h*.15}L${w*.85} ${h*.85}M${w*.85} ${h*.15}L${w*.15} ${h*.85}`)},
collate:{n:'Collate',g:0,d:[70,80],s:'r',nl:1,f:(w,h)=>pg([[1,1],[w-1,1],[1,h-1],[w-1,h-1]])},
sortfc:{n:'Sort',g:0,d:[100,90],s:'d',f:(w,h)=>dm(w,h)+L(`M1 ${h/2}H${w-1}`)},
card:{n:'Card',g:0,d:[150,80],s:'r',f:(w,h)=>pg([[w*.2,1],[w-1,1],[w-1,h-1],[1,h-1],[1,h*.3]])},
ptape:{n:'Punched tape',g:0,d:[160,80],s:'r',f:(w,h)=>`<path d="M1 ${h*.15}C${w*.25} ${-h*.1} ${w*.25} ${h*.4} ${w/2} ${h*.15}S${w*.75} ${-h*.1} ${w-1} ${h*.15}V${h*.85}C${w*.75} ${h*1.1} ${w*.75} ${h*.6} ${w/2} ${h*.85}S${w*.25} ${h*1.1} 1 ${h*.85}Z"/>`},
loopstart:{n:'Loop start',g:0,d:[150,70],s:'r',f:(w,h)=>pg([[w*.12,1],[w-w*.12,1],[w-1,h*.28],[w-1,h-1],[1,h-1],[1,h*.28]])},
loopend:{n:'Loop end',g:0,d:[150,70],s:'r',f:(w,h)=>pg([[1,1],[w-1,1],[w-1,h*.72],[w-w*.12,h-1],[w*.12,h-1],[1,h*.72]])},
comment:{n:'Comment / bracket',g:0,d:[170,80],s:'r',lp:'right',nf:1,f:(w,h)=>L(`M${w*.3} 1H1V${h-1}H${w*.3}`)},
assoc:{n:'Associative entity',g:1,d:[170,90],s:'r',f:(w,h)=>rc(w,h,0)+pg([[w/2,1],[w-1,h/2],[w/2,h-1],[1,h/2]]).replace('<polygon','<polygon fill="none"')},
isa:{n:'ISA / inheritance',g:1,d:[80,64],s:'r',f:(w,h)=>pg([[w/2,1],[w-1,h-1],[1,h-1]])},
disjoint:{n:'Disjoint / overlap',g:1,d:[46,46],s:'e',f:(w,h)=>el(w,h)},
package:{n:'Package',g:2,d:[170,110],s:'r',f:(w,h)=>`<path d="M1 18V${h-1}H${w-1}V18H${w*.42}V1H1Z"/>`},
component:{n:'Component',g:2,d:[170,90],s:'r',lp:'pl',f:(w,h)=>rc(w,h,2)+`<rect x="-9" y="${h*.22}" width="22" height="12"/><rect x="-9" y="${h*.6}" width="22" height="12"/>`},
node:{n:'Node (3D box)',g:2,d:[170,110],s:'r',f:(w,h)=>`<path d="M1 14H${w-14}V${h-1}H1Z"/><path d="M1 14L14 1H${w-1}L${w-14} 14Z"/><path d="M${w-14} 14L${w-1} 1V${h-14}L${w-14} ${h-1}Z"/>`},
actor:{n:'Actor',g:2,d:[56,100],s:'r',lp:'below',nf:1,f:(w,h)=>`<circle cx="${w/2}" cy="${h*.15}" r="${Math.min(w*.22,h*.12)}" fill="var(--panel)"/>`+L(`M${w/2} ${h*.27}V${h*.6}M${w*.12} ${h*.4}H${w*.88}M${w/2} ${h*.6}L${w*.2} ${h*.88}M${w/2} ${h*.6}L${w*.8} ${h*.88}`)},
usecase:{n:'Use case',g:2,d:[180,80],s:'e',f:(w,h)=>el(w,h)},
boundary:{n:'System boundary',g:2,d:[380,260],s:'r',lp:'topleft',thru:1,back:1,nf:1,f:(w,h)=>`<rect x="1" y="1" width="${w-2}" height="${h-2}" rx="8" ${NF}/>`},
object:{n:'Object',g:2,d:[150,60],s:'r',u:1,f:(w,h)=>rc(w,h,0)},
note:{n:'Note',g:2,d:[150,90],s:'r',f:noteF},
state:{n:'State',g:2,d:[150,64],s:'r',f:(w,h)=>rc(w,h,Math.min(20,h/2.5))},
initial:{n:'Initial state',g:2,d:[30,30],s:'e',nl:1,f:(w,h)=>el(w,h,0,'fill="var(--lc)"')},
final:{n:'Final state',g:2,d:[38,38],s:'e',nl:1,f:(w,h)=>el(w,h)+el(w,h,7,'fill="var(--lc)"')},
fork:{n:'Fork / join bar',g:2,d:[150,14],s:'r',nl:1,f:(w,h)=>`<rect x="1" y="1" width="${w-2}" height="${h-2}" rx="3" fill="var(--lc)"/>`},
sendsig:{n:'Send signal',g:2,d:[150,64],s:'r',f:(w,h)=>pg([[1,1],[w-w*.2,1],[w-1,h/2],[w-w*.2,h-1],[1,h-1]])},
recvsig:{n:'Receive signal',g:2,d:[150,64],s:'r',f:(w,h)=>pg([[1,1],[w-1,1],[w-1,h-1],[1,h-1],[w*.2,h/2]])},
lifeline:{n:'Lifeline',g:3,d:[120,300],s:'r',lp:'hd',thru:1,f:(w,h)=>`<rect x="1" y="1" width="${w-2}" height="38" rx="6"/>`+L(`M${w/2} 39V${h-1}`,'stroke-dasharray="8 6"')},
activation:{n:'Activation bar',g:3,d:[16,90],s:'r',nl:1,f:(w,h)=>rc(w,h,0)},
frame:{n:'Frame (alt, loop, opt)',g:3,d:[320,200],s:'r',lp:'topleft',thru:1,back:1,nf:1,f:(w,h)=>`<rect x="1" y="1" width="${w-2}" height="${h-2}" rx="4" ${NF}/><path fill="var(--mat)" d="M1 1H100V18L90 30H1Z"/>`},
destroy:{n:'Destroy (X)',g:3,d:[30,30],s:'r',nl:1,nf:1,f:(w,h)=>L(`M3 3L${w-3} ${h-3}M${w-3} 3L3 ${h-3}`,'stroke-width="3.5"')},
task:{n:'Task',g:4,d:[150,76],s:'r',f:(w,h)=>rc(w,h,12)},
subproc:{n:'Sub-process',g:4,d:[170,90],s:'r',f:(w,h)=>rc(w,h,12)+`<rect x="${w/2-9}" y="${h-22}" width="18" height="15" ${NF}/>`+L(`M${w/2} ${h-19}V${h-10}M${w/2-4.5} ${h-14.5}H${w/2+4.5}`)},
bstart:{n:'Start event',g:4,d:[40,40],s:'e',lp:'below',f:(w,h)=>el(w,h)},
binter:{n:'Intermediate event',g:4,d:[40,40],s:'e',lp:'below',f:(w,h)=>el(w,h)+el(w,h,4,NF)},
bend:{n:'End event',g:4,d:[40,40],s:'e',lp:'below',f:(w,h)=>el(w,h,2,'stroke-width="5"')},
gwx:{n:'Exclusive gateway',g:4,d:[56,56],s:'d',lp:'below',f:(w,h)=>dm(w,h)+L(`M${w*.36} ${h*.36}L${w*.64} ${h*.64}M${w*.64} ${h*.36}L${w*.36} ${h*.64}`,'stroke-width="3"')},
gwp:{n:'Parallel gateway',g:4,d:[56,56],s:'d',lp:'below',f:(w,h)=>dm(w,h)+L(`M${w/2} ${h*.28}V${h*.72}M${w*.28} ${h/2}H${w*.72}`,'stroke-width="3"')},
gwo:{n:'Inclusive gateway',g:4,d:[56,56],s:'d',lp:'below',f:(w,h)=>dm(w,h)+`<ellipse cx="${w/2}" cy="${h/2}" rx="${w*.2}" ry="${h*.2}" ${NF} stroke-width="3"/>`},
dataobj:{n:'Data object',g:4,d:[44,56],s:'r',lp:'below',f:noteF},
bstore:{n:'Data store',g:4,d:[56,56],s:'r',lp:'below',f:dbF},
pool:{n:'Pool / lane',g:4,d:[520,200],s:'r',lp:'vert',thru:1,back:1,f:(w,h)=>`<rect x="1" y="1" width="${w-2}" height="${h-2}" ${NF}/><rect x="1" y="1" width="36" height="${h-2}"/>`},
bgroup:{n:'Group',g:4,d:[300,180],s:'r',lp:'topleft',thru:1,back:1,nf:1,f:(w,h)=>`<rect x="1" y="1" width="${w-2}" height="${h-2}" rx="14" ${NF} stroke-dasharray="10 6"/>`},
cloud:{n:'Cloud',g:5,d:[170,100],s:'r',f:(w,h)=>`<path d="M${.25*w} ${.85*h}A${.2*w} ${.25*h} 0 0 1 ${.18*w} ${.45*h}A${.22*w} ${.3*h} 0 0 1 ${.5*w} ${.2*h}A${.22*w} ${.25*h} 0 0 1 ${.82*w} ${.42*h}A${.18*w} ${.25*h} 0 0 1 ${.78*w} ${.85*h}Z"/>`},
server:{n:'Server',g:5,d:[90,90],s:'r',lp:'below',f:(w,h)=>{const sh=(h-8)/3;return [0,1,2].map(i=>{const y=1+i*(sh+3);return `<rect x="1" y="${y}" width="${w-2}" height="${sh}" rx="4"/><circle cx="14" cy="${y+sh/2}" r="2.5" fill="var(--lc)"/>`}).join('')}},
router:{n:'Router',g:5,d:[70,70],s:'e',lp:'below',f:(w,h)=>el(w,h)+L(`M${w/2} ${h*.25}V${h*.75}M${w*.25} ${h/2}H${w*.75}M${w*.42} ${h*.33}L${w/2} ${h*.25}L${w*.58} ${h*.33}M${w*.42} ${h*.67}L${w/2} ${h*.75}L${w*.58} ${h*.67}M${w*.33} ${h*.42}L${w*.25} ${h/2}L${w*.33} ${h*.58}M${w*.67} ${h*.42}L${w*.75} ${h/2}L${w*.67} ${h*.58}`)},
switch:{n:'Switch',g:5,d:[100,60],s:'r',lp:'below',f:(w,h)=>rc(w,h,6)+L(`M${w*.2} ${h*.36}H${w*.8}M${w*.7} ${h*.24}L${w*.8} ${h*.36}L${w*.7} ${h*.48}M${w*.8} ${h*.64}H${w*.2}M${w*.3} ${h*.52}L${w*.2} ${h*.64}L${w*.3} ${h*.76}`)},
firewall:{n:'Firewall',g:5,d:[90,70],s:'r',lp:'below',f:(w,h)=>rc(w,h,3)+L(`M1 ${h/3}H${w-1}M1 ${h*2/3}H${w-1}M${w/2} 1V${h/3}M${w/4} ${h/3}V${h*2/3}M${w*3/4} ${h/3}V${h*2/3}M${w/2} ${h*2/3}V${h-1}`)},
monitor:{n:'Workstation',g:5,d:[90,80],s:'r',lp:'below',f:(w,h)=>rc(w,h*.72,4)+L(`M${w/2} ${h*.72}V${h*.88}M${w*.3} ${h*.9}H${w*.7}`)},
laptop:{n:'Laptop',g:5,d:[100,70],s:'r',lp:'below',f:(w,h)=>`<rect x="${w*.12}" y="1" width="${w*.76}" height="${h*.66}" rx="4"/><path d="M1 ${h-1}L${w*.1} ${h*.68}H${w*.9}L${w-1} ${h-1}Z"/>`},
mobile:{n:'Mobile',g:5,d:[50,90],s:'r',lp:'below',f:(w,h)=>rc(w,h,10)+L(`M${w*.38} 10H${w*.62}`)+`<circle cx="${w/2}" cy="${h-9}" r="3" ${NF}/>`},
person:{n:'User',g:5,d:[60,80],s:'r',lp:'below',f:(w,h)=>`<circle cx="${w/2}" cy="${h*.28}" r="${Math.min(w,h)*.2}"/><path d="M${w*.12} ${h-1}C${w*.12} ${h*.55} ${w*.88} ${h*.55} ${w*.88} ${h-1}Z"/>`},
globe:{n:'Internet',g:5,d:[70,70],s:'e',lp:'below',f:(w,h)=>el(w,h)+`<ellipse cx="${w/2}" cy="${h/2}" rx="${w*.2}" ry="${h/2-1}" ${NF}/>`+L(`M1 ${h/2}H${w-1}M${w*.1} ${h*.28}H${w*.9}M${w*.1} ${h*.72}H${w*.9}`)},
vpc:{n:'Network / VPC boundary',g:5,d:[380,240],s:'r',lp:'topleft',thru:1,back:1,nf:1,f:(w,h)=>`<rect x="1" y="1" width="${w-2}" height="${h-2}" rx="16" ${NF} stroke-dasharray="12 7"/>`},
text:{n:'Text',g:6,d:[150,44],s:'r',nf:1,fs:17,f:()=>''},
braceL:{n:'Left brace',g:6,d:[40,160],s:'r',nl:1,nf:1,f:braceF},
braceR:{n:'Right brace',g:6,d:[40,160],s:'r',nl:1,nf:1,f:(w,h)=>mir(w,braceF(w,h))},
brkL:{n:'Left bracket',g:6,d:[30,160],s:'r',nl:1,nf:1,f:(w,h)=>L(`M${w-1} 1H${w*.3}V${h-1}H${w-1}`)},
brkR:{n:'Right bracket',g:6,d:[30,160],s:'r',nl:1,nf:1,f:(w,h)=>mir(w,L(`M${w-1} 1H${w*.3}V${h-1}H${w-1}`))},
chevron:{n:'Chevron',g:6,d:[150,70],s:'r',f:(w,h)=>pg([[1,1],[w*.7,1],[w-1,h/2],[w*.7,h-1],[1,h-1],[w*.3,h/2]])},
cross:{n:'Cross',g:6,d:[80,80],s:'r',nl:1,f:(w,h)=>pg([[w*.34,1],[w*.66,1],[w*.66,h*.34],[w-1,h*.34],[w-1,h*.66],[w*.66,h*.66],[w*.66,h-1],[w*.34,h-1],[w*.34,h*.66],[1,h*.66],[1,h*.34],[w*.34,h*.34]])}}})());

const DEFTXT={erdtable:'users\nid int PK\nemail text UQ\ncreated_at timestamp',uml:'Order\n- id: int\n- total: float\n---\n+ pay(): bool\n+ cancel(): void'},TB=t=>t=='erdtable'||t=='uml';
const lines=o=>String(o.txt||'').split('\n'),rowsOf=o=>lines(o).slice(1).filter(l=>l.trim());
const autosize=o=>{if(o.type=='erdtable')o.h=44+Math.max(1,rowsOf(o).length)*26;else{const L=lines(o).slice(1),i=L.findIndex(l=>l.trim()=='---'),a=(i<0?L:L.slice(0,i)).filter(l=>l.trim()).length,m=i<0?0:L.slice(i+1).filter(l=>l.trim()).length;o.h=44+Math.max(1,a)*22+Math.max(1,m)*22+24}};
function drawDs(o){const e=els.get(o.id),svg=e?.querySelector(':scope>svg'),lab=e?.querySelector('.lab');if(!svg||!lab)return;const key=[o.w,o.h,o.color,o.k,o.fs,o.label].join('|');if(e._k==key)return;e._k=key;svg.setAttribute('viewBox',`0 0 ${o.w} ${o.h}`);svg.setAttribute('fill',DS[o.k].nf?'none':o.color);e.classList.toggle('thru',!!DS[o.k].thru);svg.innerHTML=DS[o.k].f(o.w,o.h);if(!e.classList.contains('editing'))lab.textContent=o.label||'';lab.style.fontSize=o.fs+'px';lab.className='lab'+(o.k=='key'||DS[o.k].u?' u':'')+(DS[o.k].s!='r'&&!DS[o.k].lp?' tight':'')+(DS[o.k].lp?' lp-'+DS[o.k].lp:'')}
function buildDs(o){const e=els.get(o.id);e.querySelector(':scope>svg')?.remove();if(!DS[o.k])o.k='process';o.fs||=15;e.classList.add('ds');const svg=document.createElementNS(NS,'svg');svg.setAttribute('preserveAspectRatio','none');const lab=document.createElement('div');lab.className='lab';e.prepend(svg,lab);
 lab.onkeydown=v=>{v.stopPropagation();if(v.key=='Escape'||(v.key=='Enter'&&!v.shiftKey)){v.preventDefault();finishEdit()}};lab.onblur=finishEdit;lab.onpointerdown=v=>{if(ed===o)v.stopPropagation()};drawDs(o)}
function renderTb(o){const e=els.get(o.id),w=e?.querySelector('.tbw');if(!w)return;w.textContent='';const L=lines(o),h=document.createElement('div');h.className='tbh';h.textContent=(L[0]||'').trim()||'Untitled';w.append(h);e.style.fontSize=(o.fs||14)+'px';
 if(o.type=='erdtable'){const box=document.createElement('div');box.className='tbr';rowsOf(o).forEach(l=>{const t=l.trim().split(/\s+/),F=/^(PK|FK|UQ|NN|UNIQUE)$/i,fl=t.filter(x=>F.test(x)).map(x=>x.toUpperCase()).join(' '),rest=t.filter(x=>!F.test(x)),r=document.createElement('div');r.className='r';for(const[c,x]of[['k',fl],['n',rest[0]||''],['t',rest.slice(1).join(' ')]]){const s=document.createElement('span');s.className=c;s.textContent=x;r.append(s)}box.append(r)});w.append(box)}
 else{const R=L.slice(1),i=R.findIndex(l=>l.trim()=='---'),a=i<0?R:R.slice(0,i),m=i<0?[]:R.slice(i+1);for(const[c,x]of[['u1',a],['u2',m]]){const d=document.createElement('div');d.className=c;d.textContent=x.filter(l=>l.trim()).join('\n');w.append(d)}}}
function buildTb(o){const e=els.get(o.id);e.querySelector(':scope>svg')?.remove();e.classList.add('tb');o.fs||=14;o.txt??=DEFTXT[o.type];const w=document.createElement('div');w.className='tbw';const ta=document.createElement('textarea');ta.className='tbt';ta.hidden=true;ta.spellcheck=false;ta.setAttribute('aria-label','Edit text');e.prepend(w,ta);
 ta.onpointerdown=v=>v.stopPropagation();ta.onkeydown=v=>{v.stopPropagation();if(v.key=='Escape'){v.preventDefault();finishEdit()}};ta.onblur=finishEdit;renderTb(o)}
/* links: ends, dashes, routes */
const MK={arrow:'<path class="f" d="M2 3L20 10L2 17Z"/>',open:'<path class="n" d="M3 3L20 10L3 17"/>',triangle:'<path class="h" d="M2 3L20 10L2 17Z"/>',diamond:'<path class="h" d="M0 10L10 4L20 10L10 16Z"/>',diamondf:'<path class="f" d="M0 10L10 4L20 10L10 16Z"/>',dot:'<circle class="f" cx="14" cy="10" r="4.5"/>',one:'<path class="n" d="M13 3V17"/>',many:'<path class="n" d="M2 10L20 3M2 10L20 10M2 10L20 17"/>',zeroone:'<circle class="h" cx="5" cy="10" r="4"/><path class="n" d="M14 3V17"/>',onemany:'<path class="n" d="M7 10L20 3M7 10L20 10M7 10L20 17M4 3V17"/>',zeromany:'<circle class="h" cx="4" cy="10" r="3.5"/><path class="n" d="M9 10L20 3M9 10L20 10M9 10L20 17"/>',oneonly:'<path class="n" d="M9 3V17M14 3V17"/>'};
const effMe=o=>o.me??(o.type=='line'?'none':'arrow');
function styleLink(o){const e=els.get(o.id),svg=e?.querySelector('svg'),ln=e?.querySelector('.ln');if(!ln)return;svg.querySelectorAll('marker').forEach(m=>m.remove());
 const set=(attr,kind)=>{if(!kind||kind=='none'||!MK[kind]){ln.removeAttribute(attr);return}const id=`k-${o.id}-${attr[7]}`;svg.insertAdjacentHTML('afterbegin',`<marker id="${id}" viewBox="0 0 20 20" refX="20" refY="10" markerWidth="20" markerHeight="20" markerUnits="userSpaceOnUse" orient="auto-start-reverse" style="overflow:visible">${MK[kind]}</marker>`);ln.setAttribute(attr,`url(#${id})`)};
 set('marker-end',effMe(o));set('marker-start',o.ms||'none');o.dash?ln.setAttribute('stroke-dasharray','9 6'):ln.removeAttribute('stroke-dasharray')}
const setRoute=(o,t)=>{if(t==(o.type=='connector'?'line':o.type))return;snap();o.me=effMe(o);const a=o.pts[0],b=o.pts[2],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];o.pts[1]=t=='elbow'?[b[0],a[1]]:t=='curve'?[m[0],m[1]-60]:m;o.type=t;const e=els.get(o.id);e.remove();els.delete(o.id);make(o);select(o);save()};
const MKO=[['None','none'],['Arrow','arrow'],['Open arrow','open'],['Inheritance triangle','triangle'],['Diamond (aggregation)','diamond'],['Filled diamond (composition)','diamondf'],['Dot','dot'],['One','one'],["Many (crow's foot)",'many'],['Zero or one','zeroone'],['One or many','onemany'],['Zero or many','zeromany'],['Exactly one','oneonly']];
const mkSel=(title,pre,opts,fn)=>{const s=document.createElement('select');s.title=title;s.className='lnk';opts.forEach(([l,v])=>s.add(new Option(pre+l,v)));s.onchange=()=>fn(s.value);fmt.prepend(s);return s};
const dashB=btn('╌╌','Dashed line',()=>{const o=sel;if(!o)return;snap();o.dash=!o.dash;styleLink(o);dashB.classList.toggle('on',!!o.dash);save()},fmt);dashB.className='lnk';fmt.prepend(dashB);
const endS=mkSel('End of the line','End: ',MKO,v=>{snap();sel.me=v;styleLink(sel);save()}),startS=mkSel('Start of the line','Start: ',MKO,v=>{snap();sel.ms=v;styleLink(sel);save()}),routeS=mkSel('Route','',[['Straight','line'],['Curved','curve'],['Elbow','elbow']],v=>setRoute(sel,v));
['A+','A−'].forEach((l,i)=>{const b=btn(l,i?'Smaller label':'Larger label',()=>{const o=sel;if(!o)return;snap();o.fs=Math.max(9,Math.min(48,(o.fs||15)+(i?-1:1)));place(o);save()},fmt);b.className='dsx';fmt.prepend(b)});
/* place and make */
const pl=place;place=o=>{pl(o);const e=els.get(o.id);if(!e)return;if(o.type=='ds')drawDs(o);else if(TB(o.type)){e.style.setProperty('--hc',o.color);if(e.querySelector('.tbw'))e.style.fontSize=(o.fs||14)+'px'}};
const mk=make;make=o=>{if(o.type=='ds'||TB(o.type))SH[o.type]='';mk(o);if(!els.get(o.id))return;if(o.type=='ds')buildDs(o);else if(TB(o.type)){buildTb(o);place(o)}else if(LK(o.type))styleLink(o)};
/* editing labels and tables */
let ed=null;
const finishEdit=()=>{if(!ed)return;const o=ed;ed=null;const e=els.get(o.id);if(!e)return;e.classList.remove('editing');
 if(o.type=='ds'){const lab=e.querySelector('.lab');lab.contentEditable='false';o.label=lab.innerText.replace(/\n$/,'').slice(0,500);lab.textContent=o.label;e._k=''}else{const ta=e.querySelector('.tbt');o.txt=ta.value.slice(0,5000);ta.hidden=true;renderTb(o);autosize(o)}place(o);save();drawMap()};
const startEdit=(o,quiet)=>{const e=els.get(o.id);if(!e||ed===o)return;if(!quiet)snap();select(o);ed=o;e.classList.add('editing');
 if(o.type=='ds'){const lab=e.querySelector('.lab');lab.textContent=o.label||'';try{lab.contentEditable='plaintext-only'}catch(x){}if(lab.contentEditable!='plaintext-only')lab.contentEditable='true';lab.focus();const r=document.createRange();r.selectNodeContents(lab);r.collapse(false);const s=getSelection();s.removeAllRanges();s.addRange(r)}
 else{const ta=e.querySelector('.tbt');ta.value=o.txt||'';ta.hidden=false;ta.focus()}};
const s0=select;select=o=>{if(ed&&ed!==o)finishEdit();s0(o);fmt.classList.toggle('islink',!!o&&LK(o.type));fmt.classList.toggle('isds',!!o&&o.type=='ds');if(o&&LK(o.type)){routeS.value=o.type=='curve'?'curve':o.type=='elbow'?'elbow':'line';startS.value=o.ms||'none';endS.value=effMe(o);dashB.classList.toggle('on',!!o.dash)}};
const rn=render;render=()=>{ed=null;rn()};
let was=null;
view.addEventListener('pointerdown',v=>{const e=v.target.closest('.it.ds,.it.tb');was=e&&!ed&&!v.target.closest('textarea,.it>s,.rot,.lk')&&sel?.id==e.dataset.id?{id:e.dataset.id,x:v.clientX,y:v.clientY}:null},true);
view.addEventListener('pointerup',v=>{if(was&&Math.hypot(v.clientX-was.x,v.clientY-was.y)<5&&!body.classList.contains('viewing')){const o=item(was.id);if(o)startEdit(o)}was=null});
view.addEventListener('dblclick',v=>{const e=v.target.closest('.it.ds,.it.tb');if(e&&!body.classList.contains('viewing')&&!v.target.closest('textarea'))startEdit(item(e.dataset.id))});
/* attach anywhere along an edge */
const border=(t,p)=>{const a=t.w/2,b=t.h/2,cx=t.x+a,cy=t.y+b;let dx=p.x-cx,dy=p.y-cy;if(!dx&&!dy)dx=a;const s=t.type=='ds'?DS[t.k]?.s:'r',n=s=='e'?Math.hypot(dx/a,dy/b):s=='d'?Math.abs(dx)/a+Math.abs(dy)/b:Math.max(Math.abs(dx)/a,Math.abs(dy)/b);let x=cx+dx/n,y=cy+dy/n;if(Math.abs(x-cx)<8)x=cx;if(Math.abs(y-cy)<8)y=cy;return[(x-t.x)/t.w,(y-t.y)/t.h]};
const under=(v,self)=>{const p=toWorld(v.clientX,v.clientY);return[...S.items].reverse().find(q=>q!==self&&!LK(q.type)&&p.x>=q.x&&p.x<=q.x+q.w&&p.y>=q.y&&p.y<=q.y+q.h)};
document.addEventListener('pointerup',v=>{document.querySelectorAll('.dt').forEach(n=>n.classList.remove('dt'));const h=v.target.closest?.('.it.link>b');if(!h)return;const e=h.parentElement,o=item(e.dataset.id),i=[...e.querySelectorAll(':scope>b')].indexOf(h);if(!o||!o.att||i==1||!o.att[i])return;const t=item(o.att[i].id);if(!t)return;const f=border(t,toWorld(v.clientX,v.clientY));o.att[i]={id:t.id,fx:f[0],fy:f[1]};place(o);save()},true);
document.addEventListener('pointermove',v=>{if(!(v.buttons&1))return;const h=v.target.closest?.('.it.link>b');document.querySelectorAll('.dt').forEach(n=>n.classList.remove('dt'));if(!h)return;const t=under(v,item(h.parentElement.dataset.id));if(t)els.get(t.id)?.classList.add('dt')},true);
/* diagram menu and placement */
const dd=document.createElement('details');dd.id='dgm';dd.innerHTML='<summary>Diagram ▾</summary><div id="dgrid"></div>';$('#tools>details').after(dd);const grid=dd.lastChild;
const head=t=>{const h=document.createElement('h4');h.textContent=t;grid.append(h)};
const item1=(key,label,prev)=>{const b=document.createElement('button');b.type='button';b.dataset.add=key;b.innerHTML=prev+'<span></span>';b.lastChild.textContent=label;b.onclick=()=>{setTool(tool==key?null:key);dd.open=false};grid.append(b)};
const pv=k=>{const d=DS[k].d,sc=Math.max(d[0]/46,d[1]/32);return `<svg viewBox="0 0 ${d[0]} ${d[1]}" style="width:46px;height:32px;fill:${DS[k].nf?'none':'#fff'};stroke:currentColor;stroke-width:${(1.6*sc).toFixed(1)};overflow:visible">${DS[k].f(d[0],d[1])}</svg>`},tbp=`<svg viewBox="0 0 44 28" style="width:44px;height:28px;fill:none;stroke:currentColor;stroke-width:1.6"><rect x="2" y="2" width="40" height="24" rx="3"/><path d="M2 9H42M2 17H42"/></svg>`;
GN.forEach((name,gi)=>{head(name);Object.keys(DS).filter(k=>DS[k].g==gi).forEach(k=>item1('ds:'+k,DS[k].n,pv(k)))});head('Database and code');item1('tb:erdtable','Table',tbp);item1('tb:uml','UML class',tbp);
const fq=document.createElement('input');fq.type='text';fq.id='dsq';fq.placeholder='Search shapes';fq.setAttribute('aria-label','Search shapes');grid.prepend(fq);fq.onkeydown=v=>v.stopPropagation();
fq.oninput=()=>{const q=fq.value.trim().toLowerCase();let h=null,n=0;const done=()=>{if(h)h.hidden=!n};grid.querySelectorAll('h4,button').forEach(e=>{if(e.tagName=='H4'){done();h=e;n=0}else{const ok=!q||e.textContent.toLowerCase().includes(q);e.hidden=!ok;if(ok)n++}});done()};
document.addEventListener('pointerdown',v=>{if(!dd.contains(v.target))dd.open=false},true);dd.firstChild.onpointerdown=v=>v.preventDefault();
const size=t=>t.startsWith('ds:')?DS[t.slice(3)].d:t=='tb:uml'?[210,150]:[220,150];
const mg=moveGhost;moveGhost=p=>{mg(p);if(!/^(ds|tb):/.test(tool))return;const[w,h]=size(tool),x=p.x-w/2,y=p.y-h/2,hit=S.items.some(o=>x<o.x+o.w&&x+w>o.x&&y<o.y+o.h&&y+h>o.y);Object.assign(ghost.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px',background:'transparent',color:'#111',borderRadius:'8px'});ghost.className=hit?'bad':'';
 ghost.innerHTML=tool.startsWith('ds:')?`<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" fill="${color}" style="position:absolute;inset:0;width:100%;height:100%;stroke:#111;stroke-width:2;overflow:visible">${DS[tool.slice(3)].f(w,h)}</svg>${hit?'Overlaps':''}`:(hit?'Overlaps':'Table')};
const dr=drop;drop=p=>{if(!/^(ds|tb):/.test(tool))return dr(p);const[t,k]=tool.split(':'),[w,h]=size(tool);let o;if(t=='ds')o={id:uid(),type:'ds',k,x:p.x-w/2,y:p.y-h/2,w,h,color,fs:DS[k].fs||15,label:'',z:DS[k].back?-1:undefined};else{o={id:uid(),type:k,x:p.x-w/2,y:p.y-h/2,w,h,color,fs:14,txt:DEFTXT[k]};autosize(o)}
 snap();S.items.push(o);make(o);setTool(null);select(o);drawSpots();paint();if(!(t=='ds'&&DS[k].nl))startEdit(o,true)};
document.documentElement.classList.add('glass');
})();
;(()=>{document.head.insertAdjacentHTML('beforeend','<style>html.glass #dgrid,html.glass #grid,html.glass #penpal,html.glass #lists div,html.glass #expd div,html.glass .mn{background:color-mix(in srgb,var(--panel) 93%,transparent)!important}</style>');
document.querySelectorAll('#colors button').forEach(b=>b.addEventListener('click',()=>{if(!window.MULTI?.size&&sel&&(sel.type=='erdtable'||sel.type=='uml'))place(sel)}))})();

;document.head.insertAdjacentHTML('beforeend',`<style>
html.glass{--g-hi:rgba(255,255,255,.95);--g-bd:rgba(255,255,255,.6);--g-bg1:rgba(255,255,255,.66);--g-bg2:rgba(255,255,255,.26);--g-sh:rgba(24,32,44,.2)}
html.glass.dark{--g-hi:rgba(255,255,255,.3);--g-bd:rgba(255,255,255,.2);--g-bg1:rgba(70,74,84,.58);--g-bg2:rgba(28,30,36,.36);--g-sh:rgba(0,0,0,.55)}
html.glass .bar,html.glass #olpanel,html.glass #srch,html.glass #cf,html.glass #pres{background:linear-gradient(145deg,var(--g-bg1),var(--g-bg2))!important;-webkit-backdrop-filter:blur(26px) saturate(190%) brightness(1.04);backdrop-filter:blur(26px) saturate(190%) brightness(1.04);border:1px solid var(--g-bd)!important;border-radius:22px!important;box-shadow:inset 0 1.5px 1px var(--g-hi),inset 0 -1px 1px rgba(255,255,255,.14),inset 0 0 24px rgba(255,255,255,.16),0 16px 46px var(--g-sh),0 2px 8px rgba(0,0,0,.08)!important}
html.glass .bar::before{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:-1;background:linear-gradient(180deg,rgba(255,255,255,.42),rgba(255,255,255,0) 46%)}html.glass.dark .bar::before{background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,0) 46%)}
html.glass #dgrid,html.glass #grid,html.glass #penpal,html.glass #lists div,html.glass #expd div,html.glass .mn{background:linear-gradient(145deg,color-mix(in srgb,var(--panel) 95%,transparent),color-mix(in srgb,var(--panel) 88%,transparent))!important;border:1px solid var(--g-bd)!important;border-radius:18px!important;box-shadow:inset 0 1px 1px var(--g-hi),0 18px 40px var(--g-sh)!important}
html.glass .bar button,html.glass .bar select{border-radius:999px;transition:background .18s,box-shadow .18s,transform .12s}
html.glass .bar button:hover{background:rgba(255,255,255,.45);box-shadow:inset 0 1px 0 rgba(255,255,255,.85),0 3px 10px rgba(0,0,0,.08)}html.glass.dark .bar button:hover{background:rgba(255,255,255,.14);box-shadow:inset 0 1px 0 rgba(255,255,255,.25)}
html.glass .bar button:active{transform:scale(.94)}
html.glass .bar button.on{background:rgba(20,20,22,.86)!important;color:#fff!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 5px 14px rgba(0,0,0,.28)}html.glass.dark .bar button.on{background:rgba(255,255,255,.9)!important;color:#111!important}
html.glass .bar select,html.glass .bar input[type=text]{background:rgba(255,255,255,.34);border:1px solid rgba(255,255,255,.55)}html.glass.dark .bar select,html.glass.dark .bar input[type=text]{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.18)}
html.glass .bar input[type=text]{border-radius:999px;padding-left:14px}
html.glass .sep{background:rgba(0,0,0,.2)}html.glass.dark .sep{background:rgba(255,255,255,.22)}
html.glass #map{border-radius:16px;border:1px solid var(--g-bd)!important}</style>`);
;(()=>{
/* Liquid Glass (Apple's "Regular" variant): lensing, specular rim, interactive press, materialise */
const SEL=['#tools','#fmt','#zoom','#side','#grp','#pres','#srch','#olpanel'],NS='http://www.w3.org/2000/svg';
const lensOK=/Chrom/.test(navigator.userAgent)&&!/Edg\/|OPR\//.test(navigator.userAgent)||/Edg\//.test(navigator.userAgent);
if(lensOK&&CSS.supports('backdrop-filter','url(#a)'))document.documentElement.classList.add('lens');
document.head.insertAdjacentHTML('beforeend',`<style>
@property --ang{syntax:'<angle>';inherits:false;initial-value:315deg}
html.glass{--g-bg1:rgba(255,255,255,.5);--g-bg2:rgba(255,255,255,.16)}html.glass.dark{--g-bg1:rgba(74,78,90,.46);--g-bg2:rgba(26,28,34,.26)}
html.glass.lens :is(#tools,#fmt,#zoom,#side,#grp,#pres,#srch,#olpanel){-webkit-backdrop-filter:var(--lens,blur(16px)) saturate(1.9) brightness(1.07);backdrop-filter:var(--lens,blur(16px)) saturate(1.9) brightness(1.07)}
html.glass :is(#tools,#fmt,#zoom,#side,#grp,#pres,#srch)::after{content:'';position:absolute;inset:0;border-radius:inherit;padding:1.5px;pointer-events:none;background:conic-gradient(from var(--ang),rgba(255,255,255,.98),rgba(255,255,255,.04) 24%,rgba(255,255,255,.55) 50%,rgba(255,255,255,.04) 74%,rgba(255,255,255,.98));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);transition:--ang .35s ease-out}
html.glass.dark :is(#tools,#fmt,#zoom,#side,#grp,#pres,#srch)::after{opacity:.7}
html.glass .bar button{position:relative;transition:transform .55s cubic-bezier(.34,1.7,.5,1),background .2s,box-shadow .2s;overflow:hidden}
html.glass .bar button:active{transform:scale(.9);transition:transform .08s ease-out,background .2s}
html.glass .bar button::after{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:radial-gradient(circle at var(--px,50%) var(--py,50%),rgba(255,255,255,.75),rgba(255,255,255,0) 62%);opacity:0;transition:opacity .6s}
html.glass .bar button:active::after{opacity:1;transition:opacity .04s}
html.glass .bar button.sw,html.glass .bar #pensw{overflow:visible}
@keyframes lgIn{from{opacity:0;scale:.9;filter:blur(10px)}to{opacity:1;scale:1;filter:blur(0)}}
html.glass :is(#fmt,#grp,#srch,#pres){animation:lgIn .46s cubic-bezier(.2,.9,.25,1.12) both}
html.glass #olpanel{transform:translateX(18px) scale(.94);transform-origin:right top;transition:opacity .3s,transform .55s cubic-bezier(.2,.9,.25,1.12),visibility 0s .55s}html.glass #olpanel.on{transform:none;transition-delay:0s}
html.glass .bar select{transition:background .2s}</style>`);
const defs=document.createElementNS(NS,'svg');defs.setAttribute('width','0');defs.setAttribute('height','0');defs.style.cssText='position:fixed;left:0;top:0;pointer-events:none';document.body.append(defs);
const mapOf=(W,H,r,B)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),img=x.createImageData(W,H),hx=W/2,hy=H/2,sdf=(px,py)=>{const qx=Math.abs(px-hx)-(hx-r),qy=Math.abs(py-hy)-(hy-r);return Math.hypot(Math.max(qx,0),Math.max(qy,0))+Math.min(Math.max(qx,qy),0)-r};
 for(let y=0;y<H;y++)for(let X=0;X<W;X++){const i=(y*W+X)*4,d=-sdf(X+.5,y+.5);let R=128,G=128;if(d>=0&&d<B){const m=Math.pow(1-d/B,1.6),gx=sdf(X+1.5,y+.5)-sdf(X-.5,y+.5),gy=sdf(X+.5,y+1.5)-sdf(X+.5,y-.5),n=Math.hypot(gx,gy)||1;R=128-127*m*gx/n;G=128-127*m*gy/n}img.data[i]=R;img.data[i+1]=G;img.data[i+2]=128;img.data[i+3]=255}
 x.putImageData(img,0,0);return c.toDataURL()};
const lights=[];let n=0;
const lens=el=>{const id='lg'+n++,f=document.createElementNS(NS,'filter');f.id=id;f.setAttribute('color-interpolation-filters','sRGB');f.setAttribute('x','0');f.setAttribute('y','0');f.setAttribute('width','100%');f.setAttribute('height','100%');
 f.innerHTML='<feImage result="m" preserveAspectRatio="none"/><feGaussianBlur in="SourceGraphic" stdDeviation="2.4" result="b"/><feDisplacementMap in="b" in2="m" scale="90" xChannelSelector="R" yChannelSelector="G"/>';defs.append(f);
 const upd=()=>{const W=Math.round(el.offsetWidth),H=Math.round(el.offsetHeight);if(W<24||H<24||(el._w==W&&el._h==H))return;el._w=W;el._h=H;const r=Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius)||22,W/2,H/2),im=f.firstChild;
  im.setAttribute('href',mapOf(W,H,r,Math.min(36,Math.min(W,H)/2-1)));im.setAttribute('x','0');im.setAttribute('y','0');im.setAttribute('width',W);im.setAttribute('height',H);el.style.setProperty('--lens',`url(#${id})`)};
 new ResizeObserver(upd).observe(el);upd()};
SEL.forEach(s=>{const el=document.querySelector(s);if(!el)return;lights.push(el);if(document.documentElement.classList.contains('lens'))lens(el)});
let raf=0,px=0,py=0;
addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;if(raf)return;raf=requestAnimationFrame(()=>{raf=0;for(const el of lights){const r=el.getBoundingClientRect();if(!r.width)continue;let a=Math.atan2(py-(r.top+r.height/2),px-(r.left+r.width/2))*180/Math.PI+90;const p=el._a??a;a=p+(((a-p+540)%360)-180);el._a=a;el.style.setProperty('--ang',a.toFixed(0)+'deg')}})},{passive:true});
document.addEventListener('pointerdown',e=>{const b=e.target.closest?.('.bar button,#olpanel button');if(!b)return;const r=b.getBoundingClientRect();b.style.setProperty('--px',(e.clientX-r.left)+'px');b.style.setProperty('--py',(e.clientY-r.top)+'px')},true);
})();

;document.head.insertAdjacentHTML('beforeend',`<style>
html.glass #tour{background:linear-gradient(145deg,var(--g-bg1),var(--g-bg2))!important;-webkit-backdrop-filter:blur(22px) saturate(1.9);backdrop-filter:blur(22px) saturate(1.9);border:1px solid var(--g-bd)!important;border-radius:26px!important;padding:20px 22px!important;color:var(--ink)!important;box-shadow:0 0 0 100vmax rgba(0,0,0,.26),inset 0 1.5px 1px var(--g-hi),0 18px 50px var(--g-sh)!important;animation:lgIn .5s cubic-bezier(.2,.9,.25,1.12) both}
#tour p{line-height:1.5;margin:6px 0 4px}#tour button{border-radius:999px!important;padding:8px 18px;border:1px solid var(--g-bd)!important;background:rgba(255,255,255,.3);transition:transform .5s cubic-bezier(.34,1.7,.5,1),background .2s}#tour button:last-child{background:rgba(20,20,22,.88);color:#fff}html.dark #tour button:last-child{background:rgba(255,255,255,.9);color:#111}#tour button:active{transform:scale(.92)}
.lit{outline:3px solid var(--edge)!important;outline-offset:5px}
html.glass #pres{border-radius:999px!important;padding:8px 10px}
html.glass :is(#dgrid,#grid,#penpal,#lists div,#expd div,.mn,#cf){border-radius:24px!important}
html.glass :is(#dgrid,#grid,#lists div,#expd div,.mn) button{border-radius:14px!important}html.glass #penpal button{border-radius:50%!important}
html.glass #srch{border-radius:26px!important}html.glass #srch input{border-radius:999px;padding:10px 16px}html.glass #srch .res button{border-radius:16px}
html.glass #olpanel{border-radius:26px!important}.rl button{border-radius:12px}.rl button:hover{background:rgba(127,127,127,.14)}.nr .act{border-radius:50%}
#cf{border-radius:26px!important}#cf button{border-radius:999px!important}#cf::backdrop{background:rgba(0,0,0,.28);backdrop-filter:blur(6px)}#cf[open]{animation:lgIn .45s cubic-bezier(.2,.9,.25,1.12) both}
.cw{border-radius:16px}.tbw{border-radius:16px}.tbt{border-radius:16px}.ed button,.ed select{border-radius:999px}
html.glass .bar{border-radius:26px!important}html.glass #zoom,html.glass #pres{border-radius:999px!important}
#ghost{border-radius:14px}.sep{border-radius:2px}#mbox{border-radius:10px}input,select,textarea{border-radius:10px}
</style>`);
;(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>
html.glass.lens :is(#olpanel,#srch){-webkit-backdrop-filter:blur(24px) saturate(1.8)!important;backdrop-filter:blur(24px) saturate(1.8)!important}
/* sidebar: inner scroller with soft top and bottom edges */
#olpanel{overflow:hidden!important;padding:0!important;max-height:none!important}
#olscroll{overflow-y:auto;overscroll-behavior:contain;max-height:max(200px,calc(86vh - 360px));padding:20px 10px;scrollbar-width:thin;scrollbar-color:rgba(127,127,127,.4) transparent;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 30px,#000 calc(100% - 30px),transparent 100%);mask-image:linear-gradient(to bottom,transparent 0,#000 30px,#000 calc(100% - 30px),transparent 100%)}
#olscroll::-webkit-scrollbar{width:6px}#olscroll::-webkit-scrollbar-thumb{background:rgba(127,127,127,.4);border-radius:6px}#olscroll::-webkit-scrollbar-button{display:none}
#olscroll .gh,#olscroll .nr{transition:filter .15s,opacity .15s}
.gh{display:grid!important;grid-template-columns:30px 1fr 30px;align-items:center;margin-top:12px}.gh:first-child{margin-top:0}
.nr{display:grid!important;grid-template-columns:1fr 30px 30px;align-items:start;padding-left:14px!important}
.nr .tt{padding:6px 8px!important}.nr .act,.gh>button:first-child,.gh .act{width:30px;height:30px;min-width:0;padding:0!important;display:flex!important;align-items:center;justify-content:center;border-radius:50%}
/* minimap panel */
#side{padding:14px!important;gap:10px!important;width:264px!important}
#side #map{width:100%!important;height:auto!important;aspect-ratio:408/260;border-radius:18px;background:#ececf0;margin:2px 0 0;display:block}.dark #side #map{background:#8a8a90}
#side input[type=text]{height:42px;border-radius:999px;padding:0 16px;font-size:14px;width:100%}#side .opt{padding:2px 8px;font-size:13px}
#side #save{width:100%;height:44px;justify-content:center!important;text-align:center!important;padding:0!important;background:var(--edge);color:var(--panel);font-weight:600;border-radius:999px}#side #save:hover{filter:brightness(1.15)}
/* search */
#srch{width:min(560px,92vw)!important;padding:8px!important;gap:6px!important}
#srch input{border:0!important;outline:0;background-color:rgba(127,127,127,.14)!important;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2.2' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='M16.5 16.5L21 21'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:16px 50%;background-size:18px;height:46px;padding:0 18px 0 46px!important;border-radius:999px!important;font-size:16px;transition:box-shadow .2s}
#srch input:focus{box-shadow:0 0 0 3px rgba(37,99,235,.35)}#srch .res{padding:0 2px 2px}#srch .res button{border-radius:16px!important;padding:10px 14px!important}#srch .res button small{opacity:.65;display:block;margin-top:2px}
</style>`);
const panel=$('#olpanel'),rl=panel.querySelector('.rl'),sc=document.createElement('div');sc.id='olscroll';panel.append(sc);sc.append(rl);
let raf=0;const fx=()=>{raf=0;const c=sc.getBoundingClientRect(),up=sc.scrollTop>2,dn=sc.scrollTop+sc.clientHeight<sc.scrollHeight-2;sc.style.setProperty('--mt',up?'26px':'0px');sc.style.setProperty('--mb',dn?'26px':'0px');
 sc.querySelectorAll('.gh,.nr').forEach(e=>{const r=e.getBoundingClientRect();let t=0;if(up)t=Math.max(t,1-(r.top-c.top)/24);if(dn)t=Math.max(t,1-(c.bottom-r.bottom)/24);t=Math.max(0,Math.min(1,t));e.style.filter=t>.03?`blur(${(t*5).toFixed(1)}px)`:'';e.style.opacity=t>.03?(1-t*.7).toFixed(2):''})};
const go=()=>{if(!raf)raf=requestAnimationFrame(fx)};
sc.addEventListener('scroll',go,{passive:true});new MutationObserver(go).observe(rl,{childList:true,subtree:true});
new MutationObserver(()=>{setTimeout(go,60);setTimeout(go,420)}).observe(panel,{attributes:true,attributeFilter:['class']});addEventListener('resize',go);go();
})();

;document.head.insertAdjacentHTML('beforeend',`<style>
.lab.lp-below{inset:auto -40px auto -40px;top:calc(100% + 2px);height:auto;align-items:flex-start;padding:2px 0;overflow:visible}
.lab.lp-topleft{align-items:flex-start;justify-content:flex-start;text-align:left;padding:8px 14px}
.lab.lp-hd{inset:0 0 auto 0;height:40px;padding:0 8px}
.lab.lp-vert{inset:0 auto 0 0;width:38px;writing-mode:vertical-rl;transform:rotate(180deg);padding:8px 0}
.lab.lp-right{justify-content:flex-start;text-align:left;padding-left:36%}.lab.lp-pl{padding-left:34px}
.it.thru{pointer-events:none}.it.thru svg{pointer-events:none}.it.thru svg>*{pointer-events:visiblePainted}.it.thru>s,.it.thru>.rot,.it.thru>.lk{pointer-events:auto}
#dgrid [hidden]{display:none!important}#dsq{grid-column:1/-1;height:38px;border-radius:999px;border:1px solid var(--g-bd,#8886);background:rgba(127,127,127,.12);padding:0 16px;font:inherit;color:var(--ink);outline:0;margin-bottom:2px}
#dgrid{width:360px!important;max-height:68vh!important}
/* sidebar: soften only the real ends, and only when more content is off-screen */
#olscroll{-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 var(--mt,0px),#000 calc(100% - var(--mb,0px)),transparent 100%)!important;mask-image:linear-gradient(to bottom,transparent 0,#000 var(--mt,0px),#000 calc(100% - var(--mb,0px)),transparent 100%)!important}
/* search: one liquid glass capsule */
html.glass #srch{padding:0!important;height:56px;width:min(580px,92vw)!important;border-radius:999px!important;flex-wrap:nowrap}
html.glass.lens #srch{-webkit-backdrop-filter:var(--lens,blur(16px)) saturate(1.9) brightness(1.07)!important;backdrop-filter:var(--lens,blur(16px)) saturate(1.9) brightness(1.07)!important}
html.glass #srch input{width:100%;height:56px;background-color:transparent!important;box-shadow:none!important;border:0!important;outline:0;padding:0 26px 0 56px!important;font-size:17px;background-position:22px 50%}
html.glass #srch input:focus{box-shadow:none!important}
html.glass #srch .res{position:absolute;left:0;right:0;top:calc(100% + 12px);padding:8px;border-radius:28px;max-height:50vh;overflow:auto;background:linear-gradient(145deg,color-mix(in srgb,var(--panel) 93%,transparent),color-mix(in srgb,var(--panel) 85%,transparent));border:1px solid var(--g-bd);box-shadow:inset 0 1px 1px var(--g-hi),0 18px 44px var(--g-sh)}
html.glass #srch .res:empty{display:none}</style>`);