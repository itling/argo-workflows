import x from 'cronstrue/i18n';
import * as React from 'react';

import {chinese, tr} from '../i18n';
import {SuccessIcon, WarningIcon} from '../shared/components/fa-icons';

export function ScheduleValidator({schedule}: {schedule: string}) {
    try {
        if (schedule.split(' ').length >= 6) {
            throw new Error(tr('cron schedules must consist of 5 values only'));
        }
        return (
            <span>
                <SuccessIcon /> {x.toString(schedule, {locale: chinese ? 'zh_CN' : 'en'})}
            </span>
        );
    } catch (e) {
        return (
            <span>
                <WarningIcon /> {tr('Schedule maybe invalid:')} {e.toString()}
            </span>
        );
    }
}
