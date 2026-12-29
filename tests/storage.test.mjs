import test from 'node:test'
import assert from 'node:assert/strict'
import { exportPayload, migrateStore, normalizeItem, parseImport } from '../src/storage.js'

test('migrateStore normalizes malformed records without dropping the store', () => {
  const result = migrateStore({ items: [{ id: 'a', type: 'unexpected', title: 42, tags: ['one', 'one', null] }] })
  assert.equal(result.version, 1)
  assert.equal(result.items[0].type, 'note')
  assert.equal(result.items[0].title, '42')
  assert.deepEqual(result.items[0].tags, ['one'])
})

test('normalizeItem preserves explicit relationships and safe defaults', () => {
  const result = normalizeItem({ id: 'n1', type: 'note', linkedIds: ['n2', 'n2'], pinned: true })
  assert.deepEqual(result.linkedIds, ['n2'])
  assert.equal(result.pinned, true)
  assert.equal(result.archived, false)
})

test('exportPayload round-trips through the import boundary', () => {
  const store = migrateStore({ items: [{ id: 'n1', type: 'note', title: 'Portable note', content: 'Keep me' }] })
  const imported = parseImport(exportPayload(store))
  assert.equal(imported.items[0].id, 'n1')
  assert.equal(imported.items[0].content, 'Keep me')
})
