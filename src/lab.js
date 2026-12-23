import {$,$$,icon,color,matches,choice,tone,phases,total,best} from './shared.js'
import {t} from './i18n.js'
import {elements} from './elements.js'
import {reactions,simulate} from './reactions.js'
import {vessel} from './vessel.js'
export function laboratory(showDetail){
 const root=$('#lab')
 const byCode=Object.fromEntries(elements.map(e=>[e.symbol,e]))
 root.innerHTML=`<div class="toolbar">
 <div class="heading"><h1>${t('Laboratory','Laboratorium')}</h1><span class="count">${t('Simulation','Simulasi')}</span></div>
 <button id="catalog" class="btn">${icon('BookOpen')}${t('Experiment catalog','Katalog eksperimen')}</button></div>
 <div class="lab-layout">
   <div class="panel rack">
     <div class="line"><h3>${t('Choose elements','Pilih unsur')}</h3><span class="fine">${total(118)}</span></div>
     <label class="search">${icon('Search')}<input id="find" type="search" autocomplete="off" aria-label="${t('Search materials','Cari bahan')}" placeholder="${t('Search elements...','Cari unsur...')}"></label>
     <div id="inventory"></div>
   </div>
   <div class="panel chamber">
     <div class="line"><h3>${t('Reaction vessel','Wadah eksperimen')}</h3><button class="link" id="clear">${icon('RotateCcw',16)}${t('Clear','Kosongkan')}</button></div>
     <div id="vessel" aria-hidden="true"></div>
     <div id="ingredients"></div>
     <button class="btn primary" id="observe">${icon('Play')}${t('Observe mixture','Amati campuran')}</button>
   </div>
   <div class="panel outcome">
     <h3>${icon('Eye',21)}${t('Observation','Pengamatan')}</h3>
     <div id="reading" aria-live="polite"></div>
   </div>
 </div>
 <div class="lab-examples"><h3>${t('Try a combination','Coba kombinasi')}</h3><div class="examples"></div></div>
 <div class="safe fine">${icon('Info',17)}<span>${t('Simulation only. Colors, particle counts, and volumes are illustrative. The vessel does not represent real equipment. Do not try these experiments in real life.','Hanya untuk simulasi. Warna, jumlah partikel, dan volume bersifat ilustratif. Wadah ini tidak mewakili alat nyata. Jangan mencoba eksperimen ini secara fisik.')}</span></div>
 <dialog id="recipes" class="panel" aria-labelledby="recipesTitle">
  <div class="line"><h2 id="recipesTitle">${t('Experiment catalog','Katalog eksperimen')}</h2><button id="dismiss" class="icon" aria-label="${t('Close','Tutup')}">${icon('X',21)}</button></div>
  <label class="search">${icon('Search')}<input id="lookup" type="search" placeholder="${t('Search by title or elements...','Cari judul atau kombinasi unsur...')}" aria-label="${t('Search experiments','Cari eksperimen')}"></label>
  <div id="library"></div>
 </dialog>`
 let contents=[]
 const jar=vessel($('#vessel'))
 const find=$('#find'),list=$('#inventory'),observe=$('#observe'),out=$('#reading'),recipes=$('#recipes')
 const has=e=>contents.includes(e)
 function add(e){
   if(!has(e))contents.push(e)
   update()
 }
 function remove(e){contents=contents.filter(el=>el!==e);update()}
 function inventory(){
   const items=elements.filter(e=>matches(e,find.value))
   const first=find.value.trim()&&best(items,find.value)
   if(first)items.sort((a,b)=>Number(b===first)-Number(a===first))
   $('.rack .fine').textContent=total(items.length)
   list.innerHTML=items.map(e=>`<button class="choice" data-z="${e.z}" aria-pressed="${has(e)}" title="${has(e)?t('Remove','Keluarkan'):t('Add','Masukkan')} ${e.name}">${choice(e)}${icon(has(e)?'Check':'Plus',17)}</button>`).join('')||`<p class="fine">${t('No elements found.','Unsur tidak ditemukan.')}</p>`
   for(const b of $$('.choice',list)){
    const e=elements[b.dataset.z-1]
    b.onclick=()=>{has(e)?remove(e):add(e);tone(310+35*e.period,.06)}
   }
 }
 find.oninput=()=>{inventory();list.scrollTop=0}
 find.onkeydown=ev=>{if(ev.key==='Enter')$('.choice',list)?.click()}
 function update(){
   inventory()
   $('#lab-badge').hidden=!contents.length
   $('#lab-badge').textContent=contents.length
   $('#clear').disabled=observe.disabled=!contents.length
   $('#ingredients').innerHTML=contents.length?contents.map(e=>`<button style="--c:${color(e)}" title="${t('Remove','Keluarkan')} ${e.name}" aria-label="${t('Remove','Keluarkan')} ${e.name}">${e.symbol} ${icon('X',14)}</button>`).join(''):`<span class="fine">${t('No elements in the vessel yet','Belum ada unsur di dalam wadah')}</span>`
   $$('#ingredients button').forEach((b,i)=>b.onclick=()=>remove(contents[i]))
   observe.innerHTML=icon('Play')+(contents.length===1?t('Observe element','Amati unsur'):t('Observe mixture','Amati campuran'))
   jar.set(contents,null)
   out.innerHTML=contents.length?
     `<h2>${contents.map(e=>e.symbol).join(' + ')}</h2>
      <p>${t('Elements in the vessel','Unsur di dalam wadah')}</p>
      ${contents.map((e,i)=>`<button class="choice" data-i="${i}">${choice(e)}<small>${phases[e.phase]}</small></button>`).join('')}`:
     `<div class="empty"><span class="halo">${icon('FlaskConical',34)}</span><h3>${t('Ready to experiment?','Siap bereksperimen?')}</h3>
      <p>${t('Choose one or more elements, then see what happens here.','Pilih satu atau beberapa unsur, lalu amati hasilnya di sini.')}</p>
      <button id="try" class="btn">${icon('Sparkles')} ${t('Try','Coba')} H + O</button></div>`
   if(!contents.length)$('#try').onclick=()=>load(reactions[0])
   $$('.choice',out).forEach(b=>b.onclick=()=>showDetail(contents[b.dataset.i]))
 }
 function run(activated=false){
   if(!contents.length)return
   const result=simulate(contents.map(e=>e.symbol),activated)
   jar.set(contents,result)
   const pending=result.status==='pending'
   const label={pending:t('Starting conditions','Kondisi awal'),inert:t('Mixture','Campuran'),unknown:t('Not in the catalog','Di luar katalog'),reaction:t('Simulated result','Hasil simulasi'),single:t('Single element','Unsur tunggal')}[result.status]
   out.innerHTML=`<div class="result">
    <span class="tag">${label}</span>
    <h2>${pending?contents.map(e=>e.symbol).join(' + '):result.title}</h2>
    ${result.equation?`<div class="equation">${result.equation}</div>`:''}
    <p class="observe">${result.observation}</p>
    ${result.condition?`<p class="condition">${icon(pending?'Zap':'Info',17)}<span><b>${pending?t('Simulated conditions','Kondisi simulasi'):t('Conditions','Kondisi')}</b>${result.condition}</span></p>`:''}
    <p>${result.explanation}</p>
    ${pending?`<button id="activate" class="btn primary">${icon('Zap')}${t('Simulate conditions','Simulasikan kondisi')}</button>`:''}
    ${result.source?`<a class="link" href="${result.source}" target="_blank" rel="noopener noreferrer">${t('Scientific reference','Referensi ilmiah')} ${icon('ExternalLink',15)}</a>`:''}
   </div>`
   if(pending)$('#activate').onclick=()=>run(true)
   if(result.status==='reaction'){tone(530);tone(661,.15);tone(792,.32)}
   observe.innerHTML=icon('RotateCcw')+t('Observe again','Amati ulang')
   if(innerWidth<=1020 || innerHeight<=540) $('.outcome').scrollIntoView({block:'nearest'})
 }
 observe.onclick=()=>run()
 $('#clear').onclick=()=>{contents=[];find.value='';update()}
 function load(item){
   contents=item.symbols.map(k=>byCode[k])
   find.value=''
   if(recipes.open)recipes.close()
   update()
   $('.chamber').scrollIntoView({block:'nearest'})
 }
 function library(){
   const q=$('#lookup').value.toLowerCase().trim()
   const items=reactions.filter(item=>item.title.toLowerCase().includes(q)||item.symbols.join(' + ').toLowerCase().includes(q)||item.symbols.some(s=>matches(byCode[s],q)))
   $('#library').innerHTML=items.map(item=>`<button class="recipe"><span>${item.title}</span><b>${item.symbols.join(' + ')}</b></button>`).join('')||`<p>${t('No experiments found.','Eksperimen tidak ditemukan.')}</p>`
   $$('.recipe').forEach((b,i)=>b.onclick=()=>load(items[i]))
 }
 $('#catalog').onclick=()=>{$('#lookup').value='';library();recipes.showModal();recipes.scrollTop=0}
 $('#dismiss').onclick=()=>recipes.close()
 $('#lookup').oninput=library
 $('.examples').innerHTML=reactions.slice(0,8).map(item=>`<button class="btn" title="${item.title}">${item.symbols.map(s=>`<span style="color:${color(byCode[s])}">${s}</span>`).join(' + ')}</button>`).join('')
 $$('.examples .btn').forEach((b,i)=>b.onclick=()=>load(reactions[i]))
 update()
 return {add,has,symbols:()=>contents.map(e=>e.symbol),fill(symbols){contents=symbols.map(k=>byCode[k]).filter(Boolean);update()}}
}
