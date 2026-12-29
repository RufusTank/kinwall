import { test } from 'node:test'
import assert from 'node:assert/strict'
import { wallOrder } from '../src/weekWall.ts'
test('only visible features appear, extras remain reachable, source is immutable', () => {
  const input = ['home','calendar','chores','lists','school','rewards','settings'].map(key => ({key}))
  const out = wallOrder(input)
  assert.deepEqual(out.items.map(i=>i.key),['home','calendar','lists','chores','rewards','settings','school'])
  assert.equal(out.limit,7)
  assert.equal(input[2].key,'chores')
  assert.deepEqual(wallOrder(input.slice(1,3)).items,input.slice(1,3))
})
