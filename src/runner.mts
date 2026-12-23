import type { Start } from './windows/launch.mjs'
import { parseCommand } from './parser.mjs'
import { discover } from './windows/discover.mjs'
import { cacheCatalog } from './windows/cache.mjs'
import { lookup } from './windows/launch.mjs'

export function createRunner({
  load = discover,
  start,
}: { load?: typeof discover; start?: Start } = {}) {
  const catalog = cacheCatalog(load)
  return async (input: string, { launch = false } = {}) => {
    const parsed = parseCommand(input)
    if (parsed.action !== 'open') return parsed
    return lookup(parsed.app, await catalog(), { launch, start })
  }
}
