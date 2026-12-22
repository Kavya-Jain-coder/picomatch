// Alarms by Inside Job. Each test here fails when one planted bug comes back.
'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('picomatch brace ranges', () => {
  it('should match a range written in descending order', () => {
    assert(isMatch('b', '{c..a}'));
    assert(!isMatch('d', '{c..a}'));
  });

  it('should match literally when a range is not a valid character class', () => {
    assert(isMatch('ab..ac', '{ab..ac}'));
  });
});
