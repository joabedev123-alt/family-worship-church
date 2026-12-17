/* Formulários: validação, honeypot, tempo mínimo, limite de envios no navegador.
   Com churchConfig.forms.endpoint: envia via POST (JSON).
   Sem endpoint: NÃO envia nada; se houver e-mail da igreja, abre o aplicativo de e-mail do visitante com a mensagem pronta. */
(function(){
  var cfg=window.churchConfig||{forms:{},contact:{}};
  var en=document.documentElement.lang==='en';
  var M=en?{
    name:'Please enter your name.',email:'Please enter a valid email.',subject:'Please enter a subject.',msg:'Write your message (at least 10 characters).',
    prayer:'Please write your prayer request.',emailBad:'The email provided is not valid.',contactWho:'To be contacted, provide an email or phone.',consent:'You must agree to the data processing.',
    fast:'Submitted too fast. Please wait a few seconds and try again.',rate:'You have just sent a message. Please wait a moment before sending another.',
    mailto:'Your email app was opened with the message ready. Please press Send there — it has NOT been sent yet.',
    none:'Online sending is not active on this site yet. Your message was NOT sent. Please talk to us in person on Sunday at 6:30 PM.',
    okC:'Message sent. Thank you for reaching out!',okP:'Your request was received with care by our team. We are praying for you.',fail:'We could not send right now. Please try again shortly.',
    subjP:'Prayer request',lblName:'Name',lblEmail:'Email',lblPhone:'Phone',lblReq:'Request',lblConf:'Confidential: yes',lblContact:'Contact preference',lblMsg:'Message'
  }:{
    name:'Informe seu nome.',email:'Informe um e-mail válido.',subject:'Informe o assunto.',msg:'Escreva sua mensagem (mínimo 10 caracteres).',
    prayer:'Escreva seu pedido de oração.',emailBad:'O e-mail informado não é válido.',contactWho:'Para ser contatado, informe e-mail ou telefone.',consent:'É necessário concordar com o tratamento dos dados.',
    fast:'Envio muito rápido. Aguarde alguns segundos e tente novamente.',rate:'Você já enviou uma mensagem há pouco. Aguarde um momento antes de enviar outra.',
    mailto:'Abrimos seu aplicativo de e-mail com a mensagem pronta. Basta apertar Enviar lá — a mensagem AINDA NÃO foi enviada.',
    none:'O envio online ainda não está ativado neste site. Sua mensagem NÃO foi enviada. Por favor, fale conosco presencialmente no culto de domingo, às 6:30 PM.',
    okC:'Mensagem enviada. Obrigado pelo contato!',okP:'Seu pedido foi recebido com carinho pela nossa equipe. Estamos orando por você.',fail:'Não foi possível enviar agora. Tente novamente em instantes.',
    subjP:'Pedido de oração',lblName:'Nome',lblEmail:'E-mail',lblPhone:'Telefone',lblReq:'Pedido',lblConf:'Confidencial: sim',lblContact:'Preferência de contato',lblMsg:'Mensagem'
  };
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
      if(clean.website){return;}
      if(type==='contact'){
        if(!clean.nome||clean.nome.length<2)bad('nome',M.name);
        if(!emailRe.test(clean.email||''))bad('email',M.email);
        if(!clean.assunto)bad('assunto',M.subject);
        if(!clean.mensagem||clean.mensagem.length<10)bad('mensagem',M.msg);
      } else {
        if(!clean.pedido||clean.pedido.length<5)bad('pedido',M.prayer);
        if(clean.email&&!emailRe.test(clean.email))bad('email',M.emailBad);
        if(clean.contato&&clean.contato!=='nenhum'&&!clean.email&&!clean.telefone)bad('contato',M.contactWho);
      }
      if(!form.elements.consentimento.checked)bad('consentimento',M.consent);
      if(errs.length){say('err',errs.join(' '));return;}
      if(Date.now()-t0<3000){say('err',M.fast);return;}
      var key='fw_sub_'+type,hist=JSON.parse(localStorage.getItem(key)||'[]').filter(function(x){return Date.now()-x<3600000;});
      if(hist.length>=3||(hist.length&&Date.now()-hist[hist.length-1]<60000)){say('warn',M.rate);return;}
      if(!cfg.forms||!cfg.forms.endpoint){
        if(cfg.contact&&cfg.contact.email){
          var subj=type==='contact'?clean.assunto:M.subjP;
          var lines=type==='contact'
            ?[M.lblName+': '+clean.nome,M.lblEmail+': '+clean.email,clean.telefone?M.lblPhone+': '+clean.telefone:'','',clean.mensagem]
            :[clean.nome?M.lblName+': '+clean.nome:'',clean.email?M.lblEmail+': '+clean.email:'',clean.telefone?M.lblPhone+': '+clean.telefone:'',clean.contato?M.lblContact+': '+clean.contato:'',clean.confidencial?M.lblConf:'','',M.lblReq+': '+clean.pedido];
          window.location.href='mailto:'+cfg.contact.email+'?subject='+encodeURIComponent('[Site] '+subj)+'&body='+encodeURIComponent(lines.filter(function(l,i){return l!==''||i>0;}).join('\n'));
          say('warn',M.mailto);return;
        }
        say('warn',M.none);return;
      }
      var btn=form.querySelector('[type=submit]');btn.disabled=true;
      delete clean.website;clean.formulario=type;
      fetch(cfg.forms.endpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(clean)})
        .then(function(r){if(!r.ok)throw new Error(r.status);hist.push(Date.now());localStorage.setItem(key,JSON.stringify(hist));form.reset();say('ok',type==='contact'?M.okC:M.okP);})
        .catch(function(){say('err',M.fail);})
        .then(function(){btn.disabled=false;});
    });
  });
})();
