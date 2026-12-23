export interface App {
  name: string
  id: string
}
const maintenance =
  /\b(uninstall|remove|repair|reset|shutdown|restart|reboot|install|setup|format|delete|wipe|uninstaller|cleanup)\b/i

export function parseCatalog(json: string) {
  const data = JSON.parse(json.replace(/^\uFEFF/, ''))
  const entries = new Map<string, App>()
  for (const item of [data].flat()) {
    if (typeof item?.Name !== 'string' || typeof item.AppID !== 'string') continue
    const name = item.Name.trim()
    const id = item.AppID.trim()
    if (!name || maintenance.test(name) || !id || /[":\r\n\0]/.test(id)) continue
    entries.set(id, { name, id })
  }
  return [...entries.values()].sort((a, b) => a.name.localeCompare(b.name))
}
