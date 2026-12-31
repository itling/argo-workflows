import * as React from 'react';

import {tr} from '../../i18n';
import {PhaseIcon} from './phase-icon';

export function Phase({value}: {value: string}) {
    return (
        <span>
            <PhaseIcon value={value} /> {tr(value)}
        </span>
    );
}
