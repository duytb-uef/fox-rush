const animals=[
 ['Tý','Chuột','b5b4dc','726795'],['Sửu','Trâu','8794b0','48506c'],
 ['Dần','Hổ','ff962b','c55027'],['Mão','Mèo','fff3dd','cb977c'],
 ['Thìn','Rồng','42d4af','137883'],['Tỵ','Rắn','9fd846','419749'],
 ['Ngọ','Ngựa','d37a48','79384a'],['Mùi','Dê','f8e8c3','c28a62'],
 ['Thân','Khỉ','b66d43','743749'],['Dậu','Gà','fff4cf','d9a169'],
 ['Tuất','Chó','f5b459','bd5e39'],['Hợi','Heo','ff99ae','d7547d']
]
// Các khung hình dùng chung cho thẻ chọn và đường chạy.
function makeFrame(id,step){
 const frame=document.createElement('canvas')
 frame.width=28;frame.height=23
 const g=frame.getContext('2d')
 const body='#'+animals[id][2],shade='#'+animals[id][3],ink='#291935',cream='#fff2cd',pink='#fa8191',gold='#ffc339',red='#f14337',teal='#116676'
 const rect=(x,y,w,h,color=body)=>{g.fillStyle=color;g.fillRect(x,y,w,h)}
 function oval(x,y,w,h,color=body){
  for(let i=-h;i<=h;i++){
   const r=Math.round(w*Math.sqrt(1-(i/(h+.35))**2))
   rect(x-r,y+i,2*r+1,1,color)
  }
 }
 function line(color,size,...points){
  for(let i=2;i<points.length;i+=2){
   let x=points[i-2],y=points[i-1],dx=points[i]-x,dy=points[i+1]-y,n=Math.max(1,Math.abs(dx),Math.abs(dy))
   for(let j=0;j<=n;j++)rect(Math.round(x+j*dx/n),Math.round(y+j*dy/n),size,size,color)
  }
 }
 const is=(...ids)=>ids.includes(id)
 if(id===5){
  oval(10,19,8,2,shade);oval(9,18,7,2);rect(8,19,8,1,cream)
  line(body,5,5,16,10,13+step,14,15,16,10)
  line(cream,2,12,18,17,16,19,12)
  rect(5,16,2,2,shade);rect(10,14+step,2,2,shade)
 }else{
  // Đuôi, cánh và chân
  if(id===0)line(pink,1,9,17,4,18,1,15,2,12,4,12)
  if(is(1,7,11))line(shade,2,8,15,4,13,4,11,6,11,6,12)
  if(is(2,3,8,10)){
   line(body,3,9,15,4,14,2,11,2,7,4,5,7,6)
   if(is(8,10))line(body,2,8,6,8,9,6,9)
   if(id===2){rect(2,8,3,2,ink);rect(5,5,2,3,ink)}
   if(id===3)rect(4,5,4,3,'#ee9048')
   if(id===10)rect(6,8,4,2,cream)
  }
  if(id===4){
   line(body,3,9,16,4,15,2,11,2,9)
   line(gold,2,1,8,3,5,4,9);rect(6,12,2,3,gold)
  }
  if(id===6)line(shade,4,9,13,5,12,2,15,1,17)
  if(id===9){
   line(teal,4,8,14,5,9,2,8);line('#34a89a',3,8,14,3,12,1,12)
   line('#474176',3,9,15,4,15)
  }
  for(let k of [-1,1]){
   let x=12+k*(id===9?2:4),end=x+step*k*2
   line(id===9?gold:shade,2,x,17,end,20)
   rect(end,20,3,2,is(1,6,7)?ink:id===9?gold:body)
  }
  oval(12,15,6,4,shade);oval(12,14,6,4)
  rect(11,17,6,2,cream)
  if(id===2){rect(8,11,2,4,ink);rect(12,10,2,3,ink)}
  if(id===3)oval(9,13,2,2,'#ee9048')
  if(id===9)oval(10,14,3,2,shade)
  if(id===6){rect(14,7,5,10);line(shade,3,15,5,12,7,11,11)}
  if(id===4)for(let x=8;x<=14;x+=3)rect(x,10-(x-8)/3,2,3,'#ff8231')
 }
 if(is(0,2,8)){
  oval(21,6,3,3,shade);oval(14,7,id===0?5:3,id===0?5:3)
  oval(14,7,id===0?3:2,id===0?3:2,id===2?ink:pink)
 }
 if(is(1,4,7)){
  for(let x of [13,21]){
   let d=x===13?-1:1
   line(id===4?gold:cream,2,x,7,x+3*d,5,x+3*d,2)
   if(id===4)rect(x+d,2,2,4,gold)
   if(id===7)line(shade,2,x,7,x-2,3,x-4,2)
  }
  oval(12,9,3,1,shade)
 }
 if(is(3,6,10,11)){
  for(let x of [13,20]){
   for(let j=0;j<6;j++)rect(x-Math.floor(j/3),3+j,2+Math.floor(j/2),1,id===10?shade:body)
   rect(x+1,5,1,3,pink)
  }
 }
 if(id===9){oval(16,5,2,3,red);oval(20,5,2,2,red);oval(21,15,2,2,red)}
 oval(18,10,id===6?4:5,id===5?4:5)
 if(id===8){oval(17,10,3,3,cream);oval(20,10,3,3,cream)}
 if(id===2){rect(15,6,2,3,ink);rect(19,5,2,3,ink);rect(13,10,3,1,ink)}
 if(id===3){rect(14,6,4,3,'#ee9048');rect(12,12,4,1,shade)}
 if(id===10){oval(14,10,2,4,shade);rect(15,15,5,2,red)}
 if(id===6)rect(15,5,6,2,shade)
 if(id===7)line(shade,2,18,14,19,17,20,16)
 if(id===9){rect(23,10,3,2,gold);rect(23,12,2,1,'#ff8324')}
 else if(id===5){rect(21,12,5,1,red);rect(25,11,1,3,red)}
 else{
  oval(21,13,is(1,4,6)?4:3,2,id===11?'#f66c92':cream)
  if(is(1,11)){rect(21,12,1,2,ink);rect(24,12,1,2,ink)}
  else rect(23,11,2,2,id===0?pink:ink)
 }
 if(id===4){line(gold,1,23,14,25,15,26,13);rect(14,7,3,2,gold)}
 rect(19,9,2,3,ink);rect(19,9,1,1,'white')
 if(!is(2,6,8))rect(16,12,2,1,pink)
 const data=g.getImageData(0,0,28,23)
 for(let y=0;y<23;y++)for(let x=0;x<28;x++){
  const a=(y*28+x)*4+3
  if(!data.data[a]&&[-112,112,-4,4].some(d=>data.data[a+d]))rect(x,y,1,1,ink)
 }
 return frame
}
const frames=animals.map((_,i)=>[0,1,0,-1].map(step=>makeFrame(i,step)))
let selected=4,records={}
try{
 const saved=Number(localStorage.zodiac)
 if(animals[saved])selected=saved
 records=JSON.parse(localStorage.zodiacRecords||'{}')||{}
}catch{}
function drawAnimal(){
 const pace=[17,10,14,16,11,9,15,13,16,18,15,12][selected]
 const running=mode==='run'&&!height
 const pose=height?1:running?Math.floor(time*pace)%4:0
 const bob=running?pose%2*(selected===4?3:selected===5?0:1):Math.round(Math.sin(time*4))
 box(X-17,G-1,35,2,'#763b52')
 c.save()
 c.translate(X,G-Math.round(height)+bob)
 if(running||height){
  if(using(7)){c.translate(4,-3);c.rotate(.26)}
 }
 c.drawImage(frames[selected][pose],-22,-36,44,36)
 c.restore()
}
