test('open - opens details element', function () {
  var details = document.createElement('details')
  details.open = false
  document.body.appendChild(details)

  dom.open(details)

  assertTrue(details.open).desc('details opened')
  document.body.removeChild(details)
})

test('open - prevents recursion', function () {
  var details = document.createElement('details')
  details.open = false
  document.body.appendChild(details)

  // Set up a toggle listener that would cause recursion
  var toggleCount = 0
  details.addEventListener('toggle', function () {
    toggleCount++
    if (toggleCount < 5) { // Prevent infinite loop in test
      dom.open(details)
    }
  })

  dom.open(details)

  // Should only open once due to recursion prevention
  assertTrue(details.open).desc('details opened')
  assertTrue(toggleCount < 5).desc('recursion prevented')

  document.body.removeChild(details)
})

test('open - clears recursion flag after execution', function () {
  var details = document.createElement('details')
  details.open = false
  document.body.appendChild(details)

  dom.open(details)

  assertFalse(details._closingOrOpening).desc('flag cleared')
  document.body.removeChild(details)
})
