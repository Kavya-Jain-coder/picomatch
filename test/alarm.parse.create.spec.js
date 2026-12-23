// Alarms by Inside Job. Each test here fails when one planted bug comes back.
'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('alarm: parse.fastpaths create', () => {
  it('should match non-dotfiles with an extension at any depth with **/*.*', () => {
    assert(picomatch.isMatch('a.js', '**/*.*'));
    assert(picomatch.isMatch('a/b/c.js', '**/*.*'));
    assert(!picomatch.isMatch('a/.b', '**/*.*'));
  });

  it('should match a root dotfile with **/.* when noglobstar is enabled', () => {
    assert(picomatch.isMatch('.a', '**/.*', { noglobstar: true }));
  });
});
