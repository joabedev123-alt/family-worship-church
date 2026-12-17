/* Idioma: PT na raiz, EN em /en. O visitante escolhe pelas bandeiras do rodapé; a escolha é lembrada. */
(function(){
  var links=document.querySelectorAll('.lang-switch a');
  links.forEach(function(a){a.addEventListener('click',function(){try{localStorage.setItem('fw_lang',a.dataset.lang);}catch(e){}});});
  try{
    var pref=localStorage.getItem('fw_lang');
    var isEn=document.documentElement.lang==='en';
    if(pref&&((pref==='en')!==isEn)&&!sessionStorage.getItem('fw_redirected')){
      var target=document.querySelector('.lang-switch a[data-lang="'+pref+'"]');
      if(target){sessionStorage.setItem('fw_redirected','1');location.replace(target.href);}
    }
  }catch(e){}
})();
