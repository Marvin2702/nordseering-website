'use strict'
;(() => {
  const $=id=>document.getElementById(id)
  const lang=document.documentElement.lang.slice(0,2)
  const t=(de,en,da)=>lang==='en'?en:lang==='da'?da:de
  const {produkte,byId,number,gesamt,grundpreis,haube,zeit,euro}=fahrten
  if($('hilfe')){
    function help(){
      const mode=$('ziel').value, own=$('nurwir').checked
      const group=mode==='gruppe', event=mode==='firma'
      $('zahlen').hidden=!group&&!event
      $('grenzen').hidden=!group
      $('kinderwahl').hidden=mode!=='kind'
      const n=number($('anzahl').value,1,999,0)
      const g=number($('zuschauer').value,0,999,-1)
      function recommend(message,label,url){
        $('antwort').textContent=message
        $('zielseite').textContent=label+' ↗'
        $('zielseite').href=url
        document.dispatchEvent(new Event('auswahlwechsel'))
      }
      if(mode==='kind'){
        const p=byId($('kind').value)
        return recommend(p?p.info+'. '+p.hinweis:t(
          'Alter und Größe entscheiden, ob ein Kind selbst fahren kann. Im Twin-Kart fährt ein Erwachsener.',
          'Whether a child can drive depends on their age and height. In a twin kart, an adult drives.',
          'Barnets alder og højde afgør, om det selv kan køre. I en twin-kart sidder en voksen ved rattet.'),
          t('Kinderkarts ansehen','See karts for children','Se karts til børn'),'familie.html')
      }
      if(mode==='solo')return recommend(t(
        'Für eine einzelne Fahrt mit 9 PS plant etwa 15 Minuten ein. Voraussetzungen sind mindestens 16 Jahre und 160 cm Körpergröße.',
        'A single session in a 9 PS kart lasts about 15 minutes. Drivers must be at least 16 years old and 160 cm tall.',
        'En enkelttur i en kart med 9 hk varer cirka 15 minutter. Du skal være fyldt 16 år og være mindst 160 cm høj.'),
        t('Einzelfahrt ansehen','View single session','Se enkelttur'),'buchen.html?angebot=einzel')
      if(!n||g<0)return recommend(t('Prüft die Fahrer- und Gästezahl.','Check the number of drivers and spectators.','Tjek antallet af kørere og tilskuere.'),
        t('Alle Angebote','All options','Alle muligheder'),'preise.html')
      const url='events.html?anzahl='+n+'&gaeste='+g+'#eventplaner'
      if(event||n>10)return recommend(n>10?t(
        'Fragt mehrere Läufe oder Fahrerwechsel an. Zuschauer können im Bistro mitfiebern.',
        'Ask about multiple heats or driver changes. Spectators can watch the race from the bistro.',
        'Spørg om flere heat eller kørerskift. Tilskuerne kan følge løbet fra bistroen.'):t(
        'Plant Rennen und Bistro gemeinsam. Wir übernehmen eure Fahrer- und Gästezahl in den Anfragetext.',
        'Plan the race and your visit to the bistro together. We’ll include the number of drivers and spectators in your enquiry.',
        'Planlæg løbet og besøget i bistroen sammen. Vi tager antallet af kørere og tilskuere med i jeres forespørgsel.'),
        t('Event vorbereiten','Plan your event','Planlæg jeres arrangement'),url)
      if($('eignung').value!=='ja')return recommend(t(
        'Klärt die Teilnahme erst mit der Bahn. Für Kinder gibt es je nach Alter und Größe ein Junior- oder Twin-Kart.',
        'Check with the track first to see who can drive. Depending on their age and height, children can drive a junior kart or ride in a twin kart.',
        'Spørg først banen, hvem der kan køre. Afhængigt af alder og højde kan børn selv køre i en juniorkart eller være passager i en twin-kart.'),
        t('Teilnahme klären','Check who can drive','Spørg, hvem der kan køre'),'kontakt.html')
      if(own&&n<10)return recommend(t(
        'Mit weniger als zehn Fahrern ist eine eigene Bahn nicht gesichert. Fragt nach dem Mindestpreis für eure Gruppe.',
        'With fewer than ten drivers, exclusive use of the track isn’t guaranteed. Ask about the minimum price for your group.',
        'Hvis I er færre end ti kørere, er I ikke sikret banen for jer selv. Spørg om mindsteprisen for jeres gruppe.'),
        t('Eigene Bahn anfragen','Enquire about exclusive use','Spørg om at få banen for jer selv'),url)
      if(n<7)return recommend(t(
        'Gruppentarife beginnen bei sieben Fahrern. Prüft einzelne Startplätze und fragt nach einem gemeinsamen Lauf.',
        'Group rates start at seven drivers. Check individual tickets and ask if you can all drive in the same session.',
        'Gruppepriser gælder fra syv kørere. Se på enkeltbilletter, og spørg, om I kan køre i samme heat.'),
        t('Einzelfahrten ansehen','View single sessions','Se enkeltture'),'preise.html?typ=einzel&anzahl='+n)
      recommend(n===10?t(
        'Für zehn Fahrer kommen Top Race und Bahnmiete infrage. Vergleicht Rennrunden mit fester Bahnzeit. Lasst euch die Alleinnutzung bestätigen.',
        'Ten drivers can choose between Top Race and track hire. Compare a set number of laps with a set time on the track. Ask us to confirm exclusive use.',
        'Som ti kørere kan I vælge mellem Top Race og baneleje. Sammenlign et fast antal omgange med en fast tid på banen. Få bekræftet, at I har banen for jer selv.'):t(
        'Bahnmiete ist ab sieben Fahrern möglich. Ab acht kommen auch längere Top Races infrage. Andere Fahrer können dazukommen.',
        'Track hire is available from seven drivers. With eight or more, you can also choose a longer Top Race. Other drivers may join you.',
        'Baneleje er muligt fra syv kørere. Fra otte kan I også vælge et længere Top Race. Andre kørere kan være med på banen.'),
        t('Passende Pakete','Matching packages','Pakker til jer'),'preise.html?anzahl='+n+(own?'&exklusiv=ja':''))
    }
    $('hilfe').oninput=help
    $('hilfe').onsubmit=e=>e.preventDefault()
    help()
    return
  }
  const query=new URLSearchParams(location.search)
  const form=$('paketwahl'), menu=$('produkt'), count=$('zahl'), amount=$('neue')
  const target=$('weiter'), total=$('rechnung')
  const requested=byId(query.get('angebot'))||produkte.find(p=>p.regiondo&&p.regiondo===query.get('re-product-id'))
  menu.value=requested&&requested.id!=='event'?requested.id:'einzel'
  let raceCount=10, ticketCount=1
  if(menu.value==='einzel')ticketCount=number(query.get('anzahl'),1,999,1)
  else if(requested?.min>1)raceCount=number(query.get('anzahl'),1,999,10)
  function line(label,price,large=false){
    const row=document.createElement('div')
    const cost=document.createElement('strong')
    cost.textContent=price
    if(large)row.className='sum'
    row.append(label,cost)
    total.append(row)
  }
  function calculate(){
    const p=byId(menu.value), single=p.max===1
    const n=single?1:number(count.value,1,999,0)
    const extras=!(p.karte||p.id==='twin'||p.preis===null)
    const mode=form.elements.extra.value
    const extra=!extras||mode==='keine'?0:mode==='alle'?n:number(amount.value,1,n-1,-1)
    const cost=gesamt(p,n,extra)
    $('gruppe').hidden=single
    $('extras').hidden=!extras
    $('ausstattung').textContent=(single?'2':'3')+'. '+t('Sturmhauben','Balaclavas','Elefanthuer')
    $('allepreis').textContent='+'+euro(haube*n)
    $('teilwahl').hidden=n<=1
    $('teilfeld').hidden=mode!=='teil'||n<=1
    amount.max=Math.max(1,n-1)
    amount.disabled=$('teilfeld').hidden||!extras
    count.disabled=single
    $('bahninfo').textContent=p.id==='einzel'?t(
      'Bei Einzeltickets ist die Bahn nicht exklusiv. Prüft die freien Plätze für euren Lauf.',
      'Individual tickets don’t include exclusive use of the track. Check how many places are available for your session.',
      'Med enkeltbilletter har I ikke banen for jer selv. Tjek, hvor mange ledige pladser der er i jeres heat.'):
      n===10?t('Zehn Fahrer für die eigene Bahn. Klärt, was passiert, falls jemand ausfällt.',
        'Ten drivers can have the track to themselves. Ask what happens if someone drops out.',
        'Ti kørere kan få banen for sig selv. Spørg, hvad der sker, hvis en af jer melder afbud.'):
      n>10?t('Fragt für größere Gruppen mehrere Läufe oder Fahrerwechsel an.',
        'For larger groups, ask about multiple heats or driver changes.',
        'Er I en større gruppe, så spørg om flere heat eller kørerskift.'):
      t('Unter zehn Fahrern können andere Gruppen dazukommen.',
        'With fewer than ten drivers, you may share the track with other groups.',
        'Er I færre end ti kørere, kan andre grupper også køre med.')
    const ok=n>=p.min&&n<=p.max
    const valid=ok&&extra>=0
    const online=valid&&p.regiondo&&p.preis!==null&&target.dataset.katalog
    const mini=document.createElement('strong')
    mini.textContent=cost===null?'':euro(cost)+' ↓'
    $('kurz').hidden=cost===null
    const estimate=t('Richtpreis','Estimated price','Vejledende pris')
    $('kurz').replaceChildren(p.name+' · '+estimate,mini)
    total.replaceChildren()
    $('bon').textContent=p.name
    if(!ok||extra<0){
      const error=!n?t('Bitte eine Fahrerzahl eingeben.','Enter the number of drivers.','Angiv antallet af kørere.'):
        !ok?n>10?t('Bitte mehrere Läufe anfragen.','Ask about multiple heats.','Spørg om flere heat.'):
        t('Dieses Paket beginnt bei '+p.min+' Fahrern.','This package requires at least '+p.min+' drivers.','Denne pakke kræver mindst '+p.min+' kørere.'):
        t('Bitte die Anzahl der neuen Hauben prüfen.','Check the number of new balaclavas.','Tjek antallet af nye elefanthuer.')
      total.textContent=error
    }else if(cost===null)total.textContent=t('Gesamtpreis auf Anfrage.','Total price on request.','Samlet pris på forespørgsel.')
    else{
      line(single?p.dauer:n+' × '+euro(p.preis),euro(grundpreis(p,n)))
      if(extras)line(extra+' '+(extra===1?t('neue Haube','new balaclava','ny elefanthue'):
        t('neue Hauben','new balaclavas','nye elefanthuer')),euro(extra*haube))
      line(estimate,euro(cost),true)
    }
    $('zahlung').textContent=online?t(
      'Onlinebuchung ab 01.04.2027. Prüft Anzahlung und Restbetrag vor dem Abschluss bei Regiondo. Nur das Paket wird übernommen.',
      'Online booking opens on 1 April 2027. The booking page is in German. Only your selected package carries over. Check the deposit and remaining balance before confirming with Regiondo.',
      'Onlinebooking åbner 1. april 2027. Bookingsiden er på tysk. Kun den valgte pakke overføres. Tjek depositum og restbeløb, før I bekræfter hos Regiondo.'):t(
      'Verfügbarkeit, Ausrüstung und Zahlungsbedingungen bitte mit der Bahn klären.',
      'Contact the track about availability, equipment and payment terms.',
      'Kontakt banen om ledige tider, udstyr og betalingsbetingelser.')
    target.textContent=(online?t('Zur Buchungsseite','Go to booking','Gå til booking'):
      n>10?t('Mehrere Läufe anfragen','Enquire about multiple heats','Spørg om flere heat'):
      t('Mit der Bahn klären','Call the track','Ring til banen'))+' ↗'
    target.href=online?target.dataset.katalog+p.regiondo:n>10?'events.html?anzahl='+n+'#eventplaner':'tel:+4948349628962'
    target.hidden=!n||extra<0
    const url=new URL(location.href)
    url.searchParams.delete('re-product-id')
    url.searchParams.set('angebot',p.id)
    if(n)url.searchParams.set('anzahl',n)
    if(location.protocol!=='file:')history.replaceState(null,'',url)
    document.dispatchEvent(new CustomEvent('paketwechsel',{detail:{id:p.id,valid}}))
    document.dispatchEvent(new Event('auswahlwechsel'))
  }
  function changePackage(rebuild=true){
    const p=byId(menu.value)
    $('umfang').textContent=p.dauer+' · '+zeit(p).replace(/\.$/,'')+'. '+p.info+'. '+p.inklusive+'.'
    $('regel').textContent=p.hinweis
    count.value=p.id==='einzel'?ticketCount:raceCount
    if((p.max===1||+count.value<=1)&&form.elements.extra.value==='teil')form.elements.extra.value='keine'
    const list=$('varianten')
    if(rebuild){
      list.replaceChildren()
      if(!p.karte)for(const v of produkte.filter(v=>v.typ===p.typ&&!v.karte)){
        if(v.typ==='einzel')continue
        const l=document.createElement('label')
        const input=document.createElement('input')
        input.type='radio';input.name='paket';input.value=v.id;input.checked=v.id===p.id
        const name=document.createElement('span')
        name.textContent=v.typ==='kinder'?v.name:v.dauer
        const price=document.createElement('strong')
        price.textContent=v.preis===null?t('Anfrage','Enquire','Spørg os'):euro(v.preis)
        l.append(input,name,price)
        list.append(l)
      }
    }
    calculate()
  }
  form.onsubmit=e=>e.preventDefault()
  form.oninput=e=>{
    if(e.target===menu)return changePackage()
    if(e.target.name==='paket'){menu.value=e.target.value;return changePackage(false)}
    if(e.target===count){
      if(menu.value==='einzel')ticketCount=count.value
      else raceCount=count.value
      if(+count.value<=1&&form.elements.extra.value==='teil')form.elements.extra.value='keine'
    }
    calculate()
  }
  changePackage()
})()
