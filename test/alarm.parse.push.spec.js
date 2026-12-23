// Alarms by Inside Job. Each test here fails when one planted bug comes back.
'use strict';

const assert = require('assert');
const { isMatch } = require('..');

describe('alarm: parse push', () => {
  it('should not treat ** before a comma outside braces as a globstar', () => {
    assert(isMatch('a,', '**,'));
    assert(!isMatch('a/b,', '**,'));
  });

  it('should not treat ** before text inside braces as a globstar', () => {
    assert(isMatch('xa', '{**a,b}'));
    assert(!isMatch('x/ya', '{**a,b}'));
  });

  it('should not treat ** before a pipe inside an extglob as a globstar', () => {
    assert(isMatch('xy', '?(**|a)'));
    assert(!isMatch('x/y', '?(**|a)'));
  });

  it('should report ** before text as a star token', () => {
    const { parse } = require('..');
    const { tokens } = parse('**a');
    assert.strictEqual(tokens[1].type, 'star');
  });

  it('should pass ** before a brace range to expandRange as a single star', () => {
    const { parse } = require('..');
    const calls = [];
    const expandRange = (start, end) => {
      calls.push([start, end]);
      return 'x';
    };
    parse('{**..a}', { expandRange });
    assert.deepStrictEqual(calls, [['*', 'a']]);
  });
});
