import * as React from 'react';
import {useState} from 'react';
import {RouteComponentProps} from 'react-router';

import {tr} from '../i18n';
import {LanguageSwitch} from '../i18n/language-switch';
import {uiUrl, uiUrlWithParams} from '../shared/base';
import {deleteCookie, setCookie} from '../shared/cookie';
import {useCollectEvent} from '../shared/use-collect-event';

import './login.scss';

export function Login({location, history}: RouteComponentProps<any>) {
    const urlParams = new URLSearchParams(location.search);
    const redirect = new URLSearchParams({redirect: urlParams.get('redirect') ?? uiUrl('workflows')});
    const [token, setToken] = useState('');
    useCollectEvent('openedLogin');
    return (
        <div className='login'>
            <LanguageSwitch />
            <div className='login__content show-for-large'>
                <div className='login__text'>{tr("Let's get workflows running!")}</div>
                <div className='argo__logo' />
            </div>
            <div className='login__box'>
                <div className='login__logo width-control'>
                    <img className='logo-image' src='assets/images/argo_o.svg' alt='argo' />
                </div>

                <div className='login__box-content'>
                    <div className='white-box login__info-section'>
                        <p>
                            {tr('It may not be necessary to be logged in to use Argo Workflows,')}
                            <br /> {tr('it depends on how it is configured.')}
                        </p>
                        <p>
                            <a href='https://argo-workflows.readthedocs.io/en/latest/argo-server-auth-mode/' target='_blank' rel='noreferrer'>
                                {tr('Learn more')}
                            </a>
                        </p>
                    </div>
                    <div className='white-box login__sso-section'>
                        <p>
                            {tr('If your organisation has configured')} <b>{tr('single sign-on')}</b>:
                        </p>
                        <div>
                            <a className='argo-button argo-button--base-o' href={uiUrlWithParams('oauth2/redirect', redirect)}>
                                <i className='fa fa-sign-in-alt' /> {tr('Login')}
                            </a>
                        </div>
                    </div>
                    <div className='white-box login__token-section'>
                        <p>
                            {tr('If your organisation has configured')} <b>{tr('client authentication')}</b>,
                            <br />
                            {tr('get your token following this instructions from')}{' '}
                            <a href='https://argo-workflows.readthedocs.io/en/latest/access-token/#token-creation' target='_blank' rel='noreferrer'>
                                {tr('here')}
                            </a>{' '}
                            {tr('and')}
                            <br />
                            {tr('paste in this box:')}
                        </p>
                        <div>
                            <textarea id='token' className='token-input' rows={4} value={token} onChange={e => setToken(e.target.value)} />
                        </div>
                        <div>
                            <a className='argo-button argo-button--base-o' href={uiUrl('')} onClick={() => setCookie('authorization', token)}>
                                <i className='fa fa-sign-in-alt' /> {tr('Login')}
                            </a>
                        </div>
                    </div>
                    <div className='white-box login__logout-section'>
                        <p>{tr('Something wrong? Try logging out and logging back in:')}</p>
                        <a
                            className='argo-button argo-button--base-o'
                            onClick={() => {
                                deleteCookie('authorization');
                                history.go(0);
                            }}
                        >
                            <i className='fa fa-sign-out-alt' /> {tr('Logout')}
                        </a>
                    </div>
                </div>
                <div className='login__footer'>
                    <a href='https://argoproj.io' target='_blank' rel='noreferrer'>
                        <img className='logo-image' src='assets/images/argologo.svg' alt='argo' />
                    </a>
                </div>
            </div>
        </div>
    );
}
