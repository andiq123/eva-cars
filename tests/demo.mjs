import test from 'node:test';
import assert from 'node:assert/strict';
import { catalog, initial, product } from '../components/model.mjs';
import { change, years, total } from '../components/shop.mjs';
test('All 66 variants offer only their catalog years', () => {
  let count = 0,
    s = initial();
  for (const [make, variants] of Object.entries(catalog)) {
    s = change(s, 'make', make);
    variants.forEach(([, start, end], i) => {
      s = change(s, 'model', i);
      assert.ok(years(s).includes(s.year));
      assert.equal(years(s).at(-1), start);
      assert.equal(years(s)[0], end || 2026);
      count++;
    });
  }
  assert.equal(count, 66);
});
test('Model 3 quote and removal of rear emblems', () => {
  let s = { ...initial(), full: 0 };
  assert.equal(total(s), 750);
  s.pad = 1;
  assert.equal(total(s), 1020);
  s.full = 1;
  assert.equal(total(s), 1470);
  s.pad = 2;
  s.logos = [0];
  s.boot = true;
  assert.equal(total(s), 2370);
  s.logos.push(2);
  assert.deepEqual(change(s, 'full', 0).logos, [0]);
});
test('Each view shows only the accessories on its mats', () => {
  const s = { ...initial(), pad: 1, boot: true, logos: [0, 1, 2, 3] };
  const expected = [[0, 1, 2, 3], [0], [], [0, 1, 2, 3], [2, 3]];
  expected.forEach((zones, view) => {
    const svg = product(s, view);
    assert.deepEqual(
      Array.from(svg.matchAll(/data-zone="(\d)"/g), (match) => +match[1]),
      zones,
    );
    assert.equal(svg.includes('heel-pad'), zones.includes(0));
  });
  const frontOnly = change(s, 'full', 0);
  assert.equal(total(s) - total(frontOnly), 450 + 2 * 70);
  assert.doesNotMatch(product(frontOnly, 3), /data-zone="[23]"/);
});
test('Trunk copies the initial design and retains its own customization', () => {
  const s = change({ ...initial(), base: 4, edge: 15 }, 'boot', true);
  assert.deepEqual([s.bb, s.be], [4, 15]);
  const saved = change(change(s, 'be', 11), 'boot', false);
  assert.equal(change(saved, 'boot', true).be, 11);
});
test('Trunk follows the cabin until customized and is charged only once', () => {
  for (const full of [0, 1]) {
    const cabin = { ...initial(), full };
    let s = change(cabin, 'boot', true);
    s = change(change(s, 'base', 4), 'edge', 11);
    assert.deepEqual([s.bb, s.be], [4, 11]);
    assert.equal(total(s), total(cabin) + 800);
    s = change(change(s, 'bb', 1), 'base', 7);
    assert.equal(s.bb, 1);
    s = change(s, 'saved', false);
    assert.equal(s.bb, 7);
    assert.equal(total(change(s, 'boot', false)), total(cabin));
  }
});
