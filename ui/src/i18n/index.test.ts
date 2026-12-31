import {messages} from './zh-CN';

function load(value?: string) {
    window.localStorage.clear();
    if (value) window.localStorage.setItem('argo-workflows.ui.language', value);
    jest.resetModules();
    return require('./index') as typeof import('./index');
}

test('a new browser and unsupported locales default to simplified Chinese', () => {
    expect(load().tr('Workflow Templates')).toBe('工作流模板');
    expect(load('unsupported').locale).toBe('zh-CN');
});

test('English preference uses the original labels', () => {
    expect(load('en').tr('Workflow Templates')).toBe('Workflow Templates');
});

test('unknown data and substituted values stay untouched', () => {
    const {tr} = load('zh-CN');
    expect(tr('example-pipeline')).toBe('example-pipeline');
    expect(tr('List workflows labelled with {}={}', 'phase', 'Running')).toContain('phase=Running');
    expect(tr('toString')).toBe('toString');
});

test('all translated messages retain their placeholders', () => {
    for (const source of Object.keys(messages)) {
        expect(messages[source].split('{}').length).toBe(source.split('{}').length);
    }
});
