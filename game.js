const $=s=>document.querySelector(s),canvas=$('canvas'),c=canvas.getContext('2d')
const letters={Z:[31,31,3,6,12,31,31],D:[30,27,27,27,27,27,30],I:[31,31,4,4,4,31,31],A:[14,27,27,31,27,27,27],C:[15,31,24,24,24,31,15],O:[14,31,25,25,25,31,14],X:[27,27,14,4,14,27,27],R:[30,27,27,30,28,30,27],U:[27,27,27,27,27,27,14],S:[15,24,24,14,3,3,30],H:[27,27,27,31,27,27,27]}
let paths=['','']
;[...'ZODIACRUSH'].forEach((ch,i)=>letters[ch].forEach((row,y)=>{
 for(let j=0;j<5;j++)if(row&(16>>j))paths[+(i>=6)]+='M'+(i*6+j+(i>=6?2:0))+' '+y+'h1v1h-1Z'
}))
$('h1').innerHTML='<svg viewBox="-2 -1 66 10"><defs>'+['#fffce4,#ffd991','#ffb632,#ff5727'].map((pair,i)=>'<linearGradient id="g'+i+'" x2="0" y2="1">'+pair.split(',').map((col,k)=>'<stop offset="'+k+'" stop-color="'+col+'"/>').join('')+'</linearGradient>').join('')+'</defs><g transform="translate(1 0) skewX(-8)">'+[1,0].map(y=>paths.map((d,i)=>'<path transform="translate(0 '+y+')" d="'+d+'" stroke="#351736" stroke-width="1.1" paint-order="stroke" fill="'+(y?'#a24239':'url(#g'+i+')')+'"/>').join('')).join('')+'</g></svg>'
let W,H,G,X,sky
function resize(){
 W=canvas.width=Math.max(240,Math.round(270*innerWidth/innerHeight))
 H=canvas.height=Math.max(270,Math.round(W*innerHeight/innerWidth))
 c.imageSmoothingEnabled=false
 G=Math.floor(H*.815);X=Math.floor(Math.min(W*.19,100))
 sky=c.createLinearGradient(0,0,0,G)
 ;['#47377e','#9965b0','#ed889b','#ffb477','#ffe38b'].forEach((v,i)=>sky.addColorStop(i/4,v))
}
resize();onresize=resize
function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))}
function disk(x,y,r,col){for(let j=-r;j<=r;j++){let a=Math.round(Math.sqrt(r*r-j*j));box(x-a,y+j,a*2+1,1,col)}}
const rand=i=>Math.abs(Math.sin(i*541.41+13)*4224)%1
let time=0,dist=0,mode='home',height=0,vy=0,jumps=0,points=0,stars=0,items=[],dust=[],next=0
function forest(){
 box(0,0,W,H,sky)
 for(let i=0;i<W/6;i++){
  let x=rand(i)*W,y=rand(i+721)*G*.48
  c.globalAlpha=.6+.35*Math.sin(i+time*2)
  box(x,y,1,1,'#fffad5')
  if(i%7===0){box(x-1,y,3,1,'#fffad5');box(x,y-1,1,3,'#fffad5')}
 }
 c.globalAlpha=1
 let sx=W*.81,sy=G*.67,r=Math.round(Math.min(W*.085,30))
 for(let k=3;k>=1;k--){c.globalAlpha=.09;disk(sx,sy,r+k*9,'#ffeb89')}
 c.globalAlpha=1;disk(sx,sy,r,'#fff4ad')
 for(let i=0;i<12;i++){
  let x=(rand(i+98)*(W+140)+time*2)%(W+140)-90,y=(.16+rand(i+51)*.53)*G
  c.globalAlpha=.45
  for(let k=0;k<6;k++){let h=2+Math.floor(rand(i*8+k)*5);box(x+k*9,y-h,17,h,'#ffcfac');box(x+k*9,y,17,1,'#ffe9ba')}
  box(x-8,y+4,31,1,'#ffedb3')
 }
 c.globalAlpha=1
 for(let l=0;l<3;l++){
  let shift=Math.floor(dist*[.08,.18,.36][l])
  function ridge(u){return Math.floor(G*(.73+l*.102)+Math.sin(u*.032+l*4)*9+Math.sin(u*.069+l)*4+Math.sin(u*.012)*7)}
  let color=['#bd6587','#784a80','#432e61'][l]
  for(let x=0;x<W;x+=2){let y=ridge(x+shift);box(x,y,2,G-y,color)}
  if(l)for(let u=Math.floor((shift-30)/9)*9;u<W+shift+30;u+=9){
   let x=u-shift,y=ridge(u)+4,h=Math.floor((8+rand(u)*18)*l*.82)
   if(l===2 && (x<W*.12||x>W*.9))h+=Math.floor(32*Math.min(1,Math.abs(x-W/2)/W*2)*rand(u+8))
   box(x-1,y-h,3,h,color)
   for(let k=0;k<3;k++)for(let j=0;j<h*.4;j+=2){let a=Math.floor(j*.55);box(x-a,y-h+k*h*.21+j,2*a+1,2,color)}
  }
 }
 box(0,G,W,H-G,'#281b40')
 for(let x=-Math.floor(dist%16);x<W;x+=16){
  let n=Math.floor(dist/16)+Math.round(x/16+Math.floor(dist%16)/16)
  box(x,G,16,16+rand(n)*7,'#49264f')
  box(x,G,16,10+rand(n+3)*4,'#8b414f')
  box(x,G,16,6+rand(n+8)*4,'#d06948')
  box(x,G,16,5,'#ffab44');box(x,G,16,2,'#ffea81')
  box(x+3,G+3,6,2,'#ffc44f');box(x+8,G+14,5,3,'#633153')
  if(rand(n)>.44){box(x,G-3,2,3,'#ffda5c');box(x+3,G-2,2,2,'#ffda5c')}
 }
}
function sprite(rows,x,y,s,palette){
 rows.forEach((row,j)=>{for(let i=0;i<row.length;i++)if(palette[row[i]])box(x+i*s,y+j*s,s,s,palette[row[i]])})
}
function star(x,y){
 sprite(['    a    ','   aba   ','aaabbbaaa','abbbbbcba',' abcccba ','  abcba  ',' abbabba ',' aba aba ',' a     a '],x-9,y-9,2,{a:'#b54b2c',b:'#ffda25',c:'#fff8ae'})
}
function spike(x){
 for(let i=0;i<20;i++){let a=Math.floor(i*.46);box(x-a,G-20+i,a*2+1,1,'#301935');if(i>3){box(x-a+1,G-20+i,a,1,'#ffe4dc');box(x+1,G-20+i,a-1,1,'#b16a99')}}
}
let best=0,muted=false,ctx
try{best=Number(localStorage.foxBest)||0;muted=localStorage.foxMute==='true'}catch{}
const fmt=n=>String(n).padStart(4,'0')
function hud(){$('#score').textContent=fmt(points);$('#best').textContent=fmt(best)}
hud()
function soundIcon(){
 $('#wave').setAttribute('d',muted?'M16 8l7 8m0-8-7 8':'M16 8q4 4 0 8M19 5q7 7 0 14')
 $('#sound').setAttribute('aria-pressed',String(!muted))
}
soundIcon()
function beep(freq,end,duration){
 if(muted||!window.AudioContext)return
 ctx??=new AudioContext()
 let o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime
 o.type='triangle';o.frequency.value=freq;o.frequency.exponentialRampToValueAtTime(end,t+duration)
 g.gain.value=.17;g.gain.exponentialRampToValueAtTime(.001,t+duration)
 o.connect(g).connect(ctx.destination);o.start();o.stop(t+duration)
}
$('#sound').onclick=()=>{muted=!muted;soundIcon();try{localStorage.foxMute=muted}catch{}beep(600,900,.13)}
function change(state){
 mode=state;trackHUD();syncChain()
 trophy.disabled=state==='run'
 if(state!=='run'){saveAwards();notice.hidden=true}
 $('#help').hidden=state==='run'
 skillButton.hidden=state!=="run"
 $('section').hidden=state==='run';$('#pause').disabled=state!=='run'
 $('footer').hidden=state==='run'
 $('#choose').hidden=state==='pause'
 if(state==='run')return
 $('h1').hidden=true;$('h2').hidden=false
 $('h2').textContent=state==='pause'?'TẠM DỪNG':points>best?'KỶ LỤC MỚI!':'HẾT LƯỢT'
 $('p').textContent=points+' điểm · '+stars+' sao · Chặng '+(stage+1)
 $('#start span').textContent=state==='pause'?'TIẾP TỤC':'CHƠI LẠI'
 if(state==='over'){
  const rank=recordRun()
  if(rank)$('p').textContent+=' · Hạng '+rank
  records[selected]=Math.max(records[selected]||0,points)
  try{localStorage.zodiacRecords=JSON.stringify(records)}catch{}
  best=Math.max(best,points);hud();try{localStorage.foxBest=best}catch{}
  beep(280,55,.45)
 }
}
const picker=$('dialog[aria-labelledby="pickerTitle"]'),guide=$('#guide')
$('#help').onclick=()=>{
 const [name,desc,duration,delay]=powers[selected]
 $('#powerTip img').src=frames[selected][0].toDataURL()
 $('#powerTip strong').textContent=animals[selected][1]+' · '+name
 $('#powerTip span').textContent=desc+(durationText(duration)?' trong '+durationText(duration):'')+'. Hồi '+delay+' giây sau khi '+(selected===1?'khiên vỡ.':duration?'hết hiệu lực.':'kích hoạt.')
 if(selected===7)$('#powerTip span').textContent='Nhấn E hoặc chạm nút kỹ năng để húc trong 0,5 giây. Nhảy rồi húc để đánh dơi. Trúng đích hồi ngay. Mỗi vật cản cho 30, 60, 90 rồi 120 điểm từ đòn thứ tư. Một cụm gai tính là một đòn. Húc hụt mất combo và phải chờ 8 giây.'
 guide.showModal()
 guide.scrollTop=0
}
$('#guideClose').onclick=$('#done').onclick=()=>guide.close()
guide.onclose=()=>$('#start').focus({preventScroll:true})
function showAnimal(){
 const [name,desc,duration,delay]=powers[selected]
 $('#choose').title=name+' · '+desc+(selected===7?'':' · Hồi '+delay+'s')
 if(mode==='home')$('p').textContent=name+' · '+desc
 $('#choose img').src=frames[selected][0].toDataURL()
 $('#choose span').textContent=animals[selected].slice(0,2).join(' · ')
 $('#choose').setAttribute('aria-label','Chọn con giáp, hiện tại là '+animals[selected].slice(0,2).join(' '))
}
showAnimal();trackHUD()
animals.forEach(([name,kind],id)=>{
 const card=document.createElement('button')
 card.innerHTML='<img alt="" src="'+frames[id][0].toDataURL()+'"><span>'+name+' · '+kind+'</span><em>'+powers[id][0]+'</em><i>'+powers[id][1]+(durationText(powers[id][2])?' · '+durationText(powers[id][2]):'')+'</i><small></small>'
 card.onclick=()=>{
  selected=id
  try{localStorage.zodiac=selected}catch{}
  showAnimal();picker.close();$('#start').focus();beep(450,880,.16)
 }
 $('#grid').append(card)
})
$('#choose').onclick=()=>{
 const cards=$('#grid').children
 Array.from(cards).forEach((card,i)=>{
  card.setAttribute('aria-pressed',String(i===selected))
  card.querySelector('small').textContent='★ '+fmt(records[i]||0)
  card.title='Kỷ lục cá nhân của '+animals[i][1]
 })
 picker.showModal()
 cards[selected].focus()
}
$('#close').onclick=()=>picker.close()

