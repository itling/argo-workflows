import {sidebarVersion} from './sidebar-version';

test.each([
    ['v4.1.8-zh.1+afe2b6d', '4.1.8-zh'],
    ['v4.1.8-zh.2', '4.1.8-zh'],
    ['4.1.8-zh', '4.1.8-zh'],
    ['v4.1.8', 'v4.1.8'],
    ['v4.2.0-rc.1', 'v4.2.0-rc.1']
])('sidebar label for %s', (version, label) => {
    expect(sidebarVersion(version)).toBe(label);
});
