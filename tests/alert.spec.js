import {test} from '@playwright/test'

test('alert',async({page})=>
{
    await page.goto('https://demoqa.com/alerts');
   
    page.on('dialog',async dialog =>{
        await page.waitForTimeout(4000)
        await dialog.accept()
        const mes= dialog.message()
        console.log(mes)
    })

    await page.locator('[id="alertButton"]').click();
    

})

test('alerts',async({page})=>{
    await page.goto('https://demoqa.com/alerts');

    page.on('dialog',async dialog =>{
        await page.waitForTimeout(4000)
        await dialog.dismiss();
        let mess=dialog.message();
        console.log(mess)
        let type=dialog.type();
        console.log(type)
    })
    await page.locator('[id="confirmButton"]').click();
})

test('prmtalert', async ({page})=>{
    await page.goto('https://demoqa.com/alerts');
    page.on('dialog',async dialog=>{
        await page.waitForTimeout(4000)
        await dialog.accept('playwright')

        let alr=dialog.message();
        let alrt= dialog.type();
        console.log(alr);
        console.log(alrt)
    })

    await page.locator('[id="promtButton"]').click()
    await page.waitForTimeout(4000)
})