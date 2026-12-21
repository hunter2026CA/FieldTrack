const fs = require('fs');
const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const css = html.match(/<style>([\s\S]*?)<\/style>/)?.[1] || '';
const tools = html.match(/<div class="ft-map-tools">([\s\S]*?)<\/div>/)?.[1] || '';
function assert(ok, message) { if (!ok) throw new Error(message); }
assert(/v14\.5\.23 • harvest photo viewer • harvest backup export • floating map controls • collapsible wind analysis • live GPS follow • drag-to-measure • free-data-first/.test(html), 'build label is not v14.5.23');
assert(/flex-direction\s*:\s*row/.test(css), 'map controls are not laid out horizontally');
assert(/left\s*:\s*64px/.test(css), 'controls do not leave room for the MapLibre zoom/compass controls');
assert(/right\s*:\s*10px/.test(css), 'controls are not stretched across the top-right map area');
assert(/env\(safe-area-inset-top\)/.test(css), 'iPhone safe-area inset is not respected');
assert(/\.ft-map-tools button\s*\{[^}]*flex\s*:\s*1 1 0/s.test(css), 'buttons do not share the horizontal row');
for (const id of ['quickLocate','quickCrown','quick3d']) assert(new RegExp(`id="${id}"`).test(tools), `missing ${id} control`);
assert(/\.ft-map-mode-status\s*\{[^}]*position\s*:\s*absolute/s.test(css), 'status text is not moved below the control row');
console.log('PASS: v14.5.23 horizontal top controls, iPhone safe area, reserved zoom-control space, and all three map actions');
