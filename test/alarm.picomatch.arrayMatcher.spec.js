// Alarms by Inside Job. Each test here fails when one planted bug comes back.
'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('picomatch array matcher', () => {
  it('should return false when none of the patterns match', () => {
    const isMatch = picomatch(['foo', 'bar']);
    assert.strictEqual(isMatch('baz'), false);
  });
});
