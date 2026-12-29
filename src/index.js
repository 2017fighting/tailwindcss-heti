import plugin from 'tailwindcss/plugin'
import fontFaces from './fonts.js'
import styles from './styles.js'
import { configToCss, inWhere } from './utils.js'

const ELEMENT_VARIANTS = [
  ['headings', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
  ['h1'],
  ['h2'],
  ['h3'],
  ['h4'],
  ['h5'],
  ['h6'],
  ['p'],
  ['a'],
  ['abbr'],
  ['address'],
  ['b'],
  ['blockquote'],
  ['caption'],
  ['cite'],
  ['code'],
  ['dd'],
  ['del'],
  ['dfn'],
  ['dl'],
  ['dt'],
  ['em'],
  ['figcaption'],
  ['figure'],
  ['hr'],
  ['i'],
  ['img'],
  ['ins'],
  ['li'],
  ['mark'],
  ['ol'],
  ['pre'],
  ['q'],
  ['rt'],
  ['ruby'],
  ['s'],
  ['small'],
  ['strong'],
  ['sub'],
  ['summary'],
  ['sup'],
  ['table'],
  ['tbody'],
  ['td'],
  ['th'],
  ['thead'],
  ['tr'],
  ['u'],
  ['ul'],
]

export default plugin.withOptions(
  ({ className = 'heti', fonts = true } = {}) => {
    return function ({ addBase, addComponents, addVariant, prefix, theme }) {
      const modifiers = theme('heti') || styles
      const options = { className, prefix }

      if (fonts) {
        for (const face of fontFaces) {
          addBase({ '@font-face': face })
        }
      }

      for (const [name, ...selectors] of ELEMENT_VARIANTS) {
        const selector = (selectors.length ? selectors : [name]).join(', ')
        addVariant(`${className}-${name}`, `& :is(${inWhere(selector, options)})`)
      }

      addComponents(
        Object.keys(modifiers).map((modifier) => ({
          [modifier === 'DEFAULT' ? `.${className}` : `.${className}-${modifier}`]: configToCss(
            modifiers[modifier],
            {
              className,
              modifier,
              prefix,
            }
          ),
        }))
      )
    }
  },
  () => {
    return {
      theme: { heti: styles },
    }
  }
)
