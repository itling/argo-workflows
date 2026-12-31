import * as React from 'react';
import {ReactNode} from 'react';

import {tr} from '../../i18n';
import {Nudge} from './nudge';

export const SecurityNudge = (props: {children: ReactNode}) => (
    <Nudge key='security-nudge'>
        <i className='fa fa-lock-open status-icon--failed' /> {props.children}{' '}
        <a href='https://argo-workflows.readthedocs.io/en/latest/workflow-pod-security-context/' target='_blank' rel='noreferrer'>
            {tr('Learn more')}
        </a>
    </Nudge>
);
