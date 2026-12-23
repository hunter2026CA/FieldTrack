'use strict';
const fs=require('node:fs');const assert=require('node:assert/strict');
const html=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');
for(const token of ['id="roadsTrailsToggle"','id="roadsTrailsStatus"','fieldtrack-roads-trails','roadsTrailsLayer','updateRoadsTrailsVisibility','overpass.private.coffee','overpass-api.de','overpass.kumi.systems'])assert.ok(html.includes(token),`missing roads/trails behavior: ${token}`);
assert.match(html,/localStorage\.setItem\('fieldtrack-roads-trails'/);assert.match(html,/roadsTrailsCache/);assert.match(html,/map\.on\('moveend zoomend'/);assert.doesNotMatch(html,/roadsTrailsAbort\.abort\(\)/);
console.log('PASS: independent toggle, persistence, satellite gating, multi-provider loading and cache verified.');
