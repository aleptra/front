test('app.element.splitBindings - splits binding string', function () {
  var bindings = app.element.splitBindings('var1:val1;var2:val2')
  assertEqual(bindings.length, 2)
  assertEqual(bindings[0][0], 'var1')
  assertEqual(bindings[0][1], 'val1')
  assertEqual(bindings[1][0], 'var2')
  assertEqual(bindings[1][1], 'val2')
})

test('app.element.splitBindings - handles colons in values', function () {
  var bindings = app.element.splitBindings('url:http://example.com')
  assertEqual(bindings[0][0], 'url')
  assertEqual(bindings[0][1], 'http://example.com')
})

test('app.element.splitBindings - returns empty for empty string', function () {
  var bindings = app.element.splitBindings('')
  assertEqual(bindings.length, 0)
})

test('app.element.splitBindings - skips empty segments', function () {
  var bindings = app.element.splitBindings('var1:val1;;var2:val2')
  assertEqual(bindings.length, 2).desc('empty segment skipped')
})
