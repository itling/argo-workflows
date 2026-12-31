import {Ticker} from 'argo-ui/src/components/ticker';
import * as React from 'react';

import {tr} from '../../i18n';
import {formatTime} from '../display-time';
import {ago} from '../duration';
import useTimestamp, {TIMESTAMP_KEYS} from '../use-timestamp';
import {Tooltip} from './tooltip';

interface Props {
    date: Date | string | number;
    timestampKey?: TIMESTAMP_KEYS;
    displayLocalDateTime?: boolean;
    displayISOFormat?: boolean;
}

export function Timestamp({date, timestampKey, displayLocalDateTime, displayISOFormat}: Props) {
    const [storedDisplayISOFormat, setStoredDisplayISOFormat] = useTimestamp(timestampKey);

    const displayISOFormatValue = displayISOFormat ?? storedDisplayISOFormat;

    if (date === null || date === undefined) return <span>-</span>;

    const absolute = formatTime(date);
    if (absolute === '-') return <span>-</span>;
    return (
        <span>
            <span title={absolute + ' UTC+8'}>
                {displayISOFormatValue ? (
                    <time className='shanghai-time'>{absolute}</time>
                ) : (
                    <>
                        {displayLocalDateTime ? (
                            <>
                                {absolute} (<Ticker intervalMs={1000}>{() => ago(new Date(date))}</Ticker>)
                            </>
                        ) : (
                            <Ticker intervalMs={1000}>{() => ago(new Date(date))}</Ticker>
                        )}
                    </>
                )}
            </span>
            {timestampKey ? <TimestampSwitch storedDisplayISOFormat={storedDisplayISOFormat} setStoredDisplayISOFormat={setStoredDisplayISOFormat} /> : null}
        </span>
    );
}

export function TimestampSwitch({storedDisplayISOFormat, setStoredDisplayISOFormat}: {storedDisplayISOFormat: boolean; setStoredDisplayISOFormat: (value: boolean) => void}) {
    return (
        <Tooltip content={storedDisplayISOFormat ? tr('Switch to relative time format') : tr('Show Beijing time (UTC+8)')}>
            <a>
                <i
                    className={'fa fa-clock'}
                    style={{marginLeft: 4}}
                    onClick={e => {
                        e.stopPropagation();
                        e.preventDefault();
                        setStoredDisplayISOFormat(!storedDisplayISOFormat);
                    }}
                />
            </a>
        </Tooltip>
    );
}
