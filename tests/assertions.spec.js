import{test,expect} from '@playwright/test'

    //toHaveTitle()--check title is correct or not
    //toHaveURL()--check url is correct or not
    //toHaveText()--text present in web page
    //toContainText()any text present in web page
    //toBeVisible()--visible in web page
    //toBeEnabled()
    //toBeDisable()
    //toHaveValue()--input box filled with value
    //toHaveCount()-- xpath count
    //toHaveAttribute()-- to check attribute another attribute
    //hard assertion= using expect it will stop the line it will not run future
    //soft assertion = if it fail it will not stop .it will show the error end of the line()
    // syntax expect.soft()-- the result will be in future

test('ASSERTION',async({page})=>{
    await page.goto('https://demoqa.com/upload-download');
    await expect(page.locator('[class="text-center"]')).toHaveText('Upload and Download')
    await expect().toHaveCount(2)
    await expect().toHaveAttribute('attribute','value')
    
})