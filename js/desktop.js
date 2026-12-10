function initDesktop(){
  const desktop=document.getElementById('desktop');
  desktop.setAttribute('aria-label',t('desktop'));
  const icons=document.getElementById('desktop-icons');
  const clear=()=>icons.querySelectorAll('.selected').forEach(el=>{el.classList.remove('selected');el.setAttribute('aria-pressed','false');});
  for(const [key,file] of [['thisPC','this-pc'],['recycleBin','recycle-bin']]){
    const button=document.createElement('button');button.type='button';button.className='desktop-icon';button.setAttribute('aria-pressed','false');
    const img=document.createElement('img');img.src=`assets/icons/${file}.svg`;img.alt='';
    const label=document.createElement('span');label.textContent=t(key);button.append(img,label);
    button.addEventListener('click',()=>{clear();button.classList.add('selected');button.setAttribute('aria-pressed','true');});icons.append(button);
  }
  desktop.addEventListener('click',e=>{if(!e.target.closest('.desktop-icon'))clear();});
  document.getElementById('watermark').textContent=`${SYSTEM_INFO.name} — ${t('build')} ${SYSTEM_INFO.build}`;
}
