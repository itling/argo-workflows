// Only shorten the display label. Keep the API version for diagnostics and update notices.
export function sidebarVersion(version: string): string {
    const localized = /^v?(\d+\.\d+\.\d+-zh)(?:\.\d+)?(?:\+[^\s]+)?$/.exec(version);
    return localized ? localized[1] : version;
}
