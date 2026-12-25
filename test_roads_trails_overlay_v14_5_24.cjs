'use strict';
const fs=require('node:fs');const assert=require('node:assert/strict');
const html=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');
assert.ok(html.includes('https://overpass.private.coffee/api/interpreter'),'use the documented community Overpass instance that explicitly permits project use');
assert.ok(!html.includes('https://overpass-api.de/api/interpreter'),'do not use the overloaded FOSSGIS instance for interactive read-only app requests');
assert.ok(html.includes('© OpenStreetMap contributors'),'preserve OSM attribution');
assert.ok(html.includes('Roads & Trails data unavailable from both services right now'),'keep a visible failure state when both data services cannot be reached');
assert.ok(html.includes('Roads & Trails overlay is off.'),'keep a visible disabled state');
console.log('PASS: Roads & Trails endpoint, attribution and failure/disabled states verified.');
