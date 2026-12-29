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
})
