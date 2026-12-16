'use strict'
// Nur der lokale Katalog-Build enthält diesen Rahmen. Das Widget bleibt die Quelle
// für Zeiten und Preise. Die Seite erhält keine Kundendaten aus dem Formular.
;(()=>{
  if(parent===window||window.origin!=='null')return
  const id=/^\?re-product-id=(\d+)$/.exec(location.search)?.[1]
  function start(event){
    if(event.source!==parent||event.origin!==location.origin||
      event.data!=='nordseering:termin'||event.ports.length!==1)return
    window.removeEventListener('message',start)
    const port=event.ports[0]
    const send=(state,height)=>port.postMessage({id,state,height})
    if(!katalogTitel.has(id)||location.hash)return send('error')
    const widget=document.createElement('product-catalog-widget')
    widget.setAttribute('widget-id',fahrtenKatalog)
    widget.setAttribute('styles-template-id','terminansicht')
    document.body.append(widget)
    const visible=node=>node.getClientRects().length&&getComputedStyle(node).visibility==='visible'
    const clean=text=>text.trim().replace(/\s+/g,' ')
    let lastHeight=0,ready=false
    const inspect=()=>{
      const root=widget.shadowRoot
      const heading=root?.querySelector('.regiondo-product-header')
      if(!heading||!clean(heading.textContent))return
      if(clean(heading.textContent)!==katalogTitel.get(id))return send('error')
      const area=heading.closest('.regiondo-product-details')||root
      let soldOut=false
      for(const node of area.querySelectorAll('span,div,p,strong,small')){
        if(node.closest('a,button,.regiondo-product-short-description,.regiondo-list-product')||!visible(node))continue
        const text=clean(node.innerText)
        if(/^verkauf beendet$/i.test(text))return send('closed')
        if(/^(?:tickets )?ausverkauft$/i.test(text))soldOut=true
      }
      if(soldOut)return send('soldout')
      const controls=root.querySelectorAll('.regiondo-booking-container :is(button,input,select,[role="button"]),.regiondo-booking-mobile-button')
      if(!ready&&![...controls].some(el=>visible(el)&&!el.disabled&&el.getAttribute('aria-disabled')!=='true'))return
      const height=Math.ceil(widget.getBoundingClientRect().height)
      if(!ready||height!==lastHeight){
        send('module',height)
        ready=true
        lastHeight=height
      }
    }
    const script=document.createElement('script')
    script.src=katalogSkript
    script.referrerPolicy='no-referrer'
    script.onerror=()=>send('error')
    document.head.append(script)
    const timer=setInterval(inspect,300)
    window.addEventListener('pagehide',()=>{clearInterval(timer);port.close()},{once:true})
  }
  window.addEventListener('message',start)
})()
