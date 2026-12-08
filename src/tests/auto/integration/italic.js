test('italic - should make text italic in element content', function () {
  var expected = 'italic'
  var testElement = createElement('div')
  app.call('italic:#' + testElement.id)
  assertStyleEqual(testElement, 'fontStyle', expected)
})