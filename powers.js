// Tên, hiệu ứng, thời gian tác dụng, thời gian hồi sau khi kết thúc, màu
const powers=[
 ['Nam châm','Hút sao ở mọi độ cao',5,7,'#ff98ca'],
 ['Giáp sắt','Đỡ một lần đâm gai',8,8,'#97eaff'],
 ['Hổ gầm','Phá gai phía trước',0,8,'#ffac43'],
 ['Mắt đêm','Làm chậm đường chạy 45%',5,6,'#bbafff'],
 ['Đằng vân','Bay ngang trên gai',3,8,'#69ffe1'],
 ['Lột xác','Biến gai thành sao',3,9,'#bdff5b'],
 ['Phi nước đại','Tăng gấp đôi tốc độ, xuyên gai',2.5,9,'#ff925c'],
 ['Nhảy núi','Nhảy tối đa ba lần liên tiếp',7,5,'#fff1ad'],
 ['Phân thân','Bóng khỉ nhặt sao ở tầng cao',6,7,'#ffc079'],
 ['Bình minh','Gọi thêm 8 sao trên đường',0,12,'#ffed65'],
 ['Đánh hơi','Tự nhảy khi gặp gai',5,9,'#89e9ff'],
 ['Phát tài','Gấp đôi điểm mỗi sao',6,6,'#ff94bd']
]
let active=0,cooldown=0,bonus=0,flash=0
const skillButton=document.querySelector('#skill')
const using=id=>selected===id&&active>0
function skillHUD(){
 const [name,,duration,delay,color]=powers[selected]
 const label=active>0?'Đang dùng · '+active.toFixed(1)+'s':cooldown>0?'Hồi · '+cooldown.toFixed(1)+'s':'Sẵn sàng'
 if(skillButton.dataset.status!==label){
  skillButton.dataset.status=label
  $('#status').textContent=label
 }
 $('#skillName').textContent===name||($('#skillName').textContent=name)
 skillButton.style.setProperty('--tone',color)
 skillButton.style.setProperty('--fill',(active?active/duration:1-cooldown/delay)*100+'%')
 skillButton.setAttribute('aria-disabled',String(active+cooldown>0))
}
function finishPower(){
 active=0;cooldown=powers[selected][3]
}
function activate(){
 if(mode!=='run'||active||cooldown)return
 const [,,duration,,color]=powers[selected]
 active=duration;flash=.42
 if(selected===2){
  while(next<dist+340)spawnGroup(Math.min(235,116+dist*.012,W*.72))
  for(const o of items)if(!o.h&&o.at-dist>=-16&&o.at-dist<340){
   o.taken=true;burst(X+o.at-dist,G-10,color)
  }
 }
 if(selected===9)for(let i=0;i<8;i++)items.push({at:dist+35+i*28,h:18})
 if(!duration)finishPower()
 burst(X,G-height-14,color);beep(330+selected*20,1150,.25)
 skillHUD()
}
skillButton.onclick=()=>{skillButton.blur();activate()}
function tickPower(dt){
 flash=Math.max(0,flash-dt)
 if(active>0){
  active-=dt
  if(active<=0)finishPower()
 }else if(cooldown>0){
  cooldown=Math.max(0,cooldown-dt)
  if(!cooldown)beep(740,990,.11)
 }
 skillHUD()
}
function drawPower(){
 if(mode!=='run'||(!active&&!flash))return
 const color=powers[selected][4],y=G-height-16
 c.save()
 if(flash){
  const r=(.42-flash)*(selected===2?820:155)
  c.globalAlpha=flash*2
  c.strokeStyle=color;c.lineWidth=3;c.beginPath();c.arc(X,y,r,0,Math.PI*2);c.stroke()
 }
 if(active){
  if(using(8)){
   c.globalAlpha=.78
   c.drawImage(frames[8][Math.floor(time*13)%4],X-22,G-96,44,36)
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

