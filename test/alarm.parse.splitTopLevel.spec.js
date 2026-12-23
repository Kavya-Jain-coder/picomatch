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

  it('should keep the double quotes of a quoted branch', () => {
    // `"a"` and `a` are not seen as overlapping, so the extglob is expanded
    assert(isMatch('a', '+("a"|a)'));
    assert(isMatch('aa', '+("a"|a)'));
  });

  it('should keep the characters before a closing double quote', () => {
    // the branches `"b"` and `"c"` differ, so the extglob is expanded
    assert(isMatch('b', '+("b"|"c")'));
    assert(isMatch('bcb', '+("b"|"c")'));
  });

  it('should keep each double quote only once in a branch', () => {
    // the paren stays quoted, so the nested extglob makes the pattern risky
    assert(!isMatch('(', '+(+("(")|b)'));
    assert(!isMatch('b', '+(+("(")|b)'));
  });

  it('should not split at a pipe inside brackets', () => {
    // the body is a single character class, so it is expanded
    assert(isMatch('a*', '+([a|*|b])'));
    assert(isMatch('b|a', '+([a|*|b])'));
  });

  it('should split at a pipe after a closed bracket', () => {
    // `a` overlaps with `aa`, so the extglob is risky and is not expanded
    assert(!isMatch('a', '+([b]|a|aa)'));
    assert(!isMatch('aaa', '+([b]|a|aa)'));
  });

  it('should split at a pipe after an unopened closing bracket', () => {
    // `a` overlaps with `aa`, so the extglob is risky and is not expanded
    assert(!isMatch('a', '+(]|a|aa)'));
    assert(!isMatch('aaa', '+(]|a|aa)'));
  });

  it('should not split at a pipe inside parentheses', () => {
    // the body is a single nested group, so it is expanded
    assert(isMatch('a', '+(@(b|a|aa|c))'));
    assert(isMatch('aaa', '+(@(b|a|aa|c))'));
  });

  it('should split at a pipe after an unmatched closing parenthesis', () => {
    // `[])` ends the bracket early for the splitter, leaving `)` unmatched;
    // `a` overlaps with `aa`, so the extglob is risky and is not expanded
    assert(!isMatch('a', '+([])]|a|aa)'));
    assert(!isMatch('aaa', '+([])]|a|aa)'));
  });
});
