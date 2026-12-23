import {build} from 'esbuild'
import {readFile, writeFile, mkdir} from 'node:fs/promises'
const read = file => readFile(file, 'utf8')
const app = await build({entryPoints:['src/main.js'], bundle:true, format:'iife', minify:true, write:false, target:'es2022', legalComments:'none'})
let css = await read('src/style.css')
let licenses = ''
for (const pkg of ['three','lucide','@fontsource-variable/inter','@fontsource-variable/space-grotesk']) {
  licenses += '\n'+pkg+'\n'+await read('node_modules/'+pkg+'/LICENSE')
  if (pkg.includes('fontsource')) {
    const font = pkg.split('/')[1]
    const data = await readFile('node_modules/'+pkg+'/files/'+font+'-latin-wght-normal.woff2')
    css = css.replace('file:'+font, 'data:font/woff2;base64,'+data.toString('base64'))
  }
}
const html = (await read('src/page.html'))
  .replace('<!-- STYLE -->',()=>'<style>'+css+'</style>')
  .replace('<!-- APP -->',()=>'<script>'+app.outputFiles[0].text.replaceAll('</script','<\\/script')+'</script>')
await mkdir('dist',{recursive:true})
await writeFile('dist/index.html',html+'\n<!--'+licenses.replaceAll('--','- -')+'-->')
console.log('Atomipedia • dist/index.html • '+(Buffer.byteLength(html)/1024).toFixed()+' KiB')

