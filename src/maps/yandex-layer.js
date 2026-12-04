/* Yandex JavaScript API 2.1 basemaps for the Leaflet catalog. */
(() => {
 'use strict';
 let apiPromise=null;
 function loadAPI(key){
  if(apiPromise)return apiPromise;
  apiPromise=new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   const timeout=setTimeout(()=>fail(new Error('Yandex API loading timed out')),20000);
   function fail(error){clearTimeout(timeout);script.remove();apiPromise=null;reject(error);}
   script.async=true;
   script.src='https://api-maps.yandex.ru/2.1/?lang=ru_RU&ns=history501Ymaps&apikey='+encodeURIComponent(key);
   script.onerror=()=>fail(new Error('Yandex API unavailable'));
   script.onload=()=>{
    const api=window.history501Ymaps;
    if(!api){fail(new Error('Yandex API unavailable'));return;}
    api.ready(()=>{clearTimeout(timeout);resolve(api);},fail);
   };
   document.head.appendChild(script);
  });
  return apiPromise;
 }
 window.CatalogYandexLayer=L.Layer.extend({
  options:{pane:'tilePane',minZoom:0,maxZoom:19,type:'yandex#map'},
  initialize(options){L.setOptions(this,options);this._version=0;},
  beforeAdd(map){map._addZoomLimit(this);},
  onAdd(map){
   const version=++this._version;
   this._container=L.DomUtil.create('div','catalog-yandex-layer leaflet-zoom-hide',this.getPane());
   this._resize();this.fire('loading');
   loadAPI(this.options.apiKey).then(api=>{
    if(version!==this._version||!map.hasLayer(this))return;
    const center=map.getCenter();
    this._yandex=new api.Map(this._container,{
     center:[center.lat,center.lng],zoom:map.getZoom(),type:this.options.type,controls:[],behaviors:[]
    },{
     // Match Leaflet's EPSG:3857; the API handles the source layer's projection.
     projection:api.projection.sphericalMercator,avoidFractionalZoom:false,
     suppressMapOpenBlock:true,yandexMapDisablePoiInteractivity:true,autoFitToViewport:'always'
    });
    this._credits=L.control({position:'bottomright'});
    this._credits.onAdd=()=>{
     const box=L.DomUtil.create('div','catalog-yandex-credits');
     const link=L.DomUtil.create('a','',box);
     link.href='https://yandex.ru/maps/';link.target='_blank';link.rel='noopener noreferrer';
     const logo=L.DomUtil.create('img','',link);logo.src=this.options.logoUrl;logo.alt='Яндекс';
     this._copyright=L.DomUtil.create('div','catalog-yandex-copyright',box);
     L.DomEvent.disableClickPropagation(box);L.DomEvent.disableScrollPropagation(box);
     return box;
    };
    this._credits.addTo(map);
    this._yandex.copyrights.events.add('change',this._updateCopyright,this);
    this._sync();this._updateCopyright();this.fire('load');
   }).catch(error=>{if(version===this._version&&map.hasLayer(this))this.fire('error',{error});});
  },
  onRemove(map){
   map._removeZoomLimit(this);
   this._version++;L.Util.cancelAnimFrame(this._frame);this._frame=null;
   if(this._credits){this._credits.remove();this._credits=null;}
   if(this._yandex){this._yandex.destroy();this._yandex=null;}
   this._container.remove();this._container=null;this._copyright=null;
  },
  getEvents(){return {move:this._scheduleSync,resize:this._resize,moveend:this._updateCopyright};},
  _resize(){
   const size=this._map.getSize();
   this._container.style.width=size.x+'px';this._container.style.height=size.y+'px';
   if(this._yandex)this._yandex.container.fitToViewport();
   this._sync();
  },
  _scheduleSync(){
   if(this._frame)return;
   this._frame=L.Util.requestAnimFrame(()=>{this._frame=null;this._sync();},this);
  },
  _sync(){
   if(!this._map||!this._container)return;
   L.DomUtil.setPosition(this._container,this._map.containerPointToLayerPoint([0,0]));
   if(this._yandex){
    const center=this._map.getCenter();
    this._yandex.setCenter([center.lat,center.lng],this._map.getZoom(),{duration:0,checkZoomRange:false});
   }
  },
  _updateCopyright(){
   const yandex=this._yandex,version=this._version;
   const request=this._copyrightRequest=(this._copyrightRequest||0)+1;
   if(!yandex||!this._copyright)return;
   yandex.copyrights.get().then(items=>{
    if(version!==this._version||request!==this._copyrightRequest||!this._copyright)return;
    this._copyright.replaceChildren();
    for(const item of items){
     const span=document.createElement('span');
     if(typeof item==='string')span.innerHTML=item;else span.appendChild(item.cloneNode(true));
     this._copyright.appendChild(span);
    }
   },()=>{});
  }
 });
})();
