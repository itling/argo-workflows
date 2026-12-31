import {Tabs} from 'argo-ui/src/components/tabs/tabs';
import * as React from 'react';

import {tr} from '../i18n';
import {GraphViewer} from '../shared/components/editors/graph-viewer';
import {LabelsAndAnnotationsEditor} from '../shared/components/editors/labels-and-annotations-editor';
import {MetadataEditor} from '../shared/components/editors/metadata-editor';
import {WorkflowParametersEditor} from '../shared/components/editors/workflow-parameters-editor';
import {ObjectEditor} from '../shared/components/object-editor';
import type {Lang} from '../shared/components/object-parser';
import {WorkflowTemplate} from '../shared/models';

export function WorkflowTemplateEditor({
    onChange,
    onLangChange,
    onError,
    onTabSelected,
    selectedTabKey,
    template,
    serialization,
    lang
}: {
    template: WorkflowTemplate;
    serialization: string;
    lang: Lang;
    onChange: (template: string | WorkflowTemplate) => void;
    onError: (error: Error) => void;
    onTabSelected?: (tab: string) => void;
    onLangChange: (lang: Lang) => void;
    selectedTabKey?: string;
}) {
    return (
        <Tabs
            key='tabs'
            navTransparent={true}
            selectedTabKey={selectedTabKey}
            onTabSelected={onTabSelected}
            tabs={[
                {
                    key: 'manifest',
                    title: tr('Manifest'),
                    content: (
                        <ObjectEditor
                            type='io.argoproj.workflow.v1alpha1.WorkflowTemplate'
                            value={template}
                            text={serialization}
                            lang={lang}
                            onLangChange={onLangChange}
                            onChange={onChange}
                        />
                    )
                },
                {
                    key: 'spec',
                    title: tr('Spec'),
                    content: <WorkflowParametersEditor value={template.spec} onChange={spec => onChange({...template, spec})} onError={onError} />
                },
                {
                    key: 'metadata',
                    title: tr('MetaData'),
                    content: <MetadataEditor value={template.metadata} onChange={metadata => onChange({...template, metadata})} />
                },
                {
                    key: 'workflow-metadata',
                    title: tr('Workflow MetaData'),
                    content: (
                        <LabelsAndAnnotationsEditor
                            value={template.spec.workflowMetadata}
                            onChange={workflowMetadata => onChange({...template, spec: {...template.spec, workflowMetadata}})}
                        />
                    )
                },
                {
                    key: 'graph',
                    title: tr('Graph'),
                    content: <GraphViewer workflowDefinition={template} />
                }
            ]}
        />
    );
}
