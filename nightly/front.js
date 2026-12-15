/**
 * @license
 * Copyright © 2020 Aleptra.
 * Josef Gabrielsson
 *
 * This source code is licensed under the MIT-style license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * This project uses ECMAScript 5 for compatibility with older JavaScript engines.
 */

var dom = {
  _uniqueId: 0,
  _bindfieldPos: 0,

  _actionMap: {
    'trimleft': 'trim',
    'trimright': 'trim',
    'insertafterbegin': 'insert',
    'insertafterend': 'insert',
    'insertbeforebegin': 'insert',
    'insertbeforeend': 'insert',
    'movebefore': 'move',
    'moveafter': 'move',
    'movebeforebegin': 'move',
    'moveafterbegin': 'move',
    'movebeforeend': 'move',
    'moveafterend': 'move',
    'prependattr': 'insert',
    'setaction': 'set2',
    'setattr': 'set2',
    'setmax': 'set2',
    'settext': 'set2',
    'sethtml': 'set2',
    'sethref': 'set2',
    'setqueryhref': 'set2',
    'setvalue': 'set2',
    'setid': 'set2',
    'setname': 'set2',
    'setsrc': 'set2',
    'bindappend': 'bind',
    'bindvar': 'bind',
    'bindquery': 'bind',
    'bindasset': 'bind',
    'bindglobal': 'bind',
    'bindfield': 'bind',
    'resetvalue': 'reset',
    'togglevalue': 'toggle',
    'toggledisplay': 'toggle',
    'maptext': 'map',
    'maprun': 'map',
    'mapclass': 'map',
    'mapmargin': 'map',
    'mapbindvar': 'map',
    'align': 'apply',
    'valign': 'apply',
    'alignitems': 'apply',
    'alignself': 'apply',
    'color': 'apply',
    'border': 'apply',
    'absolute': 'apply',
    'borderleft': 'apply',
    'borderright': 'apply',
    'borderbottom': 'apply',
    'bordercolor': 'apply',
    'bottom': 'apply',
    'bordertop': 'apply',
    'outline': 'apply',
    'outlinecolor': 'apply',
    'outlineoffset': 'apply',
    'outlinestyle': 'apply',
    'outlinewidth': 'apply',
    'bgimage': 'apply',
    'bgcolor': 'apply',
    'bold': 'apply',
    'italic': 'apply',
    'boxshadow': 'apply',
    'cursor': 'apply',
    'margin': 'apply',
    'margintop': 'apply',
    'marginbottom': 'apply',
    'marginleft': 'apply',
    'marginright': 'apply',
    'minheight': 'apply',
    'minwidth': 'apply',
    'maxheight': 'apply',
    'maxwidth': 'apply',
    'gap': 'apply',
    'grid': 'apply',
    'gridarea': 'apply',
    'gridcolumns': 'apply',
    'gridrows': 'apply',
    'gridcolumn': 'apply',
    'gridrow': 'apply',
    'fixed': 'apply',
    'font': 'apply',
    'fontsize': 'apply',
    'letterspacing': 'apply',
    'flex': 'apply',
    'flexgrow': 'apply',
    'flexitem': 'apply',
    'flexdirection': 'apply',
    'flexwrap': 'apply',
    'float': 'apply',
    'justifycontent': 'apply',
    'height': 'apply',
    'inherit': 'apply',
    'initial': 'apply',
    'block': 'apply',
    'inline': 'apply',
    'inlineblock': 'apply',
    'left': 'apply',
    'lineheight': 'apply',
    'overflow': 'apply',
    'overflowx': 'apply',
    'overflowy': 'apply',
    'padding': 'apply',
    'paddingtop': 'apply',
    'paddingbottom': 'apply',
    'paddingleft': 'apply',
    'paddingright': 'apply',
    'placeholdercolor': 'apply',
    'radius': 'apply',
    'relative': 'apply',
    'sticky': 'apply',
    'resize': 'apply',
    'right': 'apply',
    'table': 'apply',
    'textshadow': 'apply',
    'transform': 'apply',
    'top': 'apply',
    'unset': 'apply',
    'underline': 'apply',
    'width': 'apply',
    'wordbreak': 'apply',
    'whitespace': 'apply',
    'zindex': 'apply',
    'zoom': 'apply'
  },
  _eventMap: {
    'click': 'clicked',
    'enable': 'enabled',
    'disable': 'disabled',
    'focus': 'focused',
    'submit': 'submitted'
  },

  /**
   * @function move
   * @memberof dom
   */
  move: function (object, value) {
    var move, to
    if (object.exec) {
      move = object.exec.func
      to = object.exec.subElement
      object = object.exec.element
    } else {
      move = object.lastRunAttribute
      to = app.element.select(value)
    }

    move = move.replace('move', '')
    switch (move) {
      case 'before':
      case 'beforebegin':
        if (object && to && to.parentNode) to.parentNode.insertBefore(object, to)
        break
      case 'after':
      case 'afterend':
        if (object && to && to.parentNode) to.parentNode.insertBefore(object, to.nextSibling)
        break
      case 'afterbegin':
        if (object && to) to.insertBefore(object, to.firstChild)
        break
      default:
        if (object && to) to.appendChild(object)
    }
  },

  /**
   * @function toggle
   * @memberof dom
   */
  toggle: function (el) {
    var func = el.exec.func
    if (el.exec) el = el.exec.element
    var ontoggle = el.attributes.ontoggle && el.attributes.ontoggle.value,
      tag = el.localName,
      type = el.type

    switch (func) {
      case 'toggledisplay':
        // If element is hidden, show it; otherwise, hide it
        if (el.style.display === 'none' || window.getComputedStyle(el).display === 'none') {
          el.style.display = el._originalDisplay || '' // restore previous display or default
        } else {
          el._originalDisplay = window.getComputedStyle(el).display // remember original
          el.style.display = 'none'
        }
        break
    }

    if (!el.originalClassList) {
      el.originalClassList = [].slice.call(el.classList).join(' ')
    }

    var match = el.originalClassList.match(/(\S+)\s*_dn\b/)
    if (match) el.classList.toggle(match[0])

    if (ontoggle) {
      var normalize = ontoggle.replace(']', '').split('[')
      app.exec('app.element.' + normalize[0], { element: el, value: normalize[1] })
    }

    switch (tag) {
      case 'input':
        if (type === 'checkbox') el.value = el.checked === true ? '1' : '0'
        break
    }
  },

  /**
   * @function disable
   * @memberof dom
   */
  disable: function (element) {
    element = app.element.resolveElement(element)
    if (!element) return

    element.disabled = true
    element.wheel = false

    element.addEventListener('click', function (e) {
      if (element.disabled) {
        e.preventDefault()
        e.stopPropagation()
      }
    })

    element.addEventListener('wheel', function (e) {
      if (!element.wheel) {
        e.preventDefault()
        e.stopPropagation()
      }
    })
  },

  /**
   * @function clone
   * @memberof dom
   */
  clone: function (element, value) {
    element = app.element.resolveCall(element, value)

    var from = element.call.subElement || app.element.select(element.call.value),
      to = element.call.element

    if (!from || !to) return
    var clone = from.cloneNode(true)
    clone.removeAttribute('id')
    to.innerHTML = to.getAttribute('inherit') === 'false' ? clone.innerHTML : ''
    if (to.getAttribute('inherit') !== 'false') to.appendChild(clone)
  },

  /**
   * @function hide
   * @memberof dom
   */
  hide: function (object, prop) {
    if (object && object.exec) object = object.exec.element
    var el = object instanceof Object ? object : app.element.select(object) // Todo: Remove in future.
    if (el) {
      if (!('initDisplay' in el)) {
        el.initDisplay = el.style.display || ''
      }
      value = prop ? 'visibility: hidden' : 'display: none'
      el.style.cssText += value + ' !important'
      el.offsetHeight
    }
  },

  /**
   * @function hrefhost
   * @memberof dom
   */
  hrefhost: function (el) {
    if (el.length < 1) return
    var value = el.getAttribute('hrefhost'),
      parts = value.split(':'),
      host = parts[0],
      folder = parts[1] && parts[1].replace(/[\[\]]/g, '')

    // Get the first segment of the current pathname.
    var test2 = location.pathname.split('/')[1]

    // Check if the host from hrefhost matches the current location.hostname
    if (host === location.hostname) {
      el.href = test2 === '' ? '/' : '/' + folder + '/'
    } else {
      el.href = '/'
    }
    app.baseHref = el.href
  },

  /**
   * @function show
   * @memberof dom
   */
  show: function (element, value) {
    element = element instanceof Object ? element : app.element.select(element) // Todo: Remove in future.
    var el = app.element.resolveCall(element, value)

    if (el) {
      el.style.display = el.initDisplay
      el.removeAttribute('hide')
      el.offsetHeight
    }
  },

  /**
   * @function close
   * @memberof dom
   * @desc Close elements
   */
  close: function (element) {
    element = app.element.resolveCall(element)
    var target = element.exec ? element.exec.element : element
    app.element.preventRecursion(target, '_closingOrOpening', function () {
      if (target.localName === 'details') {
        target.open = false
      } else if (target.localName === 'dialog') {
        target.close()
      }
    })
  },
  /**
   * @function open
   * @memberof dom
   * @desc Open elements
   */
  open: function (element) {
    element = app.element.resolveCall(element)
    var target = element.exec ? element.exec.element : element
    app.element.preventRecursion(target, '_closingOrOpening', function () {
      if (target.localName === 'details') {
        target.open = true
      } else if (target.localName === 'dialog') {
        target.showModal()
      }
    })
  },

  /**
   * @function click
   * @memberof dom
   * @desc Trigger click on element
   */
  click: function (element, value) {
    element = app.element.resolveCall(element, value)
    app.click(element)
  },

  /**
   * @function apply
   * @memberof dom
   * @param {*} element
   * @param {*} value
   */
  apply: function (element, value) {
    var params = app.element.getExecParams(element, value)
    var func = params.func
    value = params.value
    element = params.element

    var attr = func.replace(/(top|bottom|left|right)$/g, function (match) {
      return match.charAt(0).toUpperCase() + match.slice(1)
    })

    // placeholdercolor falls back to the element's color, before shades expand.
    if (attr === 'placeholdercolor' && !value) value = element.getAttribute('color') || ''

    // Shades: white and black.
    if (/color|shadow|border|outline/i.test(attr)) value = app.element.expandColorShades(value)

    _styleMap = {
      align: 'textAlign',
      alignitems: 'alignItems',
      alignself: 'alignSelf',
      bgcolor: 'backgroundColor',
      bordercolor: 'borderColor',
      boxshadow: 'boxShadow',
      fontsize: 'fontSize',
      flexdirection: 'flexDirection',
      flexwrap: 'flexWrap',
      gridarea: 'gridArea',
      gridrow: 'gridRow',
      gridcolumn: 'gridColumn',
      gridcolumns: 'gridTemplateColumns',
      gridrows: 'gridTemplateRows',
      justifycontent: 'justifyContent',
      letterspacing: 'letterSpacing',
      lineheight: 'lineHeight',
      flexgrow: 'flexGrow',
      zindex: 'zIndex',
      minwidth: 'minWidth',
      minheight: 'minHeight',
      maxheight: 'maxHeight',
      maxwidth: 'maxWidth',
      outlinecolor: 'outlineColor',
      outlineoffset: 'outlineOffset',
      outlinestyle: 'outlineStyle',
      outlinewidth: 'outlineWidth',
      overflowx: 'overflowX',
      overflowy: 'overflowY',
      radius: 'borderRadius',
      textshadow: 'textShadow',
      valign: 'verticalAlign',
      wordbreak: 'wordBreak',
      whitespace: 'whiteSpace',
    }

    attr = _styleMap[attr] || attr

    switch (attr) {
      case 'bgimage':
        var parts = value.split(' '),
          url = parts[0],
          size = parts[1],
          repeat = parts[2],
          position = parts[3]

        element.style.backgroundImage = 'url(' + url + ')'
        element.style.backgroundRepeat = repeat
        element.style.backgroundSize = size
        element.style.backgroundPosition = position
        return
      case 'bold':
        value = attr
        attr = 'fontWeight'
        break
      case 'italic':
        value = attr
        attr = 'fontStyle'
        break
      case 'font':
        var parts = value.trim().split(/\s+/)
        attr = 'fontSize'
        value = parts.length > 1 ? parts.shift() : '100%'
        element.style.fontFamily = parts.join(' ') || value
        break
      case 'block':
      case 'grid':
      case 'flex':
      case 'table':
      case 'inline':
        value = attr
        attr = 'display'
        break
      case 'inlineblock':
        value = 'inline-block'
        attr = 'display'
        break
      case 'flexitem':
        attr = 'flex'
        break
      case 'underline':
        element.style.textDecoration = 'underline'
        element.style.textUnderlinePosition = 'under'
        return
      case 'zoom':
        element.style.lineHeight = 'normal'
        break
      case 'placeholdercolor':
        if (!value) return
        if (!element.id) dom.setUniqueId(element)
        var s = document.getElementById('ph-' + element.id)
        if (s) s.parentNode.removeChild(s)
        s = document.createElement('style')
        s.id = 'ph-' + element.id
        s.innerHTML = '#' + element.id + '::placeholder { color: ' + value + ' !important; }'
        document.body.appendChild(s)
        return
      case 'Top':
      case 'Bottom':
      case 'Left':
      case 'Right':
        attr = attr.toLowerCase()
        break
      case 'fixed':
      case 'absolute':
      case 'relative':
      case 'sticky':
        value = attr
        attr = 'position'
        break
      default:
        // Handle "unset:property" or "inherit:property" syntax
        var specialMatch = func.trim().match(/^(unset|inherit|initial)$/i)
        if (specialMatch) {
          attr = value
          value = func
        }
    }

    element.style[attr] = value
    // Let css decide the unit: a bare number it rejected only needs px.
    if (!element.style[attr] && /^-?\d*\.?\d+$/.test(value)) element.style[attr] = value + 'px'
  },

  /**
   * @function bind
   * @memberof dom
   */
  bind: function (object, value, target) {
    value = object.exec ? object.exec.value.join(':') : value,
      object = object.exec ? object.exec.element : object,
      attr = object.exec ? object.exec.func : object.lastRunAttribute,
      bindings = value.split(';')

    for (var i = 0; i < bindings.length; i++) {
      var binding = bindings[i].split(':'),
        replaceVariable = binding[0],
        replaceValue = binding[1]

      switch (attr) {
        case 'bindappend':
          // FIX: Reset attributes on the first binding iteration to restore variables (e.g. {ph})
          if (i === 0) app.variables.reset.attributes(object)

          var parts = replaceVariable.split('.'),
            element = parts[0],
            attrValue = parts[1]
          var target = app.element.select(element),
            content = app.element.get(target, false, false, attrValue ? attrValue : false)

          app.variables.update.content(object, replaceValue, content)
          app.variables.update.attributes(object, replaceValue, content)
          break
        case 'bindvar':
          var ownBinding = (object.getAttribute('bindvar') || object.getAttribute('var')) || '',
            bindings = ownBinding ? ownBinding.split(';') : [],
            map = {}

          var sources = [app.srcTemplate.bindvar, this.bind.include]
          for (var s = 0; s < sources.length; s++) {
            if (!sources[s]) continue
            var parts = sources[s].split(';')
            for (var i = 0; i < parts.length; i++) {
              var p = parts[i].split(':')
              map[p[0].trim()] = p.slice(1).join(':').trim()
            }
          }

          for (var i = 0; i < bindings.length; i++) {
            var bp = bindings[i].split(':'),
              replaceVariable = bp[0].trim(),
              replaceValue = bp.slice(1).join(':').trim() || map[replaceVariable] || ''

            app.variables.update.content(object, replaceVariable, replaceValue)
            app.variables.update.attributes(object, replaceVariable, replaceValue)
          }

          return
        case 'bindquery':
          replaceValue = app.querystrings.get(false, replaceValue)
          break
        case 'bindglobal':
          replaceValue = app.element.getPropertyByPath(app.globals, replaceValue)
          break
        case 'bindasset':
          var keys = replaceValue.split('.'),
            cache = app.caches.get('session', 'var', keys[0]) || app.caches.get('window', 'var', keys[0]) // Resolve from session cache or in-memory var cache.
          app.log.info()('Binding asset: ' + keys)
          if (cache && cache.data) {
            var value = cache.data
            for (var j = 1; j < keys.length; j++) {
              if (value.hasOwnProperty(keys[j])) {
                value = value[keys[j]]
              } else {
                console.error('Key ' + keys[j] + ' does not exist on the value object')
                return
              }
            }

            replaceValue = value
          }
          break
        case 'bindfield':
          var binding = object.getAttribute('bindfield'),
            bindings = binding ? binding.split(';') : []

          for (var i = 0; i < bindings.length; i++) {
            var bindingParts = bindings[i].split(':') || [],
              replaceVariable = bindingParts[0],
              replaceValue = bindingParts[1]

            // object = input element (has bindfield attribute)
            // target = data element (looked up by selector)
            var target = app.element.select(replaceValue)

            var type = object.type,
              bindfieldif = object.attributes && object.attributes.bindfieldif,
              reloadContent = (object.getAttribute && object.getAttribute('bindfieldreloadcontent') === 'false') ? false : true,
              fieldif = bindfieldif && bindfieldif.value.split(':'),
              replaceVariableNew = replaceVariable

            // Initialize data element with current input value
            if (target) {
              app.element.saveOriginalValues(target)
              var resolvedValue = app.element.resolveBindingValue(target, replaceVariableNew, object.value)
              app.variables.update.content(target, replaceVariableNew, resolvedValue)
              app.variables.update.attributes(target, replaceVariableNew, resolvedValue)
            }

            var listenerKey = '_bf_' + replaceVariableNew + '_' + replaceValue
            switch (type) {
              case 'text':
              case 'search':
              case '':
                app.element.addListenerOnce(object, 'keyup', listenerKey, (function (rv, rvn, rc, ff) {
                  return function (e) {
                    if ([9, 16, 17, 18, 20, 27, 37, 38, 39, 40, 91, 93].indexOf(e.keyCode) !== -1) return
                    var obj = app.element.select(rv)
                    if (!obj) return
                    app.element.saveOriginalValues(obj)
                    object.startBind = true
                    if (ff && ff[1] !== object.lastPressedKey) {
                      object.startBind = false
                      object.lastPressedKey = false
                    }
                    if (object.startBind) {
                      app.variables.update.attributes(obj, rvn, object.value, { reset: true, reloadContent: rc })
                      app.variables.update.content(obj, rvn, object.value)
                      app.element.runOnEvent({ exec: { func: 'bindfield', element: obj } })
                    }
                    if (object.startSubmit) {
                      app.call(object.startSubmit, { element: object })
                      object.startSubmit = false
                    }
                  }
                })(replaceValue, replaceVariableNew, reloadContent, fieldif))
                break
              case 'select-one':
                app.element.addListenerOnce(object, 'change', listenerKey, (function (rv, rvn) {
                  return function () {
                    var obj = app.element.select(rv)
                    if (!obj) return
                    var value = object.options[object.selectedIndex].value
                    app.variables.update.attributes(obj, rvn, object.value, { reset: true, exclude: ['bind'] })
                    app.variables.update.content(obj, rvn, value)
                    app.element.runOnEvent({ exec: { func: 'bindfield', element: obj } })
                  }
                })(replaceValue, replaceVariableNew))
                break
            }
          }
          continue
      }

      app.variables.update.attributes(object, replaceVariable, replaceValue)
      app.variables.update.content(object, replaceVariable, replaceValue)
      app.element.onchange(object, attr, true)
    }
  },

  /**
   * @function state
   * @memberof dom
   * @param {HTMLElement} object
   * @param {string} value - The in-memory state key.
   * @desc Binds form controls and output elements to app.state.
   */
  state: function (object, value) {
    var key = value && value.trim ? value.trim() : value,
      isControl = object.localName === 'input' || object.localName === 'select' || object.localName === 'textarea'

    if (!key || !app.state) return

    function render(stateValue) {
      stateValue = stateValue === undefined || stateValue === null ? '' : String(stateValue)
      if (isControl) {
        if (app.element.get(object) !== stateValue) app.element.set(object, stateValue)
        return
      }

      var template = object._stateTemplate
      if (template === undefined) template = object._stateTemplate = object.innerHTML
      if (template.indexOf('{state') !== -1) {
        object.originalHtml = template
        app.element.resetContent(object)
        app.variables.update.content(object, 'state', stateValue)
      } else {
        object.textContent = stateValue
      }
    }

    if (!object._stateSubscribed) {
      object._stateSubscribed = true
      object._stateUnsubscribe = app.state.subscribe(function (state) {
        render(state[key])
        if (object.getAttribute('onstate')) {
          object.executed = object.executed || {}
          app.element.runOnEvent({ exec: { func: 'state', element: object } })
        }
      })
    }

    var current = app.state.get(key)
    if (isControl && current === undefined) app.state.set(key, app.element.get(object))
    else render(current)

    if (isControl && !object._stateChangeHandler) {
      object._stateChangeHandler = function () { app.state.set(key, app.element.get(object)) }
      app.listeners.add(object, 'change', object._stateChangeHandler)
      if (object.localName === 'input' || object.localName === 'textarea') {
        app.listeners.add(object, 'input', object._stateChangeHandler)
      }
    }
  },

  /**
   * @function statebind
   * @memberof dom
   * @param {HTMLElement} object
   * @param {string} value - Variable and state key, e.g. "s:docVersion".
   * @desc Binds an application state value into element attributes without replacing content.
   */
  statebind: function (object, value) {
    var binding = (value || '').split(':'),
      variable = binding.shift().trim(),
      key = binding.join(':').trim()

    if (!variable || !key || !app.state) return
    if (!object.originalAttributes) app.element.saveOriginalValues(object)

    function render(state) {
      var stateValue = state[key]
      stateValue = stateValue === undefined || stateValue === null ? '' : String(stateValue)
      if (object._statebindValue === stateValue && object._statebindRendered) return false

      object._statebindValue = stateValue
      object._statebindRendered = true
      app.variables.reset.attributes(object)
      app.variables.update.attributes(object, variable, stateValue)
      return true
    }

    if (!object._statebindSubscribed) {
      object._statebindSubscribed = true

      var unsubscribe = function () {
        if (object._statebindUnsubscribe) object._statebindUnsubscribe()
        object._statebindUnsubscribe = null
        object._statebindSubscribed = false
      }

      object._statebindUnsubscribe = app.state.subscribe(function (state) {
        // Iterated content can replace this node while its state subscription
        // remains alive. Do not let detached nodes dispatch stale callbacks.
        if (!document.contains(object)) {
          unsubscribe()
          return
        }

        if (render(state) && object.getAttribute('onstatebind')) {
          object.executed = object.executed || {}
          app.element.runOnEvent({ exec: { func: 'statebind', element: object } })
        }
      })
    }

    render(app.state.get())

    // statebind dispatches onstatebind from its state subscription only.
    // Suppress the generic post-attribute event for this binding pass.
    return false
  },

  /**
   * @function submit
   * @memberof dom
   * @param {*} object
   * @param {*} value
   */
  submit: function (object, value) {
    var el = object.exec.value ? app.element.select(object.exec.value) : value,
      target = el.getAttribute('target')

    //Todo: Is this the correct way to submit a form?
    if (el && target) {
      el.submit()
    } else {
      app.element.onsubmit({ srcElement: el })
    }
  },

  /**
   * @function loader
   * @memberof dom
   * @param {*} object
   * @param {*} value
   */
  loader: function (object, value) {
    dom.hide(object)
    if (value) dom.show(value)
  },

  /**
   * @function alert
   * @memberof dom
   * @param {string} value - The message to display in the dialog box.
   * @desc Displays a message in a dialog box.
   */
  alert: function (object, value) {
    var params = app.element.getExecParams(object, value)
    alert(params.value)
  },

  /**
   * @function confirm
   * @memberof dom
   * @param {*} element
   * @param {*} value
   * @returns
   */
  confirm: function (element, value) {
    var el = app.element.resolveCall(element)
    var result = confirm(el.call && el.call.value || value || '')
    var answer = el.getAttribute('onconfirmvalue')
    if (answer) {
      var parts = answer.split(';')
      if (parts[0] === 'true' && result) app.call(parts[1], { element: el })
    }
  },

  /**
   * @function placeholder
   * @memberof dom
   */
  placeholder: function (element, value) {
    var skip = { input: 1, textarea: 1, select: 1 }
    if (skip[element.localName]) return

    var placeholder = value
    var style = element.style

    if (!element.textContent.trim()) {
      element.textContent = placeholder
      element._placeholderActive = true
      style.color = 'gray'
    }

    element.addEventListener('focus', function () {
      if (element._placeholderActive) {
        element.textContent = ''
        element._placeholderActive = false
        style.color = ''
      }
    })

    element.addEventListener('blur', function () {
      if (!element.textContent.trim()) {
        element.textContent = placeholder
        element._placeholderActive = true
        style.color = 'gray'
      }
    })
  },

  /**
   * @function focus
   * @memberof dom
   * @param {*} element
   * @param {*} value
   */
  focus: function (element) {
    var el = app.element.resolveCall(element)
    if (el) setTimeout(function () { el.focus() }, 100)
  },

  /**
   * @function blur
   * @memberof dom
   */
  blur: function (element) {
    var el = app.element.resolveCall(element)
    if (el) el.blur()
  },

  /**
   * @function enable
   * @memberof dom
   */
  enable: function (element) {
    var el = app.element.resolveCall(element)
    if (el) {
      el.disabled = false
      el.wheel = true
    }
  },

  /**
   * @function scroll
   * @memberof dom
   * @param {*} object
   * @param {*} value
   */
  scroll: function (element, value, smooth) {
    var params = app.element.getExecParams(element, value)
    value = params.value
    element = params.element

    if (element.localName === 'body') element = document.documentElement

    // Resolve element if it's a selector string
    var target = typeof element === 'string' ? app.element.select(element) : element
    // Determine scroll position
    var scrollToValue
    if (value === 'bottom')
      scrollToValue = target.scrollHeight
    else
      scrollToValue = parseInt(value, 10) || 0

    // Scroll
    if (target.scrollTo)
      target.scrollTo({
        top: scrollToValue,
        behavior: smooth ? 'smooth' : 'instant'
      })
    else
      target.scrollTop = scrollToValue
  },

  /**
   * @function metadata
   * @memberof dom
   * @param {HTMLElement} object - The element object to modify.
   * @param {string} name - The name of the meta tag whose content will be retrieved.
   * @desc Retrieves metadata from a meta tag with the specified name and sets it as the inner HTML of the specified object.
   */
  metadata: function (object, name) {
    var value = app.element.select('meta[name=' + name + ']')
    object.innerHTML = value.content
  },

  /**
   * @function setUniqueId
   * @memberof dom
   * @param {HTMLElement} element - The element to set the unique id on.
   * @desc Sets a unique id for the given element.
   */
  setUniqueId: function (element, internal, attr) {
    this._uniqueId++
    var id = this._uniqueId
    if (!internal)
      element.id = 'id' + id
    else if (attr)
      element.setAttribute('uniqueid', id)
    else
      element.uniqueId = id
  },

  /**
   * @function doctitle
   * @memberof dom
   * @desc Sets the title of the application.
   */
  doctitle: function (object, value) {
    var params = app.element.getExecParams(object, value)
    var title = params.value
    if (title) {
      document.title = title
      app.globals.set('title', title)
    }
  },

  /**
   * @function set
   * @memberof dom
   * @param {Object} object - The element object to modify.
   * @param {string} value - The value to set as the content of the element.
   * @param {boolean} [strip=false] - If true, remove all HTML tags from the value before setting it as the content.
   * @desc Sets the content of an element.
  */
  set: function (object, value, strip, replace) {
    var target = object instanceof Object ? object : app.element.select(object),
      value = strip ? value.replace(/<[^>]+>/g, '') : value || ''
    target.innerHTML = value
  },

  /**
   * @function uppercase
   * @memberof dom
   * @param {Object} object - The element object to modify.
   * @param {boolean} [first=false] - If true, only convert the first character to uppercase. Otherwise, convert the entire contents to uppercase.
   * @desc Converts the contents of an element to uppercase letters.
   */
  uppercase: function (object, first) {
    var target = app.element.resolveCall(object)
    target.innerHTML = !first || first === 'true' ? target.innerHTML.toUpperCase() : target.innerHTML.charAt(0).toUpperCase() + target.innerHTML.slice(1)
  },

  /**
   * @function lowercase
   * @memberof dom
   * @param {Object} object - The element object to modify.
   * @desc Converts the contents of an element to lowercase letters.
   */
  lowercase: function (object) {
    var target = app.element.resolveCall(object)
    target.innerHTML = target.innerHTML.toLowerCase()
  },

  /**
   * @function slice
   * @memberof dom
   * @param {Object} object - The element object to modify.
   * @param {string} value - A string representing the start and end indices of the slice.
   * @desc Slices the content of an element and replaces it with the sliced portion.
   */
  slice: function (element, value) {
    element = app.element.resolveCall(element, value, 'commaSplit')
    value = element.call.value
    dom.set(element, element.innerHTML.slice(value[0], value[1]))
  },

  /**
   * @function trim
   * @memberof dom
   * @param {Object} object - The element object to modify.
   * @param {string} value - A string representing the type of trim operation to perform ('left', 'right', or undefined).
   * @desc Trims chars from the content of an element.
   */
  trim: function (element, value) {
    var params = app.element.getExecParams(element, value || ' ')
    var attr = params.func
    var char = params.value
    element = params.element

    var regex
    switch (attr) {
      case 'trimleft':
        regex = '^[' + char + '\\t]+'
        break
      case 'trimright':
        regex = '[' + char + '\\t]+$'
        break
      default:
        regex = '^[' + char + '\\t]+|[' + char + '\\t]+$'
    }

    app.element.set(element, app.element.get(element).replace(new RegExp(regex, 'g'), ''))
  },

  /**
   * @function escape
   * @memberof dom
   * @param {*} element
   */
  escape: function (element) {
    if (element.exec) {
      element = element.exec.element
    }

    var escape = app.element.get(element)

    if (escape.length <= 1 || (escape.length === 2 && 0xD800 <= escape.charCodeAt(0) && escape.charCodeAt(0) <= 0xDBFF)) {
      // Single character or surrogate pair to numeric entity
      var code = escape.charCodeAt(0)
      if (0xD800 <= code && code <= 0xDBFF) {
        var low = escape.charCodeAt(1)
        code = ((code - 0xD800) * 0x400) + (low - 0xDC00) + 0x10000
      }
      if (code) app.element.set(element, '&#' + code + ';')
    } else {
      // Full HTML escape for multi-character content
      var text = element.textContent || ''
      element.innerHTML = app.element.escapeHtml(text)
    }
  },

  /**
   * @function insert
   * @memberof dom
   * @param {*} object
   * @param {*} value
   */
  insert: function (object, value) {
    var params = app.element.getExecParams(object, value)
    var insert = params.func
    var attribute = params.attribute
    var hasAttribute = params.hasAttribute || (object.exec && object.exec.hasAttribute)
    value = params.value
    object = params.element

    var tag = object.localName,
      state = object.attributes.statevalue,
      // prependattr writes to the front of the target attribute.
      insert = insert === 'prependattr' ? 'afterbegin' : insert.replace('insert', '')

    var normal = insert === '2' ? value : '',
      afterbegin = insert === 'afterbegin' ? value : '',
      beforeend = insert === 'beforeend' ? value : ''

    if (state) state.value += value

    if (afterbegin || beforeend || normal) {
      switch (tag) {
        case 'input':
          object.value = afterbegin + object.value + beforeend
          app.listeners.change('input', object, false)
          break
        case 'img':
          var src = object.getAttribute('src')
          if (src) object.src = afterbegin + src + beforeend
          break
        case 'a':
          var insertContent = object.getAttribute('insertcontent') === 'true'
          if (insertContent)
            object.textContent = afterbegin + object.textContent + beforeend
          else
            object.href = afterbegin + object.href + beforeend
          break
        case 'select':
          object.setAttribute('select', value)
          break
        default:
          if (hasAttribute) {
            var currentAttr = object.getAttribute(attribute)
            object.setAttribute(attribute, afterbegin + currentAttr + beforeend)
          } else {
            object.textContent = afterbegin + object.textContent + beforeend
          }
      }
    } else {
      object.insertAdjacentText(insert, value)
    }
  },

  /**
   * @function prepend
   * @memberof dom
   */
  prepend: function (element, value) {
    var div = app.element.select(value)
    element.insertBefore(div, element.firstChild)
  },

  /**
   * @function append
   * @memberof dom
   * @desc Clone children and append to element.
   */
  append: function (element, value) {
    element = app.element.resolveCall(element, value)
    var from = element.call.subElement,
      to = element.call.element

    /// Create a fragment to hold cloned/rerun children
    var frag = document.createDocumentFragment()

    // Iterate over children and rerun FTML
    var children = from.children

    for (var i = 0; i < children.length; i++) {
      var child = children[i]
      child.from = from
      dom.rerun(child)
      frag.appendChild(child.cloneNode(true)) // append cloned child to fragment
    }

    to.appendChild(frag)
  },

  /**
   * @function map
   * @memberof dom
   */
  map: function (object, value) {
    var object = app.element.resolveCall(object, value),
      value = object.call.value,
      cache = app.caches.get('window', 'var', 'enum')

    var func = object.originalAttribute || object.call.func || '',
      data = cache.data[func.replace('map', '')][value] || ''

    switch (func) {
      case 'mapclass':
        object.classList = data
        break
      case 'mapmargin':
        object.style.margin = data
        break
      case 'mapbindvar':
        var bindings = value.split(';'),
          mapName = func.replace('map', ''),
          mapRoot = cache.data[mapName] || {}

        for (var b = 0; b < bindings.length; b++) {
          var binding = bindings[b]
          if (!binding) continue

          var parts = binding.split(':')
          if (parts.length !== 2) continue

          var attrName = parts[0].trim()
          var dataKey = parts[1].trim()

          var dataObj = mapRoot[dataKey]
          if (!dataObj || typeof dataObj !== 'object') continue

          var finalValue = dataObj[attrName]
          if (finalValue === undefined) continue

          // IMPORTANT: ensure string, not object
          finalValue = String(finalValue)

          dom.bind(object, attrName + ':' + finalValue, 'mapbindvar')
        }
        break
      case 'maprun':
        app.call(data, { element: object })
        break
      case 'maptext':
        var value = app.element.getPropertyByPath(cache.data, 'text.' + value)
        app.element.set(object, value)
    }
  },

  /**
   * @function set2
   * @memberof dom
   * @param {*} object
   * @param {*} value
   * @todo Check if this is nessacary to have it named set2 instead of set?
   */
  set2: function (object, value) {
    var params = app.element.getExecParams(object, value)
    var attr = params.func
    value = params.value
    object = params.element

    app.element.set(object, value, attr)
    app.element.onchange(object, attr)

    switch (object.localName) {
      case 'input':
        app.listeners.change('input', object, false)
        break
    }
  },

  /**
   * @function replace
   * @memberof dom
   * @param {*} object
   * @param {*} value
   */
  replace: function (object, value) {
    this.insert(object, value)
  },

  /**
   * @function clear
   * @memberof dom
   */
  clear: function (object, value) {
    if (value) {
      object = app.element.select(value)
    } else if (object.exec.element) {
      object = object.exec.element
    }
    object.innerHTML = ''
  },

  /**
   * @function reset
   * @memberof dom
   * @param {*} object
   * @param {*} value
   */
  reset: function (object) {
    if (object.exec) object = object.exec.element

    var tag = object.localName,
      stateValue = object.attributes.statevalue
    switch (tag) {
      case 'form':
        var customReset = object.getAttribute('onreset')
        customReset && object.removeAttribute('onreset')
        object.reset()
        customReset && object.setAttribute('onreset', customReset)
        break
      case 'button':
        object.textContent = object.originalText
        break
      case 'input':
        object.value = object.originalValue
        stateValue ? stateValue.value = object.defaultValue : false
        app.listeners.change('input', object, false)
        break
    }
  },

  /**
   * @function remove
   * @memberof dom
   */
  remove: function (object) {
    var target = object.exec ? object.exec.element : object
    if (target) target.remove()
  },

  /**
   * @function format
   * @memberof dom
   */
  format: function (object, value) {
    var tag = object.localName,
      stateValue = object.textContent

    if (object.clicked) {
      value = object.value
      object = object.clicked
      tag = object.localName
      stateValue = object.attributes.statevalue
    }

    switch (value) {
      case 'compute':
        regex = /([=+\-*/])(?=[=+\-*/])/
        break
    }

    switch (tag) {
      case 'input':
        stateValue.value = stateValue.value.replace(new RegExp(regex, 'g'), '')
        break
    }
  },

  /**
   * @function sanitize
   * @memberof dom
   * @param {*} object
   * @param {*} value
   */
  sanitize: function (object, value) {
    var params = app.element.getExecParams(object, value)
    var regex = params.value
    object = params.element

    object.value = object.value.replace(new RegExp(regex, 'g'), '')
  },

  /**
   * @function split
   * @memberof dom
   * @param {*} object
   * @param {*} value
   */
  split: function (element, value) {
    element = app.element.resolveCall(element, value, 'bracketArray')
    value = element.call.value
    dom.set(element, element.innerHTML.split(value[0])[value[1]])
  },

  /**
   * @function log
   * @memberof dom
   */
  log: function (object, value) {
    console.log(value || object.exec.value)
  },

  /**
   * @function select
   * @memberof dom
   * @param {*} object
   * @param {*} value
   */
  select: function (object, value) {
    var params = app.element.getExecParams(object, value)
    var target = params.element
    value = params.value

    value = value.split(',')
    if (target) target.setSelectionRange(value[0], value[1])
  },

  /**
   * @function include
   * @memberof dom
   * @param {Object} element - The element to which the external content will be added.
   * @desc Loads the content of an external file and insert it into the DOM.
   */
  include: function (element) {
    //@TODO Fix ie bug with reversed attributes.
    var bindvar = element.attributes.bindvar
    if (bindvar) dom.bind.include = bindvar.value
    var existingHTML = element.innerHTML.trim()
    var mode = element.getAttribute('includeinherit')
    app.xhr.request({
      element: element,
      url: element.attributes.include.value,
      onload: {
        run: {
          func: 'app.attributes.run',
          arg: '#' + element.id + ' *'
        },
        prepend: existingHTML && mode === 'prepend' ? existingHTML : undefined,
        append: existingHTML && mode !== 'prepend' ? existingHTML : undefined,
        depend: false
      }
    })
  },

  /**
   * @function if
   * @memberof dom
   * @param {Object} element
   * @param {string} value - "([l]op[r]&[l]op[r])/trueAction?falseAction"
   */
  if: function (element, value) {
    var el = app.element.resolveCall(element, value),
      str = el.call.string

    // Strip function prefix (e.g. "if:") when called via app.call/runattr
    var prefixEnd = str.indexOf(':(')
    if (prefixEnd !== -1) str = str.substring(prefixEnd + 1)

    var parts = str.split(')/')

    if (parts.length < 2) return
    parts[0] += ')'
    var conditionStr = parts[0].replace(/^\s*\(|\)\s*$/g, ''),
      actionStr = parts[1]

    var getValue = function (val) {
      var clean = val.replace(/[\[\]]/g, '').trim()
      if (clean.indexOf('#') === 0) {
        var target = document.getElementById(clean.substring(1))
        if (!target) return ''
        return target.value !== undefined ? target.value : (target.textContent || target.innerText || '')
      }
      return clean
    }

    var evalSingle = function (expr) {
      var m = expr.match(/^(\[.*?\]|[^!~:><]+)(!~|~|:|!|>|<)(.*)/)
      if (!m) return false

      var l = getValue(m[1]), op = m[2], r = getValue(m[3])

      var ops = {
        ':': l === r, // equal
        '!': l !== r, // not-equal
        '>': Number(l) > Number(r), // greater-than
        '<': Number(l) < Number(r), // less-than
        '~': l && l.indexOf(r) !== -1, // contains
        '!~': l && l.indexOf(r) === -1 // does not contain
      }
      return ops[op] || false
    }

    // Evaluate conditions
    var tokens = conditionStr.split(/([&|])/),
      result = evalSingle(tokens[0])
    for (var i = 1; i < tokens.length; i += 2) {
      var op = tokens[i]
      var next = evalSingle(tokens[i + 1])
      result = (op === '&') ? (result && next) : (result || next)
    }

    // Determine result branch
    var acts = actionStr.split('?'),
      str = (result ? acts[0] : (acts[1] || '')).trim()
    if (!str) return

    // Parse and execute actions
    var cmds = [], buf = '', depth = 0
    for (var k = 0; k < str.length; k++) {
      var c = str.charAt(k)
      if (c === '[') {
        depth++
      } else if (c === ']') {
        depth--
      }

      if (c === '&' && depth === 0) {
        cmds.push(buf.trim())
        buf = ''
      } else {
        buf += c
      }
    }
    if (buf) cmds.push(buf.trim())

    for (var j = 0; j < cmds.length; j++) {
      if (cmds[j]) app.call(cmds[j], { srcElement: element })
    }
  },

  /**
   * @function if
   * @memberof bindif
   */
  bindif: function (object, options) {
    var test = object.value,
      test2 = test.split(';')

    var parts = test2[0].split(':'),
      target = app.element.select(parts[0]),
      condition = test2[1],
      type = target.type

    switch (type) {
      case 'text':
        if (target.value === parts[1]) {
          //var identifier = condition.match(/([^[]+)\[(\S+)\]/)
          //app.call(identifier[1], { clicked: object, value: identifier[2] })
        }
        break
      case 'select-one':
        app.listeners.add(target, 'change', function () {
          var value = this.options[this.selectedIndex].value
        })
        break
    }

    return true
  },

  /**
   * @function stop
   * @memberof dom
   * @param {HTMLElement} element - The parent element whose children will be processed.
   * @param {string} value - Semi-colon separated attributes or patterns (e.g., "*.settext")
   */
  stop: function (element, value) {
    element = app.element.resolveCall(element, value)
    if (!element || !value) return

    var wildcards = {},
      stopAll = false,
      parts = value.split(';')

    // Optimization: Map lookups are faster than array indexOf
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i].trim()
      if (p === '*') stopAll = true
      else if (p.indexOf('*.') === 0) wildcards[p.slice(2)] = true
    }

    var children = element.getElementsByTagName('*')
    for (var i = 0; i < children.length; i++) {
      var child = children[i],
        start = child.getAttribute('start')

      // Quick escape if element explicitly allows all
      if (start === '*') continue

      var allow = start ? start.split(';') : [],
        currentStop = child.getAttribute('stop') || '',
        stops = currentStop ? currentStop.split(';') : [],
        attrs = child.attributes,
        modified = false

      for (var j = 0; j < attrs.length; j++) {
        var name = attrs[j].name

        // Filter out meta-attributes
        if (name === 'stop' || name === 'start') continue

        // Logical check: matches pattern AND not in allow list AND not already stopped
        var isTarget = stopAll || wildcards[name]
        if (isTarget && allow.indexOf(name) === -1 && stops.indexOf(name) === -1) {
          stops.push(name)
          modified = true
        }
      }

      if (modified) {
        // Join and clean up leading delimiters if they exist
        var result = stops.join(';')
        child.setAttribute('stop', result.charAt(0) === ';' ? result.slice(1) : result)
      }
    }
  },

  /**
   * @function start
   * @memberof dom
   */
  start: function (element, value) {
    element = app.element.resolveCall(element, value, value && value.indexOf && value.indexOf('[') !== -1 ? 'bracketArray' : false)

    var attrs = (element.call && element.call.value && Array.isArray(element.call.value)) ? element.call.value : (value ? value.split(';') : []),
      // Check for pure wildcard: either empty, or contains exactly '*'
      startAll = !attrs.length || attrs.indexOf('*') !== -1,
      all = element.getElementsByTagName('*'),
      exclude = ['stop', 'start'],
      // Only set hasBracketWildcard for bracket mode wildcards [*][*.attr]
      hasBracketWildcard = element.call && element.call.value && Array.isArray(element.call.value) && attrs.indexOf('*') !== -1,
      excludedAttrs = [],
      preserveStop = false,
      i, j, el, stopList, runExclude

    // Extract attributes to exclude from wildcard patterns like *.attr or just attr (only in bracket mode)
    if (hasBracketWildcard) {
      for (i = 0; i < attrs.length; i++) {
        // In bracket wildcard mode, treat patterns after [*] as exclusions
        // Support both [*.attr] and [attr] syntax
        var pattern = attrs[i]
        if (pattern === '*') continue // Skip the wildcard itself

        var excludedAttr = pattern.indexOf('*.') === 0 ? pattern.substring(2) : pattern
        if (excludedAttr === 'stop') {
          preserveStop = true
        } else {
          excludedAttrs.push(excludedAttr)
        }
      }
    }

    for (i = -1; ++i <= all.length;) {
      el = i === all.length ? element : all[i]
      if (el.nodeType !== 1) continue

      if (startAll && (!hasBracketWildcard || (!excludedAttrs.length && !preserveStop))) {
        // Pure wildcard mode: [*] or no args or * (no exclusions)
        el.removeAttribute('stop')
        app.attributes.run([el], exclude, true)
      } else if (hasBracketWildcard && (excludedAttrs.length || preserveStop)) {
        // Bracket wildcard with exclusions [*][*.attr] or [*][*.stop]
        if (preserveStop) {
          // Preserve existing stop attribute: don't include 'stop' in exclude so the stop content is respected
          runExclude = ['start']
          app.attributes.run([el], runExclude, false)
        } else {
          // Wildcard with attr exclusions: keep excluded attrs in stop
          stopList = (el.getAttribute('stop') || '').split(';').filter(function (attr) {
            return attr && excludedAttrs.indexOf(attr) !== -1
          })
          stopList[0] ? el.setAttribute('stop', stopList.join(';')) : el.removeAttribute('stop')
          // Run with excluded attrs also passed to exclude list
          app.attributes.run([el], exclude.concat(excludedAttrs), false)
        }
      } else {
        // Selective mode: resume specific stopped attributes (includes *.attr non-bracket syntax)
        stopList = (el.getAttribute('stop') || '').split(';')

        for (j = attrs.length; j--;) {
          var attrName = attrs[j]
          // Handle *.attr syntax: extract just the attribute name
          if (attrName.indexOf('*.') === 0) {
            attrName = attrName.substring(2)
          }
          stopList.splice(stopList.indexOf(attrName), 1)
        }

        stopList[0] ? el.setAttribute('stop', stopList.join(';')) : el.removeAttribute('stop')
        app.attributes.run([el], exclude.concat(stopList), true)
      }
    }
  },

  /**
   * @function var
   * @memberof dom
   */
  var: function (element, value) {
    if (element.localName === 'script') return
  },

  /**
   * @function iterate
   * @memberof dom
   */
  iterate: function (element, value) {
    dom.stop(element) // Stop all attributes in element.
    var values = value.split(';')

    // Repeat the template for every element matched by a deep CSS selector.
    if (isNaN(parseInt(values[0], 10)) && values[1]) {
      var sourceElements = app.element.select(values[0], true),
        template = element.originalHtml !== undefined ? element.originalHtml : element.innerHTML,
        content = ''

      for (var sourceIndex = 0; sourceIndex < sourceElements.length; sourceIndex++) {
        var source = sourceElements[sourceIndex],
          sourceHtml = template

        for (var fieldIndex = 1; fieldIndex < values.length; fieldIndex++) {
          var field = values[fieldIndex]
          if (!field) continue

          var indexField = field === 'index' || field === 'i',
            textField = field === 'name' || field === 'text' || field === 'textContent',
            fieldValue = indexField ? sourceIndex + 1 : textField ? app.element.get(source) : source.getAttribute(field)

          if (!indexField && fieldValue === null && typeof source[field] !== 'undefined') fieldValue = source[field]
          fieldValue = String(fieldValue === null || fieldValue === undefined ? '' : fieldValue)
          if (textField) fieldValue = app.element.trimWhitespace(fieldValue)

          var escapedField = app.element.escapeRegExp(field),
            fieldRegex = new RegExp('\\{' + escapedField + '\\}', 'g')

          sourceHtml = sourceHtml.replace(fieldRegex, function () {
            return app.element.escapeHtml(fieldValue)
          })
        }

        content += sourceHtml
      }

      element.innerHTML = content
      app.attributes.run(app.element.find(element, '*'))
      return
    }

    var startStr = values[0],
      stopStr = values[1],
      varName = values[2],
      start = parseInt(startStr, 10),
      stop = parseInt(stopStr, 10),
      padLength = startStr.length, // detect padding length
      originalNode = element,
      content = ''

    originalNode.innerHTML = element.originalHtml

    // Preserve iterate-skip elements
    var skipNodes = app.element.find(originalNode, '*[iterate-skip]')
    var frag = document.createDocumentFragment()
    for (var s = 0; s < skipNodes.length; s++) {
      frag.appendChild(skipNodes[s])
    }

    for (var i = start; i <= stop; i++) {
      var innerHtml = originalNode.innerHTML,
        regex = new RegExp('\\{' + varName + '\\}', 'g')

      var formatted = i.toString()
      while (formatted.length < padLength) formatted = '0' + formatted

      innerHtml = innerHtml.replace(regex, formatted)
      content += innerHtml
    }

    element.innerHTML = content
    if (frag.childNodes.length) element.insertBefore(frag, element.firstChild)

    var elements = app.element.find(element, '*')
    app.attributes.run(elements)
  },

  /**
   * @function runattr
   * @memberof dom
   */
  runattr: function (object, value) {
    var el = app.element.resolveCall(object, value),
      element = el.call.element,
      func = el.call.value,
      full = func + ':' + element.getAttribute(func)
    if (el && full) app.call(full, { srcElement: element })
  },

  /*
   * DEPRECATED
   */
  rerun: function (object, exclude) {
    var el = object.exec ? object.exec.element : object

    app.element.resetContent(el)
    // Collect el + all descendants into one array
    var nodes = [el]
    var all = app.element.find(el, '*')
    for (var i = 0, n = all.length; i < n; i++) {
      nodes[nodes.length] = all[i]
    }

    app.attributes.run(nodes, exclude, true)
  },

  /**
   * @function runself
   * @memberof dom
   * @desc Runs attributes on element only, not children
   */
  runself: function (object, value) {
    var el = app.element.resolveCall(object, value)
    app.attributes.run([el.call.element], el.call.value, true, true)
  },

  /**
   * @function runtree
   * @memberof dom
   * @desc Runs attributes on element and all children
   */
  runtree: function (object, value) {
    var el = app.element.resolveCall(object, value)
    app.element.resetContent(el)
    var element = el.call.element,
      elements = [element],
      descendants = app.element.find(element, '*')
    for (var i = 0; i < descendants.length; i++) {
      elements.push(descendants[i])
    }
    app.attributes.run(elements, el.call.value, true)
  },

  /**
   * @function rundelay
   * @memberof dom
   */
  rundelay: function (object, value) {
    var el = app.element.resolveCall(object, value)

    setTimeout(function () {
      app.call(el.call.string, { element: el.call.element })
    }, parseInt(el.call.delayValue, 10) || 1000)
  },

  /**
   * @function runrepeat
   * @memberof dom
   */
  runrepeat: function (object, value) {
    var el = app.element.resolveCall(object, value)
    setInterval(function () {
      app.call(el.call.string, { element: el.call.element })
    }, parseInt(el.call.delayValue, 10) || 1000)
  },

  /**
   * @function reload
   * @memberof dom
   */
  reload: function (object, value) {
    app.element.select(value).contentDocument.location.reload(true)
  }
}

