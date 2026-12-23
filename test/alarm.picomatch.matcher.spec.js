// Alarms by Inside Job. Each test here fails when one planted bug comes back.
'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('picomatch matcher callbacks', () => {
  it('should call options.onResult with the result of each tested input', () => {
    const results = [];
    const isMatch = picomatch('a*', { onResult: ({ input, isMatch }) => results.push([input, isMatch]) });

    isMatch('abc');
    isMatch('xyz');

    assert.deepStrictEqual(results, [['abc', true], ['xyz', false]]);
  });

  it('should return isMatch false for a non-match even when options.onResult changes it', () => {
    const onResult = result => {
      result.isMatch = true;
    };
    const isMatch = picomatch('a*', { onResult });

    assert.strictEqual(isMatch('xyz', true).isMatch, false);
  });

  it('should call options.onIgnore with the result of each ignored input', () => {
    const ignored = [];
    const isMatch = picomatch('*', { ignore: 'f*', onIgnore: ({ input }) => ignored.push(input) });

    isMatch('foo');
    isMatch('bar');

    assert.deepStrictEqual(ignored, ['foo']);
  });

  it('should call options.onMatch with the result of each matched input', () => {
    const matched = [];
    const isMatch = picomatch('a*', { onMatch: ({ input, isMatch }) => matched.push([input, isMatch]) });

    isMatch('abc');
    isMatch('xyz');

    assert.deepStrictEqual(matched, [['abc', true]]);
  });
});
