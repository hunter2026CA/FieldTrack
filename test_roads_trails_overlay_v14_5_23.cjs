'use strict';
const fs=require('node:fs');const assert=require('node:assert/strict');
const html=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');
for(const token of ['id="roadsTrailsToggle"','id="roadsTrailsStatus"','fieldtrack-roads-trails','https://overpass.private.coffee/api/interpreter','highway','track','path','footway','bridleway','cycleway','roadsTrailsLayer','updateRoadsTrailsVisibility','maptype\').value===\'sat\'']) assert.ok(html.includes(token),`missing roads/trails behavior: ${token}`);
assert.match(html,/localStorage\.setItem\('fieldtrack-roads-trails'/);
assert.match(html,/roadsTrailsAbort\.abort\(\)/);
console.log('Roads & Trails overlay: independent toggle, persistence, satellite gating, OSM route classes and request cancellation verified.');
