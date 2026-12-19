// Native links and history own scroll restoration. Store the originating card on
// the history entry as well, so links opened independently have an index fallback.
(() => {
  const leave = document.querySelector('[data-return]');
  const here=location.pathname.split('/').pop()||'index.html';
  const historyKey='yg:studio-a6:origin';
  const pages=['index.html','work.html'];
  const readOrigin=()=>{try { return JSON.parse(sessionStorage.getItem(historyKey)) }catch{ return null }};
  const source = readOrigin();
  const origin = history.state?.ygSource || (source?.dest===here && (document.referrer===source.url.split('#')[0] || (location.protocol==='file:' && Date.now()-source.time<4000)) ? source : null);
  if(leave && origin && pages.includes(origin.slug)){
    if(!history.state?.ygSource)history.replaceState({...history.state,ygSource:origin},'');
    leave.href=origin.slug+'#'+origin.id;
    leave.textContent=origin.slug==='index.html'?'Back to selected work':'Back to all work';
    if(history.length>1 && origin.sameTab)leave.addEventListener('click',e=>{
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
      e.preventDefault();history.back();
    });
  }
  if(leave)try{sessionStorage.removeItem(historyKey)}catch{}
  function remember(event) {
    const link=event.target.closest('a[data-case]');
    if(!link || event.metaKey || event.ctrlKey || event.shiftKey ||event.altKey || event.button!==0)return;
    const id=link.closest('[data-entry]').id;
    history.replaceState({...history.state,ygCard:link.id || id},'');
    try {sessionStorage.setItem(historyKey,JSON.stringify({time:Date.now(),id,slug:here,url:location.href,dest:link.getAttribute('href'),sameTab:true}))}catch{}
  }
  if(pages.includes(here)){
    document.addEventListener('click',remember);
    window.addEventListener('pageshow',()=>{
      if(history.state?.ygCard){
        const card=document.getElementById(history.state.ygCard);
        (card?.matches('a')?card:card?.querySelector('a'))?.focus({preventScroll:true});
      }
    });
  }
})();
