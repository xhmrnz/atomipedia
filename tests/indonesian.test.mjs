import test from 'node:test'
import assert from 'node:assert/strict'
import {profiles} from '../src/profiles.js'

// The language is read once while the modules load, so choose it before importing them.
globalThis.location={search:'?lang=id'}
const {lang}=await import('../src/i18n.js')
const {elements}=await import('../src/elements.js')
const {reactions,simulate}=await import('../src/reactions.js')
const {captionOf}=await import('../src/captions.js')

test('?lang=id selects the Indonesian names, profiles, scenarios and captions',()=>{
 assert.equal(lang,'id')
 for(const e of elements){
  assert.equal(e.name,e.indonesian)
  assert.deepEqual([e.appearance,e.description,e.uses],profiles[e.symbol])
 }
 assert.equal(elements[25].name,'Besi')
 assert.equal(captionOf(elements[5]),'Karbon dalam bentuk grafit berlapis.')
 assert.equal(reactions[0].title,'Pembentukan air')
 assert.equal(simulate(['Fe']).title,'Sampel besi')
 assert.equal(simulate([]).title,'Wadah kosong')
})
