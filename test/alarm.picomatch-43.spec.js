'use strict';

const assert = require('assert');
const picomatch = require('../posix');

describe('picomatch/posix returnState', () => {
  it('should not expose state on the matcher unless requested', () => {
    assert.strictEqual(picomatch('a*').state, undefined);
    assert.strictEqual(picomatch('a*', {}).state, undefined);
  });
});
