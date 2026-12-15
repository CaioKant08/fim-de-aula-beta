const $=s=>document.querySelector(s), put=(s,t)=>$(s).textContent=t
document.title=ficha.apelido+' • Fim de Aula'
put('h1',ficha.apelido)
function fit(){
 const h=$('h1')
 h.style.transform='none'
 h.style.width='max-content'
 const scale=h.parentElement.clientWidth/h.offsetWidth
 h.style.width=''
 h.style.transform='scaleX('+scale+')'
}
fit()
addEventListener('resize',fit)
document.fonts.ready.then(fit)
put('#nome',ficha.nome)
$('.cover img').src='fotos/'+ficha.capa
for(const t of ficha.favoritos.concat(ficha.frases)){
 const span=document.createElement('span')
 span.textContent=t
 $('.strip').append(span)
}
const nav=$('nav')
document.addEventListener('click',e=>{
 nav.hidden=!(e.target.closest('#menu')&&nav.hidden)
 $('#menu').setAttribute('aria-expanded',!nav.hidden)
})
const music=$('audio')
music.src=ficha.musica
function connect(video,src){
 video.src=src
 video.onplay=()=>{music.pause();document.querySelectorAll('video').forEach(v=>{if(v!==video)v.pause()})}
}
connect($('#carta video'),ficha.carta)
$('#sound').onclick=async()=>{
 if(!music.paused)return music.pause()
 document.querySelectorAll('video').forEach(v=>v.pause())
 try{await music.play()}catch{put('#sound span','Tentar de novo')}
}
music.onplay=music.onpause=()=>{
 put('#sound span',music.paused?'Ativar som':'Pausar som')
 $('#sound').setAttribute('aria-pressed',!music.paused)
}
const modal=$('dialog')
modal.onclick=()=>modal.close()
ficha.fases.forEach((fase,i)=>{
 const pics=ficha.fotos.filter(f=>f.startsWith(i+1+'ano_'))
 if(!pics.length)return
 const a=document.createElement('article')
 a.innerHTML='<div><small></small><h2></h2><p></p></div><div><figure><img loading="lazy" tabindex="0" role="button"><figcaption></figcaption></figure><div class="controls"><button aria-label="Foto anterior">←</button><span></span><button aria-label="Próxima foto">→</button></div></div>'
 $('#album').append(a)
 const q=s=>a.querySelector(s),img=q('img')
 q('small').textContent=i+1+'º ano'
 q('h2').textContent=fase
 q('p').textContent=ficha.lembrancas[i]
 let n=0
 function show(d){
 n=(n+d+pics.length)%pics.length
 img.src='fotos/'+pics[n]
 img.alt=q('figcaption').textContent=pics[n].split('_')[1].replace(/\d*\.jpg$/,'').replaceAll('-',' ')
 q('span').textContent=(n+1)+' / '+pics.length
 }
 show(0)
 q('button').onclick=()=>show(-1)
 q('button:last-child').onclick=()=>show(1)
 let x
 img.ontouchstart=e=>x=e.touches[0].clientX
 img.ontouchend=e=>{const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>40){e.preventDefault();show(-Math.sign(dx))}}
 img.onclick=()=>{$('dialog img').src=img.src;modal.showModal()}
 img.onkeydown=e=>{if(e.key==='Enter')img.click()}
})
const date=s=>s.slice(0,10).split('-').reverse().join('/')
put('#desde',date(ficha.inicio))
put('#destino','Abrir em '+date(ficha.abertura))
function clock(el,ms){
 const t=Math.max(0,Math.floor(ms/1000))
 const units=['dias','horas','min','seg']
 el.innerHTML=[Math.floor(t/86400),Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60].map((v,i)=>'<span>'+String(v).padStart(2,'0')+'<small>'+units[i]+'</small></span>').join('')
}
let unlocked=false
function tick(){
 const now=Date.now(),left=Date.parse(ficha.abertura)-now
 clock($('#amizade .digits'),now-Date.parse(ficha.inicio))
 if(unlocked)return
 if(left>0)return clock($('.screen .digits'),left)
 unlocked=true
 $('.screen').innerHTML='<p>A mensagem ainda será publicada.</p>'
 const v=document.createElement('video')
 v.controls=v.playsInline=true
 v.onloadedmetadata=()=>{$('.screen').replaceChildren(v)}
 connect(v,'videos/maquina-do-tempo.mp4')
}
tick()
setInterval(tick,1000)
put('footer h2',ficha.despedida)
put('#jogo h2',ficha.jogo)
