import assert from 'node:assert/strict'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import postcss from 'postcss'
import tailwindcss from '@tailwindcss/postcss'

const testDir = path.dirname(fileURLToPath(import.meta.url))
const pluginPath = path.resolve(testDir, '../src/index.js')

function toPosix(filePath) {
  return filePath.split(path.sep).join('/')
}

async function compile({ content = 'heti', css = '', config, pluginOptions = '' } = {}) {
  const dir = await mkdtemp(path.join(testDir, '.tmp-'))
  try {
    const relativePlugin = toPosix(path.relative(dir, pluginPath))
    const pluginRef = relativePlugin.startsWith('.') ? relativePlugin : `./${relativePlugin}`
    const options = pluginOptions ? ` ${pluginOptions}` : ''

    let input = `@import "tailwindcss";\n@plugin "${pluginRef}"${options};\n`

    if (config) {
      await writeFile(path.join(dir, 'tailwind.config.cjs'), `module.exports = ${config}\n`)
      input += '@config "./tailwind.config.cjs";\n'
    }

    if (content) input += `@source inline("${content}");\n`
    input += css

    const from = path.join(dir, 'input.css')
    await writeFile(from, input)

    const result = await postcss([tailwindcss()]).process(input, { from })
    return result.css
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
}

test('emits base styles, modifiers, helpers and default dark media query', async () => {
  const output = await compile({
    content: [
      'heti',
      'heti-sans',
      'heti-serif',
      'heti-classic',
      'heti-hei',
      'heti-song',
      'heti-kai',
      'heti-vertical',
      'heti-ancient',
      'heti-poetry',
      'heti-annotation',
      'heti-columns-1',
      'heti-columns-48em',
    ].join(' '),
  })

  assert.match(output, /max-width:\s*42em/)
  assert.match(output, /font-size:\s*16px/)
  assert.match(output, /font-size:\s*32px/)
  assert.match(output, /@font-face/)
  assert.match(output, /Heti Hei/)
  assert.match(output, /prefers-color-scheme:\s*dark/)
  assert.match(output, /hsla\(0,\s*0%,\s*100%,\s*0\.054\)/)

  for (const className of [
    'heti-sans',
    'heti-serif',
    'heti-classic',
    'heti-hei',
    'heti-song',
    'heti-kai',
    'heti-vertical',
    'heti-ancient',
    'heti-poetry',
    'heti-annotation',
    'heti-columns-1',
    'heti-columns-48em',
  ]) {
    assert.ok(output.includes(`.${className}`), `expected .${className} in output`)
  }

  assert.match(output, /writing-mode:\s*vertical-rl/)
  assert.match(output, /:where\(\.heti-ruby-inline\)/)
  assert.doesNotMatch(output, /\.heti--/)
})

test('supports className and fonts options', async () => {
  const output = await compile({
    content: 'foo foo-sans foo-h1:underline not-foo',
    pluginOptions: '{ className: foo; fonts: false; }',
  })

  assert.ok(output.includes('.foo-sans'))
  assert.ok(output.includes('[class~="not-foo"]'))
  assert.match(output, /\.foo-h1\\:underline/)
  assert.match(output, /:where\(h1\)/)
  assert.doesNotMatch(output, /@font-face/)
  assert.ok(!output.includes('.heti-sans'))
})

test('merges theme.heti customization and allows disabling selectors with null', async () => {
  const output = await compile({
    content: 'heti heti-sans',
    config: `{
      theme: {
        extend: {
          heti: {
            DEFAULT: {
              css: {
                h1: { fontSize: '99px' },
                pre: null,
                p: { color: 'rgb(1, 2, 3)' },
              },
            },
            sans: { css: { fontFamily: 'Custom Sans' } },
          },
        },
      },
    }`,
  })

  assert.match(output, /font-size:\s*99px/)
  assert.match(output, /color:\s*rgb\(1,\s*2,\s*3\)/)
  assert.match(output, /font-family:\s*Custom Sans/)
  assert.match(output, /pre\s*\{[\s\S]*?font-size:\s*0\.875em/) // 'pre code' remains
  assert.doesNotMatch(output, /white-space:\s*pre/)
})

test('follows a custom dark variant', async () => {
  const output = await compile({
    content: 'heti',
    css: '@custom-variant dark (&:where(.dark, .dark *));\n',
  })

  assert.match(output, /&:where\(\.dark,\s*\.dark \*\)/)
  assert.doesNotMatch(output, /@media \(prefers-color-scheme:\s*dark\)/)
})

test('generates element variants, not-heti exclusions and supports @apply', async () => {
  const output = await compile({
    content: 'heti-h1:underline heti-a:text-red-500 heti-ruby:italic not-heti',
    css: `.article-copy { @apply heti heti-classic; }\n`,
  })

  assert.match(output, /\.heti-h1\\:underline/)
  assert.match(output, /:where\(h1\):not\(:where\(\[class~="not-heti"\]/)
  assert.match(output, /:where\(a\):not\(:where\(\[class~="not-heti"\]/)
  assert.match(output, /:where\(ruby\):not\(:where\(\[class~="not-heti"\]/)
  assert.match(output, /\.article-copy\s*\{[\s\S]*?max-width:\s*42em/)
  assert.match(output, /\.article-copy\s*\{[\s\S]*?Heti Kai Black/)
})

test('generates the documented element variant set', async () => {
  const variants = [
    'headings',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'p',
    'a',
    'abbr',
    'address',
    'b',
    'blockquote',
    'caption',
    'cite',
    'code',
    'dd',
    'del',
    'dfn',
    'dl',
    'dt',
    'em',
    'figcaption',
    'figure',
    'hr',
    'i',
    'img',
    'ins',
    'li',
    'mark',
    'ol',
    'pre',
    'q',
    'rt',
    'ruby',
    's',
    'small',
    'strong',
    'sub',
    'summary',
    'sup',
    'table',
    'tbody',
    'td',
    'th',
    'thead',
    'tr',
    'u',
    'ul',
  ]

  const output = await compile({
    content: variants.map((name) => `heti-${name}:underline`).join(' '),
  })

  for (const name of variants) {
    assert.ok(output.includes(`.heti-${name}\\:underline`), `expected heti-${name} variant`)
  }
})
