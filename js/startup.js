function initStartup(){
  const screen=document.getElementById('startup');
  const desktop=document.getElementById('desktop');
  const taskbar=document.getElementById('taskbar');
  setTimeout(()=>screen.classList.add('loading'),2000);
  setTimeout(()=>{
    screen.hidden=true;
    document.body.classList.remove('booting');
    desktop.removeAttribute('inert');
    taskbar.removeAttribute('inert');
  },4000);
}
