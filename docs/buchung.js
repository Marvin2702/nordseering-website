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

  const frameURL=new URL('regiondo/index.html',document.currentScript.src)
  const catalog=document.currentScript.dataset.termine==='katalog'
  let selection
  const season=day.min
  const berlin=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Berlin'})
  const today=()=>berlin.format(new Date())
  const title=$('buchung-titel'),info=$('buchung-info'),call=$('termin-anrufen'),source=$('katalog-produkt')
  const opening=title.textContent,announcement=info.textContent
  const calendar=()=>view.classList.contains('testkalender')
  const preseason=()=>today()<season&&!calendar()
  function updateAction(){
    const test=calendar()
    const online=catalog&&today()>=season
    if(online!==view.classList.contains('termine')){
      clear()
      view.classList.toggle('termine',online)
    }
    const choose=online&&!view.dataset.unavailable
    const active=(test||choose)&&today()>=season
    day.min=[season,today()].sort().at(-1)
    // Ein Datum allein schaltet auf der Testseite keinen Zahlungsweg frei.
    $('termin-titel').textContent=test||choose?t('Termin wählen','Choose a date','Vælg en dato'):t('Termin anfragen','Enquire about a date','Spørg om en tid')
    title.textContent=choose?t('Startzeit und Tickets','Start time and tickets','Starttid og billetter'):
      test?t('Regiondo-Testkalender','Regiondo test calendar','Regiondo-testkalender'):
      preseason()?opening:t('Termine per Telefon','Dates by phone','Tider via telefon')
    info.textContent=choose?t(
      'Prüft im Buchungsmodul Fahrerzahl, Termin und Preis. Wenn euer Wunschtermin fehlt, ruft uns an.',
      'The booking form is in German. Check the number of drivers, date and price. Call us if your preferred time is unavailable.',
      'Bookingformularen er på tysk. Tjek antal kørere, tidspunkt og pris. Ring, hvis den ønskede tid mangler.'):
      test?t('Nur freigegebene Testdaten verwenden. Fahrerzahl und Preis im Modul prüfen.','Use authorised test data only. Check the driver count and price in the widget.','Brug kun godkendte testdata. Tjek antal kørere og pris i modulet.'):
      preseason()?announcement:t('Ruft uns an, damit wir eine passende Startzeit für euch finden.','Call us to find a start time that works for you.','Ring til os, så vi kan finde en starttid, der passer jer.')
    if(view.dataset.unavailable)info.textContent=''
    call.hidden=(test||choose)&&load.hidden&&!call.classList.contains('alt')
    $('anruf').hidden=test||online
    button.textContent=(active?t('Online buchen','Book online','Book online'):test?t('Zum Testkalender','Test calendar','Testkalender'):t('Telefonisch reservieren','Reserve by phone','Reservér pr. telefon'))+' ↓'
    $('mobil-weiter').textContent=(active?t('Online buchen','Book online','Book online'):test?t('Kalender','Calendar','Kalender'):t('Zum Anruf','Call us','Ring til os'))+' ↓'
    $('zahlung').textContent=preseason()?t('Onlinebuchung öffnet am ','Online booking opens on ','Onlinebooking åbner den ')+$('zahlung').dataset.start:''
  }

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
  // Ein Auftrag je Produkt. Auch eine Fehlermeldung bleibt bis zum gezielten Wiederholen stehen.
  const observed=typeof IntersectionObserver==='function'
  let inView=!observed,active=true,request,pending=false


  function clear(){
    request?.abort()
    request=null
    pending=false
    view.replaceChildren()
    view.hidden=true
    status.replaceChildren()
    delete view.dataset.unavailable
    call.classList.remove('alt')
    source.hidden=true
    source.replaceChildren()
    load.hidden=true
    load.textContent=''
  }
  function visible(){
    if(!active||!inView||!selection?.online||panel.hidden||window.top!==window||
      document.visibilityState!=='visible'||document.prerendering)return false
    const rect=panel.getBoundingClientRect()
    return rect.width>0&&rect.height>0&&rect.bottom>0&&rect.top<innerHeight&&rect.right>0&&rect.left<innerWidth
  }
  function start(){
    if(request||!visible())return
    const id=byId(selection.id)?.regiondo
    if(!id)return
    request=new AbortController()
    const {signal}=request
    pending=true
    if(!preseason())status.textContent=t('Angebot wird geladen …','Loading offer …','Indlæser tilbud …')
    function fail(){
      if(signal.aborted)return
      pending=false
      request.abort()
      view.replaceChildren()
      view.hidden=true
      if(preseason())return
      call.hidden=false
      load.textContent=t('Erneut versuchen','Try again','Prøv igen')
      status.textContent=t('Angebot nicht erreichbar. Ruft uns an oder versucht es erneut.','Offer unavailable. Call us or try again.','Tilbuddet kunne ikke indlæses. Ring til os, eller prøv igen.')
      load.hidden=false
      if(catalog){
        view.dataset.unavailable='error'
        call.classList.remove('alt')
        updateAction()
      }
    }
    const timer=setTimeout(fail,15000)
    signal.addEventListener('abort',()=>clearTimeout(timer),{once:true})
    function ready(){
      if(signal.aborted||!pending)return
      clearTimeout(timer)
      pending=false
      status.replaceChildren()
    }
    if(!/^https?:$/.test(location.protocol))return fail()
    // Ein freigegebenes Einzelwidget hat einen eigenen, getrennten Teststand.
    const event=new CustomEvent('terminmodul',{cancelable:true,detail:{id:selection.id,signal,ready,fail}})
    if(!panel.dispatchEvent(event))return

    const frame=document.createElement('iframe')
    const online=view.classList.contains('termine')
    frame.title=online?t('Startzeit bei Regiondo wählen','Choose a start time at Regiondo (German)','Vælg starttid hos Regiondo (tysk)'):
      t('Angebot bei Regiondo','Regiondo offer in German','Regiondo-tilbud på tysk')
    frame.setAttribute('sandbox','allow-scripts')
    frame.inert=true
    frame.tabIndex=-1
    frame.setAttribute('aria-hidden','true')
    frame.referrerPolicy='no-referrer'
    const url=online?new URL('termin.html',frameURL):new URL(frameURL)
    url.searchParams.set('re-product-id',id)
    const channel=new MessageChannel()
    signal.addEventListener('abort',()=>channel.port1.close(),{once:true})
    channel.port1.onmessage=({data})=>{
      if(signal.aborted)return
      if(online){
        if(data?.id!==id)return fail()
        if(data.state==='closed'||data.state==='soldout'){
          ready()
          request.abort()
          view.replaceChildren()
          view.hidden=true
          view.dataset.unavailable=data.state
          call.classList.remove('alt')
          updateAction()
          status.textContent=data.state==='closed'?t(
            'Der Onlineverkauf ist derzeit geschlossen. Ruft uns für einen Termin an.',
            'Online sales are currently closed. Call us to arrange a time.',
            'Onlinesalget er lukket i øjeblikket. Ring for at aftale en tid.'):t(
            'Für diesen Termin gibt es keine Tickets mehr. Ruft uns für eine andere Startzeit an.',
            'This time is sold out. Call us for another start time.',
            'Denne tid er udsolgt. Ring for at finde en anden starttid.')
          return
        }
        if(data.state!=='module'||!Number.isFinite(data.height))return fail()
        ready()
        frame.height=String(Math.max(480,Math.min(data.height,2200)))
        frame.inert=false
        frame.removeAttribute('tabindex')
        frame.removeAttribute('aria-hidden')
        call.hidden=false
        call.classList.add('alt')
        return
      }
      if(!pending)return
      if(!data?.ready||data.id!==id||typeof data.title!=='string'||!data.title.trim())return fail()
      ready()
      channel.port1.close()
      if(lang==='de'){
        source.textContent='Regiondo · '+data.title.slice(0,120)
        source.hidden=false
      }
      if(preseason())return
      const note=data.closed===true?t(
        'Onlinebuchung für diesen Verkaufszeitraum beendet',
        'Online booking has closed for this sales period',
        'Onlinebooking er lukket for denne salgsperiode'):t(
        'Freie Termine bitte telefonisch erfragen.',
        'Please call to check availability.',
        'Ring til os for at høre om ledige tider.')
      status.textContent=note
    }
    frame.addEventListener('load',()=>{
      if(signal.aborted)return
      if(!visible())return clear()
      frame.contentWindow.postMessage(online?'nordseering:termin':'nordseering:ansicht','*',[channel.port2])
    },{once:true})
    frame.addEventListener('error',fail,{once:true})
    frame.height=online?'560':'1'
    frame.src=url.href
    view.hidden=false
    view.replaceChildren(frame)
  }

  button.addEventListener('click',()=>{
    if(panel.hidden)return
    updateAction()
    start()
    $('termin-titel').focus({preventScroll:true})
    panel.scrollIntoView({block:'start'})
  })
  load.addEventListener('click',event=>{
    if(!event.isTrusted||load.hidden||!visible())return
    clear()
    updateAction()
    start()
  })
  document.addEventListener('paketwechsel',({detail:next})=>{
    const updateHours=next.id!==selection?.id||!selection?.online
    if(next.id!==selection?.id||!next.online)clear()
    selection=next
    panel.hidden=!next.online
    if(panel.hidden)return
    updateAction()
    $('termin-auswahl').textContent=[byId(next.id).name,
      next.n+' '+t('Fahrer',next.n===1?'driver':'drivers',next.n===1?'kører':'kørere'),
      next.extra+' '+t(next.extra===1?'neue Haube':'neue Hauben',next.extra===1?'new balaclava':'new balaclavas',next.extra===1?'ny elefanthue':'nye elefanthuer'),
      t('Summe ','Total ','I alt ')+euro(next.cost)].join(' · ')
    if(updateHours)hours()
    requestAnimationFrame(start)
  })

  if(observed){
    const observer=new IntersectionObserver(entries=>{
      inView=entries.at(-1).isIntersecting
      start()
    },{threshold:[0,0.001]})
    observer.observe(panel)
  }else{
    window.addEventListener('scroll',start,{passive:true})
    window.addEventListener('resize',start)
  }
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden&&pending)clear()
    else{
      if(selection?.online)updateAction()
      start()
    }
  })
  document.addEventListener('prerenderingchange',start)
  window.addEventListener('pagehide',()=>{
    active=false
    clear()
  })
  window.addEventListener('pageshow',()=>{
    active=true
    if(selection?.online)updateAction()
    requestAnimationFrame(start)
  })

  document.addEventListener('click',event=>{
    const link=event.target.closest('a[href]')
    if(!link||!selection?.valid||event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey)return
    const to=new URL(link.href)
    const isLanguage=!!link.hreflang
    const rc=new URL('registrierung.html',document.baseURI)
    if(to.origin!==location.origin||(!isLanguage&&to.pathname!==rc.pathname))return
    const {id,n,extra}=selection
    const state={id,n,extra,day:day.value,time:time.value,until:Date.now()+(isLanguage?60000:3600000)}
    try{sessionStorage.setItem(key,JSON.stringify(state))}catch{}
  })
  $('paketwahl').dataset.buchung='bereit'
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
    if(selection.online)hours()
  })
})()
