/* Black Belt page: the 3D phone, the video ring and the scroll effects.
   Started by Page3D.tsx with window.bb3dStart(root); the function it returns stops everything. */
window.bb3dStart=function(root){
const ac=new AbortController(),signal=ac.signal,cleanups=[];
// listeners on the window and animation frames stop when the page is left
const addEventListener=(t,f,o)=>window.addEventListener(t,f,Object.assign({},typeof o==='object'?o:{capture:!!o},{signal}));
const requestAnimationFrame=f=>signal.aborted?0:window.requestAnimationFrame(f);
const document=root.ownerDocument;
(()=>{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const steps=[...document.querySelectorAll('.b-step')];
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('b-in')),{threshold:.35});
steps.forEach(s=>io.observe(s));

/* ---------- the phone screen: a small animation app drawn every frame ---------- */
const SW=540,SH=1140,Q=1.6;
const sc=document.createElement('canvas');sc.width=SW*Q;sc.height=SH*Q;
const g=sc.getContext('2d');
const F='"Plus Jakarta Sans",system-ui,sans-serif';
const LIME='#c8ff3d',VIO='#6d32e8',LAV='#a77bff',MID='#140a2e';
function rr(x,y,w,h,r){g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h)}
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const PH=[
 {belt:'White Belt',bc:'#f4f1ff',title:'Foundations',ls:['Introduction to motion design','Fundamental design principles','Background music mastery','Visual solutions in motion design','Introduction to Alight Motion','Vector drawing mastery','Steps to creating stunning motion designs','Typography in motion design','Colour usage in motion design']},
 {belt:'Yellow Belt',bc:'#ffd23f',title:'Alight Motion mastery',ls:['Keyframe mastery','Graph editor mastery','Mastering all the effects in Alight Motion','Null object and camera system']},
 {belt:'Green Belt',bc:'#2fbf71',title:'Creative execution',ls:['The 12 principles of animation','Script writing and voiceovers','Practical: creating different motion designs','Final project 1']},
 {belt:'Black Belt',bc:'#000000',title:'Portfolio & mastery',ls:['AI-powered workflows','Advanced motion design','Portfolio development','Personal branding','Client acquisition','Pricing','Final project 2','Certificate of Mastery','What’s next?']}
];
// a short looping animation for each phase, drawn inside a box
function anim(mode,px,py,pw,ph,lt,bg){
 g.save();rr(px,py,pw,ph,24);g.clip();
 g.fillStyle=bg;g.fillRect(px,py,pw,ph);
 const cx=px+pw/2,cy=py+ph/2;
 if(mode===0){
  const e=ease(Math.min(1,lt*1.6));
  g.fillStyle=VIO;g.beginPath();g.arc(cx-80,cy-10,Math.max(1,62*e),0,7);g.fill();
  g.fillStyle=LIME;rr(cx+10,cy-70+(1-e)*50,120,120,22);g.fill();
  g.globalAlpha=e;g.fillStyle=MID;g.font=`800 40px ${F}`;g.fillText('Design',cx-130,cy+105);g.globalAlpha=1;
 }else if(mode===1){
  const e=ease(lt<.8?lt/.8:1);
  const gx=px+50,gy=py+ph-40,gw=pw-100,gh=ph-150;
  g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=2;g.strokeRect(gx,gy-gh,gw,gh);
  g.strokeStyle=LAV;g.lineWidth=5;g.beginPath();
  for(let i=0;i<=60;i++){const u=i/60;const y=gy-ease(u)*gh;if(i)g.lineTo(gx+u*gw,y);else g.moveTo(gx,y)}g.stroke();
  g.fillStyle='#fff';g.beginPath();g.arc(gx+gw*Math.min(1,lt/.8),gy-e*gh,9,0,7);g.fill();
  g.save();g.translate(px+60+(pw-120)*e,py+50);g.rotate(e*Math.PI);g.fillStyle=LIME;rr(-26,-26,52,52,12);g.fill();g.restore();
 }else if(mode===2){
  const b=Math.abs(Math.sin(lt*Math.PI*2));
  const floor=py+ph-50,y=floor-34-b*(ph-130);const sq=b<.12?1-(.12-b)*3.2:1+(b>.5?0:(.5-b)*.25);
  g.fillStyle=bg==='#14663a'?'#7fe0a6':LAV;g.fillRect(px,floor,pw,ph);
  g.save();g.translate(cx,y);g.scale(1/sq,sq);g.fillStyle=LIME;g.beginPath();g.arc(0,0,40,0,7);g.fill();g.restore();
 }else{
  const cols=bg==='#1c1830'?[VIO,LIME,LAV,'#f7f5ff',LIME,VIO]:[VIO,LIME,MID,LAV,VIO,MID];
  for(let i=0;i<6;i++){
   const c=i%3,r=Math.floor(i/3);const e=ease(Math.max(0,Math.min(1,lt*3-i*.3)));
   const w=(pw-64)/3,h=(ph-56)/2;const x=px+16+c*(w+16),y=py+16+r*(h+24)+(1-e)*20;
   g.globalAlpha=e;g.fillStyle=cols[i];rr(x,y,w,h,14);g.fill();g.globalAlpha=1;
  }
 }
 g.restore();
}
function lines(text,max){
 const out=[];let line='';
 for(const w of text.split(' ')){const t=line?line+' '+w:w;if(g.measureText(t).width>max&&line){out.push(line);line=w}else line=t}
 out.push(line);return out;
}
function wrap(text,x,y,max,lh){
 const words=text.split(' ');let line='';
 for(const w of words){const t=line?line+' '+w:w;if(g.measureText(t).width>max&&line){g.fillText(line,x,y);y+=lh;line=w}else line=t}
 g.fillText(line,x,y);return y+lh;
}
// the phases as stacked cards in belt colours, like the course page: each card slides up over the last
// belt colours, as on the course page; each animation is tuned to its card
const CARD=[{bg:'#ffffff',fg:MID,pill:'#f1ebff',dot:'#ffffff',ring:'#cfcad6',box:'#f1ebff'},
 {bg:'#ffd84a',fg:MID,pill:'rgba(255,255,255,.45)',dot:'#e0a800',box:MID},
 {bg:'#1e8f52',fg:'#ffffff',pill:'rgba(255,255,255,.16)',dot:'#7fe0a6',box:'#14663a',floor:'#7fe0a6'},
 {bg:'#0d0b12',fg:'#ffffff',pill:'rgba(255,255,255,.1)',dot:'#0d0b12',ring:LAV,box:'#1c1830',edge:'rgba(167,123,255,.35)'}];
