test('app.element.addListenerOnce - adds listener once', function () {
  var div = createElement('div')
  var callCount = 0
  var handler = function () { callCount++ }
  
  app.element.addListenerOnce(div, 'click', '_testListener', handler)
  app.element.addListenerOnce(div, 'click', '_testListener', handler)
  
  assertTrue(div._testListener).desc('flag set')
  
  div.click()
  assertEqual(callCount, 1).desc('handler called once despite double add')
})

test('app.element.addListenerOnce - sets flag before adding listener', function () {
  var div = createElement('div')
  var flagWasSet = false
  var handler = function () {
    if (div._flagTest) flagWasSet = true
  }
  
  app.element.addListenerOnce(div, 'click', '_flagTest', handler)
  div.click()
  
  assertTrue(flagWasSet).desc('flag was set before handler ran')
})

test('app.element.addListenerOnce - handles null element', function () {
  // Should not throw
  app.element.addListenerOnce(null, 'click', '_test', function () {})
})

test('app.element.addListenerOnce - different flags allow multiple listeners', function () {
  var div = createElement('div')
  var count1 = 0, count2 = 0
  
  app.element.addListenerOnce(div, 'click', '_listener1', function () { count1++ })
  app.element.addListenerOnce(div, 'click', '_listener2', function () { count2++ })
  
  div.click()
  
  assertEqual(count1, 1).desc('first listener called')
  assertEqual(count2, 1).desc('second listener called')
})
