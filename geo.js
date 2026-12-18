// Pure geographic utilities. Web Mercator coordinates are in projected metres.
export const R=6378137;
export function mercator(lon,lat){lat=Math.max(-85.05112878,Math.min(85.05112878,lat));return [R*lon*Math.PI/180,R*Math.log(Math.tan(Math.PI/4+lat*Math.PI/360))]}
export function lonLat(x,y){return [x/R*180/Math.PI,(2*Math.atan(Math.exp(y/R))-Math.PI/2)*180/Math.PI]}
export const center=mercator(-81.584,37.432);
export const bounds=(cx,cy,w,h,scale)=>[cx-w/scale/2,cy-h/scale/2,cx+w/scale/2,cy+h/scale/2];
export function pointInPolygon(x,y,polygon){let inside=false;for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){const [xi,yi]=polygon[i],[xj,yj]=polygon[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)inside=!inside}return inside}
export function area(poly){return Math.abs(poly.reduce((a,p,i)=>{let q=poly[(i+1)%poly.length];return a+p[0]*q[1]-q[0]*p[1]},0))/2}
export function exportURL(service,box,w,h,layerIds){const q=new URLSearchParams({bbox:box.join(','),bboxSR:'3857',imageSR:'3857',size:[Math.round(w),Math.round(h)].join(','),format:'png32',transparent:'true',f:'image'});if(layerIds)q.set('layers','show:'+layerIds.join(','));return service+'/export?'+q}
export function queryURL(service,point){return service+'/0/query?'+new URLSearchParams({f:'json',where:'1=1',geometry:JSON.stringify({x:point[0],y:point[1],spatialReference:{wkid:3857}}),geometryType:'esriGeometryPoint',inSR:'3857',outSR:'3857',spatialRel:'esriSpatialRelIntersects',outFields:'*',returnGeometry:'true',resultRecordCount:'1'})}