const TOP0=92,STEP=16,MX=16;
function alpha(hex,a){if(hex[0]!=='#')return hex;const n=parseInt(hex.slice(1),16);return `rgba(${n>>16},${n>>8&255},${n&255},${a})`}
function drawHero(lt){
 g.font=`600 22px ${F}`;g.fillStyle='#5a5275';g.fillText('Motion Dojo',40,112);
 anim(0,24,140,SW-48,540,lt,'#ffffff');
 const ty=740;g.fillStyle='#17112b';rr(24,ty-20,SW-48,SH-ty-40,22);g.fill();
 [['Shape',VIO],['Text',LAV],['Camera',LIME]].forEach((L,i)=>{
  const y=ty+40+i*92;g.fillStyle='rgba(255,255,255,.75)';g.font=`600 22px ${F}`;g.fillText(L[0],50,y+8);
  g.fillStyle='rgba(255,255,255,.08)';rr(170,y-22,SW-220,44,10);g.fill();
  [0,.35,.8].forEach(k=>{g.save();g.translate(190+k*(SW-260),y);g.rotate(Math.PI/4);g.fillStyle=L[1];g.fillRect(-10,-10,20,20);g.restore()});
 });
 const phx=170+lt*(SW-220);g.fillStyle=LIME;g.fillRect(phx-2,ty+5,4,300);
}
// one phase card, drawn with its top-left at 0,0
function drawCard(i,lt){
 const p=PH[i],c=CARD[i],cw=SW-MX*2,chh=SH-(TOP0+i*STEP)-18,pad=28;
 g.save();g.shadowColor='rgba(20,10,46,.18)';g.shadowBlur=28;g.shadowOffsetY=-8;rr(0,0,cw,chh,30);g.fillStyle=c.bg;g.fill();g.restore();
 if(c.edge){rr(0,0,cw,chh,30);g.strokeStyle=c.edge;g.lineWidth=2;g.stroke()}
 g.save();rr(0,0,cw,chh,30);g.clip();
 // belt pill and phase number
 g.font=`700 20px ${F}`;const bw=g.measureText(p.belt).width;
 g.fillStyle=c.pill;rr(pad,pad,bw+64,40,20);g.fill();
 g.fillStyle=c.dot;g.beginPath();g.arc(pad+22,pad+20,8,0,7);g.fill();
 if(c.ring){g.strokeStyle=c.ring;g.lineWidth=2.5;g.stroke()}
 g.fillStyle=c.fg;g.fillText(p.belt,pad+40,pad+27);
 g.font=`600 17px ${F}`;g.fillStyle=alpha(c.fg,.7);g.textAlign='right';g.fillText('PHASE 0'+(i+1),cw-pad,pad+26);g.textAlign='left';
 // title and lesson count
 g.fillStyle=c.fg;g.font=`800 44px ${F}`;let y=wrap(p.title,pad,pad+108,cw-pad*2,50);
 g.font=`600 21px ${F}`;g.fillStyle=alpha(c.fg,.75);g.fillText(p.ls.length+' lessons',pad,y-6);y+=18;
 // lessons measured first, so the animation takes only the room left
 const many=p.ls.length>5,fs=many?19:22,lh=many?30:40,gapL=many?10:14;
 g.font=`500 ${fs}px ${F}`;
 const rows=p.ls.map(l=>lines(l,cw-pad*2-48));
 const listH=rows.reduce((h,r)=>h+r.length*lh+gapL,0);
 const ah=Math.max(110,Math.min(300,chh-y-listH-pad-20));
 anim(i,pad-8,y,cw-pad*2+16,ah,lt,c.box);y+=ah+22;
 rows.forEach((r,j)=>{
  y+=lh-8;
  g.fillStyle=alpha(c.fg,.5);g.fillText(String(j+1).padStart(2,'0'),pad,y);
  g.fillStyle=alpha(c.fg,.92);r.forEach((ln,q)=>g.fillText(ln,pad+46,y+q*lh));
  y+=(r.length-1)*lh+8+gapL;
 });
 g.restore();
}
// f: -1 is the opening screen, 0..3 the phases; in between, the next card is sliding up
function drawScreen(t,f){
 g.setTransform(Q,0,0,Q,0,0);
 g.fillStyle='#f6f4fb';g.fillRect(0,0,SW,SH);
 const lt=(t%3)/3,u=j=>sm2(Math.max(0,Math.min(1,f-j+1)));
 // the layer under everything: the opening screen, shrinking back once a card covers it
 const layers=[-1,0,1,2,3].filter(j=>j<0?u(0)<1:u(j)>0);
 layers.forEach(j=>{
  const cover=layers.filter(q=>q>j).reduce((a,q)=>a+u(q)*(q===j+1?1:.5),0);
  const sc=1-Math.min(.12,cover*.06),dim=Math.min(.5,cover*.22);
  const top=j<0?0:TOP0+j*STEP,y=j<0?0:top+(1-u(j))*(SH-top+30);
  const live=!layers.some(q=>q>j&&u(q)>=1);
  g.save();
  const ox=j<0?SW/2:MX+(SW-MX*2)/2;
  g.translate(ox,y);g.scale(sc,sc);g.translate(-ox,0);
  if(j<0){g.translate(0,0);drawHero(live?lt:.6)}else{g.translate(MX,0);drawCard(j,live?lt:.999)}
  g.restore();
  if(dim>0){g.fillStyle=`rgba(20,10,46,${dim*.5})`;
   if(j<0)g.fillRect(0,0,SW,SH);else{g.save();g.translate(ox,y);g.scale(sc,sc);g.translate(-ox,0);rr(MX,0,SW-MX*2,SH-top-18,30);g.fill();g.restore()}}
 });
 g.setTransform(Q,0,0,Q,0,0);
 g.fillStyle='#f6f4fb';g.fillRect(0,0,SW,78);
 g.fillStyle=MID;g.font=`700 24px ${F}`;g.fillText('9:41',44,60);
}
const sm2=t=>t*t*(3-2*t);
/* ---------- three.js scene ---------- */
const cv=document.getElementById('gl');
let R=null;
try{if(window.THREE)R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){R=null}
if(!R){cv.style.display='none';return}
cleanups.push(()=>{try{R.dispose();R.forceContextLoss&&R.forceContextLoss()}catch(e){}});
R.setPixelRatio(Math.min(devicePixelRatio,1.75));
R.outputEncoding=THREE.sRGBEncoding;
const scene=new THREE.Scene();
const cam=new THREE.PerspectiveCamera(32,1,.1,100);cam.position.set(0,0,11);
scene.add(new THREE.HemisphereLight(0xd9ccff,0x140a2e,.85));
const key=new THREE.DirectionalLight(0xffffff,1.25);key.position.set(5,6,8);scene.add(key);
const rim=new THREE.DirectionalLight(0xa77bff,2.2);rim.position.set(-6,2,-5);scene.add(rim);
const rim2=new THREE.DirectionalLight(0xc8ff3d,.5);rim2.position.set(6,-4,-3);scene.add(rim2);

