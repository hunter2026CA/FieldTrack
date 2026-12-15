'use strict';
const fs=require('node:fs');
const html=fs.readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');
const checks=[
 ['version 14.5.22',/v14\.5\.22/.test(html)],
 ['only whitetail and moose controls',/id="rutDeerToggle"/.test(html)&&/id="rutMooseToggle"/.test(html)&&!/Mule Deer|Blacktail Deer|Elk/.test(html)],
 ['independent persistent toggles',/fieldtrack-rut-deer/.test(html)&&/fieldtrack-rut-moose/.test(html)],
 ['seasonal date logic',/function rutSeasonLabel/.test(html)&&/m>=9&&m<=10/.test(html)],
 ['regional deer reference geometry',/deer:\s*\[/.test(html)&&/Southwest Nova Scotia/.test(html)],
 ['officially identified mainland moose regions',/Tobeatic region/.test(html)&&/Chebucto Peninsula/.test(html)&&/Cobequid Mountains/.test(html)&&/Pictou–Antigonish Highlands/.test(html)&&/Eastern Shore \/ Guysborough/.test(html)],
 ['honest uncertainty and non-sighting disclaimer',/not sightings or density/.test(html)&&/Approximate regional seasonal reference only/.test(html)],
 ['mainland moose protection warning',/Mainland Nova Scotia moose are endangered and cannot be hunted/.test(html)],
 ['2D and 3D layer integration',/rutDeerLayer=makeRutLeafletLayer/.test(html)&&/ft-rut-deer-fill/.test(html)&&/ft-rut-moose-fill/.test(html)&&/pending\.has\('rut'\)/.test(html)],
 ['legend visibility hooks',/rutDeerLegend/.test(html)&&/rutMooseLegend/.test(html)]
];
let failed=0;for(const [name,ok] of checks){console.log(`${ok?'PASS':'FAIL'} ${name}`);if(!ok)failed++}console.log(`Rut-map checks: ${checks.length-failed}/${checks.length} passed.`);if(failed)process.exit(1);
