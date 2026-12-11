const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync(new URL('./index.html', `file://${__filename}`), 'utf8');
const inline = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map(m => m[1]).filter(s => s.trim()).join('\n');
const start = inline.indexOf("const mapLibreOverlayKeys=");
const end = inline.indexOf('\nfunction addMapLibreOverlaySources()', start);
assert.notEqual(start, -1, 'overlay scheduler must exist');
assert.notEqual(end, -1, 'overlay scheduler must end before MapLibre source creation');
const scheduler = inline.slice(start, end);
const ids = ['ft-pins','ft-boundary','ft-track','ft-location','ft-boundary-draft','ft-area-draft','ft-measured-area','ft-measure-line','ft-imported','ft-ownership'];
const calls = [];
const sources = Object.fromEntries(ids.map(id => [id, { setData(data) { calls.push({ id, data }); } }]));
let frameCallback = null;
let frameCount = 0;
const ctx = {
  mapMode: '3d', map3dReady: true,
  map3dMap: { getSource(id) { return sources[id]; } },
  requestAnimationFrame(callback) { frameCount++; frameCallback = callback; return frameCount; },
  pins: [{ id: 'p1', lat: 1, lng: 2 }], savedBoundary: [[1,2],[3,4],[5,6]],
  validBoundaryPoints: () => true,
  coordinatesFromPoints: points => points.map(p => Array.isArray(p) ? [p[1],p[0]] : [p.lng,p.lat]),
  splitTrackSegments: () => [[{lat:1,lng:2},{lat:2,lng:3}]],
  locationMarker: { getLatLng: () => ({ lat: 1, lng: 2 }) },
  boundaryPoints: [{lat:1,lng:2},{lat:2,lng:3}], areaPoints: [{lat:1,lng:2}],
  measuredAreaLayer: { toGeoJSON: () => ({type:'Feature',geometry:{type:'Polygon',coordinates:[]},properties:{}}) },
  measureLine: { toGeoJSON: () => ({type:'Feature',geometry:{type:'LineString',coordinates:[]},properties:{}}) },
  importedLayer: {}, ownershipLayer: {},
  featureCollectionFromLeaflet: () => ({type:'FeatureCollection',features:[]}),
  emptyFeatureCollection: () => ({type:'FeatureCollection',features:[]})
};
vm.createContext(ctx);
vm.runInContext(scheduler, ctx);

// Multiple GPS/route changes in one paint frame should be coalesced and only
// update their own GeoJSON sources, not all the unrelated map overlays.
ctx.syncMapLibreOverlays('location');
ctx.syncMapLibreOverlays('location');
ctx.syncMapLibreOverlays('track');
assert.equal(frameCount, 1, 'same-frame changes must schedule only one animation frame');
frameCallback();
assert.deepEqual(calls.map(c => c.id).sort(), ['ft-location','ft-track']);
calls.length = 0;

// A full sync on entry to 3D must still refresh every overlay source.
ctx.syncMapLibreOverlays();
assert.equal(frameCount, 2);
frameCallback();
assert.deepEqual(calls.map(c => c.id).sort(), ids.slice().sort());
calls.length = 0;

// Changes made in 2D stay queued and are caught up by the next full 3D sync.
ctx.mapMode = '2d';
ctx.syncMapLibreOverlays('pins');
assert.equal(frameCount, 2, 'hidden 3D renderer must not schedule work');
ctx.mapMode = '3d';
ctx.syncMapLibreOverlays();
assert.equal(frameCount, 3);
frameCallback();
assert.deepEqual(calls.map(c => c.id).sort(), ids.slice().sort());

// The live application must route high-frequency GPS and route changes to
// the narrow source-specific update paths.
assert.match(inline, /function updateGpsOverlay\([^]*?syncMapLibreOverlays\('location'\)/);
assert.match(inline, /function drawTrack\([^]*?syncMapLibreOverlays\('track'\)/);
assert.match(inline, /function drawPins\([^]*?syncMapLibreOverlays\('pins'\)/);
assert.match(inline, /function renderBoundary\([^]*?syncMapLibreOverlays\('boundary'\)/);
assert.match(inline, /function refreshBoundaryPreview\([^]*?syncMapLibreOverlays\('boundary-draft'\)/);
assert.match(inline, /function refreshAreaPreview\([^]*?syncMapLibreOverlays\('area-draft'\)/);
assert.match(inline, /syncMapLibreOverlays\('measured-area'\)/);
assert.match(inline, /syncMapLibreOverlays\('measure-line'\)/);
assert.match(inline, /syncMapLibreOverlays\('imported'\)/);
assert.match(inline, /syncMapLibreOverlays\('ownership'\)/);
assert.match(html, /Map-first prototype v14\.5\.11/);
console.log('PASS: MapLibre overlay updates are animation-frame batched, source-specific, preserve full 3D handoff sync, and retain dirty changes made in 2D.');
