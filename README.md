# Appalachian Land Intelligence
An independent FWRD GIS prototype for evaluating land and environmental information in southern West Virginia. No client names or private data are included.

## Run locally
No build step, package installation, credentials or API key is required.

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. Do not open directly using file:// (ES modules require HTTP). Run `npm test` with Node 18+ for geographic utility tests.

## What works
- Interactive Web Mercator parcel map with pan, zoom, selection and layer controls.
- Deterministic fictional study-area data for offline testing.
- Optional live map images and parcel intersection queries against public GIS endpoints.
- Rotating, drag-controlled 3D geological block, with separable strata and conceptual mine voids.
- Responsive property detail panel and source disclosure.

## Architecture
- `index.html` semantic application shell; `styles.css` responsive layout.
- `geo.js` pure projection, polygon and ArcGIS request utilities.
- `data.js` source registry and fictional fixtures.
- `app.js` Canvas map renderer, interaction state, public-service integration and software-rendered 3D mesh.
- `tests/geo.test.js` deterministic unit tests.

## Source and accuracy limitations
Demo data is fictional, not actual parcels, mine locations or contaminants. Public GIS mode retrieves current service responses when available; no external data is silently replaced with demo data. The PSSC layer identifies potential sources, not confirmed contamination. The soil/geology live toggle displays the WVGES geology service; USDA soil data is linked as a reference but not yet integrated. The 3D model remains illustrative even in Public GIS mode; no depth measurements or mine surveys are used. Public records may be outdated or unavailable; acquisition suitability, contamination, ownership and legal boundaries require authoritative verification.

Data endpoints are linked in the app's Data sources dialog. ArcGIS map services require network access, and parcel querying requires cross-origin access from the provider. Service requests have timeouts and distinct error states. Public service availability depends on provider configuration.

## Next steps
Add verified soil survey polygons, site-specific subsurface surveys, feature pagination, environmental distance analysis, accessible parcel table, and server-side caching only after confirming source permissions. 
