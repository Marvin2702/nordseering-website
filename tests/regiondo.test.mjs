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

const booking='12345678-9abc-4def-8123-456789abcdef'
const element='<booking-widget widget-id="'+booking+'"></booking-widget>'
const script='<script type="text/javascript" src="https://widgets.regiondo.net/booking/v1/booking-widget.min.js"></script>'
const config=value=>({testSystem:true,widgets:{de:{'top-25':value}}})

test('Der Import übernimmt ausschließlich die bestätigte Buchungswidget-ID',()=>{
  const shell='<head><meta content="connect-src \'self\'"><script defer blocking="render" src="berater.js"></script></head>'
  const direct=testPage(shell,testConfig(config(booking)).de)
  for(const value of [
    element,
    element+'\n'+script,
    element.toUpperCase()+"\n<script src='https://widgets.regiondo.net/booking/v1/booking-widget.min.js'></script>",
    " \n<booking-widget\n widget-id = '"+booking+"'> \n</booking-widget> \n"
  ]){
    const input=config(value)
    const result=testConfig(input)
    assert.deepEqual(result,{de:{'top-25':booking}})
    assert.equal(input.widgets.de['top-25'],value)
    const page=testPage(shell,result.de)
    assert.equal(page,direct)
    assert.ok(page.includes(booking))
    assert.doesNotMatch(page,/<booking-widget|booking-widget\.min\.js|widget-id=/i)
    assert.throws(()=>{result.de['top-25']='<script></script>'})
  }
})

test('Fremde Elemente, widersprüchliche Tags und ausführbarer Code werden abgewiesen',()=>{
  for(const value of [
    element+element,element+element.replace(booking,'12345678-9abc-4def-8123-456789abcdee'),
    element.replaceAll('booking-widget','product-catalog-widget'),
    element.replaceAll('booking-widget','calendar-widget'),
    element.replace('widget-id=','widget-id="'+booking+'" widget-id='),
    element.replace('widget-id=','onclick="alert(1)" widget-id='),
    element.replace(booking,'113202'),element.replace(booking,'0FF74860-711A-440D-9E8B-D291C9FE35E3'),
    element.replace('></','>Text</'),element.replace('></','><script></script></'),
    '<div>'+element+'</div>',element+'<img src=x>',element+'<script>alert(1)</script>',
    element+script.replace('widgets.regiondo.net','example.org'),element+script.replace('/booking/','/catalog/'),
    element+script.replace('></','>alert(1)</'),element+script+script,script,{},null
  ])assert.throws(()=>testConfig(config(value)))
  assert.throws(()=>testConfig({widgets:config(element).widgets}))
  assert.throws(()=>testConfig({testSystem:true,widgets:{de:{'top-25':element},en:{einzel:booking.toUpperCase()}}}))
  assert.throws(()=>testPage('<head></head>',config(element).widgets.de))
})
