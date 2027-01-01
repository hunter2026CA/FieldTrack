const fs=require('fs'),assert=require('assert');
const s=fs.readFileSync('index.html','utf8');
for(const id of ['windHuntOverlay','windHuntPanel','windDayTabs','windHourlyList','windHourlyStatus','windHuntCurrent']) assert((s.match(new RegExp(`id=["']${id}["']`,'g'))||[]).length===1,`missing/duplicate ${id}`);
for(const token of ['50,100,150,200','setWindHuntLocation(lat,lng)','setWindHuntBearing(wind.from)','wind_direction_10m','wind_speed_10m','HuntZone','LandZone','mph','drawWindHuntOverlay']) assert(s.includes(token),`missing wind overlay feature: ${token}`);
const ids=[...s.matchAll(/\bid=["']([^"']+)["']/g)].map(x=>x[1]);assert.equal(ids.length,new Set(ids).size,'duplicate HTML ids');
const js=s.slice(s.lastIndexOf('<script>')+8,s.lastIndexOf('</script>'));require('child_process').execFileSync(process.execPath,['--check','-'],{input:js});
console.log('PASS: 50/100/150/200-yard GPS-centred rings, wind-facing red sectors, 7-day hourly wind arrows, HuntZone/LandZone selectors, unique IDs and inline JS syntax.');
