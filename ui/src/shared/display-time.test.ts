import {formatTime, logTime, pickerDay, shanghaiMidnight} from './display-time';

test('timestamps use Beijing calendar dates and a 24-hour clock', () => {
    expect(formatTime('2026-12-31T16:00:00Z')).toBe('2027-01-01 00:00:00');
    expect(formatTime('2026-12-31T23:59:59+08:00')).toBe('2026-12-31 23:59:59');
    expect(formatTime(Date.parse('2026-01-01T00:02:03Z'))).toBe('2026-01-01 08:02:03');
    expect(formatTime('invalid')).toBe('-');
});
test('calendar filters round-trip without using browser midnight as the API boundary', () => {
    const day = new Date(2026, 11, 31);
    expect(shanghaiMidnight(day).toISOString()).toBe('2026-12-30T16:00:00.000Z');
    expect(pickerDay(shanghaiMidnight(day))).toEqual(day);
    expect(shanghaiMidnight(null)).toBeUndefined();
});
test('logs retain fractions and respect timezone overrides without rewriting application messages', () => {
    expect(logTime('time="2026-02-01T16:00:00.123Z" msg="OK"', 'Asia/Shanghai')).toBe('time="2026-02-02 00:00:00.123 UTC+8" msg="OK"');
    expect(logTime('time=2026-02-01T16:00:00Z msg=OK', 'UTC')).toBe('time=2026-02-01 16:00:00 UTC msg=OK');
    expect(logTime('time="unknown" msg=OK', 'Asia/Shanghai')).toBe('time="unknown" msg=OK');
    expect(logTime('normal line', 'Asia/Shanghai')).toBe('normal line');
});
