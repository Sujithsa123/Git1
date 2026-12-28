import {test} from '@playwright/test'

test("window handling",async({context,page})=>{
    await page.goto('https://www.amazon.in/');
    await page.getByPlaceholder('Search Amazon.in').fill('shoes');
    // await page.locator('[id="nav-search-submit-button"]').click()
    await page.
    await page.waitForTimeout(6000)
})