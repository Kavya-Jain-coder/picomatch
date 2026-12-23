// Alarms by Inside Job. Each test here fails when one planted bug comes back.

'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('alarms: parse parseRepeatedExtglob', () => {
  it('should keep reading a repeated extglob after an escaped character', () => {
    // the nested `+(...)` is seen past the `\\a`, so the extglob is risky and is not expanded
    assert(!isMatch('a', '+(+(\\a))'));
    assert(!isMatch('aa', '+(+(\\a))'));
  });

  it('should not close a repeated extglob on an escaped parenthesis', () => {
    // the `\\)` is a literal, so the nested `+(...)` ends the branch and the extglob is risky
    assert(!isMatch(')', '+(+(\\)))'));
    assert(!isMatch('))', '+(+(\\)))'));
  });

  it('should not close a repeated extglob on a parenthesis inside brackets', () => {
    // the `)` in `[)]` belongs to the class, so the nested `+(...)` ends the branch and the extglob is risky
    assert(!isMatch(')', '+(+([)]))'));
    assert(!isMatch('))', '+(+([)]))'));
  });

  it('should stay inside brackets until the closing bracket', () => {
    // the `)` follows an `a` in `[a)]` and still belongs to the class, so the extglob is risky
    assert(!isMatch('a', '+(+([a)]))'));
    assert(!isMatch('a)', '+(+([a)]))'));
  });

  it('should not count an unopened closing bracket against the next class', () => {
    // the first `]` is a literal, so the `)` in `[)]` belongs to the class and the extglob is risky
    assert(!isMatch('])', '+(+(][)]))'));
    assert(!isMatch('])])', '+(+(][)]))'));
  });
});
