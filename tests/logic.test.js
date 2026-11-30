'use strict';
const assert = require('node:assert/strict');
const test = require('node:test');
const { parseRequestCount, distribute, percentage } = require('../logic.js');

test('accepts 1 and 100 requests', () => {
  assert.equal(parseRequestCount('1'), 1);
  assert.equal(parseRequestCount('100'), 100);
  assert.equal(parseRequestCount(' 10 '), 10);
});
test('rejects empty, negative, fractional and over-limit inputs', () => {
  for (const value of ['', ' ', '-1', '1.5', '101', '0', 'abc', '1e2', '999999999999999999']) {
    assert.equal(parseRequestCount(value), null, value);
  }
});
test('ten requests split evenly', () => {
  assert.deepEqual(distribute(0, 0, 10), { countA: 5, countB: 5 });
});
test('odd request goes to A first and rotation continues', () => {
  assert.deepEqual(distribute(0, 0, 1), { countA: 1, countB: 0 });
  assert.deepEqual(distribute(1, 0, 1), { countA: 1, countB: 1 });
});
test('three requests after one maintain alternating distribution', () => {
  assert.deepEqual(distribute(1, 0, 3), { countA: 2, countB: 2 });
});
test('reject invalid internal parameters', () => {
  assert.throws(() => distribute(-1, 0, 10), RangeError);
  assert.throws(() => distribute(0, 0, 101), RangeError);
});
test('percentage reports empty and full values', () => {
  assert.equal(percentage(0, 0), 0);
  assert.equal(percentage(1, 2), 50);
  assert.equal(percentage(2, 2), 100);
});
