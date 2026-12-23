// Alarms by Inside Job. Each test here fails when one planted bug comes back.
'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('alarm: parse', () => {
  it('should replace redundant star patterns before parsing', () => {
    assert.strictEqual(picomatch.parse('***').output, picomatch.parse('*').output);
    assert.strictEqual(picomatch.parse('**/**').output, picomatch.parse('**').output);
    assert.strictEqual(picomatch.parse('**/**/**').output, picomatch.parse('**').output);
  });

  it('should accept a pattern whose length equals maxLength', () => {
    assert.doesNotThrow(() => picomatch.parse('abc', { maxLength: 3 }));
    assert.throws(() => picomatch.parse('abcd', { maxLength: 3 }), /exceeds maximum allowed length/);
  });

  it('should report the dot option on the parsed state', () => {
    assert.strictEqual(picomatch.parse('a').dot, false);
    assert.strictEqual(picomatch.parse('a', { dot: false }).dot, false);
    assert.strictEqual(picomatch.parse('a', { dot: true }).dot, true);
  });
});
