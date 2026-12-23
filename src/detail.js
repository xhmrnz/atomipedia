import * as THREE from 'three'
import {createSpecimen} from './specimen.js'
import {posters} from './posters.js'
import {captionOf} from './captions.js'
import {t} from './i18n.js'
import {elements} from './elements.js'
import {$,$$,icon,category,color,mass,phases,motion,tone} from './shared.js'
const link=(url,label)=>`<a href="${url}" rel="noopener noreferrer" target="_blank" class="link">${label} ${icon('ExternalLink',15)}</a>`
const button=(id,label,ico)=>`<button class="icon" id="${id}" title="${label}" aria-label="${label}">${icon(ico,20)}</button>`
const close=button('close',t('Close','Tutup'),'X')
function open(d){
 if(!d.open)d.showModal()
 $('#close',d).onclick=()=>d.close()
 d.onclick=ev=>{
   if(ev.target!==d)return
   const {left,right,bottom,top}=d.getBoundingClientRect()
   if(ev.clientX<left||ev.clientX>right||ev.clientY<top||ev.clientY>bottom)d.close()
 }
}
const value=(n,unit='')=>n==null?'—':n.toLocaleString(t('en-US','id-ID'),{maximumSignificantDigits:8})+unit
const numMass=e=>String(e.mass).startsWith('[')
function info(e){
 const properties=[
 [numMass(e)?t('Mass number','Nomor massa'):t('Atomic mass','Massa atom'),mass(e)],[t('State (25 °C)','Wujud (25 °C)'),phases[e.phase]],
 [t('Group','Golongan'),e.group??category(e)],[t('Period','Periode'),e.period],
 [t('Melting point','Titik leleh'),value(e.melt,' °C')],[t('Boiling point','Titik didih'),value(e.boil,' °C')],
 [t('Density','Massa jenis'),value(e.density,' g/cm³')],[t('Electronegativity','Elektronegativitas'),value(e.en)],
 [t('Electron configuration','Konfigurasi elektron')+(e.configPredicted?t(' (predicted)',' (prediksi)'):''),e.config],[t('Electrons per shell','Elektron per kulit'),e.shells.join(' · ')]
 ]
 return `<p>${e.description}</p>
 <h3>${t('Uses','Penggunaan')}</h3><p>${e.uses}</p>
 <h3>${t('Physical and atomic properties','Sifat fisik dan atom')}</h3>
 <dl>${properties.map(([name,v])=>`<div><dt>${name}</dt><dd>${v}</dd></div>`).join('')}</dl>
 <p class="fine">${e.note||''} ${numMass(e)?t('The number in square brackets is the mass number of one isotope. ','Angka dalam kurung siku menunjukkan nomor massa salah satu isotop. '):''}${e.phase==='gas'?t('Gas density follows the reference conditions of the source. ','Massa jenis gas mengikuti kondisi acuan sumber. '):''}${t('A dash (—) means the value is not available or does not apply.','Tanda — berarti nilai belum tersedia atau tidak berlaku.')}</p>
 <div class="references">${link(e.url,'Royal Society of Chemistry')}${link('https://pubchem.ncbi.nlm.nih.gov/element/'+e.z,'PubChem')}${link('https://ciaaw.org/'+(numMass(e)?'radioactive-elements.htm':'abridged-atomic-weights.htm'),'CIAAW')}</div>`
}
let renderer
function getRenderer(){
 if(renderer!==undefined)return renderer
 const canvas=document.createElement('canvas')
 const context=canvas.getContext('webgl2',{antialias:true,alpha:true})
 if(!context)return renderer=null
 renderer=new THREE.WebGLRenderer({canvas,context,antialias:true,alpha:true})
 renderer.toneMapping=THREE.ACESFilmicToneMapping
 renderer.toneMappingExposure=1.15
 renderer.setPixelRatio(Math.min(devicePixelRatio,2))
 return renderer
}
function shellView(e){
 const canvas=document.createElement('canvas')
 const ctx=canvas.getContext('2d')
 const c=color(e)
 const tau=2*Math.PI
 function ball(x,y,r,fill){
   ctx.fillStyle=fill;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill()
 }
 return {canvas,caption:t(`Neutral atom · ${e.z} proton${e.z===1?'':'s'} and ${e.z} electron${e.z===1?'':'s'}. ${e.configPredicted?'Predicted shells':'Shells'} ${e.shells.join(' · ')}. The circles only stand for energy levels.`,
   `Atom netral · ${e.z} proton dan ${e.z} elektron. Susunan kulit ${e.configPredicted?'(prediksi) ':''}${e.shells.join(' · ')}. Lingkaran hanya melambangkan tingkat energi.`),
 draw(w,h,t,dx,dy,zoom){
   const dpr=Math.min(2,devicePixelRatio)
   if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
   }
   ctx.resetTransform()
   ctx.clearRect(0,0,canvas.width,canvas.height)
   const s=Math.min(canvas.width,canvas.height)/380*zoom
   ctx.setTransform(s,0,0,s,canvas.width/2,canvas.height/2)
   const g=ctx.createRadialGradient(0,0,10,0,0,65)
   g.addColorStop(0,c+'91');g.addColorStop(1,c+'00')
   ball(0,0,65,g);ball(0,0,29,'#102237')
   ctx.strokeStyle=c;ctx.lineWidth=1.5;ctx.stroke()
   ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='600 26px Space';ctx.fillStyle='#fff'
   ctx.fillText(e.symbol,0,1)
   e.shells.forEach((count,i)=>{
    const r=38+123*(i+1)/e.shells.length
    ctx.beginPath();ctx.arc(0,0,r,0,tau)
    ctx.lineWidth=1;ctx.strokeStyle=c+'79';ctx.stroke()
    for(let j=0;j<count;j++){
      const a=dx+dy+t*(.45/(i+1))+tau*j/count+i*1.1
      const x=r*Math.cos(a),y=r*Math.sin(a)
      ctx.shadowColor=c;ctx.shadowBlur=9
      ball(x,y,e.shells.length<4?5:3.7,i%2?'#b9d2ff':c)
      ctx.shadowBlur=0
    }
   })
 },dispose(){}}
}
function material(e){
 const gl=getRenderer()
 if(!gl){
  const canvas=new Image()
  canvas.src=posters[e.symbol]
  canvas.alt=captionOf(e)
  return {canvas,still:true,caption:captionOf(e)+t(' Shown as a still image because WebGL 2 is not available.',' Gambar statis karena WebGL 2 tidak tersedia.'),
    draw(w,h,t,dx,dy,zoom){canvas.style.scale=zoom},dispose(){}}
 }
 const model=createSpecimen(e,gl)
 const cam=new THREE.PerspectiveCamera(40,1,.1,99)
 cam.position.set(0,0,5.2)
 let width,height
 return {canvas:gl.domElement,caption:model.caption,dispose:model.dispose,draw(w,h,t,dx,dy,zoom){
   if(width!==w||height!==h){
     width=w;height=h
     gl.setSize(w,h,false);cam.aspect=w/h
   }
   cam.zoom=zoom*Math.min(1,cam.aspect)
   cam.updateProjectionMatrix()
   model.object.rotation.set(dy,dx+t*.24,0)
   model.update(t)
   gl.render(model.scene,cam)
 }}
}
export function inspector({saved,toggle,add,inLab,select}){
 const d=$('#detail')
 let view,frame,mode='material',playing,selected
 const stop=()=>{cancelAnimationFrame(frame);view?.dispose();view=null}
 d.onclose=stop
 d.onkeydown=ev=>{
  if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){
   ev.preventDefault()
   change(ev.key==='ArrowLeft'?-1:1)
  }
 }
 function change(by){render(elements[(selected.z-1+by+118)%118])}
 function mount(m){
  stop()
  mode=m
  const e=selected,host=$('#viewer')
  const mat=m==='material'
  view=mat?material(e):shellView(e)
  $('#matter').classList.toggle('on',mat)
  $('#shells').classList.toggle('on',!mat)
  $('#matter').setAttribute('aria-pressed',mat)
  $('#shells').setAttribute('aria-pressed',!mat)
  host.replaceChildren(view.canvas)
  host.classList.toggle('still',!!view.still)
  $('#pause').hidden=!!view.still
  view.canvas.setAttribute('aria-label',view.caption)
  view.canvas.setAttribute('role','img')
  $('#caption').textContent=view.caption
  let time=0,dx=0,dy=0,zoom=1,drag,prev
  function paint(now){
    if(!view||!d.open)return
    frame=requestAnimationFrame(paint)
    if(prev&&now-prev<28)return
    if(playing&&!drag)time+=Math.min(.06,(now-(prev||now))*.001)
    prev=now
    if(host.clientHeight&&host.clientWidth)view.draw(host.clientWidth,host.clientHeight,time,dx,dy,zoom)
  }
  paint(performance.now())
  host.onpointerdown=event=>{
    host.setPointerCapture(event.pointerId)
    drag={x:event.clientX,y:event.clientY,dx,dy}
  }
  host.onpointermove=event=>{
    if(!drag)return
    dx=drag.dx+(event.clientX-drag.x)*.012
    dy=drag.dy+(event.clientY-drag.y)*.012
  }
  host.onpointerup=host.onpointercancel=host.onlostpointercapture=()=>{drag=null}
  $('#closer').onclick=()=>zoom=Math.min(2.5,zoom+.18)
  $('#further').onclick=()=>zoom=Math.max(.55,zoom-.18)
  $('#reset-model').onclick=()=>{dx=dy=time=0;zoom=1}
  const pause=$('#pause')
  function update(){
    pause.innerHTML=icon(playing?'Pause':'Play')
    pause.title=playing?t('Pause animation','Jeda animasi'):t('Play animation','Putar animasi')
    pause.setAttribute('aria-label',pause.title)
  }
  update()
  pause.onclick=()=>{playing=!playing;update()}
 }
 function render(e){
  stop()
  select(e)
  selected=e
  const inMix=inLab(e)
  d.style.setProperty('--c',color(e))
  d.innerHTML=`<div class="detail-grid">
   <section class="model">
    <div class="switch"><button id="matter">${icon('Gem')}${t('3D sample','Materi 3D')}</button><button id="shells">${icon('Atom')}${t('Electrons','Elektron')}</button></div>
    <div id="viewer"></div>
    <div class="viewer-buttons">${button('further',t('Zoom out','Perkecil'),'Minus')}${button('closer',t('Zoom in','Perbesar'),'Plus')}${button('pause',t('Pause animation','Jeda animasi'),'Pause')}${button('reset-model',t('Reset','Atur ulang'),'RotateCcw')}</div>
    <p id="caption" class="fine"></p>
   </section>
   <section class="facts">
    <div class="detail-head">
     <div class="symbol" aria-hidden="true"><small>${e.z}</small>${e.symbol}</div>
     <div><span class="tag">${category(e)}</span><h2 id="detail-title">${e.name}</h2></div>
     ${close}
    </div>
    <div class="reading" tabindex="0" aria-label="${t('About this element','Penjelasan unsur')}">
      <p class="appearance">${e.appearance}</p>${info(e)}
    </div>
   </section>
   <div class="detail-foot">
    <div class="adjacent">${button('prev',t('Previous element','Unsur sebelumnya'),'ChevronLeft')}<span>${e.z} / 118</span>${button('next',t('Next element','Unsur selanjutnya'),'ChevronRight')}</div>
    <div class="actions">${button('save',t('Save element','Simpan unsur'),'Bookmark')}
     <button id="mix" class="btn primary">${icon('FlaskConical')}${inMix?t('Open lab','Buka lab'):t('Add to lab','Tambahkan ke lab')}</button>
    </div>
   </div></div>`
  open(d)
  d.scrollTop=0
  $('#prev').onclick=()=>change(-1)
  $('#next').onclick=()=>change(1)
  $('#matter').onclick=()=>mount('material')
  $('#shells').onclick=()=>mount('shells')
  const b=$('#save')
  function marked(){
    const yes=saved.has(e.z)
    b.setAttribute('aria-pressed',yes)
    b.title=yes?t('Remove from saved','Hapus dari tersimpan'):t('Save element','Simpan unsur')
    b.setAttribute('aria-label',b.title)
    b.innerHTML=icon(yes?'BookmarkCheck':'Bookmark',22)
  }
  marked()
  b.onclick=()=>{toggle(e);marked()}
  $('#mix').onclick=()=>add(e)
  mount(mode)
  tone(330+e.period*32,.05)
 }
 return e=>{mode='material';playing=!motion.matches;render(e)}
}
const guideEnglish=`<h3>Explore the table</h3>
 <p>The small number in the corner is the atomic number. Press <kbd>/</kbd> to search, then Enter to open the result. Choose a colored dot in the legend to filter by category. Rows are periods and columns are groups.</p>
 <p>In the 3D view, drag the sphere or helix to rotate it. Choose an element, then drag its sample to see it from every side. Use the left and right arrow keys to move between elements.</p>
 <h3>Read the models</h3>
 <p>The animated atom beside the table is decorative. Open the Electrons tab to see how many electrons each shell holds in a neutral atom. The positions and paths of the electrons are only illustrations. Each 3D sample shows one form of the material, with approximate color, texture, and size.</p>
 <h3>Temperature map</h3>
 <p>Choose Temperature, then move the slider to see how states change at a pressure of 1 atm. For example, go from 25 to 30 °C and watch gallium. Transition marks the melting, boiling, or sublimation temperature in the reference data. This simple model ignores ionization, side reactions, and heating time. The phosphorus data are for white phosphorus.</p>
 <h3>Try the laboratory</h3>
 <p>Add one or more elements, then observe the mixture. Some scenarios need specific conditions. The catalog describes one possible outcome and does not calculate concentrations, reaction times, or product amounts. The experiments are simulations only. Do not try them in real life.</p>
 <h3>Data and references</h3>
 <p>Atomic masses are rounded. Numbers in [ ] are the mass numbers of selected isotopes. States refer to 25 °C and a pressure of about 1 atm. Densities follow the reference conditions of each source. Some elements are categorized differently in other tables.</p>`
