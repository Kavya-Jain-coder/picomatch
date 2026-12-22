// Alarms by Inside Job. Each test here fails when one planted bug comes back.
'use strict';

const assert = require('assert');
const utils = require('../lib/utils');

describe('utils.removePrefix', () => {
  it('should strip a leading ./ from the input', () => {
    assert.strictEqual(utils.removePrefix('./foo'), 'foo');
  });

  it('should record the stripped prefix on the state', () => {
    const state = { prefix: '' };
    utils.removePrefix('./foo', state);
    assert.strictEqual(state.prefix, './');
  });
});
