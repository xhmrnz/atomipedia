// English is the default. The EN/ID button or ?lang=id selects Indonesian.
// Changing the language reloads the page, so every module can read `lang` once.
const KEY='atomipedia-lang', STATE='atomipedia-state'
const valid=value=>value==='en'||value==='id'
function current(){
 const asked=new URLSearchParams(globalThis.location?.search||'').get('lang')
 if(valid(asked))return asked
 if(typeof document==='undefined')return 'en'
 try{
  const kept=localStorage.getItem(KEY)
  if(valid(kept))return kept
 }catch{}
 return 'en'
}
export const lang=current()
export const t=(english,indonesian)=>lang==='id'?indonesian:english

/** Reload in the other language and hand `state` over to the new page. */
export function switchLanguage(state){
 const next=t('id','en')
 try{localStorage.setItem(KEY,next)}catch{}
 try{sessionStorage.setItem(STATE,JSON.stringify(state))}catch{}
 const url=new URL(location.href)
 url.searchParams.set('lang',next)
 location.replace(url)
}
/** State left by switchLanguage, or null on an ordinary visit. */
export function takeState(){
 try{
  const state=JSON.parse(sessionStorage.getItem(STATE))
  sessionStorage.removeItem(STATE)
  return state
 }catch{return null}
}
/** page.html is written in English. Replace its texts using an {English: Indonesian} table. */
export function localizePage(table){
 document.documentElement.lang=lang
 if(lang==='en')return
 const translate=text=>table[text.trim()]
 document.title=translate(document.title)
 const meta=document.querySelector('meta[name=description]')
 meta.content=translate(meta.content)
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
 while(walker.nextNode()){
  const node=walker.currentNode, key=node.nodeValue.trim(), text=key&&translate(key)
  if(text)node.nodeValue=node.nodeValue.replace(key,()=>text)
 }
 for(const name of ['title','aria-label','placeholder'])for(const node of document.querySelectorAll('['+name+']')){
  const text=translate(node.getAttribute(name))
  if(text)node.setAttribute(name,text)
 }
}
