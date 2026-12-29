// Styles ported from Heti (https://github.com/sivan/heti), MIT License.
// Source: lib/**/*.scss

const FONT_HEI =
  '"Helvetica Neue", helvetica, arial, "Heti Hei", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"'
const FONT_SONG =
  '"Times New Roman", times, "Heti Song", serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"'
const FONT_KAI =
  '"Times New Roman", times, "Heti Kai", serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"'
const FONT_KAI_BLACK =
  '"Times New Roman", times, "Heti Kai Black", serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"'
const FONT_MONO =
  '"SFMono-Regular", consolas, "Liberation Mono", menlo, courier, monospace, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"'

const HEADINGS = 'h1, h2, h3, h4, h5, h6'
const HEADING_METAS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']
  .map((heading) => `${heading} .heti-meta`)
  .join(', ')

function nonCjkSelectors(selectors) {
  return selectors
    .flatMap((selector) => [
      `${selector}:not(:lang(zh)):not(:lang(ja)):not(:lang(ko))`,
      `${selector}:not(:lang(zh))`,
    ])
    .join(', ')
}

const DARK = '@variant dark'

function columnModifier(property, value) {
  return {
    maxWidth: 'none',
    columnGap: '2em',
    p: {
      marginBlockStart: '6px',
      marginBlockEnd: '12px',
      textIndent: '2em',
    },
    [property]: value,
  }
}

const ancientBase = {
  fontFamily: FONT_SONG,
  [HEADINGS]: {
    fontFamily: FONT_KAI_BLACK,
    fontWeight: '800',
    textAlign: 'center',
  },
  [HEADING_METAS]: {
    fontWeight: '400',
  },
  '@media screen and (min-width: 640px)': {
    [HEADING_METAS]: {
      position: 'absolute',
      lineHeight: 'inherit',
      textIndent: '0',
      display: 'inline',
      marginBlockStart: '4px',
      marginInlineStart: '8px',
    },
  },
  '.heti-meta': {
    lineHeight: '24px',
    textAlign: 'center',
    textIndent: '0',
  },
}

