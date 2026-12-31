import {Page} from 'argo-ui/src/components/page/page';
import * as React from 'react';
import {useEffect, useRef, useState} from 'react';
import {RouteComponentProps} from 'react-router-dom';

import {tr} from '../i18n';
import {uiUrl} from '../shared/base';
import {ZeroState} from '../shared/components/zero-state';
import {historyUrl} from '../shared/history';
import * as nsUtils from '../shared/namespaces';
import {useCollectEvent} from '../shared/use-collect-event';

export function PluginList({match, history}: RouteComponentProps<any>) {
    // state for URL and query parameters
    const isFirstRender = useRef(true);
    const [namespace] = useState(nsUtils.getNamespace(match.params.namespace) || '');
    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }
        history.push(
            historyUrl('plugins' + (nsUtils.getManagedNamespace() ? '' : '/{namespace}'), {
                namespace
            })
        );
    }, [namespace]);
    useCollectEvent('openedPlugins');

    return (
        <Page
            title={tr('Plugins')}
            toolbar={{
                breadcrumbs: [{title: tr('Plugins'), path: uiUrl('plugins')}]
            }}
        >
            <ZeroState title={tr('Plugins')}>
                <p>{tr('Plugins allow you to extend Argo Workflows with custom code.')}</p>
                <p>{tr('To list plugins:')}</p>
                <p>
                    <code>kubectl get cm -l workflows.argoproj.io/configmap-type=ExecutorPlugin</code>
                </p>
                <br />
                <p>
                    <a href='https://argo-workflows.readthedocs.io/en/latest/plugins/' target='_blank' rel='noreferrer'>
                        {tr('Learn more')}
                    </a>
                    .
                </p>
            </ZeroState>
        </Page>
    );
}
