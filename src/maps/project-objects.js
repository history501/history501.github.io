/* Author-created constructor objects, shared by all catalog basemaps. */
(() => {
 'use strict';
 const allowedTags=new Set(['A','B','STRONG','I','EM','U','S','P','BR','UL','OL','LI','DIV','SPAN']);
 const discardedTags=new Set(['SCRIPT','STYLE','IFRAME','OBJECT','EMBED','SVG','MATH','TEMPLATE']);
 function safeContent(html){
  const template=document.createElement('template');template.innerHTML=String(html||'');
  const fragment=document.createDocumentFragment();
  function copy(source,target){
   for(const child of source.childNodes){
    if(child.nodeType===3){target.appendChild(document.createTextNode(child.textContent));continue;}
    if(child.nodeType!==1||discardedTags.has(child.tagName))continue;
    if(!allowedTags.has(child.tagName)){copy(child,target);continue;}
    const element=document.createElement(child.tagName.toLowerCase());
    if(child.tagName==='A'){
     try{
      const url=new URL(child.getAttribute('href')||'',location.href);
      if(/^https?:$/.test(url.protocol)){
       element.href=url.href;element.target='_blank';element.rel='noopener noreferrer';
      }
     }catch{}
    }
    copy(child,element);target.appendChild(element);
   }
  }
  copy(template.content,fragment);return fragment;
 }
 function label(text){const element=document.createElement('span');element.appendChild(safeContent(text));return element.textContent.trim();}
 window.createProjectObjectsLayer=function(collection,map){
  const pane=map.createPane('projectObjects');pane.style.zIndex=450;
  const attribution=document.createElement('a');
  attribution.href=collection.source.url;attribution.target='_blank';attribution.rel='noopener noreferrer';attribution.textContent=collection.name;
  const ordered={...collection,features:[...collection.features].sort((a,b)=>a.properties.zIndex-b.properties.zIndex)};
  return L.geoJSON(ordered,{
   pane:'projectObjects',bubblingMouseEvents:false,attribution:attribution.outerHTML,
   style:feature=>({
    pane:'projectObjects',bubblingMouseEvents:false,color:feature.properties.stroke.color,
    opacity:feature.properties.stroke.opacity,weight:feature.properties.stroke.width,
    fillColor:feature.properties.fill.color,fillOpacity:feature.properties.fill.opacity
   }),
   pointToLayer:(feature,latlng)=>{
    const dot=document.createElement('span');dot.className='project-object-dot';dot.style.backgroundColor=feature.properties.stroke.color;
    const name=label(feature.properties.name);
    return L.marker(latlng,{
     title:name,alt:name,keyboard:true,bubblingMouseEvents:false,riseOnHover:true,zIndexOffset:feature.properties.zIndex,
     icon:L.divIcon({className:'project-object-marker',html:dot,iconSize:[14,14],iconAnchor:[7,7],popupAnchor:[0,-9]})
    });
   },
   onEachFeature:(feature,layer)=>{
    const p=feature.properties,tooltip=document.createElement('span');tooltip.textContent=label(p.name);
    layer.bindTooltip(tooltip,{direction:'top'});
    layer.bindPopup(()=>{
     const content=document.createElement('div'),title=document.createElement('div');title.className='project-object-title';
     if(p.titleIsHtml)title.appendChild(safeContent(p.title));else title.textContent=p.title;
     content.appendChild(title);
     if(p.description){const description=document.createElement('div');description.appendChild(safeContent(p.description));content.appendChild(description);}
     return content;
    },{maxWidth:320,minWidth:180});
   }
  });
 };
})();
