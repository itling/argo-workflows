import * as React from 'react';

import {tr} from '../../../i18n';
import {kubernetes} from '../../models';
import {KeyValueEditor} from './key-value-editor';

export function LabelsAndAnnotationsEditor({value, onChange}: {value: kubernetes.ObjectMeta; onChange: (value: kubernetes.ObjectMeta) => void}) {
    return (
        <>
            <div className='white-box'>
                <h5>{tr('Labels')}</h5>
                <KeyValueEditor keyValues={value && value.labels} onChange={labels => onChange({...value, labels})} source={'labels'} />
            </div>
            <div className='white-box'>
                <h5>{tr('Annotations')}</h5>
                <KeyValueEditor
                    keyValues={value && value.annotations}
                    onChange={annotations => onChange({...value, annotations})}
                    hide={key => key === 'kubectl.kubernetes.io/last-applied-configuration'}
                    source={'annotations'}
                />
            </div>
        </>
    );
}
