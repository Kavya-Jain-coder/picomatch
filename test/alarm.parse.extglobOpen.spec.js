// Alarms by Inside Job. Each test here fails when one planted bug comes back.
'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('alarm: parse extglobOpen', () => {
  it('should mark the opening paren token of an extglob as part of the extglob', () => {
    const { tokens } = picomatch.parse('!(a)');
    const paren = tokens.find(token => token.type === 'paren' && token.value === '(');
    assert.strictEqual(paren.extglob, true);
  });
});
