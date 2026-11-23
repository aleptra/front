test('show - restores original display value', function () {
  var div = createElement('div')
  div.style.display = 'flex'
  div.initDisplay = 'flex'

  dom.hide(div)
  dom.show(div)

  assertEqual(div.style.display, 'flex').desc('original display restored')
})

test('show - removes hide attribute', function () {
  var div = createElement('div')
  div.setAttribute('hide', 'true')

  dom.show(div)

  assertFalse(div.hasAttribute('hide')).desc('hide attribute removed')
})

test('show - works with selector string', function () {
  var div = createElement('div')
  div.style.display = 'block'
  div.initDisplay = 'block'
  dom.hide(div)

  dom.show('#' + div.id)

  assertEqual(div.style.display, 'block').desc('element shown via selector')
})

test('show - works after dom.hide', function () {
  var div = createElement('div')
  div.style.display = 'grid'

  dom.hide(div)
  assertTrue(div.style.cssText.indexOf('display: none') !== -1).desc('hidden first')

  dom.show(div)
  assertEqual(div.style.display, 'grid').desc('restored to original')
})

test('show - handles element with no initDisplay', function () {
  var div = createElement('div')

  // Should not throw
  dom.show(div)

  // initDisplay might be undefined, that's ok
  assertTrue(true).desc('did not throw')
})
