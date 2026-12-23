// Alarms by Inside Job. Each test here fails when one planted bug comes back.
'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('alarms: parse negate', () => {
  it('should count a "!" before "(?" as part of the leading negation', () => {
    assert(isMatch('a', '!!(?:a)'));
    assert(!isMatch('b', '!!(?:a)'));
  });

  it('should keep dotfiles out of a star after three leading "!"', () => {
    assert(isMatch('.a', '!!!*'));
    assert(!isMatch('a', '!!!*'));
  });
});
