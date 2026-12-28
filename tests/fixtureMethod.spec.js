import {test} from "@playwright/test"

test('fixture',async({browser})=>
{
    const context1= await browser.newContext();
    const page1= await context1.newPage();
    await page1.goto('https://www.myntra.com/boy-tshirts');
    const page2= await context1.newPage();
    await page2.goto('https://www.amazon.in/');
    const page3=await context1.newPage();
    await page3.goto('https://www.flipkart.com/')

    const browser1 = await browser.newContext();
    const meesho = await browser1.newPage();
    await meesho.goto("https://www.meesho.com/");
});