test('dom.apply - applies color style', function () {
  var div = createElement('div')
  div.lastRunAttribute = 'color'
  
  dom.apply(div, 'red')
  
  assertEqual(div.style.color, 'red')
})

test('dom.apply - expands color shades', function () {
  var div = createElement('div')
  div.lastRunAttribute = 'color'
  
  dom.apply(div, 'black05')
  
  assertEqual(div.style.color, 'rgba(0, 0, 0, 0.5)')
})

test('dom.apply - works with exec object', function () {
  var div = createElement('div')
  var execObj = {
    exec: {
      func: 'bgcolor',
      value: 'blue',
      element: div
    }
  }
  
  dom.apply(execObj)
  
  assertEqual(div.style.backgroundColor, 'blue')
})

test('dom.apply - handles margin style', function () {
  var div = createElement('div')
  div.lastRunAttribute = 'margin'
  
  dom.apply(div, '10px')
  
  assertEqual(div.style.margin, '10px')
})

test('dom.apply - handles padding style', function () {
  var div = createElement('div')
  div.lastRunAttribute = 'padding'
  
  dom.apply(div, '20')
  
  assertTrue(div.style.padding === '20px' || div.style.padding === '20').desc('padding applied with or without unit')
})

test('dom.apply - applies fontsize', function () {
  var div = createElement('div')
  div.lastRunAttribute = 'fontsize'
  
  dom.apply(div, '16px')
  
  assertEqual(div.style.fontSize, '16px')
})

test('dom.apply - handles display flex', function () {
  var div = createElement('div')
  div.lastRunAttribute = 'flex'
  
  dom.apply(div)
  
  assertEqual(div.style.display, 'flex')
})

test('dom.apply - handles display block', function () {
  var div = createElement('div')
  div.lastRunAttribute = 'block'
  
  dom.apply(div)
  
  assertEqual(div.style.display, 'block')
})