const guideIndonesian=`<h3>Jelajahi tabel</h3>
 <p>Angka kecil di pojok menunjukkan nomor atom. Tekan <kbd>/</kbd> untuk mencari, lalu Enter untuk membuka hasil. Pilih titik warna di legenda untuk menyaring kategori. Baris menunjukkan periode, kolom menunjukkan golongan.</p>
 <p>Pada tampilan 3D, seret bola atau heliks untuk memutar. Pilih unsur, lalu seret sampel untuk melihat berbagai sisi. Gunakan tombol panah kiri dan kanan pada papan ketik untuk berpindah unsur.</p>
 <h3>Baca modelnya</h3>
 <p>Animasi atom di tabel bersifat dekoratif. Buka tab Elektron untuk melihat jumlah elektron setiap kulit pada atom netral. Posisi dan lintasan elektron hanya ilustrasi. Sampel 3D menggambarkan salah satu bentuk materi, dengan warna, tekstur, dan ukuran perkiraan.</p>
 <h3>Peta suhu</h3>
 <p>Pilih Suhu, lalu geser pengatur untuk melihat perubahan wujud pada tekanan 1 atm. Misalnya, naikkan suhu dari 25 ke 30 °C dan perhatikan galium. Transisi menandai suhu leleh, didih, atau sublimasi sesuai angka acuan. Model sederhana ini mengabaikan ionisasi, reaksi samping, dan waktu pemanasan. Data fosfor mengikuti fosfor putih.</p>
 <h3>Coba laboratorium</h3>
 <p>Masukkan satu atau beberapa unsur, lalu amati campurannya. Beberapa skenario memerlukan kondisi khusus. Katalog menjelaskan satu kemungkinan hasil tanpa menghitung kadar, waktu reaksi, atau jumlah produk. Eksperimen hanya untuk simulasi. Jangan mencobanya secara fisik.</p>
 <h3>Data dan referensi</h3>
 <p>Massa atom dibulatkan. Angka dalam [ ] adalah nomor massa isotop pilihan. Wujud mengacu pada suhu 25 °C dan tekanan sekitar 1 atm. Nilai massa jenis mengikuti kondisi acuan sumber. Kategori beberapa unsur bisa berbeda antartabel.</p>`
