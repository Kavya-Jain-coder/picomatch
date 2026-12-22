// Alarms by Inside Job. Each test here fails when one planted bug comes back.
'use strict';

const assert = require('assert');
const utils = require('../lib/utils');

describe('utils.isWindows', () => {
  let navigatorDescriptor;
  let platformDescriptor;

  beforeEach(() => {
    navigatorDescriptor = Object.getOwnPropertyDescriptor(global, 'navigator');
    platformDescriptor = Object.getOwnPropertyDescriptor(process, 'platform');
  });

  afterEach(() => {
    if (navigatorDescriptor) {
      Object.defineProperty(global, 'navigator', navigatorDescriptor);
    } else {
      delete global.navigator;
    }
    Object.defineProperty(process, 'platform', platformDescriptor);
  });

  const setNavigator = value => {
    Object.defineProperty(global, 'navigator', { configurable: true, value });
  };

  const setProcessPlatform = value => {
    Object.defineProperty(process, 'platform', { configurable: true, value });
  };

  it('should prefer a Windows navigator.platform over process.platform', () => {
    setNavigator({ platform: 'Win32' });
    setProcessPlatform('linux');

    assert.strictEqual(utils.isWindows(), true);
  });

  it('should return false for a non-Windows navigator.platform', () => {
    setNavigator({ platform: 'MacIntel' });
    setProcessPlatform('win32');

    assert.strictEqual(utils.isWindows(), false);
  });

  it('should use process.platform when navigator has no platform', () => {
    setNavigator({});
    setProcessPlatform('win32');

    assert.strictEqual(utils.isWindows(), true);
  });

  it('should return false when neither navigator nor process exists', () => {
    const processDescriptor = Object.getOwnPropertyDescriptor(global, 'process');
    let result;

    setNavigator(undefined);

    // restore process before asserting, since the test runner needs it
    try {
      Object.defineProperty(global, 'process', { configurable: true, value: undefined });
      result = utils.isWindows();
    } finally {
      Object.defineProperty(global, 'process', processDescriptor);
    }

    assert.strictEqual(result, false);
  });
});
