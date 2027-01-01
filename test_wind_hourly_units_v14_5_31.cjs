const fs=require('fs'),assert=require('assert');
const s=fs.readFileSync('index.html','utf8');
assert(s.includes("Number(speed).toFixed(1)+' km/h'"),'selected-hour summary must use API km/h units');
assert(s.includes("kmh=hasForecastNumber(speed)?Number(speed).toFixed(1):'—'"),'hourly cards must show km/h without mph conversion');
assert(s.includes('<div>${kmh} km/h</div>'),'hourly card must label km/h');
assert(!s.includes("(speed*.621371).toFixed(1)+' mph'"),'old mph conversion must be removed');
assert(s.includes('v14.5.33'),'visible version must be updated');
console.log('PASS: hourly wind cards and selected-hour summary use km/h consistently with Open-Meteo request units.');
