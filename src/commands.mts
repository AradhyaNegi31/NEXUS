// Only canonical, allowlisted names may reach the launcher. Never use transcripts as paths.
const aliases = new Map([
  ['spotify', 'spotify'],
  ['spot ify', 'spotify'],
  ['spot i fy', 'spotify'],
  ['spotty fi', 'spotify'],
  ['spot a fy', 'spotify'],
  ['spotifi', 'spotify'],
  ['spotty five', 'spotify'],
  ['spottyfy', 'spotify'],
  ['calculator', 'calculator'],
  ['notepad', 'notepad'],
  ['note pad', 'notepad'],
  ['microsoft edge', 'edge'],
  ['edge', 'edge'],
  ['vs code', 'vs code'],
  ['v s code', 'vs code'],
  ['visual studio code', 'vs code'],
  ['vscode', 'vs code'],
])
export function launchIntent(text: string) {
  const q = text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\u200b-\u200d]/g, '')
    .replace(/[,.!?।:]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/^(?:hey |hi |ok |okay )?nexus /, '')
    .replace(/^(?:(?:can|could|would) you )?(?:please )?/, '')
    .replace(/ please$/, '')
  const prefix = q.match(/^(?:open(?: up)?|opne|launch|start|kholo|ओपन|ओपेन|[अआओ]प[ेै]?न्?) (.+)$/u)
  const suffix = q.match(/^(.+?) (?:ko |को )?(?:kholo|khol do|open karo|खोलो|खोल दो|ओपन करो)$/u)
  if (!prefix && !suffix) return null
  const name = (prefix || suffix!)[1].replace(/^the /, '').replace(/ (?:app|application)$/, '')
  if (/^स्प[ॉोा]?ट[िी](?:फ[़]?[ाै]?ई?|फ[़]?ाइ|ये|ए|य|फ[़]?ाय|फ[़]?ाई)$/u.test(name))
    return 'spotify'
  return aliases.get(name) ?? name
}
export function musicIntent(text: string) {
  const q = text
    .replace(/^(?:hey[,.! ]+)?nexus[,.! ]+/i, '')
    .replace(/[.!?]+$/, '')
    .trim()
  const m = q.match(
    /^(?:please )?(?:(?:open|launch|start) spotify[,.!\s]+(?:(?:and )?then |and )?)?play (?:the song )?(.+?)(?: on spotify)?$/i,
  )
  return m?.[1]?.trim() || null
}
export function canonicalCommand(text: string) {
  if (musicIntent(text)) return text
  const key = launchIntent(text)
  if (!key) return text
  const titles = new Map([
    ['spotify', 'Spotify'],
    ['calculator', 'Calculator'],
    ['notepad', 'Notepad'],
    ['edge', 'Edge'],
    ['vs code', 'VS Code'],
  ])
  return 'Open ' + (titles.get(key) || key)
}
