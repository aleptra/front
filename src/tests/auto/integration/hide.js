test('hide - hides element with display none', function () {
  var div = createElement('div')
  div.style.display = 'block'

  dom.hide(div)

  assertTrue(div.style.cssText.indexOf('display: none') !== -1).desc('display none applied')
})

test('hide - hides element with visibility hidden when prop is true', function () {
  var div = createElement('div')
  div.style.display = 'block'

  dom.hide(div, true)

  assertTrue(div.style.cssText.indexOf('visibility: hidden') !== -1).desc('visibility hidden applied')
})

test('hide - saves original display value', function () {
  var div = createElement('div')
  div.style.display = 'flex'

  dom.hide(div)

  assertEqual(div.initDisplay, 'flex').desc('original display saved')
})

test('hide - works with selector string', function () {
  var div = createElement('div')

  dom.hide('#' + div.id)

  assertTrue(div.style.cssText.indexOf('display: none') !== -1).desc('element hidden via selector')
})

test('hide - works with exec object', function () {
  var div = createElement('div')
  var execObj = {
    exec: {
      element: div
    }
  }

  dom.hide(execObj)

  assertTrue(div.style.cssText.indexOf('display: none') !== -1).desc('element hidden via exec')
})

test('hide - does not overwrite initDisplay on second call', function () {
  var div = createElement('div')
  div.style.display = 'block'

  dom.hide(div)
  assertEqual(div.initDisplay, 'block')

  div.style.display = 'inline'
  dom.hide(div)

  assertEqual(div.initDisplay, 'block').desc('original display preserved')
})
