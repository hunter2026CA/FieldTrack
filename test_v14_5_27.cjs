const fs=require('fs'),assert=require('assert');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
assert(html.includes('v14.5.33'));
assert(html.includes("const names=['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW']"));
assert(html.includes("const directionText=hasForecastNumber(direction)?windDirectionLabel(direction):'direction unavailable'"));
assert(html.includes('${windDirectionLabel(dir)}'));
assert(!html.includes("Math.round(dir)+'°'"));
assert(html.includes('overpass.private.coffee/api/interpreter'));
console.log('v14.5.33 checks passed: version label, 16-point compass conversion, hourly cards and selected-hour summary, existing trail service retained.');