const W=1.62,H=3.36,D=.2,RAD=.26;
function shape(w,h,r){const s=new THREE.Shape();const x=-w/2,y=-h/2;
 s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
 s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}
const phone=new THREE.Group();scene.add(phone);
const bodyGeo=new THREE.ExtrudeGeometry(shape(W,H,RAD),{depth:D,bevelEnabled:true,bevelThickness:.04,bevelSize:.04,bevelSegments:6,curveSegments:24});
bodyGeo.translate(0,0,-D/2);
phone.add(new THREE.Mesh(bodyGeo,new THREE.MeshStandardMaterial({color:0x2a1760,metalness:.75,roughness:.28})));
const glass=new THREE.Mesh(new THREE.ShapeGeometry(shape(W-.04,H-.04,RAD-.02),24),new THREE.MeshStandardMaterial({color:0x050308,roughness:.15,metalness:.2}));
glass.position.z=D/2+.042;phone.add(glass);
const tex=new THREE.CanvasTexture(sc);tex.encoding=THREE.sRGBEncoding;tex.anisotropy=4;
const sw=W-.14,sh=H-.14;
const scrGeo=new THREE.ShapeGeometry(shape(sw,sh,RAD-.08),24);
{const p=scrGeo.attributes.position,uv=scrGeo.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)+sw/2)/sw,(p.getY(i)+sh/2)/sh)}
const screen=new THREE.Mesh(scrGeo,new THREE.MeshBasicMaterial({map:tex,toneMapped:false}));
screen.position.z=D/2+.045;phone.add(screen);
const isl=new THREE.Mesh(new THREE.ShapeGeometry(shape(.42,.12,.06),12),new THREE.MeshBasicMaterial({color:0x000000}));
isl.position.set(0,H/2-.2,D/2+.047);phone.add(isl);
const back=new THREE.Mesh(new THREE.ShapeGeometry(shape(W-.04,H-.04,RAD-.02),24),new THREE.MeshStandardMaterial({color:0x6d32e8,metalness:.3,roughness:.35}));
back.rotation.y=Math.PI;back.position.z=-D/2-.042;phone.add(back);
const camBlock=new THREE.Mesh(new THREE.ExtrudeGeometry(shape(.68,.68,.16),{depth:.05,bevelEnabled:true,bevelThickness:.02,bevelSize:.02,bevelSegments:3}),new THREE.MeshStandardMaterial({color:0x4b22b0,metalness:.5,roughness:.3}));
camBlock.rotation.y=Math.PI;camBlock.position.set(-.38,H/2-.58,-D/2-.04);phone.add(camBlock);
const lensMat=new THREE.MeshStandardMaterial({color:0x0a0612,metalness:.9,roughness:.1});
[[-.53,.15],[-.53,-.15],[-.24,0]].forEach(([x,dy])=>{const l=new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,.06,32),lensMat);l.rotation.x=Math.PI/2;l.position.set(x,H/2-.58+dy,-D/2-.12);phone.add(l)});
const btnMat=new THREE.MeshStandardMaterial({color:0x3a2185,metalness:.8,roughness:.3});
[[W/2+.03,.7,.5],[-W/2-.03,.9,.3],[-W/2-.03,.45,.3]].forEach(([x,y,h])=>{const b=new THREE.Mesh(new THREE.BoxGeometry(.05,h,.08),btnMat);b.position.set(x,y,0);phone.add(b)});

