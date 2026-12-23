import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRunner } from './runner.mjs'

function fixture() {
  const calls: string[] = []
  const load = async () => [
    { name: 'Visual Studio Code', id: 'example!editor' },
    { name: 'Visual Studio Community', id: 'example!ide' },
  ]
  return {
    calls,
    run: createRunner({
      load,
      start: (id) => {
        calls.push(id)
      },
    }),
  }
}

test('preview resolves aliases without opening a program', async () => {
  const { calls, run } = fixture()
  const result = await run('Hey Nexus, open VS Code')
  assert.deepEqual(result, { status: 'matched', name: 'Visual Studio Code', reason: 'alias' })
  assert.deepEqual(calls, [])
})

test('an explicit launch uses only the ID supplied by discovery', async () => {
  const { calls, run } = fixture()
  const result = await run('VS Code kholo', { launch: true })
  assert.ok('status' in result)
  assert.equal(result.status, 'requested')
  assert.deepEqual(calls, ['example!editor'])
})

test('ambiguous and missing names, paths and music never start a process', async () => {
  const { calls, run } = fixture()
  for (const command of [
    'Open Studio',
    'Open Missing',
    'Open ../Code',
    'Open Spotify and play Yellow',
  ]) {
    await run(command, { launch: true })
  }
  assert.deepEqual(calls, [])
})
