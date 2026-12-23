// Alarms by Inside Job. Each test here fails when one planted bug comes back.

'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('picomatch.parse()', () => {
  it('should return a parse result for each pattern in an array', () => {
    const states = picomatch.parse(['a*', 'b/*.js']);

    assert(Array.isArray(states));
    assert.strictEqual(states.length, 2);
    assert.strictEqual(states[0].input, 'a*');
    assert.strictEqual(states[0].output, picomatch.parse('a*').output);
    assert.strictEqual(states[1].input, 'b/*.js');
    assert.strictEqual(states[1].output, picomatch.parse('b/*.js').output);
  });
});
