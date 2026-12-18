export const sources={
  parcels:'https://services.wvgis.wvu.edu/arcgis/rest/services/Planning_Cadastre/WV_Parcels/MapServer',
  mines:'https://atlas.wvgs.wvnet.edu/arcgis/rest/services/Coal_Web_Mercator/All_Mining_WM/MapServer',
  water:'https://services.wvgis.wvu.edu/arcgis/rest/services/Inland_Waters/wv_hydrography/MapServer',
  flood:'https://services.wvgis.wvu.edu/arcgis/rest/services/Hazards/floodTool_expertView/MapServer',
  environmental:'https://oehsportal.wvdhhr.org/arcgis/rest/services/WV_PSSC/MapServer',
  geology:'https://atlas.wvgs.wvnet.edu/arcgis/rest/services/Geology/WVGeologicMap1968/MapServer',
  terrain:'https://elevation.nationalmap.gov/arcgis/rest/services/3DEPElevation/ImageServer',
  topo:'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer'
};
export const layerDefs=[
{id:'parcels',name:'Parcel boundaries',desc:'WV cadastral records',color:'#d4ed73',enabled:true},
{id:'mines',name:'Underground mines',desc:'WVGES mapped footprints',color:'#e5a756',enabled:true},
{id:'water',name:'Waterways',desc:'NHD streams & waterbodies',color:'#62b6f1',enabled:true},
{id:'flood',name:'Flood hazard zones',desc:'FEMA effective floodplain',color:'#bd86d9',enabled:true},
{id:'env',name:'Potential sources',desc:'Environmental inventory',color:'#eb796c',enabled:false},
{id:'soil',name:'Surface geology',desc:'Geological map',color:'#a6bca5',enabled:false},
{id:'roads',name:'Roads & basemap',desc:'Geographic context',color:'#9cadba',enabled:true}];
