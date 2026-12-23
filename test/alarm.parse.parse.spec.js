// Alarms by Inside Job. Each test here fails when one planted bug comes back.
'use strict';

const assert = require('assert');
const picomatch = require('..');

describe('alarm: parse', () => {
  it('should replace redundant star patterns before parsing', () => {
    assert.strictEqual(picomatch.parse('***').output, picomatch.parse('*').output);
    assert.strictEqual(picomatch.parse('**/**').output, picomatch.parse('**').output);
    assert.strictEqual(picomatch.parse('**/**/**').output, picomatch.parse('**').output);
  });

  it('should accept a pattern whose length equals maxLength', () => {
    assert.doesNotThrow(() => picomatch.parse('abc', { maxLength: 3 }));
    assert.throws(() => picomatch.parse('abcd', { maxLength: 3 }), /exceeds maximum allowed length/);
  });

  it('should report the dot option on the parsed state', () => {
    assert.strictEqual(picomatch.parse('a').dot, false);
    assert.strictEqual(picomatch.parse('a', { dot: false }).dot, false);
    assert.strictEqual(picomatch.parse('a', { dot: true }).dot, true);
  });

  it('should only flag the parsed state as a globstar when the pattern has one', () => {
    assert.strictEqual(picomatch.parse('a').globstar, false);
    assert.strictEqual(picomatch.parse('a/*').globstar, false);
    assert.strictEqual(picomatch.parse('a/**').globstar, true);
  });

  it('should strip a leading ./ from the pattern before parsing', () => {
    const state = picomatch.parse('./a/*.js');
    assert.strictEqual(state.prefix, './');
    assert.strictEqual(state.output, picomatch.parse('a/*.js').output);
    assert.strictEqual(picomatch.isMatch('a/b.js', './a/*.js'), true);
  });

  it('should keep a dot literal with the unescape option when the pattern has no backslashes', () => {
    assert.strictEqual(picomatch.isMatch('a.b', 'a.b', { unescape: true }), true);
    assert.strictEqual(picomatch.isMatch('axb', 'a.b', { unescape: true }), false);
  });

  it('should treat an escaped question mark as a literal on the fast path', () => {
    assert.strictEqual(picomatch.isMatch('a?b', 'a\\?b'), true);
    assert.strictEqual(picomatch.isMatch('axb', 'a\\?b'), false);
  });

  it('should treat every dot in consecutive dots as a literal on the fast path', () => {
    const regex = picomatch.makeRe('a..b');
    assert.strictEqual(regex.test('a..b'), true);
    assert.strictEqual(regex.test('a.xb'), false);
  });

  it('should still use the converted output on the fast path with the contains option', () => {
    assert.strictEqual(picomatch.isMatch('xxa.byy', 'a.b', { contains: true }), true);
    assert.strictEqual(picomatch.isMatch('axb', 'a.b', { contains: true }), false);
  });

  it('should only leave a plain fast path output unwrapped with the contains option', () => {
    assert.strictEqual(picomatch.makeRe('abc', { contains: true }, true), 'abc');
    assert.strictEqual(picomatch.makeRe('abc', {}, true), '^(?:abc)$');
  });

  it('should skip a null character in the pattern', () => {
    assert.strictEqual(picomatch.parse('a/\u0000b').output, picomatch.parse('a/b').output);
    assert.strictEqual(picomatch.isMatch('a/b', 'a/\u0000b'), true);
  });

  it('should treat an escaped slash as a path separator without the bash option', () => {
    assert.strictEqual(picomatch.isMatch('a/x', 'a\\/*'), true);
    assert.strictEqual(picomatch.isMatch('a/.x', 'a\\/*'), false);
  });

  it('should only keep the backslash of an escaped slash when the bash option is true', () => {
    assert.strictEqual(picomatch.isMatch('a/.x', 'a\\/*', { bash: false }), false);
    assert.strictEqual(picomatch.isMatch('a/.x', 'a\\/*', { bash: true }), true);
  });

  it('should drop the backslash of an escaped dot or semicolon', () => {
    const options = { fastpaths: false };
    assert.strictEqual(picomatch.parse('a\\;b', options).output, 'a;b');
    assert.strictEqual(picomatch.parse('a/\\.*', options).output, picomatch.parse('a/.*', options).output);
  });

  it('should treat a trailing backslash as a literal backslash', () => {
    const options = { fastpaths: false };
    assert.strictEqual(picomatch.parse('a\\', options).output, 'a\\\\');

    const regex = picomatch.makeRe('a\\', options);
    assert.strictEqual(regex.test('a\\'), true);
    assert.strictEqual(regex.test('a'), false);
  });

  it('should collapse a run of four backslashes', () => {
    const options = { fastpaths: false };
    const pattern = 'a\\\\\\\\b';
    assert.strictEqual(picomatch.parse(pattern, options).output, 'a\\\\b');

    const regex = picomatch.makeRe(pattern, options);
    assert.strictEqual(regex.test('a\\b'), true);
    assert.strictEqual(regex.test('a\\\\b'), false);
  });

  it('should not convert POSIX classes when the posix option is false', () => {
    assert.strictEqual(picomatch.isMatch('a', '[[:alpha:]]'), true);
    assert.strictEqual(picomatch.isMatch('a', '[[:alpha:]]', { posix: false }), false);
  });

  it('should add quoted characters to the value of the preceding token', () => {
    const slash = picomatch.parse('a/"**"').tokens.find(token => token.type === 'slash');
    assert.strictEqual(slash.value, '/\\*\\*');
  });

  it('should only reject an unclosed bracket in strict mode when nobracket is not true', () => {
    const strict = { strictBrackets: true };
    assert.doesNotThrow(() => picomatch.parse('[a', { ...strict, nobracket: true }));
    assert.throws(() => picomatch.parse('[a', { ...strict, nobracket: false }), /Missing closing: "\]"/);
  });

  it('should close a bracket expression when the nobracket option is false', () => {
    assert.strictEqual(picomatch.isMatch('a', '[ab]', { nobracket: false }), true);
    assert.strictEqual(picomatch.isMatch('c', '[ab]', { nobracket: false }), false);
  });

  it('should not require an opening bracket in strict mode when the nobracket option is true', () => {
    const strict = { strictBrackets: true };
    assert.doesNotThrow(() => picomatch.parse('a]', { ...strict, nobracket: true }));
    assert.throws(() => picomatch.parse('a]', strict), /Missing opening: "\["/);
  });

  it('should only match literal brackets when the literalBrackets option is true', () => {
    assert.strictEqual(picomatch.isMatch('[ab]', '[ab]', { literalBrackets: true }), true);
    assert.strictEqual(picomatch.isMatch('a', '[ab]', { literalBrackets: true }), false);
  });

  it('should store the escaped value on the bracket token when the literalBrackets option is true', () => {
    const state = picomatch.parse('[ab]', { literalBrackets: true });
    const bracket = state.tokens.find(token => token.type === 'bracket');
    assert.strictEqual(bracket.value, '\\[ab\\]');
  });

  it('should open a brace expression when the nobrace option is false', () => {
    assert.strictEqual(picomatch.isMatch('a', '{a,b}', { nobrace: false }), true);
    assert.strictEqual(picomatch.isMatch('c', '{a,b}', { nobrace: false }), false);
  });

  it('should close a brace expression when the nobrace option is false', () => {
    const options = { nobrace: false, strictBrackets: true };
    assert.doesNotThrow(() => picomatch.parse('{a,b}', options));
    assert.strictEqual(picomatch.parse('{a,b}', options).output, picomatch.parse('{a,b}').output);
  });

  it('should treat a closing brace without an opening brace as text', () => {
    assert.doesNotThrow(() => picomatch.parse('a}'));
    assert.strictEqual(picomatch.parse('a}').output, 'a}');
  });

  it('should keep the closing brace in the regex when the nobrace option is true', () => {
    const regex = picomatch.makeRe('{a,b}', { nobrace: true });
    assert.strictEqual(regex.test('{a,b}'), true);
    assert.strictEqual(regex.test('{a,b'), false);
  });

  it('should keep the text before a literal brace set in the output', () => {
    assert.strictEqual(picomatch.isMatch('a{b}', 'a{b}'), true);
    assert.strictEqual(picomatch.isMatch('{b}', 'a{b}'), false);
  });

  it('should escape the opening brace of a brace set without a comma or range', () => {
    assert.strictEqual(picomatch.parse('{a}').output, '\\{a\\}');
    assert.strictEqual(picomatch.isMatch('{a}', '{a}'), true);
  });

  it('should treat an extra closing brace after a brace expression as text', () => {
    assert.strictEqual(picomatch.isMatch('a}', '{a,b}}'), true);
    assert.strictEqual(picomatch.isMatch('a', '{a,b}}'), false);
  });

  it('should keep a comma literal inside parens nested in a brace expression', () => {
    assert.strictEqual(picomatch.isMatch('a,b', '{(a,b),c}'), true);
    assert.strictEqual(picomatch.isMatch('a', '{(a,b),c}'), false);
  });

  it('should only strip a ./ found at the start of the parsed pattern', () => {
    assert.strictEqual(picomatch.isMatch('a/./b', 'a/./b'), true);
    assert.strictEqual(picomatch.isMatch('b', 'a/./b'), false);
    assert.strictEqual(picomatch.isMatch('a', '!./a'), false);
  });

  it('should not match a dotfile with a star that follows a repeated ./', () => {
    assert.strictEqual(picomatch.isMatch('a', '././*'), true);
    assert.strictEqual(picomatch.isMatch('.a', '././*'), false);
  });

  it('should not count a repeated ./ as consumed input', () => {
    assert.strictEqual(picomatch.parse('././a').consumed, 'a');
  });

  it('should not bring back the dot of a repeated ./ when the output is rebuilt', () => {
    assert.strictEqual(picomatch.isMatch('2', '././{1..3}'), true);
    assert.strictEqual(picomatch.isMatch('.2', '././{1..3}'), false);
  });

  it('should keep both dots in the value of a range token in an unclosed brace', () => {
    const dots = picomatch.parse('{a..b').tokens.find(token => token.type === 'dots');
    assert.strictEqual(dots.value, '..');
  });

  it('should append the second dot to the output of a range token in an unclosed brace', () => {
    const dots = picomatch.parse('{a..b').tokens.find(token => token.type === 'dots');
    assert.strictEqual(dots.output, '\\..');
  });

  it('should open a question mark extglob whose second inner character is a question mark', () => {
    assert.strictEqual(picomatch.isMatch('ab', '?(a?)'), true);
    assert.strictEqual(picomatch.isMatch('xab', '?(a?)'), false);
  });

  it('should open a plus extglob whose second inner character is a question mark', () => {
    assert.strictEqual(picomatch.isMatch('abac', '+(a?)'), true);
    assert.strictEqual(picomatch.isMatch('+ab', '+(a?)'), false);
  });

  it('should add a plus only once when the regex option is false', () => {
    const options = { regex: false, fastpaths: false };
    assert.strictEqual(picomatch.isMatch('a+', 'a+', options), true);
    assert.strictEqual(picomatch.isMatch('a++', 'a+', options), false);
  });

  it('should add a plain literal plus only once', () => {
    const options = { fastpaths: false };
    assert.strictEqual(picomatch.isMatch('a+b', 'a+b', options), true);
    assert.strictEqual(picomatch.isMatch('a++b', 'a+b', options), false);
  });

  it('should open an at extglob whose second inner character is a question mark', () => {
    assert.strictEqual(picomatch.isMatch('ab', '@(a?)'), true);
    assert.strictEqual(picomatch.isMatch('@ab', '@(a?)'), false);
  });

  it('should count the at sign of an at extglob as consumed input', () => {
    const state = picomatch.parse('@(a)');
    assert.strictEqual(state.consumed, '@(a)');
    assert.strictEqual(state.tokens.filter(token => token.type === 'at').length, 1);
  });

  it('should merge a third star into a preceding globstar as a single star', () => {
    const match = picomatch.makeRe('a/***', { capture: true }).exec('a/bcd');
    assert.deepStrictEqual(Array.from(match), ['a/bcd', 'bcd']);
  });

  it('should keep merging stars after a globstar was merged back into a star', () => {
    assert.strictEqual(picomatch.isMatch('a/b', 'a/****'), true);
    assert.strictEqual(picomatch.isMatch('a/b/c', 'a/****'), false);
  });

  it('should allow a trailing slash after a globstar merged back into a star', () => {
    assert.strictEqual(picomatch.isMatch('a/b/', 'a/***'), true);
  });

  it('should keep every star in the value of a globstar merged back into a star', () => {
    const star = picomatch.parse('a/***').tokens.find(token => token.type === 'star');
    assert.strictEqual(star.value, '***');
  });

  it('should keep the globstar flag when a globstar is merged back into a star', () => {
    assert.strictEqual(picomatch.parse('a/***').globstar, true);
  });

  it('should count a star merged into a globstar as consumed input', () => {
    assert.strictEqual(picomatch.parse('a/***').consumed, 'a/***');
  });

  it('should count the second star as consumed input with the noglobstar option', () => {
    assert.strictEqual(picomatch.parse('a/**', { noglobstar: true }).consumed, 'a/**');
  });

  it('should keep a globstar inside braces when the bash option is false', () => {
    assert.strictEqual(picomatch.isMatch('b/c', '{a,**}', { bash: false }), true);
  });

  it('should not turn leading stars followed by one character into a globstar with the bash option', () => {
    assert.strictEqual(picomatch.parse('**a', { bash: true }).globstar, false);
  });

  it('should count a second star after text as consumed input with the bash option', () => {
    assert.strictEqual(picomatch.parse('a**', { bash: true }).consumed, 'a**');
  });

  it('should not turn stars after a comma outside braces into a globstar', () => {
    assert.strictEqual(picomatch.isMatch('x/a,b', 'x/a,**'), true);
    assert.strictEqual(picomatch.isMatch('x/a,b/c', 'x/a,**'), false);
  });

  it('should not turn stars after text inside braces into a globstar', () => {
    assert.strictEqual(picomatch.isMatch('ax', '{a**,b}'), true);
    assert.strictEqual(picomatch.isMatch('ax/y', '{a**,b}'), false);
  });

  it('should not turn stars after text inside an extglob into a globstar', () => {
    assert.strictEqual(picomatch.isMatch('ax', '+(a**)'), true);
    assert.strictEqual(picomatch.isMatch('ax/y', '+(a**)'), false);
  });

  it('should count a second star after text as consumed input without the bash option', () => {
    assert.strictEqual(picomatch.parse('a**').consumed, 'a**');
  });

  it('should not strip a /** that is followed by more text in its segment', () => {
    assert.strictEqual(picomatch.isMatch('a/x/yb', 'a/**/**b'), true);
    assert.strictEqual(picomatch.isMatch('a/xb', 'a/**/**b'), true);
  });

  it('should end a pattern that is only a globstar with a globstar token', () => {
    const { tokens } = picomatch.parse('**');
    assert.strictEqual(tokens[tokens.length - 1].type, 'globstar');
  });

  it('should keep both stars in the value of a pattern that is only a globstar', () => {
    const { tokens } = picomatch.parse('**');
    assert.strictEqual(tokens[tokens.length - 1].value, '**');
  });

  it('should match across segments with a pattern that is only a globstar without fast paths', () => {
    assert.strictEqual(picomatch.isMatch('a/b', '**', { fastpaths: false }), true);
  });

  it('should flag the parsed state of a pattern that is only a globstar', () => {
    assert.strictEqual(picomatch.parse('**').globstar, true);
  });

  it('should count both stars of a pattern that is only a globstar as consumed input', () => {
    assert.strictEqual(picomatch.parse('**').consumed, '**');
  });

  it('should end a pattern with a trailing globstar segment with a globstar token', () => {
    const { tokens } = picomatch.parse('a/**');
    assert.strictEqual(tokens[tokens.length - 1].type, 'globstar');
  });

  it('should keep both stars in the value of a trailing globstar segment', () => {
    const { tokens } = picomatch.parse('a/**');
    assert.strictEqual(tokens[tokens.length - 1].value, '**');
  });

  it('should count both stars of a trailing globstar segment as consumed input', () => {
    assert.strictEqual(picomatch.parse('a/**').consumed, 'a/**');
  });

  it('should match the parent path when only one character follows a globstar and its slash', () => {
    assert.strictEqual(picomatch.isMatch('a', '@(a/**/)'), true);
    assert.strictEqual(picomatch.isMatch('ab', '@(a/**/)'), false);
  });

  it('should mark a globstar between two segments as a globstar token', () => {
    const token = picomatch.parse('a/**/b').tokens.find(token => token.value === '**');
    assert.strictEqual(token.type, 'globstar');
  });

  it('should flag the parsed state of a globstar between two segments', () => {
    assert.strictEqual(picomatch.parse('a/**/b').globstar, true);
  });

  it('should mark a leading globstar segment as a globstar token', () => {
    const { tokens } = picomatch.parse('**/a');
    assert.strictEqual(tokens[1].type, 'globstar');
  });

  it('should keep both stars in the value of a leading globstar segment', () => {
    const { tokens } = picomatch.parse('**/a');
    assert.strictEqual(tokens[1].value, '**');
  });

  it('should flag the parsed state of a leading globstar segment', () => {
    assert.strictEqual(picomatch.parse('**/a').globstar, true);
  });

  it('should replace the single star with the globstar when stars open a brace expression', () => {
    assert.strictEqual(picomatch.isMatch('b', '{**,a}'), true);
    assert.strictEqual(picomatch.isMatch('.b', '{**,a}'), false);
  });

  it('should flag the parsed state when text follows leading stars', () => {
    assert.strictEqual(picomatch.parse('**a').globstar, true);
  });

  it('should keep converting stars after plain text when the regex option is true', () => {
    assert.strictEqual(picomatch.isMatch('a/bcd', 'a/b*', { regex: true }), true);
  });

  it('should not match a dot segment with a dot star when the output is rebuilt', () => {
    assert.strictEqual(picomatch.isMatch('1/..', '{1..3}/.*'), false);
  });

  it('should keep the literal dot before a star when the output is rebuilt', () => {
    assert.strictEqual(picomatch.isMatch('1/.a', '{1..3}/.*'), true);
    assert.strictEqual(picomatch.isMatch('1/aa', '{1..3}/.*'), false);
  });

  it('should still require a character for a star segment when the output is rebuilt', () => {
    assert.strictEqual(picomatch.isMatch('1/a', '{1..3}/*'), true);
    assert.strictEqual(picomatch.isMatch('1/', '{1..3}/*'), false);
  });

  it('should escape the opening bracket when the only closing bracket is escaped', () => {
    assert.strictEqual(picomatch.isMatch('[a]', '[a\\]'), true);
  });

  it('should reject a bracket left open by an escaped closing bracket in strict mode', () => {
    assert.throws(() => picomatch.parse('[a\\]', { strictBrackets: true }), /Missing closing: "\]"/);
  });

  it('should reject a single unclosed brace in strict mode', () => {
    assert.throws(() => picomatch.parse('{a,b', { strictBrackets: true }), /Missing closing: "\}"/);
  });

  it('should escape the last literal opening brace in the output of an unclosed brace', () => {
    assert.strictEqual(picomatch.parse('[{]{a').output, '[\\{](a');
  });
});
