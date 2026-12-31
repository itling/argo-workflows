import * as React from 'react';
import {ReactNode} from 'react';

import {tr} from '../../i18n';
import {Nudge} from './nudge';

export const CostOptimisationNudge = (props: {name: string; children: ReactNode}) => (
    <Nudge key={'cost-optimization-nudge/' + props.name}>
        <i className='fa fa-money-bill-alt status-icon--pending' /> {props.children}{' '}
        <a href='https://argo-workflows.readthedocs.io/en/latest/cost-optimisation/' target='_blank' rel='noreferrer'>
            {tr('Learn more')}
        </a>
    </Nudge>
);
