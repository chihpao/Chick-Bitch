const $=s=>document.querySelector(s)
const canvas=$('canvas'), c=canvas.getContext('2d')
c.scale(2,2)
const ink='#49332c',orange='#fa9b46',cream='#fff3d4'
function oval(x,y,w,h,color,stroke=false){
  c.beginPath();c.ellipse(x,y,w,h,0,0,2*Math.PI);c.fillStyle=color;c.fill()
  if(stroke)c.stroke()
}
function path(color,...points){
  c.beginPath()
  for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
  if(color){c.closePath();c.fillStyle=color;c.fill()}
  c.stroke()
}
function cat(x,y,t){
  c.save();c.translate(x,y)
  c.lineWidth=10;c.beginPath();c.moveTo(-14,-17);c.quadraticCurveTo(-44,-12,-36,-37+Math.sin(t)*5);c.stroke()
  c.strokeStyle="#65504b";c.lineWidth=6;c.stroke();c.strokeStyle=ink;c.lineWidth=2
  for(let i of [-1,1])oval(i*13+Math.sin(t)*i*5,-5,7,5,cream,true)
  oval(-4,-18,24,14,cream,true)
  c.save();c.clip()
  oval(-22,-23,11,14,'#584741')
  oval(-5,-29,10,11,orange)
  oval(7,-12,7,6,'#584741')
  c.restore()
  c.translate(12,-35)
  path(orange,-19,-3,-18,-23,-6,-14,6,-14,18,-23,20,-2)
  path('#584741',-19,-3,-18,-23,-6,-14)
  oval(0,0,21,17,cream,true)
  c.save();c.clip()
  oval(-13,-9,13,14,'#584741')
  oval(15,-10,10,12,orange)
  c.restore()
  oval(5,6,13,9,cream)
  for(let i of [-1,1]){oval(5+i*9,-2,3,4,cream);oval(5+i*9,-2,2,3,ink);oval(5+i*11,4,3,2,'#f37d69')}
  path(ink,3,3,7,3,5,5);path(null,1,7,5,5,9,7)
  path('#d74b37',-15,13,-24,19,-16,19,-21,26,-7,16)
  c.restore()
}
function paint(){
  const sky=c.createLinearGradient(0,0,0,242)
  sky.addColorStop(0,'#75c8cb');sky.addColorStop(.7,'#ffe2ac');sky.addColorStop(1,'#ffad82')
  c.fillStyle=sky;c.fillRect(0,0,480,294)
  c.strokeStyle=ink;c.lineJoin='round';c.lineCap='round';c.lineWidth=2
  oval(367,75,42,42,'#ffefac')
  for(const [x,y] of [[70,68],[256,44],[421,107]]){
    for(let i=-1;i<2;i++)oval(x+i*22,y,24,i?8:16,'#fff4da')
  }
  for(let i=0;i<10;i++){
    const x=i*65-(d*.15%130),y=128+(i%2)*27
    c.fillStyle=i%2?'#829f98':'#aac0a7';c.fillRect(x,y,64,120)
    c.fillStyle='#ffe1ad';for(let j=0;j<3;j++) c.fillRect(x+9+j*18,y+12,9,14)
  }
  for(let i=0;i<7;i++){
    let x=i*108-d*.35%108
    c.fillStyle='#e8b684';c.fillRect(x,193,108,60)
    path('#bd6250',x-5,193,x+13,171,x+90,171,x+113,193)
    c.fillStyle='#684c45';c.fillRect(x+30,201,42,33)
    oval(x,224,28,31,'#42796a');oval(x+20,223,25,18,'#5d9275')
  }
  c.fillStyle='#b8664b';c.fillRect(0,240,480,54)
  c.fillStyle='#ffcc91';c.fillRect(0,240,480,11)
  for(let i=0;i<15;i++)path(null,i*38-d%38,240,i*38-d%38+6,251)
  path(null,0,240,480,240);path(null,0,251,480,251)
  for(const o of items){
    const x=o.x
    if(o.fish){
      oval(x,164,22,22,'#fff8cb88')
      path('#ffbb25',x+6,164,x+17,156,x+17,172)
      oval(x-2,164,13,8,'#ffcf44',true);oval(x-8,163,2,2,ink)
    }else{
      for(let i=-1;i<=1;i++)oval(x+8*i,211+Math.abs(i)*4,6,10,'#509766',true)
      path('#ef7855',x-14,218,x+14,218,x+10,239,x-10,239)
      path(null,x-12,224,x+12,224)
    }
  }
  oval(92,239,31,4,'#62332455');cat(92,239-height,d/13)
  $('#distance').textContent='散步 '+Math.floor(d/15)+' m'
}
let raf,d=0,height=0,v=0,items=[],mode='idle',then=0,hearts=3,earned=0
function sync(){
  $('#bag').textContent='魚乾 × '+pet.fish
  $('#best').textContent='最遠 '+pet.best+' m'
  $('progress').value=pet.hunger
  $('#feed').disabled=!pet.fish||pet.hunger>=100||mode==='run'
}
function state(next,msg){
  mode=next;$('#go').textContent={run:'跳一下',pause:'繼續散步',end:'再走一次'}[mode]
  $('#pause').hidden=mode!=='run'
  $('#line').textContent=msg
  sync()
}
function play(){
  if(mode==='run'){
    if(!height)v=460
    return
  }
  if(mode!=='pause'){
    d=height=v=earned=0;hearts=3
    items=[{x:400,fish:true},{x:650,fish:false},{x:900,fish:true}]
  }
  state('run','點畫面或按空白鍵跳過花盆、撿魚乾。剩 '+hearts+' 顆心')
  then=performance.now()
  raf=requestAnimationFrame(frame)
}
function frame(now){
  if(mode!=='run')return
  const dt=Math.min(.04,(now-then)/1000),dx=dt*Math.min(310,185+d/40)
  then=now;d+=dx;v-=1200*dt;height=Math.max(0,height+v*dt)
  if(!height)v=0
  for(const o of items){
    o.x-=dx
    if(Math.abs(o.x-92)<29){
      if(o.fish&&height>29&&height<88){
        o.x=-50;pet.fish++;earned++;savePet();sync()
        $('#line').textContent='撿到魚乾！這趟有 '+earned+' 條。剩 '+hearts+' 顆心'
      }else if(!o.fish&&height<30){
        o.x=-50;hearts--
        $('#line').textContent='碰到花盆了！剩 '+hearts+' 顆心'
      }
    }
  }
  items=items.filter(o=>o.x>-40)
  while(items.length<3)items.push({x:items.at(-1).x+265+Math.random()*55,fish:Math.random()<.48})
  paint()
  if(!hearts||d>=3000){
    pet.best=Math.max(pet.best,Math.floor(d/15))
    pet.hunger=Math.max(0,pet.hunger-15);savePet()
    state('end',(hearts?'塔塔到家啦！':'塔塔累了，先回家。')+' 帶回 '+earned+' 條魚乾，餵小雞掰吧！')
  }else raf=requestAnimationFrame(frame)
}
function pause(){cancelAnimationFrame(raf);if(mode==='run')state('pause','散步暫停，魚乾已收好。')}
$('#pause').onclick=pause
$('#go').onclick=canvas.onclick=play
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
document.addEventListener('keydown',e=>{
  if(e.code==='Space'&&!e.target.closest('button,a')){e.preventDefault();if(!e.repeat)play()}
})
$('#feed').onclick=()=>{
  if(pet.fish&&pet.hunger<100){
    pet.fish--;pet.hunger=Math.min(100,pet.hunger+15);pet.happiness=Math.min(100,pet.happiness+8)
    $('#note').textContent='小雞掰：好香！謝謝塔塔。';savePet();sync()
  }
}
window.addEventListener('pageshow',()=>{readPet();sync()})
sync();paint()
