// Tên, hiệu ứng, thời gian tác dụng, thời gian hồi sau khi kết thúc, màu
const powers=[
 ['Nam châm','Hút sao gần bạn ở mọi độ cao',5,7,'#ff98ca'],
 ['Giáp sắt','Giữ khiên đến khi đỡ 1 lần va chạm',Infinity,6,'#97eaff'],
 ['Hổ gầm','Phá vật cản phía trước',0,8,'#ffac43'],
 ['Mắt đêm','Làm chậm cả đường chạy và cú nhảy 45%',5,6,'#bbafff'],
 ['Đằng vân','Bay xuyên vật cản',3,8,'#69ffe1'],
 ['Lột xác','Biến vật cản thành sao',3,9,'#bdff5b'],
 ['Phi nước đại','Tăng gấp đôi tốc độ, xuyên vật cản',2.5,9,'#ff925c'],
 ['Thiết Đầu Công','Húc trúng hồi ngay, hụt chờ 8 giây',.5,8,'#fff1ad'],
 ['Phân thân','2 phân thân, mỗi bóng đỡ 1 lần va chạm',10,15,'#ffc079'],
 ['Bình minh','Gọi 8 sao dọc lối an toàn',0,12,'#ffed65'],
 ['Đánh hơi','Tự nhảy và chạy dưới dơi',5,9,'#89e9ff'],
 ['Phát tài','Gấp đôi điểm mỗi sao',6,6,'#ff94bd']
]
let combo=0,hitFlash=0,hitReward=0
let clones=0,autoLaser=null
let active=0,cooldown=0,bonus=0,flash=0
const skillButton=document.querySelector('#skill')
const using=id=>selected===id&&active>0
function durationText(duration){
 return duration&&Number.isFinite(duration)?duration.toLocaleString('vi-VN')+' giây':''
}
function skillHUD(){
 const [name,,duration,delay,color]=powers[selected]
 const seconds=n=>(Math.ceil(n*10)/10).toFixed(1)+'s'
 let label=cooldown>0?'Hồi · '+seconds(cooldown):'Sẵn sàng'
 if(active)label=using(1)?'Đang bảo vệ':(using(8)?clones+' bóng':'Đang dùng')+' · '+seconds(active)
 if(selected===7){
  if(active)label='Đang húc · '+seconds(active)
  else if(cooldown)label='Hụt · '+seconds(cooldown)
  else if(combo)label='Combo '+combo+' · Sẵn sàng'
 }
 if(skillButton.dataset.status!==label){
  skillButton.dataset.status=label
  $('#status').textContent=label
 }
 if($('#skillName').textContent!==name)$('#skillName').textContent=name
 skillButton.style.setProperty('--tone',color)
 skillButton.style.setProperty('--fill',(using(1)?1:active?active/duration:1-cooldown/delay)*100+'%')
 skillButton.setAttribute('aria-disabled',String(active+cooldown>0))
}
const chain=document.querySelector('#chain')
const fireTiers=[['#6ffaff','#1766ac'],['#ffea57','#d67615'],['#ff9041','#d42a27'],['#ff68cc','#9927b4']]
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)')
let impactX=0,impactY=0
function syncChain(){
 chain.hidden=mode!=='run'||selected!==7||!combo
 if(chain.hidden)return
 const [fire,ember]=fireTiers[Math.min(4,combo)-1]
 chain.style.setProperty('--fire',fire)
 chain.style.setProperty('--ember',ember)
 chain.querySelector('strong').textContent=combo
 chain.querySelectorAll('u').forEach((bar,i)=>bar.classList.toggle('lit',i<combo))
}
function celebrate(target){
 impactX=X+target.at-dist
 impactY=G-height-14
 syncChain()
 const points=chain.querySelector('output')
 points.textContent='+'+hitReward
 if(reducedMotion.matches)return
 for(const el of [points,chain.firstElementChild])el.getAnimations().forEach(a=>a.cancel())
 chain.firstElementChild.animate([{transform:'scale(.86)'},{transform:'scale(1.16)'},{transform:'scale(1)'}],{duration:280,easing:'ease-out'})
 points.animate([{opacity:0,transform:'translateY(14px) scale(.65)'},{opacity:1,transform:'scale(1.18)',offset:.18},{opacity:1,transform:'translateY(-3px)',offset:.7},{opacity:0,transform:'translateY(-18px)'}],{duration:920,fill:'forwards'})
}
function comboFX(){
 const tier=Math.min(combo,4),[fire,ember]=fireTiers[tier-1]
 if(reducedMotion.matches)return
 // Vệt lửa phía sau, không phủ đường chạy phía trước.
 for(let i=0;i<3+tier;i++){
  const length=7+tier*3+Math.floor(4*Math.sin(time*31+i*3))
  box(X-12-length,G-height-9-i*2,length,2,i%2?ember:fire)
 }
 if(!hitFlash)return
 const t=1-hitFlash/.65
 c.save()
 c.globalAlpha=(1-t)**1.5
 for(let i=0;i<8+tier*3;i++){
  const a=i*2.4,r=(12+tier*4+i%4*5)*(1-(1-t)**3)
  const x=impactX+Math.cos(a)*r-t*14,y=impactY+Math.sin(a)*r-22*t+32*t*t
  box(x,y,3,3,i%3?fire:'#fff9cb')
  if(i%4===0){box(x-2,y+1,7,1,fire);box(x+1,y-2,1,7,fire)}
 }
 c.restore()
}
function headbutt(target){
 // Gai cùng cụm vỡ trong một đòn, mỗi gai nhận cùng mức điểm.
 combo++
 const reward=30*Math.min(4,combo)
 hitReward=0
 for(const o of items){
  if(o.taken||o.h)continue
  if(o!==target&&!(target.kind==='spike'&&o.kind==='spike'&&Math.abs(o.at-target.at)<=34))continue
  o.taken=true
  hitReward+=reward
  burst(X+o.at-dist,G-height-12,'#ffe479')
 }
 bonus+=hitReward
 active=0
 celebrate(target)
 hitFlash=.65
 flash=.18
 beep(340,800+100*Math.min(combo,4),.2)
 skillHUD()
}
function finishPower(){
 if(selected===7){combo=0;hitFlash=0;syncChain()}
 // Không buộc người chơi phản ứng ngay khi vừa hết bay hoặc tăng tốc.
 if(selected===4||selected===6){
  const reach=pace(dist)*.45
  for(const o of items)if(!o.h&&!o.taken&&o.at-dist>=-24&&o.at-dist<reach){
   o.taken=true;burst(X+o.at-dist,G-12,powers[selected][4])
  }
 }
 clones=0;active=0;cooldown=powers[selected][3]
}
function absorbHit(){
 if(!using(1)&&!using(8))return false
 // Một cụm gai chỉ tính là một lần va chạm.
 for(const hazard of items)if(!hazard.h&&Math.abs(hazard.at-dist)<60)hazard.taken=true
 burst(X,G-height-16,powers[selected][4]);beep(640,130,.2)
 if(using(8))clones--
 if(using(1)||clones===0)finishPower()
 skillHUD()
 return true
}
function sunrise(){
 // Đặt sao cùng độ cao với đường sao của từng cụm, kể cả cụm chưa vào màn hình.
 while(next<dist+280)spawnGroup()
 for(let i=0;i<8;i++){
  const at=dist+35+i*28
  let h=16
  for(const o of items){
   if(o.h||o.taken||o.kind==='bat')continue
   const gap=Math.abs(at-o.at)
   const laser=o.kind==='laser'
   if(gap<pace(at)*(laser?.56:.38))h=Math.max(h,Math.round((laser?108:66)-gap/pace(at)*75))
  }
  items.push({at,h,dawn:true})
 }
}
function activate(){
 if(mode!=='run'||active||cooldown)return
 const [,,duration,,color]=powers[selected]
 active=duration;flash=.42
 if(selected===8)clones=2
 if(selected===2){
  while(next<dist+340)spawnGroup()
  for(const o of items)if(!o.h&&o.at-dist>=-24&&o.at-dist<340){
   o.taken=true;burst(X+o.at-dist,G-10,color)
  }
 }
 if(selected===9)sunrise()
 if(!duration)finishPower()
 burst(X,G-height-14,color);beep(330+selected*20,1150,.25)
 skillHUD()
}
skillButton.onclick=()=>{skillButton.blur();activate()}
function tickPower(dt){
 hitFlash=Math.max(0,hitFlash-dt)
 flash=Math.max(0,flash-dt)
 if(active>0){
  active-=dt
  if(active<1e-9)finishPower()
 }else if(cooldown>0){
  cooldown=Math.max(0,cooldown-dt)
  if(cooldown<1e-9)cooldown=0
  if(!cooldown)beep(740,990,.11)
 }
 skillHUD()
}
function drawPower(){
 if(mode!=='run')return
 if(selected===7&&combo)comboFX()
 if(!active&&!flash)return
 const color=powers[selected][4],y=G-height-16
 c.save()
 if(using(7)){
  for(let i=0;i<4;i++)box(X-45+Math.sin(i+time*26)*6,y-9+i*5,22,2,color)
  for(let i=-9;i<=9;i++)box(X+32-Math.abs(i),y+i,3,1,'#fff582')
 }
 if(flash){
  const r=(.42-flash)*(selected===2?820:155)
  c.globalAlpha=flash*2
  c.strokeStyle=color;c.lineWidth=3;c.beginPath();c.arc(X,y,r,0,Math.PI*2);c.stroke()
 }
 if(active){
  if(using(8)){
   for(let i=1;i<=clones;i++){
    c.globalAlpha=.92-i*.15
    const x=X-18-i*17,y=G-37-height-i*12+Math.sin(time*7-i)*3
    c.drawImage(frames[8][Math.floor(time*13+i)%4],x,y,32,26)
   }
   c.globalAlpha=1
  }
  if(using(3))box(0,0,W,H,'#40279442')
  if(using(1)){
   c.globalAlpha=.23;disk(X,y,25,color)
   c.globalAlpha=.9;c.strokeStyle=color;c.beginPath();c.arc(X,y,25,0,Math.PI*2);c.stroke()
  }
  if(using(4))for(let i=0;i<5;i++)disk(X-22+i*9,y+17,5+i%2*2,'#dcfff9')
  if(using(6))for(let i=0;i<5;i++)box(X-56+i*3,y-10+i*5,36,2,color)
  for(let i=0;i<10;i++){
   const a=time*4+i*.628
   box(X+Math.cos(a)*25,y+Math.sin(a*2)*19,2,2,color)
  }
 }
 c.restore()
}

