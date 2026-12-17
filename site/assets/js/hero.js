/* Carrossel do hero: alterna os slides a cada 3 s (pausa com o mouse/foco e respeita "reduzir movimento"). */
(function(){
  var box=document.querySelector('[data-hero-carousel]');
  if(!box)return;
  var slides=[].slice.call(box.querySelectorAll('.hero-slide'));
  if(slides.length<2)return;
  var i=0,timer=null,INTERVAL=3000;
  function show(n){
    i=(n+slides.length)%slides.length;
    slides.forEach(function(s,k){var on=k===i;s.classList.toggle('is-active',on);s.setAttribute('aria-hidden',on?'false':'true');});
  }
  function start(){stop();timer=setInterval(function(){show(i+1);},INTERVAL);}
  function stop(){if(timer){clearInterval(timer);timer=null;}}
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  box.addEventListener('mouseenter',stop);box.addEventListener('mouseleave',start);
  box.addEventListener('focusin',stop);box.addEventListener('focusout',start);
  document.addEventListener('visibilitychange',function(){document.hidden?stop():start();});
  start();
})();
