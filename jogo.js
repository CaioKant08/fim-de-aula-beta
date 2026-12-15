(()=>{
const c=$('canvas'),g=c.getContext('2d'),overlay=$('#overlay'),pause=$('#pause')
let frameId, x=160,target=x,items=[],score=0,elapsed=0,running=false,last=0,next=0,combo=0,msg='',until=0
const palette={k:'#141327',w:'#fff8db',r:'#fa3830',s:'#ffa86a',b:'#318aff',y:'#ffda27',p:'#5dd371'}
const hero=['   kkkkkk   ','  kkkkkkkk  ','  kssssssk  ','  kskssksk  ','  ksskkssk  ',' krrrrrrrrk ','kskkkkkkkksk','ksrrrrrrrrsk',' kkkkkkkkkk ','  kbbkkbbk  ','  kwwkkwwk  ']
const drops=[
['  kkk  ',' ksssk ','kskkskk','ksskkss',' ksssk ','  kbkb ','  ww ww'],
[' k   k ','kpk kpk','kpppppk','kwpkpwk',' krrrk ','  kkk  ',' kk kk '],
['    b     ','   bbb   b',' bbbbbbbbb','bbwkbwbb b',' wwwwww   ','  b  b    ',' ww ww    '],
['  k  ',' kkk ',' kwwk',' kbwk',' kwwk',' kbbk',' kbbk','  k  ','  k  ']]
function box(x,y,w,h,color){g.fillStyle=color;g.fillRect(Math.round(x),Math.round(y),w,h)}
function sprite(rows,cx,y,s){
 rows.forEach((row,i)=>[...row].forEach((color,j)=>{if(palette[color])box(cx+(j-row.length/2)*s,y+i*s,s,s,palette[color])}))
}
function draw(){
 box(0,0,320,350,'#2635a5')
 for(let i=0;i<42;i++)box(i*71%320,(i*53+elapsed*10)%290,2,2,'#92aaff')
 for(let i=0;i<12;i++){
 const h=32+i*23%68
 box(i*28,310-h,27,h,'#171e63')
 for(let j=0;j<3;j++)box(i*28+6,320-h+j*13,5,6,'#485cec')
 }
 box(0,316,320,34,'#11102c');box(0,316,320,4,'#ff5351')
 sprite(hero,x,272,4)
 for(const item of items)sprite(drops[item.type],item.x,item.y,3)
 if(elapsed<until){g.fillStyle='#ffe267';g.textAlign='center';g.font='bold 17px monospace';g.fillText(msg,160,48)}
 put('#score',score+' AURA')
 const t=Math.ceil(300-elapsed)
 put('#time',String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0'))
}
function frame(now){
 if(!running)return
 const dt=Math.min(.08,(now-last)/1000)
 last=now;elapsed=Math.min(300,elapsed+dt)
 x+=Math.sign(target-x)*Math.min(Math.abs(target-x),dt*650)
 if(elapsed>=next){
 items.push({x:16+Math.random()*288,y:-25,type:Math.random()<.26?3:Math.floor(Math.random()*3),speed:85+elapsed*.29+Math.random()*35})
 next=elapsed+.82-elapsed*.0014
 }
 items=items.filter(o=>{
 o.y+=o.speed*dt
 if(o.y>252&&o.y<294&&Math.abs(x-o.x)<30){
 const bad=o.type===3
 combo=bad?0:combo+1
 const gain=bad?-30:combo%5===0?50:10
 score=Math.max(0,score+gain)
 msg=bad?'−30':ficha.frases[Math.floor(Math.random()*ficha.frases.length)]+' +'+gain
 until=elapsed+.65
 return false
 }
 return o.y<345
 })
 draw()
 if(elapsed>=300){stop(true);return}
 frameId=requestAnimationFrame(frame)
}
function stop(done=false){
 if(!running)return
 cancelAnimationFrame(frameId);running=false;pause.disabled=true;overlay.hidden=false
 put('h3',done?ficha.final:'Pausa')
 put('#overlay p',score+' de aura acumulada')
 put('#start',done?'Jogar de novo':'Continuar ▶')
 if(done)overlay.style.background='linear-gradient(#11142aba,#11142ad9),url("fotos/'+ficha.capa+'") center/cover'
}
$('#start').onclick=()=>{
 if(elapsed>=300){x=target=160;items=[];elapsed=score=combo=next=until=0;overlay.style.background=''}
 running=true;pause.disabled=false;overlay.hidden=true;last=performance.now();frameId=requestAnimationFrame(frame)
}
pause.onclick=()=>stop()
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)stop()}).observe(c)
function move(e){const r=c.getBoundingClientRect();target=Math.max(24,Math.min(296,(e.clientX-r.left)*320/r.width))}
c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);move(e)}
c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId))move(e)}
put('h3',ficha.apelido+' • '+ficha.frases[0])
draw()
})()

