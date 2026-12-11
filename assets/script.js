const b=document.querySelector('.menu'),n=document.querySelector('nav');b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',String(o))});n.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{n.classList.remove('open');b.setAttribute('aria-expanded','false')}));
(function(){const imgs=document.querySelectorAll('.project-gallery img,.phone-gallery img');if(!imgs.length)return;
const box=document.createElement('div');box.className='lightbox';box.setAttribute('role','dialog');box.setAttribute('aria-label','Enlarged image');
box.innerHTML='<button class="lb-close" aria-label="Close">×</button><img alt=""><p></p>';document.body.appendChild(box);
const big=box.querySelector('img'),cap=box.querySelector('p');
function close(){box.classList.remove('open');document.body.style.overflow=''}
imgs.forEach(i=>{i.tabIndex=0;i.addEventListener('click',()=>{big.src=i.src;big.alt=i.alt;cap.textContent=i.alt;box.classList.add('open');document.body.style.overflow='hidden'});
i.addEventListener('keydown',e=>{if(e.key==='Enter')i.click()})});
box.addEventListener('click',e=>{if(e.target!==big)close()});document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});})();
