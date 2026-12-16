'use strict'
;(() => {
  const $ = id => document.getElementById(id)
  const lang=document.documentElement.lang.slice(0,2)
  const t=(de,en,da)=>lang==='en'?en:lang==='da'?da:de
  const changed=()=>document.dispatchEvent(new Event('auswahlwechsel'))
  const menu=$('menu'), nav=$('links')
  const query=new URLSearchParams(location.search)
  function showMenu(open) {
    menu.setAttribute('aria-expanded',String(open))
    nav.classList.toggle('open',open)
    menu.textContent=open?t('Zu','Close','Luk'):t('Menü','Menu','Menu')
  }
  menu.addEventListener('click',()=>showMenu(!nav.classList.contains('open')))
  document.addEventListener('click',e=>{if(e.target!==menu&&!nav.contains(e.target))showMenu(false)})
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){showMenu(false);menu.focus()}})
  const {produkte,byId,number,filter,grundpreis,gesamt,haube,zeit,euro}=fahrten
  const link=(p,n)=>p.id==='event'?'events.html?anzahl='+n+'#eventplaner':
      'buchen.html?angebot='+p.id+'&anzahl='+n
  function select(id,key){
    const value=query.get(key)
    if(value&&[...$(id).options].some(o=>o.value===value))$(id).value=value
  }
  function el(tag,txt){
    const e=document.createElement(tag)
    e.textContent=txt
    return e
  }
  if($('filter')){
    const list=$('pakete'), selected=new Set()
    const boxes=new Map([...list.children].map(c=>[c.dataset.id,c]))
    const dialog=$('vergleich')
    let count
    const participants=p=>fahrten.start(p,count||(($('allein').checked||p.min>1||p.id==='event')?10:1))
    const actionLabel=p=>p.id==='event'?t('Event planen','Plan an event','Planlæg arrangement'):
      p.karte||['junior','twin','bahn-60'].includes(p.id)?t('Anfragen','Enquire','Spørg os'):t('Auswählen','Select','Vælg')
    select('art','typ')
    select('dauer','dauer')
    select('budget','budget')
    select('sort','sort')
    const showMore=open=>{
      $('mehr').setAttribute('aria-expanded',String(open))
      $('mehr').textContent=t('Preis & Sortierung','Price & sort','Pris og sortering')+(open?' −':' +')
    }
    $('mehr').onclick=()=>{
      showMore($('mehr').getAttribute('aria-expanded')==='false')
      changed()
    }
    showMore($('budget').value!=='0'||$('sort').value!=='passend')
    $('fahrer').value=number(query.get('anzahl'),1,999,'')
    $('allein').checked=query.get('exklusiv')==='ja'
    function apply(change=true){
      count=number($('fahrer').value,1,999,0)
      const alone=$('allein').checked
      const criteria={anzahl:count,typ:$('art').value,dauer:$('dauer').value,exklusiv:alone,budget:+$('budget').value,sort:$('sort').value}
      const sorted=filter(criteria)
      const valid=sorted.filter(r=>!r.reason)
      const invalid=$('fahrer').value!==''&&!count||$('fahrer').validity.badInput
      $('fahrer').setAttribute('aria-invalid',String(invalid))
      const feedback=$('treffer')
      feedback.textContent=invalid?t('Bitte 1 bis 999 Fahrer eingeben.','Enter between 1 and 999 drivers.','Angiv mellem 1 og 999 kørere.'):
        valid.length===0?t('Kein Treffer. Ändert einen Filter oder fragt ein Event an.','No matches. Change a filter or enquire about an event.','Ingen resultater. Prøv et andet filter, eller spørg om et arrangement.'):
        t(valid.length+' von '+produkte.length+' Angeboten'+(valid.length===produkte.length?'':' im Filter'),
          'Showing '+valid.length+' of '+produkte.length+' options',
          'Viser '+valid.length+' af '+produkte.length+' muligheder')
      $('ausweg').hidden=invalid||valid.length>0&&count<=10
      $('ausweg').href='events.html?anzahl='+(count||10)+'#eventplaner'
      $('hinweis').textContent=count>10?t('Für mehr als zehn Fahrer planen wir mehrere Läufe oder Fahrerwechsel.',
        'For more than ten drivers, we arrange several heats or driver changes.',
        'Er I flere end ti kørere, planlægger vi flere heat eller kørerskift.'):
        alone&&count&&count<10?t('Für eine eigene Bahn unter zehn Fahrern bitte individuell anfragen.',
          'Fewer than ten drivers? Contact us to ask about exclusive track hire.',
          'Er I færre end ti kørere? Kontakt os, hvis I vil have banen for jer selv.'):
        alone&&!count?t('Für die eigene Bahn rechnen wir mit zehn Fahrern.',
          'Prices for exclusive use of the track are based on ten drivers.',
          'Vi beregner prisen for at have banen for jer selv ud fra ti kørere.'):''
      for(const row of sorted){
        const {p,reason}=row, card=boxes.get(p.id)
        const mismatch=invalid?t('Anzahl prüfen','Check driver numbers','Tjek antal kørere'):reason
        const n=participants(p)
        const action=card.querySelector('.choose')
        card.classList.toggle('outside',!!mismatch)
        const flag=card.querySelector('.flagline')
        flag.textContent=mismatch||(p.typ==='event'?t('Individuell','Tailor-made','Efter aftale'):
          p.min>1?t('Ab '+p.min+' Fahrern',p.min+'+ drivers','Fra '+p.min+' kørere'):
          p.id==='twin'?t('Mitfahrer','Passenger','Passager'):
          p.karte?t('Mehrfachkarte','Multi-session pass','Klippekort'):t('Einzelfahrt','Single session','Enkelttur'))
        const input=card.querySelector('input')
        input.disabled=!!mismatch||(!selected.has(p.id)&&selected.size>=3)
        if(mismatch){selected.delete(p.id);input.checked=false}
        const total=card.querySelector('.cost')
        total.textContent=!mismatch&&p.preis!==null&&n>1?euro(grundpreis(p,n))+t(' für '+n+' Fahrer',' for '+n+' drivers',' for '+n+' kørere'):
          p.preis===null?t('Preis auf Anfrage','Price on request','Pris på forespørgsel'):
          p.karte?t('pro Karte','per pass','pr. kort'):p.id==='twin'?t('pro Fahrt','per ride','pr. tur'):t('pro Fahrer','per driver','pr. kører')
        if(mismatch){
          action.removeAttribute('href')
          action.setAttribute('aria-disabled','true')
          action.textContent=t('Außerhalb der Auswahl','Outside your filters','Uden for dit valg')
        }
        else{action.href=link(p,n);action.removeAttribute('aria-disabled')
          action.textContent=actionLabel(p)+' ↗'}
        list.append(card)
      }
      if(change&&!invalid&&location.protocol!=='file:'){
        const url=new URL(location.href)
        url.search=''
        for(const [k,v] of Object.entries(criteria)){
          if(v&&v!=='alle'&&v!=='passend')url.searchParams.set(k,v===true?'ja':v)
        }
        history.replaceState(null,'',url)
      }
      selection()
    }
    function selection(){
      for(const [id,card] of boxes){
        const c=card.querySelector('input')
        c.disabled=card.classList.contains('outside')||(!c.checked&&selected.size>=3)
      }
      $('vergleichen').hidden=!selected.size
      $('vergleichen').disabled=selected.size<2
      $('vergleichen').textContent=selected.size===1?t('1 gewählt · Weiteres markieren','1 selected · Choose another','1 valgt · Vælg en til'):
        t(selected.size+' vergleichen','Compare '+selected.size,'Sammenlign '+selected.size)
      $('auswahl').hidden=!selected.size
      changed()
    }
    $('filter').addEventListener('submit',e=>e.preventDefault())
    $('filter').addEventListener('input',()=>apply())
    $('loeschen').onclick=()=>{
      $('filter').reset()
      showMore(false)
      selected.clear()
      for(const c of list.querySelectorAll('input'))c.checked=false
      apply()
    }
    list.addEventListener('change',e=>{
      const c=e.target
      if(c.type!=='checkbox')return
      if(c.checked)selected.add(c.value)
      else selected.delete(c.value)
      selection()
    })
    $('auswahl').onclick=()=>{
      selected.clear()
      for(const c of list.querySelectorAll('input'))c.checked=false
      selection()
    }
    $('vergleichen').onclick=()=>{
      const values=[...selected].map(byId)
      const table=$('matrix')
      table.replaceChildren()
      const pack=t('Paket','Package','Pakke'), choice=t('Auswahl','Choose','Vælg')
      const ask=euro(null)
      const conditions=p=>{
        if(p.id==='twin')return p.alter+'–'+p.bisAlter+t(' Jahre, zu klein fürs Junior-Kart. Ein Erwachsener fährt.',
          ' years, too small for a Junior kart. An adult drives.',' år og for lille til en Junior-kart. En voksen kører.')
        if(!p.alter||!p.groesse)return t('Alter und Größe erfragen','Ask about age and height','Spørg om alder og højde')
        return p.alter+t('+ Jahre · ab ','+ years · at least ','+ år · mindst ')+p.groesse+' cm'+
          (p.maxKg?t(' · bis ',' · up to ',' · maks. ')+p.maxKg+' kg':'')
      }
      const duration=p=>{
        if(p.runden)return zeit(p)+t(' · 30 Min. früher da sein',' · arrive 30 min early',' · mød op 30 min. før start')
        if(p.typ==='zeit')return p.dauer+t(' Bahnzeit · 30 Min. vorher da sein',' on track · arrive 30 min early',' på banen · mød op 30 min. før start')
        if(p.id==='einzel')return p.dauer+t(' Fahrt · 20 Min. vorher einchecken',' on track · check in 20 min early',' på banen · tjek ind 20 min. før start')
        return ask
      }
      for(const [label,fn] of [
        [pack,p=>p.name],
        [t('Fahrtzeit','Time or laps','Tid eller omgange'),p=>p.dauer],
        [t('Voraussetzungen','Requirements','Krav'),conditions],
        [t('Preis','Price','Pris'),p=>euro(p.preis)+(p.preis===null?'':p.karte?t(' je Karte',' per pass',' pr. kort'):
          p.id==='twin'?t(' je Fahrt',' per ride',' pr. tur'):t(' je Fahrer',' per driver',' pr. kører'))],
        [t('Grundpreis','Base price','Grundpris'),p=>{
          const n=participants(p)
          return p.preis===null?ask:euro(grundpreis(p,n))+(n>1?t(' für ',' for ',' for ')+n:'')
        }],
        [t('Gesamtpreis mit neuen Hauben','Total with new balaclavas','I alt med nye elefanthuer'),p=>{
          const n=participants(p)
          const total=gesamt(p,n,n)
          return total===null?ask:euro(total)+t(' inkl. ',' incl. ',' inkl. ')+n+' × '+euro(haube)
        }],
        [t('Gesamtdauer','Total time','Samlet tid'),duration],
        [t('Ablauf','Format','Forløb'),p=>p.info],
        [t('Leistungen','Included','Inkluderet'),p=>p.inklusive],
        [t('Fahrer','Drivers','Kørere'),p=>p.id==='event'?t('Nach Absprache','By arrangement','Efter aftale'):
          p.id==='twin'?t('1 Erwachsener + 1 Kind','1 adult + 1 child','1 voksen + 1 barn'):
          p.max===1?p.karte?t('1 Karte für 10 Fahrten','1 pass for 10 sessions','1 kort til 10 ture'):t('1 Fahrer','1 driver','1 kører'):
          p.min===p.max?t('10 Fahrer','10 drivers','10 kørere'):
          p.min+t(' bis ',' to ',' til ')+p.max+t(' Fahrer',' drivers',' kørere')],
        [t('Eigene Bahn','Exclusive use','Banen for jer selv'),p=>p.id==='event'?ask:
          p.min>1?t('Ab 10 Fahrern','10+ drivers','Fra 10 kørere'):t('Nein','No','Nej')],
        [t('Beachten','Good to know','Godt at vide'),p=>p.hinweis],[choice,actionLabel]
      ]){
        const tr=table.insertRow()
        const h=el('th',label);h.scope='row';tr.append(h)
        for(const p of values){
          const c=el(label===pack?'th':'td',fn(p))
          if(label===pack)c.scope='col'
          if(label===choice){
            const a=el('a',fn(p))
            a.href=link(p,participants(p))
            a.setAttribute('aria-label',a.textContent+' · '+p.name)
            c.replaceChildren(a)
          }
          tr.append(c)
        }
      }
      table.parentElement.scrollTop=0
      dialog.showModal()
      changed()
    }
    $('schliessen').onclick=()=>dialog.close()
    dialog.addEventListener('close',changed)
    apply(false)
  }
  if($('wunsch')){
    const form=$('wunsch')
    const result=$('textvorschlag')
    const render=()=>{
      const n=number($('team').value,1,999,0)
      const guest=number($('gast').value,0,999,-1)
      const valid=!!n&&guest>=0&&form.checkValidity()
      $('kopieren').disabled=!valid
      $('kopieren').textContent=t('Anfragetext kopieren','Copy enquiry','Kopiér forespørgsel')
      if(!valid){
        result.textContent=t('Bitte prüft die Angaben.','Please check the details.','Tjek venligst oplysningerne.')
        changed()
        return
      }
      const day=$('datum').value
      const date=day?new Date(day+'T12:00:00').toLocaleDateString(t('de-DE','en-GB','da-DK'),{
        day:'2-digit',month:lang==='de'?'2-digit':'long',year:'numeric'
      }):t('flexibel','flexible','fleksibel')
      const time=$('zeitfenster').value, format=$('format').value
      const bistro=$('bistro').checked?t('Bitte berücksichtigen Sie auch das Bistro. ',
        'Please include options for the bistro as well. ','Vi vil også gerne høre om mulighederne i bistroen. '):''
      result.textContent=t(
        'Guten Tag, wir planen ein Firmenevent in Büsum. Wunschtermin '+date+', Zeitfenster '+time+'. Wir rechnen mit '+n+' Personen am Steuer und '+guest+' Gästen ohne Fahrt. Wir interessieren uns für '+format+'. '+bistro+'Können Sie uns einen möglichen Ablauf, Fahrzeit je Person, Exklusivität und Gesamtpreis inklusive Pflichtkosten sowie Zahlungs- und Stornobedingungen nennen? Vielen Dank!',
        'Hello, we’re planning a corporate event in Büsum. Our preferred date is '+date+' and our preferred time is '+time+'. We expect '+n+(n===1?' driver':' drivers')+' and '+guest+(guest===1?' spectator':' spectators')+'. We’re interested in '+format+'. '+bistro+'Could you suggest a schedule, including how long each person would drive and whether we would have the track to ourselves? Please quote the total price including all compulsory charges and let us know your payment and cancellation terms. Thank you!',
        'Hej, vi planlægger et firmaarrangement i Büsum. Ønsket dato er '+date+', og vores foretrukne tidspunkt er '+time+'. Vi forventer '+n+(n===1?' kører':' kørere')+' og '+guest+(guest===1?' tilskuer':' tilskuere')+'. Vi er interesserede i '+format+'. '+bistro+'Kan I foreslå et program og oplyse, hvor længe hver deltager kan køre, og om vi kan få banen for os selv? Vi vil gerne kende den samlede pris inklusive alle obligatoriske tillæg samt betalings- og afbestillingsbetingelserne. På forhånd tak!'
      )
      changed()
    }
    form.oninput=render; form.onsubmit=e=>e.preventDefault()
    $('datum').min=['2027-04-01',new Date().toLocaleDateString('sv-SE')].sort().at(-1)
    $('kopieren').onclick=async()=>{
      try{
        await navigator.clipboard.writeText(result.textContent)
        $('kopieren').textContent=t('Kopiert · Noch nicht versendet','Copied · Not sent','Kopieret · Ikke sendt')
      }catch{
        const range=document.createRange()
        range.selectNodeContents(result)
        getSelection().removeAllRanges()
        getSelection().addRange(range)
        $('kopieren').textContent=t('Text markiert · Bitte kopieren','Text selected · Please copy','Teksten er markeret · Kopiér den')
      }
    }
    $('team').value=number(query.get('anzahl'),1,999,10)
    $('gast').value=number(query.get('gaeste'),0,999,query.has('anzahl')?0:4)
    render()
  }
})()
