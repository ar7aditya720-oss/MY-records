(()=> {
const canvas=document.getElementById('fallbackCanvas'),host=document.getElementById('world'),ctx=canvas.getContext('2d');
const loading=document.getElementById('loading');
const districts=[
{id:'about',name:'ABOUT TOWER',x:-1,y:-1,title:'Learning something new daily.',intro:'I’m a BCA student, currently in my 2nd year, exploring software development, web technologies, Java, AI tools and creative digital experiences.',cards:[['The person behind the code','Curious by nature, interested in technology and creative digital experiences.'],['Currently','Learning, building and solving problems.'],['Beyond the screen','Photography · Exploring new technology · Continuous learning']]},
{id:'skills',name:'TECH PARK',x:1,y:-1,title:'Tools I use & skills I’m growing.',intro:'A growing toolkit for turning ideas into useful digital experiences.',cards:[['LANGUAGES','Java · JavaScript · HTML · CSS'],['DEVELOPMENT','React · Node.js · Git / GitHub · REST APIs'],['AI / TOOLS','ChatGPT · Claude · Antigravity · Gemini']]},
{id:'education',name:'KNOWLEDGE CAMPUS',x:-1,y:1,title:'The learning journey.',intro:'Every stage adds a new layer to the foundation.',cards:[['10th — Passed','2022'],['12th — Passed','2024'],['Bachelor of Computer Applications','3rd Semester · 2nd year']]},
{id:'projects',name:'INNOVATION HUB',x:1,y:1,title:'Ideas turned into projects.',intro:'Projects built while learning, experimenting and taking part in hackathons.',cards:[['LocalAI','Privacy-first local AI workbench · Python / FastAPI / Ollama'],['StudyPilot','Student productivity planner · React / Supabase'],['WattWise','Energy Waste Detective · Energy Analytics'],['Classic Run','Offline 2D runner game · Java'],['Expense Tracker','Console-based Java expense tracker'],['Library Management System','Java / ArrayList / OOP']]},
{id:'achievements',name:'ACHIEVEMENT GALLERY',x:0,y:1.9,title:'Milestones worth keeping.',intro:'A record of learning milestones and credentials.',cards:[['The Joy of Computing using Python','NPTEL · Elite + Silver · 75%'],['Credly badges','Explore my digital credentials']]},
{id:'contact',name:'CONNECT STATION',x:0,y:-1.9,title:'Let’s build something together.',intro:'Open to internships, freelance work, and opportunities to grow.',cards:[['Email','ar7aditya720@gmail.com'],['GitHub','github.com/ar7aditya720-oss'],['LinkedIn','Aditya Raj · LinkedIn'],['Resume','Open my resume']]}
];
let w=0,h=0,scale=1,px=0,py=0,player={x:0,y:0},keys={},yaw=0,mode='tour',tourStart=performance.now(),near=null,opened=false;
function resize(){const r=host.getBoundingClientRect();w=r.width;h=r.height;const d=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);scale=Math.min(w/820,h/570);px=w/2;py=h*.51}
new ResizeObserver(resize).observe(host);resize();
function project(x,y,z=0){const rx=x*Math.cos(yaw)-y*Math.sin(yaw),ry=x*Math.sin(yaw)+y*Math.cos(yaw);return [px+rx*scale*17,py+ry*scale*9-z*scale*18]}
function polygon(points,fill,stroke){ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke()}}
function building(x,y,name,color,i){const [cx,cy]=project(x,y),bw=76*scale,bh=(65+(i%3)*17)*scale,depth=36*scale,ht=(72+(i%4)*18)*scale;
polygon([[cx-bw/2,cy],[cx,cy+depth/2],[cx+bw/2,cy],[cx,cy-depth/2]],'#a9ad96','#d8d4bf');
polygon([[cx-bw/2,cy],[cx,cy+depth/2],[cx,cy+depth/2-ht],[cx-bw/2,cy-ht]],color);
polygon([[cx,cy+depth/2],[cx+bw/2,cy],[cx+bw/2,cy-ht],[cx,cy+depth/2-ht]],'#344b43');
polygon([[cx-bw/2,cy-ht],[cx,cy+depth/2-ht],[cx+bw/2,cy-ht/2],[cx,cy-depth/2-ht]],'#c5bda6');
for(let n=0;n<2;n++){ctx.fillStyle='#b8d2c8';ctx.fillRect(cx-bw*.36+n*bw*.24,cy-ht*.68,bw*.12,ht*.16);ctx.fillRect(cx+bw*.08+n*bw*.14,cy-ht*.54,bw*.1,ht*.15)}
ctx.fillStyle='#f0e8d5';ctx.font='600 9px monospace';ctx.textAlign='center';ctx.fillText(name,cx,cy+depth/2+15*scale);
return {x:cx,y:cy-ht*.4,r:Math.max(32,bw*.75),d:districts.find(d=>d.name===name)};
}
function draw(t){ctx.clearRect(0,0,w,h);const grad=ctx.createLinearGradient(0,0,0,h);grad.addColorStop(0,'#8d9b8d');grad.addColorStop(1,'#273c34');ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
// distant hills
ctx.fillStyle='#657d6b';ctx.beginPath();ctx.moveTo(0,h*.49);for(let x=0;x<=w;x+=40)ctx.lineTo(x,h*.43+Math.sin(x*.012)*22);ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.fill();
// road grid
ctx.strokeStyle='#34443e';ctx.lineWidth=scale*38;ctx.beginPath();ctx.moveTo(0,h*.55);ctx.lineTo(w,h*.55);ctx.moveTo(w*.5,0);ctx.lineTo(w*.5,h);ctx.stroke();
ctx.strokeStyle='#d4c6a1';ctx.lineWidth=1;ctx.setLineDash([12,12]);ctx.beginPath();ctx.moveTo(0,h*.55);ctx.lineTo(w,h*.55);ctx.moveTo(w*.5,0);ctx.lineTo(w*.5,h);ctx.stroke();ctx.setLineDash([]);
const positions=[[-1.9,-1.35], [1.9,-1.35],[-2,1.45],[2,1.45],[0,2.5],[0,-2.5]];
const names=['ABOUT TOWER','TECH PARK','KNOWLEDGE CAMPUS','INNOVATION HUB','ACHIEVEMENT GALLERY','CONNECT STATION'],colors=['#9baf9b','#839eaa','#c5a77e','#9e91b4','#c1a66f','#8ca58a'];
const hits=[];positions.forEach((p,i)=>hits.push(building(p[0],p[1],names[i],colors[i],i)));
for(let i=0;i<22;i++){const x=(i*73%w),y=(i*137%h);ctx.fillStyle=i%2?'#718e70':'#829978';ctx.beginPath();ctx.arc(x,y,4+scale*4,0,Math.PI*2);ctx.fill()}
const [ax,ay]=project(player.x,player.y);ctx.fillStyle='#18221f';ctx.beginPath();ctx.ellipse(ax,ay+10,12*scale,5*scale,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#252a28';ctx.fillRect(ax-8*scale,ay-25*scale,16*scale,29*scale);ctx.fillStyle='#b78363';ctx.beginPath();ctx.arc(ax,ay-32*scale,9*scale,0,Math.PI*2);ctx.fill();ctx.fillStyle='#222321';ctx.beginPath();ctx.arc(ax,ay-39*scale,10*scale,Math.PI,Math.PI*2);ctx.fill();ctx.strokeStyle='#252321';ctx.lineWidth=2;ctx.beginPath();ctx.arc(ax-4*scale,ay-32*scale,4*scale,0,Math.PI*2);ctx.arc(ax+4*scale,ay-32*scale,4*scale,0,Math.PI*2);ctx.stroke();
near=null;let best=Infinity;for(const p of positions){const d=Math.hypot(player.x-p[0],player.y-p[1]);if(d<best){best=d;near=names[positions.indexOf(p)]}}if(best>1.15)near=null;
document.getElementById('worldLocation').textContent=near||'CITY STREETS';document.getElementById('worldMode').textContent=mode==='tour'?'CINEMATIC TOUR':'FREE EXPLORATION';document.getElementById('nearby').classList.toggle('hidden',!near);if(near)document.getElementById('nearbyName').textContent=near;
}
function tick(t){const dt=Math.min((t-(tick.last||t))/1000,.04);tick.last=t;if(mode==='tour'){const e=(t-tourStart)/1000;player.x=Math.sin(e*.23)*1.7;player.y=Math.cos(e*.23)*1.5;if(e>10)mode='free'}else if(!opened){const speed=dt*1.5;if(keys.w||keys.arrowup)player.y-=speed;if(keys.s||keys.arrowdown)player.y+=speed;if(keys.a||keys.arrowleft)player.x-=speed;if(keys.d||keys.arrowright)player.x+=speed;player.x=Math.max(-2.6,Math.min(2.6,player.x));player.y=Math.max(-2.8,Math.min(2.8,player.y))}draw(t);requestAnimationFrame(tick)}requestAnimationFrame(tick);
function enter(name){const d=districts.find(x=>x.name===name);if(!d)return;opened=true;const html=d.cards.map(c=>'<article class="info-card"><small>DISCOVER</small><h3>'+c[0]+'</h3><p>'+c[1]+'</p></article>').join('');document.getElementById('modalContent').innerHTML='<p class="modal-kicker">ADITYA.DEV / '+d.name+'</p><h2 class="modal-title">'+d.title+'</h2><p class="modal-intro">'+d.intro+'</p><div class="modal-grid">'+html+'</div>';document.getElementById('districtModal').classList.remove('hidden')}
document.getElementById('closeModal').addEventListener('click',()=>{opened=false;document.getElementById('districtModal').classList.add('hidden')});
window.addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key.toLowerCase()==='e'&&near)enter(near);if(e.key==='Escape'){opened=false;document.getElementById('districtModal').classList.add('hidden')}});
window.addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
document.querySelectorAll('[data-key]').forEach(b=>{b.addEventListener('pointerdown',()=>keys[b.dataset.key]=true);['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>keys[b.dataset.key]=false))});
document.getElementById('startExplore').onclick=()=>{mode='free';document.getElementById('world').scrollIntoView({behavior:'smooth',block:'center'})};
document.getElementById('replayTour').onclick=document.getElementById('tourBtn').onclick=()=>{mode='tour';tourStart=performance.now();opened=false;document.getElementById('districtModal').classList.add('hidden')};
document.getElementById('freeBtn').onclick=()=>mode='free';
document.getElementById('resetBtn').onclick=()=>{player={x:0,y:0};mode='free'};
document.getElementById('soundlessTheme').onclick=()=>document.body.classList.toggle('light');
canvas.addEventListener('pointerdown',e=>{const r=canvas.getBoundingClientRect();const x=e.clientX-r.left,y=e.clientY-r.top;const positions=[[-1.9,-1.35],[1.9,-1.35],[-2,1.45],[2,1.45],[0,2.5],[0,-2.5]],names=['ABOUT TOWER','TECH PARK','KNOWLEDGE CAMPUS','INNOVATION HUB','ACHIEVEMENT GALLERY','CONNECT STATION'];let closest=null,dist=1e9;positions.forEach((p,i)=>{const q=project(p[0],p[1]);const d=Math.hypot(x-q[0],y-(q[1]-65*scale));if(d<dist){dist=d;closest=names[i]}});if(dist<95*scale)enter(closest)});
setTimeout(()=>loading.classList.add('done'),500);
})();