import test from 'node:test'
import assert from 'node:assert/strict'
import {elements} from '../src/elements.js'
import {phaseAt} from '../src/phase.js'
import {createSpecimen} from '../src/specimen.js'

test('All 118 positions, symbols, neutral shells and profiles are present',()=>{
 const cells=new Set()
 assert.equal(elements.length,118)
 assert.equal(new Set(elements.map(el=>el.symbol)).size,118)
 for (const [idx,e] of elements.entries()){
   const {z,group,period}=e
   assert.equal(z,idx+1)
   assert.ok(e.appearance && e.name && e.description && e.uses && e.mass && e.url.startsWith('https:'))
   assert.equal(e.shells.reduce((sum,count)=>sum+count,0),z)
   const f=(z>=57&&z<=71)||(z>=89&&z<=103)
   assert.ok(f?group==null:group>=1&&group<=18)
   const row=f?period+3:period,col=f?4+z-(z<80?57:89):group
   assert.ok(row>=1&&row<=10&&col>=1&&col<=18)
   cells.add(row+','+col)
 }
 assert.equal(cells.size,118)
})
test('Phase at 25 °C and one atmosphere agrees with all listed phases',()=>{
 for(const e of elements)assert.equal(phaseAt(e,25),e.phase,e.symbol)
 const phase=(s,t)=>phaseAt(elements.find(e=>e.symbol===s),t)
 assert.equal(phase('He',-271),'cair')
 assert.equal(phase('C',3825),'transition')
 assert.equal(phase('C',3900),'gas')
 assert.equal(phase('As',600),'padat')
 assert.equal(phase('As',700),'gas')
 assert.equal(phase('Au',1100),'cair')
 assert.equal(phase('Au',3000),'gas')
 assert.equal(phase('Ga',30),'cair')
 assert.equal(phase('Og',25),'unknown')
 assert.equal(phase('Pa',2000),'unknown')
})
test('Every element has a finite three-dimensional illustration and a caption',()=>{
 for(const e of elements){
  const example=createSpecimen(e)
  assert.ok(example.caption)
  example.update(0.1)
  let vertices=0
  example.scene.traverse(({geometry})=>{
    if(!geometry)return
    geometry.computeBoundingSphere()
    assert.ok(Number.isFinite(geometry.boundingSphere.radius))
    vertices+=geometry.attributes.position.count
  })
  assert.ok(vertices>0)
  example.dispose()
 }
})

