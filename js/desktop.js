function initDesktop(){
  const desktop=document.getElementById('desktop'),icons=document.getElementById('desktop-icons');
  desktop.setAttribute('aria-label',t('desktop'));
  let size='medium',visible=true,sortName=false,drag=null,suppressClick=false;
  const buttons=()=>[...icons.querySelectorAll('.desktop-icon')];
  const select=(b,on)=>{b.classList.toggle('selected',on);b.setAttribute('aria-pressed',String(on));};
  const clear=()=>buttons().forEach(b=>select(b,false));
  const selected=b=>b.classList.contains('selected');
  const disabled=label=>({label,disabled:true});
  const sep={separator:true};
  function render(){
    icons.replaceChildren();let entries=[['thisPC','this-pc'],['recycleBin','recycle-bin']];
    if(sortName)entries.sort((a,b)=>t(a[0]).localeCompare(t(b[0]),SYSTEM_INFO.language));
    for(const [key,file] of entries){
      const b=document.createElement('button');b.type='button';b.className='desktop-icon';b.dataset.key=key;b.setAttribute('aria-pressed','false');
      const img=document.createElement('img');img.src='assets/icons/'+file+'.svg';img.alt='';img.draggable=false;
      const label=document.createElement('span');label.textContent=t(key);b.append(img,label);
      b.addEventListener('click',e=>{if(e.ctrlKey)select(b,!selected(b));else{clear();select(b,true);}});icons.append(b);
    }
    icons.dataset.size=size;icons.hidden=!visible;
  }
  function desktopMenu(){return [
    {label:'view',children:[...['large','medium','small'].map(s=>({label:s+'Icons',radio:true,checked:size===s,action:()=>{size=s;icons.dataset.size=s;}})),sep,{label:'autoArrange',checked:true,disabled:true},{label:'showIcons',checked:visible,action:()=>{visible=!visible;clear();icons.hidden=!visible;}}]},
    {label:'sortBy',children:[{label:'name',radio:true,checked:sortName,action:()=>{sortName=true;render();}}]},
    {label:'refresh',action:render},sep,disabled('paste'),disabled('pasteShortcut'),sep,disabled('newItem'),sep,disabled('personalize')
  ];}
  desktop.addEventListener('contextmenu',e=>{
    e.preventDefault();const b=e.target.closest('.desktop-icon');
    if(b){if(!selected(b)){if(!e.ctrlKey)clear();select(b,true);}ContextMenu.open(b.dataset.key==='recycleBin'?[disabled('open'),disabled('emptyBin'),sep,disabled('rename'),disabled('properties')]:[disabled('open'),sep,disabled('rename'),disabled('deleteItem'),disabled('properties')],e.clientX,e.clientY);}
    else{clear();ContextMenu.open(desktopMenu(),e.clientX,e.clientY);}
  });
  desktop.addEventListener('pointerdown',e=>{
    if(e.button!==0||e.target.closest('.desktop-icon'))return;
    if(ContextMenu.isOpen())ContextMenu.close();
    suppressClick=false;
    const rect=desktop.getBoundingClientRect();const point={x:e.clientX-rect.left,y:e.clientY-rect.top};
    const initial=new Set(e.ctrlKey?buttons().filter(selected):[]);if(!e.ctrlKey)clear();
    drag={id:e.pointerId,point,initial,box:null};desktop.setPointerCapture(e.pointerId);
  });
  desktop.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;const rect=desktop.getBoundingClientRect();
    const x=Math.max(0,Math.min(rect.width,e.clientX-rect.left)),y=Math.max(0,Math.min(rect.height,e.clientY-rect.top));
    if(!drag.box&&Math.hypot(x-drag.point.x,y-drag.point.y)<4)return;
    if(!drag.box){drag.box=document.createElement('div');drag.box.className='selection-box';desktop.append(drag.box);}
    const l=Math.min(x,drag.point.x),r=Math.max(x,drag.point.x),top=Math.min(y,drag.point.y),bottom=Math.max(y,drag.point.y);
    Object.assign(drag.box.style,{left:l+'px',top:top+'px',width:(r-l)+'px',height:(bottom-top)+'px'});
    buttons().forEach(b=>{const br=b.getBoundingClientRect();const hit=visible&&br.right>rect.left+l&&br.left<rect.left+r&&br.bottom>rect.top+top&&br.top<rect.top+bottom;select(b,drag.initial.has(b)||hit);});
  });
  function end(e){if(!drag||e.pointerId!==drag.id)return;suppressClick=!!drag.box;drag.box?.remove();drag=null;}
  desktop.addEventListener('pointerup',end);desktop.addEventListener('pointercancel',end);desktop.addEventListener('lostpointercapture',end);
  desktop.addEventListener('click',e=>{if(suppressClick){suppressClick=false;return;}if(!e.target.closest('.desktop-icon')&&!e.ctrlKey)clear();});
  render();document.getElementById('watermark').textContent=SYSTEM_INFO.name+' — '+t('build')+' '+SYSTEM_INFO.build;
}
