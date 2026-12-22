'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('picomatch capture with input equal to the glob', () => {
  it('should return capture groups when the input is the same string as the glob', () => {
    const isMatch = picomatch('a/*', { capture: true });
    const result = isMatch('a/*', true);

    assert.strictEqual(result.isMatch, true);
    assert(Array.isArray(result.match));
    assert.strictEqual(result.match[1], '*');
  });
});
