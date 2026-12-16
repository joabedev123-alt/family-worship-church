/* Formulários: validação, honeypot, tempo mínimo, limite de envios no navegador.
   O envio real exige churchConfig.forms.endpoint. Sem ele, NADA é enviado e o visitante é informado. */
(function(){
  var cfg=window.churchConfig||{forms:{}};
  var emailRe=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  document.querySelectorAll('form[data-fw-form]').forEach(function(form){
    var type=form.dataset.fwForm,fb=form.querySelector('.form-feedback'),t0=Date.now();
    function say(kind,msg){fb.className='form-feedback show '+kind;fb.textContent=msg;fb.focus&&fb.focus();}
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var fd=new FormData(form),errs=[];
      form.querySelectorAll('.is-invalid').forEach(function(x){x.classList.remove('is-invalid');});
      function bad(name,msg){var el=form.elements[name];if(el)el.classList.add('is-invalid');errs.push(msg);}
      var clean={};fd.forEach(function(v,k){clean[k]=typeof v==='string'?v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'').trim():v;});
      if(clean.website){return;} /* honeypot: robô */
      if(type==='contact'){
        if(!clean.nome||clean.nome.length<2)bad('nome','Informe seu nome.');
        if(!emailRe.test(clean.email||''))bad('email','Informe um e-mail válido.');
        if(!clean.assunto)bad('assunto','Informe o assunto.');
        if(!clean.mensagem||clean.mensagem.length<10)bad('mensagem','Escreva sua mensagem (mínimo 10 caracteres).');
      } else {
        if(!clean.pedido||clean.pedido.length<5)bad('pedido','Escreva seu pedido de oração.');
        if(clean.email&&!emailRe.test(clean.email))bad('email','O e-mail informado não é válido.');
        if(clean.contato&&clean.contato!=='nenhum'&&!clean.email&&!clean.telefone)bad('contato','Para ser contatado, informe e-mail ou telefone.');
      }
      if(!form.elements.consentimento.checked)bad('consentimento','É necessário concordar com o tratamento dos dados.');
      if(errs.length){say('err',errs.join(' '));return;}
      if(Date.now()-t0<3000){say('err','Envio muito rápido. Aguarde alguns segundos e tente novamente.');return;}
      var key='fw_sub_'+type,hist=JSON.parse(localStorage.getItem(key)||'[]').filter(function(x){return Date.now()-x<3600000;});
      if(hist.length>=3||(hist.length&&Date.now()-hist[hist.length-1]<60000)){say('warn','Você já enviou uma mensagem há pouco. Aguarde um momento antes de enviar outra.');return;}
      if(!cfg.forms||!cfg.forms.endpoint){say('warn','O envio online ainda não está ativado neste site. Sua mensagem NÃO foi enviada. Por favor, fale conosco presencialmente no culto de domingo, às 6:30 PM.');return;}
      var btn=form.querySelector('[type=submit]');btn.disabled=true;
      delete clean.website;clean.formulario=type;
      fetch(cfg.forms.endpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(clean)})
        .then(function(r){if(!r.ok)throw new Error(r.status);hist.push(Date.now());localStorage.setItem(key,JSON.stringify(hist));form.reset();
          say('ok',type==='contact'?'Mensagem enviada. Obrigado pelo contato!':'Seu pedido foi recebido com carinho pela nossa equipe. Estamos orando por você.');})
        .catch(function(){say('err','Não foi possível enviar agora. Tente novamente em instantes.');})
        .then(function(){btn.disabled=false;});
    });
  });
})();
