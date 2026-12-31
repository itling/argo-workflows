import * as React from 'react';

import {tr} from '../../i18n';

export const GiveFeedbackLink = ({href}: {href: string}) => (
    <small>
        <a href={href}>
            <i className='fa fa-comment' /> {tr('Give feedback')}
        </a>
    </small>
);
