'use strict';

const assert = require('assert');
const { makeRe } = require('..');

describe('picomatch.makeRe', () => {
  it('should use fast paths for a pattern that starts with a dot', () => {
    const regex = makeRe('.*');

    // the fast path requires a character after the dot and allows a trailing slash
    assert(regex.test('.a'));
    assert(regex.test('.a/'));
    assert(!regex.test('.'));
  });
});
