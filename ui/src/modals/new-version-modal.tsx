import * as React from 'react';

import {tr} from '../i18n';
import {Modal} from '../shared/components/modal/modal';
import {SurveyButton} from '../shared/components/survey-button';

import './new-version-modal.scss';

/**
 * The intention of this modal is to encourage update of new features.
 */
export function NewVersionModal({version, dismiss}: {version: string; dismiss: () => void}) {
    return (
        <Modal dismiss={dismiss}>
            <div className='new-version-modal-banner'>
                <i className='fa fa-arrow-circle-up' />{' '}
            </div>
            <h4 className='new-version-modal-title'>
                {tr('It looks like')} <b>{version}</b> {tr('has just been installed!')}
            </h4>
            <h5>v4.1</h5>
            <ul className='new-version-modal-bullets'>
                <li>{tr('Workflow tracing with OpenTelemetry spans')}</li>
                <li>{tr('Faster pod startup with an opt-in initless pod layout')}</li>
                <li>{tr('Workflow-level executor plugin configuration')}</li>
                <li>{tr('Artifact uploads, faster S3 uploads, and S3 virtual-hosted-style addressing')}</li>
                <li>{tr('Database authentication via AWS RDS IAM and Azure PostgreSQL Entra ID')}</li>
                <li>
                    {tr('Pod-level')}{' '}
                    <a href='https://kubernetes.io/docs/tasks/configure-pod-container/assign-pod-level-resources/' target='_blank' rel='noreferrer'>
                        {tr('resource requests and limits')}
                    </a>{' '}
                    {tr('via')} <code>podResources</code>
                </li>
            </ul>
            <p>
                <a href='https://argo-workflows.readthedocs.io/en/release-4.1/new-features/?utm_source=argo-ui' target='_blank' rel='noreferrer'>
                    {tr('See the list of changes')}
                </a>
            </p>
            <h5>v4.0</h5>
            <ul className='new-version-modal-bullets'>
                <li>{tr('Artifact drivers as plugins')}</li>
                <li>{tr('CLI improvements — including creating semaphores')}</li>
                <li>{tr('Full CRDs with validation')}</li>
                <li>{tr('Deprecated singular items (mutex, semaphore, schedule).')}</li>
            </ul>
            <p>
                <a href='https://medium.com/@joibel/argo-workflows-4-0-rc2-70def0d672ef' target='_blank' rel='noreferrer'>
                    {tr('Learn more')}
                </a>{' '}
                {tr('or')}{' '}
                <a href='https://argo-workflows.readthedocs.io/en/release-4.0/new-features/?utm_source=argo-ui' target='_blank' rel='noreferrer'>
                    {tr('See the list of changes')}
                </a>
            </p>
            <h5>v3.7</h5>
            <ul className='new-version-modal-bullets'>
                <li>{tr('Enhanced retry strategies with daemon container support, backoff caps, and retry variables in expressions')}</li>
                <li>{tr('Multi-controller locks (semaphores and mutexes) and dynamic namespace parallelism')}</li>
                <li>{tr('UI improvements: visualize workflows before submitting, markdown support in templates, and pre-filled submit forms')}</li>
                <li>{tr('Cron workflow backfill support and non-root argoexec image for improved security')}</li>
            </ul>
            <p>
                <a href='https://blog.argoproj.io/argo-workflows-3-7-4eb9a2f0f918' target='_blank' rel='noreferrer'>
                    {tr('Learn more')}
                </a>{' '}
                {tr('or')}{' '}
                <a href='https://argo-workflows.readthedocs.io/en/release-3.7/new-features/?utm_source=argo-ui' target='_blank' rel='noreferrer'>
                    {tr('See the list of changes')}
                </a>
            </p>
            <h5>v3.6</h5>
            <ul className='new-version-modal-bullets'>
                <li>
                    {tr('Metrics are available via the')}{' '}
                    <a href='https://opentelemetry.io/' target='_blank' rel='noreferrer'>
                        OpenTelemetry
                    </a>{' '}
                    {tr('protocol, and there are a number of new or changed metrics')}
                </li>
                <li>
                    <a href='https://argo-workflows.readthedocs.io/en/release-3.6/cron-workflows?utm_source=argo-ui' target='_blank' rel='noreferrer'>
                        {tr('CronWorkflows')}
                    </a>{' '}
                    {tr('have many more scheduling options including multiple schedules, a')} <code>when</code> {tr('expression, and a')} <code>stopStrategy</code>{' '}
                    {tr('expression')}
                </li>
                <li>{tr('OSS artifacts are more versatile, supporting directories, deletion, and streaming')}</li>
                <li>{tr('Many UI updates including execution history of CronWorkflows')}</li>
                <li>{tr('A number of improvements to performance and memory management')}</li>
            </ul>
            <p>
                <a href='https://blog.argoproj.io/argo-workflows-3-6-aa037cd782be' target='_blank' rel='noreferrer'>
                    {tr('Learn more')}
                </a>{' '}
                {tr('or')}{' '}
                <a href='https://argo-workflows.readthedocs.io/en/release-3.6/new-features/?utm_source=argo-ui' target='_blank' rel='noreferrer'>
                    {tr('see the list of changes')}
                </a>
            </p>
            <h5>v3.5</h5>
            <ul className='new-version-modal-bullets'>
                <li>{tr('Removed Archived Workflows page; Workflows List page now shows both')}</li>
                <li>{tr('Improvements to existing UI/UX and CLI')}</li>
                <li>{tr('Additional fields and parameters in workflow/template spec')}</li>
                <li>{tr('Controller performance optimizations')}</li>
            </ul>
            <p>
                <a href='https://blog.argoproj.io/whats-new-in-argo-workflows-v3-5-f260e8603ca6' target='_blank' rel='noreferrer'>
                    {tr('Learn more')}
                </a>
            </p>
            <h5>v3.4</h5>
            <ul className='new-version-modal-bullets'>
                <li>
                    <a href='https://argo-workflows.readthedocs.io/en/latest/artifact-visualization/?utm_source=argo-ui' target='_blank' rel='noreferrer'>
                        {tr('Visualize artifact')}{' '}
                    </a>
                    {tr('in the UI')}
                </li>
                <li>
                    {tr('Automated')}{' '}
                    <a
                        href='https://argo-workflows.readthedocs.io/en/latest/walk-through/artifacts/#artifact-garbage-collection?utm_source=argo-ui'
                        target='_blank'
                        rel='noreferrer'
                    >
                        {tr('artifact garbage collection')}
                    </a>
                </li>
                <li>
                    {tr('Provide')}{' '}
                    <a href='https://argo-workflows.readthedocs.io/en/latest/intermediate-inputs/?utm_source=argo-ui' target='_blank' rel='noreferrer'>
                        {tr('parameter input')}{' '}
                    </a>
                    {tr('in the middle of the workflow')}
                </li>
                <li>{tr('Filter by date and time in the UI')}</li>
            </ul>
            <p>
                <a href='https://blog.argoproj.io/what-to-expect-in-argo-workflows-v3-4-711702ad88e9?utm_source=argo-ui' target='_blank' rel='noreferrer'>
                    {tr('Learn more')}
                </a>
            </p>
            <h5>v3.3</h5>
            <ul className='new-version-modal-bullets'>
                <li>
                    {tr('Write your own types of step with')}{' '}
                    <a href='https://argo-workflows.readthedocs.io/en/latest/plugins/?utm_source=argo-ui' target='_blank' rel='noreferrer'>
                        {tr('plugin templates')}
                    </a>
                    .
                </li>
                <li>{tr('Connect with the workflow using lifecycle hooks.')}</li>
                <li>{tr('Pause steps in your workflow with Debug pause.')}</li>
            </ul>
            <p>
                <a href='https://blog.argoproj.io/whats-new-in-argo-workflows-v3-3-dd051d2f1c7?utm_source=argo-ui' target='_blank' rel='noreferrer'>
                    {tr('Learn more')}
                </a>
            </p>
            <h5>v3.2</h5>
            <ul className='new-version-modal-bullets'>
                <li>
                    {tr('Writing workflows')} <b>{tr('without YAML')}</b> {tr('using')}{' '}
                    <a href='https://argo-workflows.readthedocs.io/en/latest/client-libraries/?utm_source=argo-ui' target='_blank' rel='noreferrer'>
                        {tr('Python and Java SDKs')}
                    </a>
                    .
                </li>
                <li>
                    {tr('Visualize and debug')}{' '}
                    <a href='https://github.com/argoproj-labs/argo-dataflow' target='_blank' rel='noreferrer'>
                        {tr('Dataflow pipelines')}
                    </a>
                    .
                </li>
                <li>
                    {tr('Interact with third-party systems using')}{' '}
                    <a href='https://argo-workflows.readthedocs.io/en/latest/http-template/?utm_source=argo-ui' target='_blank' rel='noreferrer'>
                        {tr('HTTP template')}
                    </a>
                    .
                </li>
            </ul>
            <p>
                <a href='https://blog.argoproj.io/argo-workflows-v3-2-af780a99b362?utm_source=argo-ui' target='_blank' rel='noreferrer'>
                    {tr('Learn more')}
                </a>
            </p>
            <h5>v3.1</h5>
            <ul className='new-version-modal-bullets'>
                <li>
                    {tr('Run workflows')} <b>{tr('faster and cheaper')}</b>{' '}
                    <a href='https://argo-workflows.readthedocs.io/en/latest/container-set-template/?utm_source=argo-ui' target='_blank' rel='noreferrer'>
                        {tr('using container set template and Emissary executor')}
                    </a>
                    .
                </li>
                <li>
                    {tr('Run fan-out workflows based on bucket contents using')}{' '}
                    <a href='https://argo-workflows.readthedocs.io/en/latest/data-sourcing-and-transformation/?utm_source=argo-ui' target='_blank' rel='noreferrer'>
                        {tr('data templates')}
                    </a>
                    .
                </li>
                <li>
                    {tr('Complex and dynamic templating using')}{' '}
                    <a href='https://argo-workflows.readthedocs.io/en/latest/variables/?utm_source=argo-ui#expression' target='_blank' rel='noreferrer'>
                        {tr('expression tag templates')}
                    </a>
                    .
                </li>
            </ul>
            <p>
                <a href='https://blog.argoproj.io/argo-workflows-v3-1-is-coming-1fb1c1091324?utm_source=argo-ui' target='_blank' rel='noreferrer'>
                    {tr('Learn more')}
                </a>
            </p>
            <p className='new-version-modal-footer'>
                <SurveyButton />
            </p>
        </Modal>
    );
}
