test('app.element.escapeHtml - escapes HTML entities', function () {
  assertEqual(app.element.escapeHtml('<div>'), '&lt;div&gt;')
  assertEqual(app.element.escapeHtml('a & b'), 'a &amp; b')
  assertEqual(app.element.escapeHtml('"test"'), '&quot;test&quot;')
  assertEqual(app.element.escapeHtml("'test'"), '&#39;test&#39;')
})

test('app.element.escapeHtml - handles empty string', function () {
  assertEqual(app.element.escapeHtml(''), '')
  assertEqual(app.element.escapeHtml(null), '')
})

test('app.element.escapeHtml - escapes all special characters', function () {
  var html = '<script>alert("XSS & \'injection\'")</script>',
    escaped = app.element.escapeHtml(html)
  
  assertEqual(escaped, '&lt;script&gt;alert(&quot;XSS &amp; &#39;injection&#39;&quot;)&lt;/script&gt;')
})

test('app.element.escapeHtml - prevents XSS when inserted', function () {
  var div = createElement('div'),
    malicious = '<img src=x onerror=alert(1)>',
    escaped = app.element.escapeHtml(malicious)
  
  div.innerHTML = escaped
  
  assertEqual(div.textContent, malicious).desc('displayed as text')
  assertEqual(div.querySelectorAll('img').length, 0).desc('no img tag created')
})

test('app.element.escapeHtml - preserves safe text', function () {
  var safe = 'Hello World 123',
    escaped = app.element.escapeHtml(safe)
  
  assertEqual(escaped, safe).desc('no changes to safe text')
})
