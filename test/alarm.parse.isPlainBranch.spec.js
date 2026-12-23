// Alarms by Inside Job. Each test here fails when one planted bug comes back.

'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('alarms: parse isPlainBranch', () => {
  it('should treat a branch that starts with an escaped star as plain', () => {
    // `\*` and `\*\*` overlap, so the extglob is risky and is not expanded
    assert(!isMatch('*', '+(\\*|\\*\\*)'));
    assert(!isMatch('***', '+(\\*|\\*\\*)'));
  });

  it('should not treat a branch of unescaped special characters as plain', () => {
    // `@` and `@@` are not plain, so they are not compared and it is expanded
    assert(isMatch('@', '+(@|@@)'));
    assert(isMatch('@@@', '+(@|@@)'));
  });

  it('should only skip the one character that follows a backslash', () => {
    // the second `@` in `\@@` is not escaped, so that branch is not plain and
    // the extglob is expanded
    assert(isMatch('@', '+(\\@|\\@@)'));
    assert(isMatch('@@@', '+(\\@|\\@@)'));
  });
});
