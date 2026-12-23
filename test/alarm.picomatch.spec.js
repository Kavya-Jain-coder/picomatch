// Alarms by Inside Job. Each test here fails when one planted bug comes back.
'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('picomatch', () => {
  it('should expose scan() to split a pattern into its base and glob', () => {
    const { base, glob } = picomatch.scan('foo/*.js');

    assert.strictEqual(base, 'foo');
    assert.strictEqual(glob, '*.js');
  });
});
