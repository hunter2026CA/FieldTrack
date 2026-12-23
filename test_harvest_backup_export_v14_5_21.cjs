'use strict';
const fs=require('node:fs');
const s=fs.readFileSync('index.html','utf8');
const sw=fs.readFileSync('sw.js','utf8');
function ok(condition,message){if(!condition)throw new Error(message)}
ok(/id="exportHarvest"/.test(s),'harvest export control exists');
ok(/navigator\.share\(\{files:\[file\]/.test(s),'supported browsers use native file sharing');
ok(/navigator\.canShare\(\{files:\[file\]\}\)/.test(s),'file-share capability is checked');
ok(/Choose Save to Files/.test(s),'share sheet tells iPhone users how to save');
ok(/window\.open\(url,'_blank'\)/.test(s),'iPhone fallback opens backup in a tab');
ok(/Allow pop-ups for FieldTrack/.test(s),'blocked popup gives actionable feedback');
ok(/a\.download=filename/.test(s),'desktop download fallback remains');
ok(/format:'FieldTrackHarvestBackup',formatVersion:1/.test(s),'existing versioned backup format remains');
ok(/entries:harvestEntries/.test(s),'backup includes saved harvest entries');
ok(/fieldtrack-shell-v14\.5\.27/.test(sw),'service worker cache version advanced');
console.log('PASS: harvest export supports native file sharing, iPhone fallback, and desktop download.');