export function guide(){
 const d=$('#guide')
 d.innerHTML=`<div class="line"><h2 id="guide-title">${t('Atomipedia guide','Panduan Atomipedia')}</h2>${close}</div>
 ${t(guideEnglish,guideIndonesian)}
 <div class="references">
 ${link('https://iupac.org/what-we-do/periodic-table-of-elements/',t('IUPAC · Periodic table','IUPAC · Tabel periodik'))}
 ${link('https://ciaaw.org/abridged-atomic-weights.htm',t('CIAAW · Atomic weights','CIAAW · Bobot atom'))}
 ${link('https://ciaaw.org/radioactive-elements.htm',t('CIAAW · Isotopes','CIAAW · Isotop'))}
 ${link('https://pubchem.ncbi.nlm.nih.gov/periodic-table/',t('PubChem · Element properties','PubChem · Sifat unsur'))}
 ${link('https://periodic-table.rsc.org/',t('RSC · Forms and uses','RSC · Bentuk dan penggunaan'))}
 ${link('https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations',t('OpenStax · Electron configurations','OpenStax · Konfigurasi elektron'))}
 ${link('https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory',t('OpenStax · Activation energy','OpenStax · Energi aktivasi'))}
 ${link('https://openstax.org/books/chemistry-2e/pages/10-4-phase-diagrams',t('OpenStax · Phase diagrams','OpenStax · Diagram fase'))}
 </div>`
 open(d)
 d.scrollTop=0
}
