import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DAYS, openingLabel, parseOpeningHours, validateHours, type OpeningHours } from '../lib/hours.ts';

const hours: OpeningHours[] = DAYS.map(day => day === 'Monday' ? { day } : { day, opens: '09:00', closes: '17:00' });
const at = (date: string, zone = 'America/New_York') => openingLabel(hours, zone, new Date(date));
test('opening inclusive, closing exclusive; business zone wins over visitor zone', () => {
  assert.equal(at('2026-11-17T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-11-17T14:00:00Z'), 'Open now · until 17:00');
  assert.equal(at('2026-11-17T22:00:00Z'), 'Closed · opens Wednesday at 09:00');
  assert.equal(at('2026-11-17T14:00:00Z', 'Asia/Tokyo'), 'Closed · opens Wednesday at 09:00');
});
test('closed weekdays and week wrap find the next service', () => {
  assert.equal(at('2026-11-16T18:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(at('2026-11-15T23:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(openingLabel(DAYS.map(day => ({ day })), 'UTC'), 'Closed · see opening hours');
});
test('missing/invalid zones stay neutral and DST changes preserve local service times', () => {
  assert.equal(at('2026-11-17T14:00:00Z', ''), 'See opening hours');
  assert.equal(at('2026-11-17T14:00:00Z', 'Mars/Base'), 'See opening hours');
  assert.equal(at('2026-03-08T12:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-03-08T13:00:00Z'), 'Open now · until 17:00');
  assert.equal(at('2026-11-01T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-11-01T14:00:00Z'), 'Open now · until 17:00');
});
test('invalid/incomplete/overnight intervals name the weekday to fix', () => {
  assert.doesNotThrow(() => validateHours(hours));
  for (const opens of ['24:00', '9:00', '18:00']) assert.throws(() => validateHours(hours.map(x => x.day === 'Tuesday' ? { ...x, opens } : x)), /Tuesday/);
  assert.throws(() => validateHours(hours.slice(1)), /Monday/);
  assert.throws(() => validateHours(hours.map(x => x.day === 'Tuesday' ? { ...x, closes: undefined } : x)), /Tuesday/);
});

test('the deli schedule follows weekday and weekend boundaries in London', () => {
  const deliHours = parseOpeningHours('Tu-Fr 09:00–18:00; Sa 08:30–17:30; Su 10:00–15:00');
  const cases = [
    ['2026-01-12T11:00:00Z', 'Closed · opens Tuesday at 09:00'],
    ['2026-01-13T08:59:00Z', 'Closed · opens today at 09:00'],
    ['2026-01-13T09:00:00Z', 'Open now · until 18:00'],
    ['2026-01-13T17:59:00Z', 'Open now · until 18:00'],
    ['2026-01-13T18:00:00Z', 'Closed · opens Wednesday at 09:00'],
    ['2026-01-17T08:29:00Z', 'Closed · opens today at 08:30'],
    ['2026-01-17T08:30:00Z', 'Open now · until 17:30'],
    ['2026-01-17T17:30:00Z', 'Closed · opens Sunday at 10:00'],
    ['2026-01-18T10:00:00Z', 'Open now · until 15:00'],
    ['2026-01-18T15:00:00Z', 'Closed · opens Tuesday at 09:00'],
    ['2026-03-29T00:59:00Z', 'Closed · opens today at 10:00'],
    ['2026-03-29T01:00:00Z', 'Closed · opens today at 10:00'],
    ['2026-03-29T08:59:00Z', 'Closed · opens today at 10:00'],
    ['2026-03-29T09:00:00Z', 'Open now · until 15:00'],
    ['2026-10-25T00:59:00Z', 'Closed · opens today at 10:00'],
    ['2026-10-25T01:00:00Z', 'Closed · opens today at 10:00'],
    ['2026-10-25T09:59:00Z', 'Closed · opens today at 10:00'],
    ['2026-10-25T10:00:00Z', 'Open now · until 15:00'],
  ];
  for (const [time, expected] of cases) assert.equal(openingLabel(deliHours, 'Europe/London', new Date(time)), expected, time);
});

test('setup schedules support omitted days, individual days and a blank schedule', () => {
  assert.deepEqual(parseOpeningHours(''), []);
  const weekdays = parseOpeningHours('Mo 10:00–16:00; We 11:00–19:00');
  assert.deepEqual(weekdays[0], { day: 'Monday', opens: '10:00', closes: '16:00' });
  assert.deepEqual(weekdays[1], { day: 'Tuesday' });
  assert.deepEqual(weekdays[6], { day: 'Sunday' });
  assert.throws(() => parseOpeningHours('We 11:00–19:00; We 10:00–16:00'), /repeat Wednesday/);
});
