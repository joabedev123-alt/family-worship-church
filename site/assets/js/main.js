(function(){
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target);}});},{threshold:.12});
    els.forEach(function(el){io.observe(el);});
  } else els.forEach(function(el){el.classList.add('is-visible');});
  var bt=document.querySelector('.back-top');
  if(bt){window.addEventListener('scroll',function(){bt.classList.toggle('show',window.scrollY>600);},{passive:true});
    bt.addEventListener('click',function(){window.scrollTo({top:0});});}
})();
