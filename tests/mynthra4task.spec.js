import {test} from '@playwright/test'

test ('nondiscount',async({page})=>
{
    await page.goto('https://www.myntra.com/boy-tshirts');
    const bothproduct= await page.locator('//li[@class="product-base"]//span[@class="product-discountedPrice"] | //li[@class="product-base"]/descendant::div[@class="product-price"]/child::span[not(@class) and text()]');
    const innertxt= await bothproduct.allInnerTexts();
    console.log(innertxt);

    const prdmaping= innertxt.map(replacenum=>(Number(replacenum.replace('Rs. ',''))));
    console.log("The min product  ;",prdmaping)

    const prdminvalue = Math.min(...prdmaping);
    console.log("The min value: ",prdminvalue);


    const finalname= page.locator(`//li[@class="product-base"]//div[@class="product-price"]//span[@class="product-discountedPrice" and contains(.,'${prdminvalue}') or not(@class) and contains(.,'${prdminvalue}')]/ancestor::div[@class="product-productMetaInfo"]/h3[@class="product-brand"]`);
    const print=await finalname.allInnerTexts();
    console.log(print);

})


