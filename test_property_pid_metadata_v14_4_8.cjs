'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const html=fs.readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');
assert(!/property lines \+ PID|PID labels|Parcel Identification Number/.test(html),'paid/restricted parcel PID upsell must not appear in app UI');
assert(/free-data-first/.test(html),'app must communicate free-data-first direction in build label');
console.log('PASS: no restricted parcel/PID upsell remains in the app UI');
