/* Próximo culto (fuso America/Chicago) e arquivo de calendário (.ics) real. */
(function(){
  var cfg=window.churchConfig;if(!cfg)return;
  var TZ=cfg.service.timezone;var EN=document.documentElement.lang==='en';
  function chicagoParts(d){
    var f=new Intl.DateTimeFormat('en-US',{timeZone:TZ,year:'numeric',month:'2-digit',day:'2-digit',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false});
    var o={};f.formatToParts(d).forEach(function(p){o[p.type]=p.value;});return o;
  }
  function nextSunday(){
    var now=new Date(),p=chicagoParts(now),map={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6};
    var dow=map[p.weekday],mins=(+p.hour%24)*60+(+p.minute),svc=18*60+30;
    var add=(7-dow)%7;if(add===0&&mins>svc+120)add=7;
    var base=new Date(Date.UTC(+p.year,+p.month-1,+p.day+add));return base;
  }
  var d=nextSunday();
  var txt=new Intl.DateTimeFormat(EN?'en-US':'pt-BR',{timeZone:'UTC',weekday:'long',day:'numeric',month:'long'}).format(d);
  document.querySelectorAll('[data-next-service]').forEach(function(el){el.textContent=txt+' • 6:30 PM '+(EN?'(Kansas time)':'(horário de Kansas)');});
  var cal=document.querySelectorAll('[data-add-calendar]');
  function pad(n){return String(n).padStart(2,'0');}
  cal.forEach(function(b){b.addEventListener('click',function(e){
    e.preventDefault();
    var ymd=d.getUTCFullYear()+pad(d.getUTCMonth()+1)+pad(d.getUTCDate());
    var a=cfg.address,loc=a.street+', '+a.city+', '+a.state+' '+a.zipCode;
    var ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Family Worship Church//PT','CALSCALE:GREGORIAN',
      'BEGIN:VTIMEZONE','TZID:America/Chicago',
      'BEGIN:DAYLIGHT','TZOFFSETFROM:-0600','TZOFFSETTO:-0500','TZNAME:CDT','DTSTART:19700308T020000','RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU','END:DAYLIGHT',
      'BEGIN:STANDARD','TZOFFSETFROM:-0500','TZOFFSETTO:-0600','TZNAME:CST','DTSTART:19701101T020000','RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU','END:STANDARD','END:VTIMEZONE',
      'BEGIN:VEVENT','UID:culto-celebracao@family-worship-church','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z',
      'DTSTART;TZID=America/Chicago:'+ymd+'T183000','DTEND;TZID=America/Chicago:'+ymd+'T200000','RRULE:FREQ=WEEKLY;BYDAY=SU',
      'SUMMARY:'+(EN?'Celebration Service':cfg.service.name)+' — '+cfg.name,'LOCATION:'+loc.replace(/,/g,'\\,'),'END:VEVENT','END:VCALENDAR'].join('\r\n');
    var url=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));
    var l=document.createElement('a');l.href=url;l.download='culto-de-celebracao.ics';document.body.appendChild(l);l.click();l.remove();URL.revokeObjectURL(url);
  });});
  /* YouTube sob demanda */
  document.querySelectorAll('[data-yt]').forEach(function(box){
    var btn=box.querySelector('button');if(!btn)return;
    btn.addEventListener('click',function(){
      var f=document.createElement('iframe');
      f.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(box.dataset.yt)+'?rel=0&autoplay=1';
      f.title=(EN?'Video ':'Vídeo ')+cfg.name;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;
      box.innerHTML='';box.appendChild(f);
    });
  });
  document.querySelectorAll('[data-share]').forEach(function(b){b.addEventListener('click',function(){
    var data={title:document.title,url:location.href};
    if(navigator.share){navigator.share(data).catch(function(){});}
    else if(navigator.clipboard){navigator.clipboard.writeText(location.href);b.textContent=b.dataset.copied||'OK';}
  });});
  document.querySelectorAll('[data-copy]').forEach(function(b){b.addEventListener('click',function(){
    var v=b.dataset.copy,lab=b.querySelector('span'),old=lab.textContent;
    function done(){lab.textContent=b.dataset.copied;setTimeout(function(){lab.textContent=old;},2200);}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(v).then(done,function(){});}
    else{var t=document.createElement('textarea');t.value=v;document.body.appendChild(t);t.select();try{document.execCommand('copy');done();}catch(e){}t.remove();}
  });});
})();
