import {test} from "@playwright/test"

test('window handling',async({context,page})=>{

    await page.goto('https://www.amazon.in/');

    await page.getByPlaceholder("Search Amazon.in").pressSequentially('men shoe');
    await page.waitForTimeout(3000)
    
})