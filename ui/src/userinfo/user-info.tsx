import {Page} from 'argo-ui/src/components/page/page';
import * as React from 'react';
import {useEffect, useState} from 'react';

import {tr} from '../i18n';
import {uiUrl} from '../shared/base';
import {ErrorNotice} from '../shared/components/error-notice';
import {Notice} from '../shared/components/notice';
import {GetUserInfoResponse} from '../shared/models';
import {services} from '../shared/services';
import {CliHelp} from './cli-help';

export function UserInfo() {
    const [error, setError] = useState<Error>(null);
    const [userInfo, setUserInfo] = useState<GetUserInfoResponse>();

    useEffect(() => {
        (async function getUserInfoWrapper() {
            try {
                const newUserInfo = await services.info.getUserInfo();
                setUserInfo(newUserInfo);
                setError(null);
            } catch (newError) {
                setError(newError);
            }
        })();
    }, []);

    return (
        <Page title={tr('User Info')} toolbar={{breadcrumbs: [{title: tr('User Info')}]}}>
            <ErrorNotice error={error} />
            <Notice>
                <h3>
                    <i className='fa fa-user-alt' /> {tr('User Info')}
                </h3>
                {userInfo && (
                    <>
                        {userInfo.issuer && (
                            <dl>
                                <dt>{tr('Issuer:')}</dt>
                                <dd>{userInfo.issuer}</dd>
                            </dl>
                        )}
                        {userInfo.subject && (
                            <dl>
                                <dt>{tr('Subject:')}</dt>
                                <dd>{userInfo.subject}</dd>
                            </dl>
                        )}
                        {userInfo.groups && userInfo.groups.length > 0 && (
                            <dl>
                                <dt>{tr('Groups:')}</dt>
                                {/* Sort alphabetically to ensure readability when there are many groups */}
                                <dd>{[...userInfo.groups].sort().join(', ')}</dd>
                            </dl>
                        )}
                        {userInfo.name && (
                            <dl>
                                <dt>{tr('Name:')}</dt>
                                <dd>{userInfo.name}</dd>
                            </dl>
                        )}
                        {userInfo.email && (
                            <dl>
                                <dt>{tr('Email:')}</dt>
                                <dd>{userInfo.email}</dd>
                            </dl>
                        )}
                        {userInfo.emailVerified && (
                            <dl>
                                <dt>{tr('Email Verified:')}</dt>
                                <dd>{userInfo.emailVerified}</dd>
                            </dl>
                        )}
                        {userInfo.serviceAccountName && (
                            <dl>
                                <dt>{tr('Service Account:')}</dt>
                                <dd>{userInfo.serviceAccountName}</dd>
                            </dl>
                        )}
                        {userInfo.serviceAccountNamespace && (
                            <dl>
                                <dt>{tr('Service Account Namespace:')}</dt>
                                <dd>{userInfo.serviceAccountNamespace}</dd>
                            </dl>
                        )}
                    </>
                )}
                <a className='argo-button argo-button--base-o' href={uiUrl('login')}>
                    <i className='fa fa-shield-alt' /> {tr('Login / Logout')}
                </a>
            </Notice>
            <CliHelp />
        </Page>
    );
}
