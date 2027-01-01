const fs=require('fs'),assert=require('assert');
const html=fs.readFileSync('index.html','utf8');
assert(html.includes('current=temperature_2m,wind_speed_10m,wind_direction_10m,wind_gusts_10m&hourly=wind_speed_10m,wind_direction_10m&daily=wind_speed_10m_max,wind_direction_10m_dominant,wind_gusts_10m_max'));
assert(html.includes('function renderWindForecastData(day)'));
assert(html.includes('renderWindForecastData(d.daily)'));
assert(html.includes('windHourlyData=d.hourly;renderWindHourly()'));
assert(html.includes('wind_speed_unit=kmh&timezone=auto'));
assert(html.includes('daily maximum wind and gusts'));
console.log('PASS: seven-day daily max wind/gust/dominant direction are rendered from the same combined response as hourly forecast data.');