/* ---------- scroll choreography: one pose per section ---------- */
function poses(){
 const m=innerWidth<820, T=Math.PI*2;
 // big and facing the reader: the screen holds that phase's content
 // fit the phone to the screen, below the header
 const visH=2*11*Math.tan(16*Math.PI/180),visW=visH*innerWidth/innerHeight,head=72/innerHeight*visH;
 const fit=Math.min(1.62,(visH-head)*.9/3.44,visW*.88/1.7);
 // on a phone, the phone starts just under the hero buttons
 const heroY=sc=>{const b=document.querySelector('.b-hero .b-t').getBoundingClientRect().bottom+scrollY+28;return visH/2-b/innerHeight*visH-3.44*sc/2};
 // grows a step with each phase; by the last one the phone covers the screen
 const cover=m?Math.max(visW/(W-.14),visH/(H-.14))*1.03:visH/(H-.14)*1.03;
 const show=(i)=>{const k=(i-1)/3;return{x:0,y:-head/2*(1-k),z:0,ry:0,rx:0,rz:0,s:fit+(cover-fit)*k,mode:i-1}};
 return [
  m?{x:0,y:heroY(.9),z:0,ry:0,rx:0,rz:0,s:.9,mode:-1}:{x:2.3,y:-.05,z:0,ry:0,rx:0,rz:0,s:1.08,mode:-1},
  show(1),show(2),show(3),show(4)
 ];
}
let P=poses();
function size(){R.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();P=poses()}
addEventListener('resize',size);size();document.fonts&&document.fonts.ready.then(size);

