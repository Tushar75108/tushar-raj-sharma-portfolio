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
card.onclick=()=>{
$('dialog article').innerHTML=`<small>${field} · 2026</small><h2 id="title">${name}</h2><h3>${question}</h3><p>${method}</p><h3>${heading}</h3><p>${result}</p><strong>${tools}</strong>`
modal.showModal(); modal.scrollTop=0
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

