// Alarms by Inside Job. Each test here fails when one planted bug comes back.
'use strict';

const assert = require('assert');
const scan = require('../lib/scan');

describe('picomatch', () => {
  describe('.scan', () => {
    it('should not add a token after a trailing slash', () => {
      const { tokens } = scan('foo/', { tokens: true });

      assert.deepStrictEqual(tokens.map(token => token.value), ['foo']);
    });

    it('should not unescape the base when no backslash was scanned', () => {
      // scanning stops at the closing brace, so the backslash is never reached
      assert.strictEqual(scan('{a}\\b', { unescape: true }).base, '{a}\\b');
    });

    it('should not mark a literal first segment token as a glob', () => {
      const { tokens } = scan('foo/*', { tokens: true });

      assert.deepStrictEqual(tokens.map(token => token.isGlob), [false, true]);
    });

    it('should unescape the base when the only backslash is inside braces', () => {
      assert.strictEqual(scan('{a\\b}', { unescape: true }).base, '{ab}');
    });

    it('should not treat an escaped comma inside braces as a brace separator', () => {
      assert.strictEqual(scan('{a\\,b}').isGlob, false);
    });

    it('should find a comma that follows a nested brace pair', () => {
      assert.strictEqual(scan('{a{b},c}').isGlob, true);
    });

    it('should close the outer brace after a nested brace pair', () => {
      assert.strictEqual(scan('{{a}}').isBrace, true);
    });

    it('should mark a brace range as a brace when scanning stops at the dots', () => {
      assert.strictEqual(scan('{1..2}').isBrace, true);
    });

    it('should not start a new base after an open brace range cut off by a null byte', () => {
      // the null byte ends the brace loop before a closing brace is seen
      const { base, glob } = scan('{1..2\0/b', { scanToEnd: true });

      assert.deepStrictEqual({ base, glob }, { base: '', glob: '{1..2\0/b' });
    });

    it('should not split parts on a slash inside a brace range when scanning to the end', () => {
      assert.deepStrictEqual(scan('{1../2}', { parts: true }).parts, ['{1../2}']);
    });

    it('should stop scanning a brace range at the dots when not scanning to the end', () => {
      // the backslash follows the dots, so it is never reached and the base stays escaped
      assert.strictEqual(scan('{1..\\2}', { noext: true, unescape: true }).base, '{1..\\2}');
    });

    it('should mark a brace list as a brace when scanning stops at the comma', () => {
      assert.strictEqual(scan('{a,b}').isBrace, true);
    });

    it('should not start a new base after an open brace list cut off by a null byte', () => {
      // the null byte ends the brace loop before a closing brace is seen
      const { base, glob } = scan('{a,b\0/c', { scanToEnd: true });

      assert.deepStrictEqual({ base, glob }, { base: '', glob: '{a,b\0/c' });
    });

    it('should stop scanning a brace list at the comma when not scanning to the end', () => {
      // the backslash follows the comma, so it is never reached and the base stays escaped
      assert.strictEqual(scan('{a,\\b}', { noext: true, unescape: true }).base, '{a,\\b}');
    });

    it('should not split parts on a slash inside a brace list when scanning to the end', () => {
      assert.deepStrictEqual(scan('{a,/b}', { parts: true }).parts, ['{a,/b}']);
    });

    it('should split parts on a slash after a closed brace that had an escaped opening', () => {
      assert.deepStrictEqual(scan('\\{a}/b', { parts: true }).parts, ['\\{a}', 'b']);
    });

    it('should split parts on a slash after a closed brace', () => {
      assert.deepStrictEqual(scan('{a}/b', { parts: true }).parts, ['{a}', 'b']);
    });

    it('should not start a new base after a closed brace', () => {
      const { base, glob } = scan('{a}/*', { scanToEnd: true });

      assert.deepStrictEqual({ base, glob }, { base: '', glob: '{a}/*' });
    });

    it('should start the token after a slash with a depth of zero', () => {
      // with only a leading slash, the last token is never given a depth
      const { tokens } = scan('/a', { tokens: true });

      assert.deepStrictEqual(tokens.map(token => token.depth), [1, 0]);
    });

    it('should not mark a literal segment token after a slash as a glob', () => {
      const { tokens } = scan('foo/bar', { tokens: true });

      assert.deepStrictEqual(tokens.map(token => token.isGlob), [false, false]);
    });

    it('should move the base past a double slash after an open paren cut off by a null byte', () => {
      // the null byte ends the paren loop before a closing paren is seen
      const { base, glob } = scan('(a\0//c', { scanToEnd: true });

      assert.deepStrictEqual({ base, glob }, { base: '(a\0/', glob: 'c' });
    });

    it('should detect an extglob when noext is false', () => {
      assert.strictEqual(scan('@(a)', { noext: false }).isExtglob, true);
    });

    it('should detect an extglob that starts with a question mark', () => {
      assert.strictEqual(scan('?(a)').isExtglob, true);
    });

    it('should not start a new base after an open extglob cut off by a null byte', () => {
      // the null byte ends the extglob loop before a closing paren is seen
      const { base, glob } = scan('@(a\0/c', { scanToEnd: true });

      assert.deepStrictEqual({ base, glob }, { base: '', glob: '@(a\0/c' });
    });

    it('should not split parts on a slash inside an extglob when scanning to the end', () => {
      assert.deepStrictEqual(scan('@(a/b)', { parts: true, noparen: true }).parts, ['@(a/b)']);
    });

    it('should mark the token when a backslash is inside an extglob', () => {
      const { tokens } = scan('@(\\a)', { tokens: true });

      assert.strictEqual(tokens[0].backslashes, true);
    });

    it('should not close an extglob on an escaped paren when scanning to the end', () => {
      assert.deepStrictEqual(scan('@(\\)/)', { parts: true }).parts, ['@(\\)/)']);
    });

    it('should not start a new base after a question mark', () => {
      const { base, glob } = scan('?/b', { scanToEnd: true });

      assert.deepStrictEqual({ base, glob }, { base: '', glob: '?/b' });
    });

    it('should split parts on a slash after a question mark when scanning to the end', () => {
      assert.deepStrictEqual(scan('?/b', { parts: true }).parts, ['?', 'b']);
    });

    it('should mark the token when a backslash is inside brackets', () => {
      const { tokens } = scan('[\\a]', { tokens: true });

      assert.strictEqual(tokens[0].backslashes, true);
    });

    it('should mark a closed bracket expression as a bracket', () => {
      assert.strictEqual(scan('[a]').isBracket, true);
    });

    it('should not start a new base after a closed bracket expression', () => {
      const { base, glob } = scan('[a]/b', { scanToEnd: true });

      assert.deepStrictEqual({ base, glob }, { base: '', glob: '[a]/b' });
    });

    it('should stop scanning at an open bracket cut off by a null byte', () => {
      // the null byte ends the bracket loop before a closing bracket is seen
      assert.strictEqual(scan('[a\0*').isGlob, false);
    });

    it('should mark the token when a backslash is inside parens', () => {
      const { tokens } = scan('(\\a)', { tokens: true });

      assert.strictEqual(tokens[0].backslashes, true);
    });

    it('should not start a new base after a closed paren group when scanning to the end', () => {
      const { base, glob } = scan('(a)/b', { scanToEnd: true });

      assert.deepStrictEqual({ base, glob }, { base: '', glob: '(a)/b' });
    });

    it('should not start a new base after text following an open paren cut off by a null byte', () => {
      // the null byte ends the paren loop, so only the following text marks the glob as finished
      const { base, glob } = scan('(a\0b/c', { scanToEnd: true });

      assert.deepStrictEqual({ base, glob }, { base: '', glob: '(a\0b/c' });
    });

    it('should not start a new base after literal text that follows a glob', () => {
      const { base, glob } = scan('*a/b', { scanToEnd: true });

      assert.deepStrictEqual({ base, glob }, { base: '', glob: '*a/b' });
    });

    it('should unescape the glob when unescape is true', () => {
      assert.strictEqual(scan('foo/\\*a*', { unescape: true }).glob, '*a*');
    });

    it('should set the value of the first token to the prefix', () => {
      const { tokens } = scan('!a/b', { tokens: true });

      assert.deepStrictEqual(tokens.map(token => token.value), ['!', 'b']);
    });

    it('should add up the depth of every segment followed by a slash', () => {
      assert.strictEqual(scan('a/b/c', { tokens: true }).maxDepth, 3);
    });

    it('should not read any character when the input is empty', () => {
      // an empty array has no charCodeAt, so reading even one character throws
      const { base, isGlob } = scan([]);

      assert.deepStrictEqual({ base, isGlob }, { base: [], isGlob: false });
    });

    it('should not report an extglob when noext turns true during the scan', () => {
      // the getter is false while the extglob is scanned, and true on every later read
      let reads = 0;
      const options = {
        get noext() {
          return ++reads > 1;
        }
      };

      assert.strictEqual(scan('@(a)', options).isExtglob, false);
    });

    it('should return an empty string as the prefix when the input is an empty array', () => {
      // slicing an array gives an array, so the prefix must not be cut from the input
      assert.strictEqual(scan([]).prefix, '');
    });

    it('should return a String object as the glob unchanged when there is no base', () => {
      // slicing a String object gives a primitive, so the glob must be the input itself
      const input = Object('*');

      assert.strictEqual(scan(input).glob, input);
    });
  });
});
