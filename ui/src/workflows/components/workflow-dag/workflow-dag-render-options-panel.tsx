import * as React from 'react';

import {tr} from '../../../i18n';
import {WorkflowDagRenderOptions} from './workflow-dag';

export function WorkflowDagRenderOptionsPanel(props: WorkflowDagRenderOptions & {onChange: (changed: WorkflowDagRenderOptions) => void}) {
    function workflowDagRenderOptions() {
        return props as WorkflowDagRenderOptions;
    }

    return (
        <>
            <a
                onClick={() =>
                    props.onChange({
                        ...workflowDagRenderOptions(),
                        showArtifacts: !workflowDagRenderOptions().showArtifacts
                    })
                }
                className={workflowDagRenderOptions().showArtifacts ? 'active' : ''}
                title={tr('Toggle artifacts')}
            >
                <i className='fa fa-file-alt' />
            </a>
            <a
                onClick={() =>
                    props.onChange({
                        ...workflowDagRenderOptions(),
                        expandNodes: new Set()
                    })
                }
                title={tr('Collapse all nodes')}
            >
                <i className='fa fa-compress fa-fw' data-fa-transform='rotate-45' />
            </a>
            <a
                onClick={() =>
                    props.onChange({
                        ...workflowDagRenderOptions(),
                        expandNodes: new Set(['*'])
                    })
                }
                title={tr('Expand all nodes')}
            >
                <i className='fa fa-expand fa-fw' data-fa-transform='rotate-45' />
            </a>
            <a
                onClick={() =>
                    props.onChange({
                        ...workflowDagRenderOptions(),
                        showInvokingTemplateName: !workflowDagRenderOptions().showInvokingTemplateName
                    })
                }
                className={workflowDagRenderOptions().showInvokingTemplateName ? 'active' : ''}
                title={tr('Show invoking template name')}
            >
                <i className='fa fa-tag fa-fw' data-fa-transform='rotate-45' />
            </a>
            <a
                onClick={() =>
                    props.onChange({
                        ...workflowDagRenderOptions(),
                        showTemplateRefsGrouping: !workflowDagRenderOptions().showTemplateRefsGrouping
                    })
                }
                className={workflowDagRenderOptions().showTemplateRefsGrouping ? 'active' : ''}
                title={tr('Group by templateRefs')}
            >
                <i className='fa fa-sitemap fa-fw' />
            </a>
        </>
    );
}
