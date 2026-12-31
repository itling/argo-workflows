import * as React from 'react';

import {chinese, switchLanguage} from './index';

import './language-switch.scss';

export function LanguageSwitch() {
    const label = chinese ? '切换到英文 · Switch to English' : 'Switch to Chinese · 切换到中文';
    return (
        <button type='button' className='language-switch' aria-label={label} title={label} onClick={switchLanguage}>
            <i aria-hidden='true' className='fas fa-globe' />
            <span lang={chinese ? 'en' : 'zh-CN'}>{chinese ? 'EN' : '中'}</span>
        </button>
    );
}
