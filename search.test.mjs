import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {prepare, search} from './search.mjs'
const data=prepare(JSON.parse(readFileSync('dist/directory.json')))
const find=(...args)=>search(data,...args)
test('blank returns all without deduplication',()=>assert.equal(find('  ').length,600))
test('repeated exact names first',()=>{
  assert.equal(find('Manthan Logistics Pvt. Ltd.').filter(x=>x.rank===1 && !x.alias).length,5)
})
test('registration lookup',()=>{
  assert.equal(find('u63241-UP 2023PTC100000')[0].rank,0)
  assert.equal(find('100000')[0].row.name,'Chandika Textiles Private Limited')
  assert.equal(find('U63241UP2023PTC100009').length,0)
})
test('old name',()=>{
  assert.equal(find('Everline Foods Pvt Ltd')[0].row.company_number,'U91543WB1991PTC100411')
  assert.ok(find('Everilne Foods').some(x=>x.alias==='Everline Foods Pvt Ltd'))
})
test('multiple aliases',()=>assert.equal(search(prepare([{...data[0],old_name:'A;B|C'}]),'C')[0].alias,'C'))
test('name variations',()=>{
  for(const q of ['Bluepaek','bluepek','Bluupeak','BLUE-peak','bluE   peak','Bluep','Bluepeak infra']){
    assert.ok(find(q)[0]?.row.name.startsWith('Bluepeak'),q)
  }
})
test('combined filters',()=>{
  assert.equal(find('Aarohan Agro','Maharashtra','Active').length,1)
  assert.equal(find('Aarohan Agro','Maharashtra','Strike Off').length,0)
  assert.equal(find('','','Active').length,339)
})
test('no matches',()=>{
  for(const q of ['☃','!@#','zzzzzz','x'.repeat(10000),'<script>alert(5)</script>']) assert.equal(find(q).length,0)
})
