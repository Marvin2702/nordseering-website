'use strict'
;(()=>{
  const $=id=>document.getElementById(id)
  const lang=document.documentElement.lang
  const t=(de,en,da)=>lang==='en'?en:lang==='da'?da:de
  const {byId,euro,number}=fahrten
  // Die Fahrtauswahl gehört zum Browser-Tab. Das RC-Timing-Formular bleibt getrennt.
  const key='nordseering:fahrt'
  const read=()=>{
    try{
      const data=JSON.parse(sessionStorage.getItem(key))
      const p=byId(data?.id)
      if(p&&p.id!=='event'&&data.until>Date.now()&&number(data.n,1,999,0))return data
    }catch{/* Ohne Tab-Speicher funktionieren die normalen Links. */}
    return null
  }
  if($('zur-buchung')){
    const plan=read()
    if(plan){
      const label=t('Zurück zur Auswahl','Back to your selection','Tilbage til dit valg')
      $('zur-buchung').textContent=label+' · '+byId(plan.id).name
      for(const link of document.querySelectorAll('#zur-buchung,header .book')){
        const u=new URL(link.href)
        u.searchParams.set('angebot',plan.id)
        u.searchParams.set('anzahl',plan.n)
        u.hash='paketwahl'
        link.href=u.href
      }
    }
    return
  }
  const panel=$('anbieter')
  if(!panel)return
  const button=$('weiter'),day=$('wunschtag'),time=$('wunschzeit')
  const status=$('regiondo-status'),view=$('regiondo-view'),load=$('regiondo-laden')
  const initial=load.textContent
  const frameURL=new URL('regiondo/index.html',document.currentScript.src)
  let selection,port,timer
  day.min=[day.min,new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Berlin'})].sort().at(-1)

  function hours(){
    const hint=$('zeit-hinweis')
    const date=day.valueAsDate
    const reset=()=>{
      time.removeAttribute('min')
      time.removeAttribute('max')
    }
    reset()
    if(!date){
      hint.textContent=t('Mo geschlossen · Di–Fr 14–18 Uhr · Sa–So 11–18 Uhr','Mon closed · Tue–Fri 14:00–18:00 · Sat–Sun 11:00–18:00','Man lukket · Tir–fre 14–18 · Lør–søn 11–18')
      return
    }
    if(!day.validity.valid){
      hint.textContent=t('Wählt einen Tag ab Saisonstart, der noch nicht vergangen ist.','Choose a date in the season that has not passed.','Vælg en dato i sæsonen, der ikke er passeret.')
      return
    }
    const weekday=date.getUTCDay()
    if(weekday===1){
      hint.textContent=t('Montags ist Ruhetag. Wählt bitte einen anderen Tag.','Closed on Mondays. Please choose another day.','Mandag er lukkedag. Vælg en anden dag.')
      return
    }
    const from=weekday===0||weekday===6?'11:00':'14:00'
    time.min=from
    time.max='17:59'
    const hours=from+'–18:00'
    const minutes=selection.id==='einzel'?20:30
    if(time.value&&!time.validity.valid){
      hint.textContent=t('Das liegt außerhalb der Öffnungszeiten.','Outside opening hours.','Uden for åbningstiden.')+' '+hours
      return
    }
    hint.textContent=t('Reguläre Öffnung','Regular opening hours','Normale åbningstider')+' '+hours+' · '+t(
      minutes+' Min. vor dem bestätigten Start da sein.', 'Arrive '+minutes+' minutes before your confirmed start.', 'Mød op '+minutes+' min. før den bekræftede start.')
  }
  for(const field of [day,time])field.addEventListener('input',hours)
  function clear(){
    clearTimeout(timer)
    port?.close()
    port=null
    view.replaceChildren()
    view.hidden=true
    status.textContent=''
    load.disabled=false
    load.setAttribute('aria-expanded','false')
    load.textContent=initial
  }
  function show(){
    if(!selection?.online)return
    panel.hidden=false
    button.setAttribute('aria-expanded','true')
    hours()
  }
  button.addEventListener('click',()=>{
    show()
    $('termin-titel').focus({preventScroll:true})
    panel.scrollIntoView({block:'start'})
  })
  document.addEventListener('paketwechsel',e=>{
    const next=e.detail
    if(!next.online||next.id!==selection?.id){
      clear()
      panel.hidden=true
      button.setAttribute('aria-expanded','false')
    }
    selection=next
    if(!selection.online)return
    $('termin-auswahl').textContent=[byId(next.id).name,
      next.n+' '+t('Fahrer',next.n===1?'driver':'drivers',next.n===1?'kører':'kørere'),
      next.extra+' '+t(next.extra===1?'neue Haube':'neue Hauben',next.extra===1?'new balaclava':'new balaclavas',next.extra===1?'ny elefanthue':'nye elefanthuer'),
      t('Richtpreis ','Guide price ','Vejledende pris ')+euro(next.cost)].join(' · ')
    hours()
  })
  load.addEventListener('click',e=>{
    if(!e.isTrusted||panel.hidden||!selection?.online)return
    if(port){clear();return}
    const id=byId(selection.id).regiondo
    const fail=()=>{
      clear()
      status.textContent=t('Das Angebot lässt sich gerade nicht laden. Versucht es erneut oder ruft uns an.','We could not load this offer. Try again or call us.','Tilbuddet kunne ikke indlæses. Prøv igen, eller ring til os.')
      load.textContent=t('Erneut versuchen','Try again','Prøv igen')
    }
    if(!id||!/^https?:$/.test(location.protocol))return fail()
    const frame=document.createElement('iframe')
    frame.title=t('Angebot bei Regiondo','Regiondo offer in German','Regiondo-tilbud på tysk')
    frame.setAttribute('sandbox','allow-scripts')
    frame.inert=true
    frame.tabIndex=-1
    frame.setAttribute('aria-hidden','true')
    frame.referrerPolicy='no-referrer'
    const url=new URL(frameURL)
    url.searchParams.set('re-product-id',id)
    const channel=new MessageChannel()
    port=channel.port1
    const active=()=>port===channel.port1
    timer=setTimeout(()=>{if(active())fail()},14000)
    port.onmessage=({data})=>{
      if(!active())return
      if(!data?.ready||data.id!==id||typeof data.title!=='string'||!data.title.trim())return fail()
      clearTimeout(timer)
      frame.height=String(Math.min(280,Math.max(80,Number(data.height)||120)))
      frame.hidden=false
      load.disabled=false
      load.textContent=t('Angebot schließen','Close offer','Luk tilbud')
      const note=data.closed===true?t(
        'Der aktuelle Verkauf ist beendet. Fragt uns nach einem Termin für die neue Saison.',
        'Sales have ended for the current offer. Ask us about dates for the new season.',
        'Salget af det aktuelle tilbud er afsluttet. Spørg os om tider i den nye sæson.'):t(
        'Für einen freien Termin ruft bitte an. Die Produktanzeige bestätigt keine Verfügbarkeit.',
        'Please call for available dates. The offer alone does not confirm availability.',
        'Ring for at høre om ledige tider. Tilbuddet bekræfter ikke, at der er plads.')
      const title=document.createElement('span')
      title.lang='de'
      title.className='sr'
      title.textContent=data.title.slice(0,120)+'. '
      status.replaceChildren(title,note)
    }
    frame.addEventListener('load',()=>{
      if(active())frame.contentWindow.postMessage('nordseering:ansicht','*',[channel.port2])
    },{once:true})
    frame.addEventListener('error',()=>{if(active())fail()},{once:true})
    // Der isolierte Rahmen braucht seine tatsächliche Breite für die Höhenmessung.
    frame.height='1'
    frame.src=url.href
    status.textContent=t('Angebot wird geladen …','Loading offer …','Indlæser tilbud …')
    view.hidden=false
    load.setAttribute('aria-expanded','true')
    load.disabled=true
    view.replaceChildren(frame)
  })
  window.addEventListener('pagehide',clear)

  document.addEventListener('click',event=>{
    const link=event.target.closest('a[href]')
    if(!link||!selection?.valid||event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey)return
    const to=new URL(link.href)
    const isLanguage=!!link.hreflang
    const rc=new URL('registrierung.html',document.baseURI)
    if(to.origin!==location.origin||(!isLanguage&&to.pathname!==rc.pathname))return
    const {id,n,extra}=selection
    const state={id,n,extra,day:day.value,time:time.value,open:!panel.hidden,until:Date.now()+(isLanguage?60000:3600000)}
    try{sessionStorage.setItem(key,JSON.stringify(state))}catch{}
  })
  document.addEventListener('DOMContentLoaded',()=>{
    const saved=read()
    try{sessionStorage.removeItem(key)}catch{}
    if(!saved||!selection||saved.id!==selection.id||saved.n!==selection.n)return
    day.value=String(saved.day||'')
    time.value=String(saved.time||'')
    if(number(saved.extra,0,saved.n,-1)>=0){
      const form=$('paketwahl')
      form.elements.extra.value=!saved.extra?'keine':saved.extra===saved.n?'alle':'teil'
      if(saved.extra>0&&saved.extra<saved.n)$('neue').value=saved.extra
      form.dispatchEvent(new Event('input',{bubbles:true}))
    }
    if(saved.open)show()
  })
})()
