import {Page} from 'argo-ui/src/components/page/page';
import * as React from 'react';

import {tr} from '../i18n';
import {uiUrl} from '../shared/base';
import {ZeroState} from '../shared/components/zero-state';
import {useCollectEvent} from '../shared/use-collect-event';

export function ApiDocs() {
    useCollectEvent('openedApiDocs');
    return (
        <Page
            title='Swagger'
            toolbar={{
                breadcrumbs: [{title: 'Swagger', path: uiUrl('apidocs')}]
            }}
        >
            <ZeroState title='Swagger'>
                <p>
                    {tr('Download the')}{' '}
                    <a href={uiUrl('assets/openapi-spec/swagger.json')} download>
                        {tr('Open API / Swagger spec')}
                    </a>
                    .
                </p>
                <p>
                    {tr('Download the')}{' '}
                    <a href={uiUrl('assets/jsonschema/schema.json')} download>
                        {tr('JSON schema')}
                    </a>
                    .
                </p>
                <p>
                    {tr('View the interactive Swagger UI')}{' '}
                    <a href='https://argo-workflows.readthedocs.io/en/latest/swagger/' target='_blank' rel='noreferrer'>
                        {tr('in the Documentation')}
                    </a>
                    .
                </p>
            </ZeroState>
        </Page>
    );
}
