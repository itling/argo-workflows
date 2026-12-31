import {expect, test} from '../fixtures/test';

test.use({storageState: {cookies: [], origins: []}});

test('first visit is Chinese and the login page remembers the selected language', async ({page}) => {
    await page.goto('login');
    const switcher = page.locator('.language-switch');
    const login = page.locator('.login__token-section');
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
    await expect(login).toContainText('登录');
    await switcher.click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(login).toContainText('Login');
    await page.reload();
    await expect(login).toContainText('Login');
    await switcher.click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
    await expect(login).toContainText('登录');
});
