'use strict'
;(() => {
  const $=id=>document.getElementById(id)
  const {produkte,byId,number,gesamt,grundpreis,haube,zeit}=fahrten
  const euro=n=>n.toLocaleString('de-DE')+' €'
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
      }
      if(mode==='kind'){
        const p=byId($('kind').value)
        return recommend(p?p.info+'. '+p.hinweis:'Alter und Größe entscheiden, ob ein Kind selbst fahren kann. Im Twin-Kart fährt ein Erwachsener.', 'Kinderkarts ansehen','familie.html')
      }
      if(mode==='solo')return recommend('Für eine einzelne Fahrt mit 9 PS plant etwa 15 Minuten ein. Voraussetzungen sind mindestens 16 Jahre und 160 cm Körpergröße.','Einzelfahrt ansehen','buchen.html?angebot=einzel')
      if(!n||g<0)return recommend('Prüft die Fahrer- und Gästezahl.','Alle Angebote','preise.html')
      const url='events.html?anzahl='+n+'&gaeste='+g+'#eventplaner'
      if(event||n>10)return recommend(n>10?'Fragt mehrere Läufe oder Fahrerwechsel an. Zuschauer können im Bistro mitfiebern.':'Plant Rennen und Bistro gemeinsam. Wir übernehmen eure Fahrer- und Gästezahl in den Anfragetext.','Event vorbereiten',url)
      if($('eignung').value!=='ja')return recommend('Klärt die Teilnahme erst mit der Bahn. Für Kinder gibt es je nach Alter und Größe ein Junior- oder Twin-Kart.','Teilnahme klären','kontakt.html')
      if(own&&n<10)return recommend('Mit weniger als zehn Fahrern ist eine eigene Bahn nicht gesichert. Fragt nach dem Mindestpreis für eure Gruppe.','Eigene Bahn anfragen',url)
      if(n<7)return recommend('Gruppentarife beginnen bei sieben Fahrern. Prüft einzelne Startplätze und fragt nach einem gemeinsamen Lauf.','Einzelfahrten ansehen','preise.html?typ=einzel&anzahl='+n)
      recommend(n===10?'Für zehn Fahrer kommen Top Race und Bahnmiete infrage. Vergleicht Rennrunden mit fester Bahnzeit. Lasst euch die Alleinnutzung bestätigen.':'Bahnmiete ist ab sieben Fahrern möglich. Ab acht kommen auch längere Top Races infrage. Andere Fahrer können dazukommen.', 'Passende Pakete','preise.html?anzahl='+n+(own?'&exklusiv=ja':''))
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
    $('ausstattung').textContent=(single?'2':'3')+'. Sturmhauben'
    $('allepreis').textContent='+'+euro(haube*n)
    $('teilwahl').hidden=n<=1
    $('teilfeld').hidden=mode!=='teil'||n<=1
    amount.max=Math.max(1,n-1)
    amount.disabled=$('teilfeld').hidden||!extras
    count.disabled=single
    $('bahninfo').textContent=p.id==='einzel'?'Bei Einzeltickets ist die Bahn nicht exklusiv. Prüft die freien Plätze für euren Lauf.':n===10?'Zehn Fahrer für die eigene Bahn. Klärt, was passiert, falls jemand ausfällt.':n>10?'Fragt für größere Gruppen mehrere Läufe oder Fahrerwechsel an.':'Unter zehn Fahrern können andere Gruppen dazukommen.'
    const ok=n>=p.min&&n<=p.max
    const valid=ok&&extra>=0
    const online=valid&&p.regiondo&&p.preis!==null&&target.dataset.katalog
    const mini=document.createElement('strong')
    mini.textContent=cost===null?'':euro(cost)+' ↓'
    $('kurz').hidden=cost===null
    $('kurz').replaceChildren(p.name+' · Richtpreis',mini)
    total.replaceChildren()
    $('bon').textContent=p.name
    if(!ok||extra<0){
      const error=!n?'Bitte eine Fahrerzahl eingeben.':!ok?n>10?'Bitte mehrere Läufe anfragen.':'Dieses Paket beginnt bei '+p.min+' Fahrern.':'Bitte die Anzahl der neuen Hauben prüfen.'
      total.textContent=error
    }else if(cost===null)total.textContent='Gesamtpreis auf Anfrage.'
    else{
      line(single?p.dauer:n+' × '+euro(p.preis),euro(grundpreis(p,n)))
      if(extras)line(extra+' neue Hauben',euro(extra*haube))
      line('Richtpreis',euro(cost),true)
    }
    $('zahlung').textContent=online?'Onlinebuchung ab 01.04.2027. Prüft Anzahlung und Restbetrag vor dem Abschluss bei Regiondo. Nur das Paket wird übernommen.':'Verfügbarkeit, Ausrüstung und Zahlungsbedingungen bitte mit der Bahn klären.'
    target.textContent=online?'Zur Buchungsseite ↗':n>10?'Mehrere Läufe anfragen ↗':'Mit der Bahn klären ↗'
    target.href=online?target.dataset.katalog+p.regiondo:n>10?'events.html?anzahl='+n+'#eventplaner':'tel:+4948349628962'
    target.hidden=!n||extra<0
    const url=new URL(location.href)
    url.searchParams.delete('re-product-id')
    url.searchParams.set('angebot',p.id)
    if(n)url.searchParams.set('anzahl',n)
    if(location.protocol!=='file:')history.replaceState(null,'',url)
    document.dispatchEvent(new CustomEvent('paketwechsel',{detail:{id:p.id,valid}}))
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
        price.textContent=v.preis===null?'Anfrage':euro(v.preis)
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
