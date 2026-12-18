# Appalachian Land Intelligence — Land Cake
Independent FWRD public-data GIS prototype for screening land and environmental records in southern West Virginia.

## Run
No build step, package install, API key or credential required.
```sh
python3 -m http.server 8000
npm test
```
Open http://localhost:8000. Public GIS services require internet access. If a provider does not respond or cross-origin requests are blocked, the interface explicitly reports the failure. There is no synthetic map, parcel, mine or terrain fallback.

## Workflow
1. Pan and zoom the public map, independently toggle parcel, mine footprint, waterways, FEMA floodplain, geology and environmental inventory overlays.
2. Draw an A–B section or use the default Welch-vicinity cut. Click Extract section.
3. The section engine queries real ArcGIS features in the cut envelope and computes line/polygon intersections and stream crossings, including polygon holes.
4. Sample actual USGS 3DEP terrain with ImageServer getSamples (or official EPQS point API fallback). The detached 3D cut face is a visualization of the returned elevation profile; the thickness and pull distance are visual only.
5. Click source-derived parcel, mine, flood or waterway intervals to inspect source attributes and links. The mine footprint intervals are not individual tunnels; unlocated depths are not plotted.
6. Where mapped mines report known seam names, query the corresponding WVGES structural contour layer; calculate exact intersections with the cut. Native elevation values are always shown; plotted depth requires confirmation of compatible elevation units and vertical datum from source metadata. No extrapolation of absent seams or invented geological strata.

## Public data
- WVGES Coal Bed Mapping Program: [mine atlas](https://www.wvgs.wvnet.edu/gis/cbmp/all_mining.html), [all mining service](https://atlas.wvgs.wvnet.edu/arcgis/rest/services/Coal_Web_Mercator/All_Mining_WM/MapServer), [coverage definitions](https://www.wvgs.wvnet.edu/www/coal/cbmp/coalcovs.htm). Mined area footprints are incomplete historical coverage, not observed present-day cavern geometry.
- WV GIS Technical Center: [parcels](https://services.wvgis.wvu.edu/arcgis/rest/services/Planning_Cadastre/WV_Parcels/MapServer), [hydrography](https://services.wvgis.wvu.edu/arcgis/rest/services/Inland_Waters/wv_hydrography/MapServer), [FEMA flood mapping](https://services.wvgis.wvu.edu/arcgis/rest/services/Hazards/floodTool_expertView/MapServer).
- USGS: [3DEP elevation](https://elevation.nationalmap.gov/arcgis/rest/services/3DEPElevation/ImageServer), [EPQS](https://epqs.nationalmap.gov/v1/docs/).
- WVGES geology, WV potential-source records, Esri topographic context (linked in application).

## Limitations / status
Mapped constraints are screening signals, not automatic building prohibitions; applicable zoning, floodplain permits, setbacks, geotechnical and environmental assessment must be checked. No 3D room-and-pillar or cavern shape is invented from mine footprints. Source-specific mine maps, boreholes, mine floor/roof elevations, seam thickness and survey data would be required for volumetric geometry. No legal buildability, subsidence or contamination clearance is inferred.

The source service catalog and endpoints were researched; this development environment could not reach live feature endpoints, so a successful live data response has not been verified yet. Unit tests verify the geographic calculations; browser QA is pending. 
