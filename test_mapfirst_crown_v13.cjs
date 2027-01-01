const fs = require('fs');
const assert = require('assert');
const html = fs.readFileSync('index.html', 'utf8');
const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
const checks = [
  ['map-first viewport shell', /main\{position:relative;display:block;flex:1;min-height:0;height:auto;padding-bottom:66px\}/],
  ['map fills the viewport', /#map\{position:absolute;inset:0;width:100%;height:100%;min-height:0;z-index:1\}/],
  ['five floating bottom map controls with central add-pin action', /class="ft-nav"[\s\S]*data-action="layers"[\s\S]*data-action="tools"[\s\S]*data-action="add"[\s\S]*data-action="wind"[\s\S]*data-action="locate"/],
  ['central add-pin control is visually emphasized', /data-action="add"[^>]*[\s\S]*background:#ffad24/],
  ['map tabs remain accessible through tools menu', /data-open-tab=\"harvest\"/],
  ['official Nova Scotia Crown Land service', /PLANCrownLandsWM84V1\/MapServer/],
  ['Crown Land toggle available from map and land panel', /id="toggleCrown"[\s\S]*id="quickCrown"[\s\S]*function toggleCrownLayer\(\)/],
  ['Crown toggle state is synchronized accessibly', /quickCrown'\)\.setAttribute\('aria-pressed',pressed\)/],
  ['official dataset attribution link', /data\.novascotia\.ca\/d\/sqec-gjbw/],
  ['device-local backup and restore controls', /id="exportData"[\s\S]*id="importData"[\s\S]*id="importFile"[\s\S]*id="dataStatus"/],
  ['backup and restore is included in Land tab', /land:\[[^\]]*'Map backup & restore'/],
  ['legacy group-sharing controls are removed', !/\b(groupName|shareNote|exportGroup|importGroup|shareStatus)\b/.test(html)],
  ['group chat is connected to authenticated accounts and shared trail-camera uploads remain excluded', /Hunter groups/.test(html) && /from\('group_messages'\)\.insert/.test(html) && /postgres_changes/.test(html) && !/shared trail.camera photo upload/i.test(html)]
];
for (const [name, test] of checks) {
  assert(test instanceof RegExp ? test.test(html) : test, name);
  console.log('PASS', name);
}
const missing = [...new Set([...html.matchAll(/\$\(['"]([^'"]+)['"]\)/g)].map(m => m[1]))].filter(id => !ids.has(id));
assert.deepStrictEqual(missing, [], `all literal $() lookups must have matching HTML elements; missing: ${missing.join(', ')}`);
console.log('PASS all literal DOM lookups resolve to existing HTML IDs');
const duplicates = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]).filter((id, i, all) => all.indexOf(id) !== i);
assert.deepStrictEqual(duplicates, [], `HTML IDs must be unique: ${duplicates.join(', ')}`);
console.log('PASS unique HTML IDs');
