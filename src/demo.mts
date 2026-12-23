import { parseCommand } from './parser.mjs'

const input = process.argv.slice(2).join(' ')
if (!input.trim()) {
  console.error('Usage: node dist/demo.mjs "Hey Nexus, open Spotify"')
  process.exitCode = 1
} else {
  console.log(JSON.stringify(parseCommand(input), null, 2))
}
