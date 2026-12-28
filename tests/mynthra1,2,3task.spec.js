import{test} from '@playwright/test'

test('mynthra',async({page})=>
{
    await page.goto('https://www.myntra.com/boy-tshirts');
    const prdcount= await page.locator('//li[@class="product-base"]').count();
    console.log(prdcount);

    const disprd=await page.locator('//li[@class="product-base"]//span[@class="product-discountedPrice"]').allInnerTexts();
    console.log(disprd)

    const mapping= await disprd.map(replace=>(Number(replace.replace('Rs. ',''))));
    console.log(mapping);
    
    const minprice=await Math.min(...mapping);
    console.log(minprice)

    const minprdprice=await page.locator(`//span[@class="product-discountedPrice" and contains(.,'${minprice}')]/ancestor::div[@class="product-productMetaInfo"]/child::h3[@class="product-brand"]`).allInnerTexts();
    console.log(minprdprice);
})