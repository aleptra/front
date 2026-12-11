test('runtree - runs attributes on element and children', function () {
  var container = createElement('div')
  container.innerHTML = '<div id="parent" bold="true"><span id="child" italic="true">Original</span></div>'
  document.body.appendChild(container)
  var parent = container.querySelector('#parent')
  var child = container.querySelector('#child')

  app.call('runtree:#parent', { srcElement: parent })

  assertEqual(parent.style.fontWeight, 'bold')
  assertEqual(child.style.fontStyle, 'italic')

  document.body.removeChild(container)
})

test('runtree - resets content when originalHtml is restored', function () {
  var container = createElement('div')
  container.innerHTML = '<div id="parent" settext="ParentText"><span id="child" settext="ChildText">Original</span></div>'
  document.body.appendChild(container)
  var parent = container.querySelector('#parent')
  var child = container.querySelector('#child')

  // Save original HTML before modifying
  app.element.saveOriginalValues(parent)
  app.element.saveOriginalValues(child)

  // Modify the content after saving
  parent.innerHTML = '<span id="child" settext="ChildText">ModifiedParent</span>'

  // Now run with resetContent - should restore and then apply settext
  app.attributes.run([parent], [], false, true)

  // Should have reset to original and applied settext
  assertEqual(parent.textContent, 'ParentText')

  document.body.removeChild(container)
})
