/* Render the publisher's georeferenced raster fragments on Web Mercator tiles. */
(() => {
 'use strict';
 const R=6378137,half=Math.PI*R;
 window.CatalogSourceGrid=L.GridLayer.extend({
  initialize(config,options){
   L.GridLayer.prototype.initialize.call(this,options);
   this.config=config;this._sourceCache=new Map();this._queue=[];this._running=0;this.failedSources=0;this.loadedSources=0;this._sourceGeneration=0;
  },
  onAdd(map){this._sourceActive=true;this._sourceGeneration++;L.GridLayer.prototype.onAdd.call(this,map);},
  onRemove(map){
   this._sourceActive=false;this._sourceGeneration++;
   for(const job of this._queue.splice(0)){this._sourceCache.delete(job.url);job.resolve(null);}
   L.GridLayer.prototype.onRemove.call(this,map);
  },
  _fetchSource(url){
   if(this._sourceCache.has(url))return this._sourceCache.get(url);
   const promise=new Promise(resolve=>{this._queue.push({url,resolve});});
   this._sourceCache.set(url,promise);this._pumpSources();return promise;
  },
  _pumpSources(){
   while(this._sourceActive&&this._running<6&&this._queue.length){
    const job=this._queue.shift(),generation=this._sourceGeneration;this._running++;
    const im=new Image();im.referrerPolicy='no-referrer';let settled=false,timer;
    const finish=ok=>{
     if(settled)return;settled=true;clearTimeout(timer);
     this._running--;im.onload=im.onerror=null;
     if(ok)this.loadedSources++;else this.failedSources++;
     if(!ok&&this._sourceActive)this.fire('sourceerror');
     job.resolve(ok&&generation===this._sourceGeneration?im:null);
     // Browser HTTP caching remains available after decoded images leave this cache.
     while(this._sourceCache.size>320){const key=this._sourceCache.keys().next().value;this._sourceCache.delete(key);}
     this._pumpSources();
    };
    im.onload=()=>finish(im.naturalWidth>0);im.onerror=()=>finish(false);
    timer=setTimeout(()=>{finish(false);im.src='';},30000);im.src=job.url;
   }
  },
  createTile(coords,done){
   const tile=document.createElement('canvas'),size=this.getTileSize();tile.width=size.x;tile.height=size.y;
   const ctx=tile.getContext('2d'),c=this.config,world=2*half/Math.pow(2,coords.z);
   const west=coords.x*world-half,east=west+world,north=half-coords.y*world,south=north-world;
   const [ox,oy]=c.origin,[stepX,stepY]=c.step;
   const x1=Math.max(1,Math.floor((west-ox)/stepX)+1),x2=Math.min(c.cols,Math.floor((east-ox)/stepX)+1);
   const sourceRows=[];
   for(let y=1;y<=c.rows;y++)if(c.y_edges[y-1]>south&&c.y_edges[y]<north)sourceRows.push(y);
   const jobs=[],generation=this._sourceGeneration;
   for(const y of sourceRows)for(let x=x1;x<=x2;x++){
    if(!c.folders[x-1])continue;
    const url=c.prefix+c.folders[x-1]+'/'+x+'_'+y+'.jpg';
    jobs.push(this._fetchSource(url).then(im=>{
     if(!im||!this._sourceActive||generation!==this._sourceGeneration)return;
     const l=ox+(x-1)*stepX,r=l+stepX,t=c.y_edges[y-1],b=c.y_edges[y],rowHeight=t-b;
     const l1=Math.max(l,west),r1=Math.min(r,east),t1=Math.min(t,north),b1=Math.max(b,south);
     if(r1<=l1||t1<=b1)return;
     const sx=(l1-l)/stepX*im.naturalWidth,sy=(t-t1)/rowHeight*im.naturalHeight;
     const sw=(r1-l1)/stepX*im.naturalWidth,sh=(t1-b1)/rowHeight*im.naturalHeight;
     const dx=(l1-west)/world*size.x,dy=(north-t1)/world*size.y;
     const dw=(r1-l1)/world*size.x,dh=(t1-b1)/world*size.y;
     ctx.drawImage(im,sx,sy,sw,sh,dx,dy,dw+.3,dh+.3);
    }));
   }
   Promise.all(jobs).then(()=>done(null,tile)).catch(e=>done(e,tile));
   return tile;
  }
 });
})();
