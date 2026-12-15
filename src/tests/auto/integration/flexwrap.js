test('flexwrap - should set flex-wrap to wrap', function () {
  var expected = 'wrap'
  var testElement = createElement('div')
  app.call('flexwrap:#' + testElement.id + ':[wrap]')
  assertStyleEqual(testElement, 'flexWrap', expected)
})

test('flexwrap - should set flex-wrap to nowrap', function () {
  var expected = 'nowrap'
  var testElement = createElement('div')
  app.call('flexwrap:#' + testElement.id + ':[nowrap]')
  assertStyleEqual(testElement, 'flexWrap', expected)
})

test('flexwrap - should set flex-wrap to wrap-reverse', function () {
  var expected = 'wrap-reverse'
  var testElement = createElement('div')
  app.call('flexwrap:#' + testElement.id + ':[wrap-reverse]')
  assertStyleEqual(testElement, 'flexWrap', expected)
})
