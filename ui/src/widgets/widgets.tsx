import * as React from 'react';
import {Route, RouteComponentProps, Switch} from 'react-router';

import {tr} from '../i18n';
import {ErrorNotice} from '../shared/components/error-notice';
import {WorkflowGraph} from './workflow-graph';
import {WorkflowStatusBadge} from './workflow-status-badge';

export const Widgets = (props: RouteComponentProps<any>) => (
    <Switch>
        <Route path={`${props.match.path}/workflow-graphs/:namespace`} component={WorkflowGraph} />
        <Route path={`${props.match.path}/workflow-status-badges/:namespace`} component={WorkflowStatusBadge} />
        <ErrorNotice error={new Error(tr('Widget not found'))} />
    </Switch>
);
