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

  it('should only flag the parsed state as a globstar when the pattern has one', () => {
    assert.strictEqual(picomatch.parse('a').globstar, false);
    assert.strictEqual(picomatch.parse('a/*').globstar, false);
    assert.strictEqual(picomatch.parse('a/**').globstar, true);
  });

  it('should strip a leading ./ from the pattern before parsing', () => {
    const state = picomatch.parse('./a/*.js');
    assert.strictEqual(state.prefix, './');
    assert.strictEqual(state.output, picomatch.parse('a/*.js').output);
    assert.strictEqual(picomatch.isMatch('a/b.js', './a/*.js'), true);
  });
});
