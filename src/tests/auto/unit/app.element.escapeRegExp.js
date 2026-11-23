test('app.element.escapeRegExp - escapes special characters', function () {
  assertEqual(app.element.escapeRegExp('a.b'), 'a\\.b')
  assertEqual(app.element.escapeRegExp('a*b'), 'a\\*b')
  assertEqual(app.element.escapeRegExp('a[b]c'), 'a\\[b\\]c')
  assertEqual(app.element.escapeRegExp('(a|b)'), '\\(a\\|b\\)')
})

test('app.element.escapeRegExp - escapes all regex metacharacters', function () {
  var special = '-/\\^$*+?.()|[]{}',
    escaped = app.element.escapeRegExp(special)

  // Each special char should be escaped
  assertEqual(escaped, '\\-\\/\\\\\\^\\$\\*\\+\\?\\.\\(\\)\\|\\[\\]\\{\\}')
})

test('app.element.escapeRegExp - preserves regular characters', function () {
  assertEqual(app.element.escapeRegExp('abc123'), 'abc123')
})

test('app.element.escapeRegExp - escaped string works in RegExp', function () {
  var pattern = 'test.value',
    escaped = app.element.escapeRegExp(pattern),
    regex = new RegExp(escaped),
    match = 'test.value'.match(regex)

  assertTrue(!!match).desc('literal match found')
  assertEqual('testXvalue'.match(regex), null).desc('wildcard . does not match')
})
