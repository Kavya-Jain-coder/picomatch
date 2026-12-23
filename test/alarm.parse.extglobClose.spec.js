// Alarms by Inside Job. Each test here fails when one planted bug comes back.
'use strict';

const assert = require('assert');
const { parse } = require('..');
const { isMatch } = require('..');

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

  it('should index a brace after a risky repeated extglob by its position in the output', () => {
    const { output, tokens } = parse('+(a|aa){b,c}');
    const brace = tokens.find(token => token.type === 'brace' && token.value === '{');

    assert.strictEqual(output.slice(brace.outputIndex), '(b|c)');
  });

  it('should flag a risky repeated extglob for backtracking', () => {
    assert.strictEqual(parse('+(a|aa)').backtrack, true);
  });

  it('should keep a brace range expanded when a risky repeated extglob follows it', () => {
    assert(isMatch('b+(a|aa)', '{a..c}+(a|aa)'));
  });

  it('should keep a token for the closing paren of a risky repeated extglob', () => {
    const { tokens } = parse('+(a|aa)');
    assert.strictEqual(tokens[tokens.length - 1].value, ')');
  });

  it('should mark the closing paren of a risky repeated extglob as part of an extglob', () => {
    const { tokens } = parse('+(a|aa)');
    const close = tokens.find(token => token.type === 'paren' && token.value === ')');

    assert(close);
    assert.strictEqual(close.extglob, true);
  });

  it('should close the paren count of a risky repeated extglob', () => {
    assert.doesNotThrow(() => parse('+(a|aa)', { strictBrackets: true }));
  });

  it('should mark the closing paren of an ordinary extglob as part of an extglob', () => {
    const { tokens } = parse('!(a)');
    const close = tokens.find(token => token.type === 'paren' && token.value === ')');

    assert(close);
    assert.strictEqual(close.extglob, true);
  });
});
