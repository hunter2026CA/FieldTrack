'use strict';
const fs=require('node:fs');const assert=require('node:assert/strict');
const html=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');
assert.ok(html.includes('© OpenStreetMap contributors'),'preserve OSM attribution');
assert.ok(html.includes('Roads & Trails could not load'),'keep a visible failure state');
assert.ok(html.includes('Roads & Trails overlay is off.'),'keep a visible disabled state');
assert.ok(html.includes('fieldtrack-roads-trails-cache-v3'),'cache successful map data');
assert.ok(html.includes('const radius=z<7?.35:z<9?.6:z<11?1.0:null'),'load data at regional and close zooms');
console.log('PASS: OSM attribution, visible failure/disabled states, regional zoom support and cache verified.');
