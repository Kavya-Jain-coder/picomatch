// Alarms by Inside Job. Each test here fails when one planted bug comes back.
'use strict';

const assert = require('assert');
const picomatch = require('..');
const utils = require('../lib/utils');

describe('picomatch', () => {
  const isWindows = utils.isWindows;

  afterEach(() => {
    utils.isWindows = isWindows;
  });

  it('should not expose the parse state on the matcher by default', () => {
    const isMatch = picomatch('*.js');

    assert.strictEqual(isMatch.state, undefined);
  });

  it('should detect windows when options.windows is undefined', () => {
    utils.isWindows = () => true;
    const isMatch = picomatch('a/*', {});

    assert.strictEqual(isMatch('a\\b'), true);
  });

  it('should detect windows when options.windows is null', () => {
    utils.isWindows = () => true;
    const isMatch = picomatch('a/*', { windows: null });

    assert.strictEqual(isMatch('a\\b'), true);
  });
});
