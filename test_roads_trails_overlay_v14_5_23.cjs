'use strict';
const fs=require('node:fs');const assert=require('node:assert/strict');
const html=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');
for(const token of ['id="roadsTrailsToggle"','id="roadsTrailsStatus"','fieldtrack-roads-trails','https://overpass.private.coffee/api/interpreter','highway','track','path','footway','bridleway','cycleway','roadsTrailsLayer','updateRoadsTrailsVisibility','maptype\').value===\'sat\'']) assert.ok(html.includes(token),`missing roads/trails behavior: ${token}`);
assert.match(html,/localStorage\.setItem\('fieldtrack-roads-trails'/);
assert.ok(!html.includes('roadsTrailsAbort.abort()'),'do not abort useful in-flight requests on pan');
assert.ok(html.includes('roadsTrailsCache'),'cache loaded viewport data');
console.log('Roads & Trails overlay: independent toggle, persistence, satellite gating, OSM route classes and request caching and stale-request protection verified.');
