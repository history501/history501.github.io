/* Fullscreen map, with an in-page fallback for embedded browsers. */
window.initCatalogFullscreen=function(map,panel,button){
 'use strict';
 let expanded=false,wanted=false,nativeActive=false,pending=false,savedScroll=null;
 const originalRole=panel.getAttribute('role'),originalModal=panel.getAttribute('aria-modal');
 const view=()=>{const c=map.getCenter();return {center:{lat:c.lat,lng:c.lng},zoom:map.getZoom()};};
 function resizeKeepingView(v=view()){
  if(!map.getContainer().clientWidth||!map.getContainer().clientHeight)return;
  map.invalidateSize({animate:false,pan:false});
  map.setView(v.center,v.zoom,{animate:false});
 }
 function setExpanded(value){
  if(expanded===value)return;
  const currentView=view();expanded=value;
  if(value)savedScroll={x:window.scrollX,y:window.scrollY};
  panel.classList.toggle('is-expanded',value);
  document.documentElement.classList.toggle('map-expanded-open',value);
  button.textContent=value?'Свернуть (Esc)':'На весь экран';
  button.setAttribute('aria-pressed',String(value));
  button.title=value?'Выйти из полноэкранного режима (Esc)':'Развернуть карту на весь экран';
  if(value){panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');}
  else{
   if(originalRole===null)panel.removeAttribute('role');else panel.setAttribute('role',originalRole);
   if(originalModal===null)panel.removeAttribute('aria-modal');else panel.setAttribute('aria-modal',originalModal);
  }
  requestAnimationFrame(()=>{
   resizeKeepingView(currentView);
   if(!value&&savedScroll)window.scrollTo(savedScroll.x,savedScroll.y);
   button.focus({preventScroll:true});
  });
 }
 async function enter(){
  if(pending)return;
  wanted=true;setExpanded(true);
  if(!panel.requestFullscreen||document.fullscreenEnabled===false)return;
  pending=true;button.disabled=true;button.setAttribute('aria-busy','true');
  try{
   await panel.requestFullscreen({navigationUI:'hide'});
   if(!wanted&&document.fullscreenElement===panel)await document.exitFullscreen();
  }catch{
   // Embedded webviews can deny native fullscreen. The fixed layout remains.
  }finally{pending=false;button.disabled=false;button.removeAttribute('aria-busy');}
 }
 async function exit(){
  wanted=false;
  if(document.fullscreenElement===panel){try{await document.exitFullscreen();}catch{}}
  setExpanded(false);
 }
 button.onclick=()=>{if(expanded)void exit();else void enter();};
 document.addEventListener('fullscreenchange',()=>{
  if(document.fullscreenElement===panel){
   nativeActive=true;
   if(!wanted){void exit();return;}
   setExpanded(true);
  }else if(nativeActive){nativeActive=false;wanted=false;setExpanded(false);}
 });
 document.addEventListener('keydown',e=>{
  if(!expanded)return;
  if(e.key==='Escape'){e.preventDefault();void exit();return;}
  if(e.key!=='Tab')return;
  const focusable=[...panel.querySelectorAll('button,input,select,a[href],[tabindex]')].filter(el=>!el.disabled&&el.tabIndex>=0&&el.getClientRects().length);
  if(!focusable.length)return;
  const first=focusable[0],last=focusable.at(-1),active=document.activeElement;
  if(!panel.contains(active)||(e.shiftKey&&active===first)){e.preventDefault();(e.shiftKey?last:first).focus();}
  else if(!e.shiftKey&&active===last){e.preventDefault();first.focus();}
 });
 if(window.ResizeObserver){
  const observer=new ResizeObserver(()=>{
   const el=map.getContainer(),size=map.getSize();
   if(el.clientWidth&&el.clientHeight&&(size.x!==el.clientWidth||size.y!==el.clientHeight))resizeKeepingView();
  });
  observer.observe(map.getContainer());
 }
 return {enter,exit,get expanded(){return expanded;},get native(){return document.fullscreenElement===panel;}};
};
