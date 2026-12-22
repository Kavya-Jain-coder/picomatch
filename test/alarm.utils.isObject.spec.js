// Alarms by Inside Job. Each test here fails when one planted bug comes back.
'use strict';

const assert = require('assert');
const utils = require('../lib/utils');

describe('utils.isObject', () => {
  it('should return true for a plain object', () => {
    assert.strictEqual(utils.isObject({}), true);
  });

  it('should return false for a string', () => {
    assert.strictEqual(utils.isObject('a'), false);
  });
});
