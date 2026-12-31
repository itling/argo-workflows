import {Checkbox} from 'argo-ui/src/components/checkbox';
import {Select} from 'argo-ui/src/components/select/select';
import * as React from 'react';

import {tr} from '../i18n';
import {NumberInput} from '../shared/components/number-input';
import {TextInput} from '../shared/components/text-input';
import {ConcurrencyPolicy, CronWorkflowSpec} from '../shared/models';
import {ScheduleValidator} from './schedule-validator';

export function CronWorkflowSpecEditor({onChange, spec}: {spec: CronWorkflowSpec; onChange: (spec: CronWorkflowSpec) => void}) {
    return (
        <div className='white-box'>
            <div className='white-box__details'>
                <div className='row white-box__details-row'>
                    <div className='columns small-3'>{tr('Schedules')}</div>
                    <div className='columns small-9'>
                        {spec.schedules.map((schedule, index) => (
                            <>
                                <TextInput value={schedule} onChange={newSchedule => onChange({...spec, schedules: updateScheduleAtIndex(spec.schedules, index, newSchedule)})} />
                                <ScheduleValidator schedule={schedule} />
                            </>
                        ))}
                    </div>
                </div>
                <div className='row white-box__details-row'>
                    <div className='columns small-3'>{tr('When')}</div>
                    <div className='columns small-9'>
                        {spec.when ? (
                            <TextInput value={spec.when} onChange={newCondition => onChange({...spec, when: newCondition})} />
                        ) : (
                            <TextInput value='' onChange={newCondition => onChange({...spec, when: newCondition})} />
                        )}
                    </div>
                </div>
                <div className='row white-box__details-row'>
                    <div className='columns small-3'>{tr('Timezone')}</div>
                    <div className='columns small-9'>
                        <TextInput value={spec.timezone} onChange={timezone => onChange({...spec, timezone})} />
                    </div>
                </div>
                <div className='row white-box__details-row'>
                    <div className='columns small-3'>{tr('Concurrency Policy')}</div>
                    <div className='columns small-9' style={{lineHeight: '30px'}}>
                        <Select
                            placeholder={tr('Select concurrency policy')}
                            options={['Allow', 'Forbid', 'Replace'].map(value => ({value, title: tr(value)}))}
                            value={spec.concurrencyPolicy}
                            onChange={x =>
                                onChange({
                                    ...spec,
                                    concurrencyPolicy: x.value as ConcurrencyPolicy
                                })
                            }
                        />
                    </div>
                </div>
                <div className='row white-box__details-row'>
                    <div className='columns small-3'>{tr('Starting Deadline Seconds')}</div>
                    <div className='columns small-9'>
                        <NumberInput
                            value={spec.startingDeadlineSeconds}
                            onChange={startingDeadlineSeconds =>
                                onChange({
                                    ...spec,
                                    startingDeadlineSeconds
                                })
                            }
                        />
                    </div>
                </div>
                <div className='row white-box__details-row'>
                    <div className='columns small-3'>{tr('Successful Jobs History Limit')}</div>
                    <div className='columns small-9'>
                        <NumberInput
                            value={spec.successfulJobsHistoryLimit}
                            onChange={successfulJobsHistoryLimit =>
                                onChange({
                                    ...spec,
                                    successfulJobsHistoryLimit
                                })
                            }
                        />
                    </div>
                </div>
                <div className='row white-box__details-row'>
                    <div className='columns small-3'>{tr('Failed Jobs History Limit')}</div>
                    <div className='columns small-9'>
                        <NumberInput
                            value={spec.failedJobsHistoryLimit}
                            onChange={failedJobsHistoryLimit =>
                                onChange({
                                    ...spec,
                                    failedJobsHistoryLimit
                                })
                            }
                        />
                    </div>
                </div>
                <div className='row white-box__details-row'>
                    <div className='columns small-3'>{tr('Suspended')}</div>
                    <div className='columns small-9'>
                        <Checkbox checked={spec.suspend} onChange={suspend => onChange({...spec, suspend})} />
                    </div>
                </div>
            </div>
        </div>
    );
}

function updateScheduleAtIndex(schedules: string[], index: number, newSchedule: string): string[] {
    const newSchedules = [...schedules];
    newSchedules[index] = newSchedule;

    return newSchedules;
}
