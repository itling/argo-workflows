import * as React from 'react';
import {ReactNode} from 'react';

import {tr} from '../../i18n';

// https://designsystem.quickbooks.com/pattern/zero-states/
export const ZeroState = (props: {title?: string; children: ReactNode}) => (
    <div className='white-box' style={{margin: 20}}>
        <h4>{props.title || tr('Nothing to show')}</h4>
        {props.children}
    </div>
);
