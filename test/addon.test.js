import assert from 'node:assert/strict'
import test from 'node:test'

test('exports Heti and autoSpacing helper', async () => {
  globalThis.document = {}

  const module = await import('../src/addon.js')
  const { Heti, autoSpacing } = module

  assert.equal(module.default, Heti)
  assert.equal(typeof Heti, 'function')
  assert.equal(typeof autoSpacing, 'function')

  const addon = new Heti()
  assert.equal(addon.rootSelector, '.heti')

  const custom = new Heti('.custom')
  assert.equal(custom.rootSelector, '.custom')

  const makeEl = (tag, classes = []) => ({
    nodeName: tag.toUpperCase(),
    classList: { contains: (cls) => classes.includes(cls) },
  })
  assert.equal(addon.funcFilterElements(makeEl('div', ['heti-skip'])), false)
  assert.equal(addon.funcFilterElements(makeEl('div', ['not-heti'])), false)
  assert.equal(addon.funcFilterElements(makeEl('p')), true)
})
