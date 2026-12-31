export const displayTimeZone = 'Asia/Shanghai';

const formatters = new Map<string, Intl.DateTimeFormat>();

// Only the presentation uses wall time. API fields and duration calculations use absolute instants.
export function formatTime(value: Date | number | string, zone = displayTimeZone): string {
    const date = value instanceof Date ? value : new Date(value);
    if (!Number.isFinite(date.getTime())) return '-';
    let formatter = formatters.get(zone);
    if (!formatter) {
        formatter = new Intl.DateTimeFormat('sv-SE', {
            timeZone: zone,
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        });
        formatters.set(zone, formatter);
    }
    return formatter.format(date);
}

// react-datepicker exchanges calendar days in the browser's zone.
export function pickerDay(instant?: Date): Date | undefined {
    if (!instant || !Number.isFinite(instant.getTime())) return undefined;
    const [year, month, day] = formatTime(instant).slice(0, 10).split('-').map(Number);
    return new Date(year, month - 1, day);
}

export function shanghaiMidnight(day: Date | null): Date | undefined {
    if (!day) return undefined;
    return new Date(Date.UTC(day.getFullYear(), day.getMonth(), day.getDate(), -8));
}

export function logTime(line: string, zone: string): string {
    const stamp = /(\btime="|^time=|^)(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2})(\.\d+)?(Z|[+-]\d{2}:\d{2})(?="|\s|$)/;
    return line.replace(stamp, (match, prefix, timestamp, fraction, offset) => {
        try {
            const result = formatTime(timestamp + offset, zone);
            return result === '-' ? match : prefix + result + (fraction || '') + ' ' + (zone === displayTimeZone ? 'UTC+8' : zone);
        } catch {
            return match;
        }
    });
}
