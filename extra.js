(()=>{
const css=document.createElement('style');css.textContent=`
#tools{left:50%;transform:translateX(-50%);width:max-content}
#side{display:flex;flex-direction:column}#map{order:9;margin-top:6px}#spots small{display:none}#spots .row button:first-child{justify-content:flex-start;text-align:left}
details{position:relative}summary{cursor:pointer;padding:6px 10px;list-style:none}#grid{position:absolute;top:42px;left:0;width:232px;display:grid;grid-template-columns:repeat(5,1fr);gap:4px;background:#fff;padding:8px;border:1px solid #ddd;border-radius:10px;max-height:55vh;overflow:auto}
.viewing #tools [data-add],.viewing #tools details,.viewing #colors,.viewing #imgBtn,.viewing #fmt,.viewing .rz,.viewing .it b,.viewing .rot{display:none!important}
.it b,.rot{display:none;position:absolute;width:18px;height:18px;margin:-9px;border-radius:50%;background:#fff;border:3px solid #111;cursor:grab;touch-action:none}.sel b,.sel .rot{display:block}.rot{left:50%;top:-24px}.link .rz{display:none!important}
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

const steps=[['#tools [data-add=note]','Add a note: pick it, then click the canvas. A red preview means it overlaps.'],['#colors','Choose a color for notes and shapes.'],['#tools details','Shapes and arrows. Drag the round handles to bend or rotate.'],[null,'Double-click a note to write. Text tools appear on top; dark buttons are on.'],['#tools [title^="View"]','View mode moves around without shifting anything. Edit mode changes things.'],['#zoom','Zoom, or jump back to the centre.'],['#side','Save travel points, and click the minimap to move.']];
let n=0,card;
function tour(){document.querySelector('.lit')?.classList.remove('lit');card?.remove();if(n>=steps.length){try{localStorage.setItem('sen-tour',1)}catch(e){}return}
 const[s,t]=steps[n];s&&$(s)?.classList.add('lit');card=document.createElement('section');card.id='tour';card.innerHTML=`<small>${n+1} of ${steps.length}</small><p>${t}</p><div></div>`;document.body.append(card);
 btn('Skip','Skip tutorial',()=>{n=steps.length;tour()},card.lastChild);btn(n==steps.length-1?'Done':'Next','Next',()=>{n++;tour()},card.lastChild)}
btn('?','Help',()=>{mode(false);n=0;tour()},tools);
if(!localStorage.getItem('sen-tour'))tour();
})();