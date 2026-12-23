import { createRunner } from './runner.mjs'

const args = process.argv.slice(2)
const launch = args[0] === '--launch'
if (launch) args.shift()
if (!args.join(' ').trim() || args.some((arg) => arg.startsWith('--'))) {
  console.error('Usage: node dist/apps.mjs [--launch] "Open Calculator"')
  process.exitCode = 1
} else {
  try {
    const result = await createRunner()(args.join(' '), { launch })
    console.log(JSON.stringify(result, null, 2))
    if ('status' in result && result.status === 'ambiguous')
      console.error('Which app? Use its full Start menu name.')
  } catch (error) {
    console.error(
      'Could not complete app lookup or launch.',
      error instanceof Error
        ? ('code' in error && error.code) || error.message.split('\n')[0]
        : String(error),
    )
    process.exitCode = 1
  }
}
