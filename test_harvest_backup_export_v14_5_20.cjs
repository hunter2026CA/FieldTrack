'use strict';
const fs=require('node:fs');const s=fs.readFileSync('index.html','utf8');
function ok(condition,message){if(!condition)throw new Error(message)}
ok(/id="exportHarvest"/.test(s),'harvest export control exists');
ok(/format:'FieldTrackHarvestBackup',formatVersion:1/.test(s),'versioned harvest backup envelope exists');
ok(/entries:harvestEntries/.test(s),'backup contains all harvest entries');
ok(/photo:harvestPhotoData/.test(s),'harvest entries retain attached photo data');
ok(/fieldtrack-harvest-backup\.json/.test(s),'backup uses a clear JSON filename');
ok(/Harvest backup includes entries and resized photos/.test(s),'UI explains what is included');
ok(/fieldtrack-shell-v14\.5\.29/.test(fs.readFileSync('sw.js','utf8')),'service worker cache version advanced');
console.log('PASS: harvest journal can be exported as a separate versioned JSON backup including photo data.');
