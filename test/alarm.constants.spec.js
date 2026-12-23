// Alarms by Inside Job. Each test here fails when one planted bug comes back.
'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('picomatch.constants', () => {
  it('should expose the character code of "0" as CHAR_0', () => {
    assert.strictEqual(picomatch.constants.CHAR_0, '0'.charCodeAt(0));
  });

  it('should expose the character code of "9" as CHAR_9', () => {
    assert.strictEqual(picomatch.constants.CHAR_9, '9'.charCodeAt(0));
  });

  it('should expose the character code of "A" as CHAR_UPPERCASE_A', () => {
    assert.strictEqual(picomatch.constants.CHAR_UPPERCASE_A, 'A'.charCodeAt(0));
  });

  it('should expose the character code of "a" as CHAR_LOWERCASE_A', () => {
    assert.strictEqual(picomatch.constants.CHAR_LOWERCASE_A, 'a'.charCodeAt(0));
  });

  it('should expose the character code of "Z" as CHAR_UPPERCASE_Z', () => {
    assert.strictEqual(picomatch.constants.CHAR_UPPERCASE_Z, 'Z'.charCodeAt(0));
  });

  it('should expose the character code of "z" as CHAR_LOWERCASE_Z', () => {
    assert.strictEqual(picomatch.constants.CHAR_LOWERCASE_Z, 'z'.charCodeAt(0));
  });

  it('should expose the character code of "&" as CHAR_AMPERSAND', () => {
    assert.strictEqual(picomatch.constants.CHAR_AMPERSAND, '&'.charCodeAt(0));
  });

  it('should expose the character code of "\\r" as CHAR_CARRIAGE_RETURN', () => {
    assert.strictEqual(picomatch.constants.CHAR_CARRIAGE_RETURN, '\r'.charCodeAt(0));
  });

  it('should expose the character code of "^" as CHAR_CIRCUMFLEX_ACCENT', () => {
    assert.strictEqual(picomatch.constants.CHAR_CIRCUMFLEX_ACCENT, '^'.charCodeAt(0));
  });

  it('should expose the character code of ":" as CHAR_COLON', () => {
    assert.strictEqual(picomatch.constants.CHAR_COLON, ':'.charCodeAt(0));
  });

  it('should expose the character code of "\\"" as CHAR_DOUBLE_QUOTE', () => {
    assert.strictEqual(picomatch.constants.CHAR_DOUBLE_QUOTE, '"'.charCodeAt(0));
  });

  it('should expose the character code of "=" as CHAR_EQUAL', () => {
    assert.strictEqual(picomatch.constants.CHAR_EQUAL, '='.charCodeAt(0));
  });
  it('should expose the character code of "\\f" as CHAR_FORM_FEED', () => {
    assert.strictEqual(picomatch.constants.CHAR_FORM_FEED, '\f'.charCodeAt(0));
  });
  it('should expose the character code of "`" as CHAR_GRAVE_ACCENT', () => {
    assert.strictEqual(picomatch.constants.CHAR_GRAVE_ACCENT, '`'.charCodeAt(0));
  });
  it('should expose the character code of "#" as CHAR_HASH', () => {
    assert.strictEqual(picomatch.constants.CHAR_HASH, '#'.charCodeAt(0));
  });
  it('should expose the character code of "-" as CHAR_HYPHEN_MINUS', () => {
    assert.strictEqual(picomatch.constants.CHAR_HYPHEN_MINUS, '-'.charCodeAt(0));
  });
  it('should expose the character code of "<" as CHAR_LEFT_ANGLE_BRACKET', () => {
    assert.strictEqual(picomatch.constants.CHAR_LEFT_ANGLE_BRACKET, '<'.charCodeAt(0));
  });
  it('should expose the character code of "\\n" as CHAR_LINE_FEED', () => {
    assert.strictEqual(picomatch.constants.CHAR_LINE_FEED, '\n'.charCodeAt(0));
  });
  it('should expose the character code of "\\u00A0" as CHAR_NO_BREAK_SPACE', () => {
    assert.strictEqual(picomatch.constants.CHAR_NO_BREAK_SPACE, '\u00A0'.charCodeAt(0));
  });
  it('should expose the character code of "%" as CHAR_PERCENT', () => {
    assert.strictEqual(picomatch.constants.CHAR_PERCENT, '%'.charCodeAt(0));
  });
  it('should expose the character code of "+" as CHAR_PLUS', () => {
    assert.strictEqual(picomatch.constants.CHAR_PLUS, '+'.charCodeAt(0));
  });
  it('should expose the character code of ">" as CHAR_RIGHT_ANGLE_BRACKET', () => {
    assert.strictEqual(picomatch.constants.CHAR_RIGHT_ANGLE_BRACKET, '>'.charCodeAt(0));
  });
  it('should expose the character code of ";" as CHAR_SEMICOLON', () => {
    assert.strictEqual(picomatch.constants.CHAR_SEMICOLON, ';'.charCodeAt(0));
  });
  it('should expose the character code of "\'" as CHAR_SINGLE_QUOTE', () => {
    assert.strictEqual(picomatch.constants.CHAR_SINGLE_QUOTE, '\''.charCodeAt(0));
  });
  it('should expose the character code of " " as CHAR_SPACE', () => {
    assert.strictEqual(picomatch.constants.CHAR_SPACE, ' '.charCodeAt(0));
  });
  it('should expose the character code of "\\t" as CHAR_TAB', () => {
    assert.strictEqual(picomatch.constants.CHAR_TAB, '\t'.charCodeAt(0));
  });
  it('should expose the character code of "_" as CHAR_UNDERSCORE', () => {
    assert.strictEqual(picomatch.constants.CHAR_UNDERSCORE, '_'.charCodeAt(0));
  });
  it('should expose the character code of "|" as CHAR_VERTICAL_LINE', () => {
    assert.strictEqual(picomatch.constants.CHAR_VERTICAL_LINE, '|'.charCodeAt(0));
  });
  it('should expose the character code of "\\uFEFF" as CHAR_ZERO_WIDTH_NOBREAK_SPACE', () => {
    assert.strictEqual(picomatch.constants.CHAR_ZERO_WIDTH_NOBREAK_SPACE, '\uFEFF'.charCodeAt(0));
  });
});
