'use strict'
function fahrtenFuer(lang){
  const t=(de,en,da)=>lang==='en'?en:lang==='da'?da:de
  const euro=n=>n===null?t('Auf Anfrage','On request','På forespørgsel'):lang==='en'?'€'+n:n+' €'
  const haube = 4
  const regiondo = {einzel:'264831','top-25':'113202','top-35':'113207','top-45':'113212','top-55':'113222','bahn-30':'113227','bahn-45':'110862','bahn-60':'138542'}
  const race = (runden, preis, teile, maxMin) => ({
    id: 'top-' + runden, name: 'Top Race ' + runden, typ: 'rennen',
    preis, teile, runden, maxMin, alter:16, groesse:160, maxKg:120, min: runden < 45 ? 10 : 8, max: 10,
    dauer: runden + ' Runden',
    info: teile[0] + ' Training · ' + teile[1] + ' Qualifying · ' + teile[2] + ' Rennrunden',
    inklusive: 'Ampelstart, Siegerehrung und Medaillen',
    hinweis: 'Ab 16 Jahren und 160 cm. Bis 120 kg. 30 Min. vorher vor Ort sein.'
  })
  const bahn = (minuten, preis, training) => ({
    id:'bahn-' + minuten, name:'Bahnmiete ' + minuten, typ:'zeit',
    min:training ? 7 : 10, max:10, minuten, preis, training, dauer:minuten+' Min.',
    info:training ? training+' Min. Zeittraining · '+(minuten-training)+' Min. Rennen' : 'Fahrerwechsel während der gebuchten Stunde möglich',
    inklusive:training ? 'Start mit Ampel und Zeitnahme' : 'Eine Stunde Bahnzeit für die Gruppe',
    hinweis:'Ab zehn Fahrern ist die Bahn für euch reserviert. Plant 30 Min. Vorlauf ein.'
  })
  const single = (id,name,preis,info,inklusive,hinweis) => ({
    id,name,typ:id==='einzel'?'einzel':'kinder',min:1,max:1,minuten:15,preis,dauer:'ca. 15 Min.',info,inklusive,hinweis
  })
  const produkte = [
    {...single('einzel','Einzelfahrt · 9 PS',22,'Feste Startzeit ab 16 Jahren und 160 cm','Ein Kart pro Fahrer','20 Min. vorher einchecken. Gemeinsame Startzeit nach Verfügbarkeit.'),max:10,alter:16,groesse:160},
    {...single('junior','Junior-Kart',22,'Selbst fahren ab 10 Jahren und 150 cm','Ein Kind am Steuer','Beide Voraussetzungen müssen erfüllt sein. Bitte Begleitung und Verfügbarkeit erfragen.'),alter:10,groesse:150},
    {...single('twin','Twin-Kart',29,'Ein Kind von 3 bis 10 Jahren fährt mit','Ein Erwachsener am Steuer','Für Kinder, die zu klein für das Junior-Kart sind. Der Preis gilt für beide zusammen. Bitte klärt die Ausrüstung vorab.'),alter:3,bisAlter:10},
    race(25,46,[5,6,14],35),
    race(35,56,[6,7,22],45),
    race(45,66,[8,12,25],null),
    race(55,76,[10,15,30],65),
    bahn(30,46,10),bahn(45,62,15),bahn(60,null,null),
    ...['9 PS','Junior'].map((kart,i)=>({
      id:i?'karte-junior':'karte-9', name:'10er-Karte · '+kart, typ:i?'kinder':'einzel',
      min:1,max:1,preis:210,dauer:'10 × 15 Min.',minuten:15,karte:true,
      info:'Zehn einzelne Fahrten statt einer langen Fahrt', inklusive:'21 € je Fahrt bei voller Nutzung',
      alter:i?10:16,groesse:i?150:160,
      hinweis:(i?'Ab 10 Jahren und 150 cm. ':'Ab 16 Jahren und 160 cm. ')+'Bitte Gültigkeit und Einlösung vorab klären.'
    })),
    {id:'event',name:'Firmenevent',typ:'event',min:1,max:Infinity,preis:null,dauer:'Individuell',info:'Teamrennen mit Fahrerwechseln oder eigene Bahnzeit',inklusive:'Ablauf, Bewirtung und Siegerehrung nach Absprache',hinweis:'Das Angebot richtet sich nach Teamgröße und Programm.'}
  ]
  function localise(p){
    const l=(en,da)=>lang==='en'?en:da
    const min=l(' min',' min.')
    const limits=l('Aged '+p.alter+'+ and at least '+p.groesse+' cm','Mindst '+p.alter+' år og '+p.groesse+' cm')
    if(p.runden){
      const [warm,qual,race]=p.teile
      p.dauer=p.runden+l(' laps',' omgange')
      p.info=warm+l(' practice laps · ',' træningsomgange · ')+qual+l(' qualifying laps · ',' kvalifikationsomgange · ')+race+l(' race laps',' løbsomgange')
      p.inklusive=l('Starting lights, podium ceremony and medals','Startlys, præmieoverrækkelse og medaljer')
      p.hinweis=limits+l('. Up to 120 kg. Arrive 30 minutes early.','. Højst 120 kg. Mød op 30 minutter før start.')
    }else if(p.typ==='zeit'){
      const {training,minuten}=p
      p.name=l('Track hire ','Baneleje ')+minuten+min
      p.dauer=minuten+min
      p.info=training?training+l(' min timed practice · ',' min. tidstræning · ')+(minuten-training)+l(' min race',' min. løb'):l('Drivers can swap during the hour','I kan skifte kører i løbet af timen')
      p.inklusive=training?l('Starting lights and timekeeping','Startlys og tidtagning'):l('One hour on the track for your group','En time på banen for hele gruppen')
      p.hinweis=l('Exclusive use for groups of 10 or more drivers. Arrive 30 minutes early.','Fra 10 kørere har I banen for jer selv. Mød op 30 minutter før start.')
    }else if(p.karte){
      p.name=l('10-session pass · ','10-turskort · ')+(p.id==='karte-9'?l('9 PS','9 hk'):'Junior')
      p.dauer='10 × '+p.minuten+min
      p.info=l('Ten separate sessions','Ti separate ture')
      p.inklusive=euro(p.preis/10)+l(' per session if you use all ten',' pr. tur, hvis du bruger alle ti')
      p.hinweis=limits+l('. Ask about validity and how to use your pass.','. Spørg om gyldighed og brug af kortet på forhånd.')
    }else if(p.id==='event'){
      p.name=l('Corporate event','Firmaarrangement')
      p.dauer=l('Tailored to your group','Efter aftale')
      p.info=l('Team race with driver changes or private track time','Holdløb med førerskift eller baneleje')
      p.inklusive=l('Schedule, catering and awards by arrangement','Program, forplejning og præmieoverrækkelse efter aftale')
      p.hinweis=l('The price depends on group size and activities.','Prisen afhænger af gruppens størrelse og programmet.')
    }else{
      p.dauer=l('About ','Ca. ')+p.minuten+min
      if(p.id==='einzel'){
        p.name=l('Single session · 9 PS','Enkelttur · 9 hk')
        p.info=l('Fixed start time · ','Fast starttid · ')+limits
        p.inklusive=l('One kart per driver','Én kart pr. kører')
        p.hinweis=l('Check in 20 minutes early. Starting together depends on availability.','Tjek ind 20 minutter før start. I kan starte sammen, hvis der er plads.')
      }else if(p.id==='junior'){
        p.name=l('Junior kart','Junior-kart')
        p.info=limits
        p.inklusive=l('The child drives','Barnet kører selv')
        p.hinweis=l('Both requirements apply. Ask about supervision and availability.','Begge krav skal være opfyldt. Spørg om ledsagelse og ledige tider.')
      }else if(p.id==='twin'){
        p.name=l('Twin kart','Twin-kart')
        p.info=l('One child aged 3 to 10 rides as a passenger','Et barn på 3 til 10 år kører med som passager')
        p.inklusive=l('An adult drives','En voksen kører')
        p.hinweis=l('For children too small for a Junior kart. The price covers both riders. Ask about equipment before you visit.','For børn, der er for små til en Junior-kart. Prisen gælder for begge. Spørg om udstyr på forhånd.')
      }
    }
  }
  for(const p of produkte){
    p.regiondo=regiondo[p.id]
    if(lang==='en'||lang==='da')localise(p)
  }
  function byId(id){return produkte.find(p=>p.id===id)}
  function number(s,min,max,fallback){
    if(typeof s!=='number'&&typeof s!=='string')return fallback
    const n=Number(s)
    return /^\d+$/.test(String(s))&&Number.isSafeInteger(n)&&n>=min&&n<=max?n:fallback
  }
  // Nur die messbaren Grenzen. Beim Twin müssen Begleitung und Eignung fürs Junior-Kart gesondert geklärt sein.
  function eignung(id,alter,groesse){
    if(!['einzel','junior','twin'].includes(id))return null
    const p=byId(id)
    const jahre=number(alter,0,130,null)
    if(id==='twin')return jahre===null?null:jahre>=p.alter&&jahre<=p.bisAlter
    const cm=number(groesse,1,300,null)
    if((jahre!==null&&jahre<p.alter)||(cm!==null&&cm<p.groesse))return false
    return jahre===null||cm===null?null:true
  }
  function grundpreis(p,n){
    if (!p || !Number.isFinite(p.preis) || !Number.isSafeInteger(n) || n<p.min || n>p.max) return null
    return p.preis*n
  }
  function gesamt(p,n,extra){
    const base=grundpreis(p,n)
    if(base===null||!Number.isInteger(extra)||extra<0||extra>n||((p.karte||p.id==='twin')&&extra>0))return null
    return base+extra*haube
  }
  function zeit(p){
    if(p.runden)return p.maxMin?t('Ablauf bis '+p.maxMin+' Min.','Up to '+p.maxMin+' min in total','Op til '+p.maxMin+' min. i alt'):t('Ablaufdauer erfragen','Ask us about total duration','Spørg om den samlede varighed')
    if(p.typ==='zeit')return t('Gebuchte Bahnzeit','Booked track time','Booket banetid')
    return p.id==='event'?t('Termin nach Absprache','Date by arrangement','Tidspunkt efter aftale'):t('Fahrzeit je Lauf','Driving time per session','Køretid pr. tur')
  }
  function start(p,anzahl){
    if(anzahl&&anzahl>=p.min&&anzahl<=p.max)return anzahl
    return p.min
  }
  function check(p,{typ,anzahl,exklusiv,dauer,budget}){
    if(typ && typ!=='alle' && p.typ!==typ)return t('Anderes Format','Different format','Andet format')
    if(anzahl===1&&p.id==='event'&&typ!=='event')return t('Gruppenangebot','Groups only','Kun for grupper')
    if(anzahl && p.id!=='event' && anzahl<p.min)return t('Ab '+p.min+' Fahrern','At least '+p.min+' drivers','Mindst '+p.min+' kørere')
    if(anzahl && anzahl>p.max)return p.max===1?t('Einzelangebot','Individual ticket','Enkeltbillet'):t('Mehrere Läufe anfragen','Ask about multiple heats','Spørg om flere heat')
    if(exklusiv&&p.id!=='event'&&(!['zeit','rennen'].includes(p.typ)||(anzahl&&anzahl<10)))return t('Keine garantierte Alleinnutzung','Private track not guaranteed','Ingen garanti for egen bane')
    if(dauer && dauer!=='alle'){
      if(dauer==='runden'&&!p.runden)return t('Kein Rundenrennen','No fixed lap count','Intet fast antal omgange')
      if(dauer!=='runden'&&(!p.minuten||p.minuten!==Number(dauer)||p.karte))return t('Andere Fahrdauer','Different duration','Anden varighed')
    }
    if(budget&&(!p.preis||p.preis>budget))return p.preis?t('Über dem Budget','Over budget','Over budget'):euro(null)
    return ''
  }
  function filter(criteria){
    const order=criteria.sort
    return produkte.map((p,i)=>{
      const reason=check(p,criteria)
      let rank=i
      if(order==='preis')rank=p.preis??Infinity
      if(order==='runden')rank=p.runden?-p.runden:1000+i
      if(order==='zeit')rank=p.minuten&&!p.karte?-p.minuten:1000+i
      if(!order||order==='passend'){
        if(criteria.anzahl>=7&&p.id==='einzel')rank=9.5
        if(criteria.anzahl>10&&p.id==='event')rank=-1
        if(criteria.exklusiv&&p.id==='event'&&(criteria.anzahl||10)<10)rank=-2
      }
      return {p,reason,rank}
    }).sort((a,b)=>Number(!!a.reason)-Number(!!b.reason)||a.rank-b.rank)
  }
  return {produkte,haube,byId,number,eignung,grundpreis,gesamt,start,filter,zeit,euro}
}
const fahrten=fahrtenFuer(typeof document==='undefined'?'de':document.documentElement.lang.slice(0,2))
if(typeof module!=='undefined')module.exports={...fahrten,forLanguage:fahrtenFuer}
