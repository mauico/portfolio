(() => {
 const exploreButton=document.querySelector('.explore-trigger');
 const exploreMenu=document.querySelector('.explore-menu');
 const mobileButton=document.querySelector('.mobile-toggle');
 const mobileMenu=document.querySelector('.mobile-menu');
 const mobileExploreButton=document.querySelector('.mobile-explore-trigger');
 const mobileExploreList=document.querySelector('.mobile-explore-list');
 function closeDesktop(){if(exploreButton&&exploreMenu){exploreButton.setAttribute('aria-expanded','false');exploreMenu.hidden=true;}}
 if(exploreButton&&exploreMenu){
  exploreButton.addEventListener('click',()=>{const open=exploreButton.getAttribute('aria-expanded')==='true';exploreButton.setAttribute('aria-expanded',String(!open));exploreMenu.hidden=open;});
  document.addEventListener('click',e=>{if(!e.target.closest('.explore-wrap'))closeDesktop();});
 }
 if(mobileButton&&mobileMenu){mobileButton.addEventListener('click',()=>{const open=mobileButton.getAttribute('aria-expanded')==='true';mobileButton.setAttribute('aria-expanded',String(!open));mobileMenu.hidden=open;mobileButton.setAttribute('aria-label',open?'Open navigation':'Close navigation');});}
 if(mobileExploreButton&&mobileExploreList){mobileExploreButton.addEventListener('click',()=>{const open=mobileExploreButton.getAttribute('aria-expanded')==='true';mobileExploreButton.setAttribute('aria-expanded',String(!open));mobileExploreList.hidden=open;});}
 // Full-size image viewer for selected project galleries.
 document.querySelectorAll('.lightbox-link').forEach(link=>link.addEventListener('click',e=>{e.preventDefault();const overlay=document.createElement('div');overlay.className='image-lightbox';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label','Full-size image viewer');const image=document.createElement('img');image.src=link.href;image.alt=link.querySelector('img')?.alt||'Full-size portfolio image';const close=document.createElement('button');close.type='button';close.className='lightbox-close';close.textContent='×';close.setAttribute('aria-label','Close image viewer');overlay.append(close,image);document.body.append(overlay);document.body.classList.add('lightbox-open');const dismiss=()=>{overlay.remove();document.body.classList.remove('lightbox-open');};close.addEventListener('click',dismiss);overlay.addEventListener('click',ev=>{if(ev.target===overlay)dismiss();});close.focus();}));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){document.querySelector('.image-lightbox')?.remove();document.body.classList.remove('lightbox-open');closeDesktop();if(mobileMenu&&!mobileMenu.hidden){mobileMenu.hidden=true;mobileButton?.setAttribute('aria-expanded','false');}}});
})();