function start(){
 document.activeElement.blur()
 if(mode!=='pause'){
  autoLaser=null;combo=hitReward=hitFlash=clones=active=cooldown=flash=bonus=0;skillHUD()
  height=vy=jumps=points=stars=dist=0;items=[];dust=[];next=220;hud()
 }
 change('run');beep(420,800,.18)
}
function burst(x,y,col){
 for(let i=0;i<9;i++)dust.push({x,y,dx:Math.random()*90-60,dy:-Math.random()*80,t:.35,col})
}
function jump(){
 if(mode!=='run'||using(4)||jumps>=2)return
 vy=Math.min(246,Math.sqrt(1160*Math.max(0,145-height)));jumps++;burst(X,G-height-3,'#fff6b2');beep(310*jumps,830,.19)
}
$('#start').onclick=start
$('#pause').onclick=()=>change('pause')
$('main').onpointerdown=e=>{if(!e.target.closest('button')&&e.button===0)jump()}
onkeydown=e=>{
 if(picker.open||guide.open||awards.open)return
 if(e.code==='KeyE'){if(!e.repeat)activate();return}
 if(e.code==='Space'&&e.target.closest('#choose,#sound,#pause,#track,#help,#trophy'))return
 if(['Space','ArrowUp','KeyW','Enter','Escape','KeyP'].includes(e.code)){
  if(e.code==='Enter'&&e.target.closest('button'))return
  e.preventDefault();if(e.repeat)return
  if(['Escape','KeyP'].includes(e.code)){
   if(mode==='run')change('pause');else if(mode==='pause')start()
  }else if(mode==='run')jump();else start()
 }
}
document.onvisibilitychange=()=>{if(document.hidden&&mode==='run')change('pause')}
function pace(at){
 return Math.min(240,116+at*.014,W*.76)
}
function spawnGroup(){
 const level=Math.floor(next/stretch),id=(origin+level)%zones.length
 const speed=pace(next),pool=zones[id][4],difficulty=Math.min(1,next/10000)
 let kind=pool[Math.floor(Math.random()*pool.length)]
 if(next<600)kind='spike'
 else if(kind==='laser'&&level<2)kind='saw'
 else if(kind==='bat'&&next<1000)kind='log'
 if(level>=6&&Math.random()<.35)kind=['laser','flame','bat','saw'][Math.floor(Math.random()*4)]
 const count=kind==='spike'?1+Math.floor(Math.random()*(1+Math.min(2,level+Number(next>600)))):1
 const wide=(count-1)*17
 for(let i=0;i<count;i++)items.push({at:next+i*17,h:0,kind})
 const high=kind==='laser',low=kind==='bat'
 for(let i=-1;i<=1;i++)items.push({at:next+wide/2+i*26,h:low?16:(high?110:66)-Math.abs(i)*10})
 // Chừa đủ thời gian tiếp đất sau nhảy đôi và trước vật cản kế tiếp.
 const gap=(high?1.68:1.47-.4*difficulty)+Math.random()*(.45-.28*difficulty)
 next+=speed*gap+wide
}
function update(dt){
 const charging=using(7)
 if(!charging)tickPower(dt)
 let speed=pace(dist)
 const velocity=speed*(using(6)?2:1)
 if(using(3))dt*=.55
 dist+=velocity*dt
 if(stage!==Math.floor(dist/stretch))trackHUD()
 else track.style.setProperty('--progress',(dist%stretch/stretch*100)+'%')
 if(using(10)&&!height){
  const ahead=items.find(o=>!o.taken&&!o.h&&o.kind!=='bat'&&o.at>=dist&&o.at-dist<velocity*(o.kind==='laser'?.66:.38))
  if(ahead){
   if(ahead.kind==='laser')autoLaser=ahead
   jump()
  }
 }
 // Hoàn tất cú nhảy đôi đã bắt đầu, kể cả khi kỹ năng vừa hết hạn.
 if(autoLaser&&(autoLaser.taken||autoLaser.at<dist||jumps>=2))autoLaser=null
 if(autoLaser&&vy<78&&jumps===1){jump();autoLaser=null}
 if(using(4)){
  height+=(44-height)*Math.min(1,dt*14);vy=0;jumps=0
 }else{vy-=580*dt;height+=vy*dt}
 if(height<=0){height=vy=jumps=0}
 while(next<dist+W+40)spawnGroup()
 items=items.filter(o=>o.at>dist-X-20&&!o.taken)
 for(let o of items){
  if(o.taken)continue
  let d=o.at-dist
  if((using(6)||using(4))&&!o.h&&Math.abs(d)<24){o.taken=true;burst(X+d,G-9,'#ff925c');continue}
  if(using(5)&&!o.h&&d<115&&d>=-24){o.h=16;burst(X+d,G-14,'#bdff5b')}
  if(o.h){
   const magnet=using(0)&&Math.abs(d)<85
   if(magnet){
    o.h+=(height+15-o.h)*dt*14
    o.at-=d*dt*5
   }
   if((magnet&&Math.abs(d)<25)||(Math.abs(d)<23&&Math.abs(o.h-height-15)<22)){
    if(using(11))bonus+=10
    o.taken=true;stars++;burst(X+d,G-o.h,'#fff167');beep(950,1550,.12)
   }
  }else{
   const [bottom,top,radius]=obstacle(o)
   if(height>=top||height+26<=bottom)continue
   if(using(7)&&d>=-radius&&d<radius+13){headbutt(o);continue}
   if(Math.abs(d)>=radius)continue
   if(!absorbHit()){change('over');return}
  }
 }
 if(charging&&using(7))tickPower(dt)
 let n=Math.floor(dist/10)+stars*10+bonus
 if(points!==n){points=n;hud();checkAwards()}
 dust=dust.filter(p=>p.t>0)
 for(let p of dust){p.x+=p.dx*dt;p.y+=p.dy*dt;p.dy+=190*dt;p.t-=dt}
}
let last=performance.now()
function frame(now){
 let dt=Math.min(.05,(now-last)/1000);last=now
 if(mode==='run'||mode==='home')time+=dt*(mode==='run'&&using(3)?.55:1)
 if(mode==='run')update(dt)
 landscape(zoneId())
 if(mode==='home'){
  for(let i=0;i<3;i++)star(W*.60+i*24,G-23-(i===1?10:0)+Math.sin(time*3+i)*2)
  drawObstacle({kind:zones[origin][4][0],at:0},W*.9)
 }else for(let o of items){
  if(o.taken)continue
  let x=X+o.at-dist
  if(o.h)star(x,G-o.h);else drawObstacle(o,x)
 }
 for(let p of dust)box(p.x,p.y,2,2,p.col)
 drawPower();drawAnimal();requestAnimationFrame(frame)
}
requestAnimationFrame(frame)

