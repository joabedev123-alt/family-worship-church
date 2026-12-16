/* Menu mobile: Offcanvas do Bootstrap. Fecha ao navegar para âncoras na mesma página. */
(function(){
  var oc=document.getElementById('fwMenu');if(!oc||!window.bootstrap)return;
  oc.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){
    var inst=bootstrap.Offcanvas.getInstance(oc);if(inst&&a.getAttribute('href').charAt(0)==='#')inst.hide();});});
})();
