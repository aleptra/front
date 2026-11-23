test('app.element.expandColorShades - expands black shades', function () {
  assertEqual(app.element.expandColorShades('black01'), 'rgba(0,0,0,.1)')
  assertEqual(app.element.expandColorShades('black05'), 'rgba(0,0,0,.5)')
  assertEqual(app.element.expandColorShades('black09'), 'rgba(0,0,0,.9)')
})

test('app.element.expandColorShades - expands white shades', function () {
  assertEqual(app.element.expandColorShades('white01'), 'rgba(255,255,255,.1)')
  assertEqual(app.element.expandColorShades('white05'), 'rgba(255,255,255,.5)')
  assertEqual(app.element.expandColorShades('white09'), 'rgba(255,255,255,.9)')
})

test('app.element.expandColorShades - preserves non-shade colors', function () {
  assertEqual(app.element.expandColorShades('red'), 'red')
  assertEqual(app.element.expandColorShades('#000'), '#000')
  assertEqual(app.element.expandColorShades('rgb(0,0,0)'), 'rgb(0,0,0)')
})

test('app.element.expandColorShades - expands multiple shades in string', function () {
  var result = app.element.expandColorShades('border: 1px solid black05; background: white03')
  assertTrue(result.indexOf('rgba(0,0,0,.5)') !== -1).desc('black shade expanded')
  assertTrue(result.indexOf('rgba(255,255,255,.3)') !== -1).desc('white shade expanded')
})

test('app.element.expandColorShades - handles null and undefined', function () {
  assertEqual(app.element.expandColorShades(null), null)
  assertEqual(app.element.expandColorShades(undefined), undefined)
})
