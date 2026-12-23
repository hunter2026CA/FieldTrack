'use strict';
const fs=require('node:fs');const assert=require('node:assert/strict');
const html=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');
assert.ok(html.includes('Map-first prototype v14.5.26'),'header version is v14.5.26');
assert.ok(html.includes('title="FieldTrack version 14.5.26"'),'version badge is v14.5.26');
assert.ok(html.includes('id="roadsTrailsToggle"'),'Roads & Trails toggle remains present');
console.log('PASS: visible app header and badge show v14.5.26; Roads & Trails toggle is present.');
