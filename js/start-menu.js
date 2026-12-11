function initStartMenu(){
  const start=document.getElementById('start');
  const menu=document.createElement('section');menu.id='start-menu';menu.hidden=true;menu.setAttribute('aria-label',t('start'));
  start.setAttribute('aria-expanded','false');start.setAttribute('aria-controls',menu.id);
  const icon=(name)=>{const img=document.createElement('img');img.src='assets/icons/'+name+'.svg';img.alt='';return img;};
  const div=(className)=>{const node=document.createElement('div');node.className=className;return node;};
  function entry(key,image,disabled=true,arrow=false){
    const button=document.createElement('button');button.type='button';button.className='start-entry';button.disabled=disabled;
    if(image)button.append(icon(image));const label=document.createElement('span');label.textContent=t(key);button.append(label);
    if(arrow){const a=document.createElement('span');a.className='start-arrow';a.textContent='▸';a.setAttribute('aria-hidden','true');button.append(a);button.setAttribute('aria-expanded','false');}
    return button;
  }
  const header=div('start-header');header.append(icon('user'));const user=document.createElement('span');user.textContent=t('user');header.append(user);
  const columns=div('start-columns'),left=div('start-left'),right=div('start-right');
  const programs=entry('allPrograms',null,false,true);
  left.append(entry('notepad','notepad'),entry('calculator','calculator'),div('start-spacer'),document.createElement('hr'),programs);
  right.append(entry('thisPC','this-pc'),entry('documents','folder'),document.createElement('hr'),entry('settings','settings'),entry('search','search'));
  columns.append(left,right);
  const footer=div('start-footer');footer.append(entry('shutdown','power'));menu.append(header,columns,footer);document.body.append(menu);
  const sub=div('start-submenu'),access=div('start-submenu');sub.hidden=access.hidden=true;
  const accessories=entry('accessories','folder',false,true);sub.append(accessories,entry('systemTools','folder'));
  access.append(entry('notepad','notepad'),entry('calculator','calculator'));document.body.append(sub,access);
  sub.id='start-programs';access.id='start-accessories';programs.setAttribute('aria-controls',sub.id);accessories.setAttribute('aria-controls',access.id);
  let hoverTimer;
  function hideAccess(){access.hidden=true;accessories.setAttribute('aria-expanded','false');}
  function hideSub(){clearTimeout(hoverTimer);hideAccess();sub.hidden=true;programs.setAttribute('aria-expanded','false');}
  function close(focus=false){hideSub();menu.hidden=true;start.setAttribute('aria-expanded','false');if(focus)start.focus();}
  function place(panel,anchor,first=false){panel.hidden=false;const a=anchor.getBoundingClientRect(),r=panel.getBoundingClientRect();const bound=first?menu.getBoundingClientRect():sub.getBoundingClientRect();let x=first?a.right:a.right;if(x+r.width>innerWidth-2)x=bound.left-r.width+2;const maxY=innerHeight-(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--taskbar-height'))||48)-r.height-2;panel.style.left=Math.max(2,Math.min(x,innerWidth-r.width-2))+'px';panel.style.top=Math.max(2,Math.min(first?a.bottom-r.height:a.top,maxY))+'px';}
  function openSub(){if(menu.hidden)return;clearTimeout(hoverTimer);place(sub,programs,true);programs.setAttribute('aria-expanded','true');}
  function openAccess(){if(sub.hidden)return;clearTimeout(hoverTimer);place(access,accessories);accessories.setAttribute('aria-expanded','true');}
  function open(){if(document.body.classList.contains('booting'))return;ContextMenu.close();menu.hidden=false;start.setAttribute('aria-expanded','true');}
  function toggle(){menu.hidden?open():close();}
  start.addEventListener('click',toggle);
  programs.addEventListener('pointerenter',()=>{clearTimeout(hoverTimer);hoverTimer=setTimeout(openSub,150);});
  accessories.addEventListener('pointerenter',()=>{clearTimeout(hoverTimer);hoverTimer=setTimeout(openAccess,150);});
  programs.addEventListener('click',()=>{if(sub.hidden)openSub();else hideSub();});
  accessories.addEventListener('click',()=>{if(access.hidden)openAccess();else hideAccess();});
  for(const panel of [sub,access])panel.addEventListener('pointerenter',()=>clearTimeout(hoverTimer));
  for(const b of menu.querySelectorAll('.start-entry:not([aria-controls])'))b.addEventListener('pointerenter',hideSub);
  sub.querySelector('button:disabled').addEventListener('pointerenter',hideAccess);
  document.addEventListener('pointerdown',e=>{if(![menu,sub,access,start].some(n=>n.contains(e.target)))close();},true);
  document.addEventListener('contextmenu',e=>{if(!menu.hidden){if([menu,sub,access].some(n=>n.contains(e.target)))e.preventDefault();else close();}},true);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){e.preventDefault();if(!access.hidden){hideAccess();accessories.focus();}else if(!sub.hidden){hideSub();programs.focus();}else close(true);}else if(e.ctrlKey&&e.key==='Escape'&&menu.hidden){e.preventDefault();open();programs.focus();}else if(e.key==='ArrowRight'&&document.activeElement===programs){e.preventDefault();openSub();accessories.focus();}else if(e.key==='ArrowRight'&&document.activeElement===accessories){e.preventDefault();openAccess();}});
  window.addEventListener('resize',()=>close());window.addEventListener('blur',()=>close());
}
