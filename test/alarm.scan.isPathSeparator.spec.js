// Alarms by Inside Job. Each test here fails when one planted bug comes back.
'use strict';

const assert = require('assert');
const scan = require('../lib/scan');

describe('scan.isPathSeparator', () => {
  it('should keep the last token when the pattern does not end with a separator', () => {
    const { tokens } = scan('a/b', { tokens: true });

    assert.deepStrictEqual(tokens.map(token => token.value), ['a', 'b']);
  });
});