function progress(){
 const vh=innerHeight;let f=0;
 for(let i=0;i<steps.length;i++){const r=steps[i].getBoundingClientRect();const c=(vh-r.top)/r.height;if(c>=0)f=i-1+Math.min(1,c)}
 f=Math.max(0,Math.min(steps.length-1,f));
 // hold still for the last 40% of each phase so it can be read
 const i=Math.floor(f),k=f-i;return i+Math.min(1,k/.6);
}
const lerp=(a,b,t)=>a+(b-a)*t;
const sm=t=>t*t*(3-2*t);
const cur={...P[0]};
let px=0,py=0;
addEventListener('pointermove',e=>{px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5},{passive:true});
let visible=true;
new IntersectionObserver(es=>{visible=es[0].isIntersecting}).observe(document.getElementById('story'));
let lastDraw=-99,sf=0;
const after=document.getElementById('for');
function tick(now){
 requestAnimationFrame(tick);
 if(!visible)return;
 const t=now/1000;
 const f=progress();const i=Math.floor(f),k=sm(f-i);
 const a=P[i],b=P[Math.min(i+1,P.length-1)];
 for(const n of ['x','y','z','ry','rx','rz','s'])cur[n]+=(lerp(a[n],b[n],k)-cur[n])*(still?1:.22);
 const bob=still?0:Math.sin(t*1.1)*.03;
 // the screen follows the scroll a little behind, like the phone
 sf+=(f-sf)*(still?1:.2);
 const top=after.getBoundingClientRect().top,lift=Math.max(0,innerHeight-top)/innerHeight*2*11*Math.tan(16*Math.PI/180);
 phone.position.set(cur.x,cur.y+bob+lift,cur.z);
 const lf=lift/(2*11*Math.tan(16*Math.PI/180));
 phone.rotation.set(cur.rx+lf*.6,cur.ry-lf*Math.PI,cur.rz-lf*.25);
 phone.scale.setScalar(cur.s);
 const moving=Math.abs(f-sf)>.001;
 if(now-lastDraw>(moving?14:33)){drawScreen(still?1.4:t,sf-1);tex.needsUpdate=true;lastDraw=now}
 R.render(scene,cam);
}
requestAnimationFrame(tick);
})();

