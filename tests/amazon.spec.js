import{test} from '@playwright/test'

test('Iphone18pro',async({page})=>{
    await page.goto('https://www.amazon.in');

    await page.locator('[id="twotabsearchtextbox"]').fill('iphone 18 pro');
    await page.locator('[id="nav-search-submit-button"]').click();
    await page.waitForLoadState();
     let iphoneRating= page.locator('//h2[contains(@aria-label,"iPhone 18 Pro") and not( contains(@aria-label,"iPhone 18 Pro Max"))]/ancestor::div[@data-cy="title-recipe"]/following-sibling::div[@data-cy="reviews-block"]//span[@class="a-size-small a-color-base"]');
     let allRating= await iphoneRating.allInnerTexts();
     console.log(allRating)

     // mapping

     let maprating = allRating.map((r)=>Number(r));
     console.log(maprating)

     // Max Rating

     let MaxRating=Math.max(...maprating);
     console.log('The Max Rating: ',MaxRating)


     let MaxPrdName= await page.locator('//h2[contains(@aria-label,"iPhone 18 Pro") and not( contains(@aria-label,"iPhone 18 Pro Max"))]/ancestor::div[@data-cy="title-recipe"]/following-sibling::div[@data-cy="reviews-block"]//span[@class="a-size-small a-color-base"]/ancestor::div[@data-cy="reviews-block"]//preceding-sibling::div[@data-cy="title-recipe"]//h2[contains(@aria-label,"iPhone 18 Pro")]/ancestor::div[@class="a-section a-spacing-small a-spacing-top-small"]//span[@class="a-button-inner"]/child::input[@name="submit.addToCart"]').click();
     console.log(MaxPrdName)

})