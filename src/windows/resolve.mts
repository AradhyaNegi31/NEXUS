const key = (s: string) =>
  s
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}+#]/gu, '')
const aliases = new Map([
  ['chrome', 'googlechrome'],
  ['edge', 'microsoftedge'],
  ['vscode', 'visualstudiocode'],
  ['files', 'fileexplorer'],
  ['explorer', 'fileexplorer'],
  ['firefox', 'mozillafirefox'],
  ['store', 'microsoftstore'],
  ['msword', 'word'],
  ['msexcel', 'excel'],
])

export function resolveApp<T extends { name: string }>(query: string, entries: readonly T[]) {
  const term = key(query)
  if (!term || /[;&|$<>\\/:"\r\n]/.test(query)) return { status: 'invalid' as const }
  const strategies: ['exact' | 'alias' | 'word', (app: T) => boolean][] = [
    ['exact', (app) => key(app.name) === term],
    ['alias', (app) => key(app.name) === aliases.get(term)],
    [
      'word',
      (app) => term.length >= 3 && app.name.split(/[\s()-]+/).some((part) => key(part) === term),
    ],
  ]
  for (const [reason, matches] of strategies) {
    const hits = entries.filter(matches)
    if (hits.length === 1) return { status: 'matched' as const, reason, app: hits[0] }
    if (hits.length > 1)
      return { status: 'ambiguous' as const, choices: hits.map((app) => app.name) }
  }
  return { status: 'missing' as const }
}
