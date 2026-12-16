import assert from 'node:assert/strict'
import fs from 'node:fs'
import test from 'node:test'
import {testConfig,testPage} from '../src/regiondo-test.mjs'

test('Buchungswidgets erfordern eine separate, explizite Zuordnung für den Testbetrieb',()=>{
  const id='00000000-0000-4000-8000-000000000001'
  const config={testSystem:true,widgets:{de:{'top-25':id}}}
  const map=testConfig(config)
  const html='<head><meta content="connect-src \'self\'"><script defer src="berater.js"></script></head>'
  assert.equal(testPage(html,map.en),html)
  const page=testPage(html,map.de)
  assert.ok(page.includes('data-widgets="{&quot;top-25&quot;:&quot;'+id+'&quot;}"'))
  assert.ok(page.includes('https://widgets.regiondo.net/booking/v1/'))
  assert.throws(()=>testConfig({...config,testSystem:false}))
  assert.throws(()=>testConfig({...config,extra:'x'}))
  for(const entry of [{de:{'top-25':'113202'}},{de:{'top-25':'0ff74860-711a-440d-9e8b-d291c9fe35e3'}},{de:{einzel:id,'top-25':id}},{de:{junior:id}},{en:{einzel:'https://example.org'}},{de:{}},{xx:{einzel:id}}]){
    assert.throws(()=>testConfig({testSystem:true,widgets:entry}))
  }
  for(const prefix of ['','en/','da/']){
    const html=fs.readFileSync('docs/'+prefix+'buchen.html','utf8')
    assert.doesNotMatch(html,/testkalender\.js|data-widgets|booking-widget|widgets\.regiondo\.net|nordseering\.de/)
  }
  assert.ok(!fs.existsSync('docs/testkalender.js'))
})
