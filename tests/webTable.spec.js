import {test} from '@playwright/test'

test('webTable',async({page})=>{
    await page.goto('https://demoqa.com/webtables')
    //innerText - all element comes with tab space
    console.log(await page.locator(".table thead tr:nth-child(1)").innerText())
    //allInnerTexts - all element combine with \t as single string
    console.log(await page.locator(".table thead tr:nth-child(1)").allInnerTexts())
    //textContent - all element combines as single string
    console.log(await page.locator(".table thead tr:nth-child(1)").textContent())
    //allTextContents - all element combines as single string with in the array
    console.log(await page.locator(".table thead tr:nth-child(1)").allTextContents())
})1