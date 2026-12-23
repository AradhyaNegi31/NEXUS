import test from 'node:test'
import assert from 'node:assert/strict'
import { parseCommand } from './parser.mjs'

import type { Intent } from './parser.mjs'
const cases: [string, Intent][] = [
  ['Hey Nexus, open Spotify!', { action: 'open', app: 'spotify' }],
  ['Please launch V S Code', { action: 'open', app: 'vs code' }],
  ['open spot ify', { action: 'open', app: 'spotify' }],
  ['Spotify kholo', { action: 'open', app: 'spotify' }],
  ['ओपन स्पॉटिफाई', { action: 'open', app: 'spotify' }],
  [
    '  Hey Nexus, open Spotify and play Believer by Imagine Dragons!  ',
    { action: 'play', query: 'Believer by Imagine Dragons' },
  ],
  ['Play   Yellow on Spotify', { action: 'play', query: 'Yellow' }],
  ['What is Spotify?', { action: 'unknown' }],
  ['Hey Nexus', { action: 'unknown' }],
  ['', { action: 'unknown' }],
]

for (const [input, expected] of cases) {
  test(input || 'empty input', () => assert.deepEqual(parseCommand(input), expected))
}
