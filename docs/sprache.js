'use strict'
;(() => {
  const $=id=>document.getElementById(id)
  const picker=document.querySelector('details.sprache')
  if(!picker)return
  const menu=$('menu')
  picker.addEventListener('toggle',()=>{
    if(picker.open&&menu?.getAttribute('aria-expanded')==='true')menu.click()
  })
  document.addEventListener('click',e=>{
    if(!picker.contains(e.target))picker.open=false
  })
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&picker.open){
      picker.open=false
      picker.querySelector('summary').focus()
    }
  })

  // Nur öffentliche Filter und Pakete aus den vorhandenen Steuerelementen übernehmen.
  function query(){
    const params=new URLSearchParams()
    if($('filter')){
      const n=fahrten.number($('fahrer').value,1,999,0)
      if(n)params.set('anzahl',n)
      for(const [id,key] of [['art','typ'],['dauer','dauer'],['budget','budget'],['sort','sort']]){
        const value=$(id).value
        if(value&&!['alle','0','passend'].includes(value))params.set(key,value)
      }
      if($('allein').checked)params.set('exklusiv','ja')
    }
    if($('paketwahl')){
      const p=fahrten.byId($('produkt').value)
      if(p)params.set('angebot',p.id)
      const n=p?.max===1?1:fahrten.number($('zahl').value,1,999,0)
      if(n)params.set('anzahl',n)
    }
    return params
  }

  const links=[...picker.querySelectorAll('a[href][hreflang]')].filter(a=>{
    const url=new URL(a.href)
    return ['de','en','da'].includes(a.hreflang)&&url.origin===location.origin&&url.protocol===location.protocol
  })
  function update(){
    const params=query()
    const anchor=location.hash.slice(1)
    for(const a of links){
      const url=new URL(a.href)
      url.search=params.toString()
      url.hash=/^[\w-]+$/.test(anchor)&&$(anchor)?anchor:''
      if(a.href!==url.href)a.href=url.href
    }
  }

  // Einmalige Übergabe innerhalb des Tabs. Optionswerte im Eventplaner sind übersetzt.
  const key='nordseering:sprachwechsel'
  const form=$('wunsch')||$('hilfe')||$('paketwahl')||$('filter')
  const fields={
    wunsch:['team','gast','datum','zeitfenster','format','bistro'],
    hilfe:['ziel','anzahl','zuschauer','eignung','nurwir','kind'],
    paketwahl:['neue'],
    filter:[]
  }
  function save(a){
    if(!form)return
    const state={path:new URL(a.href).pathname,lang:a.hreflang,form:form.id,until:Date.now()+60000}
    for(const id of fields[form.id]){
      const input=$(id)
      state[id]=input.options?input.selectedIndex:input.type==='checkbox'?input.checked:input.value
    }
    if(form.id==='paketwahl')state.extra=form.elements.extra.value
    if(form.id==='filter'){
      state.more=$('mehr').getAttribute('aria-expanded')==='true'
      state.compare=[...$('pakete').querySelectorAll('input:checked:enabled')].map(c=>c.value)
    }
    try{sessionStorage.setItem(key,JSON.stringify(state))}catch{/* Ohne Speicher bleibt der Link nutzbar. */}
  }
  function restore(){
    let state
    try{
      const data=sessionStorage.getItem(key)
      if(!data)return
      sessionStorage.removeItem(key)
      state=JSON.parse(data)
    }catch{return}
    if(!form||state?.form!==form.id||state.path!==location.pathname||
      state.lang!==document.documentElement.lang.slice(0,2)||!(state.until>Date.now()))return
    if(form.id==='filter'){
      if(typeof state.more==='boolean'&&state.more!==($('mehr').getAttribute('aria-expanded')==='true'))$('mehr').click()
      if(Array.isArray(state.compare)){
        for(const box of $('pakete').querySelectorAll('input[type="checkbox"]')){
          if(state.compare.includes(box.value)&&!box.checked&&!box.disabled)box.click()
        }
      }
      return
    }
    for(const id of fields[form.id]){
      const input=$(id), value=state[id]
      if(input.options){
        if(Number.isInteger(value)&&input.options[value])input.selectedIndex=value
      }else if(input.type==='checkbox'){
        if(typeof value==='boolean')input.checked=value
      }else if(typeof value==='string'&&(input.type==='date'?/^\d{4}-\d{2}-\d{2}$/:/^\d{0,3}$/).test(value)){
        input.value=value
      }
    }
    if(form.id==='paketwahl'&&['keine','alle','teil'].includes(state.extra))form.elements.extra.value=state.extra
    form.dispatchEvent(new Event('input',{bubbles:true}))
  }

  restore()
  update()
  document.addEventListener('auswahlwechsel',update)
  window.addEventListener('hashchange',update)
  window.addEventListener('pageshow',update)
  for(const a of links)a.addEventListener('click',e=>{
    update()
    if(!e.defaultPrevented&&e.button===0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey)save(a)
    picker.open=false
  })
})()
