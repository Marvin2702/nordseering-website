'use strict'
// Ausschließlich für den separat erzeugten Anbieter-Teststand.
;(()=>{
  const ids=JSON.parse(document.currentScript.dataset.widgets)
  const lang=document.documentElement.lang
  const t=(de,en,da)=>lang==='en'?en:lang==='da'?da:de
  const get=id=>document.getElementById(id)
  const box=get('anbieter'),view=get('regiondo-view')
  const mapped=id=>Object.hasOwn(ids,id)
  let loader

  // Vor dem allgemeinen Listener kennt die Seite den Kalender des ausgewählten Pakets.
  document.addEventListener('paketwechsel',({detail})=>{
    view.classList.toggle('testkalender',mapped(detail.id))
  },{capture:true})

  function loadScript(){
    if(!loader)loader=new Promise((resolve,reject)=>{
      const script=document.createElement('script')
      script.src='https://widgets.regiondo.net/booking/v1/booking-widget.min.js'
      script.referrerPolicy='no-referrer'
      script.onload=resolve
      script.onerror=()=>{script.remove();loader=null;reject()}
      document.head.append(script)
    })
    return loader
  }

  // buchung.js steuert Sichtbarkeit, Wiederholung, Zeitlimit und Produktwechsel.
  box.addEventListener('terminmodul',event=>{
    const {id,signal,ready,fail}=event.detail
    if(!mapped(id))return
    event.preventDefault()
    const widget=document.createElement('booking-widget')
    widget.setAttribute('widget-id',ids[id])
    view.replaceChildren(widget)
    view.hidden=false
    loadScript().then(()=>{
      if(signal.aborted)return
      const check=setInterval(()=>{
        if(widget.getBoundingClientRect().height<40)return
        clearInterval(check)
        ready()
      },200)
      signal.addEventListener('abort',()=>clearInterval(check),{once:true})
    },fail)
  })
})()
