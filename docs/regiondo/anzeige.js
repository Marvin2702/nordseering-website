'use strict'
;(() => {
  // Diese Ansicht benötigt einen isolierten Rahmen ohne allow-same-origin.
  if(parent===window||window.origin!=='null'||!/^https?:$/.test(location.protocol))return
  const id=/^\?re-product-id=(\d+)$/.exec(location.search)?.[1]
  const products='https://shopping-experience-api.prod.regiondo.net/api/v1/products'
  const allowed=new Set([
    'https://partner-widgets-editor-backend.prod.regiondo.net/api/v1/widgets/'+fahrtenKatalog+'/configuration',
    products,products+'/filter-attributes',products+'/'+id,
    products+'/'+id+'/reviews',products+'/'+id+'/cross-selling'
  ])

  // Nur Abrufe der offiziellen Katalogkomponente für die gewählte Kennung.
  function permit(method,address){
    const url=new URL(address,location.href)
    const path=url.origin+url.pathname
    if(String(method).toUpperCase()!=='GET'||!allowed.has(path)||url.username||url.password)return false
    for(const [key,value] of url.searchParams){
      if(path===products&&key==='includeInactive'&&/^(true|false|0|1)$/.test(value))continue
      if((path===products||path.endsWith('/reviews'))&&/^(limit|offset)$/.test(key)&&/^\d+$/.test(value))continue
      return false
    }
    return true
  }
  function restrict(){
    const fetchResource=window.fetch.bind(window)
    window.fetch=async (input,options)=>{
      const req=new Request(input,options)
      if(!permit(req.method,req.url))throw new TypeError('Nur Katalogansicht')
      return fetchResource(req,{credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'})
    }
    const {open,send}=XMLHttpRequest.prototype
    XMLHttpRequest.prototype.open=function(method,url,...rest){
      if(!permit(method,url))throw new DOMException('Nur Katalogansicht','SecurityError')
      return open.call(this,method,url,...rest)
    }
    XMLHttpRequest.prototype.send=function(){
      this.withCredentials=false
      return send.call(this,null)
    }
    Object.defineProperty(navigator,'sendBeacon',{value:()=>false})
  }

  const clean=text=>text.trim().replace(/\s+/g,' ')
  function show(port){
    const view=document.querySelector('main')
    const catalog=document.createElement('product-catalog-widget')
    catalog.setAttribute('widget-id',fahrtenKatalog)
    catalog.setAttribute('styles-template-id','leseansicht')
    const script=document.createElement('script')
    let timer,limit,done=false,firstTitle=0
    function finish(info){
      if(done)return
      done=true
      clearInterval(timer)
      clearTimeout(limit)
      script.remove()
      catalog.remove()
      if(info){
        const heading=document.createElement('h1')
        heading.textContent=info.title
        view.replaceChildren(heading)
        if(info.closed){
          const status=document.createElement('p')
          status.id='status'
          status.textContent='Verkauf beendet'
          view.append(status)
        }
        port.postMessage({ready:true,id,...info,width:innerWidth,height:Math.ceil(view.getBoundingClientRect().height)})
      }else port.postMessage('failed')
      port.close()
    }
    function inspect(){
      const heading=catalog.shadowRoot?.querySelector('.regiondo-product-header')
      if(!heading?.getClientRects().length)return
      const title=clean(heading.textContent)
      if(!title)return
      if(title!==katalogTitel.get(id))return finish()
      // Keine Aussagen aus Beschreibungen, verwandten Angeboten oder der Buchungsansicht.
      const area=heading.closest('.regiondo-product-details')||heading.parentElement
      const closed=!!area&&[...area.querySelectorAll('span,div,p,strong,small')].some(node=>
        node.getClientRects().length&&!node.closest('a,button,aside,.regiondo-product-short-description,.regiondo-list-product')&&
        /^verkauf beendet$/i.test(clean(node.innerText))&&getComputedStyle(node).visibility==='visible')
      if(!firstTitle)firstTitle=performance.now()
      if(closed||performance.now()-firstTitle>=500)finish({title,closed})
    }
    try{
      restrict()
      script.src=katalogSkript
      script.referrerPolicy='no-referrer'
      script.onerror=()=>finish()
      view.replaceChildren()
      document.body.append(catalog)
      timer=setInterval(inspect,250)
      limit=setTimeout(()=>finish(),10000)
      document.head.append(script)
    }catch{finish()}
  }

  function start(event){
    // Die URL des isolierten Dokuments liefert die erwartete Herkunft des Elternfensters.
    if(event.source!==parent||event.origin!==location.origin||
      event.data!=='nordseering:ansicht'||event.ports.length!==1)return
    window.removeEventListener('message',start)
    const port=event.ports[0]
    if(!katalogTitel.has(id)||location.hash){
      port.postMessage('failed')
      port.close()
      return
    }
    show(port)
  }
  window.addEventListener('message',start)
})()
