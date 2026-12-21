#!/usr/bin/env node
'use strict';
// Run from the project root: node run-tests.cjs
// A few legacy checks resolve index.html relative to tests/, while newer
// checks resolve it from the project root. Keep the test mirror in sync.
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const root = __dirname;
const testsDir = path.join(root, 'tests');
const source = path.join(root, 'index.html');
const mirror = path.join(testsDir, 'index.html');
if (!fs.existsSync(source)) throw new Error('Missing root index.html');
if (!fs.existsSync(testsDir)) throw new Error('Missing tests/ directory');
fs.copyFileSync(source, mirror);
const files = fs.readdirSync(testsDir).filter(f => f.endsWith('.cjs')).sort();
let passed = 0;
for (const file of files) {
  const result = spawnSync(process.execPath, [path.join(testsDir, file)], {
    cwd: root, encoding: 'utf8'
  });
  if (result.status !== 0) {
    process.stderr.write(`FAIL ${file}\n${result.stdout || ''}${result.stderr || ''}`);
    process.exitCode = 1;
  } else {
    passed++;
    process.stdout.write(`PASS ${file}: ${(result.stdout || '').trim().split('\n').at(-1)}\n`);
  }
}
process.stdout.write(`\nFieldTrack checks: ${passed}/${files.length} passed.\n`);
if (passed !== files.length) process.exitCode = 1;

require('./tests/test_visible_version_v14_5_23.cjs');
