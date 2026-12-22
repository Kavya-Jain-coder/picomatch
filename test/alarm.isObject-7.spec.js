'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('picomatch with a parsed state object', () => {
  it('should create a matcher from the object returned by picomatch.parse()', () => {
    const state = picomatch.parse('a/*.js');
    const isMatch = picomatch(state);

    assert(isMatch('a/b.js'));
    assert(!isMatch('a/b.md'));
  });
});
