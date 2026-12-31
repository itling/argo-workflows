import * as React from 'react';
import {useEffect, useState} from 'react';

import {tr} from '../../i18n';
import {Link} from '../models';
import {services} from '../services';

export function ChatButton() {
    const [link, setLink] = useState<Link>();

    useEffect(() => {
        services.info
            .getInfo()
            .then(info => info.links)
            .then(links => (links || []).concat({name: tr('Get help'), scope: 'chat', url: 'https://argo-workflows.readthedocs.io/en/latest/'}).filter(x => x.scope === 'chat'))
            .then(links => {
                setLink(links[0]);
            });
    }, []);

    if (!link) {
        return null;
    }

    return (
        <div style={{position: 'fixed', right: 12, bottom: 12}}>
            <a href={link.url} className='argo-button argo-button--special' target='_blank' rel='noreferrer'>
                <i className='fas fa-comment-alt' /> {tr(link.name)}
            </a>
        </div>
    );
}
