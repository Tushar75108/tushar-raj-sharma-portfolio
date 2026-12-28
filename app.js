const $=s=>document.querySelector(s)
const projects=[
['FirstCover','Product','Health insurance','What would make a health plan useful between hospital visits?','I paired hospital cover with everyday teleconsultations and mapped a 20-week rollout. I used MoSCoW prioritization to define what the first release needed, including acceptance criteria for buying a plan, issuing a policy and starting a claim.','Proposed test','I proposed a referral experiment with 500–1,000 beta users. The target was 60% activation within 30 days.','MVP scoping · Roadmapping · Experiment design','#b6d6ff','<path fill="white" d="M0-104Q45-73 90-70V-12Q90 62 0 106Q-90 62-90-12V-70Q-45-73 0-104Z"/><path fill="#ffda30" d="M-17-52H17V-18H51V16H17V50H-17V16H-51V-18H-17Z"/>'],
['ShopEase Orders','Analytics','Retail dashboard','Did revenue change because more orders came in, or because each order was worth more?','I built an interactive dashboard that separates order volume from average order value. Breaking revenue into those two measures makes it easier to trace a change in sales.','Using the dashboard','Filters let users compare periods and customer segments, then check which product categories led sales in each group.','Python · Pandas · Streamlit · Plotly','#ffdb52','<rect x="-134" y="-89" width="268" height="178" rx="14" fill="white"/><path d="M-134-55H134M-116-72h7m8 0h7m8 0h7"/><path fill="#b6d6ff" d="M-99 59V13h30v46ZM-43 59v-78h30v78ZM13 59V4h30v55ZM69 59V-35h30v94Z"/>'],
['Consumer Sentiment','Analytics','Consumer research','How does perceived financial health relate to buying sentiment?','I analyzed 17,652 interviews. Negative buying sentiment differed by 19.2 percentage points between consumers who felt financially worse off and those who felt better off.','Testing on later interviews','I compared six models. XGBoost’s AUC dropped from 0.662 to 0.635 on later interviews, showing why a model needs testing on newer data.','Python · K-Means · PCA · XGBoost','#ffb7a1','<circle cx="-54" cy="-19" r="79" fill="white"/><path d="M-82-47v21m56-21v21M-92 13Q-54-16-16 13"/><circle cx="56" cy="21" r="79" fill="#ffda30"/><path d="M28-7v21M84-7v21M18 38Q56 90 94 38"/>'],
['ProcureIQ','Analytics','Market research','Which markets should an Indian contractor explore for contracts worth $1–20 million?','Working with a team at FORE, I screened 13,160 World Bank contracts. We needed to size each market without counting a contract multiple times when it involved several suppliers.','Market shortlist','I reconciled 14,331 supplier allocations to avoid double counting. Our team shortlisted 30 markets for the contractor.','Python · MongoDB Atlas · Atlas Charts','#b7dfbc','<rect x="-98" y="-95" width="155" height="190" rx="9" fill="white"/><path d="M-74-61h99m-99 32h99M-74 3h47m-47 32h47"/><path d="M67 47l54 54" stroke-width="24"/><circle cx="38" cy="14" r="59" fill="#ffda30"/><path d="M8 13l20 20 39-41" stroke-width="8"/>']]
const modal=$('dialog')
projects.forEach(([name,type,field,question,method,heading,result,tools,bg,art],i)=>{
const card=document.createElement('button')
card.className='card'
card.dataset.type=type
card.innerHTML=`<svg class="art" aria-hidden="true" viewBox="0 0 550 300" style="background:${bg}"><defs><pattern id="g${i}" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M0 28V0H28" fill="none" stroke="#181816" opacity=".22"/></pattern></defs><rect width="550" height="300" fill="url(#g${i})"/><g transform="translate(275 150) rotate(-8)" stroke="#181816" stroke-width="4" fill="none" style="filter:drop-shadow(7px 9px #181816)">${art}</g></svg><small>${type.toUpperCase()} / ${field.toUpperCase()}</small><h3>${name}</h3><p>${question}</p>`
card.insertAdjacentHTML('beforeend','<span class="try">'+['Plan a beta test','Simulate revenue','Compare model scores','Screen contracts'][i]+' →</span>')
card.onclick=()=>{
$('dialog article').innerHTML=`<small>${field} · 2026</small><h2 id="title">${name}</h2><h3>${question}</h3><p>${method}</p><h3>${heading}</h3><p>${result}</p><strong>${tools}</strong>`
if(!modal.open)modal.showModal()
modal.scrollTop=0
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


// Interactive point cloud. All shapes use the same points for continuous transitions.
function buildStage(){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const stage=document.createElement('div')
 stage.className='stage'
 stage.innerHTML='<canvas aria-label="Interactive particle sculpture. Drag horizontally to rotate."></canvas><div class="controls"><button aria-pressed="true">Knot</button><button aria-pressed="false">Globe</button><button aria-pressed="false">Wave</button><button aria-label="Pause animation">Ⅱ</button></div>'
 const canvas=stage.querySelector('canvas'),ctx=canvas.getContext('2d')
 if(!ctx)return
 $('.hero img').replaceWith(stage)
 const buttons=[...stage.querySelectorAll('button')],pause=buttons.pop()
 const {sin,cos,PI}=Math,tau=2*PI
 const points=[],rows=132,cols=32
 for(let j=0;j<rows;j++){
  const u=j/rows,t=u*tau
  for(let i=0;i<cols;i++){
   const v=i/cols,a=v*tau,b=(.5-(i+.5)/cols)*PI
   const r=.56+.245*cos(3*t)+.145*cos(a)
   const knot=[r*cos(2*t),r*sin(2*t),.31*sin(3*t)+.145*sin(a)]
   const globe=[.77*cos(b)*cos(t),.77*sin(b),.77*cos(b)*sin(t)]
   const wave=[(u-.5)*1.8,(v-.5)*1.08,(v-.5)*.8]
   points.push({shapes:[knot,globe,wave],p:knot.slice(),t,a,i,j})
  }
 }
 let mode=0,stopped=reduced.matches,visible=true,frame=0,last=0,time=0,yaw=0,pitch=.38,drag=null,transition=0
 const palette=Array.from({length:64},(_,i)=>{
  const k=i/63
  return 'rgb('+Math.round(88+167*k)+','+Math.round(183+47*k)+','+Math.round(255-190*k)+')'
 })
 function draw(now){
  frame=0
  const dt=Math.min(.05,(now-last)/1000);last=now
  if(!stopped&&!drag)time+=dt
  const size=canvas.width,scale=size*.456
  ctx.clearRect(0,0,size,size)
  const angle=yaw+(mode===2?.22*sin(time*.45):time*.31),c=cos(angle),s=sin(angle),h=pitch+.14*sin(time*.55),ch=cos(h),sh=sin(h)
  const mix=reduced.matches?1:1-Math.exp(-dt*6)
  ctx.globalCompositeOperation='lighter'
  for(const {shapes,p,t,a,i,j} of points){
   const target=shapes[mode]
   for(let d=0;d<3;d++)p[d]+=(target[d]-p[d])*mix
   const wave=mode===2?.19*sin(t*1.6+a*.7+time*1.8)+.11*cos(a+time):0
   const x=p[0]*c+p[2]*s,z=p[2]*c-p[0]*s,y=p[1]*ch-z*sh+wave,depth=p[1]*sh+z*ch
   const k=scale/(1-depth*.24),px=size*.5+x*k,py=size*.5+y*k
   const color=Math.round(31.5+31.5*sin(t+time*.37+.48*cos(a)))
   const radius=k*(.0038+.0023*(depth+1))
   ctx.fillStyle=palette[color]
   ctx.globalAlpha=Math.min(.95,.56+depth*.45)
   ctx.fillRect(px-radius,py-radius,2*radius,2*radius)
   if((j+i)%4===0){
    ctx.globalAlpha=.045
    ctx.fillRect(px-3*radius,py-3*radius,6*radius,6*radius)
   }
  }
  if(visible&&(!stopped||now<transition))schedule()
 }
 function schedule(){if(!frame&&visible)frame=requestAnimationFrame(draw)}
 function sync(){
  pause.textContent=stopped?'▶':'Ⅱ'
  pause.setAttribute('aria-label',stopped?'Play animation':'Pause animation')
  schedule()
 }
 pause.onclick=()=>{stopped=!stopped;sync()}
 reduced.onchange=()=>{stopped=reduced.matches;sync()}
 buttons.forEach((button,n)=>button.onclick=()=>{
  mode=n;yaw=0;pitch=n===2?.6:.38
  buttons.forEach((el,i)=>el.setAttribute('aria-pressed',i===n))
  transition=reduced.matches?0:performance.now()+1200;schedule()
 })
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]}
 canvas.onpointermove=e=>{if(drag){yaw=drag[2]+(e.clientX-drag[0])*.012;pitch=drag[3]+(e.clientY-drag[1])*.009;schedule()}}
 canvas.onlostpointercapture=()=>drag=null
 new ResizeObserver(()=>{canvas.width=canvas.height=Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2));schedule()}).observe(canvas)
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(canvas)
 sync()
}
buildStage()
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
