const ContextMenu=(()=>{
  let panels=[],closeTimer;
  function trim(level){while(panels.length>level)panels.pop().remove();}
  function close(){clearTimeout(closeTimer);trim(0);}
  function place(panel,x,y){const r=panel.getBoundingClientRect();panel.style.left=Math.max(2,Math.min(x,innerWidth-r.width-2))+'px';panel.style.top=Math.max(2,Math.min(y,innerHeight-r.height-2))+'px';}
  function show(items,x,y,level=0,anchor=null){
    trim(level);const panel=document.createElement('div');panel.className='context-menu';panel.setAttribute('role','menu');document.body.append(panel);panels.push(panel);
    for(const item of items){
      if(item.separator){panel.append(document.createElement('hr'));continue;}
      const b=document.createElement('button');b.type='button';b.disabled=!!item.disabled;b.setAttribute('role',item.checked===undefined?'menuitem':item.radio?'menuitemradio':'menuitemcheckbox');
      if(item.checked!==undefined)b.setAttribute('aria-checked',String(item.checked));
      const mark=document.createElement('span');mark.className='mark';mark.textContent=item.checked?(item.radio?'●':'✓'):'';
      const label=document.createElement('span');label.textContent=t(item.label);b.append(mark,label);
      if(item.children){const arrow=document.createElement('span');arrow.className='arrow';arrow.textContent='›';b.append(arrow);b.setAttribute('aria-haspopup','menu');}
      const openChild=()=>{clearTimeout(closeTimer);panel.querySelectorAll('.active').forEach(e=>e.classList.remove('active'));trim(level+1);if(item.children&&!item.disabled){b.classList.add('active');show(item.children,b.getBoundingClientRect().right,b.getBoundingClientRect().top,level+1,b);}};
      b.addEventListener('pointerenter',()=>{clearTimeout(closeTimer);closeTimer=setTimeout(openChild,120);});
      b.addEventListener('click',()=>{if(item.children){openChild();panels[level+1]?.querySelector('button:not(:disabled)')?.focus();}else{close();item.action?.();}});
      panel.append(b);
    }
    if(anchor&&x+panel.offsetWidth>innerWidth-2)x=panels[level-1].getBoundingClientRect().left-panel.offsetWidth+2;
    place(panel,x,y);
    panel.addEventListener('pointerenter',()=>clearTimeout(closeTimer));
    panel.addEventListener('contextmenu',e=>e.preventDefault());
    panel.addEventListener('keydown',e=>{const buttons=[...panel.querySelectorAll('button:not(:disabled)')],i=buttons.indexOf(document.activeElement);if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();buttons[(i+(e.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length]?.focus();}else if(e.key==='ArrowRight'&&document.activeElement?.getAttribute('aria-haspopup')){e.preventDefault();document.activeElement.click();}else if(e.key==='ArrowLeft'&&level){e.preventDefault();trim(level);anchor?.focus();}});
  }
  document.addEventListener('pointerdown',e=>{if(!e.target.closest('.context-menu'))close();},true);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
  window.addEventListener('resize',close);window.addEventListener('blur',close);
  return {open(items,x,y){close();show(items,x,y);},close,isOpen:()=>panels.length>0};
})();
