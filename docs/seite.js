'use strict'
;(() => {
  const $ = id => document.getElementById(id)
  const menu=$('menu'), nav=$('links')
  const query=new URLSearchParams(location.search)
  function showMenu(open) {
    menu.setAttribute('aria-expanded',String(open))
    nav.classList.toggle('open',open)
    menu.textContent=open?'Zu':'Menü'
  }
  menu.addEventListener('click',()=>showMenu(!nav.classList.contains('open')))
  document.addEventListener('click',e=>{if(e.target!==menu&&!nav.contains(e.target))showMenu(false)})
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){showMenu(false);menu.focus()}})
  const {produkte,byId,number,filter,gesamt,grundpreis,haube,zeit}=fahrten
  const euro=n=>n===null?'Auf Anfrage':n.toLocaleString('de-DE')+' €'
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
    select('art','typ')
    select('dauer','dauer')
    select('budget','budget')
    select('sort','sort')
    const showMore=open=>{
      $('mehr').setAttribute('aria-expanded',String(open))
      $('mehr').textContent=open?'Preis & Sortierung −':'Preis & Sortierung +'
    }
    $('mehr').onclick=()=>showMore($('mehr').getAttribute('aria-expanded')==='false')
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
      feedback.textContent=invalid?'Bitte 1 bis 999 Fahrer eingeben.':valid.length===0?'Kein Treffer. Ändert einen Filter oder fragt ein Event an.':
        valid.length+' von '+produkte.length+' Angeboten'+(valid.length===produkte.length?'':' im Filter')
      $('ausweg').hidden=invalid||valid.length>0&&count<=10
      $('ausweg').href='events.html?anzahl='+(count||10)+'#eventplaner'
      $('hinweis').textContent=count>10?'Für mehr als zehn Fahrer planen wir mehrere Läufe oder Fahrerwechsel.':
        alone&&count&&count<10?'Für eine eigene Bahn unter zehn Fahrern bitte individuell anfragen.':
        alone&&!count?'Für die eigene Bahn rechnen wir mit zehn Fahrern.':''
      for(const row of sorted){
        const {p,reason}=row, card=boxes.get(p.id)
        const mismatch=invalid?'Anzahl prüfen':reason
        const n=fahrten.start(p,count||((alone||p.min>1||p.id==='event')?10:1))
        const action=card.querySelector('.choose')
        card.classList.toggle('outside',!!mismatch)
        const flag=card.querySelector('.flagline')
        flag.textContent=mismatch||(p.typ==='event'?'Individuell':p.min>1?'Ab '+p.min+' Fahrern':p.id==='twin'?'Mitfahrer':p.karte?'Mehrfachkarte':'Einzelfahrt')
        const input=card.querySelector('input')
        input.disabled=!!mismatch||(!selected.has(p.id)&&selected.size>=3)
        if(mismatch){selected.delete(p.id);input.checked=false}
        const total=card.querySelector('.cost')
        total.textContent=!mismatch&&p.preis!==null&&n>1?euro(grundpreis(p,n))+' für '+n+' Fahrer':p.preis===null?'Preis auf Anfrage':p.karte?'pro Karte':p.id==='twin'?'pro Fahrt':'pro Fahrer'
        if(mismatch){action.removeAttribute('href');action.setAttribute('aria-disabled','true');action.textContent='Außerhalb der Auswahl'}
        else{action.href=link(p,n);action.removeAttribute('aria-disabled')
          action.textContent=p.id==='event'?'Event planen ↗':p.karte||['junior','twin','bahn-60'].includes(p.id)?'Anfragen ↗':'Zur Buchung ↗'}
        list.append(card)
      }
      selection()
      if(change&&!invalid&&location.protocol!=='file:'){
        const url=new URL(location.href)
        url.search=''
        for(const [k,v] of Object.entries(criteria)){
          if(v&&v!=='alle'&&v!=='passend')url.searchParams.set(k,v===true?'ja':v)
        }
        history.replaceState(null,'',url)
      }
    }
    function selection(){
      for(const [id,card] of boxes){
        const c=card.querySelector('input')
        c.disabled=card.classList.contains('outside')||(!c.checked&&selected.size>=3)
      }
      $('vergleichen').hidden=!selected.size
      $('vergleichen').disabled=selected.size<2
      $('vergleichen').textContent=selected.size===1?'1 gewählt · Weiteres markieren':selected.size+' vergleichen'
      $('auswahl').hidden=!selected.size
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
      for(const [label,fn] of [
        ['Paket',p=>p.name],['Fahrumfang',p=>p.dauer],
        ['Preis',p=>euro(p.preis)+(p.preis===null?'':p.karte?' je Karte':p.id==='twin'?' je Fahrt':' je Fahrer')],
        ['Grundpreis',p=>{const n=fahrten.start(p,count||(p.min>1?10:1));return p.preis===null?'Anfragen':euro(grundpreis(p,n))+(n>1?' für '+n:'')}],
        ['Zeitrahmen',p=>zeit(p)],['Ablauf',p=>p.info],['Leistungen',p=>p.inklusive],
        ['Fahrer',p=>p.id==='event'?'Nach Absprache':p.max===1?p.karte?'10 Fahrten':'Einzelfahrt':p.min===p.max?'10 Fahrer':p.min+' bis '+p.max+' Fahrer'],
        ['Eigene Bahn',p=>p.id==='event'?'Auf Anfrage':p.min>1?'Ab 10 Fahrern':'Nein'],
        ['Beachten',p=>p.hinweis],['Auswahl',p=>p.id]
      ]){
        const tr=table.insertRow()
        const h=el('th',label);h.scope='row';tr.append(h)
        for(const p of values){
          const c=el(label==='Paket'?'th':'td',fn(p))
          if(label==='Paket')c.scope='col'
          if(label==='Auswahl'){
            const a=el('a',p.id==='event'?'Anfragen':'Auswählen')
          a.href=link(p,fahrten.start(p,count||(p.min>1||p.id==='event'?10:1)))
            a.setAttribute('aria-label',p.name+' ansehen');c.replaceChildren(a)
          }
          tr.append(c)
        }
      }
      dialog.showModal()
    }
    $('schliessen').onclick=()=>dialog.close()
    apply(false)
  }
  if($('rc-start')){
    const starter=$('rc-start'), host=$('rc-view')
    starter.addEventListener('click',()=>{
      if(host.childNodes.length){
        host.replaceChildren()
        starter.setAttribute('aria-expanded','false')
        starter.textContent='RC-Timing hier laden'
        return
      }
      const frame=document.createElement('iframe')
      frame.title='RC-Timing · Ansicht der Fahrerregistrierung'
      frame.setAttribute('sandbox','allow-scripts allow-same-origin')
      frame.referrerPolicy='no-referrer'
      frame.src=$('rc-link').href
      frame.inert=true
      frame.setAttribute('aria-hidden','true')
      frame.tabIndex=-1
      host.replaceChildren(frame)
      starter.textContent='Ansicht schließen'
      starter.setAttribute('aria-expanded','true')
    })
  }
  if($('wunsch')){
    const form=$('wunsch')
    const result=$('textvorschlag')
    const render=()=>{
      const n=number($('team').value,1,999,0)
      const guest=number($('gast').value,0,999,-1)
      if(!n||guest<0||!form.checkValidity()){result.textContent='Bitte prüft die Angaben.';$('kopieren').disabled=true;return}
      const date=$('datum').value.split('-').reverse().join('.')||'flexibel'
      const text='Guten Tag, wir planen ein Firmenevent in Büsum. Wunschtermin '+date+', Zeitfenster '+$('zeitfenster').value+'. Wir rechnen mit '+n+' Personen am Steuer und '+guest+' Gästen ohne Fahrt. Wir interessieren uns für '+$('format').value+'. '+($('bistro').checked?'Bitte berücksichtigen Sie auch das Bistro. ':'')+'Können Sie uns einen möglichen Ablauf, Fahrzeit je Person, Exklusivität und Gesamtpreis inklusive Pflichtkosten sowie Zahlungs- und Stornobedingungen nennen? Vielen Dank!'
      result.textContent=text
      $('kopieren').disabled=false
      $('kopieren').textContent='Anfragetext kopieren'
    }
    form.oninput=render; form.onsubmit=e=>e.preventDefault()
    $('datum').min=['2027-04-01',new Date().toLocaleDateString('sv-SE')].sort().at(-1)
    $('kopieren').onclick=async()=>{
      try{await navigator.clipboard.writeText(result.textContent);$('kopieren').textContent='Kopiert · Noch nicht versendet'}
      catch{const range=document.createRange();range.selectNodeContents(result);getSelection().removeAllRanges();getSelection().addRange(range);$('kopieren').textContent='Text markiert · Bitte kopieren'}
    }
    $('team').value=number(query.get('anzahl'),1,999,10)
    $('gast').value=number(query.get('gaeste'),0,999,query.has('anzahl')?0:4)
    render()
  }
})()
