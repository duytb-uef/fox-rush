// Run with Node and playwright-core installed, using a local Chrome browser.
const {chromium}=require('playwright-core')
const {pathToFileURL}=require('node:url')
const path=require('node:path')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const page=await browser.newPage({viewport:{width:375,height:740},hasTouch:true})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(process.argv[2]||pathToFileURL(path.resolve(__dirname,'../index.html')).href)
  page.setDefaultTimeout(4000)
  await page.tap('#choose')
  const cards=page.locator('#grid button')
  if(await cards.count()!==12||/Infinity|NaN/.test(await page.locator('#grid').innerText()))throw Error('cards')
  await cards.nth(8).tap()
  await page.tap('#start')
  await page.tap('#skill')
  await page.tap('#pause')
  await page.tap('#help')
  if(!(await page.locator('#powerTip').innerText()).includes('phân thân'))throw Error('guide')
  await page.tap('#done')
  await page.tap('#start')
  console.log(await page.evaluate(()=>{
   muted=true
   let checks=0
   function check(ok,msg){if(!ok)throw Error(animals[selected][1]+' '+msg);checks++}
   check(using(8)&&clones===2,'tap and pause')
   function reset(id,objects=[]){
    mode='home';selected=id;start();next=1e6;items=objects
    check(!active&&!cooldown&&!clones&&!bonus&&!autoLaser,'reset')
   }
   const hazard=(kind,at=1)=>({kind,at,h:0})
   const coin=(at=1,h=16)=>({at,h})
   const run=(frames)=>{for(let j=0;j<frames&&mode==='run';j++)update(1/60)}
   const kinds=['spike','bat','saw','ice','laser','rock','log','flame','cactus']
   for(let i=0;i<12;i++){
    reset(i);activate();run(3)
    const before=[active,cooldown,items.length,clones].join()
    activate();change('pause');activate();start()
    check(before===[active,cooldown,items.length,clones].join(),'pause or double activation')
    if(i===1)absorbHit()
    else if(active)tickPower(powers[i][2]+.1)
    check(!active&&cooldown>0,'cooldown')
    tickPower(powers[i][3]+.1)
    check(!cooldown,'ready')
   }
   for(const kind of kinds){
    for(const id of [1,2,4,5,6,7,8]){
     reset(id,[hazard(kind)])
     if(kind==='bat')height=36
     activate();run(1)
     check(mode==='run',kind+' protected')
     if(id===7)check(!active&&!cooldown&&bonus===30,'headbutt '+kind)
     if(id===1)check(!active&&cooldown===6,'shield used')
     if(id===8)check(clones===1,'one clone used')
     if(id===5)check(items[0].h===16,kind+' conversion')
    }
    for(const id of [0,3,9,11]){
     reset(id,[hazard(kind)])
     if(kind==='bat')height=36
     activate();run(1)
     check(mode==='over','unexpected immunity '+kind)
    }
    reset(10,[hazard(kind,100)]);activate();run(85)
    check(mode==='run',kind+' auto jump')
    reset(9,[hazard(kind,119)]);activate()
    const extra=items.filter(o=>o.dawn)
    check(extra.length===8&&extra.every(o=>Math.abs(o.at-119)>21||(kind==='bat'?o.h<20:o.h>obstacle(items[0])[1])),'sunrise '+kind)
   }
   reset(8);activate()
   for(let i=0;i<3;i++){
    items=[0,17,34].map(d=>hazard('spike',dist+d))
    run(1)
    check(i===2?mode==='over':mode==='run'&&clones===1-i,'spike group '+i)
   }
   reset(1);activate();tickPower(30);check(using(1),'persistent shield')
   reset(0,[coin(82,110)]);dist=10000;items[0].at+=dist;activate();run(25)
   check(stars===1,'high magnet at full speed')
   reset(3);activate();jump();run(48)
   check(height>43&&dist<55,'slow physics')
   reset(4);activate();run(30);check(height>42,'flight')
   reset(6);activate();run(30);check(dist>115,'dash')
   for(const id of [4,6]){
    reset(id,[hazard('laser',30)]);activate();active=.005;run(30)
    check(mode==='run','exit protection')
   }
   reset(7)
   for(const [i,total] of [30,90,180,300,420].entries()){
    items=[hazard('log',dist+34)];activate();run(6)
    check(!active&&!cooldown&&combo===i+1&&bonus===total,'combo '+i)
    check(points===Math.floor(dist/10)+total,'score '+i)
    check(!chain.hidden&&chain.querySelectorAll('.lit').length===Math.min(i+1,4),'tier '+i)
    check(chain.querySelector('output').textContent==='+'+Math.min(120,30*(i+1)),'popup '+i)
   }
   items=[];activate();run(29);check(using(7),'charge timer')
   run(1);check(!combo&&cooldown===8&&chain.hidden,'miss')
   activate();check(!active,'blocked during cooldown')
   run(480);check(!cooldown,'ready after 8 seconds')
   items=[0,17,34].map(d=>hazard('spike',dist+d));activate();run(1)
   check(combo===1&&hitReward===90&&items.every(o=>o.taken),'spike combo')
   reset(7,[hazard('bat')]);activate();run(1)
   check(using(7)&&!combo,'miss overhead bat')
   jump();jump();jump();check(jumps===2,'no third jump')
   reset(10,[hazard('laser',76)]);activate();active=.1;run(65)
   check(mode==='run','complete laser jump')
   reset(11,[coin()]);activate();run(1);check(points===20,'double points')
   tickPower(6);items=[coin(dist)];run(1);check(points===30,'standard points')
   for(let id=0;id<12;id++){
    reset(id);dist=stretch-1;activate();run(3)
    check(stage===1&&mode==='run'&&active+cooldown>0,'stage transition')
   }
   return {checks,skills:powers.length,hazards:kinds.length}
  }))
  if(errors.length)throw Error(errors.join(','))
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
