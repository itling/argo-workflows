import {ErrorInfo} from 'react';
import * as React from 'react';

import {tr} from '../../i18n';

interface Props {
    error?: Error & {response?: any};
    errorInfo?: ErrorInfo;
}

export function ErrorPanel(props: Props) {
    return (
        <div className='white-box'>
            <h3>
                <i className='fa fa-skull status-icon--failed' /> {props.error.message}
            </h3>
            <p>
                <i className='fa fa-redo' /> <a href='javascript:document.location.reload();'>{tr('Reload this page')}</a> {tr('to try again.')}
            </p>
            {props.error.response && (
                <>
                    {props.error.response.req && (
                        <>
                            <h5>{tr('Request')}</h5>
                            <pre>
                                {props.error.response.req.method} {props.error.response.req.url}
                            </pre>
                        </>
                    )}
                    <>
                        <h5>{tr('Response')}</h5>
                        <pre>HTTP {props.error.response.status}</pre>
                        {props.error.response.body && <pre>{JSON.stringify(props.error.response.body, null, 2)}</pre>}
                    </>
                </>
            )}
            <h5>{tr('Stack Trace')}</h5>
            <pre>{props.error.stack}</pre>
            {props.errorInfo && (
                <>
                    <h5>{tr('Component Stack')}</h5>
                    <pre>{props.errorInfo.componentStack}</pre>
                </>
            )}
        </div>
    );
}
