test('app.element.preventRecursion - prevents recursive execution', function () {
  var div = createElement('div')
  var callCount = 0
  
  app.element.preventRecursion(div, '_testFlag', function () {
    callCount++
    // Try to call recursively
    app.element.preventRecursion(div, '_testFlag', function () {
      callCount++
    })
  })
  
  assertEqual(callCount, 1).desc('callback executed only once')
  assertFalse(div._testFlag).desc('flag cleared after execution')
})

test('app.element.preventRecursion - clears flag even on error', function () {
  var div = createElement('div')
  
  try {
    app.element.preventRecursion(div, '_errorFlag', function () {
      throw new Error('test error')
    })
  } catch (e) {
    // Expected
  }
  
  assertFalse(div._errorFlag).desc('flag cleared after error')
})
