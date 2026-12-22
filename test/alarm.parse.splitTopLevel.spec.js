// Alarms by Inside Job. Each test here fails when one planted bug comes back.

'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('alarms: parse splitTopLevel', () => {
  it('should split a repeated extglob body that starts with a pipe', () => {
    // the empty first branch makes the extglob risky, so it is not expanded
    assert(!isMatch('a', '+(|a)'));
    assert(!isMatch('aa', '+(|a)'));
  });

  it('should keep an escaped character and split at the pipe after it', () => {
    // `\\a` overlaps with `aa`, so the extglob is risky and is not expanded
    assert(!isMatch('a', '+(\\a|aa)'));
    assert(!isMatch('aaa', '+(\\a|aa)'));
  });

  it('should keep the characters before an escape in the same branch', () => {
    // the branches are `ba` and `a`, which do not overlap, so it is expanded
    assert(isMatch('a', '+(b\\a|a)'));
    assert(isMatch('baa', '+(b\\a|a)'));
  });

  it('should not split at an escaped pipe', () => {
    // the branches are `a\|` and `b`, neither is empty, so it is expanded
    assert(isMatch('a|', '+(a\\||b)'));
    assert(isMatch('a|b', '+(a\\||b)'));
  });

  it('should keep the backslash of an escaped star in a branch', () => {
    // `\*` is a literal star, not a wildcard branch, so it is expanded
    assert(isMatch('**', '+(\\*|a)'));
    assert(isMatch('*a', '+(\\*|a)'));
  });

  it('should not split at a pipe inside double quotes', () => {
    // the quoted body is a single literal branch, so it is expanded
    assert(isMatch('a||b', '+("a||b")'));
    assert(isMatch('a||ba||b', '+("a||b")'));
  });
  it('should split at a pipe after a closed double quote', () => {
    // `a` overlaps with `aa`, so the extglob is risky and is not expanded
    assert(!isMatch('a', '+("b"|a|aa)'));
    assert(!isMatch('aaa', '+("b"|a|aa)'));
  });
});
