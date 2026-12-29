const trophy=$('#trophy'),awards=$('#awards'),notice=$('#unlocked')
const milestones=[
 ['Sao đầu tiên','Nhặt 1 sao','stars',1,'#ffbf36','M12 2l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z'],
 ['Thợ săn sao','Nhặt 30 sao trong một lượt','stars',30,'#fc8558','M12 1l3 6 7 2-5 5 1 7-6-3-6 3 1-7-5-5 7-2z'],
 ['Kho báu','Đạt 1.000 điểm','score',1000,'#fc67ae','M2 8l5-5h10l5 5-10 14z'],
 ['Lên đường','Vượt chặng đầu tiên','stages',1,'#68e2b8','M4 2h3v1h13l-4 5 4 5H7v9H4z'],
 ['Vòng quanh thế giới','Vượt 6 chặng liên tiếp','stages',6,'#72cbff','M1 20L8 5l4 8 4-11 7 18z'],
 ['Bứt phá','Đạt 3.000 điểm','score',3000,'#ad91ff','M13 1L4 14h6L8 23 21 8h-7l3-7z'],
 ['Sừng thép','Dùng Dê đạt combo 4','combo',4,'#ff9865','M2 4h5l2 8h6l2-8h5l-2 11-5 5H9l-5-5z'],
 ['Chuỗi hoàn hảo','Dùng Dê đạt combo 10','combo',10,'#fe80cc','M11 1h4v6l5 4v7l-4 4H8l-5-5v-7l5 4z'],
 ['Đủ mặt con giáp','Đạt 100 điểm với từng con giáp','animals',12,'#ffdc55','M2 5l6 5 4-8 4 8 6-5-2 15H4z']
]
let stats={stars:0,stages:0,combo:0,roster:0,score:0}
try{Object.assign(stats,JSON.parse(localStorage.zodiacAwards||'{}'))}catch{}
stats.score=Math.max(stats.score,best)
animals.forEach((_,i)=>{if(records[i]>=100)stats.roster|=1<<i})
function countAnimals(){return animals.filter((_,i)=>stats.roster&(1<<i)).length}
stats.animals=countAnimals()
const earned=([,,key,goal])=>stats[key]>=goal
let total=milestones.filter(earned).length,noticeTimer
function saveAwards(){
 try{localStorage.zodiacAwards=JSON.stringify(stats)}catch{}
}
window.addEventListener('pagehide',saveAwards)
function checkAwards(){
 if(points>=100&&!(stats.roster&(1<<selected))){
  stats.roster|=1<<selected
  stats.animals=countAnimals()
 }
 stats.stars=Math.max(stats.stars,stars)
 stats.stages=Math.max(stats.stages,stage)
 stats.combo=Math.max(stats.combo,combo)
 stats.score=Math.max(stats.score,points)
 const unlocked=milestones.filter(earned)
 if(unlocked.length===total)return
 const added=unlocked.filter(m=>!previous.has(m))
 total=unlocked.length
 previous=new Set(unlocked)
 saveAwards()
 trophy.classList.add('new')
 notice.querySelector('b').textContent=added[0][0]+(added.length>1?' +'+(added.length-1):'')
 notice.hidden=false
 clearTimeout(noticeTimer)
 noticeTimer=setTimeout(()=>notice.hidden=true,1500)
}
let previous=new Set(milestones.filter(earned))
function medalIcon(color,path){
 return '<svg viewBox="0 0 48 54" aria-hidden="true"><path fill="#c94464" d="M6 1h13l6 16-10 6zM42 1H29l-6 16 10 6z"/><circle cx="24" cy="32" r="21" fill="'+color+'"/><circle cx="24" cy="32" r="16" fill="#3b2046" stroke="#fff4ca" stroke-width="2"/><path transform="translate(12 20)" fill="'+color+'" d="'+path+'"/></svg>'
}
trophy.onclick=()=>{
 trophy.classList.remove('new')
 $('#summary').textContent=total+'/9 huy hiệu · Kỷ lục '+stats.score.toLocaleString('vi-VN')+' điểm'
 $('#medals').innerHTML=milestones.map(m=>{
  const [name,description,key,goal,color,path]=m
  const done=earned(m),value=Math.min(goal,stats[key])
  return '<article class="'+(done?'earned':'')+'">'+medalIcon(color,path)+'<b>'+name+'</b><span>'+description+'</span><label><progress max="'+goal+'" value="'+value+'"></progress>'+(done?'✓ Đạt':value+'/'+goal)+'</label></article>'
 }).join('')
 const missing=animals.filter((_,i)=>!(stats.roster&(1<<i))).map(a=>a[1])
 $('#remaining').textContent=missing.length?'Còn thiếu mốc 100 điểm với '+missing.join(', ')+'.':'Đã đạt 100 điểm với cả 12 con giáp!'
 showRanking(false)
 awards.showModal()
 awards.scrollTop=0
}
$('#dismiss').onclick=()=>awards.close()
awards.onclose=()=>$('#start').focus({preventScroll:true})

// Mười lượt tốt nhất của từng con giáp cũng đủ để lập bảng chung.
let runs=[],latest=null
try{
 const saved=JSON.parse(localStorage.zodiacRuns||'[]')
 if(Array.isArray(saved))runs=saved.filter(r=>r&&[r.id,r.points,r.stars,r.level,r.map].every(Number.isSafeInteger)&&animals[r.id]&&zones[r.map])
}catch{}
function recordRun(){
 latest={id:selected,points,stars,level:stage+1,map:zoneId()}
 runs.unshift(latest)
 runs.sort((a,b)=>b.points-a.points||b.level-a.level||b.stars-a.stars)
 const counts=animals.map(()=>0)
 runs=runs.filter(r=>++counts[r.id]<=10)
 try{localStorage.zodiacRuns=JSON.stringify(runs)}catch{}
 return runs.slice(0,10).indexOf(latest)+1
}
const filter=$('#filter')
animals.forEach(([name,type],i)=>filter.add(new Option(name+' · '+type,i)))
function renderRuns(){
 const list=runs.filter(r=>filter.value===''||r.id===Number(filter.value)).slice(0,10)
 $('#results tbody').innerHTML=list.map((r,i)=>
  '<tr class="'+(r===latest?'recent':'')+'"><td>'+(i+1)+'</td><td><img alt="" src="'+frames[r.id][0].toDataURL()+'">'+animals[r.id][1]+'</td><td>'+r.level+'<small>'+zones[r.map][0]+'</small></td><td>'+r.stars+'</td><td>'+r.points.toLocaleString('vi-VN')+'</td></tr>'
 ).join('')
 $('#results').hidden=!list.length
 $('#ranking [role=status]').textContent=list.length?'Chỉ tính các lượt đã kết thúc trên trình duyệt này. Khi bằng điểm, ưu tiên chặng cao hơn rồi đến số sao.':'Chưa có lượt chạy nào. Hoàn thành một lượt để ghi điểm vào bảng.'
}
function showRanking(open){
 $('#collection').hidden=open
 $('#ranking').hidden=!open
 $('#badgesTab').setAttribute('aria-pressed',String(!open))
 $('#scoresTab').setAttribute('aria-pressed',String(open))
 if(open)renderRuns()
}
filter.onchange=renderRuns
$('#badgesTab').onclick=()=>showRanking(false)
$('#scoresTab').onclick=()=>showRanking(true)
