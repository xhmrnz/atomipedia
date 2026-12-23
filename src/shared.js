import {createElement, Grid2x2, FlaskConical, Bookmark, VolumeX, Volume2, Maximize, Minimize, CircleHelp, Search, SlidersHorizontal, Grid3x3, Box, Globe, Dna, Minus, Plus, Scan, Hand, X, Check, RotateCcw, Pause, Play, ChevronLeft, ChevronRight, Atom, Gem, ExternalLink, BookOpen, Info, Sparkles, BookmarkCheck, Eye, Zap, Thermometer} from 'lucide'
import {t} from './i18n.js'
const icons = {Grid2x2, FlaskConical, Bookmark, VolumeX, Volume2, Maximize, Minimize, CircleHelp, Search, SlidersHorizontal, Grid3x3, Box, Globe, Dna, Minus, Plus, Scan, Hand, X, Check, RotateCcw, Pause, Play, ChevronLeft, ChevronRight, Atom, Gem, ExternalLink, BookOpen, Info, Sparkles, BookmarkCheck, Eye, Zap, Thermometer}
export const $ = (s, root=document)=>root.querySelector(s)
export const $$ = (s, root=document)=>Array.from(root.querySelectorAll(s))
export const icon = (name, size=18) => createElement(icons[name],{width:size,height:size,'stroke-width':1.8,'aria-hidden':'true'}).outerHTML
export const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
export const categories = {
 alkali: [t('Alkali metal','Logam alkali'),'#ff818f'], alkaline:[t('Alkaline earth','Alkali tanah'),'#ffb570'],
 transition:[t('Transition metal','Logam transisi'),'#81b5ff'], post:[t('Post-transition','Pascatransisi'),'#66d9ed'],
 metalloid:[t('Metalloid','Metaloid'),'#ecda68'], nonmetal:[t('Nonmetal','Nonlogam'),'#52efd0'],
 halogen:['Halogen','#a0e57a'], noble:[t('Noble gas','Gas mulia'),'#bd92ff'],
 lanthanide:[t('Lanthanide','Lantanida'),'#f498dc'], actinide:[t('Actinide','Aktinida'),'#a29aff']
}
export const phases = {padat:t('Solid','Padat'),cair:t('Liquid','Cair'),gas:'Gas',unknown:t('Unknown','Belum pasti'),transition:t('Transition','Transisi')}
export const total = n => t(n+(n===1?' element':' elements'),n+' unsur')
export const color = e => categories[e.category][1]
export const category = e=>categories[e.category][0]
export const mass = e => String(e.mass).replace('.',t('.',','))+(String(e.mass).startsWith('[')?'':' u')
export const matches = (e,q) => {
  const text=q.toLowerCase().trim()
  if(!text) return true
  return String(e.z)===text || [e.indonesian,e.symbol,e.english,e.aliases].some(s=>s?.toLowerCase().includes(text))
}
// A symbol or full name typed exactly wins over a partial match, so "erbium" is not terbium.
export const best = (list,q) => {
  const text=q.toLowerCase().trim()
  return list.find(e=>e.symbol.toLowerCase()===text)||list.find(e=>[e.name,e.english,e.indonesian].some(s=>s.toLowerCase()===text))||list[0]
}
export const tile = (e) => '<span class="num">'+e.z+'</span><strong>'+e.symbol+'</strong><span class="elname" style="--letters:'+e.name.length+'">'+e.name+'</span>'
export const choice = (e) => '<span class="token" style="--c:'+color(e)+'">'+e.symbol+'</span>'+e.name
let timer=0
export function toast(text){
 const el=$('#message')
 el.textContent=text
 el.classList.add('show')
 clearTimeout(timer)
 timer=setTimeout(()=>el.classList.remove('show'),2500)
}
let sound,ctx
export function toggleAudio(){
 sound=!sound
 const btn=$('#sound')
 btn.setAttribute('aria-pressed',sound)
 btn.title=sound?t('Turn sound off','Matikan suara'):t('Turn sound on','Aktifkan suara')
 btn.setAttribute('aria-label',btn.title)
 btn.innerHTML=icon(sound?'Volume2':'VolumeX',20)
 if(sound) {tone(493);tone(740,.09)}
}
export function tone(hz=523, delay=0, gain=.042){
 if(!sound||!window.AudioContext) return
 ctx??=new AudioContext()
 if(ctx.state==='suspended')ctx.resume()
 const s=ctx.createOscillator(), g=ctx.createGain(), when=ctx.currentTime+delay
 s.type='sine'
 s.frequency.value=hz
 g.gain.setValueAtTime(.0001,when)
 g.gain.exponentialRampToValueAtTime(gain,when+.01)
 g.gain.exponentialRampToValueAtTime(.0001,when+.55)
 s.connect(g).connect(ctx.destination)
 s.start(when)
 s.stop(when+.6)
}
export function random(seed) {
 return ()=>((seed = Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
}

