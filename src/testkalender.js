'use strict'
// Nur für den separat erzeugten Anbieter-Teststand. Keine Zahlungsfreigabe.
;(()=>{
  const ids=JSON.parse(document.currentScript.dataset.widgets)
  const lang=document.documentElement.lang
  const t=(de,en,da)=>lang==='en'?en:lang==='da'?da:de
  const get=id=>document.getElementById(id)
  const box=get('anbieter')
  const trigger=get('regiondo-laden')
  const original=trigger.textContent
  const info=get('buchung-info')
  const preview=info.textContent
  const status=get('regiondo-status')
  const view=get('regiondo-view')
  const fields=[box.querySelector('.fields'),get('zeit-hinweis'),get('zeit-hinweis').nextElementSibling]
  let selected,loader,timer,active
  function reset(){
    clearTimeout(timer)
    active=null
    view.replaceChildren()
    view.hidden=true
    status.textContent=''
    trigger.disabled=false
    trigger.setAttribute('aria-expanded','false')
  }
  document.addEventListener('paketwechsel',({detail})=>{
    const id=detail.online&&Object.hasOwn(ids,detail.id)?ids[detail.id]:null
    if(id===selected)return
    if(selected)reset()
    selected=id
    info.textContent=id?t('Testkalender von Regiondo. Nur freigegebene Testdaten verwenden. Fahrerzahl und Preis im Modul prüfen.','Regiondo test calendar. Use authorised test data only. Check the driver count and price in the widget.','Regiondo-testkalender. Brug kun godkendte testdata. Tjek antal kørere og pris i modulet.'):preview
    trigger.textContent=id?t('Testkalender laden','Load test calendar','Indlæs testkalender'):original
    for(const field of fields)field.hidden=!!id
  })
  trigger.addEventListener('click',event=>{
    if(!selected)return
    event.stopImmediatePropagation()
    if(!event.isTrusted||box.hidden)return
    if(active){reset();trigger.textContent=t('Testkalender laden','Load test calendar','Indlæs testkalender');return}
    const widget=document.createElement('booking-widget')
    active=widget
    widget.setAttribute('widget-id',selected)
    const fail=()=>{
      if(active!==widget)return
      reset()
      status.textContent=t('Testkalender nicht erreichbar.','Test calendar unavailable.','Testkalenderen er ikke tilgængelig.')
      trigger.textContent=t('Erneut versuchen','Retry','Prøv igen')
    }
    view.replaceChildren(widget)
    view.hidden=false
    trigger.setAttribute('aria-expanded','true')
    trigger.textContent=t('Kalender schließen','Close calendar','Luk kalender')
    if(!loader){
      loader=document.createElement('script')
      loader.src='https://widgets.regiondo.net/booking/v1/booking-widget.min.js'
      loader.referrerPolicy='no-referrer'
      loader.onerror=()=>{loader.remove();loader=null;fail()}
      document.head.append(loader)
    }
    timer=setTimeout(()=>{if(widget.getBoundingClientRect().height<40)fail()},15000)
  },true)
})()
