import {$} from './shared.js'
import {t} from './i18n.js'

export function setupOrientation(alreadyAsked=false){
 const dialog=$('#orientation'), button=$('#use-landscape'), tip=$('#orientation-tip')
 const portrait=matchMedia('(orientation: portrait) and (max-width: 1024px) and (any-pointer: coarse), (orientation: portrait) and (max-width: 560px) and (hover: none)')
 const compact=matchMedia('(max-width: 950px)')
 const landscape=matchMedia('(orientation: landscape)')
 const lockable=typeof screen.orientation?.lock==='function'
 let asked=alreadyAsked, locked=false, entered=false
 const manual=t('Turn on auto-rotate on your device, then hold it horizontally. This guide closes by itself.','Aktifkan rotasi otomatis di perangkat, lalu putar ke posisi mendatar. Panduan ini akan tertutup sendiri.')
 function unlock(){
  if(locked)try{screen.orientation.unlock()}catch{}
  locked=false
 }
 function sync(){
  $('#query').placeholder=compact.matches?t('Search...','Cari unsur...'):t('Search element or symbol...','Cari unsur atau simbol...')
  if(landscape.matches&&$('#plane').classList.contains('expanded'))$('#expand').click()
  if(!portrait.matches){
    if(dialog.open)dialog.close()
    return
  }
  if(asked||$('dialog[open]')||document.activeElement?.tagName==='INPUT')return
  asked=true
  if(!lockable){
   tip.textContent=manual
   button.hidden=true
  }
  dialog.showModal()
 }
 function skip(){
  dialog.close()
  unlock()
  if(entered&&document.fullscreenElement)document.exitFullscreen().catch(()=>{})
 }
 $('#stay').onclick=skip
 dialog.oncancel=ev=>{ev.preventDefault();skip()}
 button.onclick=async()=>{
  if(!lockable)return
  button.disabled=true
  tip.textContent=manual
  if(document.fullscreenEnabled && !document.fullscreenElement){
    try{await document.documentElement.requestFullscreen({navigationUI:'hide'});entered=true}catch{}
  }
  if(!dialog.open)return
  try{
    await screen.orientation.lock('landscape')
    locked=true
    if(!dialog.open&&portrait.matches)unlock()
  }catch{
    button.hidden=true
    if(entered&&document.fullscreenElement&&portrait.matches)document.exitFullscreen().catch(()=>{})
  }
  sync()
 }
 document.addEventListener('fullscreenchange',()=>{
   if(!document.fullscreenElement){entered=false;unlock()}
 })
 addEventListener('pagehide',unlock)
 portrait.addEventListener('change',sync)
 landscape.addEventListener('change',sync)
 compact.addEventListener('change',sync)
 sync()
}
