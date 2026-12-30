const $=s=>document.querySelector(s)
const projects=[
['FirstCover','Product','Health insurance','What would make a health plan useful between hospital visits?','I paired hospital cover with everyday teleconsultations and mapped a 20-week rollout. I used MoSCoW prioritization to define what the first release needed, including acceptance criteria for buying a plan, issuing a policy and starting a claim.','Proposed test','I proposed a referral experiment with 500–1,000 beta users. The target was 60% activation within 30 days.','MVP scoping · Roadmapping · Experiment design','#b6d6ff','<path fill="white" d="M0-104Q45-73 90-70V-12Q90 62 0 106Q-90 62-90-12V-70Q-45-73 0-104Z"/><path class="cross" fill="#ffda30" d="M-17-52H17V-18H51V16H17V50H-17V16H-51V-18H-17Z"/><path class="heartbeat" pathLength="100" stroke-linejoin="round" stroke-width="4" stroke-linecap="round" d="M-73 0H-33L-26-7-19 0H-10L-3-25 6 25 13 0H25L31-7 38 0H72"/>'],
['ShopEase Orders','Analytics','Retail dashboard','Did revenue change because more orders came in, or because each order was worth more?','I built an interactive dashboard that separates order volume from average order value. Breaking revenue into those two measures makes it easier to trace a change in sales.','Using the dashboard','Filters let users compare periods and customer segments, then check which product categories led sales in each group.','Python · Pandas · Streamlit · Plotly','#ffdb52','<rect x="-134" y="-89" width="268" height="178" rx="14" fill="white"/><path d="M-134-55H134M-116-72h7m8 0h7m8 0h7"/><rect class="sales-bar" x="-99" y="13" width="30" height="46" fill="#b6d6ff" style="--delay:-0s"/><rect class="sales-bar" x="-43" y="-19" width="30" height="78" fill="#b6d6ff" style="--delay:-0.94s"/><rect class="sales-bar" x="13" y="4" width="30" height="55" fill="#b6d6ff" style="--delay:-1.88s"/><rect class="sales-bar" x="69" y="-35" width="30" height="94" fill="#b6d6ff" style="--delay:-2.82s"/>'],
['Consumer Sentiment','Analytics','Consumer research','How does perceived financial health relate to buying sentiment?','I analyzed 17,652 interviews. Negative buying sentiment differed by 19.2 percentage points between consumers who felt financially worse off and those who felt better off.','Testing on later interviews','I compared six models. XGBoost’s AUC dropped from 0.662 to 0.635 on later interviews, showing why a model needs testing on newer data.','Python · K-Means · PCA · XGBoost','#ffb7a1','<g class="face concerned"><circle cx="-54" cy="-19" r="79" fill="white"/><path class="eyes" d="M-82-47v21m56-21v21"/><path d="M-92 13Q-54-16-16 13"/></g><g class="face cheerful"><circle cx="56" cy="21" r="79" fill="#ffda30"/><path class="eyes" d="M28-7v21M84-7v21"/><path d="M18 38Q56 90 94 38"/></g>'],
['ProcureIQ','Analytics','Market research','Which markets should an Indian contractor explore for contracts worth $1–20 million?','Working with a team at FORE, I screened 13,160 World Bank contracts. We needed to size each market without counting a contract multiple times when it involved several suppliers.','Market shortlist','I reconciled 14,331 supplier allocations to avoid double counting. Our team shortlisted 30 markets for the contractor.','Python · MongoDB Atlas · Atlas Charts','#b7dfbc','<rect x="-98" y="-95" width="155" height="190" rx="9" fill="white"/><path d="M-74-61h99m-99 32h99M-74 3h47m-47 32h47"/><g class="lens"><path d="M67 47l54 54" stroke-width="24"/><circle cx="38" cy="14" r="59" fill="#ffda30"/><path class="verified" pathLength="100" d="M8 13l20 20 39-41" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>']]
const modal=$('dialog')
projects.forEach(([name,type,field,question,method,heading,result,tools,bg,art],i)=>{
const card=document.createElement('button')
card.className='card'
card.dataset.type=type
card.innerHTML=`<svg class="art" aria-hidden="true" viewBox="0 0 550 300" style="background:${bg}"><defs><pattern id="g${i}" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M0 28V0H28" fill="none" stroke="#181816" opacity=".22"/></pattern></defs><rect width="550" height="300" fill="url(#g${i})"/><g transform="translate(275 150) rotate(-8)" stroke="#181816" stroke-width="4" fill="none" style="filter:drop-shadow(7px 9px #181816)">${art}</g></svg><small>${type.toUpperCase()} / ${field.toUpperCase()}</small><h3>${name}</h3><p>${question}</p>`
card.insertAdjacentHTML('beforeend','<span class="try">'+['Plan a beta test','Simulate revenue','Compare model scores','Screen contracts'][i]+' →</span>')
card.onclick=()=>{
const opening=!modal.open
$('dialog article').innerHTML=`<small>${field} · 2026</small><h2 id="title">${name}</h2><h3>${question}</h3><p>${method}</p><h3>${heading}</h3><p>${result}</p><strong>${tools}</strong>`
if(!modal.open)modal.showModal()
modal.scrollTop=0
if(opening)openPortal(card,i)
}
$('#grid').append(card)
})
const filters=document.querySelectorAll('#filters button')
filters.forEach(btn=>btn.onclick=()=>{
filters.forEach(b=>b.setAttribute('aria-pressed',b===btn))
document.querySelectorAll('.card').forEach(c=>c.hidden=btn.textContent!=='All'&&c.dataset.type!==btn.textContent)
})
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false)}


