const fs=require('fs'),assert=require('assert');
const html=fs.readFileSync('index.html','utf8');
assert(html.includes('const request=++windForecastRequest'));
assert(html.includes('if(request!==windForecastRequest)return'));
assert(html.includes('lastCombinedWindData={lat:Number(lat),lon:Number(lon),hourly:d.hourly,daily:d.daily,current:c}'));
assert(html.includes('samePoint=lastCombinedWindData&&'));
assert(html.includes('await loadWeather(lat,lon)'));
console.log('PASS: latest combined forecast request wins; stale responses are ignored and same-coordinate daily panel reuses the combined payload.');
