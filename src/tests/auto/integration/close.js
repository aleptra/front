test('close - closes details element', function () {
  var details = document.createElement('details')
  details.open = true
  document.body.appendChild(details)

  dom.close(details)

  assertFalse(details.open).desc('details closed')
  document.body.removeChild(details)
})

test('close - prevents recursion', function () {
  var details = document.createElement('details')
  details.open = true
  document.body.appendChild(details)

  // Set up a toggle listener that would cause recursion
  var toggleCount = 0
  details.addEventListener('toggle', function () {
    toggleCount++
    if (toggleCount < 5) { // Prevent infinite loop in test
      dom.close(details)
    }
  })

  dom.close(details)

  // Should only close once due to recursion prevention
  assertFalse(details.open).desc('details closed')
  assertTrue(toggleCount < 5).desc('recursion prevented')

  document.body.removeChild(details)
})

test('close - clears recursion flag after execution', function () {
  var details = document.createElement('details')
  details.open = true
  document.body.appendChild(details)

  dom.close(details)

  assertFalse(details._closingOrOpening).desc('flag cleared')
  document.body.removeChild(details)
})