// Sample text masks once per layout and animate a shared pool of points.
function buildStage(){
 const host=$('.stage')
 if(!host)return
 const canvas=document.createElement('canvas'),mask=document.createElement('canvas')
 const glow=document.createElement("canvas"),light=glow.getContext("2d")
 const ctx=canvas.getContext('2d'),pen=mask.getContext('2d',{willReadFrequently:true})
 if(!ctx||!pen)return
 const phrases=['Tushar Raj|Sharma','Product|Management','Data|Analytics','Machine|Learning']
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const controls=document.createElement('div')
 controls.className='controls'
 controls.setAttribute('role','group')
 controls.setAttribute('aria-label','Particle text')
 canvas.setAttribute('aria-hidden','true')
 host.append(canvas,controls)
 let active=0,paused=reduced.matches,visible=true,frame=0,last=0,elapsed=0
 let w,h,spacing,targets=[],points=[],scroll=0
 const mouse={x:-999,y:-999}
 const tabs=phrases.map((label,i)=>{
  const button=document.createElement('button')
  button.title=label.replace('|',' ')
  button.setAttribute('aria-label',button.title)
  button.onclick=()=>select(i)
  controls.append(button)
  return button
 })
 const toggle=document.createElement('button')
 controls.append(toggle)
 function select(i){
  active=i;elapsed=0
  tabs.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
  if(paused)settle()
  schedule()
 }
 function settle(){
  points.forEach((p,i)=>{const [x,y]=targets[active][i];Object.assign(p,{x,y,vx:0,vy:0})})
 }
 function setPaused(value){
  paused=value
  toggle.textContent=paused?'▶':'Ⅱ'
  toggle.setAttribute('aria-label',paused?'Play animation':'Pause animation')
  if(paused)settle()
  elapsed=0;schedule()
 }
 toggle.onclick=()=>setPaused(!paused)
 reduced.onchange=()=>setPaused(reduced.matches)
 function sample(phrase){
  const lines=phrase.toUpperCase().split('|')
  pen.clearRect(0,0,w,h)
  pen.textAlign='center'
  pen.font='900 100px Arial, sans-serif'
  const widest=Math.max(...lines.map(s=>pen.measureText(s).width))
  const size=Math.min(w*.94*100/widest,h*.495,w*.188)
  pen.font='900 '+size+'px Arial, sans-serif'
  pen.fillText(lines[0],w/2,h/2-size*.075)
  pen.fillText(lines[1],w/2,h/2+size*.79)
  const data=pen.getImageData(0,0,w,h).data,coords=[]
  for(let x=1;x<w;x+=spacing)for(let y=1;y<h;y+=spacing){
   if(data[4*(Math.floor(y)*w+Math.floor(x))+3]>98)coords.push([x,y])
  }
  return coords
 }
 function resize(){
  const width=canvas.clientWidth,height=canvas.clientHeight
  if(!width||!height||(width===w&&height===h))return
  w=width;h=height
  const dpr=Math.min(2,devicePixelRatio)
  canvas.width=w*dpr;canvas.height=h*dpr
  ctx.setTransform(dpr,0,0,dpr,0,0)
  glow.width=Math.ceil(w/5);glow.height=Math.ceil(h/5)
  mask.width=w;mask.height=h
  spacing=Math.max(1.7,w/335)
  const shapes=phrases.map(sample)
  const count=Math.max(...shapes.map(a=>a.length))
  targets=shapes.map(shape=>Array.from({length:count},(_,i)=>shape[Math.floor(i*shape.length/count)]))
  const rand=Math.random
  points=Array.from({length:count},(_,i)=>({
   x:rand()*w,y:rand()*h,vx:0,vy:0,seed:rand()*6.28,
   r:spacing*(.54+rand()*.36),speed:.025+rand()*.045,
   driftX:(rand()-.5)*w,driftY:(rand()-.5)*h*2
  }))
  const gradient=ctx.createLinearGradient(w*.07,0,w*.93,h*.6)
  ;['#45cfff','#9deaff','#bd9aff','#ffd184','#ffdf49'].forEach((c,i)=>gradient.addColorStop(i/4,c))
  ctx.fillStyle=gradient
  if(paused||host.classList.contains('ready'))settle()
  host.classList.add('ready')
  schedule()
 }
 function schedule(){
  if(visible&&!frame&&!document.hidden)frame=requestAnimationFrame(draw)
 }
 function draw(now){
  frame=0
  const dt=Math.max(.2,Math.min(1.6,(now-last)/16.67));last=now
  if(!paused)elapsed+=dt*16.67
  if(elapsed>(active===0?7400:4400))select((active+1)%phrases.length)
  ctx.clearRect(0,0,w,h)
  const scatter=paused?0:scroll,reach=Math.min(86,w*.13)
  ctx.globalAlpha=1-scatter*.9
  for(let i=0;i<points.length;i++){
   const p=points[i],[tx,ty]=targets[active][i]
   if(!paused){
    const dx=p.x-mouse.x,dy=p.y-mouse.y,d2=dx*dx+dy*dy
    const force=d2<reach*reach ? .65*(1-Math.sqrt(d2)/reach):0
    const damp=.69**dt
    p.vx=(p.vx+((tx-p.x)*p.speed+dx*force)*dt)*damp
    p.vy=(p.vy+((ty-p.y)*p.speed+dy*force)*dt)*damp
    p.x+=p.vx*dt;p.y+=p.vy*dt
   }
   const x=p.x+p.driftX*scatter,y=p.y+p.driftY*scatter
   const r=p.r*(paused?1:1+.16*Math.sin(now*.002+p.seed))
   ctx.fillRect(x-r/2,y-r/2,r,r)
  }
  light.clearRect(0,0,glow.width,glow.height)
  light.drawImage(canvas,0,0,glow.width,glow.height)
  ctx.globalAlpha=.48
  ctx.drawImage(glow,0,0,w,h)
  if(!paused)schedule()
 }
 function track(e){const rect=canvas.getBoundingClientRect();mouse.x=e.clientX-rect.left;mouse.y=e.clientY-rect.top}
 function release(){mouse.x=mouse.y=-999}
 canvas.onpointermove=canvas.onpointerdown=track
 canvas.onpointerleave=canvas.onpointercancel=canvas.onpointerup=release
 addEventListener('scroll',()=>{scroll=Math.min(1,Math.max(0,-canvas.getBoundingClientRect().top/h));release()},{passive:true})
 document.addEventListener('visibilitychange',schedule)
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(host)
 new ResizeObserver(resize).observe(canvas)
 resize();select(0);setPaused(paused)
}
buildStage()

