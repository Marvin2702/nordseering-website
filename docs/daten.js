'use strict'
const fahrten = (() => {
  const haube = 4
  const regiondo = {einzel:'264831','top-25':'113202','top-35':'113207','top-45':'113212','top-55':'113222','bahn-30':'113227','bahn-45':'110862','bahn-60':'138542'}
  const race = (runden, preis, teile, maxMin) => ({
    id: 'top-' + runden, name: 'Top Race ' + runden, typ: 'rennen',
    preis, teile, runden, maxMin, alter:16, groesse:160, min: runden < 45 ? 10 : 8, max: 10,
    dauer: runden + ' Runden',
    info: teile[0] + ' Training · ' + teile[1] + ' Qualifying · ' + teile[2] + ' Rennrunden',
    inklusive: 'Ampelstart, Siegerehrung und Medaillen',
    hinweis: 'Ab 16 Jahren und 160 cm. Bis 120 kg. 30 Min. vorher vor Ort sein.'
  })
  const bahn = (minuten, preis, training) => ({
    id:'bahn-' + minuten, name:'Bahnmiete ' + minuten, typ:'zeit',
    min:training ? 7 : 10, max:10, minuten, preis, dauer:minuten+' Min.',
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
    {...single('twin','Twin-Kart',29,'Ein Kind von 3 bis 10 Jahren fährt mit','Ein Erwachsener am Steuer','Für Kinder, die zu klein für das Junior-Kart sind. Preisbasis und Ausrüstung vorab klären.'),alter:3},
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
  for(const p of produkte)p.regiondo=regiondo[p.id]
  function byId(id){return produkte.find(p=>p.id===id)}
  function number(s,min,max,fallback){
    const n=Number(s)
    return /^\d+$/.test(String(s))&&Number.isSafeInteger(n)&&n>=min&&n<=max?n:fallback
  }
  function grundpreis(p,n){
    if (!p || p.preis===null || !Number.isInteger(n) || n<p.min || n>p.max) return null
    return p.preis*n
  }
  function gesamt(p,n,extra){
    const base=grundpreis(p,n)
    if(base===null||!Number.isInteger(extra)||extra<0||extra>n||((p.karte||p.id==='twin')&&extra>0))return null
    return base+extra*haube
  }
  function zeit(p){
    if(p.runden)return p.maxMin?'Ablauf bis '+p.maxMin+' Min.':'Ablaufdauer erfragen'
    if(p.typ==='zeit')return 'Gebuchte Bahnzeit'
    return p.id==='event'?'Termin nach Absprache':'Fahrzeit je Lauf'
  }
  function start(p,anzahl){
    if(anzahl&&anzahl>=p.min&&anzahl<=p.max)return anzahl
    return p.min
  }
  function check(p,{typ,anzahl,exklusiv,dauer,budget}){
    if(typ && typ!=='alle' && p.typ!==typ)return 'Anderes Format'
    if(anzahl===1&&p.id==='event'&&typ!=='event')return 'Gruppenangebot'
    if(anzahl && p.id!=='event' && anzahl<p.min)return 'Ab '+p.min+' Fahrern'
    if(anzahl && anzahl>p.max)return p.max===1?'Einzelangebot':'Mehrere Läufe anfragen'
    if(exklusiv&&p.id!=='event'&&(!['zeit','rennen'].includes(p.typ)||(anzahl&&anzahl<10)))return 'Keine garantierte Alleinnutzung'
    if(dauer && dauer!=='alle'){
      if(dauer==='runden'&&!p.runden)return 'Kein Rundenrennen'
      if(dauer!=='runden'&&(!p.minuten||p.minuten!==Number(dauer)||p.karte))return 'Andere Fahrdauer'
    }
    if(budget&&(!p.preis||p.preis>budget))return p.preis?'Über dem Budget':'Preis auf Anfrage'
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
  return {produkte,haube,byId,number,grundpreis,gesamt,start,filter,zeit}
})()
if(typeof module!=='undefined')module.exports=fahrten
