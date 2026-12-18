const clips={
 mbot:['MBot Omni','A* navigation on the MBot Omni','The robot begins moving around 0:20, turns past the divider and crosses into the left lane.'],
 rx200:['RX200','Forward kinematics on the RX200','Watch the operator adjust joint controls on the laptop, then follow the gripper as it turns and lifts.'],
 pendularm:['Pendularm','Pendularm feedback control','The blue trace uses PD. The orange trace adds integral feedback. Both runs use the same target, arm and time step.'],
 choreography:['FK simulation','Forward kinematics simulation','The generic arm moves through five poses using recorded transforms. The finite state machine advances when all joint errors fall within 0.025 radians.'],
 inverse:['IK solver','Inverse kinematics simulation','The orange cross marks the target. Each blue point on the graph is the remaining position error after a solver update. Playback is slowed to show the iterations.'],
 pitch:['Pitch','BenchRun • Pilot proposal','A proposed parts delivery pilot. The navigation and arm footage comes from separate course demonstrations. All delivery metrics are targets.']
}
const dialog=document.querySelector('dialog'),video=dialog.querySelector('video'), choices=dialog.querySelector('.clip-nav')
function showClip(id,offset=0){
 const [short,title,caption]=clips[id]
 dialog.querySelector('h3').textContent=title
 dialog.querySelector('.caption').textContent=caption
 video.pause()
 video.classList.toggle('vertical',id==='rx200')
 video.setAttribute('aria-label',title)
 video.poster='media/'+id+'.jpg'
 video.src='media/'+id+'.mp4'
 video.onloadedmetadata=()=>{
  if(offset)video.currentTime=offset
 }
 video.oncanplay=()=>{
  if(offset && video.currentTime<offset-0.5 && video.seekable.length && video.seekable.end(0)>=offset)video.currentTime=offset
  video.oncanplay=null
 }
 for(const btn of choices.children)btn.setAttribute('aria-pressed',btn.dataset.key===id)
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 video.play().catch(err=>{if(err.name==='NotSupportedError') dialog.querySelector('.caption').textContent='Playback unavailable. Open the MP4 in the media folder.'})
}
for(const [key,[label]] of Object.entries(clips)){
 const btn=document.createElement('button')
 btn.textContent=label
 btn.dataset.key=key
 btn.onclick=()=>showClip(key)
 choices.append(btn)
}
for(const btn of document.querySelectorAll('[data-video]'))btn.onclick=()=>showClip(btn.dataset.video,Number(btn.dataset.start||0))
document.querySelector('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onclose=()=>{video.pause();video.removeAttribute('src');video.load()}
const filters=document.querySelectorAll('[data-filter]')
for(const filter of filters)filter.onclick=()=>{
 for(const btn of filters)btn.setAttribute('aria-pressed',btn===filter)
 const mode=filter.dataset.filter
 for(const card of document.querySelectorAll('article'))card.hidden=mode!=='all'&&!card.dataset.type.includes(mode)
 const sim=mode==='simulation'
 const poster=document.querySelector('.portrait')
 poster.dataset.video=sim?'choreography':'rx200'
 poster.firstElementChild.src='media/'+poster.dataset.video+'.jpg'
 poster.firstElementChild.alt=sim?'Generic arm in the recorded choreography':'RX200 on the lab bench'
 poster.setAttribute('aria-label',sim?'Play the forward kinematics simulation':'Play the RX200 recording')
 poster.querySelector('time').textContent=sim?'0:30':'0:29'
 const article=poster.closest('article')
 article.querySelector('.label').textContent=sim?'Generic arm  /  Simulation':'Trossen ReactorX 200  /  Hardware'
 const jump=article.querySelector('.jump')
 jump.dataset.video=sim?'rx200':'choreography'
 jump.lastChild.textContent=sim?'Watch the RX200 hardware run':'Watch the three-joint simulation'
}
const nav=[...document.querySelectorAll('nav a')]
function updateNav(){
 let active=nav[0]
 for(const link of nav)if(document.querySelector(link.hash).getBoundingClientRect().top<=130)active=link
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)active=nav[2]
 for(const link of nav)if(link===active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')
}
addEventListener('scroll',updateNav,{passive:true})
updateNav()
