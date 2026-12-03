const fs = require('fs');
const assert = require('assert');
const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
assert(/PLAN_NSPRD_WM84\/MapServer\/0/.test(html), 'must link directly to the official parcel layer metadata');
assert(/property polygons and a PID field/.test(html), 'must describe PID as a parcel attribute, not an owner name');
assert(/PID display is distinct from private owner-name lookup/.test(html), 'must distinguish parcel ID from personal ownership data');
console.log('PASS: PID metadata link and separation from owner-name data');
