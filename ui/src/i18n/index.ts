import {messages} from './zh-CN';

const key = 'argo-workflows.ui.language';
export type Locale = 'zh-CN' | 'en';

export function readLocale(): Locale {
    try {
        return window.localStorage.getItem(key) === 'en' ? 'en' : 'zh-CN';
    } catch {
        return 'zh-CN';
    }
}

export const locale = readLocale();
export const chinese = locale === 'zh-CN';

export function switchLanguage() {
    try {
        window.localStorage.setItem(key, chinese ? 'en' : 'zh-CN');
    } catch {
        window.alert(tr('Allow site storage to change the language.'));
        return;
    }
    // Reinitialize module-level menu labels and third-party locale data on the same route.
    window.location.reload();
}

// The English source text is also the fallback. Never localize user data or protocol values here.
export function tr(source: string, ...values: unknown[]): string {
    if (!source) return source;
    const text = chinese && Object.prototype.hasOwnProperty.call(messages, source) ? messages[source] : source;
    let index = 0;
    return values.length ? text.replace(/\{\}/g, () => String(values[index++])) : text;
}
