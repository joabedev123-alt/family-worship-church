/* Lightbox acessível + filtros da galeria */
(function(){
  var links=[].slice.call(document.querySelectorAll('[data-lightbox]'));
  var filters=document.querySelectorAll('[data-filter]');
  filters.forEach(function(b){b.addEventListener('click',function(){
    filters.forEach(function(x){x.setAttribute('aria-pressed',x===b);});
    var c=b.dataset.filter;links.forEach(function(a){a.style.display=(c==='all'||a.dataset.cat===c)?'':'none';});});});
  if(!links.length)return;
  var lb=document.createElement('div');lb.className='lightbox';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Galeria de fotos');
  lb.innerHTML='<button class="lb-close" aria-label="Fechar"><i class="bi bi-x-lg"></i></button><button class="lb-prev" aria-label="Anterior"><i class="bi bi-chevron-left"></i></button><figure class="m-0 text-center"><img alt=""><figcaption></figcaption></figure><button class="lb-next" aria-label="Próxima"><i class="bi bi-chevron-right"></i></button>';
  document.body.appendChild(lb);
  var img=lb.querySelector('img'),cap=lb.querySelector('figcaption'),i=0,last=null;
  function vis(){return links.filter(function(a){return a.style.display!=='none';});}
  function show(n){var v=vis();i=(n+v.length)%v.length;img.src=v[i].href;img.alt=v[i].dataset.alt||'';cap.textContent=v[i].dataset.alt||'';}
  function open(a){last=a;lb.classList.add('open');show(vis().indexOf(a));lb.querySelector('.lb-close').focus();}
  function close(){lb.classList.remove('open');if(last)last.focus();}
  links.forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();open(a);});});
  lb.querySelector('.lb-close').onclick=close;lb.querySelector('.lb-prev').onclick=function(){show(i-1);};lb.querySelector('.lb-next').onclick=function(){show(i+1);};
  lb.addEventListener('click',function(e){if(e.target===lb)close();});
  document.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;
    if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1);});
})();
