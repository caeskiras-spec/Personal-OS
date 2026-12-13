import test from 'node:test'
import assert from 'node:assert/strict'
import { generateSlots, getWeekday, localToUTC } from '../lib/booking/slots.js'

const options = {
  dateStr: '2026-06-08', tz: 'Europe/Moscow', durationMin: 30,
  rules: [{ start_time: '10:00:00', end_time: '11:30:00' }],
  now: new Date('2026-06-08T06:00:00Z'),
}

test('availability uses Monday as day zero and the host time zone', () => {
  assert.equal(getWeekday(options.dateStr), 0)
  assert.equal(getWeekday('2026-06-14'), 6)
  assert.equal(localToUTC(options.dateStr, '10:00', options.tz).toISOString(), '2026-06-08T07:00:00.000Z')
})

test('a busy interval blocks only overlapping slots', () => {
  const busyRanges = [{ start_at: '2026-06-08T07:30:00Z', end_at: '2026-06-08T08:00:00Z' }]
  const slots = generateSlots({ ...options, busyRanges })
  assert.deepEqual(slots.map(s => s.startISO), ['2026-06-08T07:00:00.000Z', '2026-06-08T08:00:00.000Z'])
})

test('skip past slots and respect buffers and the end of availability', () => {
  const slots = generateSlots({ ...options, bufferMin: 10, now: new Date('2026-06-08T07:35:00Z') })
  assert.deepEqual(slots, [{ startISO: '2026-06-08T07:40:00.000Z', endISO: '2026-06-08T08:10:00.000Z' }])
})
