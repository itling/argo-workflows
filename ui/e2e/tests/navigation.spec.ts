import {expect, test} from '../fixtures/test';

for (const [language, title] of [
    ['zh-CN', '工作流模板'],
    ['en', 'Workflow Templates']
]) {
    test(`sidebar tooltip does not cover the template link in ${language}`, async ({page, workflowListPage}) => {
        await page.setViewportSize({width: 1280, height: 570});
        await page.addInitScript(lang => localStorage.setItem('argo-workflows.ui.language', lang), language);
        await workflowListPage.goto();
        const link = page.locator('.nav-bar__item').filter({has: page.locator('.fa-window-maximize')});
        await link.hover();
        const tip = page.locator('.tippy-popper').filter({hasText: title});
        await expect(tip).toBeVisible();
        await expect(tip).toHaveAttribute('x-placement', 'right');
        await link.click();
        await expect(page).toHaveURL(/\/workflow-templates\b/);
    });
}
