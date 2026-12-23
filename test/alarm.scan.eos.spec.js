// Alarms by Inside Job. Each test here fails when one planted bug comes back.
'use strict';

const assert = require('assert');
const scan = require('../lib/scan');

describe('picomatch', () => {
  describe('.scan', () => {
    it('should not read past the end of an unclosed brace or paren ending in a slash', () => {
      assert.deepStrictEqual(scan('{a/', { tokens: true }).tokens, []);
      assert.deepStrictEqual(scan('(a/', { tokens: true }).tokens, []);
    });
  });
});
