import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { join } from 'node:path'
import { parseCatalog } from './catalog.mjs'

const run = promisify(execFile)
const script = [
  '[Console]::OutputEncoding = [Text.UTF8Encoding]::new()',
  'ConvertTo-Json -InputObject @(Get-StartApps -ErrorAction Stop | Select-Object Name, AppID) -Compress',
].join('; ')

export async function discover() {
  if (process.platform !== 'win32') throw new Error('App discovery requires Windows.')
  if (!process.env.SystemRoot) throw Error('Missing Windows root')
  const exe = join(
    process.env.SystemRoot,
    'System32',
    'WindowsPowerShell',
    'v1.0',
    'powershell.exe',
  )
  const { stdout } = await run(exe, ['-NoProfile', '-NonInteractive', '-Command', script], {
    windowsHide: true,
    timeout: 20000,
    maxBuffer: 4 * 1024 * 1024,
  })
  return parseCatalog(stdout)
}
