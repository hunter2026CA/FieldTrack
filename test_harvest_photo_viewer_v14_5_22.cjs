'use strict';
const fs=require('node:fs');
const s=fs.readFileSync('index.html','utf8');
const sw=fs.readFileSync('sw.js','utf8');
function ok(condition,message){if(!condition)throw new Error(message)}
ok(/id="harvestPhotoViewer" role="dialog" aria-modal="true"/.test(s),'accessible full-screen photo viewer exists');
ok(/data-harvest-view/.test(s),'saved harvest thumbnails have a view action');
ok(/function openHarvestPhoto\(entryId\)/.test(s),'viewer opens the selected harvest entry photo');
ok(/function closeHarvestPhoto\(\)/.test(s),'viewer has a close handler');
ok(/e\.key==='Escape'/.test(s),'Escape closes the photo viewer');
ok(/viewer\.classList\.add\('is-open'\)/.test(s),'viewer is displayed when a photo is selected');
ok(/max-height:calc\(100dvh - 100px\)/.test(s),'full-size photo is contained within mobile viewport');
ok(/Tap to view photo/.test(s),'thumbnail tells users it can be opened');
ok(/entries:harvestEntries/.test(s),'photo remains part of harvest backup entries');
ok(/fieldtrack-shell-v14\.5\.29/.test(sw),'service worker cache version advanced');
console.log('PASS: harvest photos open in an accessible full-screen viewer and remain in backups.');
