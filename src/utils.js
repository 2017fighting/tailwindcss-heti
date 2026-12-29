import selectorParser from 'postcss-selector-parser'

const parseSelector = selectorParser()

export function isObject(value) {
  return typeof value === 'object' && value !== null
}

export function isPlainObject(value) {
  if (typeof value !== 'object' || value === null) return false
  if (Object.prototype.toString.call(value) !== '[object Object]') return false
  if (Object.getPrototypeOf(value) === null) return true
  let proto = value
  while (Object.getPrototypeOf(proto) !== null) proto = Object.getPrototypeOf(proto)
  return Object.getPrototypeOf(value) === proto
}

export function merge(target, ...sources) {
  if (!sources.length) return target
  const source = sources.shift()
  if (isObject(target) && isObject(source)) {
    for (const key in source) {
      if (Array.isArray(source[key])) {
        if (!target[key]) target[key] = []
        source[key].forEach((item, index) => {
          if (isPlainObject(item) && isPlainObject(target[key][index])) {
            target[key][index] = merge(target[key][index], item)
          } else {
            target[key][index] = item
          }
        })
      } else if (isPlainObject(source[key])) {
        if (!target[key]) target[key] = {}
        merge(target[key], source[key])
      } else {
        target[key] = source[key]
      }
    }
  }
  return merge(target, ...sources)
}

export function castArray(value) {
  return Array.isArray(value) ? value : [value]
}

export function commonTrailingPseudos(selector) {
  const ast = parseSelector.astSync(selector)
  const matrix = []

  for (const [i, sel] of ast.nodes.entries()) {
    for (const [j, child] of [...sel.nodes].reverse().entries()) {
      if (child.type !== 'pseudo' || !child.value.startsWith('::')) break
      matrix[j] = matrix[j] || []
      matrix[j][i] = child
    }
  }

  const trailingPseudos = selectorParser.selector()

  for (const pseudos of matrix) {
    if (!pseudos) continue
    const values = new Set(pseudos.map((p) => p.value))
    if (values.size > 1) break
    pseudos.forEach((pseudo) => pseudo.remove())
    trailingPseudos.prepend(pseudos[0])
  }

  if (trailingPseudos.nodes.length) {
    return [trailingPseudos.toString(), ast.toString()]
  }

  return [null, selector]
}

export function inWhere(selector, { className, modifier, prefix = (value) => value }) {
  const prefixedNot = prefix(`.not-${className}`).slice(1)
  const selectorPrefix = selector.startsWith('>')
    ? `${modifier === 'DEFAULT' ? `.${className}` : `.${className}-${modifier}`} `
    : ''

  const [trailingPseudo, rebuiltSelector] = commonTrailingPseudos(selector)

  if (trailingPseudo) {
    return `:where(${selectorPrefix}${rebuiltSelector}):not(:where([class~="${prefixedNot}"],[class~="${prefixedNot}"] *))${trailingPseudo}`
  }

  return `:where(${selectorPrefix}${selector}):not(:where([class~="${prefixedNot}"],[class~="${prefixedNot}"] *))`
}

export function configToCss(config = {}, options) {
  function transformEntries(entries) {
    const result = {}
    for (const [key, value] of entries) {
      if (isPlainObject(value)) {
        if (key.startsWith('@') || key.startsWith('&')) {
          result[key] = transformEntries(Object.entries(value))
        } else {
          result[inWhere(key, options)] = transformEntries(Object.entries(value))
        }
      } else {
        result[key] = value
      }
    }
    return result
  }

  return transformEntries(
    Object.entries(merge({}, ...castArray(config.css || {})))
  )
}
