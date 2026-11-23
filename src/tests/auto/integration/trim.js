test('trim - trims both sides by default', function () {
  var div = createElement('div')
  div.textContent = '  hello  '
  div.lastRunAttribute = 'trim'

  dom.trim(div)

  assertEqual(app.element.get(div), 'hello')
})

test('trim - trims left only', function () {
  var div = createElement('div')
  div.textContent = '  hello  '
  div.lastRunAttribute = 'trimleft'

  dom.trim(div)

  assertEqual(app.element.get(div), 'hello  ')
})

test('trim - trims right only', function () {
  var div = createElement('div')
  div.textContent = '  hello  '
  div.lastRunAttribute = 'trimright'

  dom.trim(div)

  assertEqual(app.element.get(div), '  hello')
})

test('trim - works with exec object', function () {
  var div = createElement('div')
  div.textContent = '  world  '
  var execObj = {
    exec: {
      func: 'trim',
      value: ' ',
      element: div
    }
  }

  dom.trim(execObj)

  assertEqual(app.element.get(div), 'world')
})

test('trim - trims custom character', function () {
  var div = createElement('div')
  div.textContent = 'xxhelloxx'

  dom.trim(div, 'x')

  assertEqual(app.element.get(div), 'hello')
})

test('trim - handles input elements', function () {
  var input = createElement('input')
  input.value = '  test  '
  input.lastRunAttribute = 'trim'

  dom.trim(input)

  assertEqual(input.value, 'test')
})
