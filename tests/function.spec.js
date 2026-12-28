import {test} from '@playwright/test'

async function pageproduct(page) {
    const totalProduct = await page.locator('//li[@class="product-base"]//div[@class="product-productMetaInfo"]//div[@class="product-price"]//span[@class="product-discountedPrice" or not (@class) and text()]').allInnerTexts();
    console.log(totalProduct);

    const mappingProducts= totalProduct.map(replacevalue=>Number(replacevalue.replace('Rs. ','')));
    console.log(mappingProducts);

    const minprice = Math.min(...mappingProducts);
    console.log(minprice);

   

    const name = await productName(page,minprice)
    console.log(name);

}

async function productName(page,minprice) {

    let minprdname= await page.locator(`//li[@class="product-base"]//span[@class="product-discountedPrice" and normalize-space()='Rs. ${minprice}' or not (@class) and normalize-space()='Rs. ${minprice}']/ancestor::div[@class="product-productMetaInfo"]/h3[@class="product-brand"]`).allInnerTexts();
    return minprdname;
    
}

test('Final',async({page})=>{
 await page.goto('https://www.myntra.com/boy-tshirts');
 await pageproduct(page);
 
})

