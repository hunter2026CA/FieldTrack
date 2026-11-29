const fs = require('fs');
const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const checks = [
  ['Terrarium terrain tile source', /elevation-tiles-prod\/terrarium/],
  ['Terrarium RGB decoding', /pixels\.data\[i\]\*256\+pixels\.data\[i\+1\]\+pixels\.data\[i\+2\]\/256-32768/],
  ['Five ordered elevation color bands', /elev<50[\s\S]*elev<100[\s\S]*elev<150[\s\S]*elev<200/],
  ['Color legend for low-to-high elevations', /Elevation bands \(metres\)[\s\S]*200 m\+ · highest/],
  ['Topographic selection enables color layer', /e\.target\.value==='topo'[\s\S]*elevationBandLayer\.addTo\(map\)/],
  ['Map tap drops a visible elevation marker', /elevationMarker=L\.circleMarker\(\[lat,lon\]/],
  ['Selected point displays estimated elevation', /estimated ground elevation/],
  ['Stale elevation responses are ignored', /if\(request!==elevationRequest\)return/]
];
let failed = 0;
for (const [name, pattern] of checks) {
  const ok = pattern.test(html);
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`);
  if (!ok) failed++;
}
if (failed) process.exit(1);
console.log(`${checks.length} elevation regression checks passed`);
