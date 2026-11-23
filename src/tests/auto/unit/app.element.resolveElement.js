test('app.element.resolveElement - resolves from exec object', function () {
  var div = createElement('div')
  var execObj = {
    exec: {
      element: div
    }
  }
  assertEqual(app.element.resolveElement(execObj), div)
})

test('app.element.resolveElement - resolves from HTMLElement', function () {
  var div = createElement('div')
  assertEqual(app.element.resolveElement(div), div)
})

test('app.element.resolveElement - resolves from selector string', function () {
  var div = createElement('div')
  var result = app.element.resolveElement('#' + div.id)
  assertEqual(result, div)
})

test('app.element.resolveElement - returns null for falsy input', function () {
  assertEqual(app.element.resolveElement(null), null)
  assertEqual(app.element.resolveElement(undefined), null)
})
