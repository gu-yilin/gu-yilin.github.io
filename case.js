(() => {
 const dialog=document.querySelector('dialog');
 const pic=dialog.querySelector('img');
 if(dialog.showModal)document.querySelectorAll('a.enlarge').forEach(link=>link.addEventListener('click',e=>{
   if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
   e.preventDefault();
   pic.src=link.href;
   pic.alt=link.querySelector('img').alt;
   dialog.showModal();
   dialog.scrollTo(0,0);
 }));
 dialog.addEventListener('click',e=>{if(e.target===dialog||e.target.closest('.close'))dialog.close()});
 pic.addEventListener('click',()=>pic.classList.toggle('actual'));
 dialog.addEventListener('close',()=>pic.classList.remove('actual'));
 const player=document.querySelector('.player');
 if(player){
   const button=player.querySelector('button');
   const file=location.protocol==='file:';
   const code=player.dataset.film;
   if(!file||code==='sFqROWNBiCw')button.hidden=false;
   button.onclick=()=>{
     const iframe=document.createElement('iframe');
     iframe.src=file?'https://gu-yilin.github.io/window-of-the-mind-player.html':'https://www.youtube-nocookie.com/embed/'+code+'?playsinline=1&rel=0&autoplay=1';
     iframe.title=document.querySelector('h1').textContent+' film';
     iframe.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';
     iframe.referrerPolicy='strict-origin-when-cross-origin';
     iframe.allowFullscreen=true;
     player.appendChild(iframe);
     button.hidden=true;
     iframe.focus();
   };
 }
 addEventListener('pagehide',()=>{
   document.querySelectorAll('video').forEach(video=>video.pause());
   if(player){const frame=player.querySelector('iframe');if(frame){frame.remove();player.querySelector('button').hidden=false}}
 });
})();
