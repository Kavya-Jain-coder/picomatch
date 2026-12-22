'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('picomatch.makeRe', () => {
  it('should throw when the pattern is an empty string', () => {
    assert.throws(() => makeRe(''), {
      name: 'TypeError',
      message: 'Expected a non-empty string'
    });
  });

  it('should flag the returned state when a fast path is used', () => {
    const regex = makeRe('*.js', {}, false, true);

    assert.strictEqual(regex.state.fastpaths, true);
    assert.strictEqual(regex.state.negated, false);
  });

  it('should use fast paths by default', () => {
    // the fast path allows an optional trailing slash, the full parser does not here
    assert(makeRe('*.js').test('a.js/'));
  });

  it('should not use fast paths when the fastpaths option is false', () => {
    const regex = makeRe('*.js', { fastpaths: false });

    assert(regex.test('a.js'));
    assert(!regex.test('a.js/'));
  });
});
