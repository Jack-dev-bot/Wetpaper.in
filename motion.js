(()=>{
const canvas=document.querySelector('#world'),ctx=canvas.getContext('2d'),pause=document.querySelector('#pause')
const {sin,cos,PI,abs,min,max,pow}=Math,tau=2*PI
const clamp=a=>max(0,min(a,1)),ease=a=>clamp(a)**2*(3-2*clamp(a))
let w,h,f,dpr,x=0,y=0,mx=0,my=0,t=0,last=0,paused=matchMedia('(prefers-reduced-motion:reduce)').matches,dirty=true
const sections=[...document.querySelectorAll('main>section')],hero=document.querySelector('.hero-copy'),bar=document.querySelector('.topbar')
function resize(){if(w===innerWidth&&w<=850&&abs(h-innerHeight)<140)return;w=innerWidth;h=innerHeight;f=min(w,h);dpr=min(lite?1.12:1.6,devicePixelRatio);canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);dirty=true}
const lite=matchMedia('(max-width:850px), (pointer:coarse)').matches
resize();addEventListener('resize',resize)
const stars=Array.from({length:lite?180:650},()=>[Math.random()*6-3,Math.random()*4-2,Math.random()*6,Math.random()])
const mountain=new Image();mountain.onload=()=>dirty=true;mountain.src='landscape.webp'
function rotate([a,b,c],u,v,r){
 const i=a*cos(u)-c*sin(u),k=a*sin(u)+c*cos(u),j=b*cos(v)-k*sin(v)
 return [i*cos(r)-j*sin(r),i*sin(r)+j*cos(r),k*cos(v)+b*sin(v)]
}
let ox,oy,scale
function point(p){const q=scale*4/(4-p[2]);return [ox+p[0]*q,oy+p[1]*q]}
function line(pts,col,width=1,close=false){
 ctx.beginPath();pts.forEach((p,i)=>{let q=point(p);if(i)ctx.lineTo(...q);else ctx.moveTo(...q)})
 if(close)ctx.closePath();ctx.lineWidth=width;ctx.strokeStyle=col;ctx.stroke()
}
function metal(pts,l,alpha=1){
 const p=pts.map(point)
 ctx.beginPath();p.forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.closePath()
 const g=ctx.createLinearGradient(...p[0],...p[2])
 const grey=v=>'rgb('+[v,v,min(255,v+3)].join(',')+')'
 g.addColorStop(0,grey(18+l*95));g.addColorStop(.36,grey(6+l*40));g.addColorStop(.82,grey(22+l*148));g.addColorStop(1,grey(56+l*199))
 ctx.fillStyle=g;ctx.fill()
 ctx.strokeStyle='rgba(235,242,255,'+(.14+l*.78)*alpha+')';ctx.lineWidth=.8;ctx.stroke()
}
function arch(phase,zoom,fade){
 ctx.globalAlpha=fade
 const n=lite?76:156
 const ribs=[]
 for(let i=0;i<n;i++){
 const a=tau*i/n+phase,twist=a*3+phase*1.6
 const radius=1+.1*sin(twist)
 const points=[]
 for(let j=0;j<4;j++){
 const q=twist*.5+j*PI/2
 const r=radius+.235*cos(q),z=.35*cos(twist)+.30*sin(q)
 points.push(rotate([cos(a)*r,sin(a)*r,z],.23+mx*.17,-.2+my*.19,.12))
 }
 ribs.push([points,.5+.5*cos(twist*1.5-a+phase),points[0][2]])
 }
 ribs.sort((a,b)=>a[2]-b[2])
 for(const [p,l] of ribs)metal(p,l)
 ctx.globalAlpha=1
}
function geometry(which,a,progress){
 let faces=[]
 const rot=p=>rotate(p,.5+a*.7+mx*.4,.38+sin(a)*.38+my*.4,a*.18)
 function face(pts,l){let p=pts.map(rot);faces.push([p,p.reduce((s,k)=>s+k[2],0)/p.length,l])}
 if(which===1){
 for(let i=0;i<44;i++){
 const s=i/43,b=(s-.5)*2.3,r=b*(1.6+sin(a)*.45)+progress*3
 face([[-.9*cos(r),b,-.9*sin(r)],[.9*cos(r),b,.9*sin(r)],[.9*cos(r),b+.027,.9*sin(r)],[-.9*cos(r),b+.027,-.9*sin(r)]],.5+.5*sin(4*r+a))
 }
 }else if(which===2){
 let gap=.63+.28*(.5+.5*sin(a*2+progress*12))
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
 const p=Array.from({length:8},(_,n)=>[i*gap+(n&1?.26:-.26),j*gap+(n&2?.26:-.26),k*gap+(n&4?.26:-.26)])
 ;[[0,1,3,2],[4,5,7,6],[0,2,6,4],[1,3,7,5],[0,1,5,4],[2,3,7,6]].forEach((indices,b)=>face(indices.map(n=>p[n]),.48+.44*cos(a+b*1.6+i*.5+j*.3)))
 }
 }else{
 for(let j=0;j<9;j++){
 const ring=[]
 for(let i=0;i<=96;i++){let q=i*tau/96;ring.push(rot(rotate([1.3*cos(q),1.3*sin(q),0],j*.35+a,.3*j,a)))}
 line(ring,'#ffffff88',j%3===0?3:1)
 }
 }
 faces.sort((a,b)=>a[1]-b[1]);for(const [p,z,l] of faces)metal(p,l)
}
function draw(){
 const sy=scrollY,travel=sy/h,small=w<=850
 const bounds=sections.map(s=>s.getBoundingClientRect())
 const intro=clamp(-bounds[0].top/bounds[0].height)
 const active=bounds.reduce((n,b,i)=>b.top<h*.43?i:n,0)
 bar.classList.toggle('scrolled',sy>60)
 document.querySelectorAll('.topbar nav a').forEach((a,i)=>a.setAttribute('aria-current',i===active?'location':'false'))
 ctx.fillStyle='#040506';ctx.fillRect(0,0,w,h)
 if(mountain.naturalWidth){
 const r=max(w/mountain.width,h/mountain.height)*1.08
 ctx.globalAlpha=.46-.32*ease(intro);ctx.drawImage(mountain,(w-mountain.width*r)/2+mx*12,(h-mountain.height*r)/2+my*12,mountain.width*r,mountain.height*r);ctx.globalAlpha=1
 }
 const focusX=w*(.5+.24*sin(travel*.76)*ease(intro))+mx*22,focusY=h*.5+my*20
 for(const [a,b,c,size] of stars){
 const z=.12+((c+6000-(travel*1.5+t*.055)%6)%6),q=h/z
 const X=focusX+a*q,Y=focusY+b*q
 if(X<0||X>w||Y<0||Y>h)continue
 ctx.fillStyle='rgba(240,245,255,'+min(.85,(6-z)*.13)+')'
 ctx.fillRect(X,Y,.45+size*2/z,.45+size*2/z)
 }
 ox=focusX;oy=focusY
 for(let i=0;i<(lite?6:13);i++){
 const z=.15+((i+1300-travel*3%13)%13)
 scale=h*1.55/z
 const pts=[]
 for(let j=0;j<(lite?32:64);j++){const a=j*tau/(lite?32:64);pts.push(rotate([cos(a)*1.45,sin(a),0],.26*sin(i+t*.1),.25*cos(i),t*.07+i*.21))}
 line(pts,'rgba(205,215,230,'+(ease(intro)*.115*(1-z/14))+')',1,true)
 }
 hero.style.visibility=intro>.68?'hidden':'visible';if(intro<1){
 ox=w/2+mx*16;oy=h*.49+my*14
 scale=(small?max(w*.74,h*.42):min(h*.65,w*.46))*(1+intro**2*4)
 ctx.save();ctx.translate(ox,oy);ctx.scale(small?.95:1.35,1);ctx.translate(-ox,-oy)
 arch(t*.085+intro*1.4,1,1-ease((intro-.44)/.54));ctx.restore()
 const shade=ctx.createRadialGradient(w/2,h/2,f*.08,w/2,h/2,f*.56)
 shade.addColorStop(0,'#000e');shade.addColorStop(1,'#0000');ctx.fillStyle=shade;ctx.fillRect(0,0,w,h)
 hero.style.transform='translateY('+intro*h*.49+'px) translateZ('+intro*380+'px) rotateY('+mx*4+'deg) rotateX('+(-my*4-intro*18)+'deg)'
 hero.style.opacity=1-ease(intro*1.65)
 }
 for(let i=1;i<4;i++){
 const b=bounds[i],enter=ease((h-b.top)/(.73*h)),exit=ease((h*.96-b.bottom)/(.7*h)),progress=clamp((h-b.top)/(h+b.height))
 if(!enter||exit===1)continue
 ox=w*(small?.55:i===2?.76:.215)+mx*30;oy=h*(small?.48:.69)+my*25
 scale=f*(small?.4:.168)*(.1+enter*.9+exit*2)
 ctx.globalAlpha=(enter-exit)*(small?.42:.96)
 geometry(i,t*.45+progress*5,progress);ctx.globalAlpha=1
 }
 if(small)return
 for(const card of document.querySelectorAll('.service-card,.process-grid>div')){
 const r=card.getBoundingClientRect(),d=(r.top+r.height/2-h*.5)/h
 if(abs(d)>1.3)continue
 const p=clamp((abs(d)-.18)*2)
 card.style.setProperty('--z',-p*155+'px');card.style.setProperty('--rx',(-d*p*37+my*2)+'deg');card.style.setProperty('--ry',(mx*3+p*9)+'deg');card.style.setProperty('--alpha',1-p*.6)
 }
}
function loop(now){
 if(!document.hidden&&!document.querySelector('dialog[open]')&&(dirty||!paused)&&now-last>(dirty?14:31)){
 const dt=min(.08,(now-last)/1000);last=now
 if(!paused){t+=dt;mx+=(x-mx)*.12;my+=(y-my)*.12}
 draw();dirty=false
 }
 requestAnimationFrame(loop)
}
addEventListener('scroll',()=>dirty=true,{passive:true})
document.addEventListener('click',()=>dirty=true)
function sync(){pause.textContent=paused?'▷':'Ⅱ';pause.setAttribute('aria-label',paused?'Play animation':'Pause animation')}
pause.onclick=()=>{paused=!paused;sync()}
sync();requestAnimationFrame(loop)
window.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse')return
 x=e.clientX/innerWidth*2-1;y=e.clientY/innerHeight*2-1
},{passive:true})
})()
