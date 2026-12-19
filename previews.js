document.querySelectorAll('.slides').forEach(control=>{
  const card=control.closest('.feature');
  const img=card.querySelector('img');
  const frames=[[img.getAttribute('src'),img.alt,img.getAttribute('srcset')||''],...JSON.parse(control.dataset.frames).map(([name,alt])=>['media/'+name+'.webp',alt,''])];
  const out=control.querySelector('output');
  let index=0;
  function show(next){
    if(next===index||!frames[next])return;
    index=next;
    const [url,alt,sizes]=frames[index];
    if(sizes) img.srcset=sizes;
    else img.removeAttribute('srcset');
    img.src=url;
    img.alt=alt;
    out.value=(index+1)+' / '+frames.length;
    out.setAttribute('aria-label',out.value+'. '+alt);
  }
  function slide(step){
    show((index+frames.length+step)%frames.length);
    // Associate the photo with this history entry, including when back/forward
    // restores a document from scratch.
    history.replaceState({...history.state,ygFrames:{...history.state?.ygFrames,[card.id]:index}},'');
  }
  control.hidden=false;
  control.querySelectorAll('button').forEach((b,i)=>b.addEventListener('click',()=>slide(i?1:-1)));
  const restore=()=>show(history.state?.ygFrames?.[card.id]||0);
  restore();
  window.addEventListener('pageshow',restore);
});
