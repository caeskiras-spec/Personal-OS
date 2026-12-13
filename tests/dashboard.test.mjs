import test from 'node:test'
import assert from 'node:assert/strict'
import { completedToday, focusTarget } from '../lib/dashboard-metrics.mjs'

test('count due and overdue tasks finished today in local time', () => {
  const today = '2026-03-10'
  const done = { status: 'done', due_date: today, completed_at: new Date(2026, 2, 10, 0, 5).toISOString() }
  assert.equal(completedToday([
    done, { ...done, due_date: '2026-03-08' }, { ...done, due_date: '2026-03-11' },
    { ...done, due_date: null }, { ...done, status: 'todo' }, { ...done, completed_at: null },
    { ...done, completed_at: new Date(2026, 2, 9, 23, 55).toISOString() },
  ], today), 2)
})

test('apply the daily focus target once per elapsed calendar day', () => {
  assert.equal(focusTarget(150, { from: '2026-12-01', to: '2026-12-13' }, 42), 1950)
  assert.equal(focusTarget(60, { from: '2026-03-07', to: '2026-03-09' }, 42), 180)
})

test('exclude days before signup and hide the target while account age is unknown', () => {
  const range = { from: '2000-01-01', to: '2026-12-13' }
  assert.equal(focusTarget(60, range, 5), 300)
  assert.equal(focusTarget(60, range, null), 0)
  assert.equal(focusTarget(undefined, range, 5), 0)
})
