// Alarms by Inside Job. Each test here fails when one planted bug comes back.

'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('alarms: parse hasRepeatedCharPrefixOverlap', () => {
  it('should expand when a longer mixed branch starts with a single-character branch', () => {
    // `ab` is not a repeated character, so it does not count as overlapping `a`
    assert(isMatch('a', '+(ab|a)'));
    assert(isMatch('aba', '+(ab|a)'));
  });

  it('should literalize repeated-character branches when the longer one comes first', () => {
    assert(!isMatch('aaa', '+(aa|a)'));
    assert(isMatch('+(aa|a)', '+(aa|a)'));
  });
});