// Start each portal at the visible project illustration.
function openPortal(card,index){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!modal.animate)return
 const art=card.querySelector('.art')
 const from=art.getBoundingClientRect(),to=modal.getBoundingClientRect()
 const visible=from.bottom>0&&from.top<innerHeight&&!card.hidden
 const dx=visible?from.left+from.width/2-to.left-to.width/2:0
 const dy=visible?from.top+from.height/2-to.top-to.height/2:0
 const timing={duration:610,easing:'cubic-bezier(.22,.75,.22,1)'}
 const cover=document.createElement('div')
 cover.className='portal'
 const illustration=art.cloneNode(true)
 illustration.querySelector('defs').remove()
 illustration.querySelector('rect').remove()
 cover.style.background=projects[index][7]
 cover.append(illustration)
 modal.append(cover)
 modal.animate([
  {transform:'translate('+dx+'px,'+dy+'px) scale(.52)',clipPath:'circle(16% at center)'},
  {transform:'translate(0,0) scale(1)',clipPath:'circle(73% at center)'}
 ],timing)
 illustration.animate([{transform:'scale(.72)'},{transform:'scale(2.6)'}],timing)
 const reveal=cover.animate([{opacity:1,offset:0},{opacity:1,offset:.24},{opacity:0}],timing)
 reveal.onfinish=()=>cover.remove()
}
function renderDemo(body,index){
 const panel=document.createElement('div')
 panel.className='demo'
 body.querySelector('h3').after(panel)
 const slider=(label,min,max,step,value)=>`<label>${label} · <b></b><input type="range" min="${min}" max="${max}" step="${step}" value="${value}"></label>`
 const bar=(name,value,width,gold=false)=>`<div class="barlabel"><span style="color:inherit">${name}</span><b>${value}</b></div><div class="track" aria-hidden="true"><div class="${gold?'gold':''}" style="width:${width}%"></div></div>`
 function setup(title,controls,calculate){
  panel.innerHTML='<small>'+title+'</small>'+controls+'<div class="chart"></div><output></output><div class="note"></div>'
  const fields=[...panel.querySelectorAll('input,select')]
  function update(){
   const [labels,chart,answer,note]=calculate(...fields.map(f=>Number(f.value)))
   fields.forEach((f,i)=>{
    if(f.type==='range'){
     f.previousElementSibling.textContent=labels[i]
     f.setAttribute('aria-valuetext',labels[i])
    }
   })
   panel.querySelector('.chart').innerHTML=chart
   panel.querySelector('output').textContent=answer
   panel.querySelector('.note').textContent=note
  }
  panel.oninput=update
  update()
 }
 if(index===0){
  setup('30-DAY ACTIVATION · PLANNING SCENARIO',slider('Beta users',500,1000,100,800)+slider('Assumed activation rate',0,100,1,55),(users,rate)=>{
   const active=users*rate/100,goal=users*.6,diff=active-goal
   return [[users,rate+'%'],bar('Projected',active+' users',rate)+bar('Proposed target · 60%',goal+' users',60,true),
    diff===0?'Target met':Math.abs(diff)+' users '+(diff<0?'below':'above')+' target',
    'At '+rate+'%, '+active+' of '+users+' beta users would activate within 30 days. These are projections for the proposed referral test.']
  })
 }else if(index===1){
  const money=n=>'₹'+n.toLocaleString('en-IN')
  setup('TRY A SALES SCENARIO · SAMPLE DATA',slider('Orders',10,500,10,100)+slider('Average order value',100,3000,50,500),(q,a)=>
   [[q,money(a)],'','Revenue '+money(q*a),q+' orders × '+money(a)+' per order'])
 }else if(index===2){
  setup('XGBOOST · REPORTED SCORES',slider('Choose a minimum AUC',500,800,1,650),(value)=>{
   const limit=value/1000
   const score=(label,x)=>bar(label,x.toFixed(3)+(x>=limit?' · Pass':' · Below'),100*x,x>=limit)
   return [[limit.toFixed(3)],score('Earlier interviews',.662)+score('Later interviews',.635),
    limit<=.635?'Both scores pass':limit<=.662?'Only the earlier score passes':'Both scores fall short',
    'AUC measures how well the model separates the two groups. It fell by 0.027 on later interviews. The cutoff is yours to experiment with. Both scores stay fixed.']
  })
 }else{
  // Fictional awards in USD millions. Each supplier row can repeat an award ID.
  const rows=[['A1','North',4],['A1','North',4],['A2','North',18],['B1','East',7],['B2','East',9],['B2','East',9],['B3','East',2],['C1','West',14],['C1','West',14],['C2','West',3]]
  setup('MARKET SCREEN · FICTIONAL AWARDS',slider('Maximum award',1,20,1,20)+'<label>Counting method<select><option value="0">Count each contract once</option><option value="1">Repeat award for each supplier</option></select></label>',(cap,repeat)=>{
   const eligible=rows.filter(row=>row[2]<=cap)
   const unique=[...new Map(eligible.map(row=>[row[0],row])).values()]
   const selected=repeat?eligible:unique
   const sum=list=>list.reduce((total,row)=>total+row[2],0)
   const excess=sum(eligible)-sum(unique)
   const totals=['North','East','West'].map(name=>[name,sum(selected.filter(row=>row[1]===name))]).sort((a,b)=>b[1]-a[1])
   const chart=totals.map(([name,total],i)=>bar(name,'$'+total+'M',100*total/Math.max(1,totals[0][1]),i===0)).join('')
   return [['$'+cap+'M'],chart,'$'+sum(selected)+'M '+(repeat?'before deduplication':'in unique awards'),
    unique.length?eligible.length+' supplier rows cover '+unique.length+' distinct contracts. '+(repeat?'Repeated awards inflate this total by $':'Counting each contract once removes $')+excess+'M.':'No awards match. Increase the maximum to $2M or more.']
  })
 }
}
const cards=[...document.querySelectorAll('.card')]
cards.forEach((card,i)=>{
 card.onpointermove=e=>{
  if(e.pointerType!=='mouse')return
  const box=card.getBoundingClientRect()
  card.style.setProperty('--rx',(0.5-(e.clientY-box.top)/box.height)*11+'deg')
  card.style.setProperty('--ry',((e.clientX-box.left)/box.width-.5)*14+'deg')
 }
 card.onpointerleave=()=>{card.style.removeProperty('--rx');card.style.removeProperty('--ry')}
 card.addEventListener('click',()=>{
  const body=$('dialog article')
  renderDemo(body,i)
  const next=(i+1)%cards.length
  body.insertAdjacentHTML('beforeend','<button class="next">Next · '+projects[next][0]+' →</button>')
  $('.next').onclick=()=>{cards[next].click();$('dialog form button').focus()}
 })
})
document.querySelectorAll('.skillset article').forEach((el,i)=>{
 const n=[1,2,3,1,0,1][i]
 if(i===5){
  el.insertAdjacentHTML('beforeend','<button class="jump">See engineering role ↑</button>')
  el.querySelector('button').onclick=()=>{const job=$('#experience details:nth-child(2)');job.open=true;job.querySelector('summary').focus();job.scrollIntoView({block:'center'})}
 }else{
  el.insertAdjacentHTML('beforeend','<button class="jump">Explore '+projects[n][0]+' ↗</button>')
  el.querySelector('button').onclick=()=>cards[n].click()
 }
})
document.body.insertAdjacentHTML('afterbegin','<div id="meter" aria-hidden="true"></div>')
function measure(){ $('#meter').style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')' }
addEventListener('scroll',measure,{passive:true});addEventListener('resize',measure);measure()
