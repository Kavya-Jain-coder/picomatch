// Alarms by Inside Job. Each test here fails when one planted bug comes back.
'use strict';

const assert = require('assert');
const scan = require('../lib/scan');

describe('scan.depth', () => {
  it('should set the depth of each segment that is not a prefix', () => {
    const { tokens, maxDepth } = scan('a/b', { tokens: true });

    assert.deepStrictEqual(tokens.map(token => token.depth), [1, 1]);
    assert.strictEqual(maxDepth, 2);
  });

  it('should not count the depth of a prefix token', () => {
    const { tokens, maxDepth } = scan('!a/b', { tokens: true });

    assert.deepStrictEqual(tokens.map(token => token.depth), [0, 1]);
    assert.strictEqual(maxDepth, 1);
  });
});
