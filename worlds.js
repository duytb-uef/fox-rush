// Tên vùng, màu trời, phong cảnh, nền đường, chướng ngại vật
const zones=[
 ['Rừng hoàng hôn',[],[],[],['spike','log','bat']],
 ['Biển cát', ['#97517d','#ff9961','#ffe4a2'],['#d78252','#ab5044','#76364a'],['#592843','#b8583d','#f49444','#ffe091'],['cactus','rock','spike']],
 ['Đỉnh băng', ['#214285','#60b8e6','#efffff'],['#78badc','#4982ba','#23447a'],['#172e62','#2f5996','#6dcfea','#eeffff'],['ice','rock','bat']],
 ['Hang dung nham',['#2a123c','#ae334c','#ff983b'],['#9a3343','#602240','#331737'],['#260f31','#60304c','#ff5321','#ffcd42'],['flame','rock','saw']],
 ['Đầm trăng',['#100f38','#46539b','#55d7c6'],['#347787','#255069','#192b4b'],['#171638','#25415c','#269d93','#a1ffa5'],['bat','log','flame']],
 ['Phố neon',['#190b49','#7931ae','#ff719d'],['#762583','#442075','#241349'],['#100d32','#332173','#b838bd','#36ffff'],['saw','laser','bat']]
]
const stretch=1450
let origin=0,stage=0
const zoneId=()=> (origin+stage)%zones.length
const track=document.querySelector('#track')
function trackHUD(){
 const level=Math.floor(dist/stretch)
 if(stage!==level){stage=level;beep(570,1250,.32)}
 const choosing=mode==='home'||mode==='over'
 track.disabled=!choosing
 track.title=choosing?'Đổi bản đồ xuất phát':'Tiến độ chặng'
 track.querySelector('span').textContent=choosing?'Bản đồ · '+zones[origin][0]+'  ›':'Chặng '+(stage+1)+' · '+zones[zoneId()][0]
 track.style.setProperty('--progress',(dist%stretch/stretch*100)+'%')
}
track.onclick=()=>{
 origin=(origin+1)%zones.length
 mode='home';stage=dist=height=points=stars=0;items=[];dust=[]
 $('h1').hidden=false;$('h2').hidden=true;$('#start span').textContent='CHƠI NGAY'
 showAnimal();hud();trackHUD();track.blur();beep(390,720,.14)
}
function landscape(id){
 if(!id){forest();return}
 const [,colors,layers,ground]=zones[id]
 const gradient=c.createLinearGradient(0,0,0,G)
 colors.forEach((v,k)=>gradient.addColorStop(k/2,v))
 box(0,0,W,H,gradient)
 const moon=W*.74
 for(let k=3;k>0;k--){c.globalAlpha=.1;disk(moon,G*.36,23+k*8,colors[2])}
 c.globalAlpha=1;disk(moon,G*.36,23,id===3?'#ffcb51':id===5?'#ff8fb8':'#fff7d5')
 if(id===4)disk(moon-8,G*.36-6,21,'#323d7a')
 if(id===5)for(let k=0;k<5;k++)box(moon-24,G*.36+k*5,48,2,'#9237a6')
 for(let l=0;l<3;l++){
  const shift=Math.floor(dist*[.08,.18,.38][l]),tone=layers[l]
  const base=Math.round(G*(.68+.12*l))
  box(0,base,W,G-base,tone)
  const size=[0,96,68,98,28,30][id]
  for(let u=Math.floor((shift-size)/size)*size;u<shift+W+size;u+=size){
   let x=u-shift,n=rand(u+l*47),h=Math.floor((.45+n)*[0,42,58,53,38,71][id]*(1-l*.25))
   if(id===5){
    box(x,base-h,size-2,h,tone);box(x+4,base-h-6,11,6,tone)
    box(x+8,base-h-15,1,15,tone);box(x+8,base-h-16,1,2,'#ff669a')
    for(let j=4;j<h;j+=7)for(let k=3;k<26;k+=6)if(rand(j*k+u)>.61)box(x+k,base-h+j,3,3,k%4===1?'#ff70ab':'#58cee0')
   }else if(id===4){
    box(x,base-h,4,h,tone)
    for(let j=0;j<3;j++){
     disk(x+2+j*7-7,base-h+j%2*5,10,tone)
     box(x-8+j*8,base-h,2,Math.round(rand(j+u)*23),tone)
    }
   }else if(id===1&&l!==1){
    for(let j=0;j<size;j+=2){
     const y=base-h*.33*(1+Math.sin((u+j)*.032))
     box(x+j,y,2,base-y,tone)
    }
   }else{
    for(let j=0;j<h;j+=2){
     const a=Math.floor((j/h)*(size*.86))+(id===3?9:0)
     box(x-a,base-h+j,a*2+2,2,tone)
     if(id===2&&j<h*.25+Math.sin(j)*3)box(x-a,base-h+j,a*2+2,2,'#d1f5ff')
     if(id===1)box(x,base-h+j,a,2,'#cd7146')
     if(id===3&&j<h*.7)box(x+Math.sin(j*.23)*4,base-h+j,4,2,'#ff6c28')
    }
   }
  }
 }
 for(let i=0;i<W/6;i++){
  let x=(rand(i)*W+W-(time*(6+rand(i+100)*15))%W)%W
  let y=(rand(i+11)*G+time*(id===2?29:-14)%G+G)%G
  box(x,y,id===1?5:2,id===2?2:1,['','#ffc974','#fff','#ffa739','#baff84','#ed72ff'][id])
 }
 box(0,G,W,H-G,ground[0])
 for(let x=-Math.floor(dist%16);x<W;x+=16){
  box(x,G,15,14+rand(x+Math.floor(dist))*7,ground[1])
  box(x,G,16,7,ground[2]);box(x,G,16,3,ground[3])
  if(id===5)box(x+4,G+11,8,2,ground[3])
 }
}
function obstacle(o){
 const k=o.kind,t=time*5+o.at
 if(k==='bat')return [39+Math.round(4*Math.sin(t)),57+Math.round(4*Math.sin(t)),19]
 if(k==='flame')return [0,27+Math.round(10*Math.sin(t)),16]
 if(k==='laser')return [0,63,15]
 if(k==='rock')return [0,24,20]
 if(k==='saw')return [0,30,20]
 if(k==='log')return [0,25,21]
 return [0,k==='cactus'?32:k==='ice'?35:17,15]
}
function drawObstacle(o,x){
 const [low,high]=obstacle(o),y=G-high,ink='#2c1637'
 switch(o.kind){
 case 'bat':{
  const mid=G-low-9
  for(const s of [-1,1])for(let i=5;i<=17;i++)box(x+s*i,mid-4+(i-5)*Math.sin(time*14)*.6,2,10-i*.35,ink)
  disk(x,mid,9,ink);disk(x,mid,6,'#9651bd')
  for(const s of [-1,1]){box(x+s*5,mid-11,3,7,ink);box(x+s*4-1,mid-2,3,3,'#fff467')}
  break
 }
 case 'log':
  box(x-12,y,24,25,ink);box(x-10,y+2,20,21,'#ac5331')
  for(let i=-8;i<10;i+=5)box(x+i,y+4,2,16,'#663339')
  box(x-11,y+1,22,5,'#ffbc66');box(x-6,y+2,12,2,'#813735');break
 case 'cactus':
  for(const s of [-1,1]){box(x+s*10-3,y+9,7,13,ink);box(x+s*10-1,y+10,3,10,'#71df64');box(x-10,y+18,21,4,'#49a948')}
  box(x-6,y,13,32,ink);box(x-4,y+2,9,30,'#26854d');box(x-3,y+2,3,29,'#8af777')
  disk(x,y,4,'#ff3874');break
 case 'rock':case 'saw':{
  const saw=o.kind==='saw',mid=G-high/2
  disk(x,mid,12,ink);disk(x,mid,10,saw?'#cbe1ff':'#854344')
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4-time*7,r=saw?13:8
   box(x+Math.cos(a)*r-2,mid+Math.sin(a)*r-2,5,5,saw?'#efffff':'#d87748')
  }
  disk(x,mid,5,ink);disk(x,mid,3,saw?'#ff385f':'#ff9858');break
 }
 case 'ice':
  for(let j=0;j<35;j++){const a=Math.ceil(j*.31);box(x-a-1,y+j,2*a+3,1,ink);box(x-a,y+j,a,1,'#eeffff');box(x,y+j,a,1,'#51c9ff')}
  break
 case 'flame':
  for(let j=0;j<high;j++){
   let a=Math.ceil(10*j/high),u=x+Math.sin(j*.3+time*12)*3
   box(u-a-1,y+j,2*a+2,1,'#d62321');box(u-a,y+j,2*a,1,'#ff931c')
   if(j>high*.45)box(u-a/2,y+j,a,1,'#fff490')
  }break
 case 'laser':
  box(x-5,y,10,63,'#f12b76');box(x-2,y,4,63,'#fff6c7')
  for(const v of [y,G-7]){box(x-10,v,20,7,ink);box(x-6,v+2,12,3,'#ff4659')}
  break
 default:spike(x)
 }
}
