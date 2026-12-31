import {Page} from 'argo-ui/src/components/page/page';
import * as React from 'react';

import {tr} from '../i18n';
import {useCollectEvent} from '../shared/use-collect-event';

import './help.scss';

export function Help() {
    useCollectEvent('openedHelp');
    return (
        <Page title={tr('Help')}>
            <div className='row'>
                <div className='columns large-4 medium-12'>
                    <div className='help-box'>
                        <div className='help-box__ico help-box__ico--manual' />
                        <h3>{tr('Documentation')}</h3>
                        <a className='help-box__link' target='_blank' href='https://argo-workflows.readthedocs.io/en/latest' rel='noreferrer'>
                            {tr('Online Help')}
                        </a>
                        <a className='help-box__link' target='_blank' href='https://argo-workflows.readthedocs.io/en/latest/swagger/' rel='noreferrer'>
                            {tr('API Docs')}
                        </a>
                    </div>
                </div>
                <div className='columns large-4 medium-12'>
                    <div className='help-box'>
                        <div className='help-box__ico help-box__ico--email' />
                        <h3>{tr('Contact')}</h3>
                        <a className='help-box__link' target='_blank' href='https://argoproj.github.io/community/join-slack/' rel='noreferrer'>
                            Slack
                        </a>
                    </div>
                </div>
                <div className='columns large-4 medium-12'>
                    <div className='help-box'>
                        <div className='help-box__ico help-box__ico--download' />
                        <h3>Argo CLI</h3>
                        <a className='help-box__link' target='_blank' href='https://github.com/argoproj/argo-workflows/releases/latest' rel='noreferrer'>
                            {tr('Releases')}
                        </a>
                    </div>
                </div>
            </div>
        </Page>
    );
}
