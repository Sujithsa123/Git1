import{test} from '@playwright/test'

test('fame1',async({page})=>{
   await page.goto('https://www.tutorialspoint.com/selenium/practice/frames.php');
   
   const frameA= page.frameLocator('//h2[text()="Iframe 1"]');
   await frameA.locator("//h2[text()='Iframe 1']//following-sibling::iframe").click();
   await page.waitForTimeout(4000)
   


})