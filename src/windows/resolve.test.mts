import { test } from 'node:test'
import assert from 'node:assert/strict'
import { resolveApp } from './resolve.mjs'

const apps = ['Google Chrome', 'Chrome Beta', 'Studio One', 'Studio Two', 'C++'].map((name) => ({
  name,
}))
test('prefers exact names over aliases and aliases over word matches', () => {
  const result = resolveApp('Chrome', apps)
  assert.equal(result.status, 'matched')
  assert.equal(result.app.name, 'Google Chrome')
  assert.equal(resolveApp('Chrome', [...apps, { name: 'Chrome' }]).reason, 'exact')
  assert.equal(resolveApp('C++', apps).status, 'matched')
})
test('reports all ties without guessing', () => {
  assert.deepEqual(resolveApp('studio', apps), {
    status: 'ambiguous',
    choices: ['Studio One', 'Studio Two'],
  })
  assert.equal(resolveApp('one', apps).reason, 'word')
  assert.equal(resolveApp('stud', apps).status, 'missing')
  assert.equal(resolveApp('../Chrome', apps).status, 'invalid')
})
