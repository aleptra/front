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
