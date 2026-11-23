test('app.element.trimWhitespace - trims whitespace', function () {
  assertEqual(app.element.trimWhitespace('  hello  '), 'hello')
  assertEqual(app.element.trimWhitespace('\thello\t'), 'hello')
  assertEqual(app.element.trimWhitespace('\n\nhello\n\n'), 'hello')
})

test('app.element.trimWhitespace - handles empty string', function () {
  assertEqual(app.element.trimWhitespace(''), '')
  assertEqual(app.element.trimWhitespace(null), '')
})

test('app.element.trimWhitespace - preserves internal whitespace', function () {
  assertEqual(app.element.trimWhitespace('  hello  world  '), 'hello  world')
})

test('app.element.trimWhitespace - handles string with only whitespace', function () {
  assertEqual(app.element.trimWhitespace('   \t\n  '), '')
})

test('app.element.trimWhitespace - handles string with no whitespace', function () {
  assertEqual(app.element.trimWhitespace('hello'), 'hello')
})
