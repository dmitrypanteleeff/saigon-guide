const $=id=>document.getElementById(id)
const canvas=$('card'), c=canvas.getContext('2d'), mobile=innerWidth<=680
let media=new Image(),clip=false,ready,busy=false,audio,sound=false,url,portrait=mobile
media.src=mobile?'palm.jpg':'sea.jpg'
const statusText=t=>$('info').textContent=t
for(let i=0;i<38;i++){
 let s=document.createElement('span')
 s.textContent=i%3?'•':'❄'
 s.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;font-size:'+(12+Math.random()*46)+'px;opacity:.7'
 document.querySelector('aside').append(s)
}
function shape(d,color){c.fillStyle=color;c.fill(new Path2D(d))}
function dot(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function bells(){
 c.save()
 c.translate(canvas.width-157,88)
 c.strokeStyle='#ffdc86';c.lineWidth=5
 c.beginPath();c.moveTo(0,-100);c.lineTo(0,0);c.stroke()
 for(let n of [-1,1]){
  c.save();c.scale(n,1)
  shape('M0 0 Q80 20 117 125 L73 110 58 146 Q53 64 0 0','#bf1226')
  c.translate(42,n===1?101:76);c.rotate(n*.32)
  let g=c.createRadialGradient(-26,-31,2,0,0,62)
  ;['#fffde5','#ffdf68','#ed9c16','#96410b','#ffd761'].forEach((v,i)=>g.addColorStop(i/4,v))
  dot(0,0,61,g)
  shape('M-62 -7 Q0 14 62 -7 L62 3 Q0 25 -62 3Z','#ffdf63')
  shape('M-38 23 Q0 46 38 23 L38 29 Q0 54 -38 29Z M-4 38h8v20h-8Z','#633009')
  for(let x of [-36,36])dot(x,26,7,'#633009')
  c.restore()
 }
 for(let n of [-1,1]){
  c.save();c.scale(n,1)
  let r=c.createLinearGradient(0,-45,15,37)
  r.addColorStop(0,'#ff7461');r.addColorStop(.4,'#e72434');r.addColorStop(1,'#840518')
  shape('M0 0 Q105 -99 98 -1 Q95 64 0 9Z',r)
  shape('M8 6 Q95 -28 88 10 Q82 36 8 6','#910d1e')
  c.restore()
 }
 dot(0,0,25,'#b11127');dot(-3,-4,21,'#ef3440')
 c.restore()
}
const flakes=Array.from({length:105},()=>[Math.random(),Math.random(),Math.random()])
function draw(t=0){
 let w=canvas.width,h=canvas.height
 let x=media.videoWidth||media.naturalWidth,y=media.videoHeight||media.naturalHeight
 if(!x||!y||clip&&media.readyState<2)return
 let scale=Math.max(w/x,h/y)
 c.drawImage(media,(w-x*scale)/2,(h-y*scale)/2,x*scale,y*scale)
 let g=c.createLinearGradient(0,0,0,h)
 g.addColorStop(0,'#00334c30');g.addColorStop(.38,'#00334c05');g.addColorStop(1,'#00253fee')
 c.fillStyle=g;c.fillRect(0,0,w,h)
 for(let [a,b,z] of flakes){
  let X=a*w+12*Math.sin(t/1200+b*40),Y=(b*h+t*(.012+z*.035))%h
  if(z>.91){c.save();c.translate(X,Y);shape('M0 -19 Q1 0 14 0 Q0 1 0 19 Q-1 0 -14 0 Q0 -1 0 -19','white');c.restore()}
  else dot(X,Y,1+z*4,'#ffffffbb')
 }
 bells()
 c.textAlign='center';c.shadowColor='#002133aa';c.shadowBlur=12
 function line(text,font,Y,color='white'){
  c.fillStyle=color;c.font=font;c.fillText(text,w/2,Y,w*.93)
 }
 line('✦   2 0 2 7   ✦','bold 46px Georgia',h-341,'#ffe395')
 line($('titleText').value,(portrait?136:166)+'px Script',h-163)
 line($('wish').value,'44px Arial',h-54)
 c.shadowBlur=0
}
function size(){
 canvas.width=portrait?1080:1440;canvas.height=portrait?1350:900
 document.querySelector('figure').style.width=portrait?'min(100%, 50svh)':'min(100%, 99vh)'
 draw()
}
size()
document.fonts.load('136px Script').then(()=>draw())
let last=0
function animate(t){
 if(t-last>32&&(clip||!matchMedia('(prefers-reduced-motion: reduce)').matches)){draw(t);last=t}
 requestAnimationFrame(animate)
}
media.onload=()=>draw()
requestAnimationFrame(animate)
function invalidate(){ready=null;$('send').lastChild.textContent='Поделиться'}
$('add').onclick=()=>$('upload').click()
$('edit').onclick=()=>$('editor').showModal()
$('editor').onclose=()=>{invalidate();draw()}
$('upload').onchange=async e=>{
 const file=e.target.files[0];if(!file)return
 e.target.value=''
 const video=file.type.startsWith('video/')||/\.(mov|mp4|webm|m4v)$/i.test(file.name)
 let next=document.createElement(video?'video':'img'),src=URL.createObjectURL(file)
 try{
  next.muted=next.playsInline=next.loop=true
  next.src=src
  if(video)await next.play()
  else await next.decode()
 }catch{URL.revokeObjectURL(src);return statusText('Не удалось открыть файл. Попробуйте JPEG или MP4.')}
 if(clip)media.pause()
 if(url)URL.revokeObjectURL(url)
 url=src;media=next;clip=video;invalidate()
 portrait=(next.videoHeight||next.height)>(next.videoWidth||next.width)
 size()
 $('add').querySelector('span').textContent='Заменить фото или видео'
 statusText(video?'До 30 секунд без исходного звука. Можно включить бубенчики.':'Фото готово. Бубенчики звучат на сайте и в видео.')
}
function ring(out){
 for(let [i,f] of [1319,1760,1976,1760,2638].entries()){
  let o=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime+i*.14
  o.frequency.value=f;v.gain.setValueAtTime(.085,t);v.gain.exponentialRampToValueAtTime(.0001,t+1)
  o.connect(v).connect(out);o.start(t);o.stop(t+1)
 }
}
$('sound').onclick=()=>{
 audio??=new AudioContext();audio.resume();sound=!sound;invalidate()
 $('sound').setAttribute('aria-pressed',sound)
 $('sound').querySelector('span').textContent=sound?'Звон включён':'Бубенчики'
 if(sound)ring(audio.destination)
 statusText('Звон сохраняется только в видео')
}
function download(){
 const a=document.createElement('a');a.href=URL.createObjectURL(ready);a.download=ready.name;a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 statusText('Если файл открылся в браузере, сохраните его через меню «Поделиться».')
}
async function record(){
 const stream=canvas.captureStream(30)
 let dest
 if(sound){await audio.resume();dest=audio.createMediaStreamDestination();stream.addTrack(dest.stream.getAudioTracks()[0])}
 const type=['video/mp4;codecs=avc1.42E028,mp4a.40.2','video/mp4','video/webm'].find(t=>MediaRecorder.isTypeSupported(t))
 const rec=new MediaRecorder(stream,{mimeType:type,videoBitsPerSecond:5500000}),chunks=[]
 let timer
 try{
  media.loop=false;media.currentTime=0;await media.play()
  await new Promise((resolve,reject)=>{
   rec.ondataavailable=e=>chunks.push(e.data)
   rec.onstop=resolve;rec.onerror=reject
   const stop=()=>{if(rec.state==='recording')rec.stop()}
   media.onended=stop;rec.start()
   if(sound)ring(dest)
   timer=setTimeout(stop,Math.min(media.duration*1000||30000,30000))
  })
  if(!chunks.some(b=>b.size))throw Error()
  return new File(chunks,'2027.'+type.split(/[;/]/)[1],{type:type.split(';')[0]})
 }finally{
  clearTimeout(timer);stream.getTracks().forEach(t=>t.stop())
  media.onended=null;media.loop=true;media.play().catch(()=>{})
 }
}
async function output(share){
 if(busy)return
 if(!ready){
  busy=true
  const buttons=document.querySelectorAll('button')
  buttons.forEach(b=>b.disabled=true)
  try{
   if(clip){
    statusText('Записываю открытку… Оставьте страницу открытой до конца ролика.')
    ready=await record()
    if(share){statusText('Видео готово. Нажмите «Поделиться» ещё раз.');return}
   }else{
    await document.fonts.ready;await media.decode();draw()
    const blob=await new Promise(r=>canvas.toBlob(r,'image/jpeg',.95))
    if(!blob)throw Error()
    ready=new File([blob],'2027.jpg',{type:blob.type})
   }
  }catch{return statusText('Не удалось сохранить открытку. Попробуйте другой браузер или фотографию.')}
  finally{busy=false;buttons.forEach(b=>b.disabled=false)}
 }
 if(share&&navigator.canShare?.({files:[ready]})){
  try{await navigator.share({files:[ready]})}
  catch(e){if(e.name!=='AbortError')statusText('Нажмите кнопку скачивания и отправьте файл из галереи.')}
 }else download()
}
$('send').onclick=()=>output(true)
$('save').onclick=()=>output(false)

