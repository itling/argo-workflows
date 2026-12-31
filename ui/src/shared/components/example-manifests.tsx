import * as React from 'react';

import {tr} from '../../i18n';

export const ExampleManifests = () => (
    <>
        {tr('You can find manifests')}{' '}
        <a href='https://github.com/argoproj/argo-workflows/tree/main/examples' target='_blank' rel='noreferrer'>
            {tr('in the examples')}
        </a>{' '}
        {tr('or templates in')}{' '}
        <a href='https://argoproj-labs.github.io/argo-workflows-catalog/' target='_blank' rel='noreferrer'>
            {tr('Workflow Template Catalog')}
        </a>
    </>
);
