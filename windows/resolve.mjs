const key = s => s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}+#]/gu, '')
const aliases = new Map([
  ['chrome', 'googlechrome'], ['edge', 'microsoftedge'], ['vscode', 'visualstudiocode'],
  ['files', 'fileexplorer'], ['explorer', 'fileexplorer'], ['firefox', 'mozillafirefox'],
  ['store', 'microsoftstore'], ['msword', 'word'], ['msexcel', 'excel']
])

export function resolveApp(query, entries) {
  const term = key(query)
  if (!term || /[;&|$<>\\/:"\r\n]/.test(query)) return { status: 'invalid' }
  const strategies = [
    ['exact', app => key(app.name) === term],
    ['alias', app => key(app.name) === aliases.get(term)],
    ['word', app => term.length >= 3 && app.name.split(/[\s()-]+/).some(part => key(part) === term)]
  ]
  for (const [reason, matches] of strategies) {
    const hits = entries.filter(matches)
    if (hits.length === 1) return { status: 'matched', reason, app: hits[0] }
    if (hits.length > 1) return { status: 'ambiguous', choices: hits.map(app => app.name) }
  }
  return { status: 'missing' }
}
