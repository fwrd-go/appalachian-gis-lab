export const sources={
  parcels:'https://services.wvgis.wvu.edu/arcgis/rest/services/Planning_Cadastre/WV_Parcels/MapServer',
  environmental:'https://oehsportal.wvdhhr.org/arcgis/rest/services/WV_PSSC/MapServer',
  geology:'https://atlas.wvgs.wvnet.edu/arcgis/rest/services/Geology/WVGeologicMap1968/MapServer',
  soils:'https://sdmdataaccess.sc.egov.usda.gov/Spatial/SDM.wms',
  topo:'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer'
};
export const layerDefs=[
{id:'parcels',name:'Parcel boundaries',desc:'Property geometry',color:'#d4ed73',enabled:true},
{id:'mines',name:'Abandoned mine lands',desc:'Mining legacy',color:'#e5a756',enabled:true},
{id:'env',name:'Potential sources',desc:'Environmental inventory',color:'#eb796c',enabled:true},
{id:'soil',name:'Soil / geology',desc:'Surface materials',color:'#a6bca5',enabled:false},
{id:'roads',name:'Roads & basemap',desc:'Geographic context',color:'#9cadba',enabled:true}];
const shapes=[
[[-550,-300],[-340,-340],[-300,-130],[-515,-110]],
[[-305,-325],[-75,-285],[-60,-75],[-270,-100]],
[[-55,-270],[205,-325],[215,-95],[-35,-80]],
[[220,-330],[475,-270],[510,-75],[240,-85]],
[[-515,-80],[-285,-65],[-300,175],[-600,155]],
[[-265,-60],[-45,-40],[-55,210],[-275,190]],
[[-22,-45],[220,-65],[275,200],[-22,210]],
[[245,-62],[520,-55],[550,155],[300,208]],
[[-600,185],[-325,205],[-360,400],[-635,375]],
[[-295,220],[-65,238],[-50,455],[-330,415]],
[[-30,245],[260,228],[235,415],[-15,455]],
[[290,235],[560,185],[640,405],[260,420]]
];
export const demoParcels=shapes.map((ring,i)=>({id:'DEMO-'+String(i+1).padStart(3,'0'),ring,landUse:['Woodland','Open land','Former industrial','Woodland'][i%4],records: i%4===2?['Illustrative mine area overlap','Illustrative potential-source marker']:i%3===0?['Illustrative mine-area proximity']:[]}));
export const demoMine=[[-420,-420],[-20,-410],[275,-265],[390,30],[240,270],[-110,220],[-370,40]];
export const demoSites=[[-105,-155],[250,95],[490,-150],[-450,305]];
