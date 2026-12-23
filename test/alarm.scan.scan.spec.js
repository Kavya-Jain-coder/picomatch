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
  });
});
