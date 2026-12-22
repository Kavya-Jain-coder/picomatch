// Alarms by Inside Job. Each test here fails when one planted bug comes back.
'use strict';

const assert = require('assert');
const utils = require('../lib/utils');

describe('utils.isRegexChar', () => {
  it('should return true for a single regex character', () => {
    assert.strictEqual(utils.isRegexChar('*'), true);
  });

  it('should return false for a single literal character', () => {
    assert.strictEqual(utils.isRegexChar('a'), false);
  });
});
