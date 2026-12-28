import {test} from "@playwright/test";
test('test',async ({page}) => {
    await page.goto('https://www.myntra.com/boy-tshirts');
    const totalProduct = await page.locator('//li[@class="product-base"]//div[@class="product-productMetaInfo"]//div[@class="product-price"]//span[@class="product-discountedPrice" or not (@class) and text()]').allInnerTexts();
    console.log(totalProduct);

    const mappingProducts= totalProduct.map(replacevalue=>Number(replacevalue.replace('Rs. ','')));
    console.log(mappingProducts);

    const minprice = Math.max(...mappingProducts);
    console.log(minprice);

    const minprdname= await page.locator(`//li[@class="product-base"]//span[@class="product-discountedPrice" and normalize-space()='Rs. ${minprice}' or not (@class) and normalize-space()='Rs. ${minprice}']/ancestor::div[@class="product-productMetaInfo"]/h3[@class="product-brand"]`);
    const productname = await minprdname.allInnerTexts()
    console.log(productname)
    
})
