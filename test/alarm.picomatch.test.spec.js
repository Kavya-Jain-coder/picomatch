// Alarms by Inside Job. Each test here fails when one planted bug comes back.

'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('alarm: picomatch.test', () => {
  it('should not match an empty string, even when the regex does', () => {
    assert.deepStrictEqual(picomatch.test('', /^.*$/), { isMatch: false, output: '' });
  });

  it('should match when the formatted input is identical to the glob', () => {
    const format = str => str.replace(/^\.\//, '');
    const isMatch = picomatch('a/+(b)', { format });
    assert(isMatch('./a/+(b)'));
  });
});
