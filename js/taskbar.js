function initTaskbar(){
  for(const key of ['start','volume']){const el=document.getElementById(key);el.title=t(key);el.setAttribute('aria-label',t(key));}
  const time=document.getElementById('time'),date=document.getElementById('date');
  const timeFormat=new Intl.DateTimeFormat(SYSTEM_INFO.language,{hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  const dateFormat=new Intl.DateTimeFormat(SYSTEM_INFO.language,{year:'numeric',month:'2-digit',day:'2-digit'});
  function update(){const now=new Date();time.textContent=timeFormat.format(now);time.dateTime=now.toISOString();date.textContent=dateFormat.format(now);}
  update();setInterval(update,1000);
}
