// Alarms by Inside Job. Each test here fails when one planted bug comes back.

'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('alarm: picomatch.toRegex', () => {
  it('should throw on an invalid regex source when debug is true', () => {
    assert.throws(() => picomatch.toRegex('(', { debug: true }), SyntaxError);
  });
});
