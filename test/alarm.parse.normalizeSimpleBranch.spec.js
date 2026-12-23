// Alarms by Inside Job. Each test here fails when one planted bug comes back.

'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('alarms: parse normalizeSimpleBranch', () => {
  it('should unwrap a simple @() branch before comparing branches', () => {
    // `@(a)` is the same as `a`, which overlaps with `aa`, so the extglob is
    // risky and is not expanded
    assert(!isMatch('a', '+(@(a)|aa)'));
    assert(!isMatch('aaa', '+(@(a)|aa)'));
  });
});
