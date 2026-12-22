'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('picomatch.matchBase', () => {
  it('should match the basename when no options are given', () => {
    assert(picomatch.matchBase('a/b.js', '*.js'));
  });

  it('should not treat backslashes as separators unless windows is enabled', () => {
    assert(!picomatch.matchBase('a\\b', 'b', {}));
    assert(!picomatch.matchBase('a\\b', 'b', { windows: false }));
    assert(picomatch.matchBase('a\\b', 'b', { windows: true }));
  });
});
