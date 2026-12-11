import fs from 'node:fs';
import assert from 'node:assert/strict';

const data = JSON.parse(fs.readFileSync('data/hook-cross-reference-2026.json', 'utf8'));
assert.equal(data.count, 29, 'Expected 29 cross-reference items');
assert.equal(data.items.length, 29, 'Expected 29 items in array');

const csvLines = fs.readFileSync('data/hook-cross-reference-2026.csv', 'utf8').trim().split(/\r?\n/);
assert.equal(csvLines.length, 30, 'Expected header + 29 CSV rows');

for (const it of data.items) {
  assert.ok(it.konaSku && it.refCode, `Missing sku/ref for ${it.id}`);
  assert.ok(it.officialUrl.startsWith('https://www.konacn.com/products/'), `Bad URL: ${it.officialUrl}`);
}

const html = fs.readFileSync('docs/index.html', 'utf8');
assert.ok(html.includes('QB/T 2927.1-2025'), 'Missing QB/T 2927.1-2025');
assert.ok(!html.includes('GB/T 2927.1-2025'), 'Must not contain GB/T 2927.1-2025');
assert.ok(fs.existsSync('docs/app.js') && fs.existsSync('docs/styles.css'));

console.log('VALIDATION_PASS: 29/29 items, JSON/CSV parity, URLs & standards verified.');
