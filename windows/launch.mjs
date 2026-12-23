import { spawn } from 'node:child_process'
import { join } from 'node:path'
import { resolveApp } from './resolve.mjs'

function requestLaunch(id) {
  if (process.platform !== 'win32') throw new Error('Launching apps requires Windows.')
  return new Promise((resolve, reject) => {
    const explorer = join(process.env.SystemRoot, 'explorer.exe')
    const child = spawn(explorer, ['shell:AppsFolder\\' + id], { stdio: 'ignore', shell: false })
    child.once('error', reject)
    child.once('spawn', () => {
      child.unref()
      resolve()
    })
  })
}

// Only an ID from a unique catalog match reaches Explorer.
export async function lookup(query, entries, { launch = false, start = requestLaunch } = {}) {
  const result = resolveApp(query, entries)
  if (result.status !== 'matched') return result
  if (launch) await start(result.app.id)
  return { status: launch ? 'requested' : 'matched', name: result.app.name, reason: result.reason }
}