const styles = {
  DEFAULT: {
    css: {
      maxWidth: '42em',
      fontFamily: FONT_HEI,
      fontSize: '16px',
      fontWeight: '400',
      WebkitFontSmoothing: 'subpixel-antialiased',
      lineHeight: '1.5',
      overflowWrap: 'break-word',
      wordWrap: 'break-word',
      hyphens: 'auto',
      letterSpacing: '0.02em',

      '&::before, &::after': {
        content: '""',
        display: 'table',
      },
      '&::after': {
        clear: 'both',
      },
      '& > *:first-child, section > *:first-child, td > *:first-child': {
        marginBlockStart: '0 !important',
      },
      '& > *:last-child, section > *:last-child, td > *:last-child': {
        marginBlockEnd: '0 !important',
      },

      '&:not(:lang(zh)):not(:lang(ja)):not(:lang(ko)), &:not(:lang(zh))': {
        letterSpacing: '0',
      },
      'a, abbr, code, heti-spacing, [lang="en-US"]': {
        letterSpacing: 'normal',
      },

      blockquote: {
        marginBlockStart: '12px',
        marginBlockEnd: '24px',
        marginInlineStart: '32px',
        marginInlineEnd: '32px',
        paddingBlockStart: '12px',
        paddingBlockEnd: '12px',
        paddingInlineStart: '16px',
        paddingInlineEnd: '16px',
        backgroundColor: 'hsla(0, 0%, 0%, 0.054)',
        [DARK]: {
          backgroundColor: 'hsla(0, 0%, 100%, 0.054)',
        },
      },

      figure: {
        display: 'block',
        textAlign: 'center',
      },
      'figure > img': {
        display: 'block',
        marginInlineStart: 'auto',
        marginInlineEnd: 'auto',
      },

      hr: {
        inlineSize: '30%',
        blockSize: '1px',
        marginBlockStart: '48px',
        marginBlockEnd: '47px',
        marginInlineStart: 'auto',
        marginInlineEnd: 'auto',
        border: '0',
        backgroundColor: 'hsl(0, 0%, 80%)',
        [DARK]: {
          backgroundColor: 'hsl(0, 0%, 25%)',
        },
      },

      p: {
        marginBlockStart: '12px',
        marginBlockEnd: '24px',
        textAlign: 'justify',
      },
      [nonCjkSelectors(['p'])]: {
        textAlign: 'start',
      },

      pre: {
        marginBlockStart: '12px',
        marginBlockEnd: '12px',
        marginInlineStart: '0',
        marginInlineEnd: '0',
        paddingBlockStart: '12px',
        paddingBlockEnd: '12px',
        paddingInlineStart: '16px',
        paddingInlineEnd: '16px',
        overflow: 'auto',
        fontFamily: FONT_MONO,
        whiteSpace: 'pre',
        wordWrap: 'normal',
        borderRadius: '4px',
        backgroundColor: 'hsla(0, 0%, 0%, 0.054)',
        [DARK]: {
          backgroundColor: 'hsla(0, 0%, 100%, 0.054)',
        },
      },
      'pre code': {
        margin: '0',
        padding: '0',
        border: '0',
        borderRadius: '0',
        backgroundColor: 'transparent',
        color: 'inherit',
      },

      [HEADINGS]: {
        position: 'relative',
        margin: '0',
        marginBlockStart: '24px',
        marginBlockEnd: '12px',
        fontWeight: '600',
      },
      h1: {
        marginBlockEnd: '24px',
        fontSize: '32px',
        lineHeight: '48px',
      },
      h2: {
        fontSize: '24px',
        lineHeight: '36px',
      },
      h3: {
        fontSize: '20px',
        lineHeight: '36px',
      },
      h4: {
        fontSize: '18px',
        lineHeight: '24px',
      },
      h5: {
        fontSize: '16px',
        lineHeight: '24px',
      },
      h6: {
        fontSize: '14px',
        lineHeight: '24px',
      },
      'h1, h2, h3': {
        letterSpacing: '0.05em',
      },
      [nonCjkSelectors(['h1', 'h2', 'h3'])]: {
        letterSpacing: '0',
      },
      'h1 + h2, h2 + h3, h3 + h4, h4 + h5, h5 + h6': {
        marginBlockStart: '12px',
      },

      'ul, ol, dl': {
        marginBlockStart: '12px',
        marginBlockEnd: '24px',
      },
      'ul, ol': {
        paddingInlineStart: '32px',
      },
      'ul ul, ul ol, ol ul, ol ol': {
        marginBlockStart: '0',
        marginBlockEnd: '0',
      },
      ul: {
        listStyleType: 'disc',
      },
      ol: {
        listStyleType: 'decimal',
      },
      'ul ul, ol ul': {
        listStyleType: 'circle',
      },
      'ul ul ul, ul ol ul, ol ul ul, ol ol ul': {
        listStyleType: 'square',
      },
      li: {
        listStyleType: 'unset',
      },

      table: {
        boxSizing: 'border-box',
        tableLayout: 'fixed',
        marginBlockStart: '12px',
        marginBlockEnd: '24px',
        marginInlineStart: 'auto',
        marginInlineEnd: 'auto',
        borderCollapse: 'collapse',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'hsl(0, 0%, 80%)',
        wordBreak: 'break-word',
        [DARK]: {
          borderColor: 'hsl(0, 0%, 25%)',
        },
      },
      'th, td': {
        paddingBlockStart: '6px',
        paddingBlockEnd: '6px',
        paddingInlineStart: '8px',
        paddingInlineEnd: '8px',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'hsl(0, 0%, 80%)',
        [DARK]: {
          borderColor: 'hsl(0, 0%, 25%)',
        },
      },
      caption: {
        captionSide: 'bottom',
        marginBlockStart: '2px',
        marginBlockEnd: '-4px',
        fontSize: '14px',
        lineHeight: '24px',
      },

      a: {
        textDecoration: 'none',
      },
      'a:hover': {
        paddingBlockEnd: '1px',
        borderBlockEnd: '1px solid currentColor',
        textDecoration: 'none',
      },
      'abbr[title]': {
        paddingBlockEnd: '1px',
        borderBlockEnd: '1px dotted',
        textDecoration: 'none',
        cursor: 'help',
      },
      'b, strong': {
        fontWeight: '600',
      },
      code: {
        marginInlineStart: '0.25em',
        marginInlineEnd: '0.25em',
        fontFamily: FONT_MONO,
        fontSize: '0.875em',
      },
      dfn: {
        fontWeight: '600',
      },
      [nonCjkSelectors(['dfn'])]: {
        fontWeight: '400',
      },
      em: {
        fontWeight: '600',
      },
      figcaption: {
        display: 'inline-block',
        verticalAlign: 'top',
        fontSize: '14px',
        textAlign: 'start',
      },
      i: {
        fontStyle: 'italic',
      },
      'ins, u': {
        paddingBlockEnd: '1px',
        borderBlockEnd: '1px solid',
        textDecoration: 'none',
      },
      mark: {
        paddingBlockStart: '2px',
        paddingBlockEnd: '2px',
        paddingInlineStart: '1px',
        paddingInlineEnd: '1px',
        marginInlineStart: '1px',
        marginInlineEnd: '1px',
        backgroundColor: 'hsla(58, 100%, 50%, 0.88)',
        color: 'inherit',
        [DARK]: {
          backgroundColor: 'hsla(58, 100%, 15%, 0.88)',
        },
      },
      q: {
        quotes: '"「" "」" "『" "』"',
      },
      [nonCjkSelectors(['q'])]: {
        quotes: 'auto',
      },
      rt: {
        fontSize: '0.875em',
        fontWeight: '400',
      },
      small: {
        fontSize: '0.875em',
      },
      'sub, sup': {
        position: 'relative',
        marginInlineStart: '0.25em',
        marginInlineEnd: '0.25em',
        fontSize: '0.75em',
        fontFamily: FONT_HEI,
        fontStyle: 'normal',
        lineHeight: '1',
        verticalAlign: 'baseline',
      },
      sub: {
        bottom: '-0.25em',
      },
      sup: {
        top: '-0.5em',
      },
      'sup:target, sup a:target': {
        backgroundColor: 'hsl(210, 100%, 93%)',
        [DARK]: {
          backgroundColor: 'hsl(210, 40%, 38%)',
        },
      },
      summary: {
        paddingInlineStart: '1em',
        outline: '0',
        cursor: 'pointer',
      },
      'summary::-webkit-details-marker': {
        width: '0.6em',
        marginInlineEnd: '0.4em',
      },
      'u[title]': {
        cursor: 'help',
        borderBlockEndWidth: '3px',
        borderBlockEndStyle: 'double',
        borderBlockEndColor: 'hsla(0, 0%, 0%, 0.54)',
        [DARK]: {
          borderBlockEndColor: 'hsla(0, 0%, 100%, 0.54)',
        },
      },
      'address, cite, dfn, dt, em': {
        fontStyle: 'normal',
      },
      [nonCjkSelectors(['address', 'cite', 'dfn', 'dt', 'em'])]: {
        fontStyle: 'italic',
      },
      'abbr[title], del, ins, s, u': {
        marginInlineStart: '1px',
        marginInlineEnd: '1px',
      },

      '.heti-meta': {
        display: 'block',
        textIndent: '0',
      },
      '.heti-verse': {
        textAlign: 'center',
        textIndent: '0',
      },
      '.heti-large': {
        fontSize: '18px',
        lineHeight: '24px',
      },
      '.heti-x-large': {
        fontSize: '20px',
        lineHeight: '30px',
        letterSpacing: '0.05em',
      },
      '.heti-small': {
        fontSize: '14px',
        lineHeight: '24px',
      },
      '.heti-x-small': {
        fontSize: '12px',
        lineHeight: '18px',
      },
      '.heti-list-latin': {
        listStyleType: 'upper-latin',
      },
      '.heti-list-latin ol': {
        listStyleType: 'lower-roman',
      },
      '.heti-list-latin ol ol': {
        listStyleType: 'lower-latin',
      },
      '.heti-list-han': {
        listStyleType: 'cjk-ideographic',
      },
      '.heti-list-han ol': {
        listStyleType: 'decimal',
      },
      '.heti-list-han ol ol': {
        listStyleType: 'decimal-leading-zero',
      },
      '.heti-fn': {
        marginBlockStart: '59px',
        borderBlockStart: '1px solid',
        borderBlockStartColor: 'hsl(0, 0%, 80%)',
        fontSize: '14px',
        fontFamily: FONT_HEI,
        lineHeight: '24px',
        [DARK]: {
          borderBlockStartColor: 'hsl(0, 0%, 25%)',
        },
      },
      '.heti-fn ol': {
        marginBlockStart: '12px',
        marginBlockEnd: '0',
      },
      '.heti-fn li:target': {
        backgroundColor: 'hsl(210, 100%, 93%)',
        [DARK]: {
          backgroundColor: 'hsl(210, 40%, 38%)',
        },
      },
      '.heti-hang': {
        position: 'absolute',
        lineHeight: 'inherit',
        textIndent: '0',
      },
      '.heti-em': {
        WebkitTextEmphasis: 'filled circle',
        WebkitTextEmphasisPosition: 'under',
        textEmphasis: 'filled circle',
        textEmphasisPosition: 'under right',
      },
      '.heti-em:not(:lang(zh)):not(:lang(ja)):not(:lang(ko)), .heti-em:not(:lang(zh))': {
        WebkitTextEmphasis: 'none',
        textEmphasis: 'none',
      },
      '.heti-ruby-inline': {
        display: 'inline-flex',
        flexDirection: 'column-reverse',
        height: '1.5em',
        verticalAlign: 'top',
      },
      '.heti-ruby-inline rt': {
        display: 'inline',
        marginBottom: '-0.25em',
        lineHeight: '1',
        textAlign: 'center',
      },
      'heti-spacing': {
        display: 'inline',
      },
      'heti-spacing + sup, heti-spacing + sub': {
        marginInlineStart: '0',
      },
      '.heti-spacing-start': {
        marginInlineEnd: '0.25em',
      },
      '.heti-spacing-end': {
        marginInlineStart: '0.25em',
      },
      'heti-adjacent': {
        display: 'inline',
        textSpacingTrim: 'space-all',
        unicodeBidi: 'isolate',
      },
      '.heti-adjacent-half': {
        marginInlineEnd: '-0.5em',
      },
      '.heti-adjacent-quarter': {
        marginInlineEnd: '-0.25em',
      },
    },
  },

  sans: {
    css: {
      fontFamily: FONT_HEI,
    },
  },
  serif: {
    css: {
      fontFamily: FONT_SONG,
    },
  },
  classic: {
    css: {
      fontFamily: FONT_SONG,
      [HEADINGS]: {
        fontFamily: FONT_KAI_BLACK,
        fontWeight: '800',
      },
      'blockquote, cite, q': {
        fontFamily: FONT_KAI,
      },
      'figcaption, caption, th': {
        fontFamily: FONT_HEI,
      },
    },
  },
  hei: {
    css: {
      fontFamily: FONT_HEI,
    },
  },
  song: {
    css: {
      fontFamily: FONT_SONG,
    },
  },
  kai: {
    css: {
      fontFamily: FONT_KAI,
    },
  },
  vertical: {
    css: {
      maxWidth: 'none',
      maxHeight: '42em',
      writingMode: 'vertical-rl',
      letterSpacing: '0.125em',
      [HEADINGS]: {
        textAlign: 'start',
      },
      q: {
        quotes: '"「" "」" "『" "』"',
      },
    },
  },
  'columns-1': { css: columnModifier('columnCount', '1') },
  'columns-2': { css: columnModifier('columnCount', '2') },
  'columns-3': { css: columnModifier('columnCount', '3') },
  'columns-4': { css: columnModifier('columnCount', '4') },
  'columns-16em': { css: columnModifier('columnWidth', '16em') },
  'columns-20em': { css: columnModifier('columnWidth', '20em') },
  'columns-24em': { css: columnModifier('columnWidth', '24em') },
  'columns-28em': { css: columnModifier('columnWidth', '28em') },
  'columns-32em': { css: columnModifier('columnWidth', '32em') },
  'columns-36em': { css: columnModifier('columnWidth', '36em') },
  'columns-40em': { css: columnModifier('columnWidth', '40em') },
  'columns-44em': { css: columnModifier('columnWidth', '44em') },
  'columns-48em': { css: columnModifier('columnWidth', '48em') },
  ancient: {
    css: {
      ...ancientBase,
      p: {
        textIndent: '2em',
      },
    },
  },
  poetry: {
    css: {
      ...ancientBase,
      p: {
        textAlign: 'center',
        textIndent: '0',
      },
    },
  },
  annotation: {
    css: {
      p: {
        marginBlockStart: '0',
        marginBlockEnd: '0',
        lineHeight: '2.25',
        textIndent: '2em',
      },
      em: {
        WebkitTextEmphasis: 'filled circle',
        WebkitTextEmphasisPosition: 'under',
        textEmphasis: 'filled circle',
        textEmphasisPosition: 'under right',
        fontWeight: '400',
      },
      [nonCjkSelectors(['em'])]: {
        WebkitTextEmphasis: 'none',
        textEmphasis: 'none',
      },
      '.heti-meta': {
        marginBlockStart: '12px',
        marginBlockEnd: '24px',
      },
    },
  },
}

export default styles
