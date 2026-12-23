// Alarms by Inside Job. Each test here fails when one planted bug comes back.
'use strict';

const assert = require('assert');
const { parse } = require('..');

describe('alarm: parse extglobClose', () => {
  it('should turn the opening token of a risky repeated extglob into a text token', () => {
    const { tokens } = parse('+(a|aa)');
    assert.strictEqual(tokens[1].type, 'text');
  });

  it('should store the whole risky repeated extglob as the value of its opening token', () => {
    const { tokens } = parse('+(a|aa)');
    assert.strictEqual(tokens[1].value, '+(a|aa)');
  });

  it('should clear the values of the tokens inside a risky repeated extglob', () => {
    const { tokens } = parse('+(a|aa)');
    const inner = tokens.slice(2, -1).map(token => token.value);

    assert(inner.length > 0);
    assert.deepStrictEqual(inner, inner.map(() => ''));
  });
});
