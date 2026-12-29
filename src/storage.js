export const STORAGE_KEY = 'mythos-atlas:data:v1'
export const SETTINGS_KEY = 'mythos-atlas:settings:v1'

const now = () => new Date().toISOString()

export function makeId(prefix = 'item') {
  return `${prefix}_${crypto.randomUUID()}`
}

export function emptyStore() {
  return { version: 1, items: [], collections: [], tags: [], updatedAt: now() }
}

export function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyStore()
    const parsed = JSON.parse(raw)
    return migrateStore(parsed)
  } catch {
    return emptyStore()
  }
}

export function saveStore(store) {
  const next = { ...store, version: 1, updatedAt: now() }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  return next
}

export function loadSettings() {
  try {
    return { theme: 'dark', density: 'comfortable', motion: 'full', ...JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}') }
  } catch {
    return { theme: 'dark', density: 'comfortable', motion: 'full' }
  }
}

export function saveSettings(settings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
  return settings
}

export function migrateStore(input) {
  const safe = input && typeof input === 'object' ? input : emptyStore()
  return {
    version: 1,
    items: Array.isArray(safe.items) ? safe.items.map(normalizeItem) : [],
    collections: Array.isArray(safe.collections) ? safe.collections : [],
    tags: Array.isArray(safe.tags) ? safe.tags : [],
    updatedAt: safe.updatedAt || now()
  }
}

export function normalizeItem(item) {
  const type = ['note', 'link', 'snippet'].includes(item?.type) ? item.type : 'note'
  const createdAt = item?.createdAt || now()
  return {
    id: item?.id || makeId(type),
    type,
    title: String(item?.title || (type === 'note' ? 'Untitled note' : type === 'link' ? 'Untitled link' : 'Untitled snippet')),
    content: String(item?.content || ''),
    url: type === 'link' ? String(item?.url || '') : '',
    description: type === 'link' ? String(item?.description || '') : '',
    tags: Array.isArray(item?.tags) ? [...new Set(item.tags.filter(tag => tag !== null && tag !== undefined).map(String).filter(Boolean))] : [],
    collectionId: item?.collectionId || '',
    linkedIds: Array.isArray(item?.linkedIds) ? [...new Set(item.linkedIds)] : [],
    pinned: Boolean(item?.pinned),
    archived: Boolean(item?.archived),
    createdAt,
    updatedAt: item?.updatedAt || createdAt,
    lastOpenedAt: item?.lastOpenedAt || ''
  }
}

export function exportPayload(store) {
  return JSON.stringify({ exportedAt: now(), product: 'Mythos Atlas', schemaVersion: 1, ...store }, null, 2)
}

export function parseImport(text) {
  const parsed = JSON.parse(text)
  if (!parsed || !Array.isArray(parsed.items)) throw new Error('The file does not contain a valid Mythos Atlas item list.')
  return migrateStore(parsed)
}
