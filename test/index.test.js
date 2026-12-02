const { test } = require('node:test');
const assert = require('node:assert/strict');
const { browsersFor, supportsNode } = require('../src');

test('a fixed query selects that browser', () => {
  assert.deepEqual(browsersFor('chrome 100'), ['chrome 100']);
  assert.deepEqual(browsersFor('firefox 90, chrome 100'), ['chrome 100', 'firefox 90']);
});

test('a node version is known', () => {
  assert.equal(supportsNode('16.0.0'), true);
});
