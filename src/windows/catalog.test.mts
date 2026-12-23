import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseCatalog } from './catalog.mjs'
import { cacheCatalog } from './cache.mjs'

test('accepts single results and deduplicates by app ID', () => {
  const app = { Name: 'Editor', AppID: 'Vendor!Edit' }
  const expected = [{ name: 'Editor', id: 'Vendor!Edit' }]
  assert.deepEqual(parseCatalog(JSON.stringify(app)), expected)
  assert.deepEqual(
    parseCatalog(
      JSON.stringify([
        app,
        app,
        null,
        { Name: 'Uninstall Editor', AppID: 'cleanup' },
        { Name: 'Broken', AppID: 'https://example.org' },
      ]),
    ),
    expected,
  )
})

test('shares concurrent reads, expires old results and retries failures', async () => {
  let clock = 0
  let calls = 0
  const read = cacheCatalog(
    async () => {
      if (++calls === 1) throw new Error('unavailable')
      return calls
    },
    10,
    () => clock,
  )
  await assert.rejects(read(), /unavailable/)
  assert.deepEqual(await Promise.all([read(), read()]), [2, 2])
  clock = 10
  assert.equal(await read(), 3)
})
