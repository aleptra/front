test('app.element.getAttributeOr - returns attribute value', function () {
  var div = createElement('div')
  div.setAttribute('data-test', 'value')
  
  assertEqual(app.element.getAttributeOr(div, 'data-test', 'default'), 'value')
})

test('app.element.getAttributeOr - returns default when missing', function () {
  var div = createElement('div')
  
  assertEqual(app.element.getAttributeOr(div, 'nonexistent', 'default'), 'default')
})

test('app.element.getAttributeOr - handles null element', function () {
  assertEqual(app.element.getAttributeOr(null, 'attr', 'default'), 'default')
})

test('app.element.getAttributeOr - returns empty string attribute', function () {
  var div = createElement('div')
  div.setAttribute('data-empty', '')
  
  assertEqual(app.element.getAttributeOr(div, 'data-empty', 'default'), '')
})
