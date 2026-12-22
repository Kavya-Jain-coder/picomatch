// Alarms by Inside Job. Each test here fails when one planted bug comes back.

'use strict';

const assert = require('assert');
const utils = require('../lib/utils');

describe('utils.wrapOutput', () => {
  it('should not add a start anchor when contains is true', () => {
    const regex = new RegExp(utils.wrapOutput('abc', {}, { contains: true }));
    assert.strictEqual(regex.test('xxabc'), true);
  });

  it('should not add an end anchor when contains is true', () => {
    const regex = new RegExp(utils.wrapOutput('abc', {}, { contains: true }));
    assert.strictEqual(regex.test('abcxx'), true);
  });

  it('should invert the match when the state is negated', () => {
    const regex = new RegExp(utils.wrapOutput('abc', { negated: true }));
    assert.strictEqual(regex.test('abc'), false);
    assert.strictEqual(regex.test('xyz'), true);
  });
});
