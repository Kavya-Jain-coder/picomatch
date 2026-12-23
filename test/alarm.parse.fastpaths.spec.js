// Alarms by Inside Job. Each test here fails when one planted bug comes back.
'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('alarm: parse.fastpaths', () => {
  it('should enforce a custom maxLength on fast path patterns', () => {
    assert.throws(() => picomatch.makeRe('*.js', { maxLength: 3 }), /exceeds maximum allowed length: 3/);
  });

  it('should accept a fast path pattern whose length equals maxLength', () => {
    assert(picomatch.makeRe('*.js', { maxLength: 4 }).test('a.js'));
  });

  it('should treat redundant stars like a single star on the fast path', () => {
    const regex = picomatch.makeRe('***', { bash: true, capture: true });
    assert.deepStrictEqual(Array.from(regex.exec('a')), ['a', 'a']);
  });

  it('should capture a fast path globstar only when the capture option is enabled', () => {
    const captured = picomatch.makeRe('**', { capture: true });
    assert.deepStrictEqual(Array.from(captured.exec('a/b')), ['a/b', 'a/b']);

    const uncaptured = picomatch.makeRe('**');
    assert.deepStrictEqual(Array.from(uncaptured.exec('a/b')), ['a/b']);
  });
});