var previousApp = typeof window !== 'undefined' && window.app

var app = previousApp || {
  module: previousApp && previousApp.module || {},
  plugin: previousApp && previousApp.plugin || {},
  var: {},
  language: document.documentElement.lang || 'en',
  docMode: document.documentMode || 0,
  srcDocTemplate: '',
  srcTemplate: [],
  isLocalNetwork: this.isLocalNetwork,
  spa: false,
  vars: { total: 0, totalStore: 0, loaded: 0 },
  modules: { total: 0, loaded: 0 },
  extensions: {},

  /**
   * @function resetStyles
   * @memberof app
   * @desc Injects a global CSS reset into the document head.
   */
  resetStyles: function () {
    var config = app.config.get(false, { resetStyle: 'false' }, app.script.element)
    if (config.resetStyle !== 'true') return
    if (document.getElementById('front-reset')) return
    var style = document.createElement('style')
    style.id = 'front-reset'
    style.textContent = '*, *::before, *::after { box-sizing:border-box } ' +
      'html { display:flex; height:100%; width:100%; padding-top:env(safe-area-inset-top); padding-bottom:env(safe-area-inset-bottom) }' +
      'body { width:100%; min-height:100%; line-height:1.5; -webkit-font-smoothing:antialiased } ' +
      'body, h1, h2, h3, h4, h5, h6, p, figure, blockquote, dl, dd, ul, ol { margin:0 } ' +
      'ul, ol { padding:1rem 2rem } ' +
      'img, picture, video, canvas, svg { display:block; max-width:100% } ' +
      'input, button, textarea, select { font:inherit } ' +
      'p, h1, h2, h3, h4, h5, h6 { overflow-wrap:break-word } ' +
      'a {display:inline-flex;text-decoration:none; color:inherit } ' +
      'table { display:table; border-collapse:collapse }'
    document.head.appendChild(style)
  },

  /**
   * @namespace load
   * @memberof app
   * @desc Handles the loading of the application.
   */
  load: function () {
    if (!window.frontLoaded) {
      var selector = 'script[src*=front]',
        element = app.element.select(selector)

      app.disable(true)
      app.isLocalNetwork = location.protocol === 'file:' || /localhost|127\.0\.0\.1|::1|\.local/i.test(location.hostname)
      app.globals.set('isLocalNetwork', app.isLocalNetwork)

      // Load config file
      if (app.isLocalNetwork) {
        var request = app.xhr.request({ url: '/config', sync: false })
        request.onreadystatechange = function () {
          if (this.readyState !== 4 || this.status !== 200) return

          app.env = {}
          request.responseText.split('\n').forEach(function (line) {
            if ((line = line.trim()) && line[0] !== '#') {
              var p = line.split('='), k = p[0].trim(), v = p[1].trim()
              if (p.length === 2) app.env[k] = v
            }
          })

          app.debug = /true|1/.test(app.env.DEBUG)

          // The config file is the only source for a local front.js override.
          if (!app.env.FRONT_JS_URL) return

          element.parentNode.removeChild(element)

          var script = document.createElement('script'),
            attributes = element.attributes
          for (var i = 0; i < attributes.length; i++) {
            script.setAttribute(attributes[i].name, attributes[i].value)
          }

          script.src = app.env.FRONT_JS_URL // Override front.js.
          document.head.appendChild(script)
        }
      }

      window.addEventListener('load', app.start)
      window.frontLoaded = true
    }
  },

  /**
   * @namespace disable
   * @memberof app
   * @desc Handles disabling and enabling the visibility of the application.
   */
  disable: function (bool) {
    var val = bool ? 'hidden' : '',
      isURI = document.location.href.indexOf('data:') !== 0
    if (isURI) document.documentElement.style.visibility = val
  },

  /**
   * @namespace start
   * @memberof app
   * @desc Handles the initialization of the application.
   */
  start: function () {
    var selector = 'script[src*=front]',
      element = app.element.select(selector),
      value = element.attributes.src.value

    app.script = {
      element: element,
      path: (value.match(/^(.*\/)[^/]+$/) || ['', ''])[1],
      selector: selector,
      autorun: element.getAttribute('autorun')
    }

    app.config.set()
    app.assets.set(element.attributes)
    app.xhr.start()
    app.assets.load()

    app.listeners.add(document, 'submit', function (e) {
      app.element.onsubmit(e)
    })

    app.listeners.add(document, 'keydown', function (e) {
      var link = app.element.getTagLink(e.target) || e.target,
        click = link.attributes.click
      switch (e.key) {
        case 'Tab':
          var tab = link.attributes.ontabchange
          if (tab) {
            var val = click ? click.value : tab.value
            app.call(val, { element: link })
          }
          break
        case 'Enter':
          var submit = link.attributes.onsubmit
          if (submit) {
            var val = submit.value.split(':')
            link.startSubmit = val[0]
          }
          break
      }
      link.lastPressedKey = e.key
    })

    app.listeners.add(document, 'click', function (e) {
      // Handle regular click events
      var bodyClick = document.body.attributes.click,
        link, click
      if (bodyClick) {
        link = document.body
        click = bodyClick
      } else {
        link = app.element.getTagLink(e.target) || e.target
        click = link.attributes.click
      }

      if (click) {
        var clicktargetfield = link.attributes.clicktargetfield,
          target = clicktargetfield && clicktargetfield.value.split(':') || ''
        app.call(click.value, { srcElement: link, element: app.element.select(target[0]) })
        app.element.runOnEvent({ exec: { func: 'click', element: link } })
      }

      // Handle clickoutside events
      var clickoutside = document.querySelectorAll('[clickoutside]'),
        i = clickoutside.length
      while (i--) {
        var el = clickoutside[i]
        if (el !== e.target && !el.contains(e.target)) {
          app.call(el.getAttribute('clickoutside'), { element: el })
        }
      }
    })

    app.listeners.add(document, 'mouseover', function (e) {
      var el = app.element.getClosestWithAttr(e.target, 'mouseover')
      if (!el) return

      // prevent retriggering while moving inside the same element
      if (el.contains && el.contains(e.relatedTarget)) return

      var mouseover = el.getAttribute('mouseover'),
        onmouseoverif = el.getAttribute('onmouseoverif')

      if (onmouseoverif) {
        var ret = app.call(onmouseoverif, { element: el })[0]
        if (!ret) return
      }

      app.call(mouseover, { srcElement: e.target, element: el })
    })

    app.listeners.add(document, 'mouseout', function (e) {
      var el = app.element.getClosestWithAttr(e.target, 'mouseout')
      if (!el) return

      // prevent retriggering while moving inside the same element
      if (e.relatedTarget && el.contains(e.relatedTarget)) return

      var mouseout = el.getAttribute('mouseout'),
        onmouseoutif = el.getAttribute('onmouseoutif')

      if (onmouseoutif) {
        var ret = app.call(onmouseoutif, { element: el })[0]
        if (!ret) return
      }

      app.call(mouseout, { srcElement: e.target, element: el })
    })

    app.listeners.add(document, 'contextmenu', function (e) {
      var el = app.element.getClosestWithAttr(e.target, 'rightclick')
      if (!el) return

      e.preventDefault()
      var rightclick = el.getAttribute('rightclick')
      app.call(rightclick, { srcElement: e.target, element: el })
    })

    app.listeners.add(document, 'input', function (e) {
      app.listeners.change('input', e.target, false, e)
    })
  },

  /**
   * @namespace call
   * @memberof app
   * @desc Handles parsing and executing commands based on a string input.
   */
  call: function (run, options) {
    var execResult = [],
      runArray = run && run.split(';')

    for (var i = 0; i < runArray.length; i++) {
      var string = runArray[i],
        parsedCall = app.parse.callString(string, options),
        run = dom._actionMap[parsedCall.func] || parsedCall.func

      // Support "if:" prefix for conditional logic inside attributes.
      if (string.substring(0, 3) === 'if:') {
        dom.if(options.srcElement || options.element, string.substring(3))
        continue
      }

      if (run.indexOf('--') !== -1) {
        var plugin = run.split('--')
        run = 'app.plugin.' + plugin[0] + '.' + plugin[1]
      } else if (run.indexOf('-') !== -1) {
        var module = run.split('-')
        run = 'app.module.' + module[0] + '.' + module[1]
      } else {
        run = 'dom.' + run
      }

      var exec = this.exec(run, { exec: parsedCall, options: options })
      execResult.push(exec)
    }

    return execResult
  },

  /**
   * @namespace exec
   * @memberof app
   * @desc Handles the execution of functions based on a string input.
   */
  exec: function (run, args) {
    var result
    try {
      run = run.split('.')
      switch (run.length) {
        case 4:
          result = window[run[0]][run[1]][run[2]][run[3]](args)
          break
        case 3:
          result = window[run[0]][run[1]][run[2]](args)
          break
        case 2:
          result = window[run[0]][run[1]](args)
          break
      }
      return result
    } catch (e) {
      if (e.message.indexOf('run[0]') !== -1) console.error('Command not found', run)
      if (e.message.indexOf('object.exec') !== -1) console.error('Could not execute command', run)
    } finally {
      if (result !== false) app.element.runOnEvent(args) // check for element events.
    }
  },

  /**
   * @namespace wait
   * @memberof app
   */
  wait: function (duration, callback) {
    var start
    requestAnimationFrame(function tick(now) {
      if (!start) start = now
      if (now - start >= duration) return callback()
      requestAnimationFrame(tick)
    })
  },

  /**
   * @namespace click
   * @memberof app
   * @desc Handles simulating click and double-click events on DOM elements.
   */
  click: function (el, dbl) {
    var event, eventName = dbl ? 'dblclick' : 'click'
    try {
      event = new CustomEvent(eventName, { bubbles: true, cancelable: true })
    } catch (e) {
      // Fallback for older browsers.
      event = document.createEvent('HTMLEvents')
      event.initEvent(eventName, true, true)
    }

    return el.dispatchEvent(event)
  },

  /**
   * @namespace parse
   * @memberof app
   * @desc Handles parsing of strings and creating DOM nodes.
   */
  parse: {

    /**
     * @function callString
     * @memberof app.parse
     */
    callString: function (string, options) {
      options = options || {}

      // Matches: [X]:... OR func[X]:...
      var prefixMatch = string.match(/^((\w+)?\[(\d+)\]):(.*)$/)
      if (prefixMatch) string = prefixMatch[4]

      var parts = string.split(':'),
        delayValue,
        delayFunc = prefixMatch && prefixMatch[2],
        func = parts[0],
        element1 = parts[1] && (parts[1][0] === '#' || parts[1][0] === '*') && (parts[1].split('.') || [])[0],
        element2 = parts[2] && (parts[2][0] === '#' || parts[2][0] === '*') && (parts[2].split('.') || [])[0],
        attribute1 = element1 && (parts[1].split('.') || [])[1],
        attribute2 = element2 && (parts[2].split('.') || [])[1],
        value = app.element.extractBracketValues(string),
        unique = parts[1] && parts[1][0] === '!' ? true : false

      var objElement1 = !element1 && options && options.element ? options.element : element1 === '#' || (!element1 && options && options.srcElement) ? options.srcElement : element1 ? app.element.select(element1.replace('*', '')) : '',
        objElement2 = element2 === '#' ? (options && options.srcElement) : app.element.select(element2),
        attribute1Type = attribute1 ? attribute1 : app.element.get(objElement1, false, true),
        attribute2Type = attribute2 ? attribute2 : app.element.get(objElement2, false, true),
        value = objElement2 && attribute2 ? app.element.get(objElement2, attribute2) : (objElement2 ? app.element.get(objElement2) : value === '' ? app.element.get(objElement1, attribute1) : value)

      if (prefixMatch) {
        delayFunc = func
        func = prefixMatch[2] || objElement1.lastRunAttribute
        delayValue = prefixMatch[3]
      }

      return {
        func: func || false,
        element: objElement1 || false,
        subElement: objElement2 || false,
        attribute: attribute1Type || false,
        hasAttribute: !!attribute1,
        hasSubAttribute: !!attribute2,
        subAttribute: attribute2Type || false,
        value: value === undefined ? false : value,
        unique: unique,
        delayValue: delayValue || false,
        delayFunc: delayFunc || false,
        string: string
      }
    },

    /**
     * @function attribute
     * @memberof app.parse
     * @param {string} string - The string to parse.
     * @return {object} - An object containing key-value pairs parsed from the string.
     * @desc Parses a string into an object by splitting the string by ';' and then by the first ':' only.
     */
    attribute: function (string) {
      var object = {},
        pairs = string ? string.split(';') : []
      for (var i = 0; i < pairs.length; i++) {
        var pair = pairs[i].trim()
        if (!pair) continue  // skip empty pairs

        var colonIndex = pair.indexOf(':')
        if (colonIndex === -1) continue  // skip if no colon

        var key = pair.slice(0, colonIndex).trim(),
          value = pair.slice(colonIndex + 1).trim()

        if (key) object[key] = value
      }
      return object
    },

    /**
     * @function text
     * @memberof app.parse
     * @param {string} string - The HTML string to parse.
     * @return {Node} - A DOM node representing the parsed HTML.
     * @desc Parses a string of HTML and return a DOM node.
     */
    text: function (string, exclude) {
      var el = document.createElement('spot'),
        html = string && string.match(/<html\s+([^>]*)>/i) || '',
        body = string && string.match(/<body\s+([^>]*)>/i) || '',
        title = string && string.match(/<title[^>]*>[\s\S]*?<\/title>/i) || '',
        doctype = string && string.match(/<!doctype\s+[^>]*>/i) || ''

      if (html) {
        var htmlAttr = {},
          attributes = html[1].trim(),
          attributePairs = attributes.split(/\s+/)

        for (var i = 0; i < attributePairs.length; i++) {
          var pair = attributePairs[i].split('='),
            name = pair[0],
            value = pair[1] && pair[1].slice(1, -1)
          htmlAttr[name] = value
          el.setAttribute(name, value)
        }

        el.htmlAttr = htmlAttr
      }

      if (body) {
        var bodyAttr = {},
          attributes = body[1].trim(),
          attributePairs = attributes.split(/\s+/)

        for (var i = 0; i < attributePairs.length; i++) {
          var pair = attributePairs[i].split('='),
            name = pair[0],
            value = pair[1] && pair[1].slice(1, -1)
          bodyAttr[name] = value
        }

        el.bodyAttr = bodyAttr
      }

      if (exclude) {
        for (var k = 0; k < exclude.length; k++) {
          var tag = exclude[k]

          // Remove paired tags: <tag> ... </tag>
          var paired = new RegExp('<' + tag + '[^>]*>[\\s\\S]*?<\\/' + tag + '>', 'gi')
          string = string.replace(paired, '')

          // Remove single/self-closing tags: <tag ...>
          var single = new RegExp('<' + tag + '[^>]*>', 'gi')
          string = string.replace(single, '')
        }
      }

      el.innerHTML = string.replace(/<img([^>]*) src="/g, '<img$1 __src="')
      el.doctype = doctype ? doctype[0] : ''
      el.title = title ? title[0] : ''

      return el
    },

    /**
     * @function json
     * @memberof app.parse
     */
    json: function (string) {
      try {
        string = { value: JSON.parse(string) }
      } catch (error) {
        string = {
          value: '',
          errorName: error.name,
          errorMessage: error.message
        }
      }
      return string
    }
  },

  /**
   * @namespace element
   * @memberof app
   * @desc Handles manipulations of DOM elements.
   */
  element: {
    _propertyMap: {
      'input': 'value',
      'textarea': 'value',
      'progress': 'value',
      'select': 'value',
      'audio': 'src',
      'embed': 'src',
      'img': 'src',
      'video': 'src',
      'source': 'src',
      'script': 'src',
      'track': 'src',
      'iframe': 'src',
      'area': 'href',
      'base': 'href',
      'link': 'href',
      'object': 'data',
      'applet': 'code',
      'meta': 'content',
      'optgroup': 'label'
    },

    /**
     * Resolves element from exec object, HTMLElement, or selector
     */
    resolveElement: function (input) {
      if (!input) return null
      if (input.exec && input.exec.element) return input.exec.element
      if (input instanceof HTMLElement) return input
      if (typeof input === 'string') return app.element.select(input)
      return input
    },

    /**
     * Extracts func, value, element from exec object or returns defaults
     */
    getExecParams: function (object, defaultValue) {
      if (object && object.exec) {
        return {
          func: object.exec.func,
          value: object.exec.value,
          element: object.exec.element,
          attribute: object.exec.attribute,
          subElement: object.exec.subElement
        }
      }
      return {
        func: object ? object.lastRunAttribute : null,
        value: defaultValue,
        element: object,
        attribute: null,
        subElement: null
      }
    },

    /**
     * Prevents recursive calls using a flag
     */
    preventRecursion: function (element, flag, callback) {
      if (!element || element[flag]) return
      element[flag] = true
      try {
        return callback()
      } finally {
        element[flag] = false
      }
    },

    /**
     * Splits binding string into array of [variable, value] pairs
     */
    splitBindings: function (bindingString) {
      if (!bindingString) return []
      var bindings = bindingString.split(';'),
        result = []

      for (var i = 0; i < bindings.length; i++) {
        if (!bindings[i]) continue
        var parts = bindings[i].split(':'),
          variable = parts[0].trim(),
          value = parts.slice(1).join(':').trim()

        if (variable) result.push([variable, value])
      }
      return result
    },

    /**
     * Safely gets attribute value with fallback
     */
    getAttributeOr: function (element, attrName, defaultValue) {
      if (!element || !element.getAttribute) return defaultValue
      var value = element.getAttribute(attrName)
      return value !== null ? value : defaultValue
    },

    /**
     * Expands black01-09 and white01-09 to rgba
     */
    expandColorShades: function (value) {
      if (!value || typeof value !== 'string') return value
      return String(value)
        .replace(/black0([1-9])/g, 'rgba(0,0,0,.$1)')
        .replace(/white0([1-9])/g, 'rgba(255,255,255,.$1)')
    },

    /**
     * Adds event listener only if not already added
     */
    addListenerOnce: function (element, event, flag, handler) {
      if (!element || element[flag]) return
      element[flag] = true
      element.addEventListener(event, handler)
    },

    /**
     * Escapes special regex characters
     */
    escapeRegExp: function (str) {
      return str.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')
    },

    /**
     * Escapes HTML special characters
     */
    escapeHtml: function (text) {
      if (!text) return ''
      return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
    },

    /**
     * Trims whitespace from both ends
     */
    trimWhitespace: function (str) {
      return str ? str.replace(/^\s+|\s+$/g, '') : ''
    },

    /**
     *
     * @function get
     * @memberof app.element
     */
    get: function (element, attrValue, attrName, customValue) {
      if (element) {
        if (attrValue) return element.attributes[attrValue].value // Return attribute value.

        var target = element.targetAttribute || ''
        if (target) return element.attributes[target].value

        if (customValue) return customValue === 'label' ? element.options[element.selectedIndex].text : '' // Return attribute name.

        var property = this._propertyMap[element.localName] || 'textContent'
        if (attrName) return property // Return attribute name.

        return element[property]
      }
    },

    /**
     *
     * @function set
     * @memberof app.element
     */
    set: function (element, value, attr) {
      attr = element.exec ? element.attribute : attr,
        type = element.type,
        localName = element.localName

      if (attr) {
        attr = attr.replace('set', '')
        switch (attr) {
          case 'attr':
            element.setAttribute(typeof value === 'string' ? value : value[0], value[1] || '')
            return
          case 'text':
            element.textContent = value
            return
          case 'html':
            if (localName === 'iframe') {
              var encoded = encodeURIComponent(value),
                data = 'data:text/html;charset=utf-8,' + encoded
              element.src = data
            } else {
              element.innerHTML = value
            }
            return
          case 'href':
            element.href = value
            return
          case 'queryhref':
            // EXPERIMENTAL
            var attr = element.getAttribute('href') || '',
              values = value.split(':'),
              query = values[0],
              operation = values[1]

            element.setAttribute('href', app.element.operate(operation, query, attr))
            return
          case 'value':
            element.setAttribute('value', value)
            element.value = value
            return
          default:
            var call = element.call
            if (call) {
              values = call.split(':'),
                query = values[0],
                operation = values[1],
                test = element.getAttribute('max')

              value = app.element.operate(operation, false, test)
            }
            element.setAttribute(attr, value)
        }
        return
      }

      switch (type) {
        case 'checkbox':
          element.checked = value === 'true' ? true : false
          break
        default:
          var property = this._propertyMap[localName] || 'textContent'
          element[property] = value
          element.renderedText = value //todo: Fix this. Strange rendering solution.
      }
    },

    /**
     *
     * @function add
     * @memberof app.element
     */
    add: {
      style: function (options) {
        var _ = this._(options, ':')
        _.el.style[action[0]] = _.action[1]
      },

      class: function (options) {
        var _ = this._(options, ' ')
        for (var i = 0; i < _.action.length; i++) {
          _.el.classList.add(_.action[i])
        }
      }
    },

    /**
    *
    * @function operate
    * @memberof app.element
    */
    operate: function (operation, query, attr) {
      // Parse dynamic operation parts
      var op = operation[0],
        operand = parseFloat(operation.slice(1)) || 1 // default multiplier/addend to 1 if not provided

      var apply = function (value) {
        var num = parseFloat(value)
        if (isNaN(num)) return value

        switch (op) {
          case '+': return num + operand
          case '-': return num - operand
          case '*': return num * operand
          case '/': return num / operand
          case '+': return num + operand
          case '++': return num + 1
          case '--': return num - 1
          default: return value
        }
      }

      if (query) {
        // Modify specific query parameter in the URL
        var regex = new RegExp('(\\b' + query + '=)(-?\\d+(?:\\.\\d+)?)', 'g')
        return attr.replace(regex, function (match, prefix, currentValue) {
          return prefix + apply(currentValue)
        })
      } else {
        // Apply the operation directly to the entire attribute value
        return apply(attr)
      }
    },

    /**
    *
    * @function toggle
    * @memberof app.element
    */
    toggle: {
      class: function (options, value) {
        var el = options.element,
          value = options.value

        var classes = value.split(' ')
        for (var i = 0; i < classes.length; i++) {
          el.classList.toggle(classes[i])
        }
      }
    },

    /**
    * @function select
    * @memberof app.element
    * @param {string} selector - The CSS selector used to select the elements.
    * @param {boolean} [list=undefined] - If true, always return a list of elements, even if only one element matches the selector.
    * @return {Element|Element[]} - Returns a single element if there is only one match and "list" is not set to true, or a list of elements if "list" is set to true or if there are multiple elements that match the selector.
    * @desc Retrieves elements from the document by selector.
    */
    select: function (selector, list) {
      var regex = /\[(\d+)\]/,
        match = selector && selector.match(regex)

      if (match) {
        var index = match[1],
          selector = selector.replace(regex, '')
      }

      try {
        var elements = document.querySelectorAll(selector)
      } catch (e) {
        return app.log.warn(1)('Invalid selector: ' + selector)
      }

      if (elements.length === 0)
        return ''
      else if (match)
        return elements[index]
      else
        return list ? elements : elements[0]
    },

    /**
     * @function find
     * @memberof app.element
     * @param {Node} node - The node to search within.
     * @param {string} selector - The CSS selector used to select the elements.
     * @return {Element|Element[]} - Returns a single element if there is only one match, or a list of elements if there are multiple elements that match the selector.
     * @desc Retrieves elements from a given node by selector.
     */
    find: function (node, selector, single) {
      if (single) return node.querySelector(selector) || []
      var element = node.querySelectorAll(selector)
      if (element.length === 0) return element
      return selector[0] === '*' ? element : element[0]
    },

    /**
     * @function getTagLink
     * @memberof app.element
     * @param {Element} element - The element to start the search from.
     * @return {Element|null} The found anchor element, or `null` if none was found.
     * @desc Finds the first ancestor of the given element that is an anchor element (`<a>`).
     */
    getTagLink: function (element) {
      for (var current = element; current; current = current.parentNode) {
        var type = current.localName
        if (type === 'a' || type === 'button' || type === 'label') return current
      }
      return null
    },

    /**
     * @function getClosestWithAttr
     * @memberof app.element
     */
    getClosestWithAttr: function (element, attr) {
      for (var current = element; current && current.nodeType === 1; current = current.parentNode) {
        if (current.hasAttribute && current.hasAttribute(attr)) return current
      }
      return null
    },

    /**
     * @function resolveCall
     * @memberof app.element
     * @param {*} element - The element to resolve
     * @returns {Object} - Element with its call context
     */
    resolveCall: function (element, value, format) {
      if (element.exec) {
        var call = element.exec
        element = call.element
        element.call = call
      } else if (value) {
        var parsedCall = app.parse.callString(value, { srcElement: element })
        element.call = parsedCall
        element.call.value = element.call.string

        if (format === 'bracketArray') {

          value = element.call.value
          value = value.match(/\[([^\]]+)\]/g)
          value = value ? value.map(function (s) {
            return s.replace(/\[|\]/g, "")
          }) : []

          element.call.value = value
        }
      }

      if (format === 'commaSplit') {
        value = element.call.value
        element.call.value = value.replace(/\s+/g, '').split(',')
      }

      return element
    },

    /**
     * @function resetContent
     * @memberof app.element
     * @param {HTMLElement} element - The element to reset
     * @desc Resets element to its original HTML content
     */
    resetContent: function (element) {
      if (element.localName === 'body') return
      if (element.originalHtml) element.innerHTML = element.originalHtml
    },

    /**
     *
     * @function resolveBindingValue
     * @memberof app.element
     * @returns
     */
    resolveBindingValue: function (elem, variableName, targetValue) {
      // Create a cached regex only once per variableName
      var regex = new RegExp("\\{" + variableName + ":(.*?)\\}")
      var html = elem.innerHTML || '',
        match = html.match(regex),
        defaultValue = match ? match[1].trim() : ''

      return targetValue || defaultValue || ''
    },

    /**
     * @function getPropertyByPath
     * @memberof app.element
     */
    getPropertyByPath: function (object, path) {
      var pathSegments = path && path.split('.') || [],
        value = object

      for (var i = 0; i < pathSegments.length; i++) {
        value = value === null || value === undefined ? '' : value[pathSegments[i]]
      }

      return value
    },

    /**
     * @function getRelativePath
     * @memberof app.element
     * @desc Removes a parent path prefix from a nested property path.
     */
    getRelativePath: function (path, value) {
      var prefix = path ? path + '.' : ''
      return prefix && value && value.indexOf(prefix) === 0
        ? value.substring(prefix.length)
        : value
    },

    /**
     * @function extractBracketValues
     * @memberof app.element
     */
    extractBracketValues: function (str) {
      var values = [],
        start = -1,
        depth = 0

      for (var i = 0; i < str.length; i++) {
        var ch = str[i]

        if (ch === '[') {
          if (depth === 0) start = i + 1 // start of new bracket content
          depth++
        } else if (ch === ']') {
          depth--
          if (depth === 0 && start !== -1) {
            values.push(str.substring(start, i))
            start = -1
          }
          if (depth < 0) {
            // unbalanced bracket, reset
            depth = 0
            start = -1
          }
        }
      }

      // If only one value, return it as string, else array
      return values.length ? (values.length === 1 ? values[0] : values) : ''
    },

    handleStopBracket: function (el, value, includeDescendants) {
      if (!value) return
      var hasStop = (typeof value === 'string' && value === 'stop') ||
        (Array.isArray(value) && value.indexOf('stop') !== -1)
      if (!hasStop || !el || el.nodeType !== 1) return

      el.removeAttribute('stop')
      if (includeDescendants) {
        var all = app.element.find(el, '*')
        for (var i = 0; i < all.length; i++) all[i].removeAttribute('stop')
      }
    },

    saveOriginalValues: function (element) {
      if (!element._originalCaptured) {
        element._originalCaptured = true
        var clone = []
        for (var i = 0; i < element.attributes.length; i++) {
          var a = element.attributes[i]
          clone.push({ name: a.name, value: a.value, originalValue: a.value })
        }
        element.originalAttributes = clone

        // Optionally store snapshots of text/html for completeness
        element.originalText = element.textContent
        element.originalHtml = element.innerHTML
        element.originalOuterHtml = element.outerHTML
        element.originalLabel = element.label
        element.originalValue = element.value
        element.originalStyle = element.style
      }
    },

    runOnEvent: function (parsedCall) {
      if (parsedCall.exec) {
        var func = dom._eventMap[parsedCall.exec.func] || parsedCall.exec.func,
          el = parsedCall.exec.element,
          exec = el.executed && el.executed[func],
          runonce = el && parsedCall.exec.runonce,
          hasAttr = el && el.getAttribute

        // Don't fire events if a parent hasn't loaded yet
        var p = el.parentElement
        while (p) {
          if (p._dataLoaded === false) return
          p = p.parentElement
        }

        if (!exec) {
          var call = hasAttr && el.getAttribute('on' + func)
          if (call) {
            if (runonce !== false) el.executed[func] = true
            el.call = call
            app.call(call, parsedCall.exec)
            el.executed = {} // Reset
          }

          var call = hasAttr && el.getAttribute('onif' + func)
          if (call) dom.if(el, call)

          // Register live binding for bindglobal
          if (func === 'bindglobal' && !el._live) {
            var bg = hasAttr && el.getAttribute('onbindglobalchange')
            if (bg) {
              var attr = bg.split(':')[1]
              var original = el.originalAttributes
              var template = ''
              for (var k = 0; k < original.length; k++) {
                if (original[k].name === attr) { template = original[k].originalValue || original[k].value; break }
              }
              el._live = { attr: attr, template: template, callPrefix: attr + ':' }
              app.globals._live.push(el)
            } else {
              el._live = null
            }
          }
        }
      } else {
        var func = parsedCall.attribute,
          el = parsedCall.element,
          call = hasAttr && el.getAttribute('onif' + func)
        if (call) dom.if(el, call)
      }
    },

    /**
     * @function onchange
     * @memberof app.element
     */
    onchange: function (object, value, once) {
      if (!value) return

      var onchange = object.getAttribute('on' + value.replace('set', '') + 'change')
      if (!onchange) return

      // Prevent bind -> onchange -> rerun -> bind recursion while preserving
      // the first change callback.
      if (once && object._onchangeRunning) return
      if (once) object._onchangeRunning = true

      try {
        app.call(onchange, { srcElement: object })
      } finally {
        if (once) object._onchangeRunning = false
      }
    },

    /**
     * @function onload
     * @memberof app.element
     * @desc Handles onload attributes for single elements or a NodeList.
     * @param {HTMLElement | NodeList} object - The element or NodeList to process.
     * @param {string} value - The attribute value to parse.
     */
    onload: function (object, value) {
      var elements = []

      if (object && object.nodeType) {
        elements.push(object)
      } else if (object.length !== undefined) {
        for (var i = 0; i < object.length; i++) {
          elements.push(object[i])
        }
      }

      var part1 = '', part2 = value

      if (value.indexOf('--') !== -1) {
        var plugin = value.split('--'),
          part1 = plugin[0] + '--',
          part2 = plugin[1]
      } else if (value.indexOf('-') !== -1) {
        var module = value.split('-'),
          part1 = module[0] + '-',
          part2 = module[1]
      }

      for (var j = 0; j < elements.length; j++) {
        var element = elements[j],
          onload = element.getAttribute(part1 + 'on' + part2 + 'load')
        if (onload) {
          app.call(onload, { srcElement: element })
        }
      }
    },

    /**
     * @function onsubmit
     * @memberof app.element
     */
    onsubmit: function (e) {
      if (app.adf) app.adf._form(e) // Ajax Data Form support via module.

      // Call actions with delay to allow key events to finish.
      setTimeout(function () {
        var srcEl = e.srcElement,
          attr = srcEl.getAttribute('onformsubmit'),
          submit = attr && attr.split(';')

        for (action in submit) {
          app.call(submit[action], { element: srcEl })
        }
      }, 50)
    }
  },

  /**
   @namespace log
   @memberof app
   @desc Handles logging of information and errors.
   */
  log: (function () {
    var methods = ['info', 'error', 'warn'],
      msg = {
        100: 'Skipping attribute:',
        400: 'Attribute not found:'
      },
      l = {}

    for (var i = 0; i < methods.length; i++) {
      (function (m) {
        l[m] = function (v) {
          var ok = app.debug === 'true' || app.debug === 'localhost' && app.isLocalNetwork
          if (!ok) return function () { }

          var p = m === 'info' ? (v ? ' ❱' : '❚') : (msg[v] || '')

          return function () {
            if (console && console[m]) {
              // Convert arguments to array and prepend our prefix
              var args = Array.prototype.slice.call(arguments)
              args.unshift(p)
              // IE10 requires apply to be called on console
              Function.prototype.apply.call(console[m], console, args)
            }
          }
        }
      })(methods[i])
    }

    return l
  })(),

  /**
   * @namespace config
   * @memberof app
   * @desc Handles configuration settings for the application.
   */
  config: {

    /**
     * @function get
     * @memberof app.config
     * @param {string} extension - The name of the extension (plugin or module).
     * @param {object} standard - The standard configuration object.
     * @param {object} element - The DOM element.
     * @returns {object} final - The final configuration object.
     * @desc Gets the configuration from the DOM element and overrides the standard configuration.
     */
    get: function (extension, standard, element) {
      var value = element && element.getAttribute ? element.getAttribute(extension ? extension + '-conf' : 'conf') : '',
        override = value ? app.parse.attribute(value) : {},
        final = {}
      for (var prop in standard) {
        final[prop] = override.hasOwnProperty(prop) ? override[prop] : standard[prop]
      }

      return final
    },

    /**
     * @function set
     * @memberof app.config
     * @param {object} [scriptElement=null] - The script DOM element.
     * @desc Sets the configuration to the app object.
     */
    set: function (scriptElement) {
      var config = this.get(false, {
        debug: false,
        debugLocalhost: false,
        resetStyle: 'false',
        varsDir: 'assets/json/vars',
        storageKey: false,
        //fileExtension: '.html'
      }, scriptElement || app.script.element)

      for (var prop in config) {
        if (config.hasOwnProperty(prop)) {
          app[prop] = config[prop]
        }
      }

      app.resetStyles()
    }
  },

  /**
   * @namespace state
   * @memberof app
   * @desc Provides lightweight in-memory application state and subscriptions.
   */
  state: (function () {
    var current = {},
      subscribers = []

    function notify() {
      for (var i = 0, list = subscribers.slice(); i < list.length; i++) {
        try {
          list[i](current)
        } catch (e) {
          app.log.error()('State subscriber error:', e)
        }
      }
    }

    return {
      get: function (name) {
        return name === undefined ? current : current[name]
      },

      set: function (name, value) {
        var changes = typeof name === 'string' ? {} : name,
          next = {},
          changed = false,
          key

        if (typeof name === 'string') changes[name] = value
        if (!changes || typeof changes !== 'object' || Array.isArray(changes)) return current

        for (key in current) {
          if (Object.prototype.hasOwnProperty.call(current, key)) next[key] = current[key]
        }
        for (key in changes) {
          if (Object.prototype.hasOwnProperty.call(changes, key)) {
            if (current[key] !== changes[key]) changed = true
            next[key] = changes[key]
          }
        }

        if (!changed) return current
        current = next
        notify()
        return current
      },

      subscribe: function (listener) {
        if (typeof listener !== 'function') return function () { }
        subscribers.push(listener)
        return function () {
          var index = subscribers.indexOf(listener)
          if (index !== -1) subscribers.splice(index, 1)
        }
      }
    }
  })(),

  /**
   * @namespace globals
   * @memberof app
   * @desc Handles global variables for the application.
   */
  globals: {
    frontVersion: { major: 1, minor: 1, patch: 0, build: 854 },
    language: document.documentElement.lang || 'en',
    docMode: document.documentMode || 0,
    isFrontpage: document.doctype ? true : false,
    isLocalNetwork: false,
    href: '',
    title: '',
    windowHeight: (window.visualViewport && window.visualViewport.height) || window.innerHeight,
    windowWidth: (window.visualViewport && window.visualViewport.width) || window.innerWidth,

    set: function (name, value) {
      window.app.globals[name] = value
    },

    get: function (name) {
      return window.app.globals[name]
    },

    _live: [],

    refresh: function () {
      var prev = this.href
      this.href = location.href
      if (prev === this.href) return
      this.title = document.title
      var alive = [], el, live, bindings, b, parts, resolved, attrValue
      for (var i = 0, len = this._live.length; i < len; i++) {
        el = this._live[i]
        if (!document.contains(el)) continue
        alive.push(el)
        live = el._live
        attrValue = live.template
        bindings = el.getAttribute('bindglobal').split(';')
        for (b = 0; b < bindings.length; b++) {
          parts = bindings[b].split(':')
          resolved = app.element.getPropertyByPath(this, parts[1])
          attrValue = attrValue.replace(new RegExp('\\{' + parts[0] + '(?::[^}]*)?\\}', 'g'), resolved || '')
        }
        el.setAttribute(live.attr, attrValue)
        app.call(live.callPrefix + attrValue, { srcElement: el })
      }
      this._live = alive
    }
  },

  /**
   * @namespace caches
   * @memberof app
   * @desc Handles caching mechanisms for different types of data.
   */
  caches: {
    module: {},
    var: {},
    page: {},
    template: {},

    /**
     *
     * @function get
     * @memberof app.caches
     */
    get: function (mechanism, type, key, options) {
      options = options || {}
      var data
      if (app.storageKey) key = app.storageKey + '_' + key
      switch (mechanism) {
        case 'local':
          data = JSON.parse(localStorage.getItem(key))
          break
        case 'session':
          data = JSON.parse(sessionStorage.getItem(key))
          break
        case 'cookie':
          data = document.cookie
          break
        default:
          data = app.caches[type][key]
          if (data && options.fetchJson) data = JSON.parse(data.data)
      }
      return data
    },

    /**
     *
     * @function set
     * @memberof app.caches
     */
    set: function (mechanism, type, key, response, format, ttl) {
      if (app.storageKey) key = app.storageKey + '_' + key
      var data = response.responseText || response.data,
        status = response.status,
        headers = response.headers

      switch (format) {
        case 'xml':
          data = new DOMParser().parseFromString(data, 'text/xml')
          break
        case 'json':
          var json = app.parse.json(data)
          data = json.value
          this.responseError = json.errorMessage

          // Resolve {key} references in var JSON using top-level values.
          if (type === 'var' && data) {
            var raw = JSON.stringify(data)
            data = JSON.parse(raw.replace(/\{(\w+)\}/g, function (m, k) { return typeof data[k] === 'string' ? data[k] : m }))
          }

          break
      }

      var cacheData = {
        'data': data,
        'status': status ? status : '',
        'headers': headers,
        'globals': app.globals,
        'ttl': ttl ? ttl : false,
        'expires': ttl ? Number(Date.now() + Number(ttl)) : false
      }

      app.caches[type][key] = cacheData

      switch (mechanism) {
        case 'local':
          localStorage.setItem(key, JSON.stringify(cacheData, function (k, v) {
            return k === '_live' ? undefined : v
          }))
          break
        case 'session':
          sessionStorage.setItem(key, JSON.stringify(cacheData, function (k, v) {
            return k === '_live' ? undefined : v
          }))
          break
        case 'cookie':
          document.cookie = cacheData.data
          break
      }
    },

    /**
     *
     * @function validate
     * @memberof app.caches
     */
    validate: function (options) {
      if (options.ttl > 0) {
        var cache = app.caches.get('local', options.keyType, options.storageKey),
          now = Date.now()

        if (cache) {
          if (now < cache.expires && options.ttl === cache.ttl) {
            app.log.info()('Cache hit')
            return cache
          }

          // Cache expired.
          this.remove('local', options.storageKey)
        }
      }
    },

    /**
     *
     * @function remove
     * @memberof app.caches
     */
    remove: function (mechanism, key) {
      if (app.storageKey) key = app.storageKey + '_' + key
      switch (mechanism) {
        case 'local':
          localStorage.removeItem(key)
          break
        case 'session':
          sessionStorage.removeItem(key)
          break
      }
    }
  },

  /**
   * @namespace listeners
   * @memberof app
   * @desc Handles event listeners for DOM elements.
   */
  listeners: {
    add: function (element, eventType, callback) {
      element.removeEventListener(eventType, callback)
      element.addEventListener(eventType, callback)
      element.listeners = element.listeners || {}
      element.listeners[eventType] = (element.listeners[eventType] || []).concat(callback)
    },

    remove: function (element, eventType, callback) {
      element.removeEventListener(eventType, callback)
    },

    dispatch: function (name, detail) {
      try {
        // Ensure CustomEvent exists (polyfill for old browsers)
        if (typeof window.CustomEvent !== 'function') {
          window.CustomEvent = function (event, params) {
            params = params || { detail: undefined, bubbles: false, cancelable: false }
            var evt = document.createEvent('CustomEvent')
            evt.initCustomEvent(event, params.bubbles, params.cancelable, params.detail)
            return evt
          }
          window.CustomEvent.prototype = window.Event.prototype
        }

        var ev = new CustomEvent(name, { detail: detail, bubbles: true, cancelable: false })
        // dispatch on window (listeners registered on window) or document fallback
        if (window && window.dispatchEvent) window.dispatchEvent(ev)
        else if (document && document.dispatchEvent) document.dispatchEvent(ev)
      } catch (err) {
        // silent failure for very old environments
      }
    },

    change: function (type, object, test) {
      // Todo
      var changeValue = object.attributes.onvaluechange,
        changeValueIf = object.attributes.onvaluechangeif,
        changeStateValue = object.attributes.onstatevaluechange,
        changeStateValueIf = object.attributes.onstatevaluechangeif,
        changeSelect = object.attributes.onselectchange

      if (changeValue) {
        /*var beforeChangeValue = object.attributes.onbeforevaluechange,
          afterChangeValue = object.attributes.onaftervaluechange
        */
        console.error('change: ' + changeValue.value)
        app.call(changeValue.value, { element: object })
      }

      if (changeValueIf) {
        var value = changeValueIf.value.split(':'),
          compareValue = object.value,
          values = value.slice(1).join(':'),
          call = values.split('?'),
          result = compareValue === value[0] ? call[0] : call[1] || call[0]
        app.call(result)
      }

      if (changeStateValueIf) {
        var val = changeStateValueIf.value.split(';'),
          attr = object.value

        var element = app.element.select('#result'),
          elValue = element.attributes.statevalue.value

        // Check if statevalue contains an operator followed by a number
        var match = elValue.match(/([\+\-\*\/])(\d+)$/)

        if (match) {
          // Keep the numeric part following the last operator in the input value
          element.value = match[2]
        }
      }

      if (changeStateValue) {
        app.call(changeStateValue.value, { element: object, state: true })
      }

      // Experimental
      if (changeSelect) {
        app.call(changeSelect.value)
        var previouslySelected = app.element.select('input[type="radio"][selected="true"]')

        if (previouslySelected) {
          previouslySelected.removeAttribute('selected') // Clear the previous selection
          app.call(previouslySelected.getAttribute('onunselected'))
        }

        object.setAttribute('selected', 'true') // Mark the current radio as selected
      }
    }
  },

  /**
   * @namespace assets
   * @memberof app
   * @desc Handles loading and managing application assets.
   */
  assets: {
    load: function () {
      if (app.globals.get('isFrontpage')) {
        dom.doctitle(false, document.title)
        app.srcDocTemplate = document.body.innerHTML
        app.globals.refresh()
        this.get.extensions()
        // Continue to show application when no assets to load
        if (app.vars.total === 0 && app.extensions.total === 0) app.disable(false)
      } else {
        var templateElement = app.element.select('template', true)[0], // Get only the first template element.
          templateAttr = templateElement && templateElement.attributes,
          elementSrcDoc = templateAttr && templateAttr.srcdoc && templateAttr.srcdoc.value,
          elementSrc = templateAttr && templateAttr.src && templateAttr.src.value,
          templateSrcDoc = elementSrcDoc || false,
          templateSrc = elementSrc && elementSrc.split(';') || [],
          bindvar = templateAttr && templateElement.getAttribute('bindvar') || ''

        app.srcTemplate = {
          url: {
            srcDoc: templateSrcDoc,
            src: templateSrc
          },
          page: false,
          total: templateSrc.length + (templateSrcDoc ? 1 : 0),
          bindvar: bindvar
        }

        this.get.templates()
      }
    },

    set: function (scriptAttr) {
      var modules = scriptAttr && scriptAttr.module && scriptAttr.module.value.split(';') || [],
        plugins = scriptAttr && scriptAttr.plugin && scriptAttr.plugin.value.split(';') || [],
        vars = scriptAttr && scriptAttr.var && scriptAttr.var.value.split(';') || []

      app.extensions = {
        module: modules,
        plugin: plugins,
        total: modules.length + plugins.length,
        loaded: 0
      }

      app.vars.name = vars
      app.vars.total = vars.length
    },

    get: {
      vars: function () {
        // If no vars to load, proceed to finalize immediately.
        if (app.vars.total === 0) return app.xhr.finalize('var')

        app.log.info()('Loading vars...')
        for (var j = 0; j < app.vars.total; j++) {
          var name = app.vars.name[j]
          var cache = app.caches.get('session', 'var', name)
          if (cache && cache.data) {
            app.caches.set('window', 'var', name, cache)
            app.vars.loaded++
            app.xhr.finalize('var')
          } else {
            app.log.info(1)(name)
            app.xhr.request({
              url: app.varsDir + '/' + name + '.json',
              type: 'var',
              cache: {
                mechanism: 'session',
                format: 'json',
                keyType: 'var',
                key: name
              }
            })
          }
        }
      },

      /**
       * @function extensions
       * @memberof app.get
       * @param {function} [runAttributes] - A flag to indicate if the runAttributes function should be called after all modules are loaded.
       * @desc Loads extensions(modules) from the `module` attribute of the script element and call autoload function if exists.
       */
      extensions: function () {
        // If no extensions to load, proceed to vars immediately.
        if (app.extensions.total === 0) return app.assets.get.vars()

        app.log.info()('Loading extensions...')

        var allExtensions = app.extensions.module.concat(app.extensions.plugin),
          modulesCount = app.extensions.module.length

        for (var i = 0; i < app.extensions.total; i++) {
          (function (i) {

            // Determine if the current script is a module or a plugin
            var isModule = i < modulesCount
            var folder = isModule ? 'modules' : 'plugins'

            var script = document.createElement('script')
            script.name = allExtensions[i]
            script.src = app.script.path + folder + '/' + script.name + '.js'
            script.defer = true

            script.onload = function () {
              app.log.info(1)(this.name)
              app.extensions.loaded++
              var name = isModule ? app.module[this.name] : app.plugin[this.name]

              if (name) {
                name.conf = function () { }

                if (name.__autoload) {
                  name.__autoload({
                    element: app.script.element,
                    name: this.name
                  })
                }
              }

              if (app.extensions.loaded === app.extensions.total) {
                app.assets.get.vars()
              }
            }

            document.head.appendChild(script)
          })(i)
        }
      },

      /**
       * @function templates
       * @memberof app.get
       */
      templates: function () {
        app.log.info()('Loading templates...')
        var src = app.srcTemplate.url.src,
          srcDoc = app.srcTemplate.url.srcDoc,
          hasStartpage = srcDoc ? -1 : 0

        for (var i = 0; i < app.srcTemplate.total; i++) {
          var isStartpage = srcDoc && i === 0 ? true : false,
            currentTemplate = isStartpage ? srcDoc : src[i + hasStartpage],
            url = window.location.origin + window.location.pathname.replace(/\/+$/, '') + '/' + currentTemplate + '.html'

          app.xhr.request({
            url: url,
            type: 'template',
            isSrcDoc: isStartpage,
            cache: {
              mechanism: 'window',
              format: 'html',
              keyType: 'template',
              key: currentTemplate
            },
          })
        }
      }
    }
  },

  /**
   * @namespace attributes
   * @memberof app
   * @desc
   */
  attributes: {

    defaultExclude: [
      'action',
      'async',
      'alt',
      'autocomplete',
      'checked',
      'conf',
      'class',
      'click',
      'charset',
      'content',
      'dbclick',
      'defer',
      'href',
      'for',
      'id',
      'lang',
      'module',
      'name',
      'open',
      'required',
      'selected',
      'src',
      'style',
      'readonly',
      'rel',
      'target',
      'type',
      'title',
      'value'],

    deferredAttributes: ['clone'],

    _deferred: [],

    runDeferred: function () {
      var queue = this._deferred
      this._deferred = []
      for (var i = 0; i < queue.length; i++) {
        var d = queue[i]
        if (!d.element.parentNode || !dom[d.name]) continue
        var source = app.element.select(d.value)
        if (source) {
          dom[d.name](d.element, d.value)
        } else {
          this._deferred.push(d) // Re-queue if source not in DOM yet.
        }
      }
    },

    /**
     * @function run
     * @memberof app.attributes
     * @param {string|Object} [selector='html *'] - A CSS selector or an object representing elements to be processed.
     * @param {Array} [exclude] - An array of items to be excluded from processing.
     * @param {boolean} [ignoreStop] - If true, ignore the stop attribute.
     * @param {boolean} [resetContent] - If true, restore the original HTML content of elements before running attributes.
     * @desc Runs Front Text Markup Language in elements matching the given selector or provided object.
     */
    run: function (selector, exclude, ignoreStop, resetContent) {
      var selector = selector || 'html *',
        node = typeof selector === 'object' ? selector : app.element.select(selector, true),
        excludes = (exclude || []).concat(this.defaultExclude),
        orderMap = {}

      app.log.info()('Running attributes (' + selector + ') ...')
      for (var i = 0; i < node.length; i++) {
        var element = node[i],
          attributes = element.attributes

        // Skip elements removed from DOM (e.g. iterate replaced innerHTML).
        if (!document.contains(element)) continue

        if (resetContent && element.originalHtml) app.element.resetContent(element)

        var runorder = attributes.runorder ? attributes.runorder.value.split(';') : [],
          run = attributes.run ? attributes.run.value : false,
          stop = attributes.stop && !ignoreStop ? attributes.stop.value.split(';') : [],
          exclude = stop && excludes.indexOf('stop') === -1 ? excludes.concat(stop) : excludes

        app.element.saveOriginalValues(element)
        attributes = [].slice.call(attributes)

        // Normalize attributes for IE.
        if (app.docMode > 0 && app.docMode <= 11) {
          attributes = attributes.reverse()
        }

        if (runorder) {
          for (var j = 0; j < runorder.length; j++) {
            orderMap[runorder[j]] = j
          }

          // Sort attributes based on runorder.
          attributes.sort(function (a, b) {
            var indexA = orderMap[a.name] !== undefined ? orderMap[a.name] : Number.MAX_VALUE,
              indexB = orderMap[b.name] !== undefined ? orderMap[b.name] : Number.MAX_VALUE
            return indexA - indexB
          })
        }

        if (run !== 'false') {
          for (var j = 0; j < attributes.length; j++) {
            var attrName = attributes[j].name,
              attrValue = attributes[j].value,
              attrFullname = dom._actionMap[attrName] || attrName,
              actionResult = undefined

            if (exclude.indexOf(attrName) === -1 && exclude.indexOf(attrFullname) === -1) {
              var name = attrFullname.split('-')
              element.originalAttribute = dom._actionMap[attrName] && attrName

              // Defer attributes that depend on fully-processed DOM.
              if (this.deferredAttributes.indexOf(attrName) !== -1) {
                this._deferred.push({ element: element, name: attrName, value: attrValue })
                continue
              }

              if (attrName === 'include') dom.setUniqueId(element) // Add ID to all includes.

              if (app.plugin[name[0]] && name[1] === '' && name[2]) {
                app.log.info(1)(name[0] + ':' + name[0] + '-' + name[1])
                element.lastRunAttribute = attrName
                actionResult = app.plugin[name[0]][name[2]] ? app.plugin[name[0]][name[2]](element) : app.log.error(400)(name[0] + '--' + name[2])
              } else if (app.module[name[0]] && name[1]) {
                app.log.info(1)(name[0] + ':' + name[0] + '-' + name[1])
                element.lastRunAttribute = attrName
                actionResult = app.module[name[0]][name[1]] ? app.module[name[0]][name[1]](element) : app.log.error(400)(name[0] + '-' + name[1])
              } else if (dom[name]) {
                app.log.info(1)('dom.' + name)
                element.lastRunAttribute = attrName
                actionResult = dom[name](element, attrValue)
              }
              element.executed = {}

              // Actions can own their event lifecycle by returning false.
              if (actionResult !== false) {
                app.element.runOnEvent({ exec: { func: attrName, element: element } })
              }
            } else {
              app.log.warn(100)(name + '')
            }
          }
        }
      }
    }
  },

  /**
   * @namespace variables
   * @memberof app
   * @desc Handles updating variables in the application.
   */
  variables: {

    /**
    * @namespace update
    * @memberof app.variables
    * @desc Update module for replacing variables in attributes and content.
    */
    update: {

      /**
       * @function attributes
       * @memberof app.variables.update
       * @desc Replaces {var} in element attributes.
       */
      attributes: function (object, replaceVariable, replaceValue, options) {
        options = options || {}
        if (replaceVariable) {
          if (options.reset && !options.resetSoft) {
            app.variables.reset.attributes(object)
            options.reloadContent && app.element.resetContent(object)
          }

          if (options.resetSoft) {
            app.variables.reset.attribute(object, options.single)
          }

          var regex = new RegExp('\\{\\s*' + replaceVariable + '\\s*(?::((?:{[^{}]*}|[^}])+))?\\}', 'g')
          for (var i = 0; i < object.attributes.length; i++) {
            var attr = object.attributes[i]
            // Check if the regex is matched before updating the attribute.
            if (regex.test(attr.value)) {
              attr.originalValue = attr.value
              // Update the attribute value directly.
              attr.value = attr.value.replace(regex, replaceValue === 0 ? '0' : replaceValue || '$1' || '')
            }
          }

          if (options.reset && !options.resetSoft) {
            var exclude = ['stop'].concat(options.exclude || [])
            app.attributes.run([object], exclude, true)
          }
        }
      },

      /**
      * @function content
      * @memberof app.variables.update
      */
      content: function (object, replaceVariable, replaceValue) {
        // Escape special characters in the variable pattern to create a valid regular expression.
        var escapedVariable = replaceVariable.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')

        // Create a regular expression using the escaped variable pattern.
        var variableRegex = new RegExp('{' + escapedVariable + '(?::([^}]+))?}', 'g')

        // Create a stack for elements to process
        var elementsToProcess = [object]

        // Process elements in the stack
        while (elementsToProcess.length > 0) {
          var element = elementsToProcess.pop()

          // If the element is an Element node, add its children to the stack
          if (element.nodeType === 1) {
            var childNodes = element.childNodes
            for (var i = childNodes.length - 1; i >= 0; i--) {
              elementsToProcess.push(childNodes[i])
            }
            // If the element is a Text node, replace the variable pattern
          } else if (element.nodeType === 3) {
            var originalContent = element.nodeValue
            var modifiedContent = originalContent.replace(variableRegex, replaceValue === 0 ? '0' : replaceValue || '$1' || '')

            if (originalContent !== modifiedContent) {
              element.nodeValue = modifiedContent
              if (element.parentNode) element.parentNode.renderedText = element.parentNode.textContent
            }
          }
        }
      }
    },

    /**
    * @function reset
    * @memberof app.variables
    */
    reset: {

      /**
      * @function attributes
      * @memberof app.variables.reset
      */
      attributes: function (object) {
        var original = object.originalAttributes
        for (var i = 0; i < original.length; i++) {
          var attr = original[i]
          object.setAttribute(attr.name, attr.originalValue || attr.value)
        }
      },

      /**
      * @function attribute
      * @memberof app.variables.reset
      */
      attribute: function (object, original) {
        var attr = original
        object.setAttribute(attr.name, attr.value)
      }
    }
  },

  /**
   * @namespace querystrings
   * @memberof app
   * @desc Handles query string parameters in URLs.
   */
  querystrings: {
    get: function (url, param) {
      var parser = document.createElement('a')
      // Use the provided URL, or fallback to SPA history state (for Safari), otherwise use window.location
      parser.href = url || (window.history.state && window.history.state.href) || window.location.href
      var query = parser.search.substring(1),
        vars = query.split('&')

      for (var i = 0, len = vars.length; i < len; i++) {
        var pair = vars[i].split('='),
          key = decodeURIComponent(pair[0]),
          value = decodeURIComponent(pair[1] || '')
        if (key === param) return value
      }

      return ''
    }
  },

  /**
   * @namespace templates
   * @memberof app
   * @desc Handles loading and rendering of templates.
   */
  templates: {
    loaded: 0,
    total: 0,
    elementSelectors: [
      { name: 'header' },
      { name: 'nav' },
      { name: 'aside:nth-of-type(1)' },
      { name: 'main', content: false },
      { name: 'aside:nth-of-type(2)' },
      { name: 'footer' }
    ],

    /**
     * @function render
     * @memberof app.templates
     */
    render: function () {
      app.log.info()('Rendering templates...')
      var titleEl = app.element.select('title')
      if (titleEl && app.srcTemplate.title) titleEl.outerHTML = app.srcTemplate.title
      titleEl = app.element.select('title')
      if (titleEl) app.attributes.run([titleEl])
      var currentPageTitle = titleEl ? titleEl.textContent : document.title,
        currentPageBodyContent = document.body.innerHTML,
        isReload = app.srcTemplate.page,
        srcDoc = app.srcTemplate.url.srcDoc,
        src = app.srcTemplate.url.src

      if (!app.srcDocTemplate) app.srcDocTemplate = app.caches.get('window', 'template', srcDoc).data

      if (srcDoc) {
        var srcDocCache = app.caches.get('window', 'template', srcDoc),
          srcDocPage = app.parse.text(srcDocCache.data, ['title', 'template']),
          srcDocPageBodyAttr = srcDocPage.bodyAttr,
          srcDocPageScript = app.element.find(srcDocPage, app.script.selector, true),
          srcDocPageBaseHref = app.element.find(srcDocPage, 'base', true)

        dom.hrefhost(srcDocPageBaseHref)
        var responsePageContent = srcDocPage.innerHTML

        if (!isReload) {
          app.assets.set(srcDocPageScript.attributes)
          app.language = srcDocPage.attributes.lang ? srcDocPage.attributes.lang.value : app.language
          app.script.element = srcDocPageScript

          if (app.docMode > 0 && app.docMode < 10) {
            document.open()
            document.write(responsePageContent)
            document.close()
          } else {
            dom.set('html', this.resolveBase(responsePageContent))
          }

          dom.set('body > main', this.resolveBase(currentPageBodyContent))
        }
      }

      if (src) {
        for (var i = 0; i < src.length; i++) {
          var srcCache = app.caches.get('window', 'template', src[i]),
            srcPage = app.parse.text(srcCache.data, ['meta', 'base']),
            srcTemplate = app.parse.text(app.element.find(srcPage, 'template').innerHTML),
            srcDoc = app.parse.text(app.srcDocTemplate),
            srcHasMarkup = app.element.select('template')

          for (var j = 0; j < this.elementSelectors.length; j++) {
            var elSelector = this.elementSelectors[j],
              replaceElement = 'body > ' + elSelector.name,
              parsedEl = this.resolveSection(srcTemplate, elSelector.name),
              srcDocEl = this.resolveSection(srcDoc, elSelector.name),
              targetElement = app.element.select(replaceElement)

            // Skip sections missing from both fragments or from the live document.
            if ((!parsedEl && !srcDocEl) || !targetElement) continue

            // Use the template element when available, fall back to source document.
            var activeEl = parsedEl || srcDocEl,
              inheritContent = activeEl.hasAttribute('inheritcontent'),
              content = inheritContent && srcDocEl ? srcDocEl.innerHTML : activeEl.innerHTML

            // Apply attributes: srcDoc base + template overrides
            this.applyAttributes(activeEl, targetElement, srcDocEl)

            if (elSelector.content !== false) {
              dom.set(replaceElement, this.resolveBase(content))
              srcHasMarkup && app.attributes.run(replaceElement + ' *')
            } else {
              var contentMode = activeEl.getAttribute('content')
              if (contentMode) {
                var templateContent = this.resolveBase(content)
                if (contentMode === 'prepend') {
                  targetElement.insertAdjacentHTML('afterbegin', templateContent)
                } else if (contentMode === 'append') {
                  targetElement.insertAdjacentHTML('beforeend', templateContent)
                }
                srcHasMarkup && app.attributes.run(replaceElement + ' *')
              }
            }

            srcHasMarkup && app.attributes.run(replaceElement)
          }
        }
      }

      for (var key in srcDocPageBodyAttr) {
        app.element.select('body').setAttribute(key, srcDocPageBodyAttr[key])
      }

      dom.doctitle(false, currentPageTitle)
      app.globals.refresh()

      // Execute deferred attributes after template render (all sections in DOM).
      app.attributes.runDeferred()
    },

    resolveBase: function (html) {
      return html && html.replace(/ __src="/g, ' src="').replace(/ src="(?!https?:\/\/|\/\/|\/|data:|#|\{)([^"]+)"/g, ' src="' + (app.baseHref || '/') + '$1"')
    },

    resolveSection: function (fragment, selector) {
      var children = fragment.children
      for (var i = 0; i < children.length; i++) {
        if (children[i].matches && children[i].matches(selector)) return children[i]
      }
      return null
    },

    applyAttributes: function (templateEl, targetElement, baseEl) {
      var inherit = templateEl.getAttribute('inherit') || templateEl.getAttribute('inheritattributes'),
        inheritList = inherit && inherit !== 'true' ? ';' + inherit + ';' : null,
        finalAttrs = {}

      // Preserve specified attributes from base element (or current element if no base)
      var sourceEl = baseEl || targetElement
      if (inherit !== 'false' && sourceEl) {
        for (var a = 0; a < sourceEl.attributes.length; a++) {
          var name = sourceEl.attributes[a].name
          if (!inheritList || inheritList.indexOf(';' + name + ';') !== -1) {
            finalAttrs[name] = sourceEl.attributes[a].value
          }
        }
      }

      // Apply template attributes (overrides) - skip control attributes
      for (var k = 0; k < templateEl.attributes.length; k++) {
        var name = templateEl.attributes[k].name
        if (name !== 'inherit' && name !== 'inheritcontent' && name !== 'inheritattributes') {
          finalAttrs[name] = templateEl.attributes[k].value
        }
      }

      // Replace attributes on target element
      for (var i = targetElement.attributes.length - 1; i >= 0; i--) {
        targetElement.removeAttribute(targetElement.attributes[i].name)
      }
      for (var key in finalAttrs) {
        targetElement.setAttribute(key, finalAttrs[key])
      }
    },

    applyInlineTemplate: function (responsePage) {
      var templateElement = app.element.find(responsePage, 'template')
      if (!templateElement) return

      var templateContent = app.parse.text(templateElement.innerHTML)
      var elementSelectors = this.elementSelectors

      for (var j = 0; j < elementSelectors.length; j++) {
        var elSelector = elementSelectors[j],
          templateEl = this.resolveSection(templateContent, elSelector.name),
          targetElement = app.element.select('body > ' + elSelector.name)

        if (templateEl && targetElement) {
          this.applyAttributes(templateEl, targetElement)
          app.attributes.run([targetElement])
        }
      }
    }
  },

  /**
   * @namespace xhr
   * @memberof app
   * @desc Handles XMLHttpRequests (XHR) for loading resources.
   */
  xhr: {
    currentRequest: null,
    currentAsset: { loaded: 0, total: 1 },

    /**
     * @function start
     * @memberof app.xhr
     * @desc
     */
    start: function () {
      var self = this,
        open = XMLHttpRequest.prototype.open,
        send = XMLHttpRequest.prototype.send

      self.finalize = function (type) {
        if (app.extensions.loaded === app.extensions.total
          && app.vars.loaded === (app.vars.total + app.vars.totalStore)
          && type !== 'template' && type !== 'data' && type !== 'page') {

          app.log.info()('Loaded extensions:', app.extensions.loaded + '/' + app.extensions.total +
            ', vars:', app.vars.loaded + '/' + (app.vars.total + app.vars.totalStore))

          if (!app.srcTemplate.page) app.attributes.run()

          // Execute deferred attributes after all elements are processed.
          app.attributes.runDeferred()

          // Execute autorun from script tag.
          if (app.script.autorun) app.call(app.script.autorun)

          app.disable(false)
        }
      }

      XMLHttpRequest.prototype.open = function () {
        var originalOnReadyStateChange = this.onreadystatechange
        this.onreadystatechange = function () {
          if (this.readyState === 4) {
            var statusType = {
              informational: this.status >= 100 && this.status <= 199,
              success: this.status >= 200 && this.status <= 299,
              redirect: this.status >= 300 && this.status <= 399,
              clientError: this.status >= 400 && this.status <= 499,
              serverError: this.status >= 500 && this.status <= 599
            }

            this.statusType = statusType

            var headers = this.getAllResponseHeaders().trim().split(/\r?\n/).reduce(function (acc, line) {
              var parts = line.split(': ')
              acc[parts.shift().toLowerCase()] = parts.join(': ')
              return acc
            }, {})

            this.headers = headers

            var options = this.options || {},
              type = options.type,
              global = options.global,
              cache = options.cache,
              target = options.target,
              module = options.module,
              format = options.format,
              skipTemplates = options.skipTemplates === true

            if (global) {
              // Create an object to store all globals
              var obj = {}
              // Loop through the global array
              for (var i = 0; i < global.length; i++) {
                var globalName = global[i]
                obj[globalName] = app.parse.json(this.responseText).value[globalName]
                app.globals.set(module, obj)
              }
            }

            if (cache && (statusType.success || statusType.redirect)) {
              app.caches.set(cache.mechanism, cache.keyType, cache.key, this, cache.format)

              // Cache in local when ttl is provided.
              if (cache.ttl > 0) app.caches.set('local', 'module', cache.key, this, cache.format, cache.ttl)
            }

            if (type) {
              switch (type) {
                case 'page':
                  var responsePage = app.parse.text(this.responseText, ['base']),
                    responsePageTitle = app.element.find(responsePage, 'title').textContent,
                    templateElement = app.element.find(responsePage, 'template'),
                    templateAttr = templateElement && templateElement.attributes,
                    elementSrcDoc = templateAttr && templateAttr.srcdoc && templateAttr.srcdoc.value,
                    elementSrc = templateAttr && templateAttr.src && templateAttr.src.value,
                    templateSrcDoc = skipTemplates ? false : target !== 'main' ? elementSrcDoc || false : false,
                    templateSrc = skipTemplates ? [] : elementSrc && elementSrc.split(';') || []

                  self.currentAsset.loaded = 0
                  app.vars.total = 0
                  app.extensions.total = 0 // Without this. it creates duplicate xhr requests.
                  app.templates.total = 0
                  app.templates.loaded = 0

                  app.srcTemplate = {
                    url: {
                      srcDoc: templateSrcDoc,
                      src: templateSrc
                    },
                    page: true,
                    total: templateSrc.length + (templateSrcDoc ? 1 : 0),
                    bindvar: templateAttr && templateElement.getAttribute('bindvar') || '',
                    title: responsePage.title
                  }
                  dom.bind.include = ''
                  dom.doctitle(false, responsePageTitle)
                  app.globals.refresh()
                  if (!skipTemplates) {
                    app.assets.get.templates()
                  } else {
                    app.templates.applyInlineTemplate(responsePage)
                  }
                  break
                case 'var':
                  app.vars.loaded++
                  break
                case 'template':
                  app.templates.loaded++
                  if (app.templates.loaded === app.srcTemplate.total) {
                    app.globals.set('isFrontpage', false)
                    app.templates.render()
                    app.config.set()
                    app.assets.get.extensions()
                  }
                  break
                case 'data':
                  if (self.currentAsset.total === 1) {
                    self.currentAsset.loaded = 0
                  }
                  self.currentAsset.loaded++
                  if (self.currentAsset.loaded === self.currentAsset.total) {
                    var run = this.options.onload2.run
                    app.exec(run.func, run.arg)
                  }
                  break
                case 'fetch':
                  // TODO: Make a function of format
                  app.module[module].fetchedData = format === 'json' ? app.parse.json(this.responseText).value : this.responseText
                default:
                  return
              }

              self.finalize(type)
            }
          }

          // Call the original handler if it exists
          if (originalOnReadyStateChange) {
            originalOnReadyStateChange.apply(this, arguments)
          }
        }
        open.apply(this, arguments)
      }

      XMLHttpRequest.prototype.send = function (data) {
        if (data) app.log.info()('Data: ' + data)
        send.apply(this, arguments)
      }
    },

    /**
     * @function request
     * @memberof app.xhr
     * @desc Creates XHR requests and updates the DOM based on the response.
     */
    request: function (options) {
      if (!options.url) return // prevent empty requests. example in include attribute.
      var method = options.method ? options.method.toUpperCase() : 'GET',
        url = options.url instanceof Array ? options.url : [options.url],
        target = options.target ? app.element.select(options.target) : options.element,
        targetName = options.target,
        isSrcDoc = options.isSrcDoc,
        single = options.single,
        cache = options.cache || false,
        cacheTtl = cache.ttl || false,
        headers = options.headers ? app.parse.attribute(options.headers) : {},
        srcEl = options.srcEl || false,
        enctype = options.enctype ? options.enctype : 'application/json',
        onload = options.onload,
        error = options.error,
        beforesuccess = options.beforesuccess,
        success = options.success,
        aftersuccess = options.aftersuccess,
        loader = options.loader,
        download = options.download,
        type = options.type,
        sync = options.sync ? options.sync : true,
        run = onload && onload.run && onload.run.func ? onload.run.func : false,
        runarg = onload && onload.run && onload.run.arg

      var xhr = new XMLHttpRequest(),
        urlExtension = url.indexOf('.') !== -1 || url == '/' || options.urlExtension === false ? '' : app.fileExtension || ''

      xhr.options = options

      if (single) {
        if (this.currentRequest) this.currentRequest.abort()
        this.currentRequest = xhr
      }

      xhr.onabort = function () {
        if (app.spa && loader) app.spa._preloader.reset()
      }

      xhr.onprogress = function (e) {
        if (app.spa && type === 'page') app.spa._preloader.load(e, true)
      }

      xhr.onload = function () {
        var status = this.statusType || {}
        if (status.informational || status.success || status.redirect) {

          if (download) {
            var name = download.value,
              link = document.createElement('a')

            link.href = URL.createObjectURL(new Blob([this.response]))
            link.download = name === 'true' ? (xhr.responseURL || '').split('/').pop() : name

            link.click()
            URL.revokeObjectURL(link.href)
            return
          }

          var responseData = this.responseText,
            responseError = this.responseError // Get the parsing error message.

          if (target) {
            dom.set(target, (onload && onload.prepend || '') + responseData + (onload && onload.append || ''))
          }

          //Todo: Fix so parsing problem shows.
          if (responseError) {
            //dom.show(error)
          }

          if (targetName === 'html' || isSrcDoc) {
            app.resetStyles()
          }

          if (onload) {
            if (run) {
              app.exec(run, runarg)
              app.attributes.runDeferred()
            }
          }

          if (beforesuccess) {
            app.call(beforesuccess.value, {
              srcElement: srcEl,
              srcAttribute: beforesuccess.name,
              response: {
                data: app.parse.json(responseData).value,
                error: responseError
              }
            })
          }

          if (success) {
            //if (srcEl) {
            app.call(success, { srcElement: srcEl })
            //}

            // Clean up error element.
            if (error) {
              var val = error.split(':')
              if (val[0] === 'show') dom.hide(val[1])
            }
          }

          if (aftersuccess) {
            var initValue = aftersuccess.originalValue
            app.call(aftersuccess.value, {
              srcElement: srcEl,
              srcAttribute: aftersuccess.name,
              response: {
                data: app.parse.json(responseData).value,
                error: responseError
              }
            })

            initValue && (aftersuccess.value = initValue) // Reset value
          }

          if (options.exec) app.element.onload(options.exec.element)

        } else if (status.clientError || status.serverError) {
          dom.hide(loader)
          if (error) app.call(error, { element: options.element })
        }
      }

      xhr.onerror = function () {
        if (error) app.call(error, { element: options.element })
      }

      xhr.open(method, url + urlExtension, sync)

      if (options.download) {
        xhr.responseType = 'arraybuffer'
      }

      if (options.credentials) {
        xhr.withCredentials = true
      }

      var payload
      if (['POST', 'PUT', 'PATCH'].indexOf(method) !== -1) {
        var json = {}
        var groups = {}

        if (srcEl.elements) {
          for (var i = 0; i < srcEl.elements.length; i++) {
            var el = srcEl.elements[i],
              name = el.name,
              val = el.value,
              ignore = el.attributes.ignorepayload || false

            if (!name || !val || ignore) continue

            var match = name.match(/^(.+)\[(\d+)\]$/)
            if (match) {
              var base = match[1],
                idx = parseInt(match[2], 10)
              if (!groups[base]) groups[base] = []
              groups[base][idx] = val
            } else {
              // dot notation support
              var parts = name.split('.'),
                cur = json
              for (var j = 0; j < parts.length - 1; j++) {
                if (!cur[parts[j]]) cur[parts[j]] = {}
                cur = cur[parts[j]]
              }
              cur[parts[parts.length - 1]] = val
            }
          }

          // merge bracket groups
          for (var key in groups) {
            var parts = key.split('.'),
              cur = json
            for (var j = 0; j < parts.length - 1; j++) {
              if (!cur[parts[j]]) cur[parts[j]] = {}
              cur = cur[parts[j]]
            }
            cur[parts[parts.length - 1]] = groups[key].join('')
          }

        } else {
          var name = srcEl.name ? srcEl.name : srcEl.attributes.name.value,
            val = srcEl.name ? srcEl.value : srcEl.outerText,
            parts = name.split('.'),
            cur = json
          for (var j = 0; j < parts.length - 1; j++) {
            if (!cur[parts[j]]) cur[parts[j]] = {}
            cur = cur[parts[j]]
          }
          cur[parts[parts.length - 1]] = val
        }

        payload = JSON.stringify(json)
      } else {
        payload = null
        enctype = 'application/x-www-form-urlencoded'
      }

      // Set headers
      headers['Content-type'] = enctype
      for (var header in headers) {
        if (headers.hasOwnProperty(header)) xhr.setRequestHeader(header, headers[header])
      }

      xhr.send(payload)
      return xhr
    }
  },
}

app.load()