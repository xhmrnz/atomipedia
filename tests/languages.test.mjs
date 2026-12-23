import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {profiles as id} from '../src/profiles.js'
import {profiles as en} from '../src/profiles.en.js'
import {english} from '../src/reactions.en.js'
import {page} from '../src/page.id.js'

// Everything below loads in the default language, English.
const {lang}=await import('../src/i18n.js')
const {elements}=await import('../src/elements.js')
const {reactions,simulate}=await import('../src/reactions.js')
const {captionOf}=await import('../src/captions.js')
const indonesianWords=/\b(yang|dan|dengan|atau|untuk|dari|pada|dalam|tidak|adalah|ini|itu|oleh|sebagai|unsur|logam|wujud|berwarna|suhu|reaksi|campuran|sampel|warna)\b/i
const clean=(text,where)=>assert.doesNotMatch(text,indonesianWords,where)
const numbers=text=>(text.match(/\d[\d.,]*/g)||[]).map(n=>n.replace(/\D/g,'')).sort()

test('English is the default and leaves no Indonesian text behind',()=>{
 assert.equal(lang,'en')
 for(const e of elements){
  assert.equal(e.name,e.english)
  for(const text of [e.appearance,e.description,e.uses,e.note,captionOf(e)])clean(text,e.symbol)
  const sample=simulate([e.symbol],true)
  for(const text of [sample.title,sample.condition,sample.observation,sample.explanation])clean(text,e.symbol)
 }
 const samples=[...reactions.flatMap(r=>[simulate(r.symbols),simulate(r.symbols,true)]),simulate([]),simulate(['He','Ne']),simulate(['H','Og'])]
 for(const r of samples)for(const text of [r.title,r.condition,r.observation,r.explanation])clean(text,r.title)
})
test('Both languages cover the same elements and keep the same figures',()=>{
 assert.deepEqual(Object.keys(en),Object.keys(id))
 for(const key of Object.keys(id)){
  assert.equal(en[key].length,3)
  en[key].forEach((text,i)=>{
   assert.ok(text.trim())
   assert.deepEqual(numbers(text),numbers(id[key][i]),`${key}: ${text}`)
  })
 }
})
test('Every scenario has an English version with the same stages',()=>{
 assert.equal(Object.keys(english).length,reactions.length)
 for(const r of reactions){
  const text=english[r.symbols.join(' ')]
  assert.ok(text,r.symbols.join(' '))
  assert.equal(!!text.before,r.requiresActivation,r.title)
 }
})
test('Every text in page.html has an Indonesian translation',async()=>{
 const html=(await readFile(new URL('../src/page.html',import.meta.url),'utf8'))
  .replace(/<!--.*?-->|<svg.*?<\/svg>|<noscript>.*?<\/noscript>/gs,'')
 const texts=[...html.matchAll(/>([^<>]+)</g),...html.matchAll(/ (?:title|aria-label|placeholder)="([^"]+)"/g),
  ...html.matchAll(/name="description" content="([^"]+)"/g)].map(m=>m[1].trim())
 for(const text of texts)if(/[a-z]{2}/i.test(text)&&text!=='Atomipedia')assert.ok(page[text],text)
})
test('Each element is found by its full English or Indonesian name',async()=>{
 globalThis.window={matchMedia:()=>({matches:false})}
 const {matches,best}=await import('../src/shared.js')
 for(const e of elements)for(const name of [e.english,e.indonesian])assert.equal(best(elements.filter(item=>matches(item,name)),name),e,name)
})
