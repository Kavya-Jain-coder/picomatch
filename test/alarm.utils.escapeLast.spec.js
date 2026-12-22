// Alarms by Inside Job. Each test here fails when one planted bug comes back.
'use strict';

const assert = require('assert');
const utils = require('../lib/utils');

describe('utils.escapeLast', () => {
  it('should return the input unchanged when the character is absent', () => {
    assert.strictEqual(utils.escapeLast('abc', '['), 'abc');
  });

  it('should return the input unchanged when the only occurrence is already escaped', () => {
    assert.strictEqual(utils.escapeLast('a\\[', '['), 'a\\[');
  });

  it('should skip an escaped occurrence and escape the previous one', () => {
    assert.strictEqual(utils.escapeLast('a[b\\[', '['), 'a\\[b\\[');
  });

  it('should check the character immediately before a skipped occurrence', () => {
    assert.strictEqual(utils.escapeLast('a\\\\', '\\'), 'a\\\\\\');
  });
});
