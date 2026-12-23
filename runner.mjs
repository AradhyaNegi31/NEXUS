import { parseCommand } from './parser.mjs'
import { discover } from './windows/discover.mjs'
import { cacheCatalog } from './windows/cache.mjs'
import { lookup } from './windows/launch.mjs'

export function createRunner({ load = discover, start } = {}) {
  const catalog = cacheCatalog(load)
  return async (input, { launch = false } = {}) => {
    const parsed = parseCommand(input)
    if (parsed.action !== 'open') return parsed
    return lookup(parsed.app, await catalog(), { launch, start })
  }
}
