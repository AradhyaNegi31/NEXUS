import { launchIntent, musicIntent } from './commands.mjs'

// Check music first because a combined request also starts with "open".
export type Intent =
  | { action: 'play'; query: string }
  | { action: 'open'; app: string }
  | { action: 'unknown' }
export function parseCommand(text: string): Intent {
  const input = text.trim().replace(/\s+/g, ' ')
  const query = musicIntent(input)
  if (query) return { action: 'play', query }

  const app = launchIntent(input)
  if (app) return { action: 'open', app }

  return { action: 'unknown' }
}
