import {$,$$,icon,categories,phases,category,color,mass,tile,matches,tone,toast,toggleAudio,motion,total,best} from './shared.js'
import {lang,t,switchLanguage,takeState,localizePage} from './i18n.js'
import {page} from './page.id.js'
import {elements} from './elements.js'
import {sky, orbitArt} from './cosmos.js'
import {universe} from './universe.js'
import {laboratory} from './lab.js'
import {inspector,guide} from './detail.js'
import {phaseAt,phaseColors} from './phase.js'
import {setupOrientation} from './orientation.js'
localizePage(page)
$$('[data-i]').forEach(node=>node.outerHTML=icon(node.dataset.i,20))
sky($('#space'))
const saved=new Set()
try{for(const id of JSON.parse(localStorage.getItem('atomipedia-saved')||localStorage.getItem('atomika-saved')||'[]'))if(elements[id-1])saved.add(id)}catch{}
let section, chosen=elements[5], view='2d', galaxy, preview, timer, phase='', cat='', period='', results=elements
const grid=$('#grid'),query=$('#query'),filter=$('#filter'),menu=$('#filter-menu')
let temperature=null
const state=e=>phaseAt(e,temperature)
const tint=e=>temperature===null?color(e):phaseColors[state(e)]
const lab=laboratory(showDetail)
const detail=inspector({
 saved,
 select:e=>{if(results.includes(e))peek(e)},
 toggle(e){
  const add=!saved.has(e.z)
  if(add)saved.add(e.z)
  else saved.delete(e.z)
  try{ localStorage.setItem('atomipedia-saved',JSON.stringify([...saved])) }
  catch{toast(t('Saved elements only last for this session.','Koleksi hanya tersedia selama sesi ini.'))}
  fillSaved()
 },
 add(e){
  if(!lab.has(e))lab.add(e)
  $('#detail').close()
  navigate('#lab')
 },
 inLab:e=>lab.has(e)
})
function showDetail(e){
 clearTimeout(timer)
 detail(e)
}
function fillSaved(){
 const list=[...saved].map(id=>elements[id-1]).reverse()
 $('#koleksi').innerHTML=`<div class="toolbar"><div class="heading"><h1>${t('Saved','Tersimpan')}</h1><span class="count">${total(list.length)}</span></div></div>
 ${list.length?`<div class="saved-grid">${list.map(e=>`<button class="saved panel" style="--c:${color(e)}" data-z="${e.z}"><span class="saved-icon">${icon('Bookmark',20)}</span><div class="meta">${e.z} &nbsp;·&nbsp; ${category(e)}</div><strong>${e.symbol}</strong><h2>${e.name}</h2><span>${mass(e)} &nbsp;·&nbsp; ${phases[e.phase]}</span></button>`).join('')}</div>`:
 `<div class="empty"><span class="halo">${icon('Bookmark',38)}</span><h2>${t('No saved elements yet','Belum ada unsur tersimpan')}</h2><p>${t('Tap the bookmark in an element’s details to keep it on this device.','Tekan ikon penanda di detail unsur untuk menyimpannya di perangkat ini.')}</p><a href="#tabel" class="btn primary">${t('Explore elements','Jelajahi unsur')}</a></div>`}`
 $$('.saved').forEach(b=>b.onclick=()=>showDetail(elements[b.dataset.z-1]))
}
function route(){
 const id=location.hash.slice(1)
 section=['lab','koleksi'].includes(id)?id:'tabel'
 for(const a of $$('nav a')){
   const active=a.hash==='#'+section
   $(a.hash).hidden=!active
   if(active)a.setAttribute('aria-current','page')
   else a.removeAttribute('aria-current')
 }
 if(section==='koleksi')fillSaved()
 if(section==='tabel'&&view==='3d')galaxy.start()
 else galaxy?.stop()
 closeMenu()
 window.scrollTo(0,0)
}
addEventListener('hashchange',route)
function navigate(hash){
 if(location.hash!==hash)history.pushState(null,'',hash)
 route()
}
for(const a of $$('header a'))a.addEventListener('click',ev=>{
 if(ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return
 ev.preventDefault()
 navigate(a.hash)
})
$('#sound').onclick=toggleAudio
$('#help').onclick=guide
const full=$('#full')
if(!document.fullscreenEnabled)full.hidden=true
full.onclick=async()=>{
 try{
  if(document.fullscreenElement)await document.exitFullscreen()
  else await document.documentElement.requestFullscreen()
 }catch{toast(t('Full screen is not available in this browser.','Layar penuh tidak tersedia di peramban ini.'))}
}
document.onfullscreenchange=()=>{
 full.innerHTML=icon(document.fullscreenElement?'Minimize':'Maximize',20)
 full.title=document.fullscreenElement?t('Exit full screen','Keluar dari layar penuh'):t('Full screen','Layar penuh')
 full.setAttribute('aria-label',full.title)
}
document.addEventListener('click',e=>{
 if(e.target.closest('button,nav a')&&!e.target.closest('#sound'))tone(422,0,.019)
 if(!e.target.closest('.filter-holder'))closeMenu()
})
function peek(e){
 if(!e||chosen===e&&preview)return
 chosen=e
 const el=$('#feature')
 el.setAttribute('aria-label',t('Open details for ','Buka detail ')+e.name)
 el.style.setProperty('--c',tint(e))
 $('#feature-text').innerHTML=`<span class="feature-name">${e.name} <span class="tag">${temperature===null?category(e):phases[state(e)]}</span></span>
 <span class="stats">
  <span>${String(e.mass).startsWith('[')?t('Mass number','Nomor massa'):t('Atomic mass','Massa atom')}<b>${mass(e)}</b></span>
  <span>${t('Atomic number','Nomor atom')}<b>${e.z}</b></span>
  <span>${temperature===null?t('State','Wujud'):t('Temperature','Suhu')}<b id="focus-phase">${temperature===null?phases[state(e)]:temperature+' °C'}</b></span>
 </span>`
 if(!motion.matches)$('#feature-text').animate([{opacity:.55,transform:'translateY(2px)'},{opacity:1,transform:'none'}],{duration:200})
 $('.element.active',grid)?.classList.remove('active')
 $('#z'+e.z)?.classList.add('active')
 preview?.(e)
}
function label(text,col,row,cl='axis'){
 grid.insertAdjacentHTML('beforeend',`<span class="${cl}" style="grid-column:${col};grid-row:${row}">${text}</span>`)
}
for(let i=1;i<=18;i++)label(i,i+1,1,'axis group')
for(let i=1;i<=7;i++)label(i,1,i+1,'axis period')
for(const [i,k] of ['lanthanide','actinide'].entries()){
 const str=i?'89–103':'57–71'
 label(`<button title="${t('Highlight','Sorot')} ${categories[k][0]}" data-cat="${k}" style="--c:${categories[k][1]}">${str}<small>${i?'**':'*'}</small></button>`,4,i+7,'series')
 label(`<span style="--c:${categories[k][1]}"><span class="full-series">${i?'**':'*'} &nbsp;${categories[k][0]}</span><span class="short-series">${i?'Ac–Lr':'La–Lu'}</span></span>`,'2/5',10+i,'series-label')
}
for(const e of elements){
 const b=document.createElement('button')
 b.id='z'+e.z;b.className='element'
 const f=!e.group,col=f?5+(e.z-(e.z>80?89:57)):e.group+1,row=f?e.period+4:e.period+1
 b.style.cssText=`grid-column:${col}; grid-row:${row};--c:${color(e)};--i:${col+row}`
 b.setAttribute('aria-label',e.z+' '+e.name+', '+category(e))
 b.innerHTML=tile(e)
 b.onpointerenter=ev=>{
  if(ev.pointerType!=='mouse'||b.classList.contains('dim'))return
  clearTimeout(timer)
  timer=setTimeout(()=>peek(e),92)
 }
 b.onpointerleave=()=>clearTimeout(timer)
 b.onfocus=()=>{if(b.matches(':focus-visible'))peek(e)}
 b.onclick=()=>showDetail(e)
 grid.append(b)
}
peek(chosen)
preview=orbitArt($('#atom'),chosen)
$('#feature').onclick=()=>showDetail(chosen)
$('#expand').onclick=()=>{
 const larger=$('#plane').classList.toggle('expanded')
 $('#expand').setAttribute('aria-pressed',larger)
 $('#expand').innerHTML=icon(larger?'Minimize':'Maximize',16)+(larger?t('Compact table','Ringkas tabel'):t('Enlarge table','Perbesar tabel'))
 if(larger)$('#z'+chosen.z).scrollIntoView({inline:'center',block:'nearest'})
}
$('#legend').innerHTML=Object.entries(categories).map(([k,[name,c]])=>`<button style="--c:${c}" data-cat="${k}" aria-pressed="false"><span></span>${name}</button>`).join('')
const filterOptions=(name,obj)=>Object.entries(obj).map(([key,text])=>`<button data-${name}="${key}" aria-pressed="false">${text}</button>`).join('')
menu.innerHTML=`<div class="line"><h3>${t('Filter elements','Filter unsur')}</h3><button class="link" id="reset">${t('Reset','Atur ulang')}</button></div>
 <h4 id="phase-title">${t('State at','Wujud pada')} 25 °C</h4><div class="chips">${filterOptions('phase',phases)}</div>
 <h4>${t('Period','Periode')}</h4><div class="chips periods">${filterOptions('period',[1,2,3,4,5,6,7].reduce((o,i)=>({...o,[i]:i}),{}))}</div>
 <h4>${t('Category','Kategori')}</h4><div class="chips">${filterOptions('cat',Object.fromEntries(Object.entries(categories).map(([k,v])=>[k,v[0]])))}</div>
 <button class="btn primary" id="done">${t('Show elements','Tampilkan unsur')}</button>`
function showClimate(){
 const enabled=temperature!==null
 $('#climate').hidden=!enabled
 $('#legend').hidden=enabled
 $('#heat').setAttribute('aria-pressed',enabled)
 $('#phase-title').textContent=t('State at ','Wujud pada ')+(temperature??25)+' °C'
 $('[data-phase="transition"]',menu).hidden=!enabled
 const counts=Object.fromEntries(Object.keys(phases).map(k=>[k,0]))
 for(const e of elements){
   const b=$('#z'+e.z),p=state(e)
   counts[p]++
   b.style.setProperty('--c',tint(e))
   b.setAttribute('aria-label',[e.z,e.name,category(e),phases[p]].join(', '))
 }
 galaxy?.tint(tint)
 if(enabled){
   $('.phase-key').innerHTML=Object.entries(phaseColors).map(([p,c])=>`<span style="--c:${c}">${phases[p]} <b>${counts[p]}</b></span>`).join('')
   $('#degrees').value=$('#temp-range').value=temperature
   $('#temp-range').setAttribute('aria-valuetext',temperature+t(' degrees Celsius',' derajat Celsius'))
 }
 $('#feature').style.setProperty('--c',tint(chosen))
 $('#feature .tag').textContent=enabled?phases[state(chosen)]:category(chosen)
 $('#focus-phase').parentNode.firstChild.nodeValue=enabled?t('Temperature','Suhu'):t('State','Wujud')
 $('#focus-phase').textContent=enabled?temperature+' °C':phases[state(chosen)]
 if(!enabled&&phase==='transition')phase=''
 apply()
}
$('#heat').onclick=()=>{temperature=temperature===null?25:null;showClimate()}
$('#heat-close').onclick=()=>$('#heat').click()
$('#room').onclick=()=>{temperature=25;showClimate()}
$('#temp-range').oninput=ev=>{temperature=Number(ev.target.value);showClimate()}
$('#degrees').onchange=ev=>{
 temperature=Math.min(4000,Math.max(-273,Math.round(ev.target.valueAsNumber||0)))
 showClimate()
}
$('#degrees').onkeydown=ev=>{if(ev.key==='Enter')ev.target.blur()}
$('[data-phase="transition"]',menu).hidden=true
function apply(){
 const q=query.value.trim().toLowerCase()
 results=elements.filter(e=>(!cat||e.category===cat)&&(!phase||state(e)===phase)&&(!period||e.period===+period)&&matches(e,q))
 const ids=new Set(results.map(e=>e.z))
 for(const e of elements){
  const b=$('#z'+e.z)
  b.classList.toggle('dim',!ids.has(e.z))
  b.disabled=!ids.has(e.z)
 }
 const match=best(results,q)
 if(match&&(q||!ids.has(chosen.z)))peek(match)
 galaxy?.filter(ids,chosen.z)
 $('#feature').hidden=!match
 $('#total').textContent=total(results.length)
 query.parentNode.classList.toggle('typing',!!query.value)
 for(const [key,selected] of Object.entries({phase,cat,period})){
  for(const b of $$('[data-'+key+']'))b.setAttribute('aria-pressed',selected===b.dataset[key])
 }
 const active=$('#activeFilters')
 active.hidden=!(cat||phase||period||!match)
 filter.classList.toggle('selected',!!(cat||phase||period))
 active.innerHTML=(!match?t('No matching elements. ','Tidak ada unsur yang cocok. '):[categories[cat]?.[0],phases[phase],period?t('Period ','Periode ')+period:''].filter(Boolean).join(' · '))+'<button class="link">'+t('Clear filters','Hapus filter')+' '+icon('X',16)+'</button>'
 $('button',active).onclick=reset
 $('#done').textContent=t('Show ','Tampilkan ')+total(results.length)
}
function reset(){cat=phase=period=query.value='';apply();closeMenu()}
for(const b of $$('[data-cat]'))b.onclick=()=>{cat=cat===b.dataset.cat?'':b.dataset.cat;apply()}
for(const b of $$('[data-phase]'))b.onclick=()=>{phase=phase===b.dataset.phase?'':b.dataset.phase;apply()}
for(const b of $$('[data-period]'))b.onclick=()=>{period=period===b.dataset.period?'':b.dataset.period;apply()}
function closeMenu(){filter.setAttribute('aria-expanded','false');menu.hidden=true}
filter.onclick=()=>{menu.hidden=!menu.hidden;filter.setAttribute('aria-expanded',!menu.hidden)}
$('#reset').onclick=reset
$('#done').onclick=closeMenu
query.oninput=apply
query.onkeydown=ev=>{
 if(ev.key==='Enter'&&results.length)showDetail(chosen)
 if(ev.key==='Escape'){query.value='';query.blur();apply()}
}
document.addEventListener('keydown',ev=>{
 if($('dialog[open]'))return
 if(ev.key==='Escape'&&!menu.hidden){closeMenu();filter.focus()}
 if(ev.key==='/'&&!ev.ctrlKey&&!ev.metaKey&&ev.target.tagName!=='INPUT'&&section==='tabel'){
   ev.preventDefault();query.focus()
 }
})
for(const b of $$('[data-view]'))b.onclick=()=>{
 view=b.dataset.view
 for(const item of $$('[data-view]')){
  item.classList.toggle('on',item===b)
  item.setAttribute('aria-pressed',item===b)
 }
 $('#plane').hidden=view!=='2d'
 $('#universe').hidden=view==='2d'
 if(view==='3d'){
   galaxy??=universe(showDetail,peek)
   galaxy.tint(tint)
   apply()
   galaxy.start()
 }else galaxy?.stop()
}
route()
const language=$('#lang'), restored=takeState()
language.innerHTML=['en','id'].map(code=>`<span${code===lang?' class="on"':''}>${code.toUpperCase()}</span>`).join('/')
language.title=t('Ganti ke bahasa Indonesia','Switch to English')
language.lang=t('id','en')
language.setAttribute('aria-label',language.title)
language.onclick=()=>switchLanguage({view,temperature,cat,phase,period,query:query.value,z:chosen.z,lab:lab.symbols()})
if(restored){
 lab.fill(restored.lab)
;({cat,phase,period,temperature}=restored)
 query.value=restored.query
 showClimate()
 if(results.includes(elements[restored.z-1]))peek(elements[restored.z-1])
 if(restored.view==='3d')$('[data-view="3d"]').click()
}
setupOrientation(!!restored)

