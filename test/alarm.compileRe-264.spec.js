'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('picomatch.compileRe returnState', () => {
  it('should not add state to the regex unless requested', () => {
    const state = picomatch.parse('a*');

    assert.strictEqual(picomatch.compileRe(state).state, undefined);
    assert.strictEqual(picomatch.compileRe(state, {}).state, undefined);
    assert.strictEqual(picomatch.compileRe(state, {}, false).state, undefined);
  });
});
