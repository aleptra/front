test('app.element.getExecParams - extracts from exec object', function () {
  var div = createElement('div')
  var obj = {
    exec: {
      func: 'settext',
      value: 'hello',
      element: div,
      attribute: 'data-attr',
      subElement: null
    }
  }
  var params = app.element.getExecParams(obj)
  assertEqual(params.func, 'settext')
  assertEqual(params.value, 'hello')
  assertEqual(params.element, div)
  assertEqual(params.attribute, 'data-attr')
})

test('app.element.getExecParams - returns defaults when no exec', function () {
  var div = createElement('div')
  div.lastRunAttribute = 'sethtml'
  var params = app.element.getExecParams(div, 'default-value')
  assertEqual(params.func, 'sethtml')
  assertEqual(params.value, 'default-value')
  assertEqual(params.element, div)
  assertEqual(params.attribute, null)
})
