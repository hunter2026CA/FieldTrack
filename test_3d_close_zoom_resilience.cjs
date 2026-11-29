const fs = require('node:fs');
const assert = require('node:assert/strict');
const html = fs.readFileSync(new URL('./index.html', `file://${__filename}`), 'utf8');

// The 3D renderer must not allow zooming past the highest advertised imagery
// and label source level. The 2D map already uses the same zoom ceiling.
assert.match(html, /ft-imagery':\{type:'raster',[^\n]*maxzoom:19/);
assert.match(html, /ft-road-labels':\{type:'raster',[^\n]*maxzoom:19/);
assert.match(html, /ft-place-labels':\{type:'raster',[^\n]*maxzoom:19/);
assert.match(html, /minZoom:3,maxZoom:19/);

// Keep the mobile performance cap on elevation data. MapLibre reuses data at
// the source maxzoom above that level rather than requiring new DEM tiles.
assert.match(html, /'ft-dem':\{type:'raster-dem',[^\n]*maxzoom:12/);
assert.match(html, /maxTileCacheSize:40/);

// A failed DEM tile should warn but not destroy the satellite map, saved
// hunting overlays, or the user's ability to continue in 3D.
const errorHandler = html.match(/map3dMap\.on\('error',event=>\{([\s\S]*?)\}\);/);
assert.ok(errorHandler, 'MapLibre error handler must exist');
assert.match(errorHandler[1], /source==='ft-dem'/);
assert.match(errorHandler[1], /some elevation tiles are unavailable at this zoom/i);
assert.doesNotMatch(errorHandler[1], /setMapMode\('2d'\)/);
assert.match(html, /map3dMap\.on\('zoomend',[^]*?getZoom\(\)<=12/);

// Confirm all hunting overlays remain present in the same 3D style.
for (const layer of ['ft-pins-circles','ft-boundary-line','ft-track-line','ft-location-circle','ft-crown-layer']) {
  assert.ok(html.includes(`id:'${layer}'`), `missing 3D layer ${layer}`);
}

console.log('PASS: 3D zoom is capped to advertised imagery coverage; DEM gaps warn without forcing 2D or removing hunting overlays.');