/* ---------- 13 landscape videos in a spinning 3D ring ---------- */
(()=>{
 const N=13,box=document.getElementById('clips'),ring=document.getElementById('ring3');
 const PRJ=[['Inmagic AI','/images/project-inmagic.webp','https://vimeo.com/1238697726/a5a200a87b'],['Kuda','/images/project-kuda.webp','https://vimeo.com/1238698161/ea2615b78c'],['Mysite AI','/images/project-mysite.webp','https://vimeo.com/1238698598/33f478d30d']];
 ring.innerHTML=Array.from({length:N},(_,i)=>{const p=PRJ[i];const tag=p?`a href="${p[2]}" target="_blank" rel="noopener" draggable="false" data-video="${p[2]}" data-title="${p[0]}" aria-label="Play ${p[0]}"`:'div';return `<${tag} class="b-clip">${p?`<img src="${p[1]}" alt="" draggable="false">`:''}<div class="b-pl"><svg viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z"/></svg></div><span>${p?p[0]:'Video '+String(i+1).padStart(2,'0')}</span></${p?'a':'div'}>`}).join('');
 const cards=[...ring.children],step=360/N;
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let W=300,R=650;
 function size(){
  W=Math.max(230,Math.min(380,innerWidth*.64));
  R=Math.round(W*1.06/(2*Math.tan(Math.PI/N)));
  box.style.setProperty('--w',W+'px');
  // only as tall as a card plus room for its shadow
  box.style.height=Math.round(W*9/16+36)+'px';
  cards.forEach((c,i)=>c.style.transform=`rotateY(${i*step}deg) translateZ(${R}px)`);
  // place the ring at once, so it never shows up close to the camera before the first frame
  ring.style.transform=`translateZ(${-R}px) rotateX(-6deg) rotateY(${typeof ang==='number'?ang:0}deg)`;
 }
 let ang=0,target=0,vel=0,down=false,lx=0,idle=0;
 size();addEventListener('resize',size);
 const touched=()=>{idle=performance.now()+3000};
 let moved=0;box.addEventListener('pointerdown',e=>{touched();down=true;lx=e.clientX;vel=0;moved=0});
 box.addEventListener('click',e=>{if(moved>8)e.preventDefault()});
 addEventListener('pointermove',e=>{if(!down)return;const d=e.clientX-lx;lx=e.clientX;moved+=Math.abs(d);ang+=d*.12;vel=d*.12;target=ang});
 const release=()=>{if(!down)return;down=false;touched();target=Math.round((ang+vel*6)/step)*step};
 addEventListener('pointerup',release);addEventListener('pointercancel',release);
 const go=dir=>{touched();target=Math.round(target/step)*step-dir*step};
 box.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(1)}if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}});
 let on=false;new IntersectionObserver(es=>on=es[0].isIntersecting).observe(box);
 function tick(){
  requestAnimationFrame(tick);if(!on)return;
  // spins slowly on its own; a swipe or an arrow pauses it for 3 seconds
  if(!down&&!still&&performance.now()>idle)target-=.12;
  if(!down)ang+=(target-ang)*(still?1:.12);
  ring.style.transform=`translateZ(${-R}px) rotateX(-6deg) rotateY(${ang}deg)`;
  cards.forEach((c,i)=>{
   const a=Math.abs(((i*step+ang)%360+540)%360-180);
   c.style.opacity=(1-Math.min(1,a/90)*.6).toFixed(2);
   c.classList.toggle('b-front',a<step/2);
  });
 }
 requestAnimationFrame(tick);
})();
/* ---------- stories in 3D: stand up on scroll, turn on swipe, tilt toward the mouse ---------- */
(()=>{
 document.querySelectorAll('.b-qs').forEach(row=>{const cards=[...row.querySelectorAll('.b-v')];
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const tilt=cards.map(()=>({x:0,y:0,tx:0,ty:0}));
 cards.forEach((c,i)=>{
  c.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const b=c.getBoundingClientRect();tilt[i].tx=((e.clientY-b.top)/b.height-.5)*-14;tilt[i].ty=((e.clientX-b.left)/b.width-.5)*18});
  c.addEventListener('pointerleave',()=>{tilt[i].tx=tilt[i].ty=0});
 });
 let on=false;new IntersectionObserver(es=>on=es[0].isIntersecting).observe(row);
 function tick(){
  requestAnimationFrame(tick);if(!on)return;
  const vh=innerHeight,swipe=getComputedStyle(row).display==='flex';
  const mid=row.scrollLeft+row.clientWidth/2;
  cards.forEach((c,i)=>{
   const f=c.parentElement,b=f.getBoundingClientRect();
   // stand up as it comes into view: lying back at the bottom of the screen, upright by the middle
   const up=Math.max(0,Math.min(1,(vh-b.top)/(vh*.55)));
   let ry=0,z=0;
   if(swipe){const d=(f.offsetLeft+f.offsetWidth/2-mid)/f.offsetWidth;ry=Math.max(-1,Math.min(1,d))*-24;z=-Math.min(1,Math.abs(d))*60}
   const t=tilt[i];t.x+=(t.tx-t.x)*.12;t.y+=(t.ty-t.y)*.12;
   c.style.transform=`translateZ(${z}px) rotateX(${(1-up)*28+t.x}deg) rotateY(${ry+t.y}deg) translateY(${(1-up)*30}px)`;
  });
 }
 requestAnimationFrame(tick);
 });
})();
/* ---------- "Is this for you?": rows flip down into place like a board; the lime line tips up ---------- */
(()=>{
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const rows=[...document.querySelectorAll('.b-row')],line=document.querySelector('.b-not p');
 function f(){
  const vh=innerHeight;
  rows.forEach(el=>{const t=el.getBoundingClientRect().top;const k=Math.max(0,Math.min(1,(vh*.95-t)/(vh*.3)));el.style.transform=`rotateX(${(1-k)*-88}deg)`;el.style.opacity=(k*1).toFixed(2)});
  const t=line.getBoundingClientRect().top,k=Math.max(0,Math.min(1,(vh-t)/(vh*.4)));
  line.style.transform=`rotateX(${(1-k)*60}deg) translateY(${(1-k)*30}px)`;
 }
 addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f();
})();
/* ---------- the Dojo's experience: each item flips down into place, like the board above ---------- */
(()=>{
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const items=[...document.querySelectorAll('.b-three>div')];
 function f(){const vh=innerHeight;items.forEach((el,i)=>{const t=el.getBoundingClientRect().top;const k=Math.max(0,Math.min(1,(vh*.95-t)/(vh*.35)-(innerWidth>760?i*.18:0)));el.style.transform=`rotateX(${(1-k)*-88}deg)`;el.style.opacity=k.toFixed(2)})}
 addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f();
})();

return ()=>{ac.abort();cleanups.forEach(f=>f())};
};
