const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync(new URL('./index.html', `file://${__filename}`), 'utf8');
const inline = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map(m => m[1]).filter(s => s.trim()).join('\n');

// Exercise the actual elevation decoder and band classifier from the app.
const decoder = inline.match(/function terrariumElevation\([^]*?\n\}/);
const classifier = inline.match(/function elevationBandColor\([^]*?\n\}/);
assert.ok(decoder, 'Terrarium decoder must exist');
assert.ok(classifier, 'elevation band classifier must exist');
const helpers = {};
vm.runInNewContext(`${decoder[0]}\n${classifier[0]}`, helpers);
assert.equal(helpers.terrariumElevation(128, 0, 0), 0, 'Terrarium zero-metre sample must decode to 0 m');
assert.equal(helpers.terrariumElevation(128, 50, 0), 50, 'Terrarium 50-metre sample must decode to 50 m');
assert.deepEqual(Array.from(helpers.elevationBandColor(49.99)), [40, 120, 200], 'below 50 m must be blue');
assert.deepEqual(Array.from(helpers.elevationBandColor(50)), [54, 166, 107], '50 m must start the green band');
assert.deepEqual(Array.from(helpers.elevationBandColor(100)), [229, 207, 54], '100 m must start the yellow band');
assert.deepEqual(Array.from(helpers.elevationBandColor(150)), [239, 139, 44], '150 m must start the orange band');
assert.deepEqual(Array.from(helpers.elevationBandColor(200)), [217, 54, 54], '200 m must start the red highest band');

const bands = [
  ['blue', '0–50 m', '#2878c8'],
  ['green', '50–100 m', '#36a66b'],
  ['yellow', '100–150 m', '#e5cf36'],
  ['orange', '150–200 m', '#ef8b2c'],
  ['red', '200 m+', '#d93636']
];
for (const [colour, range, hex] of bands) {
  assert.ok(html.includes(range), `main map legend must include ${range}`);
  assert.ok(html.includes(`legend-swatch elevation-${colour}`), `main map legend must include the ${colour} swatch`);
  assert.ok(html.includes(`background:${hex}`), `${colour} legend swatch must match rendered band colour ${hex}`);
}

assert.match(html, /<option value="topo">Elevation colour bands<\/option>/, 'selector must clearly say elevation colour bands, not contour circles');
assert.match(html, /id="elevationLegendGroup"[^>]*hidden/, 'elevation key should be hidden unless its overlay is active');
assert.match(html, /id="elevationBandStatus"[^>]*role="status"[^>]*aria-live="polite"/, 'tile status must be announced accessibly');
assert.match(html, /options:\{tileSize:256,opacity:\.92[^}]*zIndex:210\}/, 'colour overlay must use a strong visible opacity and sit above the road tiles');
assert.match(html, /out\.data\[o\+3\]=220/, 'colour bands must be substantially more opaque than the first candidate');
assert.match(html, /elevationTileCache\.get\(key\)===pending\)elevationTileCache\.delete\(key\)/, 'failed tile requests must be evicted so a retry can succeed');
assert.match(html, /elevationBandLayer\.on\('tileerror'/, 'failed tile requests must be reported in the UI');
assert.match(html, /Elevation colours loaded for this view/, 'successful tile loading must be reported in the UI');
const layerUpdater = inline.match(/function updateElevationBandLayer\(\)[\s\S]*?\n\}/);
assert.ok(layerUpdater, 'single elevation layer updater must exist');
assert.match(layerUpdater[0], /elevationBandLayer\.addTo\(map\)/, 'choosing elevation colours must add the overlay');
assert.match(layerUpdater[0], /elevationLegendGroup'\)\.hidden=false/, 'choosing elevation colours must show the main map legend');
assert.match(html, /\$\('maptype'\)\.addEventListener\('change',\(\)=>\{updateElevationBandLayer\(\);updateSatelliteLabels\(\)\}\)/, 'map selector must call the single layer updater');
assert.match(html, /elevationMarker=L\.circleMarker\(\[lat,lon\]/, 'map tap must drop a visible elevation marker');
assert.match(html, /estimated ground elevation/, 'selected point must show its estimated elevation');
assert.match(html, /if\(request!==elevationRequest\)return/, 'stale elevation responses must be ignored');
assert.doesNotMatch(html, /Topographic contours/, 'old contour-circle selector label must be removed');

const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
assert.equal(ids.length, new Set(ids).size, 'all HTML IDs must be unique');
const lookups = [...html.matchAll(/\$\('([^']+)'\)/g)].map(m => m[1]);
for (const id of new Set(lookups)) assert.ok(ids.includes(id), `DOM lookup #${id} must exist`);
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert.equal(scripts.length, 1, 'expected one inline application script');
assert.doesNotThrow(() => new Function(scripts[0][1]), 'inline application script must compile');
console.log('PASS: Terrarium decoding and five elevation thresholds; matching main-map legend colours/ranges; stronger visible overlay; tile failure/retry status; selector wiring; tap marker/elevation readout; unique IDs and inline syntax.');
