import {test} from '@playwright/test'

test('selectdropdown',async({page})=>
{
    await page.goto('https://demoqa.com/select-menu');
    await page.locator('//select[@id="oldSelectMenu"]').selectOption({label:'Purple'});

    await page.locator('//input[@id="react-select-2-input"]').click();
    await page.getByText('Group 1, option 1').click();
    await page.waitForTimeout(3000);
})