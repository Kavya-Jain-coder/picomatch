// Alarms by Inside Job. Each test here fails when one planted bug comes back.

'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('alarms: parse analyzeRepeatedExtglob', () => {
  it('should not rewrite a star sequence mixed with a longer branch into a character class', () => {
    // `bc` cannot join a character class, so the risky extglob is matched literally
    assert(isMatch('+(*(a)|bc)', '+(*(a)|bc)'));
    assert(!isMatch('a', '+(*(a)|bc)'));
    assert(!isMatch('aaa', '+(*(a)|bc)'));
  });
});
