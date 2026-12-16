'use strict'
;(() => {
  const $=id=>document.getElementById(id)
  const lang=document.documentElement.lang.slice(0,2)
  const t=(de,en,da)=>lang==='en'?en:lang==='da'?da:de
  const {produkte,byId,number,gesamt,grundpreis,haube,zeit,euro}=fahrten
  if($('hilfe')){
    if(new URLSearchParams(location.search).get('ziel')==='kind')$('ziel').value='kind'
    function help(){
      const mode=$('ziel').value, own=$('nurwir').checked
      const group=mode==='gruppe', event=mode==='firma'
      $('zahlen').hidden=!group&&!event
      $('grenzen').hidden=!group
      $('kinderwahl').hidden=mode!=='kind'
      $('personencheck').hidden=!['kind','solo'].includes(mode)
      $('groessenfeld').hidden=false
      const n=number($('anzahl').value,1,999,0)
      const g=number($('zuschauer').value,0,999,-1)
      function recommend(message,label,url){
        $('antwort').textContent=message
        $('zielseite').textContent=label+' ↗'
        $('zielseite').href=url
        document.dispatchEvent(new Event('auswahlwechsel'))
      }
      if(mode==='kind'||mode==='solo'){
        const age=$('alter'),height=$('groesse')
        const years=number(age.value,0,120,-1)
        const family=mode==='kind',choice=family?$('kind').value:'einzel'
        const askSize=years>=(family?10:16)
        $('groessenfeld').hidden=!askSize
        const cm=askSize?number(height.value,1,260,0):0
        const advice=t('Teilnahme klären','Check with the track','Spørg banen')
        const overview=t('Voraussetzungen ansehen','View requirements','Se kravene')
        if(years<0||askSize&&!cm)return recommend(years<0?
          t('Gebt das Alter in vollen Jahren an.','Enter the driver’s age in full years.','Angiv alderen i hele år.'):
          t('Gebt die Körpergröße in ganzen Zentimetern an.','Enter the height in whole centimetres.','Angiv højden i hele centimeter.'),
          overview,family?'familie.html':'preise.html')
        const fits=id=>fahrten.eignung(id,years,cm)
        const offer=id=>{
          const p=byId(id)
          return recommend(p.info+'. '+p.hinweis,p.name+' · '+euro(p.preis),'buchen.html?angebot='+id+'&anzahl=1')
        }
        if(!family){
          if(fits('einzel'))return offer('einzel')
          return recommend(t('Für 9 PS gelten mindestens 16 Jahre und 160 cm. Prüft die Kinderkarts.',
            'The 9 PS kart requires age 16 or over and at least 160 cm. Check our children’s options.',
            'En kart med 9 hk kræver mindst 16 år og 160 cm. Se mulighederne for børn.'),overview,'familie.html')
        }
        if(choice==='beide'&&fits('einzel'))return offer('einzel')
        if(choice!=='twin'&&fits('junior'))return offer('junior')
        if(choice!=='junior'&&fits('twin')&&!fits('junior'))return recommend(t(
          'Im Twin-Kart fährt ein Erwachsener. Das Kind ist 3 bis 10 Jahre alt und noch zu klein fürs Junior-Kart. Fragt die Begleitung bei uns an.',
          'An adult drives the twin kart. Children aged 3 to 10 who are too small for a junior kart can ride along. Check with us before visiting.',
          'En voksen kører twin-karten. Børn på 3 til 10 år, som endnu er for små til en juniorkart, kan køre med. Spørg os inden besøget.'),
          byId('twin').name+' · '+euro(byId('twin').preis),'buchen.html?angebot=twin&anzahl=1')
        return recommend(t('Selbst fahren im Junior-Kart ab 10 Jahren und 150 cm. Im Twin-Kart fahren Kinder von 3 bis 10 Jahren mit einem Erwachsenen mit, wenn sie noch zu klein fürs Junior-Kart sind.',
          'Junior kart drivers must be at least 10 and 150 cm tall. Children aged 3 to 10 who are too small for a junior kart may ride with an adult in a twin kart.',
          'En juniorkart kræver mindst 10 år og 150 cm. Børn på 3 til 10 år, som er for små til en juniorkart, kan køre med en voksen i en twin-kart.'),advice,'kontakt.html')
      }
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
  const target=$('weiter'), fallback=$('ersatz'), total=$('rechnung')
  // Statt statischer Vorbelegung wird erst die validierte Auswahl sichtbar.
  if(form.dataset.buchung!=='bereit')return
  const packages=produkte.filter(p=>p.id!=='event')
  for(const p of packages)menu.add(new Option(p.name+' · '+euro(p.preis),p.id))
  const requested=query.has('angebot')?byId(query.get('angebot')):
    packages.find(p=>p.regiondo&&p.regiondo===query.get('re-product-id'))
  menu.value=requested&&requested.id!=='event'?requested.id:'einzel'
  let drivers=number(query.get('anzahl'),1,999,0)
  const alternative=$('alternative'),mobile=$('mobil-weiter')
  mobile.onclick=()=>target.click()
  for(const [id,delta] of [['weniger',-1],['mehr-fahrer',1]]){
    $(id).onclick=()=>{
      count.value=Math.max(1,Math.min(999,(Number(count.value)||0)+delta))
      count.dispatchEvent(new Event('input',{bubbles:true}))
    }
  }
  alternative.onclick=()=>{
    menu.value=alternative.value
    changePackage()
    count.focus()
  }
  function line(label,price,large=false){
    const row=document.createElement('div')
    const cost=document.createElement('strong')
    cost.textContent=price
    if(large)row.className='sum'
    row.append(label+' ',cost,' ')
    return row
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
    $('extra-nr').textContent=single?'2':'3'
    $('allepreis').textContent=n?'+'+euro(haube*n):''
    $('vor-ort').textContent=n===1?t('Vor Ort kaufen','Buy at the track','Køb på banen'):
      t('Vor Ort für alle','Buy for everyone at the track','Køb til alle på banen')
    $('teilwahl').hidden=n<=1
    $('teilfeld').hidden=mode!=='teil'||n<=1
    amount.max=Math.max(1,n-1)
    amount.disabled=$('teilfeld').hidden||!extras
    amount.setAttribute('aria-describedby','teilhilfe')
    amount.setAttribute('aria-invalid',String(extra<0))
    $('teilhilfe').textContent=t('Anzahl von 1 bis ','Choose between 1 and ','Vælg mellem 1 og ')+amount.max
    $('teilpreis').textContent=extra>0&&mode==='teil'?'+'+euro(haube*extra):t('Anzahl wählen','Set quantity','Vælg antal')
    count.disabled=single
    $('weniger').disabled=n===1
    $('mehr-fahrer').disabled=n===999
    const ok=n>=p.min&&n<=p.max
    const valid=ok&&extra>=0
    const online=!!(valid&&p.regiondo&&p.preis!==null)
    count.setAttribute('aria-invalid',String(!ok))
    const lower=n>0&&n<p.min
    const other=lower?produkte.find(x=>x.min>1&&x.min<=n&&x.max>=n&&x.preis!==null)||byId('einzel'):null
    alternative.hidden=!other
    if(other){
      alternative.value=other.id
      alternative.textContent=t('Wechseln zu ','Switch to ','Skift til ')+other.name+' · '+euro(other.preis)+t(' p. P.',' each',' pr. person')
    }
    const trackHint=!n?t('Bitte Fahrerzahl eingeben.','Enter the number of drivers.','Angiv antallet af kørere.'):
      n>10?t('Über zehn Fahrer? Fragt mehrere Läufe oder Fahrerwechsel an.','For more than ten drivers, ask about multiple heats or driver changes.','Er I over ti kørere, så spørg om flere heat eller kørerskift.'):
      lower?t('Für dieses Paket braucht ihr mindestens '+p.min+' Fahrer.','This package requires at least '+p.min+' drivers.','Pakken kræver mindst '+p.min+' kørere.'):
      p.id==='einzel'?t('Bei Einzelfahrten können weitere Gäste im selben Lauf fahren.','Other guests may join your session.','Andre gæster kan køre med i samme heat.'):
      n===10?t('Mit zehn Fahrern habt ihr die Bahn für euch.','Ten drivers have the track to themselves.','Ti kørere har banen for sig selv.'):
      t('Unter zehn Fahrern können andere Gruppen dazukommen.','With fewer than ten drivers, other groups may join you.','Er I færre end ti kørere, kan andre grupper også køre med.')
    if($('bahninfo').textContent!==trackHint)$('bahninfo').textContent=trackHint
    $('pakete-link').href='preise.html'+(n>1?'?anzahl='+n:'')
    const estimate=t('Summe','Total','I alt')
    const mini=document.createElement('strong')
    mini.textContent=cost===null?(valid?euro(null):t('Auswahl prüfen','Check selection','Tjek valget')):euro(cost)
    const driversLabel=n+' '+t('Fahrer',n===1?'driver':'drivers',n===1?'kører':'kørere')
    if(cost!==null&&n>1){
      const group=document.createElement('small')
      group.textContent=' · '+driversLabel
      mini.append(group)
    }
    $('kurzpreis').replaceChildren(p.name,mini)
    $('kurzpreis').href=valid||n>10?'#bon':!ok?'#zahl':'#neue'
    mobile.hidden=!online
    const receipt=document.createDocumentFragment()
    $('bon').textContent=p.name
    if(!ok||extra<0){
      const error=!n?t('Bitte eine Fahrerzahl eingeben.','Enter the number of drivers.','Angiv antallet af kørere.'):
        !ok?n>10?t('Bitte mehrere Läufe anfragen.','Ask about multiple heats.','Spørg om flere heat.'):
        t('Dieses Paket beginnt bei '+p.min+' Fahrern.','This package requires at least '+p.min+' drivers.','Denne pakke kræver mindst '+p.min+' kørere.'):
        t('Bitte die Anzahl der neuen Hauben prüfen.','Check the number of new balaclavas.','Tjek antallet af nye elefanthuer.')
      receipt.textContent=error
    }else if(cost===null)receipt.textContent=t('Gesamtpreis auf Anfrage.','Total price on request.','Samlet pris på forespørgsel.')
    else{
      receipt.append(line(single?p.dauer:driversLabel+' × '+euro(p.preis),euro(grundpreis(p,n))))
      if(extras)receipt.append(line(extra+' '+(extra===1?t('neue Haube','new balaclava','ny elefanthue'):
        t('neue Hauben','new balaclavas','nye elefanthuer'))+(extra?t(' vor Ort',' at the track',' på banen'):''),euro(extra*haube)))
      receipt.append(line(estimate,euro(cost),true))
    }
    if(total.textContent!==receipt.textContent)total.replaceChildren(receipt)
    $('zahlung').textContent=''
    target.hidden=!online
    fallback.hidden=online||!n||extra<0
    fallback.textContent=n>10?t('Mehrere Läufe anfragen','Enquire about multiple heats','Spørg om flere heat'):
      t('Telefonisch anfragen','Call the track','Ring til banen')
    fallback.href=n>10?'events.html?anzahl='+n+'#eventplaner':'tel:+4948349628962'
    $('mobil-anfrage').hidden=fallback.hidden||lower
    $('mobil-anfrage').href=fallback.href
    $('vor-anreise').hidden=online||!valid
    const url=new URL(location.href)
    url.searchParams.delete('re-product-id')
    url.searchParams.set('angebot',p.id)
    if(n)url.searchParams.set('anzahl',n)
    else url.searchParams.delete('anzahl')
    if(location.protocol!=='file:')history.replaceState(null,'',url)
    document.dispatchEvent(new CustomEvent('paketwechsel',{detail:{id:p.id,valid,online,n,extra,cost}}))
    document.dispatchEvent(new Event('auswahlwechsel'))
  }
  function changePackage(rebuild=true){
    const p=byId(menu.value)
    const race=p.typ==='rennen',hire=p.typ==='zeit',kids=p.typ==='kinder'
    $('kategorie').textContent=p.name
    const photoId=kids?7:race?36:hire?11:28
    const photo=$('motiv')
    if(photo.dataset.id!==String(photoId)){
      photo.dataset.id=photoId
      photo.replaceChildren($('bild-'+photoId).content.cloneNode(true))
    }
    const duration=race?zeit(p):hire?'':p.dauer
    $('umfang').textContent=(duration?duration+' · ':'')+p.info+'. '+p.inklusive+'.'
    $('regel').textContent=p.hinweis
    count.value=p.max===1?1:drivers||(p.min>1?10:1)
    if((p.max===1||+count.value<=1)&&form.elements.extra.value==='teil')form.elements.extra.value='keine'
    const list=$('varianten')
    if(rebuild){
      list.replaceChildren()
      const variants=produkte.filter(v=>p.karte?v.karte:v.typ===p.typ&&!v.karte)
      if(variants.length>1)for(const v of variants){
        const l=document.createElement('label')
        const input=document.createElement('input')
        input.type='radio';input.name='paket';input.value=v.id;input.checked=v.id===p.id
        const name=document.createElement('span')
        name.textContent=p.karte?v.name.split(' · ').at(-1):kids?v.name:v.dauer
        if(p.karte){
          const sub=document.createElement('small')
          sub.textContent=v.alter+'+ · '+v.groesse+' cm'
          name.append(sub)
        }else if(!kids){
          const sub=document.createElement('small')
          sub.textContent=(v.min===v.max?v.min:v.min+'–'+v.max)+t(' Fahrer',' drivers',' kørere')
          name.append(sub)
        }
        const price=document.createElement('strong')
        price.textContent=v.preis===null?t('Anfrage','Enquire','Spørg os'):euro(v.preis)
        if(!kids&&!p.karte&&v.preis!==null){
          const unit=document.createElement('small')
          unit.textContent=t('pro Fahrer','per driver','pr. kører')
          price.append(unit)
        }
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
      drivers=number(count.value,1,999,0)
      if(+count.value<=1&&form.elements.extra.value==='teil')form.elements.extra.value='keine'
    }
    calculate()
  }
  changePackage()
  $('ohne-rechner').hidden=true
  form.closest('.config').hidden=false
  $('kurz').hidden=false
  // Im Bon ist die Hauptaktion bereits sichtbar. Die Leiste führt dann zurück zur Auswahl.
  if(typeof IntersectionObserver==='function'){
    const watchForm=new IntersectionObserver(entries=>{
      const rect=entries.at(-1).boundingClientRect
      $('kurz').classList.toggle('am-bon',rect.bottom<=80)
    },{rootMargin:'-80px 0px 0px 0px'})
    watchForm.observe(form)
  }

  // Erst nach der Wiederherstellung von Sprache und Extras zum tatsächlich gefüllten Bon springen.
  if(location.hash==='#bon'){
    const initialY=window.scrollY
    document.addEventListener('DOMContentLoaded',()=>{
      requestAnimationFrame(()=>{
        if(location.hash!=='#bon'||document.activeElement!==document.body&&document.activeElement!==$('bon'))return
        const rect=$('bon').getBoundingClientRect()
        const bar=$('kurz').getBoundingClientRect()
        if(window.scrollY!==initialY&&rect.top>=bar.height&&rect.bottom<=innerHeight)return
        $('bon').focus({preventScroll:true})
        $('bon').scrollIntoView({block:'start',behavior:'instant'})
      })
    },{once:true})
  }
})()
