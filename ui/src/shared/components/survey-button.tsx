import * as React from 'react';

import {tr} from '../../i18n';

export const SurveyButton = () => (
    <>
        <a className='argo-button argo-button--base-o' href='https://forms.gle/LqjDUefjzcC2CKot5?utm_source=argo-ui' target='_blank' rel='noreferrer'>
            {tr('Help us by completing a short survey and see the results')}
        </a>{' '}
        <a href='https://argo-workflows.readthedocs.io/en/latest/survey-privacy-policy/?utm_source=argo-ui' style={{color: '#eee'}} target='_blank' rel='noreferrer'>
            <i className='fa fa-question-circle' />
        </a>
    </>
);
