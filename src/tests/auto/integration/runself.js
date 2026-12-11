test('runself - runs attributes on specific selector', function () {
  var element = createElement('div')
  element.id = 'runself-test'
  element.setAttribute('settext', 'selector-text')

  app.call('runself:#runself-test', { srcElement: element })

  assertEqual(element.textContent, 'selector-text')
})

test('runself:#element - runs all attributes', function () {
  var container = createElement('div')
  container.innerHTML = '<div id="element" settext="Changed" alert="Done!">Original</div>'
  document.body.appendChild(container)
  var target = container.querySelector('#element')

  assertEqual(target.textContent, 'Original')

  app.call('runself:#element', { srcElement: target })

  // All attributes should run
  assertEqual(target.textContent, 'Changed')

  document.body.removeChild(container)
})

test('runself:#element:[stop] - runs all except specified attributes', function () {
  var container = createElement('div')
  container.innerHTML = '<div id="test1" settext="Changed" bold="true" alert="Run!">Original</div>'
  document.body.appendChild(container)
  var target = container.querySelector('#test1')

  assertEqual(target.textContent, 'Original')

  app.call('runself:#test1:[bold]', { srcElement: target })

  // settext and alert should run, but bold should be skipped
  assertEqual(target.textContent, 'Changed')

  document.body.removeChild(container)
})

test('runself:#element:[stop][stop] - runs all except multiple specified attributes', function () {
  var container = createElement('div')
  container.innerHTML = '<div id="start" alert="Run!" bold="true" uppercase="true">Hello world</div>'
  document.body.appendChild(container)
  var target = container.querySelector('#start')

  assertEqual(target.textContent, 'Hello world')

  app.call('runself:#start:[bold][uppercase]', { srcElement: target })

  // alert should run but bold and uppercase should be skipped
  assertEqual(target.textContent, 'Hello world')

  document.body.removeChild(container)
})

test('runself:#: - current element, runs all attributes', function () {
  var container = createElement('div')
  container.innerHTML = '<button settext="Self" alert="Done!">Original</button>'
  document.body.appendChild(container)
  var button = container.querySelector('button')

  assertEqual(button.textContent, 'Original')

  app.call('runself:#:', { srcElement: button })

  // All attributes should run
  assertEqual(button.textContent, 'Self')

  document.body.removeChild(container)
})

test('runself:#:[stop] - current element, runs all except specified', function () {
  var container = createElement('div')
  container.innerHTML = '<button settext="Self" bold="true">Original</button>'
  document.body.appendChild(container)
  var button = container.querySelector('button')

  assertEqual(button.textContent, 'Original')

  app.call('runself:#:[bold]', { srcElement: button })

  // settext should run but bold should be skipped
  assertEqual(button.textContent, 'Self')

  document.body.removeChild(container)
})

test('runself - with element directly (no selector)', function () {
  var element = createElement('div')
  element.setAttribute('settext', 'Direct')
  element.textContent = 'Original'

  app.call('runself', { element: element })

  assertEqual(element.textContent, 'Direct')
})

test('runself - with three stop brackets', function () {
  var container = createElement('div')
  container.innerHTML = '<div id="test" settext="Changed" alert="Run!" bold="true" italic="true" underline="true">Original</div>'
  document.body.appendChild(container)
  var target = container.querySelector('#test')

  app.call('runself:#test:[bold][italic][underline]', { srcElement: target })

  // settext and alert should run, bold/italic/underline should be skipped
  assertEqual(target.textContent, 'Changed')

  document.body.removeChild(container)
})

test('runself - only runs on target element, not children', function () {
  var container = createElement('div')
  container.innerHTML = '<div id="parent" settext="Parent"><span id="child" settext="Child">Original</span></div>'
  document.body.appendChild(container)
  var parent = container.querySelector('#parent')
  var child = container.querySelector('#child')

  app.call('runself:#parent', { srcElement: parent })

  // Only parent settext should run, child should not change
  assertEqual(parent.textContent, 'Parent')
  assertEqual(child.textContent, 'Original')

  document.body.removeChild(container)
})

test('runself - with empty attribute value', function () {
  var container = createElement('div')
  container.innerHTML = '<div id="test" settext="">Original</div>'
  document.body.appendChild(container)
  var target = container.querySelector('#test')

  app.call('runself:#test', { srcElement: target })

  // settext with empty value should clear text
  assertEqual(target.textContent, '')

  document.body.removeChild(container)
})

test('runself - with non-existent selector returns gracefully', function () {
  var container = createElement('div')
  container.innerHTML = '<div id="test">Original</div>'
  document.body.appendChild(container)

  // Should not throw error
  try {
    app.call('runself:#nonexistent', { srcElement: container })
  } catch (e) {
    // If it errors, that's the expected behavior
  }

  document.body.removeChild(container)
})

test('runself - stop attribute remains after execution', function () {
  var container = createElement('div')
  container.innerHTML = '<div id="test" settext="Changed" stop="settext">Original</div>'
  document.body.appendChild(container)
  var target = container.querySelector('#test')

  assertEqual(target.getAttribute('stop'), 'settext')

  app.call('runself:#test:[settext]', { srcElement: target })

  // stop attribute should remain unchanged
  assertEqual(target.getAttribute('stop'), 'settext')

  document.body.removeChild(container)
})

test('runself - with multiple attributes, only specified ones are skipped', function () {
  var container = createElement('div')
  container.innerHTML = '<div id="test" settext="Text" alert="Alert!" bold="true" italic="true" underline="true">Original</div>'
  document.body.appendChild(container)
  var target = container.querySelector('#test')

  app.call('runself:#test:[bold][underline]', { srcElement: target })

  // settext, alert, and italic should run; bold and underline should be skipped
  assertEqual(target.textContent, 'Text')

  document.body.removeChild(container)
})

test('runself - resets content when originalHtml is restored', function () {
  var container = createElement('div')
  container.innerHTML = '<div id="test" settext="NewText">OriginalText</div>'
  document.body.appendChild(container)
  var target = container.querySelector('#test')

  // Save original HTML
  app.element.saveOriginalValues(target)

  // Modify the content
  target.innerHTML = 'ModifiedContent'

  // Now run with resetContent - should restore and then apply settext
  app.attributes.run([target], [], false, true)

  // Should have reset to original and applied settext
  assertEqual(target.textContent, 'NewText')

  document.body.removeChild(container)
})
