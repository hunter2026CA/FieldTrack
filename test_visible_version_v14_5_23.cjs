const fs=require('fs');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
if(!html.includes('Map-first prototype v14.5.29')) throw new Error('Header version is not v14.5.29');
if(!html.includes('title="FieldTrack version 14.5.29"')) throw new Error('Version badge is not v14.5.29');
if(html.includes('v14.5.22')||html.includes('14.5.22')) throw new Error('Stale v14.5.22 label remains');
if(!html.includes('id="roadsTrailsToggle"')) throw new Error('Roads & Trails toggle missing');
console.log('PASS: visible app header and badge show v14.5.29; Roads & Trails toggle is present.');
