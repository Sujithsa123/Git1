import {test} from '@playwright/test'

//Alert
test('alert',async({page})=>{
    await page.goto("https://demoqa.com/alerts");

    page.on('dialog',async alerttry =>{
        await page.waitForTimeout(3000)
        alerttry.accept();
        const mess=alerttry.message();
        const typ=alerttry.type();
        console.log(mess)
        console.log(typ)
    })

    await page.locator('[id="alertButton"]').click();
})
//Confirm Alert

test('confirmAlert',async({page})=>{
    await page.goto('https://demoqa.com/alerts');

    page.on('dialog',async cnfrmalt=>{
        await page.waitForTimeout(4000);
       await cnfrmalt.dismiss();

        const mess=cnfrmalt.message();
        const typ=cnfrmalt.type();
        console.log(mess)
        console.log(typ)
    })



    await page.locator('[id="confirmButton"]').click();
            await page.waitForTimeout(4000);

})

//Prompt ALert

test('promptAlert',async({page})=>{
   await page.goto('https://demoqa.com/alerts')

    page.on('dialog',async prmtalrt=>{
        await page.waitForTimeout(4000);
        await prmtalrt.accept('playwright');

        const mess=prmtalrt.message();
        const typ=prmtalrt.type();
        console.log(mess)
        console.log(typ)
    })
    await page.locator('[id="promtButton"]').click();
    await page.waitForTimeout(4000)
})

//All three Alert using if else if

test("AllinOne",async({page})=>{
    await page.goto('https://demoqa.com/alerts');

    page.on("dialog",async allemethod=>{
        
        const mess=allemethod.message();
        const typ=allemethod.type();
        console.log(mess);
        console.log(typ);

        if (type == 'alert')
        {
            await allemethod.accept();
        }
        else if(type =="confirm")
        {
            await allemethod.dismiss()
        }
        else if(type == 'prompt')
        {
            await allemethod.accept("playwright")
        }
    })

    await page.locator('[id="alertButton"]');
    await page.locator('[id="promtButton"]');
    await page.locator('[id="promtButton"]')
    await page.waitForTimeout(5000)
})