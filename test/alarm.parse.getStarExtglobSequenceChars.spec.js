// Alarms by Inside Job. Each test here fails when one planted bug comes back.

'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('alarms: parse getStarExtglobSequenceChars', () => {
  it('should not reduce a star extglob with several branches to its first branch', () => {
    // `*(a|b)` is a nested extglob that is not one character, so the outer one stays literal
    assert(!isMatch('a', '+(*(a|b))'));
    assert(isMatch('+(*(a|b))', '+(*(a|b))'));
  });

  it('should not reduce a star extglob of a longer string to a character class', () => {
    // `*(ab)` is not one character, so the outer extglob stays literal
    assert(!isMatch('a', '+(*(ab))'));
    assert(isMatch('+(*(ab))', '+(*(ab))'));
  });

  it('should not treat an empty branch as a sequence of star extglobs', () => {
    // the empty `+()` is left alone, so the `.` before it stays a literal dot
    assert(isMatch('a.', 'a.+()'));
    assert(!isMatch('ab', 'a.+()'));
  });
});
